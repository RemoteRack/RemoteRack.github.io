/* ============================================================================
   리모트랙 — app.js
   config.js 의 값으로 화면을 그리고, 신청서를 접수합니다.
   (수정할 일이 거의 없습니다. 결제 계좌·카톡·알림은 config.js 에서 바꾸세요.)
   ============================================================================ */
(function () {
  "use strict";

  /* ── 배포 전 반드시 채워야 하는 항목 (여기가 비면 화면 위에 안내줄이 뜹니다) */
  var REQUIRED = [
    ["bank.bankName", "결제 계좌 은행명"],
    ["bank.accountNumber", "결제 계좌번호"],
    ["bank.holder", "예금주"],
    ["kakao.openChatUrl", "카톡 채널 링크"]
  ];

  var state = { cfg: null, mode: "order", orderKind: "new", planId: null, months: 1, qty: 1, order: null, live: false };

  /* ── 작은 도구들 ─────────────────────────────────────────────── */
  function qs(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = String(text);
    return n;
  }
  function fmt(n) {
    var v = Number(n) || 0;
    return v.toLocaleString("ko-KR");
  }
  function isSet(v) {
    if (v === null || v === undefined) return false;
    var s = String(v).trim();
    return s.length > 0 && s.indexOf("여기에") === -1;
  }
  function getPath(obj, path) {
    return path.split(".").reduce(function (o, k) {
      return (o === null || o === undefined) ? undefined : o[k];
    }, obj);
  }
  function scrollTo(elOrId) {
    var node = typeof elOrId === "string" ? qs(elOrId) : elOrId;
    if (!node) return;
    try { node.scrollIntoView({ behavior: "smooth", block: "start" }); }
    catch (e) { node.scrollIntoView(); }
  }

  /* ── 초기화 ──────────────────────────────────────────────────── */
  function init() {
    var cfg = window.REMOTERACK_CONFIG;
    if (!cfg || typeof cfg !== "object") {
      showConfigError("REMOTERACK_CONFIG 를 찾을 수 없습니다.");
      return;
    }
    state.cfg = cfg;

    cfg.plans = Array.isArray(cfg.plans) ? cfg.plans : [];
    cfg.periods = Array.isArray(cfg.periods) && cfg.periods.length ? cfg.periods : [{ months: 1, discount: 0, label: "1개월" }];
    cfg.slots = cfg.slots || { total: 100, inUse: [], maintenance: [], preorderMode: false };
    cfg.trial = cfg.trial || { enabled: false, label: "", hoursLabel: "", price: 0 };
    cfg.service = cfg.service || {};
    cfg.notify = cfg.notify || { provider: "none" };
    cfg.bank = cfg.bank || {};
    cfg.kakao = cfg.kakao || {};
    // Presentation-only normalization of legacy configuration text. Do not alter credentials or business data.
    function normalizedCopy(value) {
      if (typeof value !== "string") return value;
      var map = {"접속 장애나 기기 불량이 확인되면 원인을 확인한 뒤 다른 정상 슬롯으로 즉시 교체해 드립니다. 남은 이용 기간은 그대로 이어집니다.":"접속 장애나 기기 불량이 확인되면 원인을 확인하고, 필요한 경우 준비된 정상 기기로 교체합니다. 남은 이용 기간은 유지됩니다.","리모트랙 자체 앱":"리모트랙 웹 원격제어","24시간 장애 대응":"24시간 문의 접수 · 운영시간 내 대응","100대 전량은 월 100만 원부터 (VAT 별도 · 세금계산서 발행)":"대량 이용은 기기 준비 상황에 따라 별도 견적 안내","만료 3일 전":"만료 1일 전"};
      return Object.keys(map).sort(function(x,y){return y.length-x.length;}).reduce(function(v,key){return v.split(key).join(map[key]);},value);
    }
    cfg.plans.forEach(function(plan) {
      if (Array.isArray(plan.features)) plan.features=plan.features.map(normalizedCopy);
    });
    ["faultPolicy","bulkNote2","totalTimeNote"].forEach(function(key){if (typeof cfg.service[key]==="string") cfg.service[key]=normalizedCopy(cfg.service[key]);});
    if (cfg.service.termsDate === "2026년 1월 1일") cfg.service.termsDate="2026년 12월 21일";
    if (cfg.service.totalTimeLabel === "신청부터 접속 안내까지 보통 10~30분 내 완료") cfg.service.totalTimeLabel="신청 확인 후 결제·기기 배정 안내";
    if (!cfg.plans.length) { showConfigError("plans(요금제) 설정이 비어 있습니다."); return; }

    var best = cfg.plans.filter(function (p) { return p.best; })[0] || cfg.plans[0];
    state.planId = best.id || cfg.plans[0].id;
    state.months = cfg.periods[0].months;
    state.qty = 1;

    renderDevBanner();
    renderSlots();
    renderPricing();
    renderTrial();
    renderForm();
    renderSummary();
    renderContact();
    renderTexts();
    bindKakao();
    bindTerms();
    bindForm();
    loadLiveSlots();
  }

  function showConfigError(msg) {
    var box = qs("configError");
    if (!box) return;
    box.hidden = false;
    qs("configErrorMsg").textContent = msg;
  }

  /* ── 배포 전 점검 안내줄 ─────────────────────────────────────── */
  function renderDevBanner() {
    var banner = qs("devBanner");
    if (banner) banner.hidden = true;
  }

  /* ── 기기 현황 ───────────────────────────────────────────────── */
  function slotData() {
    var s = state.cfg.slots || {};
    var total = Math.max(1, parseInt(s.total, 10) || 100);
    var used = {}, maint = {};
    (Array.isArray(s.inUse) ? s.inUse : []).forEach(function (n) {
      n = parseInt(n, 10);
      if (n >= 1 && n <= total) used[n] = true;
    });
    (Array.isArray(s.maintenance) ? s.maintenance : []).forEach(function (n) {
      n = parseInt(n, 10);
      if (n >= 1 && n <= total) maint[n] = true;
    });
    var nUsed = Object.keys(used).length;
    var nMaint = Object.keys(maint).length;
    var nAvail = Math.max(0, total - nUsed - nMaint);
    return { total: total, used: used, maint: maint, nUsed: nUsed, nMaint: nMaint, nAvail: nAvail };
  }

  function renderSlots() {
    var d = slotData();
    var grid = qs("slotGrid");
    if (!grid) return;
    grid.textContent = "";
    var inventoryVerified = !!state.live || isSet((state.cfg.slots || {}).updatedText);
    grid.hidden = !inventoryVerified;
    var legend = grid.parentElement.querySelector(".legend");
    if (legend) legend.hidden = !inventoryVerified;

    for (var i = 1; inventoryVerified && i <= d.total; i++) {
      var cls = "slot";
      var label, text;
      if (d.maint[i]) { cls += " maint"; text = "점검"; label = "슬롯 " + i + " · 점검 중"; }
      else if (d.used[i]) { cls += " used"; text = (i < 10 ? "0" : "") + i; label = "슬롯 " + i + " · 사용 중"; }
      else { cls += " on"; text = (i < 10 ? "0" : "") + i; label = "슬롯 " + i + " · 신청 가능"; }
      var tile = el("div", cls, text);
      tile.setAttribute("role", "img");
      tile.setAttribute("aria-label", label);
      tile.title = label;
      grid.appendChild(tile);
    }

    qs("nAvail").textContent = inventoryVerified ? d.nAvail : "–";
    qs("nUsed").textContent = inventoryVerified ? d.nUsed : "–";
    qs("nTotal").textContent = inventoryVerified ? d.total : "–";
    qs("nMaint").textContent = inventoryVerified ? d.nMaint : "–";
    qs("statMaint").hidden = d.nMaint === 0;
    qs("legendMaint").hidden = d.nMaint === 0;

    if (qs("secTotal")) qs("secTotal").textContent = inventoryVerified ? d.total + "대" : "확인 중";
    if (qs("secAvail")) qs("secAvail").textContent = inventoryVerified ? d.nAvail + "대" : "확인 중";
    if (qs("secUsed")) qs("secUsed").textContent = inventoryVerified ? d.nUsed + "대" : "확인 중";

    var preorder = !!(state.cfg.slots || {}).preorderMode;
    var badge = qs("heroBadge");
    if (badge) {
      if (preorder) badge.textContent = "사전예약 접수 중 · 오픈 후 순차 접속 안내";
      else badge.textContent = "이용 신청 접수 · 배정 가능 여부 확인 후 안내";
    }

    var meta = qs("slotMeta");
    if (meta) {
      var upt = (state.cfg.slots || {}).updatedText;
      if (state.live) meta.textContent = "AUTO REFRESH · 방금 갱신";
      else if (isSet(upt)) meta.textContent = "수동 갱신 · " + upt;
      else meta.textContent = "현재 재고 확인 중";
    }

    var note = qs("boardNote");
    if (note) {
      note.textContent = preorder
        ? "지금은 사전예약 접수 기간입니다. 오픈이 확정되면 신청 순서대로 카톡으로 안내드립니다."
        : "실제 배정 가능 여부는 신청 후 확인해 드립니다.";
    }
  }

  function loadLiveSlots() {
    var url = (state.cfg.slots || {}).dataUrl;
    if (!isSet(url)) return;
    fetch(url, { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error("slots " + r.status)); })
      .then(function (d) {
        if (!d || typeof d !== "object") return;
        var s = state.cfg.slots;
        if (d.total !== undefined) s.total = d.total;
        if (Array.isArray(d.inUse)) s.inUse = d.inUse;
        else if (Array.isArray(d.used)) s.inUse = d.used;
        if (Array.isArray(d.maintenance)) s.maintenance = d.maintenance;
        if (d.available !== undefined && !Array.isArray(d.inUse) && !Array.isArray(d.used)) {
          var total = Math.max(0, parseInt(d.total || s.total, 10) || 0);
          var avail = Math.max(0, parseInt(d.available, 10) || 0);
          var usedList = [];
          for (var i = 1; i <= total && usedList.length < total - avail; i++) usedList.push(i);
          s.inUse = usedList;
        }
        state.live = true;
        renderSlots();
      })
      .catch(function () { /* 연결 실패 시 config 값 그대로 사용 */ });
  }

  /* ── 요금제 ──────────────────────────────────────────────────── */
  function unitPrice(plan, months, discount) {
    var raw = plan.price * months * (1 - (discount || 0));
    if (months === 1) return Math.round(raw);
    return Math.floor(raw / 1000) * 1000; // 1,000원 단위로 내림
  }

  function periodInfo(months) {
    var list = state.cfg.periods;
    for (var i = 0; i < list.length; i++) if (Number(list[i].months) === Number(months)) return list[i];
    return list[0];
  }

  function planById(id) {
    for (var i = 0; i < state.cfg.plans.length; i++) if (state.cfg.plans[i].id === id) return state.cfg.plans[i];
    return state.cfg.plans[0];
  }

  function planCardPriceNote(plan) {
    var periods = state.cfg.periods.filter(function (p) { return Number(p.months) > 1; });
    if (!periods.length) return "VAT 포함 · 자동 결제 없음";
    return periods.map(function (p) {
      return p.months + "개월 " + fmt(unitPrice(plan, Number(p.months), p.discount)) + "원";
    }).join(" · ") + " (VAT 포함)";
  }

  function saleBadgeText() {
    var p = state.cfg.pricing || {};
    return isSet(p.saleBadge) ? p.saleBadge : "오픈 특가";
  }

  function renderPricing() {
    var grid = qs("plansGrid");
    if (!grid) return;
    grid.textContent = "";
    var preorder = !!(state.cfg.slots || {}).preorderMode;

    state.cfg.plans.forEach(function (plan) {
      var card = el("div", "plan" + (plan.best ? " best" : ""));
      if (plan.best) card.appendChild(el("span", "plan-badge", "가장 많이 선택"));
      card.appendChild(el("h3", "", plan.name));
      card.appendChild(el("p", "desc", plan.desc || ""));

      var price = el("div", "price");
      var nowPrice = Number(plan.price) || 0;
      var wasPrice = Number(plan.originalPrice) || 0;
      if (wasPrice > nowPrice) {
        var head = el("div", "price-head");
        head.appendChild(el("span", "price-badge", saleBadgeText()));
        head.appendChild(el("s", "price-old", fmt(wasPrice) + "원"));
        head.appendChild(el("span", "price-off", Math.round((1 - nowPrice / wasPrice) * 100) + "% 할인"));
        price.appendChild(head);
      }
      var nowRow = el("div", "price-now");
      nowRow.appendChild(el("b", "", fmt(plan.price)));
      nowRow.appendChild(el("span", "", "원 / 1대 · 1개월"));
      price.appendChild(nowRow);
      card.appendChild(price);
      card.appendChild(el("p", "price-note", planCardPriceNote(plan)));

      var ul = el("ul");
      (plan.features || []).forEach(function (f) {
        ul.appendChild(el("li", "", f));
      });
      (plan.excludes || []).forEach(function (f) {
        ul.appendChild(el("li", "no", f));
      });
      card.appendChild(ul);

      var btn = el("button", "btn " + (plan.best ? "btn-primary" : "btn-ghost"), preorder ? "사전예약하기" : "이 요금제로 신청");
      btn.type = "button";
      btn.addEventListener("click", function () {
        state.planId = plan.id;
        setMode("order");
        renderForm();
        renderSummary();
        scrollTo("order");
        var name = qs("fName");
        if (name) setTimeout(function () { try { name.focus({ preventScroll: true }); } catch (e) {} }, 320);
      });
      card.appendChild(btn);
      grid.appendChild(card);
    });

    var s = state.cfg.service;
    var foot = [];
    if (isSet(s.bulkNote)) foot.push(s.bulkNote);
    if (isSet(s.bulkNote2)) foot.push(s.bulkNote2);
    foot.push("자동 결제 없음 · 만료 1일 전 안내");
    qs("priceFoot").textContent = foot.join(" · ");
  }

  /* ── 체험 ────────────────────────────────────────────────────── */
  function trialPriceText() {
    var t = state.cfg.trial;
    var p = Number(t.price) || 0;
    return p > 0 ? fmt(p) + "원" : "무료";
  }

  function renderTrial() {
    var t = state.cfg.trial;
    var section = qs("trial");
    var enabled = t.enabled !== false;

    if (!enabled) {
      if (section) section.hidden = true;
      if (qs("heroTrialTag")) qs("heroTrialTag").hidden = true;
      if (qs("btnModeTrial")) qs("btnModeTrial").hidden = true;
      var heroLink = document.querySelector('a.btn-link[href="#trial"]');
      if (heroLink) heroLink.hidden = true;
      state.mode = "order";
      return;
    }

    var label = isSet(t.label) ? t.label : "시간 단위 체험";
    var hours = isSet(t.hoursLabel) ? t.hoursLabel : "1시간";

    if (qs("heroTrialTag")) qs("heroTrialTag").textContent = label + " 가능";
    if (qs("trialTitle")) qs("trialTitle").textContent = label + "으로 먼저 확인해 보세요.";

    var facts = qs("trialFacts");
    if (facts) {
      facts.textContent = "";
      [label, trialPriceText(), isSet(t.limit) ? t.limit : ""].forEach(function (txt) {
        if (txt) facts.appendChild(el("span", "", txt));
      });
    }

    if (qs("trialVHours")) qs("trialVHours").textContent = hours;
    if (qs("trialVDevice")) qs("trialVDevice").textContent = state.cfg.service.deviceLabel || "안드로이드 실기기 1대";
    if (qs("trialVPrice")) qs("trialVPrice").textContent = trialPriceText();
    if (qs("trialVLimit")) qs("trialVLimit").textContent = isSet(t.limit) ? t.limit : "1인 1회";
    if (qs("trialNote")) qs("trialNote").textContent = isSet(t.note) ? t.note : "";
    if (qs("trialBtn")) qs("trialBtn").textContent = label + " 신청";
    if (qs("btnModeTrial")) qs("btnModeTrial").textContent = label;

    if (qs("trialFormInfo")) {
      qs("trialFormInfo").textContent = label + " · " + hours + " · " + (state.cfg.service.deviceLabel || "안드로이드 실기기 1대") +
        " · " + trialPriceText() + ". 신청서를 보내면 주문번호가 나오고, 그 번호를 카톡 채널로 보내주시면 슬롯 여유를 확인해 접속 링크를 보내드립니다.";
    }
  }

  /* ── 기타 문구(이용 절차 · 장애 정책 · 사업자 정보) ───────────── */
  function renderTexts() {
    var s = state.cfg.service;
    if (qs("totalTime")) qs("totalTime").textContent = isSet(s.totalTimeLabel) ? s.totalTimeLabel : "신청부터 접속 안내까지 보통 10~30분 내 완료";
    if (qs("totalTimeNote")) qs("totalTimeNote").textContent = isSet(s.totalTimeNote) ? s.totalTimeNote : "";
    if (isSet(s.faultPolicy)) {
      if (qs("faultPolicyFeature")) qs("faultPolicyFeature").textContent = s.faultPolicy;
      if (qs("faultPolicyPolicy")) qs("faultPolicyPolicy").textContent = s.faultPolicy;
    }
    if (isSet(s.termsDate)) {
      if (qs("termsDateText")) qs("termsDateText").textContent = s.termsDate;
      if (qs("termsDateModal")) qs("termsDateModal").textContent = s.termsDate;
    }
    if (qs("sumDevice")) qs("sumDevice").textContent = s.deviceLabel || "안드로이드 실기기 1대";
    if (qs("bulkNote")) {
      var b = [];
      if (isSet(s.bulkNote)) b.push(s.bulkNote);
      if (isSet(s.bulkNote2)) b.push(s.bulkNote2);
      qs("bulkNote").textContent = b.join(" ");
    }
  }

  /* ── 푸터(연락처·연도) ─────────────────────────────────── */
  function renderContact() {
    var s = state.cfg.service || {};
    if (qs("footHours")) qs("footHours").textContent = "운영 " + (isSet(s.hours) ? s.hours : "10:00 ~ 22:00");
    if (qs("year")) qs("year").textContent = String(new Date().getFullYear());
  }

  /* ── 카카오톡 채널 링크 ──────────────────────────────────────── */
  function bindKakao() {
    var url = (state.cfg.kakao || {}).openChatUrl;
    var label = (state.cfg.kakao || {}).label;
    var ok = isSet(url) && /^https?:\/\//i.test(String(url).trim());

    Array.prototype.forEach.call(document.querySelectorAll(".js-kakao"), function (a) {
      if (ok) {
        a.href = String(url).trim();
        a.target = "_blank";
        a.rel = "noopener";
        if (label && a.classList.contains("btn")) {
          a.textContent = a.getAttribute("data-keep-label") === "1" ? a.textContent : label;
        }
      } else {
        a.href = "#order";
        a.setAttribute("aria-disabled", "true");
        a.addEventListener("click", function (e) {
          e.preventDefault();
          window.alert("카톡 채널 링크가 아직 설정되지 않았습니다.\nconfig.js 의 kakao.openChatUrl 을 채워 주세요.");
        });
      }
    });
  }

  /* ── 신청 폼 ─────────────────────────────────────────────────── */
  function setMode(mode) {
    state.mode = mode === "trial" && state.cfg.trial.enabled !== false ? "trial" : "order";
    var b1 = qs("btnModeOrder"), b2 = qs("btnModeTrial");
    if (b1) b1.setAttribute("aria-pressed", state.mode === "order" ? "true" : "false");
    if (b2) b2.setAttribute("aria-pressed", state.mode === "trial" ? "true" : "false");
    if (qs("formOrderFields")) qs("formOrderFields").hidden = state.mode !== "order";
    if (qs("formTrialFields")) qs("formTrialFields").hidden = state.mode !== "trial";
    var sb = qs("submitBtn");
    if (sb) {
      sb.textContent = state.mode === "trial"
        ? (isSet(state.cfg.trial.label) ? state.cfg.trial.label : "체험") + " 신청하기"
        : "신청서 보내기";
    }
    var note = qs("formNote");
    if (note) {
      note.classList.remove("err");
      note.textContent = state.mode === "trial"
        ? "체험은 슬롯 여유가 있을 때 진행하며, 자동 결제는 없습니다."
        : "자동 결제는 없고, 만료 1일 전에 미리 안내드립니다.";
    }
    renderSummary();
  }

  function renderForm() {
    var pick = qs("planPick");
    if (pick) {
      pick.textContent = "";
      state.cfg.plans.forEach(function (plan) {
        var lab = el("label");
        var input = document.createElement("input");
        input.type = "radio";
        input.name = "plan";
        input.value = plan.id;
        input.checked = plan.id === state.planId;
        lab.setAttribute("data-checked", plan.id === state.planId ? "true" : "false");
        lab.appendChild(input);
        lab.appendChild(el("span", "n", plan.name));
        lab.appendChild(el("span", "p", fmt(plan.price) + "원"));
        input.addEventListener("change", function () {
          state.planId = plan.id;
          Array.prototype.forEach.call(pick.querySelectorAll("label"), function (l) { l.setAttribute("data-checked", "false"); });
          lab.setAttribute("data-checked", "true");
          renderSummary();
        });
        pick.appendChild(lab);
      });
    }

    var pp = qs("periodPick");
    if (pp) {
      pp.textContent = "";
      state.cfg.periods.forEach(function (p) {
        var months = Number(p.months);
        var lab = el("label");
        var input = document.createElement("input");
        input.type = "radio";
        input.name = "period";
        input.value = String(months);
        input.checked = months === Number(state.months);
        lab.setAttribute("data-checked", months === Number(state.months) ? "true" : "false");
        lab.appendChild(input);
        lab.appendChild(document.createTextNode(p.label || (months + "개월")));
        input.addEventListener("change", function () {
          state.months = months;
          Array.prototype.forEach.call(pp.querySelectorAll("label"), function (l) { l.setAttribute("data-checked", "false"); });
          lab.setAttribute("data-checked", "true");
          renderSummary();
        });
        pp.appendChild(lab);
      });
    }
    var fq = qs("fQty");
    if (fq) {
      fq.value = String(state.qty || 1);
      fq.addEventListener("change", function () {
        var n = parseInt(fq.value, 10);
        state.qty = (n >= 1 && n <= 9) ? n : 1;
        renderSummary();
      });
    }
    var fok = qs("fOrderKind");
    if (fok) {
      fok.value = state.orderKind || "new";
      fok.addEventListener("change", function () {
        state.orderKind = fok.value === "extend" ? "extend" : "new";
        if (qs("extendHint")) qs("extendHint").hidden = state.orderKind !== "extend";
        renderSummary();
      });
    }
    setMode(state.mode);
  }

  function currentAmount() {
    if (state.mode === "trial") return Number(state.cfg.trial.price) || 0;
    var plan = planById(state.planId);
    var per = periodInfo(state.months);
    var qty = state.qty || 1;
    return unitPrice(plan, Number(per.months), per.discount) * qty;
  }

  function renderSummary() {
    var amount = currentAmount();
    var qty = state.qty || 1;
    var deviceLabel = state.mode === "trial"
      ? (state.cfg.service.deviceLabel || "안드로이드 실기기 1대")
      : ("안드로이드 실기기 " + qty + "대");

    if (qs("sumMode")) qs("sumMode").textContent = state.mode === "trial" ? "체험 신청" : "정식 이용";

    if (state.mode === "trial") {
      var t = state.cfg.trial;
      if (qs("sumPlan")) qs("sumPlan").textContent = isSet(t.label) ? t.label : "체험";
      if (qs("sumMonths")) qs("sumMonths").textContent = isSet(t.hoursLabel) ? t.hoursLabel : "1시간";
      if (qs("sumAmount")) qs("sumAmount").textContent = fmt(amount);
      if (qs("sumMonthly")) qs("sumMonthly").textContent = amount > 0 ? "1대 기준 · VAT 포함" : "무료 체험 · 결제 없음";
    } else {
      var plan = planById(state.planId);
      var per = periodInfo(state.months);
      if (qs("sumPlan")) qs("sumPlan").textContent = plan.name;
      if (qs("sumMonths")) qs("sumMonths").textContent = (per.label || per.months + "개월");
      if (qs("sumAmount")) qs("sumAmount").textContent = fmt(amount);
      if (qs("sumMonthly")) {
        qs("sumMonthly").textContent = Number(per.months) > 1
          ? qty + "대 기준 · VAT 포함 · 월 " + fmt(Math.floor(amount / Number(per.months) / 10) * 10) + "원꼴"
          : qty + "대 기준 · VAT 포함";
      }
    }
    if (qs("sumDevice")) qs("sumDevice").textContent = deviceLabel;
  }

  /* ── 접수 ────────────────────────────────────────────────────── */
  function formError(msg, field) {
    var note = qs("formNote");
    if (note) {
      note.classList.add("err");
      note.textContent = msg;
    }
    if (field && field.focus) {
      try { field.focus({ preventScroll: false }); } catch (e) { field.focus(); }
    }
    return null;
  }

  function validPhone(v) {
    var d = String(v).replace(/[\s\-().]/g, "");
    return /^01[016789]\d{7,8}$/.test(d) || /^\+8210\d{7,8}$/.test(d);
  }
  function validKakaoId(v) {
    return /^[A-Za-z0-9._-]{3,30}$/.test(String(v).trim());
  }

  function collectOrder() {
    var name = (qs("fName").value || "").trim();
    var contact = (qs("fContact").value || "").trim();
    var email = (qs("fEmail") ? qs("fEmail").value : "").trim();
    var purpose = qs("fPurpose").value;
    var memo = (qs("fMemo") ? qs("fMemo").value : "").trim();
    var when = (qs("fWhen") ? qs("fWhen").value : "").trim();

    if (!name) return formError("이름(또는 닉네임)을 입력해 주세요.", qs("fName"));
    if (!contact) return formError("연락처를 입력해 주세요. 휴대폰 번호 또는 카톡 ID면 됩니다.", qs("fContact"));
    if (!validPhone(contact) && !validKakaoId(contact)) {
      return formError("연락처 형식을 확인해 주세요. 휴대폰 번호(예: 010-1234-5678) 또는 카톡 ID를 적어주세요.", qs("fContact"));
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return formError("이메일 형식을 확인해 주세요. (비워두셔도 됩니다)", qs("fEmail"));
    }
    if (!purpose) return formError("사용 목적을 선택해 주세요.", qs("fPurpose"));
    if (!qs("ag1").checked || !qs("ag2").checked) return formError("필수 동의 항목 두 가지를 확인해 주세요.");

    var plan = planById(state.planId);
    var per = periodInfo(state.months);
    var amount = currentAmount();
    var parts = kstParts();
    var o = {
      orderNo: "PC-" + parts.year + parts.month + parts.day + "-" + randCode(4),
      mode: state.mode,
      orderKind: state.mode === "trial" ? "trial" : (state.orderKind || "new"),
      planName: state.mode === "trial" ? "체험" : (plan.name + (state.orderKind === "extend" ? " (기간 연장)" : "")),
      planId: state.mode === "trial" ? "" : plan.id,
      monthsLabel: state.mode === "trial" ? (state.cfg.trial.hoursLabel || "") : (per.months + "개월"),
      amount: amount,
      amountText: amount > 0 ? fmt(amount) + "원" : "무료",
      qty: state.mode === "trial" ? 1 : (state.qty || 1),
      device: state.mode === "trial" ? (state.cfg.service.deviceLabel || "안드로이드 실기기 1대") : ("안드로이드 실기기 " + (state.qty || 1) + "대"),
      trialLabel: state.cfg.trial.label || "체험",
      when: when,
      name: name,
      contact: contact,
      email: email,
      purpose: purpose,
      memo: memo,
      ts: parts.year + "-" + parts.month + "-" + parts.day + " " + parts.hour + ":" + parts.minute + " (KST)",
      spam: !!(qs("fCompany") && qs("fCompany").value)
    };
    o.message = buildMessage(o);
    return o;
  }

  function randCode(n) {
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var out = "";
    for (var i = 0; i < n; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
    return out;
  }

  function kstParts() {
    var fmtOpts = { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false };
    var parts;
    try {
      parts = new Intl.DateTimeFormat("en-CA", fmtOpts).formatToParts(new Date());
    } catch (e) {
      var d = new Date();
      parts = [
        { type: "year", value: String(d.getFullYear()) },
        { type: "month", value: ("0" + (d.getMonth() + 1)).slice(-2) },
        { type: "day", value: ("0" + d.getDate()).slice(-2) },
        { type: "hour", value: ("0" + d.getHours()).slice(-2) },
        { type: "minute", value: ("0" + d.getMinutes()).slice(-2) }
      ];
    }
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    if (o.hour === "24") o.hour = "00";
    return o;
  }

  function buildMessage(o) {
    var lines = [];
    lines.push("[리모트랙] " + (o.mode === "trial" ? "체험 신청" : "신규 신청"));
    lines.push("주문번호: " + o.orderNo);
    if (o.mode === "trial") {
      lines.push("체험: " + o.trialLabel + " / " + o.device + " / " + o.amountText);
      if (o.when) lines.push("희망 시간: " + o.when);
    } else {
      lines.push("요금제: " + o.planName + " / " + o.device + " / " + o.monthsLabel);
      lines.push("결제 금액: " + o.amountText);
    }
    lines.push("이름: " + o.name);
    lines.push("연락처: " + o.contact);
    if (o.email) lines.push("이메일: " + o.email);
    lines.push("사용 목적: " + o.purpose);
    if (o.memo) lines.push("요청사항: " + o.memo);
    lines.push("접수: " + o.ts);
    return lines.join("\n");
  }

  function bindForm() {
    var form = qs("orderForm");
    if (!form) return;

    if (qs("btnModeOrder")) qs("btnModeOrder").addEventListener("click", function () { setMode("order"); });
    if (qs("btnModeTrial")) qs("btnModeTrial").addEventListener("click", function () { setMode("trial"); });
    if (qs("trialBtn")) {
      qs("trialBtn").addEventListener("click", function () {
        setMode("trial");
        scrollTo("order");
        var f = qs("fName");
        if (f) setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) {} }, 320);
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var order = collectOrder();
      if (!order) return;
      state.order = order;
      showSuccess(order);
      if (!order.spam) sendNotification(order);
    });

    if (qs("btnReset")) qs("btnReset").addEventListener("click", function () {
      var f = qs("orderForm");
      f.reset();
      setMode("order");
      state.order = null;
      qs("successPanel").hidden = true;
      f.hidden = false;
      var note = qs("formNote");
      note.classList.remove("err");
      setMode(state.mode);
      scrollTo("order");
    });

    if (qs("btnCopyNo")) qs("btnCopyNo").addEventListener("click", function () {
      if (!state.order) return;
      copyText(state.order.orderNo, qs("btnCopyNo"));
    });
    if (qs("btnCopy")) qs("btnCopy").addEventListener("click", function () {
      if (!state.order) return;
      copyText(state.order.message, qs("btnCopy"));
    });
  }

  /* ── 접수 완료 화면 ──────────────────────────────────────────── */
  function showSuccess(o) {
    var form = qs("orderForm");
    var panel = qs("successPanel");
    if (!panel) return;
    form.hidden = true;
    panel.hidden = false;

    qs("successNo").textContent = o.orderNo;

    var preorder = !!(state.cfg.slots || {}).preorderMode;
    var bank = state.cfg.bank || {};
    var bankReady = isSet(bank.bankName) && isSet(bank.accountNumber) && isSet(bank.holder);
    var needsDeposit = o.amount > 0;

    if (o.mode === "trial") {
      qs("successTitle").textContent = (state.cfg.trial.label || "체험") + " 신청이 접수되었습니다";
      qs("successSub").textContent = "주문번호를 복사해 카톡 채널로 보내주세요. 희망하시는 시간이 있으면 함께 알려주세요. 슬롯 여유를 확인해 접속 링크를 보내드립니다.";
    } else {
      qs("successTitle").textContent = "신청서가 접수되었습니다";
      qs("successSub").textContent = preorder
        ? "지금은 사전예약 접수 기간입니다. 오픈이 확정되면 신청 순서대로 카톡으로 안내드립니다."
        : "신청 확인 후 결제 안내를 드립니다. 문의가 필요한 경우 아래 주문번호를 알려주세요.";
    }

    qs("depAmount").textContent = o.amountText;

    var depBox = qs("depositBox");
    var warn = qs("depWarn");
    var showBank = needsDeposit && bankReady && !preorder;

    ["rowBank", "rowAccount", "rowHolder"].forEach(function (id) {
      if (qs(id)) qs(id).hidden = !showBank;
    });
    if (showBank) {
      qs("depBank").textContent = bank.bankName;
      qs("depAccount").textContent = bank.accountNumber;
      qs("depHolder").textContent = bank.holder;
    }
    if (needsDeposit && !preorder && !bankReady) {
      warn.hidden = false;
      warn.textContent = "결제 안내를 기다려 주세요. 문의 시 주문번호를 알려주세요.";
    } else if (needsDeposit && preorder) {
      warn.hidden = false;
      warn.textContent = "지금은 사전예약 기간이라 결제가 없습니다. 오픈 확정 후 결제 안내를 드립니다.";
    } else if (o.amount === 0) {
      warn.hidden = false;
      warn.textContent = "무료 체험이라 결제는 필요 없습니다.";
    } else {
      warn.hidden = true;
      warn.textContent = "";
    }
    if (depBox) depBox.hidden = false;

    var steps = "";
    if (o.mode === "trial") {
      steps = "1. 주문번호를 복사합니다.\n2. 카톡 문의하기로 주문번호를 보냅니다.\n3. 슬롯 여유를 확인해 접속 링크를 보내드립니다.";
    } else if (preorder) {
      steps = "1. 주문번호를 복사합니다.\n2. 카톡 채널로 주문번호를 보냅니다.\n3. 오픈 확정 시 순서대로 결제·접속 안내를 드립니다.";
    } else {
      steps = "1. 주문번호를 복사합니다.\n2. 카톡·문자로 안내받으신 방법에 따라 " + o.amountText + "을 결제합니다.\n3. 결제 확인 및 기기 배정 후 접속 안내를 받습니다.\n4. 내 기기 접속에서 본인 계정으로 로그인합니다.";
    }
    qs("successSteps").textContent = steps;

    var ns = qs("notifyState");
    if (ns) { ns.className = "notify-state"; ns.textContent = ""; }

    var btnKakao = qs("btnKakao");
    if (btnKakao) btnKakao.textContent = "카톡 문의하기";

    try { panel.setAttribute("tabindex", "-1"); panel.focus({ preventScroll: true }); } catch (e) {}
    scrollTo(panel);
  }

  /* ── 복사 ────────────────────────────────────────────────────── */
  function copyText(text, btn) {
    var done = function () {
      if (!btn) return;
      var old = btn.textContent;
      btn.textContent = "복사됨 ✓";
      setTimeout(function () { btn.textContent = old; }, 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { legacyCopy(text); done(); });
    } else {
      legacyCopy(text);
      done();
    }
  }
  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ── 알림 전송 ───────────────────────────────────────────────── */
  function setNotifyState(msg, cls) {
    var ns = qs("notifyState");
    if (!ns) return;
    ns.className = "notify-state" + (cls ? " " + cls : "");
    ns.textContent = msg;
  }

  function postJSON(url, body, headers) {
    return fetch(url, {
      method: "POST",
      headers: Object.assign({ "Content-Type": "application/json" }, headers || {}),
      body: JSON.stringify(body)
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r;
    });
  }

  function sendNotification(o) {
    var cfg = state.cfg.notify || {};
    var provider = String(cfg.provider || "none").toLowerCase();

    if (provider === "none") {
      setNotifyState("자동 알림은 꺼져 있습니다. 위의 주문정보를 복사해 카톡 채널로 보내주세요.", "");
      return;
    }

    setNotifyState("운영자에게 알림을 보내는 중입니다…", "");

    var p;
    try {
      if (provider === "telegram" && isSet(cfg.telegramBotToken) && isSet(cfg.telegramChatId)) {
        p = postJSON("https://api.telegram.org/bot" + String(cfg.telegramBotToken).trim() + "/sendMessage", {
          chat_id: String(cfg.telegramChatId).trim(),
          text: o.message,
          disable_web_page_preview: true
        });
      } else if (provider === "discord" && isSet(cfg.webhookUrl)) {
        p = postJSON(cfg.webhookUrl, { content: o.message.slice(0, 1900), username: "리모트랙 신청" });
      } else if (provider === "gas" && isSet(cfg.webhookUrl)) {
        var body = new URLSearchParams();
        body.set("orderNo", o.orderNo);
        body.set("mode", o.mode);
        body.set("plan", o.planName);
        body.set("months", o.monthsLabel);
        body.set("amount", o.amountText);
        body.set("name", o.name);
        body.set("contact", o.contact);
        body.set("email", o.email || "");
        body.set("purpose", o.purpose);
        body.set("memo", o.memo);
        body.set("when", o.when);
        body.set("ts", o.ts);
        body.set("message", o.message);
        p = fetch(cfg.webhookUrl, { method: "POST", mode: "no-cors", body: body });
      } else if (provider === "web3forms" && isSet(cfg.accessKey)) {
        p = postJSON("https://api.web3forms.com/submit", {
          access_key: cfg.accessKey,
          subject: "[리모트랙] " + o.orderNo + " " + (o.mode === "trial" ? "체험 신청" : "신규 신청"),
          from_name: "리모트랙 신청서",
          name: o.name,
          contact: o.contact,
          email: o.email || "",
          message: o.message,
          botcheck: false
        });
      } else if (provider === "formspree" && isSet(cfg.formId)) {
        p = postJSON("https://formspree.io/f/" + String(cfg.formId).trim(), {
          subject: "[리모트랙] " + o.orderNo,
          message: o.message,
          name: o.name,
          contact: o.contact,
          email: o.email || "",
          orderNo: o.orderNo
        }, { Accept: "application/json" });
      } else {
        setNotifyState("알림 설정이 비어 있어 전송하지 못했습니다(설정 > notify). 위 주문정보를 복사해 카톡 채널로 보내주세요.", "fail");
        return;
      }
    } catch (err) {
      setNotifyState("알림 전송에 실패했습니다. 위 주문정보를 복사해 카톡 채널로 보내주세요.", "fail");
      return;
    }

    p.then(function () {
      if (provider === "gas") {
        setNotifyState(o.mode === "trial" ? "운영자에게 체험 신청 알림을 보냈습니다. 카톡으로 주문번호를 알려주세요." : "운영자에게 신청 알림을 보냈습니다. 결제 안내를 기다려 주세요.", "ok");
      } else {
        setNotifyState(o.mode === "trial" ? "운영자에게 체험 신청 알림을 보냈습니다. 카톡으로 주문번호를 알려주세요." : "운영자에게 신청 알림을 보냈습니다. 결제 안내를 기다려 주세요.", "ok");
      }
    }).catch(function () {
      setNotifyState("자동 알림 전송에 실패했습니다. 번거롭지만 위 주문정보를 복사해 카톡 채널로 보내주세요.", "fail");
    });
  }

  /* ── 약관 모달 ───────────────────────────────────────────────── */
  function bindTerms() {
    var modal = qs("termsModal");
    if (!modal) return;
    var lastFocus = null;

    function open(e) {
      if (e) e.preventDefault();
      lastFocus = document.activeElement;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      if (qs("termsClose")) qs("termsClose").focus();
    }
    function close() {
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    }

    Array.prototype.forEach.call(document.querySelectorAll(".js-terms"), function (btn) {
      btn.addEventListener("click", open);
    });
    if (qs("termsClose")) qs("termsClose").addEventListener("click", close);
    Array.prototype.forEach.call(modal.querySelectorAll("[data-close-terms]"), function (b) {
      b.addEventListener("click", close);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) close();
    });
  }

  /* ── 시작 ────────────────────────────────────────────────────── */
  function safeInit() {
    try {
      init();
    } catch (err) {
      showConfigError("설정 파일 형식이 올바르지 않습니다. (" + (err && err.message ? err.message : err) + ")");
      if (window.console && console.error) console.error(err);
    }
  }

  window.PC = { init: safeInit, state: state };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", safeInit);
  } else {
    safeInit();
  }
})();
