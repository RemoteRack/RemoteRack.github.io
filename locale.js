/* RemoteRack language selector. No external calls; output is text only. */
(() => {
  'use strict';
  const locales = [
    ['ko','KO','🇰🇷','한국어'], ['zh-CN','ZH','🇨🇳','简体中文'],
    ['en','EN','🇺🇸','English'], ['ja','JA','🇯🇵','日本語'],
    ['vi','VI','🇻🇳','Tiếng Việt'], ['id','ID','🇮🇩','Bahasa Indonesia'],
    ['th','TH','🇹🇭','ไทย']
  ];
  const codes = locales.map(x => x[0]);
  const rows = "슬롯 현황|Slot status|设备状态|端末の空き状況|Tình trạng thiết bị|Status perangkat|สถานะอุปกรณ์\n요금|Pricing|价格|料金|Bảng giá|Harga|ราคา\n체험|Trial|体验|お試し|Dùng thử|Uji coba|ทดลองใช้\n이용 방법|How it works|使用方法|ご利用方法|Cách sử dụng|Cara penggunaan|วิธีใช้งาน\nFAQ|FAQ|常见问题|よくある質問|Câu hỏi thường gặp|FAQ|คำถามที่พบบ่อย\n신청하기|Apply|立即申请|申し込む|Đăng ký|Ajukan|สมัคร\n공기계·발열 걱정 끝,|No need for a spare phone.|无需备用手机，无需担心发热。|予備端末や発熱の心配を減らす。|Không cần điện thoại dự phòng.|Tanpa perlu ponsel cadangan.|ไม่ต้องมีโทรศัพท์สำรอง\n24/7 돌아가는 나만의 안드로이드.|Your own Android phone, running 24/7.|专属安卓设备，全天候运行。|24時間使える、あなただけのAndroid端末。|Điện thoại Android riêng của bạn, chạy 24/7.|Ponsel Android khusus Anda, beroperasi 24/7.|มือถือ Android ส่วนตัวที่ทำงานตลอด 24 ชั่วโมง\n실제 안드로이드 실기기 1대를 혼자 쓰는 원격 임대|rent a real Android phone for your exclusive remote use|远程租用一台独享的安卓真机|Android実機1台を専用で遠隔レンタル|thuê riêng một điện thoại Android thật để dùng từ xa|sewa jarak jauh satu ponsel Android fisik khusus untuk Anda|เช่ามือถือ Android เครื่องจริงเพื่อใช้งานทางไกลแบบส่วนตัว\n모바일 게임 24시간 구동|Run mobile games 24/7|手游全天运行|モバイルゲームの24時間稼働|Chạy game di động 24/7|Jalankan gim seluler 24/7|เปิดเกมมือถือได้ตลอดวัน\n앱 QA · 테스트|App QA and testing|应用质检与测试|アプリのQA・テスト|Kiểm thử ứng dụng|QA dan pengujian aplikasi|ตรวจสอบและทดสอบแอป\nSNS · 커머스 운영|Social media and commerce|社交媒体与电商|SNS・EC運用|Mạng xã hội và thương mại|Media sosial dan perdagangan|โซเชียลมีเดียและการค้า\nSNS · 커머스 계정 운영|Social media and commerce accounts|社交媒体与电商账户运营|SNS・ECアカウント運用|Quản lý tài khoản mạng xã hội và thương mại|Pengelolaan akun media sosial dan perdagangan|จัดการบัญชีโซเชียลมีเดียและการค้า\n기기별 독립 IP|Separate IP per device|每台设备独立 IP|端末ごとに独立したIP|IP riêng cho từng thiết bị|IP terpisah per perangkat|IP แยกสำหรับแต่ละอุปกรณ์\n요금 보기|View pricing|查看价格|料金を見る|Xem giá|Lihat harga|ดูราคา\n1시간 체험 →|1-hour trial →|1 小时体验 →|1時間お試し →|Dùng thử 1 giờ →|Uji coba 1 jam →|ทดลองใช้ 1 ชั่วโมง →\n단건 결제 · 자동 결제 없음 · 만료 3일 전 안내|One-time payment · No automatic billing · Notice 3 days before expiry|单次付款 · 不自动扣费 · 到期前 3 天提醒|都度払い・自動決済なし・終了3日前にお知らせ|Thanh toán từng lần · Không tự động gia hạn · Nhắc trước 3 ngày|Bayar sekali · Tanpa tagihan otomatis · Pengingat 3 hari sebelum berakhir|จ่ายครั้งเดียว · ไม่ตัดเงินอัตโนมัติ · แจ้งล่วงหน้า 3 วัน\n신청 가능|Available|可申请|申込可能|Có thể đăng ký|Tersedia|พร้อมให้สมัคร\n사용 중|In use|使用中|使用中|Đang sử dụng|Sedang digunakan|กำลังใช้งาน\n점검|Maintenance|维护|点検|Bảo trì|Pemeliharaan|บำรุงรักษา\n총 슬롯|Total slots|总名额|全スロット|Tổng số chỗ|Total slot|จำนวนทั้งหมด\n점검 · 교체 중|Maintenance or replacement|维护或更换中|点検・交換中|Đang bảo trì hoặc thay thế|Pemeliharaan atau penggantian|กำลังบำรุงรักษาหรือเปลี่ยนเครื่อง\n신청서 작성|Complete the application|填写申请表|申込書の入力|Điền đơn đăng ký|Isi formulir pengajuan|กรอกใบสมัคร\n결제 진행|Make a payment|进行付款|お支払い|Thanh toán|Lakukan pembayaran|ชำระเงิน\n모클루 가입 · 기기 배정|Moclou sign-up and device assignment|注册 Moclou 并分配设备|Moclou登録・端末の割り当て|Đăng ký Moclou và cấp thiết bị|Daftar Moclou dan penetapan perangkat|สมัคร Moclou และจัดสรรเครื่อง\n이런 데 씁니다.|What you can use it for|适用场景|活用例|Bạn có thể dùng để|Contoh penggunaan|ตัวอย่างการใช้งาน\n상담 없이, 한 대부터.|Start with just one device.|一台起租，无需咨询。|相談不要、1台から。|Bắt đầu chỉ với một thiết bị.|Mulai dari satu perangkat.|เริ่มได้จากเครื่องเดียว\n결제가 끝나면 바로 씁니다.|Get started after payment.|付款后即可使用。|お支払い後、すぐに使えます。|Bắt đầu sử dụng sau khi thanh toán.|Mulai menggunakan setelah pembayaran.|เริ่มใช้งานหลังชำระเงิน\n24시간 상시 구동|24-hour operation|24 小时运行|24時間稼働|Hoạt động 24 giờ|Beroperasi 24 jam|ทำงานตลอด 24 ชั่วโมง\n안 되면 바로 교체|Replacement if a device fails|设备故障可更换|不具合時は端末を交換|Thay thiết bị nếu gặp lỗi|Penggantian jika perangkat bermasalah|เปลี่ยนเครื่องเมื่อมีปัญหา\n기기마다 다른 IP|A different IP per device|各设备使用不同 IP|端末ごとに異なるIP|IP khác nhau cho từng thiết bị|IP berbeda untuk setiap perangkat|IP แตกต่างกันสำหรับแต่ละเครื่อง\n1대부터, 셀프 신청|Self-service from one device|一台起租，自助申请|1台からセルフ申し込み|Tự đăng ký từ một thiết bị|Ajukan mandiri mulai satu perangkat|สมัครด้วยตนเองตั้งแต่เครื่องเดียว\n모클루(moclou) 웹 접속|Moclou browser access|通过 Moclou 网页访问|Moclouのウェブアクセス|Truy cập Moclou qua trình duyệt|Akses lewat browser Moclou|เข้าใช้ผ่านเว็บ Moclou\n만료 시 자동 초기화|Automatic reset on expiry|到期自动重置|終了時に自動初期化|Tự động đặt lại khi hết hạn|Reset otomatis saat berakhir|รีเซ็ตอัตโนมัติเมื่อหมดอายุ\n해외 클라우드폰과 무엇이 다를까요?|How is it different from overseas cloud phones?|与海外云手机有什么区别？|海外のクラウド端末との違いは？|Khác gì so với điện thoại đám mây nước ngoài?|Apa bedanya dengan ponsel cloud luar negeri?|ต่างจากคลาวด์โฟนต่างประเทศอย่างไร?\n한 대부터, 한 달 단위로.|One device or more, rented monthly.|一台起租，按月租用。|1台から、1か月単位で。|Từ một thiết bị, thuê theo tháng.|Sewa bulanan mulai dari satu perangkat.|เช่าเป็นรายเดือน เริ่มจากหนึ่งเครื่อง\n1시간 체험으로 먼저 확인해 보세요.|Try it first for one hour.|先体验一小时。|まずは1時間お試しください。|Hãy dùng thử một giờ trước.|Coba dulu selama satu jam.|ลองใช้งานหนึ่งชั่วโมงก่อน\n체험 신청하기|Request a trial|申请体验|お試しを申し込む|Đăng ký dùng thử|Ajukan uji coba|สมัครทดลองใช้\n카톡으로 시간 문의|Ask about availability on KakaoTalk|通过 KakaoTalk 咨询时段|KakaoTalkで時間を確認|Hỏi thời gian qua KakaoTalk|Tanyakan waktu lewat KakaoTalk|สอบถามเวลาทาง KakaoTalk\n이용 신청서|Application form|申请表|利用申込書|Đơn đăng ký sử dụng|Formulir pengajuan|ใบสมัครใช้งาน\n정식 이용 신청|Apply for access|申请正式使用|利用を申し込む|Đăng ký sử dụng|Ajukan akses|สมัครใช้งาน\n체험 신청|Trial request|体验申请|お試し申し込み|Đăng ký dùng thử|Ajukan uji coba|สมัครทดลองใช้\n신청 구분|Application type|申请类型|申込区分|Loại đăng ký|Jenis pengajuan|ประเภทการสมัคร\n신규 신청|New application|新申请|新規申し込み|Đăng ký mới|Pengajuan baru|สมัครใหม่\n기존 기기 기간 연장|Extend an existing rental|续租现有设备|既存端末の期間延長|Gia hạn thiết bị đang thuê|Perpanjang sewa perangkat|ต่ออายุอุปกรณ์เดิม\n신청 대수 (1~9대)|Quantity (1–9)|申请数量（1–9 台）|申込台数（1～9台）|Số lượng (1–9 thiết bị)|Jumlah (1–9 perangkat)|จำนวน (1–9 เครื่อง)\n이름 (또는 닉네임)|Name or nickname|姓名或昵称|名前またはニックネーム|Tên hoặc biệt danh|Nama atau nama panggilan|ชื่อหรือชื่อเล่น\n필수|Required|必填|必須|Bắt buộc|Wajib|จำเป็น\n연락처|Contact|联系方式|連絡先|Thông tin liên hệ|Kontak|ข้อมูลติดต่อ\n이메일 (선택 · 접속 안내 수신용)|Email (optional; access instructions)|电子邮箱（选填，用于接收访问说明）|メール（任意・接続案内用）|Email (không bắt buộc; nhận hướng dẫn truy cập)|Email (opsional; petunjuk akses)|อีเมล (ไม่บังคับ สำหรับคำแนะนำการเข้าใช้)\n사용 목적|Purpose|使用目的|用途|Mục đích sử dụng|Tujuan penggunaan|วัตถุประสงค์\n선택해 주세요|Select one|请选择|選択してください|Chọn một mục|Pilih salah satu|โปรดเลือก\n모바일 게임 (24시간 구동 · 서브 계정)|Mobile games (always-on or secondary account)|手游（全天运行或副账号）|モバイルゲーム（24時間・サブアカウント）|Game di động (24/7 hoặc tài khoản phụ)|Gim seluler (24/7 atau akun kedua)|เกมมือถือ (ตลอดวันหรือบัญชีรอง)\n기타 (상담)|Other (contact us)|其他（咨询）|その他（ご相談）|Khác (liên hệ tư vấn)|Lainnya (konsultasi)|อื่น ๆ (ติดต่อสอบถาม)\n요청사항 (선택)|Notes (optional)|备注（选填）|ご要望（任意）|Ghi chú (không bắt buộc)|Catatan (opsional)|หมายเหตุ (ไม่บังคับ)\n신청서 보내기|Submit application|提交申请|申込書を送信|Gửi đơn đăng ký|Kirim pengajuan|ส่งใบสมัคร\n신청부터 접속까지, 네 단계.|From application to access in four steps.|申请到访问，只需四步。|申し込みから接続までの4ステップ。|Bốn bước từ đăng ký đến truy cập.|Empat langkah dari pengajuan hingga akses.|สี่ขั้นตอนตั้งแต่สมัครจนเข้าใช้\n요금제 선택 · 신청서 작성|Choose a plan and apply|选择套餐并填写申请|プラン選択・申し込み|Chọn gói và đăng ký|Pilih paket dan ajukan|เลือกแพ็กเกจและสมัคร\n결제 안내 확인 후 결제|Pay after reviewing the instructions|查看付款说明后付款|案内を確認してお支払い|Thanh toán sau khi xem hướng dẫn|Bayar setelah membaca petunjuk|ชำระเงินหลังอ่านคำแนะนำ\n결제 확인 · 모클루 계정 등록|Payment confirmation and Moclou registration|确认付款并注册 Moclou|入金確認・Moclou登録|Xác nhận thanh toán và đăng ký Moclou|Konfirmasi pembayaran dan daftar Moclou|ยืนยันการชำระเงินและสมัคร Moclou\n웹 대시보드에서 바로 접속|Connect from the web dashboard|从网页控制台连接|ウェブダッシュボードから接続|Kết nối từ bảng điều khiển web|Hubungkan dari dasbor web|เชื่อมต่อจากแดชบอร์ดเว็บ\n자주 묻는 것들.|Frequently asked questions|常见问题|よくある質問|Câu hỏi thường gặp|Pertanyaan umum|คำถามที่พบบ่อย\n구분|Type|类型|区分|Loại|Jenis|ประเภท\n정식 이용|Regular access|正式使用|通常利用|Sử dụng chính thức|Akses reguler|ใช้งานทั่วไป\n선택 요금제|Selected plan|所选套餐|選択プラン|Gói đã chọn|Paket terpilih|แพ็กเกจที่เลือก\n이용 기간|Rental period|租用期限|利用期間|Thời hạn thuê|Masa sewa|ระยะเวลาเช่า\n결제 금액|Amount due|应付金额|お支払い金額|Số tiền thanh toán|Jumlah pembayaran|ยอดชำระ\n카톡 문의하기|Ask on KakaoTalk|通过 KakaoTalk 咨询|KakaoTalkで問い合わせ|Hỏi qua KakaoTalk|Hubungi via KakaoTalk|สอบถามทาง KakaoTalk\n카톡 문의|KakaoTalk inquiry|KakaoTalk 咨询|KakaoTalk問い合わせ|Liên hệ KakaoTalk|Tanya via KakaoTalk|สอบถาม KakaoTalk\n요금제|Plan|套餐|プラン|Gói dịch vụ|Paket|แพ็กเกจ\n기간|Period|时长|期間|Thời hạn|Masa sewa|ระยะเวลา\n기기|Device|设备|端末|Thiết bị|Perangkat|อุปกรณ์\n정가|List price|原价|通常価格|Giá niêm yết|Harga normal|ราคาปกติ\n월 기준|Per month|按月|月あたり|Mỗi tháng|Per bulan|ต่อเดือน";
  const catalog = new Map(rows.trim().split('\n').map(line => {
    const fields = line.split('|');
    const [ko,en,zh,ja,vi,id,th]=fields;
    return [ko, [ko,zh,en,ja,vi,id,th]];
  }));
  const storageKey = 'rr.locale';
  const getSaved = () => { try { return localStorage.getItem(storageKey); } catch (_) { return null; } };
  const setSaved = (lang) => { try { localStorage.setItem(storageKey,lang); } catch (_) {} };
  const lookup = (text, lang) => catalog.get(text.trim().replace(/\s+/g,' '))?.[codes.indexOf(lang)] ?? null;
  const notices = [
    '',
    '部分说明仅有韩文。提交前，请切换至韩文并阅读适用条款及隐私同意内容。',
    'Some details are available only in Korean. Switch to Korean and review the service terms and privacy consent before submitting.',
    '一部の説明は韓国語のみです。送信前に韓国語に切り替え、利用規約と個人情報の同意事項を確認してください。',
    'Một số nội dung chỉ có bằng tiếng Hàn. Hãy chuyển sang tiếng Hàn để đọc điều khoản và nội dung đồng ý về quyền riêng tư trước khi gửi.',
    'Sebagian informasi hanya tersedia dalam bahasa Korea. Beralih ke bahasa Korea dan tinjau ketentuan serta persetujuan privasi sebelum mengirim.',
    'ข้อมูลบางส่วนมีเฉพาะภาษาเกาหลี โปรดเปลี่ยนเป็นภาษาเกาหลีและอ่านข้อกำหนดและความยินยอมด้านข้อมูลส่วนบุคคลก่อนส่ง'
  ];
  const switchText = ['', '切换至韩文', 'Switch to Korean', '韓国語に切り替える', 'Chuyển sang tiếng Hàn', 'Beralih ke bahasa Korea', 'เปลี่ยนเป็นภาษาเกาหลี'];
  const langLabels = ['언어 선택','选择语言','Select language','言語を選択','Chọn ngôn ngữ','Pilih bahasa','เลือกภาษา'];

  function init() {
    const holder = document.querySelector('nav .nav-cta');
    if (!holder || document.getElementById('rr-lang-picker')) return;
    const root=document.createElement('div'); root.className='rr-lang-picker'; root.id='rr-lang-picker';
    const trigger=document.createElement('button'); trigger.type='button'; trigger.className='rr-lang-trigger';
    trigger.setAttribute('aria-haspopup','listbox'); trigger.setAttribute('aria-expanded','false');
    trigger.setAttribute('aria-controls','rr-lang-options');
    const activeFlag=document.createElement('span'); activeFlag.setAttribute('aria-hidden','true');
    const activeCode=document.createElement('span');
    const caret=document.createElement('span'); caret.className='rr-lang-chevron'; caret.setAttribute('aria-hidden','true');
    trigger.append(activeFlag,activeCode,caret);
    const list=document.createElement('div'); list.id='rr-lang-options'; list.className='rr-lang-options'; list.hidden=true;
    list.setAttribute('role','listbox');
    const buttons = locales.map(([lang,code,flag,name]) => {
      const btn=document.createElement('button'); btn.type='button';
      btn.setAttribute('role','option'); btn.setAttribute('lang',lang); btn.tabIndex=-1;
      const icon=document.createElement('span'); icon.textContent=flag; icon.setAttribute('aria-hidden','true');
      const text=document.createElement('span'); text.textContent=name;
      const tick=document.createElement('span'); tick.textContent='✓'; tick.className='rr-lang-tick'; tick.setAttribute('aria-hidden','true');
      btn.append(icon,text,tick); btn.addEventListener('click',()=>{ setLocale(lang); close(true); });
      list.append(btn); return btn;
    });
    root.append(trigger,list); holder.append(root);

    let locale = codes.includes(getSaved()) ? getSaved() : 'ko';
    const form=document.getElementById('orderForm');
    const notice=document.createElement('div'); notice.className='rr-lang-consent'; notice.hidden=true;
    notice.setAttribute('role','status'); notice.setAttribute('tabindex','-1'); notice.dataset.rrI18nIgnore='1';
    const noticeText=document.createElement('span'); const reset=document.createElement('button');
    reset.type='button'; reset.className='rr-lang-reset'; reset.addEventListener('click',()=>{
      setLocale('ko'); document.getElementById('ag1')?.focus();
    });
    notice.append(noticeText,reset);
    if (form) {
      const submit=form.querySelector('#submitBtn');
      if (submit) submit.before(notice); else form.prepend(notice);
      // Leave the existing checkout handler intact, but don't accept untranslated consent.
      form.addEventListener('submit', event => {
        if (locale==='ko') return;
        event.preventDefault(); event.stopImmediatePropagation(); notice.focus();
      },true);
    }

    const base=new WeakMap();
    // Exclude footer, contract/privacy notices, private entries, and the chooser itself.
    const selector='nav .nav-links, nav .nav-cta, header.hero, section:not(#policy), .mobile-cta, .mobile-bar';
    const excluded='footer, #policy, #termsModal, .js-terms, label[for="ag1"], label[for="ag2"], .privacy-note, .privacy-hint, input, textarea, #rr-lang-picker, [data-rr-i18n-ignore]';
    const blocks=Array.from(document.querySelectorAll(selector)).filter(el=>!el.closest(excluded));
    const updateText = n => {
      if (!n.parentElement || n.parentElement.closest(excluded)) return;
      const current=n.nodeValue;
      const record=base.get(n);
      if (record?.rendered===current && locale===record.locale) return;
      const original=record?.rendered===current ? record.source : current;
      const translated=lookup(original,locale);
      // Keep leading/trailing whitespace e.g. in labels with a child <span>.
      const value=translated===null ? original : original.replace(/\S[\s\S]*\S|\S/,()=>translated);
      base.set(n,{source:original,rendered:value,locale});
      if (value!==current) n.nodeValue=value;
    };
    let queued=false;
    const refresh=()=>{
      queued=false;
      for (const el of blocks) {
        const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
        for (let node=walker.nextNode();node;node=walker.nextNode()) updateText(node);
      }
    };
    if (typeof MutationObserver==='function') {
      const observer=new MutationObserver(()=>{ if(!queued){queued=true; requestAnimationFrame(refresh);} });
      blocks.forEach(el=>observer.observe(el,{subtree:true,childList:true,characterData:true}));
    }
    function close(focus=false){ list.hidden=true; trigger.setAttribute('aria-expanded','false'); if(focus)trigger.focus(); }
    function open(){ list.hidden=false; trigger.setAttribute('aria-expanded','true'); buttons[codes.indexOf(locale)].focus(); }
    trigger.addEventListener('click',()=>list.hidden?open():close());
    trigger.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open();}});
    root.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!list.hidden){e.preventDefault();close(true);return;}
      const i=buttons.indexOf(document.activeElement);
      const next={ArrowDown:(i+1)%buttons.length,ArrowUp:(i-1+buttons.length)%buttons.length,Home:0,End:buttons.length-1}[e.key];
      if(i>=0&&next!==undefined){ e.preventDefault();buttons[next].focus(); }
    });
    root.addEventListener('focusout',e=>{if(e.relatedTarget && !root.contains(e.relatedTarget))close();});
    document.addEventListener('click',e=>{if(!root.contains(e.target))close();});
    function setLocale(lang) {
      locale=codes.includes(lang) ? lang : 'ko';
      setSaved(locale);
      const i=codes.indexOf(locale);
      document.documentElement.lang=locale;
      activeFlag.textContent=locales[i][2]; activeCode.textContent=locales[i][1];
      trigger.setAttribute('aria-label', langLabels[i]+': '+locales[i][3]);
      list.setAttribute('aria-label',langLabels[i]);
      buttons.forEach((btn,j)=>btn.setAttribute('aria-selected',String(i===j)));
      noticeText.textContent=notices[i]; reset.textContent=switchText[i]; notice.hidden=i===0;
      refresh();
    }
    setLocale(locale);
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();
