/* ============================================================================
   리모트랙 — app.js
   config.js 의 값으로 화면을 그립니다. 가입·체험·주문·결제는 콘솔에서 합니다.
   ============================================================================ */
(function () {
  "use strict";

  var state = { cfg: null };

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
  /* ── 초기화 ──────────────────────────────────────────────────── */
  function init() {
    var cfg = window.REMOTERACK_CONFIG;
    if (!cfg || typeof cfg !== "object") {
      showConfigError("REMOTERACK_CONFIG 를 찾을 수 없습니다.");
      return;
    }
    state.cfg = cfg;

    cfg.plans = Array.isArray(cfg.plans) ? cfg.plans : [];
    cfg.console = cfg.console || {};
    cfg.pricing = cfg.pricing || {};
    cfg.trial = cfg.trial || { enabled: false, label: "", hoursLabel: "", price: 0 };
    cfg.service = cfg.service || {};
    cfg.kakao = cfg.kakao || {};
    // Presentation-only normalization of legacy configuration text. Do not alter credentials or business data.
    function normalizedCopy(value) {
      if (typeof value !== "string") return value;
      var map = {"접속 장애나 기기 불량이 확인되면 원인을 확인한 뒤 다른 정상 슬롯으로 즉시 교체해 드립니다. 남은 이용 기간은 그대로 이어집니다.":"접속 장애나 기기 불량이 확인되면 원인을 확인하고, 필요한 경우 준비된 정상 기기로 교체합니다. 남은 이용 기간은 유지됩니다.","리모트랙 자체 앱":"리모트랙 웹 원격제어","24시간 장애 대응":"24시간 문의 접수 · 운영시간 내 대응","만료 3일 전":"만료 1일 전"};
      return Object.keys(map).sort(function(x,y){return y.length-x.length;}).reduce(function(v,key){return v.split(key).join(map[key]);},value);
    }
    cfg.plans.forEach(function(plan) {
      if (Array.isArray(plan.features)) plan.features=plan.features.map(normalizedCopy);
    });
    ["faultPolicy","totalTimeNote"].forEach(function(key){if (typeof cfg.service[key]==="string") cfg.service[key]=normalizedCopy(cfg.service[key]);});
    if (cfg.service.totalTimeLabel === "신청부터 접속 안내까지 보통 10~30분 내 완료") cfg.service.totalTimeLabel="신청 확인 후 결제·기기 배정 안내";
    if (!cfg.plans.length) { showConfigError("plans(요금제) 설정이 비어 있습니다."); return; }

    renderPricing();
    renderTrial();
    renderContact();
    renderTexts();
    bindKakao();
    bindTerms();
  }

  function showConfigError(msg) {
    var box = qs("configError");
    if (!box) return;
    box.hidden = false;
    qs("configErrorMsg").textContent = msg;
  }

  /* ── 요금제 ──────────────────────────────────────────────────── */
  // 결제 방식 다섯 가지. 가격은 config.js 에 적힌 확정 금액을 그대로 쓰고, 여기서 할인을 계산하지 않습니다.
  var picked = { way: "1", quantity: 1 };

  function ways(plan) {
    return [
      { id: "1", months: 1, name: "1개월 일시불", total: plan.once },
      { id: "monthly", months: 1, name: "매월 자동 연장", total: plan.monthly, monthly: true }
    ].concat([3, 6, 12].map(function (m) {
      return { id: String(m), months: m, name: m + "개월 선결제", total: plan.terms[m] };
    }));
  }
  function wayOf(plan) {
    return ways(plan).filter(function (w) { return w.id === picked.way; })[0];
  }
  function recurringReady() { return state.cfg.pricing.recurringReady === true; }
  function perMonth(total, months) { return "월 " + fmt(Math.round(total / months)) + "원꼴"; }
  function offList(plan, way) { return Math.floor((1 - way.total / (plan.list * way.months)) * 100); }

  // 고른 요금제·결제 방식·기기 수를 콘솔 주문 화면까지 가져갑니다. 금액은 콘솔 서버가 다시 계산합니다.
  function signupLink(plan, way) {
    var base = isSet(state.cfg.console.signupUrl) ? state.cfg.console.signupUrl : "https://console.remoterack.stream/#/signup";
    return base + "?plan=" + plan.id + "&months=" + way.months + "&qty=" + picked.quantity + (way.monthly ? "&billing=monthly" : "");
  }

  function saleBadgeText() {
    return isSet(state.cfg.pricing.saleBadge) ? state.cfg.pricing.saleBadge : "오픈 특가";
  }

  function renderPricing() {
    renderChoices();
    renderCards();
    renderPriceTable();
    var plans = state.cfg.plans;
    var prices = plans.map(function (p) { return p.once; });
    if (qs("cmpPrice")) qs("cmpPrice").textContent = fmt(Math.min.apply(null, prices)) + "~" + fmt(Math.max.apply(null, prices)) + "원";
    var std = plans.filter(function (p) { return p.id === "std"; })[0];
    if (std && qs("cmpStd")) qs("cmpStd").textContent = "(스탠다드 월 " + fmt(std.once) + "원)";
    var common = qs("commonFeatures");
    if (common) {
      common.textContent = "";
      (state.cfg.commonFeatures || []).forEach(function (f) { common.appendChild(el("li", "", f)); });
    }
    Array.prototype.forEach.call(document.querySelectorAll(".js-recurring-soon"), function (n) { n.hidden = recurringReady(); });
    var s = state.cfg.service;
    if (qs("priceFoot")) qs("priceFoot").textContent = isSet(s.bulkNote) ? s.bulkNote : "";
  }

  function renderChoices() {
    var box = qs("payWays"), count = qs("payCount");
    if (!box || !count) return;
    box.textContent = "";
    ways(state.cfg.plans[0]).forEach(function (w) {
      var label = el("label", "pay-way"), input = el("input");
      input.type = "radio"; input.name = "payWay"; input.value = w.id; input.checked = w.id === picked.way;
      input.addEventListener("change", function () { picked.way = w.id; renderCards(); });
      label.appendChild(input);
      var face = el("span");
      face.appendChild(el("b", "", w.name));
      var least = Math.min.apply(null, state.cfg.plans.map(function (p) { return offList(p, wayFor(p, w.id)); }));
      face.appendChild(el("small", "", w.monthly && !recurringReady() ? "준비 중" : "정가보다 " + least + "% 이상 저렴"));
      label.appendChild(face);
      box.appendChild(label);
    });
    count.textContent = "";
    for (var n = 1; n <= (Number(state.cfg.pricing.maxQuantity) || 1); n++) {
      var option = el("option", "", n + "대");
      option.value = String(n);
      count.appendChild(option);
    }
    count.value = String(picked.quantity);
    count.onchange = function () { picked.quantity = Number(count.value); renderCards(); };
  }
  function wayFor(plan, id) { return ways(plan).filter(function (w) { return w.id === id; })[0]; }

  function renderCards() {
    var grid = qs("plansGrid");
    if (!grid) return;
    grid.textContent = "";
    state.cfg.plans.forEach(function (plan) {
      var way = wayOf(plan), n = picked.quantity, total = way.total * n;
      var card = el("div", "plan" + (plan.best ? " best" : ""));
      card.setAttribute("data-plan", plan.id);
      if (plan.best) card.appendChild(el("span", "plan-badge", "추천 요금제"));
      card.appendChild(el("h3", "", plan.name));
      card.appendChild(el("p", "desc", plan.desc || ""));

      var price = el("div", "price");
      var head = el("div", "price-head");
      if (way.id === "1") head.appendChild(el("span", "price-badge", saleBadgeText()));
      head.appendChild(el("s", "price-old", fmt(plan.list * way.months * n) + "원"));
      head.appendChild(el("span", "price-off", offList(plan, way) + "% 할인"));
      price.appendChild(head);
      var nowRow = el("div", "price-now");
      nowRow.appendChild(el("b", "", fmt(total)));
      nowRow.appendChild(el("span", "", "원"));
      price.appendChild(nowRow);
      card.appendChild(price);
      var note = el("p", "price-note");
      [n + "대", way.name, way.monthly ? "매월 결제" : way.months > 1 ? perMonth(total, way.months) : "한 번만 결제", "부가세 포함"]
        .forEach(function (t, i) { if (i) note.appendChild(document.createTextNode(" · ")); note.appendChild(el("span", "", t)); });
      card.appendChild(note);

      card.appendChild(el("p", "plan-sub", "이 요금제의 특징"));
      var ul = el("ul");
      (plan.features || []).forEach(function (f) { ul.appendChild(el("li", "", f)); });
      (plan.excludes || []).forEach(function (f) { ul.appendChild(el("li", "no", f)); });
      card.appendChild(ul);

      var soon = way.monthly && !recurringReady();
      var btn = el("a", "btn " + (plan.best && !soon ? "btn-primary" : "btn-ghost"), soon ? "정기결제 준비 중" : "가입하고 시작하기");
      if (soon) btn.setAttribute("aria-disabled", "true"); else btn.href = signupLink(plan, way);
      card.appendChild(btn);
      grid.appendChild(card);
    });
  }

  function renderPriceTable() {
    var body = qs("priceRows");
    if (!body) return;
    body.textContent = "";
    ways(state.cfg.plans[0]).forEach(function (w) {
      var row = el("tr"), th = el("th", "", w.name);
      th.scope = "row";
      th.appendChild(el("span", "th-sub", w.monthly ? (recurringReady() ? "언제든 해지" : "준비 중") : "자동 결제 없음"));
      row.appendChild(th);
      state.cfg.plans.forEach(function (plan) {
        var way = wayFor(plan, w.id), td = el("td");
        td.appendChild(el("b", "", fmt(way.total) + "원"));
        td.appendChild(el("span", "th-sub", way.monthly ? "매월 결제" : perMonth(way.total, way.months)));
        row.appendChild(td);
      });
      body.appendChild(row);
    });
    var old = el("tr", "row-list"), name = el("th", "", "일반 월 정가");
    name.scope = "row";
    old.appendChild(name);
    state.cfg.plans.forEach(function (plan) { var td = el("td"); td.appendChild(el("s", "", fmt(plan.list) + "원")); old.appendChild(td); });
    body.insertBefore(old, body.firstChild);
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
      var heroLink = document.querySelector('a.btn-link[href="#trial"]');
      if (heroLink) heroLink.hidden = true;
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
        a.removeAttribute("href");
        a.setAttribute("aria-disabled", "true");
        a.addEventListener("click", function (e) {
          e.preventDefault();
          window.alert("카톡 채널 링크가 아직 설정되지 않았습니다.\nconfig.js 의 kakao.openChatUrl 을 채워 주세요.");
        });
      }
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
