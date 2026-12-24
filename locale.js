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
  const rows = "테스트 콘솔|Test console|测试控制台|テストコンソール|Bản thử|Konsol uji|คอนโซลทดสอบ\n슬롯 현황|Slot status|设备状态|端末の空き状況|Tình trạng thiết bị|Status perangkat|สถานะอุปกรณ์\n요금|Pricing|价格|料金|Bảng giá|Harga|ราคา\n체험|Trial|体验|お試し|Dùng thử|Uji coba|ทดลองใช้\n이용 방법|How it works|使用方法|ご利用方法|Cách sử dụng|Cara penggunaan|วิธีใช้งาน\nFAQ|FAQ|常见问题|よくある質問|Câu hỏi thường gặp|FAQ|คำถามที่พบบ่อย\n신청하기|Apply|立即申请|申し込む|Đăng ký|Ajukan|สมัคร\n공기계·발열 걱정 끝,|No need for a spare phone.|无需备用手机，无需担心发热。|予備端末や発熱の心配を減らす。|Không cần điện thoại dự phòng.|Tanpa perlu ponsel cadangan.|ไม่ต้องมีโทรศัพท์สำรอง\n24/7 돌아가는 나만의 안드로이드.|Your own Android phone, running 24/7.|专属安卓设备，全天候运行。|24時間使える、あなただけのAndroid端末。|Điện thoại Android riêng của bạn, chạy 24/7.|Ponsel Android khusus Anda, beroperasi 24/7.|มือถือ Android ส่วนตัวที่ทำงานตลอด 24 ชั่วโมง\n실제 안드로이드 실기기 1대를 혼자 쓰는 원격 임대|rent a real Android phone for your exclusive remote use|远程租用一台独享的安卓真机|Android実機1台を専用で遠隔レンタル|thuê riêng một điện thoại Android thật để dùng từ xa|sewa jarak jauh satu ponsel Android fisik khusus untuk Anda|เช่ามือถือ Android เครื่องจริงเพื่อใช้งานทางไกลแบบส่วนตัว\n모바일 게임 24시간 구동|Run mobile games 24/7|手游全天运行|モバイルゲームの24時間稼働|Chạy game di động 24/7|Jalankan gim seluler 24/7|เปิดเกมมือถือได้ตลอดวัน\n앱 QA · 테스트|App QA and testing|应用质检与测试|アプリのQA・テスト|Kiểm thử ứng dụng|QA dan pengujian aplikasi|ตรวจสอบและทดสอบแอป\nSNS · 커머스 운영|Social media and commerce|社交媒体与电商|SNS・EC運用|Mạng xã hội và thương mại|Media sosial dan perdagangan|โซเชียลมีเดียและการค้า\nSNS · 커머스 계정 운영|Social media and commerce accounts|社交媒体与电商账户运营|SNS・ECアカウント運用|Quản lý tài khoản mạng xã hội và thương mại|Pengelolaan akun media sosial dan perdagangan|จัดการบัญชีโซเชียลมีเดียและการค้า\n기기별 독립 IP|Separate IP per device|每台设备独立 IP|端末ごとに独立したIP|IP riêng cho từng thiết bị|IP terpisah per perangkat|IP แยกสำหรับแต่ละอุปกรณ์\n요금 보기|View pricing|查看价格|料金を見る|Xem giá|Lihat harga|ดูราคา\n1시간 체험 →|1-hour trial →|1 小时体验 →|1時間お試し →|Dùng thử 1 giờ →|Uji coba 1 jam →|ทดลองใช้ 1 ชั่วโมง →\n단건 결제 · 자동 결제 없음 · 만료 1일 전 안내|One-time payment · No automatic billing · Notice 1 day before expiry|单次付款 · 不自动扣费 · 到期前 1 天提醒|都度払い・自動決済なし・終了1日前にお知らせ|Thanh toán từng lần · Không tự động gia hạn · Nhắc trước 1 ngày|Bayar sekali · Tanpa tagihan otomatis · Pengingat 1 hari sebelum berakhir|จ่ายครั้งเดียว · ไม่ตัดเงินอัตโนมัติ · แจ้งล่วงหน้า 1 วัน\n신청 가능|Available|可申请|申込可能|Có thể đăng ký|Tersedia|พร้อมให้สมัคร\n사용 중|In use|使用中|使用中|Đang sử dụng|Sedang digunakan|กำลังใช้งาน\n점검|Maintenance|维护|点検|Bảo trì|Pemeliharaan|บำรุงรักษา\n총 슬롯|Total slots|总名额|全スロット|Tổng số chỗ|Total slot|จำนวนทั้งหมด\n점검 · 교체 중|Maintenance or replacement|维护或更换中|点検・交換中|Đang bảo trì hoặc thay thế|Pemeliharaan atau penggantian|กำลังบำรุงรักษาหรือเปลี่ยนเครื่อง\n신청서 작성|Complete the application|填写申请表|申込書の入力|Điền đơn đăng ký|Isi formulir pengajuan|กรอกใบสมัคร\n결제 진행|Make a payment|进行付款|お支払い|Thanh toán|Lakukan pembayaran|ชำระเงิน\n모클루 가입 · 기기 배정|Moclou sign-up and device assignment|注册 Moclou 并分配设备|Moclou登録・端末の割り当て|Đăng ký Moclou và cấp thiết bị|Daftar Moclou dan penetapan perangkat|สมัคร Moclou และจัดสรรเครื่อง\n이런 데 씁니다.|What you can use it for|适用场景|活用例|Bạn có thể dùng để|Contoh penggunaan|ตัวอย่างการใช้งาน\n상담 없이, 한 대부터.|Start with just one device.|一台起租，无需咨询。|相談不要、1台から。|Bắt đầu chỉ với một thiết bị.|Mulai dari satu perangkat.|เริ่มได้จากเครื่องเดียว\n결제가 끝나면 바로 씁니다.|Get started after payment.|付款后即可使用。|お支払い後、すぐに使えます。|Bắt đầu sử dụng sau khi thanh toán.|Mulai menggunakan setelah pembayaran.|เริ่มใช้งานหลังชำระเงิน\n24시간 상시 구동|24-hour operation|24 小时运行|24時間稼働|Hoạt động 24 giờ|Beroperasi 24 jam|ทำงานตลอด 24 ชั่วโมง\n안 되면 바로 교체|Replacement if a device fails|设备故障可更换|不具合時は端末を交換|Thay thiết bị nếu gặp lỗi|Penggantian jika perangkat bermasalah|เปลี่ยนเครื่องเมื่อมีปัญหา\n기기마다 다른 IP|A different IP per device|各设备使用不同 IP|端末ごとに異なるIP|IP khác nhau cho từng thiết bị|IP berbeda untuk setiap perangkat|IP แตกต่างกันสำหรับแต่ละเครื่อง\n1대부터, 셀프 신청|Self-service from one device|一台起租，自助申请|1台からセルフ申し込み|Tự đăng ký từ một thiết bị|Ajukan mandiri mulai satu perangkat|สมัครด้วยตนเองตั้งแต่เครื่องเดียว\n모클루(moclou) 웹 접속|Moclou browser access|通过 Moclou 网页访问|Moclouのウェブアクセス|Truy cập Moclou qua trình duyệt|Akses lewat browser Moclou|เข้าใช้ผ่านเว็บ Moclou\n만료 시 자동 초기화|Automatic reset on expiry|到期自动重置|終了時に自動初期化|Tự động đặt lại khi hết hạn|Reset otomatis saat berakhir|รีเซ็ตอัตโนมัติเมื่อหมดอายุ\n해외 클라우드폰과 무엇이 다를까요?|How is it different from overseas cloud phones?|与海外云手机有什么区别？|海外のクラウド端末との違いは？|Khác gì so với điện thoại đám mây nước ngoài?|Apa bedanya dengan ponsel cloud luar negeri?|ต่างจากคลาวด์โฟนต่างประเทศอย่างไร?\n한 대부터, 한 달 단위로.|One device or more, rented monthly.|一台起租，按月租用。|1台から、1か月単位で。|Từ một thiết bị, thuê theo tháng.|Sewa bulanan mulai dari satu perangkat.|เช่าเป็นรายเดือน เริ่มจากหนึ่งเครื่อง\n1시간 체험으로 먼저 확인해 보세요.|Try it first for one hour.|先体验一小时。|まずは1時間お試しください。|Hãy dùng thử một giờ trước.|Coba dulu selama satu jam.|ลองใช้งานหนึ่งชั่วโมงก่อน\n체험 신청하기|Request a trial|申请体验|お試しを申し込む|Đăng ký dùng thử|Ajukan uji coba|สมัครทดลองใช้\n카톡으로 시간 문의|Ask about availability on KakaoTalk|通过 KakaoTalk 咨询时段|KakaoTalkで時間を確認|Hỏi thời gian qua KakaoTalk|Tanyakan waktu lewat KakaoTalk|สอบถามเวลาทาง KakaoTalk\n이용 신청서|Application form|申请表|利用申込書|Đơn đăng ký sử dụng|Formulir pengajuan|ใบสมัครใช้งาน\n정식 이용 신청|Apply for access|申请正式使用|利用を申し込む|Đăng ký sử dụng|Ajukan akses|สมัครใช้งาน\n체험 신청|Trial request|体验申请|お試し申し込み|Đăng ký dùng thử|Ajukan uji coba|สมัครทดลองใช้\n신청 구분|Application type|申请类型|申込区分|Loại đăng ký|Jenis pengajuan|ประเภทการสมัคร\n신규 신청|New application|新申请|新規申し込み|Đăng ký mới|Pengajuan baru|สมัครใหม่\n기존 기기 기간 연장|Extend an existing rental|续租现有设备|既存端末の期間延長|Gia hạn thiết bị đang thuê|Perpanjang sewa perangkat|ต่ออายุอุปกรณ์เดิม\n신청 대수 (1~9대)|Quantity (1–9)|申请数量（1–9 台）|申込台数（1～9台）|Số lượng (1–9 thiết bị)|Jumlah (1–9 perangkat)|จำนวน (1–9 เครื่อง)\n이름 (또는 닉네임)|Name or nickname|姓名或昵称|名前またはニックネーム|Tên hoặc biệt danh|Nama atau nama panggilan|ชื่อหรือชื่อเล่น\n필수|Required|必填|必須|Bắt buộc|Wajib|จำเป็น\n연락처|Contact|联系方式|連絡先|Thông tin liên hệ|Kontak|ข้อมูลติดต่อ\n이메일 (선택 · 접속 안내 수신용)|Email (optional; access instructions)|电子邮箱（选填，用于接收访问说明）|メール（任意・接続案内用）|Email (không bắt buộc; nhận hướng dẫn truy cập)|Email (opsional; petunjuk akses)|อีเมล (ไม่บังคับ สำหรับคำแนะนำการเข้าใช้)\n사용 목적|Purpose|使用目的|用途|Mục đích sử dụng|Tujuan penggunaan|วัตถุประสงค์\n선택해 주세요|Select one|请选择|選択してください|Chọn một mục|Pilih salah satu|โปรดเลือก\n모바일 게임 (24시간 구동 · 서브 계정)|Mobile games (always-on or secondary account)|手游（全天运行或副账号）|モバイルゲーム（24時間・サブアカウント）|Game di động (24/7 hoặc tài khoản phụ)|Gim seluler (24/7 atau akun kedua)|เกมมือถือ (ตลอดวันหรือบัญชีรอง)\n기타 (상담)|Other (contact us)|其他（咨询）|その他（ご相談）|Khác (liên hệ tư vấn)|Lainnya (konsultasi)|อื่น ๆ (ติดต่อสอบถาม)\n요청사항 (선택)|Notes (optional)|备注（选填）|ご要望（任意）|Ghi chú (không bắt buộc)|Catatan (opsional)|หมายเหตุ (ไม่บังคับ)\n신청서 보내기|Submit application|提交申请|申込書を送信|Gửi đơn đăng ký|Kirim pengajuan|ส่งใบสมัคร\n신청부터 접속까지, 네 단계.|From application to access in four steps.|申请到访问，只需四步。|申し込みから接続までの4ステップ。|Bốn bước từ đăng ký đến truy cập.|Empat langkah dari pengajuan hingga akses.|สี่ขั้นตอนตั้งแต่สมัครจนเข้าใช้\n요금제 선택 · 신청서 작성|Choose a plan and apply|选择套餐并填写申请|プラン選択・申し込み|Chọn gói và đăng ký|Pilih paket dan ajukan|เลือกแพ็กเกจและสมัคร\n결제 안내 확인 후 결제|Pay after reviewing the instructions|查看付款说明后付款|案内を確認してお支払い|Thanh toán sau khi xem hướng dẫn|Bayar setelah membaca petunjuk|ชำระเงินหลังอ่านคำแนะนำ\n결제 확인 · 모클루 계정 등록|Payment confirmation and Moclou registration|确认付款并注册 Moclou|入金確認・Moclou登録|Xác nhận thanh toán và đăng ký Moclou|Konfirmasi pembayaran dan daftar Moclou|ยืนยันการชำระเงินและสมัคร Moclou\n웹 대시보드에서 바로 접속|Connect from the web dashboard|从网页控制台连接|ウェブダッシュボードから接続|Kết nối từ bảng điều khiển web|Hubungkan dari dasbor web|เชื่อมต่อจากแดชบอร์ดเว็บ\n자주 묻는 것들.|Frequently asked questions|常见问题|よくある質問|Câu hỏi thường gặp|Pertanyaan umum|คำถามที่พบบ่อย\n구분|Type|类型|区分|Loại|Jenis|ประเภท\n정식 이용|Regular access|正式使用|通常利用|Sử dụng chính thức|Akses reguler|ใช้งานทั่วไป\n선택 요금제|Selected plan|所选套餐|選択プラン|Gói đã chọn|Paket terpilih|แพ็กเกจที่เลือก\n이용 기간|Rental period|租用期限|利用期間|Thời hạn thuê|Masa sewa|ระยะเวลาเช่า\n결제 금액|Amount due|应付金额|お支払い金額|Số tiền thanh toán|Jumlah pembayaran|ยอดชำระ\n카톡 문의하기|Ask on KakaoTalk|通过 KakaoTalk 咨询|KakaoTalkで問い合わせ|Hỏi qua KakaoTalk|Hubungi via KakaoTalk|สอบถามทาง KakaoTalk\n카톡 문의|KakaoTalk inquiry|KakaoTalk 咨询|KakaoTalk問い合わせ|Liên hệ KakaoTalk|Tanya via KakaoTalk|สอบถาม KakaoTalk\n요금제|Plan|套餐|プラン|Gói dịch vụ|Paket|แพ็กเกจ\n기간|Period|时长|期間|Thời hạn|Masa sewa|ระยะเวลา\n기기|Device|设备|端末|Thiết bị|Perangkat|อุปกรณ์\n정가|List price|原价|通常価格|Giá niêm yết|Harga normal|ราคาปกติ\n월 기준|Per month|按月|月あたり|Mỗi tháng|Per bulan|ต่อเดือน";
  const catalog = new Map(rows.trim().split('\n').map(line => {
    const fields = line.split('|');
    const [ko,en,zh,ja,vi,id,th]=fields;
    return [ko, [ko,zh,en,ja,vi,id,th]];
  }));
  const storageKey = 'rr.locale';
  const getSaved = () => { try { return localStorage.getItem(storageKey); } catch (_) { return null; } };
  const setSaved = (lang) => { try { localStorage.setItem(storageKey,lang); } catch (_) {} };
  // Full storefront UI coverage is maintained for English and Simplified Chinese.
  const extra = new Map([
[
"리모트랙 — 안드로이드 실기기 1대를 내 손안에, 한 달 단위로",
[
"RemoteRack — Rent a real Android phone by the month",
"RemoteRack — 按月租用安卓真机"
]
],
[
"설정 파일(config.js)을 읽지 못했습니다.",
[
"Could not load the configuration file (config.js).",
"未能读取配置文件（config.js）。"
]
],
[
"index.html과 같은 폴더에",
[
"Look in the same folder as index.html for",
"请在 index.html 所在目录中查找"
]
],
[
"가 있는지, 수정한 곳의 따옴표·쉼표가 맞는지 확인해 주세요.",
[
"and check the quotes and commas in any edits.",
"，并检查修改处的引号和逗号是否正确。"
]
],
[
"설정 전 미리보기입니다.",
[
"This is a preview before setup.",
"这是配置完成前的预览。"
]
],
[
"리모트",
[
"Remote",
"Remote"
]
],
[
"랙",
[
"Rack",
"Rack"
]
],
[
"결제 확인 후 바로 전달 · 자동 결제 없음",
[
"Access sent after payment confirmation · No automatic billing",
"确认付款后发送接入信息 · 不自动扣款"
]
],
[
"앱플레이어·가상화가 아닌,",
[
"No app player or emulator:",
"无需应用模拟器或虚拟化："
]
],
[
"입니다. 내 폰의 배터리·발열 걱정 없이 모바일 게임을 24시간 돌려두고, 앱 테스트와 SNS·커머스 계정 운영에도 그대로 씁니다. 1~9대까지 한 달 단위로 바로 신청하실 수 있습니다.",
[
"Keep mobile games running 24/7 without draining or overheating your own phone. You can also test apps or manage social media and commerce accounts. Apply for 1–9 devices, rented by the month.",
"无需担心自己手机的耗电和发热，即可让手游全天运行，也可用于应用测试和社交媒体、电商账号运营。可直接申请按月租用 1–9 台。"
]
],
[
"1시간 체험 가능",
[
"1-hour trial available",
"可体验 1 小时"
]
],
[
"슬롯 현황은 운영자가 직접 갱신합니다. 신청서를 보내주시면 그 시점 기준으로 배정해 드립니다.",
[
"Availability is updated manually. We assign devices based on availability when you apply.",
"设备名额由运营方手动更新，我们将根据您申请时的可用情况分配。"
]
],
[
"요금제와 기간을 고르고 연락처만 남깁니다.",
[
"Choose a plan and rental period, then leave your contact information.",
"选择套餐和租期，留下联系方式即可。"
]
],
[
"카톡·문자로 전달된 안내에 따라 결제를 진행합니다.",
[
"Follow the payment instructions sent by KakaoTalk or SMS.",
"按 KakaoTalk 或短信发来的说明付款。"
]
],
[
"결제 확인 후 모클루에 가입해 아이디만 알려주시면 기기를 배정합니다.",
[
"Once payment is confirmed, sign up for Moclou and tell us your username so we can assign your device.",
"确认付款后，注册 Moclou 并告知用户名，我们会为您分配设备。"
]
],
[
"가장 많이 쓰시는 순서대로 정리했습니다.",
[
"Listed in order of most common use.",
"按常见使用场景排列。"
]
],
[
"내 폰을 하루 종일 켜두면 배터리·발열·요금이 감당이 안 됩니다. 슬롯에 올려두고 모클루(moclou) 웹 콘솔로 확인만 하세요. 밤에도 앱이 죽지 않게 세팅해 둡니다. 서브 계정을 따로 두고 싶을 때도 이 방식이 편합니다.",
[
"Running your own phone all day can wear down the battery, generate heat and cost more. Use a rental device and check it in the Moclou web console. We configure it to help keep apps running overnight. It is also useful for keeping a secondary account separate.",
"自己的手机长时间运行会耗电、发热并增加费用。可将应用放在租用设备上运行，通过 Moclou 网页控制台查看。我们会设置设备以帮助应用夜间持续运行，也便于单独使用副账号。"
]
],
[
"실기기 여러 대가 필요한데 다 살 수는 없을 때. APK 설치, 화면 캡처, 동작 확인을 모클루 웹 콘솔에서 한 번에 합니다.",
[
"Need several real devices without buying each one? Install APKs, capture screens and check how apps behave in the Moclou web console.",
"需要多台真机但不想全部购买？可在 Moclou 网页控制台安装 APK、截图并验证应用运行情况。"
]
],
[
"계정마다 기기를 분리해 쓰고 싶을 때. 기기별로 IP가 달라 계정이 서로 엮이지 않습니다.",
[
"Use a separate device for each account. Dedicated-IP plans give each device a distinct IP address.",
"可为各账号分别使用设备。专用 IP 套餐为每台设备分配不同的 IP 地址。"
]
],
[
"기기를 직접 사서 켜두면 전기·발열·IP·관리까지 전부 사람 손이 갑니다. 그 네 가지를 저희가 처리하고, 기기만 빌려드립니다.",
[
"Buying and running your own devices means managing power, heat, IP addresses and maintenance. We handle those four things so you can just rent the device.",
"自购设备需要处理供电、散热、IP 和日常管理。这四项由我们负责，您只需租用设备。"
]
],
[
"전원·네트워크·발열 관리와 야간 자동 재부팅까지 저희가 처리합니다. 게임이나 앱이 중간에 죽지 않게 세팅해 드립니다.",
[
"We manage power, networking, cooling and automatic overnight reboots. We configure devices to help keep your games and apps running.",
"我们负责供电、联网、散热和夜间自动重启，并设置设备以帮助游戏或应用持续运行。"
]
],
[
"접속 장애나 기기 불량이 확인되면 원인을 확인한 뒤 다른 정상 슬롯으로 즉시 교체해 드립니다.",
[
"If we confirm a connection issue or device failure, we check the cause and promptly move you to a working device.",
"确认连接故障或设备异常后，我们会检查原因并尽快更换为正常设备。"
]
],
[
"라이트는 공용 출구 IP, 스탠다드·프리미엄은 1:1 전용 한국 IP로 나갑니다. 계정이 서로 엮이지 않습니다.",
[
"Light uses a shared outbound IP. Standard and Premium give each device its own dedicated Korean IP.",
"轻量版使用共享出口 IP；标准版和高级版每台设备都有独立的韩国 IP。"
]
],
[
"묶음 상담 없이 한 대부터 시작합니다. 요금제를 고르고 신청서를 보내면 끝입니다. 더 필요하시면 카톡으로 견적을 드립니다.",
[
"Start with one device. Choose a plan and submit the form without a bulk-order consultation. Contact us on KakaoTalk for a larger order.",
"一台即可申请，无需批量咨询。选择套餐并提交申请即可。如需更多设备，可通过 KakaoTalk 获取报价。"
]
],
[
"프로그램 설치 없이 모클루 웹 콘솔(console.moclou.com)에 로그인하면 배정된 내 실기기 화면이 바로 뜹니다.",
[
"Sign in to the Moclou web console (console.moclou.com) to see your assigned device. No software installation needed.",
"无需安装软件，登录 Moclou 网页控制台（console.moclou.com）即可查看分配给您的真机画面。"
]
],
[
"이용이 끝나면 앱 데이터를 지우고 기기를 초기화합니다. 다음 고객에게 흔적이 남지 않습니다.",
[
"We erase app data and reset the device when the rental ends so the next customer does not inherit your data.",
"租期结束后，我们会清除应用数据并重置设备，避免下一位客户接触您的数据。"
]
],
[
"가상 에뮬레이터 서버가 아닌 진짜 한국 안드로이드 실기기에 1:1 한국 전용 IP까지 포함했습니다.",
[
"Real Android devices in Korea, not emulators. A dedicated Korean IP is available on eligible plans.",
"使用韩国境内的安卓真机，而非模拟器。适用套餐提供独立的韩国 IP。"
]
],
[
"리모트랙과 해외 클라우드폰 비교표 (좌우로 스크롤할 수 있습니다)",
[
"RemoteRack vs. overseas cloud phones (scroll sideways for more)",
"RemoteRack 与海外云手机比较（可横向滚动）"
]
],
[
"리모트랙과 일반 해외 클라우드폰의 항목별 비교",
[
"Feature comparison: RemoteRack and typical overseas cloud phones",
"RemoteRack 与普通海外云手机的逐项比较"
]
],
[
"항목",
[
"Feature",
"项目"
]
],
[
"일반 해외 클라우드폰",
[
"Typical overseas cloud phone",
"普通海外云手机"
]
],
[
"리모트랙",
[
"RemoteRack",
"RemoteRack"
]
],
[
"(한국 실기기)",
[
"(real devices in Korea)",
"（韩国真机）"
]
],
[
"월 요금",
[
"Monthly price",
"月租"
]
],
[
"30일 기준",
[
"per 30 days",
"按 30 天"
]
],
[
"18,000~25,000원",
[
"₩18,000–25,000",
"18,000–25,000 韩元"
]
],
[
"(4~8GB 기준)",
[
"(4–8 GB plans)",
"（4–8 GB 套餐）"
]
],
[
"(오픈 특가)",
[
"(launch offer)",
"（上线优惠）"
]
],
[
"단말 환경",
[
"Device environment",
"设备环境"
]
],
[
"가상 에뮬레이터 · 해외 ARM 서버",
[
"Virtual emulator · Overseas ARM server",
"虚拟模拟器 · 海外 ARM 服务器"
]
],
[
"진짜 한국 안드로이드 실기기",
[
"Real Android device in Korea",
"韩国安卓真机"
]
],
[
"게임 보안·차단",
[
"Game security and restrictions",
"游戏安全机制与限制"
]
],
[
"가상환경 탐지·튕김 우려",
[
"Risk of virtual environment detection or disconnects",
"虚拟环境可能被检测或导致掉线"
]
],
[
"실기기 기반으로 안정 구동",
[
"Stable operation on real devices",
"基于真机稳定运行"
]
],
[
"네트워크 · IP",
[
"Network and IP",
"网络与 IP"
]
],
[
"공용 · 데이터센터 IP (1:1 전용 IP 미포함)",
[
"Shared data-center IP (no dedicated IP)",
"共享数据中心 IP（不含独立 IP）"
]
],
[
"1:1 한국 전용 IP 포함",
[
"Includes a dedicated Korean IP",
"含独立韩国 IP"
]
],
[
"지연 속도(핑)",
[
"Latency (ping)",
"网络延迟（Ping）"
]
],
[
"해외 서버 경유 (한국 서버 선택 시에도 100ms대)",
[
"Routed via an overseas server (around 100 ms even when selecting Korea)",
"经海外服务器中转（即便选择韩国服务器，延迟也在 100 毫秒左右）"
]
],
[
"국내 망 직결 · 4배 이상 빠른 반응",
[
"Direct Korean network connection · At least 4× faster response",
"直连韩国网络 · 响应速度快 4 倍以上"
]
],
[
"(약 10~25ms대)",
[
"(about 10–25 ms)",
"（约 10–25 毫秒）"
]
],
[
"체험 · 상담",
[
"Trial and support",
"体验与咨询"
]
],
[
"해외 카드 결제 · 영어 문의",
[
"International card payment · English-language support",
"国际银行卡付款 · 英语咨询"
]
],
[
"카톡 즉시 한국어 상담 · 1시간 무료 체험",
[
"Korean-language support on KakaoTalk · Free one-hour trial",
"KakaoTalk 韩语咨询 · 免费体验 1 小时"
]
],
[
"리모트랙 요금은 1대 · 1개월(30일) · VAT 포함 기준입니다. 해외 클라우드폰 쪽은 주요 해외 클라우드폰 4~8GB 요금제의 공개 요금과 공개 서버 응답(핑) 수치를 기준으로 정리했으며, 특정 업체명은 표기하지 않았습니다.",
[
"RemoteRack prices apply to one device for one month (30 days), including VAT. Overseas comparisons use public prices and server ping figures for major providers' 4–8 GB plans. No specific providers are named.",
"RemoteRack 价格按单台设备、一个月（30 天）计算，含增值税。海外云手机数据来自主要服务商 4–8 GB 套餐的公开价格和服务器响应延迟，未列出具体厂商。"
]
],
[
"PRICING · 🎉 오픈 특가",
[
"PRICING · 🎉 Launch offer",
"价格 · 🎉 上线优惠"
]
],
[
"VAT 포함 가격입니다. 전력·관리·모클루(moclou) 원격 콘솔까지 모두 포함되어 추가 비용이 없습니다. 모든 요금제는 안드로이드 실기기 1대 기준이며,",
[
"Prices include VAT, power, maintenance and the Moclou remote console at no extra cost. All plans cover one real Android device,",
"价格已含增值税、供电、管理和 Moclou 远程控制台，无额外费用。所有套餐均按一台安卓真机计算，"
]
],
[
"정식 결제 전에 같은 접속 방식으로 짧게 써보실 수 있습니다. 희망하시는 시간대를 알려주시면 그 시간에 슬롯을 열어드립니다.",
[
"Try the same access method before paying for a rental. Tell us your preferred time and we will arrange a slot.",
"正式付费前可使用相同方式短时体验。请告知您希望的时段，我们会安排体验名额。"
]
],
[
"체험 안내",
[
"Trial details",
"体验说明"
]
],
[
"체험 시간",
[
"Trial duration",
"体验时长"
]
],
[
"1시간",
[
"1 hour",
"1 小时"
]
],
[
"안드로이드 실기기 1대",
[
"1 physical Android device",
"1 台安卓真机"
]
],
[
"금액",
[
"Price",
"金额"
]
],
[
"무료",
[
"Free",
"免费"
]
],
[
"대상",
[
"Eligibility",
"体验资格"
]
],
[
"1인 1회",
[
"One trial per person",
"每人限体验一次"
]
],
[
"진행",
[
"Booking",
"预约方式"
]
],
[
"카톡 예약",
[
"Book via KakaoTalk",
"通过 KakaoTalk 预约"
]
],
[
"아래 신청서를 보내면",
[
"Submit the form below to get an",
"提交下方申请表后会立即生成"
]
],
[
"주문번호",
[
"order number",
"订单编号"
]
],
[
"가 바로 나옵니다. 카톡이나 문자로 결제 안내를 받으신 뒤 결제를 진행해 주세요.",
[
"right away. Please wait for payment instructions by KakaoTalk or SMS before paying.",
"。请收到 KakaoTalk 或短信的付款说明后再付款。"
]
],
[
"신청 종류",
[
"Application category",
"申请类别"
]
],
[
"만료 전 연장 결제 시 쓰던 기기·세팅·데이터 그대로 기간만 이어집니다. (요청사항에 기존 닉네임이나 주문번호를 적어주시면 더 빠릅니다.)",
[
"Pay for an extension before expiry to keep the same device, settings and data. Include your existing nickname or order number in the notes for faster handling.",
"到期前付费续租可保留原设备、设置和数据。建议在备注中填写已有昵称或订单编号，以便更快处理。"
]
],
[
"1대",
[
"1 device",
"1 台"
]
],
[
"2대",
[
"2 devices",
"2 台"
]
],
[
"3대",
[
"3 devices",
"3 台"
]
],
[
"4대",
[
"4 devices",
"4 台"
]
],
[
"5대",
[
"5 devices",
"5 台"
]
],
[
"6대",
[
"6 devices",
"6 台"
]
],
[
"7대",
[
"7 devices",
"7 台"
]
],
[
"8대",
[
"8 devices",
"8 台"
]
],
[
"9대",
[
"9 devices",
"9 台"
]
],
[
"10대 이상은 카톡 채널로 문의해 주세요 — 묶음 견적을 드립니다.",
[
"For 10 or more devices, contact us on KakaoTalk for a bulk quote.",
"如需 10 台或以上，请通过 KakaoTalk 联系我们获取批量报价。"
]
],
[
"홍길동",
[
"Your name",
"您的姓名"
]
],
[
"010-0000-0000 또는 카톡 ID",
[
"Phone number or KakaoTalk ID",
"手机号或 KakaoTalk ID"
]
],
[
"example@email.com (비워두시면 카톡 안내)",
[
"example@email.com (leave blank for KakaoTalk updates)",
"example@email.com（留空则通过 KakaoTalk 通知）"
]
],
[
"쓰실 앱 이름, 원하는 시작일, 필요한 사항을 적어주세요.",
[
"Enter app names, preferred start date and any other requests.",
"请填写应用名称、希望的开始日期及其他需求。"
]
],
[
"자동 결제는 없고, 만료 3일 전에 미리 안내드립니다.",
[
"There is no automatic billing. We’ll notify you 3 days before expiry.",
"不会自动扣费，我们将在到期前 3 天提醒。"
]
],
[
"신청서가 접수되었습니다",
[
"Your application has been received",
"已收到您的申请"
]
],
[
"번호 복사",
[
"Copy order number",
"复制订单编号"
]
],
[
"결제 안내",
[
"Payment instructions",
"付款说明"
]
],
[
"은행",
[
"Bank",
"银行"
]
],
[
"계좌번호",
[
"Account number",
"银行账号"
]
],
[
"예금주",
[
"Account holder",
"账户持有人"
]
],
[
"주문정보 복사",
[
"Copy order details",
"复制订单信息"
]
],
[
"카카오톡 1:1 채팅 URL:",
[
"KakaoTalk direct chat URL:",
"KakaoTalk 私聊链接："
]
],
[
"새로 신청하기",
[
"Apply again",
"重新申请"
]
],
[
"주문 요약",
[
"Order summary",
"订单摘要"
]
],
[
"1개월",
[
"1 month",
"1 个月"
]
],
[
"원",
[
"KRW",
"韩元"
]
],
[
"1대 기준 · VAT 포함",
[
"For 1 device · VAT included",
"按 1 台设备计算 · 含增值税"
]
],
[
"결제 후 카톡으로 주문번호를 보내주시면 확인하고 접속 정보를 바로 전달해 드립니다. 자동 결제는 없고, 만료 3일 전에 미리 안내드립니다.",
[
"After paying, send us the order number on KakaoTalk. We will confirm your payment and send access details. We do not bill automatically and will notify you 3 days before expiry.",
"付款后请通过 KakaoTalk 发送订单编号。我们确认付款后会发送接入信息。不自动扣款，并在到期前 3 天通知您。"
]
],
[
"신청부터 접속 안내까지 보통 10~30분 내 완료",
[
"Usually 10–30 minutes from application to access instructions",
"从申请到收到访问说明通常需要 10–30 分钟"
]
],
[
"1~9대 수량과 요금제·기간을 고르고, 연락처와 사용 목적을 적어 신청서를 보냅니다.",
[
"Choose 1–9 devices, a plan and rental period. Enter your contact information and intended use, then submit the form.",
"选择 1–9 台设备、套餐和租期，填写联系方式和使用目的，然后提交申请表。"
]
],
[
"카톡이나 문자로 결제 안내를 받으신 뒤 결제를 진행해 주세요. 입금 시에는 신청자 이름과 같게 해주세요.",
[
"Wait for payment instructions by KakaoTalk or SMS before paying. Use the same name as on the application when making a transfer.",
"请收到 KakaoTalk 或短信发来的付款说明后再付款，转账人姓名请与申请人一致。"
]
],
[
"결제 확인 후 안내에 따라 모클루(console.moclou.com)에 가입해 아이디를 알려주시면 바로 기기를 배정해 드립니다.",
[
"After payment is confirmed, follow the instructions to sign up at console.moclou.com and tell us your username so we can assign your device.",
"确认付款后，请按说明在 console.moclou.com 注册 Moclou 并告知用户名，我们将为您分配设备。"
]
],
[
"모클루 로그인 후",
[
"After signing in to Moclou, open",
"登录 Moclou 后打开"
]
],
[
"[원격 제어 → 대시보드]",
[
"[Remote Control → Dashboard]",
"【远程控制 → 控制台】"
]
],
[
"를 여시면 PC·스마트폰 어디서든 설치 없이 24시간 쓰실 수 있습니다.",
[
"to access your device around the clock from a computer or phone, with no installation.",
"即可通过电脑或手机全天使用，无需安装软件。"
]
],
[
"안내받고 바로 쓰는",
[
"Start using your device when you receive",
"收到接入说明后即可使用"
]
],
[
"모클루(moclou) 원격 접속.",
[
"Moclou remote access instructions.",
"Moclou 远程访问。"
]
],
[
"리모트랙은 검증된 모바일 미러링 플랫폼",
[
"RemoteRack provides device access through the mobile mirroring platform",
"RemoteRack 通过移动设备投屏平台"
]
],
[
"모클루(moclou)",
[
"Moclou",
"Moclou"
]
],
[
"를 통해 기기를 제공합니다. 안내 메시지를 받은 뒤 별도 앱 설치 없이 PC·스마트폰 웹 브라우저로 로그인만 하면 내 실기기 화면을 즉시 조작할 수 있습니다.",
[
". Once you receive access instructions, sign in from a computer or mobile browser to control your device, with no app to install.",
"提供设备。收到说明后，通过电脑或手机浏览器登录即可操作真机，无需安装应用。"
]
],
[
"설치 없이 PC·모바일 웹 바로 접속",
[
"Connect from a desktop or mobile browser with no installation",
"无需安装，通过电脑或手机浏览器直接访问"
]
],
[
"별도 앱이나 프로그램 설치 없이 PC·스마트폰 브라우저에서 로그인하면 바로 쓸 수 있습니다. (휴대폰으로 접속 시 모바일 화면 자동 전환)",
[
"Sign in from a desktop or mobile browser without installing an app. The layout adjusts automatically on mobile.",
"无需安装应用或软件，通过电脑或手机浏览器登录即可使用。手机访问时会自动切换为移动布局。"
]
],
[
"여러 대 동시 조작 & 파일 전송",
[
"Multi-device control and file transfer",
"多台设备同步操作与文件传输"
]
],
[
"2대 이상 이용 시 한 화면에서 여러 기기를 묶어 같은 동작을 동시에 보내거나, 필요한 APK 설치 파일과 이미지를 선택 기기에 한 번에 전송할 수 있습니다.",
[
"With two or more devices, group them on one screen to send the same input simultaneously or transfer APKs and images to selected devices at once.",
"租用两台或以上设备时，可在同一界面将设备分组并同步发送操作，也可一次传送 APK 安装文件和图片到所选设备。"
]
],
[
"본인 전용 계정 · 프라이빗 접속",
[
"Your own account · Private access",
"独享账户 · 私密访问"
]
],
[
"배정받은 기기는 본인 전용 계정으로만 분리되어 다른 사람이 화면을 볼 수 없습니다. PC나 스마트폰 어디서든 24시간 안전하게 제어하세요.",
[
"Your assigned device is accessible only through your own account. Control it around the clock from a computer or smartphone.",
"分配给您的设备仅能通过您自己的账户访问。可通过电脑或手机全天控制。"
]
],
[
"빌려 쓰는 기기니까,",
[
"Rental devices,",
"租用设备，"
]
],
[
"경계는 확실하게.",
[
"with a clear separation between customers.",
"也有清晰的使用边界。"
]
],
[
"고객마다 기기를 분리하고, 만료되면 흔적 없이 초기화합니다. 고객님의 계정이 다른 고객과 엮이는 일은 구조적으로 없습니다.",
[
"Each customer uses a separate device, which we reset after the rental ends. Customer accounts stay separate.",
"每位客户使用独立设备，租期结束后会重置。客户账户彼此隔离。"
]
],
[
"슬롯 단위 분리",
[
"Each slot is separate",
"按设备名额隔离"
]
],
[
"기기 1대 = 고객 1명. 같은 슬롯을 두 사람이 쓰지 않습니다.",
[
"One device per customer. Two customers never use the same slot.",
"一台设备仅供一位客户使用，同一名额不由两人共用。"
]
],
[
"이용 종료 시 앱 데이터를 삭제하고 기기를 초기화합니다.",
[
"App data is erased and the device is reset at the end of the rental.",
"租期结束时会删除应用数据并重置设备。"
]
],
[
"접속 기록 보관",
[
"Access log retention",
"访问日志保留"
]
],
[
"접속 시각·IP·명령 이력을 6개월 보관합니다. 문제가 생기면 바로 확인합니다.",
[
"We retain access times, IP addresses and command history for six months to investigate issues.",
"我们保留访问时间、IP 和命令记录 6 个月，以便排查问题。"
]
],
[
"불법 이용 즉시 차단",
[
"Illegal use is blocked immediately",
"立即阻断违法使用"
]
],
[
"도박·스팸·피싱·명의도용이 확인되면 즉시 차단하며 환불되지 않습니다.",
[
"Confirmed gambling, spam, phishing or identity theft leads to immediate blocking without a refund.",
"确认赌博、发送垃圾信息、网络钓鱼或冒用身份后，将立即封禁且不予退款。"
]
],
[
"운영 상태",
[
"Service status",
"运营状态"
]
],
[
"배정 방식",
[
"Device assignment",
"设备分配方式"
]
],
[
"1대 = 1고객",
[
"1 device = 1 customer",
"一台设备仅供一位客户使用"
]
],
[
"전용 / 공용 선택",
[
"Dedicated or shared",
"可选独享或共享"
]
],
[
"기기 초기화",
[
"Device reset",
"设备重置"
]
],
[
"이용 종료 시",
[
"At rental end",
"租期结束时"
]
],
[
"로그 보관",
[
"Log retention",
"日志保留"
]
],
[
"6개월",
[
"6 months",
"6 个月"
]
],
[
"장애 시",
[
"If a device fails",
"设备故障时"
]
],
[
"확인 후 즉시 교체",
[
"Prompt replacement after confirmation",
"确认后立即更换"
]
],
[
"여기에 없는 내용은 카톡 채널로 물어보시면 바로 답해 드립니다.",
[
"For anything not covered here, ask us on KakaoTalk.",
"如有其他问题，请通过 KakaoTalk 咨询。"
]
],
[
"결제는 어떻게 하나요?",
[
"How do I pay?",
"如何付款？"
]
],
[
"신청서를 보내시면 화면에 주문번호가 발급되고, 카톡·문자로 결제 안내를 드립니다. 결제 확인 후 주문번호에 맞춰 접속 정보를 바로 전달해 드립니다. 사업자 고객의 세금계산서 발행 등은 별도로 안내드립니다.",
[
"After you submit the form, an order number will appear. We will send payment instructions by KakaoTalk or SMS. Once payment is confirmed, we send access details for your order. For business tax invoices, we will provide separate instructions.",
"提交申请表后，页面会显示订单编号，我们会通过 KakaoTalk 或短信发送付款说明。确认付款后，将按订单编号发送接入信息。企业客户开具税务发票等事项将另行说明。"
]
],
[
"체험은 어떻게 신청하나요?",
[
"How do I request a trial?",
"如何申请体验？"
]
],
[
"신청서에서 ‘체험 신청’을 고르시면 됩니다. 신청서를 보내면 주문번호가 나오고, 그 번호를 카톡 채널로 보내주시면 슬롯 여유를 확인해 접속 링크를 보내드립니다. 희망하시는 시간이 있으면 함께 알려주세요. 체험 시간과 금액은 위 체험 안내에 표시된 기준입니다.",
[
"Choose “Trial request” on the form. After you submit it, send the order number to us on KakaoTalk. We will check availability and send you an access link. Tell us your preferred time if you have one. The trial length and price are shown above.",
"在表单中选择“体验申请”。提交后，请通过 KakaoTalk 发送订单编号。我们会确认设备余量并发送接入链接。若有希望的时段，请一起告知。体验时长和费用见上方说明。"
]
],
[
"라이트의 공용 IP와 스탠다드의 전용 IP는 뭐가 다른가요?",
[
"What is the difference between the shared IP on Light and the dedicated IP on Standard?",
"轻量版的共享 IP 与标准版的独立 IP 有何区别？"
]
],
[
"라이트 요금제는 여러 이용자가 같은 한국 출구 IP를 함께 사용합니다. 그래서 다른 이용자와 IP가 겹칠 수 있고, 동일 IP 다중 접속을 막거나 제재하는 게임·계정 운영에는 맞지 않습니다. 본인 계정이나 게임용으로 쓰신다면 기기마다 1:1 전용 한국 IP가 붙는",
[
"On Light, several customers share a single Korean outbound IP. This may not suit games or accounts that restrict multiple connections from one IP. For your own accounts or games that require a separate Korean IP per device, choose",
"轻量版由多位用户共享同一个韩国出口 IP。不适用于限制同一 IP 多账号连接的游戏或账户。如果您的账户或游戏需要每台设备有独立的韩国 IP，请选择"
]
],
[
"스탠다드 이상",
[
"Standard or above",
"标准版或更高套餐"
]
],
[
"을 선택해 주세요. 공용 IP 선택으로 인한 서비스 내 제한·제재는 환불 사유에 해당하지 않습니다.",
[
". Restrictions or penalties resulting from the choice of a shared IP do not qualify for a refund.",
"。因选择共享 IP 而在第三方服务中受到限制或处罚，不构成退款理由。"
]
],
[
"10대 이상 필요하면요?",
[
"What if I need 10 or more devices?",
"需要 10 台或更多设备怎么办？"
]
],
[
"9대까지는 신청서에서 바로 수량을 고르실 수 있고, 10대 이상부터는 카톡 채널로 대수와 사용 목적을 알려주시면 묶음 견적과 배정 순서를 안내드립니다.",
[
"Select up to nine devices on the form. For 10 or more, contact us on KakaoTalk with the quantity and intended use for a bulk quote and assignment schedule.",
"最多可在表单中选择 9 台。需要 10 台或以上时，请通过 KakaoTalk 告知数量和用途，我们会提供批量报价及分配安排。"
]
],
[
"화면이 멈추거나 접속이 끊깁니다.",
[
"What if the screen freezes or I lose the connection?",
"画面卡住或连接中断怎么办？"
]
],
[
"대부분 앱 캐시·기기 절전·네트워크 순단 중 하나입니다. 카톡으로 알려주시면 저희가 원격으로 확인하고, 기기 문제로 확인되면 다른 정상 슬롯으로 바로 교체해 드립니다. 남은 이용 기간은 그대로 이어집니다.",
[
"Common causes include the app cache, device power-saving mode or a brief network interruption. Message us on KakaoTalk so we can check remotely. If we confirm a device fault, we will move you to a working device without reducing your remaining rental time.",
"常见原因包括应用缓存、设备省电模式或网络短暂中断。请通过 KakaoTalk 联系我们，以便远程排查。若确认设备故障，我们会更换为正常设备，剩余租期不受影响。"
]
],
[
"만료 전 연장하면 쓰던 기기 그대로 쓸 수 있나요?",
[
"Can I keep the same device if I extend before expiry?",
"到期前续租可以继续使用原设备吗？"
]
],
[
"네! 만료 3일 전에 안내 메시지를 보내드리며, 만료 전에 신청서에서 ‘기존 기기 기간 연장’을 선택해 결제하시거나 카톡으로 알려주시면 쓰던 기기·세팅·데이터 그대로 기간만 이어집니다. 자동 결제는 없습니다.",
[
"Yes. We send a reminder 3 days before expiry. Select “Extend an existing rental” and pay before expiry, or contact us on KakaoTalk. Your device, settings and data remain as they are. There is no automatic billing.",
"可以。我们会在到期前 3 天提醒。请在到期前选择“续租现有设备”并付款，或通过 KakaoTalk 联系我们。原设备、设置和数据都会保留，不会自动扣款。"
]
],
[
"라이트",
[
"Light",
"轻量版"
]
],
[
"스탠다드",
[
"Standard",
"标准版"
]
],
[
"프리미엄",
[
"Premium",
"高级版"
]
],
[
"가벼운 화면 확인 · 공용 IP (게임·계정 운영은 스탠다드 권장)",
[
"Basic screen viewing with a shared IP (Standard is recommended for games and account management)",
"适合简单查看屏幕，使用共享 IP（游戏和账号运营建议选择标准版）"
]
],
[
"본인 계정 운영 · 고정 IP가 필요할 때",
[
"For managing your own accounts when you need a fixed IP",
"适合运营自己的账号，或需要固定 IP 时使用"
]
],
[
"고사양 3D 앱 · 기업 테스트용",
[
"For demanding 3D apps and enterprise testing",
"适合高性能 3D 应用和企业测试"
]
],
[
"모클루(moclou) 웹 콘솔",
[
"Moclou web console",
"Moclou 网页控制台"
]
],
[
"공용 출구 IP (다른 이용자와 IP 겹칠 수 있음)",
[
"Shared outbound IP (other users may have the same IP)",
"共享出口 IP（可能与其他用户的 IP 相同）"
]
],
[
"24시간 상시 구동",
[
"24-hour operation",
"24 小时运行"
]
],
[
"파일 · 앱(APK) 전송",
[
"File and app (APK) transfer",
"传输文件和应用安装包（APK）"
]
],
[
"전용 한국 IP 1:1",
[
"One dedicated South Korean IP per device",
"每台设备独享一个韩国 IP"
]
],
[
"ADB 명령 · 스크린샷 수집",
[
"ADB commands and screenshot capture",
"ADB 命令和截图采集"
]
],
[
"만료 3일 전 안내 · 우선 장애 대응",
[
"Notice 3 days before expiry and priority incident support",
"到期前 3 天提醒，优先处理故障"
]
],
[
"월 1회 스크립트 · 세팅 대행",
[
"Script or setup assistance once a month",
"每月提供一次脚本或配置代办服务"
]
],
[
"24시간 장애 대응",
[
"24-hour incident support",
"24 小时故障响应"
]
],
[
"다기기 세트 구성 가능",
[
"Multi-device setups available",
"可配置多设备组合"
]
],
[
"전용 IP 미포함 (동일 IP 제재 위험 앱 비추천)",
[
"No dedicated IP (not recommended for apps that may penalize shared IPs)",
"不含专用 IP（不建议用于可能限制共享 IP 的应用）"
]
],
[
"1시간 체험",
[
"1-hour trial",
"1 小时体验"
]
],
[
"1인 1회 · 1대",
[
"One trial per person · One device",
"每人限体验一次 · 1 台设备"
]
],
[
"접속 장애나 기기 불량이 확인되면 원인을 확인한 뒤 다른 정상 슬롯으로 즉시 교체해 드립니다. 남은 이용 기간은 그대로 이어집니다.",
[
"If a connection issue or device defect is confirmed, we check the cause and move you to a working slot immediately. Your remaining rental time carries over.",
"如确认连接故障或设备异常，我们会核查原因后立即更换至可正常使用的设备名额，剩余租期不变。"
]
],
[
"운영 시간(10:00~22:00) 기준이며, 결제 확인 순서대로 모클루 가입 안내와 기기 배정을 진행합니다.",
[
"During operating hours (10:00–22:00), we send Moclou sign-up instructions and assign devices in the order payments are confirmed.",
"运营时间为 10:00–22:00。我们按付款确认顺序发送 Moclou 注册指引并分配设备。"
]
],
[
"오픈 특가",
[
"Launch offer",
"开业特惠"
]
],
[
"카톡 문의하기",
[
"Contact us on KakaoTalk",
"通过 KakaoTalk 咨询"
]
],
[
"사전예약 접수 중 · 오픈 후 순차 접속 안내",
[
"Pre-orders open · Access instructions sent in order after launch",
"接受预订 · 开放后按顺序发送访问说明"
]
],
[
"지금 만석 · 카톡 채널로 대기 접수",
[
"Fully booked · Join the waitlist on KakaoTalk",
"目前已满 · 可通过 KakaoTalk 登记候补"
]
],
[
"AUTO REFRESH · 방금 갱신",
[
"Auto-refresh · Just updated",
"自动刷新 · 刚刚更新"
]
],
[
"지금은 사전예약 접수 기간입니다. 오픈이 확정되면 신청 순서대로 카톡으로 안내드립니다.",
[
"We are currently taking pre-orders. Once launch is confirmed, we’ll contact applicants on KakaoTalk in order.",
"目前处于预订阶段。开放时间确定后，我们将按申请顺序通过 KakaoTalk 通知。"
]
],
[
"원 / 1대 · 1개월",
[
"KRW / device · month",
"韩元 / 台 · 月"
]
],
[
"사전예약하기",
[
"Pre-order",
"立即预订"
]
],
[
"이 요금제로 신청",
[
"Apply for this plan",
"申请此套餐"
]
],
[
"자동 결제 없음 · 만료 3일 전 안내",
[
"No automatic billing · Notice 3 days before expiry",
"不自动扣费 · 到期前 3 天提醒"
]
],
[
"시간 단위 체험",
[
"Hourly trial",
"按小时体验"
]
],
[
"1시간 체험으로 먼저 확인해 보세요.",
[
"Try it for one hour first.",
"不妨先体验 1 小时。"
]
],
[
"1시간 체험 신청",
[
"Request a 1-hour trial",
"申请 1 小时体验"
]
],
[
"1시간 체험 신청하기",
[
"Request a 1-hour trial",
"申请 1 小时体验"
]
],
[
"체험 신청하기",
[
"Request a trial",
"申请体验"
]
],
[
"시간 단위 체험 가능",
[
"Hourly trial available",
"可按小时体验"
]
],
[
"시간 단위 체험으로 먼저 확인해 보세요.",
[
"Try it first with an hourly trial.",
"不妨先按小时体验。"
]
],
[
"시간 단위 체험 신청",
[
"Request an hourly trial",
"申请按小时体验"
]
],
[
"시간 단위 체험 신청하기",
[
"Request an hourly trial",
"申请按小时体验"
]
],
[
"체험은 슬롯 여유가 있을 때 진행하며, 자동 결제는 없습니다.",
[
"Trials are subject to availability. There is no automatic billing.",
"有空余名额时可安排体验，不会自动扣费。"
]
],
[
"무료 체험 · 결제 없음",
[
"Free trial · No payment required",
"免费体验 · 无需付款"
]
],
[
"이름(또는 닉네임)을 입력해 주세요.",
[
"Enter your name or nickname.",
"请输入您的姓名或昵称。"
]
],
[
"연락처를 입력해 주세요. 휴대폰 번호 또는 카톡 ID면 됩니다.",
[
"Enter your contact details: a mobile number or KakaoTalk ID.",
"请输入联系方式：手机号或 KakaoTalk ID 均可。"
]
],
[
"연락처 형식을 확인해 주세요. 휴대폰 번호(예: 010-1234-5678) 또는 카톡 ID를 적어주세요.",
[
"Check your contact format. Enter a mobile number (e.g. 010-1234-5678) or a KakaoTalk ID.",
"请检查联系方式的格式，填写手机号（例如 010-1234-5678）或 KakaoTalk ID。"
]
],
[
"이메일 형식을 확인해 주세요. (비워두셔도 됩니다)",
[
"Check your email format. You can also leave it blank.",
"请检查电子邮箱格式，也可留空。"
]
],
[
"사용 목적을 선택해 주세요.",
[
"Select what you’ll use the device for.",
"请选择使用用途。"
]
],
[
"필수 동의 항목 두 가지를 확인해 주세요.",
[
"Review both required consent items.",
"请查看两项必选的同意事项。"
]
],
[
"1시간 체험 신청이 접수되었습니다",
[
"Your 1-hour trial request has been received",
"已收到您的 1 小时体验申请"
]
],
[
"체험 신청이 접수되었습니다",
[
"Your trial request has been received",
"已收到您的体验申请"
]
],
[
"주문번호를 복사해 카톡 채널로 보내주세요. 희망하시는 시간이 있으면 함께 알려주세요. 슬롯 여유를 확인해 접속 링크를 보내드립니다.",
[
"Copy your order number and send it to us on KakaoTalk. If you have a preferred time, include it. We’ll check availability and send an access link.",
"请复制订单编号并通过 KakaoTalk 发给我们。如有希望的时间，请一并告知。确认名额后，我们会发送访问链接。"
]
],
[
"아래 주문번호를 복사해 카톡 채널로 보내주시면 결제 방법을 안내해 드립니다.",
[
"Copy the order number below and send it on KakaoTalk for payment instructions.",
"请复制下方订单编号并通过 KakaoTalk 发送给我们，以获取付款说明。"
]
],
[
"카톡 채널로 주문번호를 보내주시면 결제 방법을 바로 안내해 드립니다.",
[
"Send us your order number on KakaoTalk for payment instructions.",
"请通过 KakaoTalk 发送订单编号，我们会告知付款方式。"
]
],
[
"지금은 사전예약 기간이라 결제가 없습니다. 오픈 확정 후 결제 안내를 드립니다.",
[
"No payment is due during pre-orders. We’ll send payment instructions once launch is confirmed.",
"预订阶段无需付款。开放时间确定后，我们会发送付款说明。"
]
],
[
"무료 체험이라 결제는 필요 없습니다.",
[
"No payment is needed for the free trial.",
"免费体验无需付款。"
]
],
[
"복사됨 ✓",
[
"Copied ✓",
"已复制 ✓"
]
],
[
"자동 알림은 꺼져 있습니다. 위의 주문정보를 복사해 카톡 채널로 보내주세요.",
[
"Automatic notifications are off. Copy the order details above and send them to us on KakaoTalk.",
"自动通知已关闭。请复制上方订单信息，并通过 KakaoTalk 发给我们。"
]
],
[
"운영자에게 알림을 보내는 중입니다…",
[
"Sending a notification to the operator…",
"正在向运营方发送通知…"
]
],
[
"알림 설정이 비어 있어 전송하지 못했습니다(설정 > notify). 위 주문정보를 복사해 카톡 채널로 보내주세요.",
[
"Notifications aren’t configured. Copy the order details above and send them to us on KakaoTalk.",
"尚未配置通知，未能发送。请复制上方订单信息并通过 KakaoTalk 发给我们。"
]
],
[
"알림 전송에 실패했습니다. 위 주문정보를 복사해 카톡 채널로 보내주세요.",
[
"Couldn’t send the notification. Copy the order details above and send them to us on KakaoTalk.",
"通知发送失败。请复制上方订单信息并通过 KakaoTalk 发给我们。"
]
],
[
"운영자에게 알림을 보냈습니다. (구글시트·메일 기록) 카톡으로 한 번 더 보내주시면 더 빠릅니다.",
[
"The operator was notified (Google Sheets and email). For a quicker response, also send it on KakaoTalk.",
"已通知运营方（已记录到 Google 表格和邮件）。您也可以通过 KakaoTalk 发送一次，以便更快处理。"
]
],
[
"운영자에게 알림을 보냈습니다. 카톡으로 한 번 더 보내주시면 더 빠릅니다.",
[
"The operator was notified. For a quicker response, also send it on KakaoTalk.",
"已通知运营方。您也可以通过 KakaoTalk 发送一次，以便更快处理。"
]
],
[
"자동 알림 전송에 실패했습니다. 번거롭지만 위 주문정보를 복사해 카톡 채널로 보내주세요.",
[
"Automatic notification failed. Please copy the order details above and send them to us on KakaoTalk.",
"自动通知发送失败。请复制上方订单信息并通过 KakaoTalk 发给我们。"
]
],
[
"REMOTERACK_CONFIG 를 찾을 수 없습니다.",
[
"REMOTERACK_CONFIG could not be found.",
"找不到 REMOTERACK_CONFIG。"
]
],
[
"plans(요금제) 설정이 비어 있습니다.",
[
"No plans are configured.",
"套餐配置为空。"
]
],
[
"결제 계좌 은행명",
[
"Bank name for payments",
"收款银行名称"
]
],
[
"결제 계좌번호",
[
"Bank account number for payments",
"收款银行账号"
]
],
[
"카톡 채널 링크",
[
"KakaoTalk channel link",
"KakaoTalk 频道链接"
]
],
[
"카톡 채널 링크가 아직 설정되지 않았습니다. config.js 의 kakao.openChatUrl 을 채워 주세요.",
[
"The KakaoTalk channel link hasn’t been configured yet.",
"KakaoTalk 频道链接尚未配置。"
]
],
[
"1. 주문번호를 복사합니다. 2. 카톡 문의하기로 주문번호를 보냅니다. 3. 슬롯 여유를 확인해 접속 링크를 보내드립니다.",
[
"1. Copy your order number. 2. Send it on KakaoTalk. 3. We’ll check availability and send an access link.",
"1. 复制订单编号。2. 通过 KakaoTalk 发送该编号。3. 我们会确认名额并发送访问链接。"
]
],
[
"1. 주문번호를 복사합니다. 2. 카톡 채널로 주문번호를 보냅니다. 3. 오픈 확정 시 순서대로 결제·접속 안내를 드립니다.",
[
"1. Copy your order number. 2. Send it on KakaoTalk. 3. Once launch is confirmed, we’ll send payment and access instructions in order.",
"1. 复制订单编号。2. 通过 KakaoTalk 发送该编号。3. 开放时间确定后，我们会按顺序发送付款及访问说明。"
]
],
[
"점검 중",
[
"Under maintenance",
"维护中"
]
],
[
"수동 갱신",
[
"Manual update",
"手动更新"
]
],
[
"결제 확인 후 바로 전달",
[
"Access sent after payment confirmation",
"确认付款后发送接入信息"
]
],
[
"VAT 포함",
[
"VAT included",
"含税"
]
],
[
"무료. 신청서를 보내면 주문번호가 나오고, 그 번호를 카톡 채널로 보내주시면 슬롯 여유를 확인해 접속 링크를 보내드립니다.",
[
"Free. After applying, send your order number to our KakaoTalk channel. We’ll check availability and send the access link.",
"免费。申请后请将订单号发给我们的 KakaoTalk 频道，我们会确认余量并发送访问链接。"
]
],
[
"이용 신청",
[
"Apply for access",
"提交申请"
]
],
[
"원하는 요금제와 기간을 선택하고 신청서를 보내주세요.",
[
"Choose your preferred plan and rental period, then submit the application.",
"请选择所需套餐与租用期限，然后提交申请。"
]
],
[
"신청 확인 및 안내",
[
"Application confirmation and next steps",
"确认申请与后续指引"
]
],
[
"신청 내용을 확인한 뒤 결제 방법과 리모트랙 접속 방법을 안내해 드려요.",
[
"After reviewing your application, we’ll send instructions for payment and access to RemoteRack.",
"我们审核申请后，会向您发送付款方式和 RemoteRack 的访问指引。"
]
],
[
"가입 및 기기 배정",
[
"Create an account and get your device",
"注册账号与设备分配"
]
],
[
"안내받은 리모트랙 콘솔에서 회원가입을 해주세요. 입금이 확인되면 이용할 기기를 배정해 드려요.",
[
"Create an account in the RemoteRack console as instructed. Once we confirm payment, we’ll assign your device.",
"请按指引在 RemoteRack 控制台注册账号。确认到账后，我们会为您分配设备。"
]
],
[
"웹에서 바로 이용",
[
"Use your device in a browser",
"在浏览器中使用"
]
],
[
"별도의 원격 제어 앱 설치 없이, 브라우저에서 내 계정으로 로그인해 배정된 안드로이드 실기기를 이용할 수 있어요.",
[
"Sign in to your account in a browser to use your assigned Android phone. No separate remote-control app is needed.",
"无需安装额外的远程控制应用。只需在浏览器中登录您的账号，即可使用分配给您的安卓真机。"
]
],
[
"접속 안내 · 고객 가입",
[
"Access instructions and sign-up",
"访问指引与注册"
]
],
[
"신청 후 안내받은 리모트랙 콘솔에서 고객으로 가입합니다.",
[
"After applying, follow the instructions to create a customer account in the RemoteRack console.",
"申请后，请按指引在 RemoteRack 控制台注册客户账号。"
]
],
[
"입금 확인 · 기기 배정",
[
"Payment confirmation and device assignment",
"确认到账与设备分配"
]
],
[
"입금 확인 뒤 기기가 배정되면 리모트랙 콘솔에서 이용합니다.",
[
"Once we confirm payment and assign your device, you can use it in the RemoteRack console.",
"确认到账并分配设备后，即可在 RemoteRack 控制台使用。"
]
],
[
"내 휴대폰을 계속 켜 두지 않고 별도로 배정받은 안드로이드 기기를 사용합니다. 화면은 안내받은 웹 콘솔에서 확인할 수 있습니다.",
[
"Use a dedicated Android phone without leaving your own phone running. Check its screen in the web console listed in your access instructions.",
"无需让自己的手机持续开机，即可使用独享的安卓设备。您可在指引提供的网页控制台中查看设备画面。"
]
],
[
"직접 구매하지 않고 안드로이드 실기기에서 앱 동작을 확인할 수 있습니다.",
[
"Check how apps work on a physical Android phone without buying one.",
"无需自行购买设备，即可在安卓真机上检验应用表现。"
]
],
[
"리모트랙 웹 콘솔 접속",
[
"Access through the RemoteRack web console",
"通过 RemoteRack 网页控制台访问"
]
],
[
"안내받은 리모트랙 콘솔에 로그인한 뒤 본인에게 배정된 기기를 웹에서 이용합니다.",
[
"Sign in to the RemoteRack console shown in your access instructions, then use your assigned device in a browser.",
"登录指引所示的 RemoteRack 控制台，即可在浏览器中使用分配给您的设备。"
]
],
[
"VAT 포함 가격입니다. 전력·관리·웹 콘솔 이용이 포함되어 있습니다.",
[
"Prices include VAT, power, device management, and web console access.",
"价格已含税，并包含电力、设备管理和网页控制台访问。"
]
],
[
"신청 후 안내받는",
[
"Get access after applying",
"申请后获取访问指引"
]
],
[
"리모트랙 원격 접속.",
[
"Remote access with RemoteRack",
"通过 RemoteRack 远程访问"
]
],
[
"신청 후 받은 안내에 따라 고객 계정을 만들고, 기기 배정이 완료되면 PC·스마트폰 웹 브라우저에서 이용합니다.",
[
"Follow the instructions to create a customer account after applying. Once a device is assigned, access it in a browser on your PC or phone.",
"申请后请按指引注册客户账号。设备分配完成后，即可在电脑或手机浏览器中使用。"
]
],
[
"PC·모바일 웹 접속",
[
"Access on desktop or mobile browsers",
"支持电脑和手机浏览器"
]
],
[
"별도 프로그램 설치 없이 PC나 스마트폰 브라우저에서 접속합니다.",
[
"Connect from a browser on your PC or phone without installing separate software.",
"无需安装额外程序，即可通过电脑或手机浏览器连接。"
]
],
[
"배정 기기 확인",
[
"View assigned devices",
"查看已分配设备"
]
],
[
"고객 계정에 배정된 기기를 웹 대시보드에서 확인합니다.",
[
"Check the devices assigned to your account in the web dashboard.",
"在网页控制台中查看分配给您账号的设备。"
]
],
[
"배정된 기기는 안내받은 고객 계정으로 로그인해 접속합니다.",
[
"Sign in to your customer account as instructed to access your assigned device.",
"请根据指引登录客户账号，访问分配给您的设备。"
]
],
[
"VAT 포함 가격입니다. 전력·관리·웹 콘솔 이용이 포함되어 있습니다. 모든 요금제는 안드로이드 실기기 1대 기준이며,",
[
"Prices include VAT, power, device management, and web console access. All plans are priced per Android device;",
"价格已含税，并包含电力、设备管理和网页控制台访问。所有套餐均按一台安卓真机计价，"
]
]
]);
  // Updated customer-facing copy; Korean policy text remains the authoritative original.
  for (const [key,value] of [["기기 현황",["Device availability","设备状态"]],["등록 기기",["Registered devices","登记设备"]],["요금제별 공용·전용 IP",["Shared or dedicated IP by plan","按套餐提供共享或专用 IP"]],["다양한 활용 방법",["Ways to use RemoteRack","多种使用场景"]],["필요한 환경에 맞춰 실기기를 이용하세요.",["Use a real device for your needs.","按需使用安卓真机。"]],["각 계정에 별도 기기를 사용할 수 있습니다. IP 제공 방식은 요금제에 따라 다르며, 앱별 이용 정책을 확인해 주세요.",["Use a separate device for each account. IP access varies by plan; check each app’s policies.","各账号可分别使用设备。IP 方式因套餐而异，请确认应用的使用规则。"]],["전원·네트워크·발열을 관리합니다. 앱과 접속 환경에 따라 중단이 발생할 수 있습니다.",["We manage power, network and heat. Interruptions may vary by app and connection.","我们负责电源、网络和散热管理。应用或连接情况可能导致中断。"]],["기기 장애 대응",["Device issue support","设备故障支持"]],["접속 장애나 기기 불량이 확인되면 원인을 확인하고, 필요한 경우 준비된 정상 기기로 교체합니다. 남은 이용 기간은 유지됩니다.",["We investigate confirmed issues and arrange a replacement device when needed. Your remaining rental time is preserved.","确认故障后我们会排查，必要时安排可用设备更换，剩余租期保留。"]],["접속 장애나 기기 불량이 확인되면 원인을 확인하고, 필요한 경우 준비된 정상 기기로 교체합니다.",["We investigate confirmed issues and arrange a replacement when needed.","确认故障后排查原因，必要时安排设备更换。"]],["요금제별 IP 제공",["IP options by plan","按套餐提供 IP"]],["라이트는 공용 출구 IP, 스탠다드·프리미엄은 1:1 전용 한국 IP를 제공하는 요금제입니다. 앱의 이용 제한 여부는 해당 앱 정책에 따라 달라집니다.",["Light uses a shared outbound IP. Standard and Premium are dedicated Korean IP plans. App restrictions depend on its policies.","轻量版共享出口 IP，标准版及高级版提供专用韩国 IP。应用限制取决于其规则。"]],["반납 후 기기 초기화",["Device reset after return","归还后重置设备"]],["이용기간이 끝나면 접속 권한을 종료하고, 반납 기기는 초기화 확인 후 다시 배정합니다. 필요한 자료는 만료 전에 백업해 주세요.",["Access ends at expiry. Returned devices are checked for reset before reassignment. Back up your data in advance.","租期结束后关闭访问权限，归还设备确认重置后再分配。请提前备份所需资料。"]],["가상 에뮬레이터가 아닌 한국 안드로이드 실기기를 이용하세요. IP 방식은 요금제별로 선택할 수 있습니다.",["Rent real Android devices in Korea, rather than emulators. Choose IP options by plan.","租用韩国安卓真机，而非模拟器。可按套餐选择 IP 方式。"]],["업체별 상이",["Varies by provider","因服务商而异"]],["(요금제별)",["(by plan)","（按套餐）"]],["10,000~20,000원",["KRW 10,000–20,000","10,000–20,000 韩元"]],["서비스별 가상 또는 실기기 환경",["Virtual or real devices depending on service","因服务而异的虚拟或真机环境"]],["실기기 기반 · 앱별 호환성 상이",["Real devices; compatibility varies by app","基于真机，兼容性因应用而异"]],["업체 및 요금제별 상이",["Varies by provider and plan","因服务商及套餐而异"]],["서버 위치·네트워크에 따라 상이",["Varies by server location and network","因服务器位置和网络而异"]],["국내 기기 기반",["Korea-based devices","韩国本地设备"]],["(접속 환경에 따라 상이)",["(depends on connection)","（因连接环境而异）"]],["업체별 결제·상담 방식 상이",["Payment and support vary by provider","支付与咨询方式因服务商而异"]],["카톡 한국어 상담 · 재고 여유 시 1시간 무료 체험",["Korean support via KakaoTalk · free one-hour trial subject to availability","KakaoTalk 韩语咨询 · 有空余设备时免费体验一小时"]],["다른 서비스의 요금·기기 환경·응답 속도는 업체마다 다릅니다. 실제 이용 환경은 무료체험으로 확인해 주세요.",["Other services vary by provider and connection. Try our free trial to check your experience.","其他服务的价格、设备环境及响应速度因服务商而异，请通过免费体验确认实际效果。"]],["희망 시간대를 알려주시면 기기 준비 상황에 따라 안내해 드립니다.",["Tell us your preferred time and we will confirm availability.","告知希望的时间，我们会根据设备情况安排。"]],["결제 확인과 기기 배정이 완료되면 내 기기 접속 방법을 안내드립니다. 문의 시 주문번호를 알려주세요.",["Once payment is confirmed and a device assigned, we send access instructions. Include your order number when contacting us.","确认付款并分配设备后，我们会发送访问指引。咨询时请提供订单编号。"]],["결제 확인 · 기기 배정",["Payment confirmation and device assignment","确认付款与设备分配"]],["결제 확인 후 기기가 배정되면 ‘내 기기 접속’에서 이용합니다.",["After payment confirmation and device assignment, use My Devices.","确认付款并分配设备后，从“我的设备”进入使用。"]],["‘내 기기 접속’에서 회원가입해 주세요. 결제가 확인되고 기기가 배정되면 접속 방법을 안내드립니다.",["Sign up under My Devices. After payment confirmation and device assignment, we provide access instructions.","通过“我的设备”注册。确认付款并分配设备后发送访问指引。"]],["자주 묻는 질문",["Frequently asked questions","常见问题"]],["고객별로 기기를 분리하고, 이용기간 종료 후 초기화 확인을 거쳐 재배정합니다.",["Devices are separated by customer and checked for reset before reassignment.","按客户区分设备，租期结束确认重置后再分配。"]],["이용 중인 기기는 배정된 계정에서 접속합니다.",["Assigned devices are accessed through the corresponding customer account.","通过对应客户账号访问已分配设备。"]],["기기별 이용 권한",["Device-specific access","按设备分配权限"]],["한 기기는 한 고객에게 배정합니다.",["Each device is assigned to one customer.","每台设备分配给一位客户。"]],["이용 종료 후 기기를 초기화하며, 완료 확인 전 재배정하지 않습니다.",["Returned devices are reset and not reassigned until checked.","归还后重置设备，确认完成前不再分配。"]],["서비스 운영과 보안에 필요한 이용 기록을 개인정보 처리방침에 따라 관리합니다.",["Service and security records are managed under our privacy policy.","按隐私政策管理服务及安全相关记录。"]],["앱 상태, 기기 또는 네트워크에 따라 접속이 중단될 수 있습니다. 카톡으로 알려주시면 확인하고, 필요한 경우 정상 기기로 교체합니다. 남은 이용 기간은 유지됩니다.",["Apps, devices or networks can cause interruptions. Contact us on KakaoTalk; we will investigate and arrange a replacement if needed, preserving remaining time.","应用、设备或网络可能造成中断。请通过 KakaoTalk 联系我们，必要时安排更换，剩余租期保留。"]],["만료 전 ‘기존 기기 기간 연장’을 선택하여 결제를 완료해 주세요. 연장이 확인되면 기존 기기의 이용기간이 이어집니다. 연장하지 않으면 만료 후 기기가 반납·초기화되므로 필요한 자료는 미리 백업해 주세요. 자동 결제는 없습니다.",["Complete renewal before expiry. Once confirmed, the same device’s rental period continues. Without renewal, the device is returned and reset. Back up your data in advance. No automatic billing.","请在到期前完成续租付款，确认后延长原设备租期。未续租则归还并重置设备，请提前备份资料。不自动扣款。"]],["리모트랙 웹 원격제어",["RemoteRack web remote control","RemoteRack 网页远程控制"]],["24시간 문의 접수 · 운영시간 내 대응",["24-hour inquiry intake · support during operating hours","全天接收咨询 · 营业时间内处理"]],["대량 이용은 기기 준비 상황에 따라 별도 견적 안내",["Bulk rentals quoted subject to device availability","批量租用根据设备情况另行报价"]],["만료 1일 전",["1 day before expiry","到期前 1 天"]],["만료 1일 전에",["1 day before expiry","到期前 1 天"]],["카톡이나 문자로 받은 결제 안내에 따라 진행해 주세요.",["Follow the payment instructions received through KakaoTalk or SMS.","请按 KakaoTalk 或短信收到的付款指引操作。"]],["단건 결제 · 자동 결제 없음 · 만료 1일 전 안내",["One-time payment · No automatic billing · reminder 1 day before expiry","单次付款 · 不自动扣费 · 到期前 1 天提醒"]],["자동 결제 없음 · 만료 1일 전 안내",["No automatic billing · reminder 1 day before expiry","不自动扣费 · 到期前 1 天提醒"]],["자동 결제는 없고, 만료 1일 전에 미리 안내드립니다.",["No automatic billing; we provide a reminder 1 day before expiry.","不自动扣费，到期前 1 天提醒。"]],["만료 1일 전 안내 · 우선 장애 대응",["Reminder 1 day before expiry · priority support","到期前 1 天提醒 · 优先故障支持"]],["한 대부터 간편하게.",["Start with just one device.","一台起租，轻松使用。"]],["기기 배정 후 바로 이용하세요.",["Use your device once assigned.","设备分配后即可使用。"]],["이용 신청 접수 · 배정 가능 여부 확인 후 안내",["Applications open · availability confirmed after applying","接受申请 · 确认设备余量后通知"]],["현재 재고 확인 중",["Checking device availability","设备余量确认中"]],["확인 중",["Checking","确认中"]],["실제 배정 가능 여부는 신청 후 확인해 드립니다.",["Actual availability will be confirmed after applying.","申请后确认实际可用设备。"]],["확인 후 필요 시 교체",["Replacement when needed after inspection","检查后必要时更换"]],["개인정보 처리방침 기준",["According to our privacy policy","按隐私政策"]],["추가 문의는 운영시간 내 카톡 채널로 안내해 드립니다.",["For other questions, contact us on KakaoTalk during operating hours.","其他问题请在营业时间内通过 KakaoTalk 咨询。"]],["신청 확인 후 결제 안내를 드립니다. 문의가 필요한 경우 아래 주문번호를 알려주세요.",["We will send payment instructions after reviewing your request. Include the order number if contacting us.","审核申请后发送付款指引。咨询时请提供订单编号。"]],["결제 안내를 기다려 주세요. 문의 시 주문번호를 알려주세요.",["Wait for payment instructions. Include the order number if contacting us.","请等待付款指引，咨询时提供订单编号。"]],["운영자에게 신청 알림을 보냈습니다. 결제 안내를 기다려 주세요.",["Your request has been sent to the operator. Please wait for payment instructions.","已向运营方发送申请，请等待付款指引。"]],["신청서를 보내시면 화면에 주문번호가 발급되고, 카톡·문자로 결제 안내를 드립니다. 결제 확인과 기기 배정이 완료되면 접속 방법을 안내드립니다. 사업자 고객의 세금계산서 발행 등은 별도로 안내드립니다.",["After applying, an order number appears. We send payment instructions by KakaoTalk or SMS and access instructions after confirming payment and assigning devices. Business invoice inquiries are handled separately.","申请后显示订单编号，通过 KakaoTalk 或短信发送付款指引。确认付款及分配设备后发送访问指引。企业发票事宜另行说明。"]],["신청 후 받은 안내에 따라 고객 계정을 만들고, 기기 배정이 완료되면 PC·스마트폰 웹 브라우저에서 이용합니다.",["Create your customer account as instructed and use your assigned device in your PC or mobile browser.","按指引创建账号，设备分配后通过电脑或手机浏览器使用。"]],["기기 1대 = 고객 1명. 같은 슬롯을 두 사람이 쓰지 않습니다.",["One device assigned per customer.","每台设备分配给一位客户。"]],["도박·스팸·피싱·명의도용이 확인되면 이용을 제한할 수 있으며, 환불은 약관 및 관계 법령에 따릅니다.",["Confirmed abuse may lead to access restrictions; refunds follow our terms and applicable law.","确认滥用可限制访问，退款按条款及相关法律处理。"]]]) extra.set(key,value);
  const clean = text => text.trim().replace(/\s+/g,' ');
  const isFull = lang => lang==='en' || lang==='zh-CN';
  const numberRules = [
    [/^(\d+)대$/, ([n])=>[n+' '+(+n===1?'device':'devices'),n+' 台']],
    [/^(\d+)개월$/, ([n])=>[n+' '+(+n===1?'month':'months'),n+' 个月']],
    [/^(\d+)시간$/, ([n])=>[n+' '+(+n===1?'hour':'hours'),n+' 小时']],
    [/^(\d+)개월\s*\((\d+)%\s*할인\)$/, ([n,d])=>[n+' months ('+d+'% off)',n+' 个月（优惠 '+d+'%）']],
    [/^([\d,]+)원$/, ([n])=>[n+' KRW',n+' 韩元']],
    [/^([\d,]+)원꼴$/, ([n])=>['about '+n+' KRW','约 '+n+' 韩元']],
    [/^(\d+)% 할인$/, ([n])=>[n+'% off','优惠 '+n+'%']],
    [/^(\d+)개월 ([\d,]+)원$/, ([n,v])=>[n+' months '+v+' KRW',n+' 个月 '+v+' 韩元']],
    [/^(\d+)개월 ([\d,]+)원 \(VAT 포함\)$/, ([n,v])=>[n+' months '+v+' KRW (VAT included)',n+' 个月 '+v+' 韩元（含税）']],
    [/^안드로이드 실기기 (\d+)대$/, ([n])=>[n+' physical Android '+(+n===1?'phone':'phones'),n+' 台安卓真机']],
    [/^(\d+)대 기준$/, ([n])=>['For '+n+' '+(+n===1?'device':'devices'),'按 '+n+' 台计算']],
    [/^월 ([\d,]+)원꼴$/, ([n])=>['About '+n+' KRW/month','约 '+n+' 韩元/月']],
    [/^(\d+)인 (\d+)회$/, ([n,m])=>[n==='1' ? m+' per person':m+' for '+n+' people',n==='1'?'每人 '+m+' 次':n+' 人共 '+m+' 次']],
    [/^슬롯 (\d+)$/, ([n])=>['Slot '+n,'名额 '+n]],
    [/^지금 (\d+)대 신청 가능$/, ([n])=>[n+' '+(+n===1?'device':'devices')+' available now','当前有 '+n+' 台可申请']],
    [/^신청부터 접속 안내까지 보통 ([\d~–-]+)분 내 완료$/, ([n])=>['Access instructions usually arrive '+n.replace('~','–')+' minutes after applying','通常在申请后 '+n.replace('~','–')+' 分钟内发出接入指引']],
    [/^(\d+)시간 체험$/, ([n])=>[n+'-hour trial',n+' 小时体验']],
    [/^(\d+)시간 체험 가능$/, ([n])=>[n+'-hour trial available','可体验 '+n+' 小时']],
    [/^(\d+)시간 체험으로 먼저 확인해 보세요\.$/, ([n])=>['Try it first for '+n+' '+(+n===1?'hour':'hours')+'.','先体验 '+n+' 小时。']],
    [/^(\d+)시간 체험 신청(하기)?$/, ([n])=>['Request a '+n+'-hour trial','申请 '+n+' 小时体验']],
    [/^(\d+)시간 체험 신청이 접수되었습니다$/, ([n])=>['Your '+n+'-hour trial request was received','已收到您的 '+n+' 小时体验申请']],
    [/^([\d,]+)원\. 신청서를 보내면 주문번호가 나오고, 그 번호를 카톡 채널로 보내주시면 슬롯 여유를 확인해 접속 링크를 보내드립니다\.$/, ([n])=>[n+' KRW. After applying, send your order number to our KakaoTalk channel. We’ll check availability and send the access link.','费用为 '+n+' 韩元。申请后请将订单号发给我们的 KakaoTalk 频道，我们会确认余量并发送访问链接。']],
    [/^1\. 주문번호를 복사합니다\. 2\. 카톡·문자로 안내받으신 방법에 따라 ([\d,]+)원을 결제합니다\. 3\. 카톡 채널로 주문번호를 보냅니다\. 4\. 결제 확인 후 접속 정보를 전달해 드립니다\.$/, ([n])=>[
      '1. Copy your order number.\n2. Pay '+n+' KRW using the instructions sent by KakaoTalk or SMS.\n3. Send your order number on KakaoTalk.\n4. We’ll send access instructions after confirming payment.',
      '1. 复制订单编号。\n2. 按 KakaoTalk 或短信提供的指引支付 '+n+' 韩元。\n3. 通过 KakaoTalk 发送订单编号。\n4. 确认到账后，我们会发送访问指引。'
    ]],
    [/^설정 파일 형식이 올바르지 않습니다\. \((.*)\)$/, ([err])=>['The configuration file format is invalid. ('+err+')','配置文件格式无效。（'+err+'）']],
    [/^SLOTS (\d+)$/, ([n])=>['SLOTS '+n,'名额 '+n]],
  ];
  numberRules.unshift([/^1\. 주문번호를 복사합니다\. 2\. 카톡·문자로 안내받으신 방법에 따라 ([\d,]+)원을 결제합니다\. 3\. 결제 확인 및 기기 배정 후 접속 안내를 받습니다\. 4\. 내 기기 접속에서 본인 계정으로 로그인합니다\.$/, ([n])=>['1. Copy your order number. 2. Pay '+n+' KRW following the instructions. 3. Receive access instructions after payment and device assignment. 4. Sign in to My Devices.','1. 复制订单编号。2. 按指引支付 '+n+' 韩元。3. 确认付款及分配设备后收到访问指引。4. 登录我的设备。']]);
  // Signup in the console (2026-12-24).
  catalog.set("회원가입하기",["회원가입하기", "立即注册", "Sign up", "会員登録", "Đăng ký tài khoản", "Daftar", "สมัครสมาชิก"]);
  catalog.set("로그인",["로그인", "登录", "Log in", "ログイン", "Đăng nhập", "Masuk", "เข้าสู่ระบบ"]);
  catalog.set("가입하고 시작하기",["가입하고 시작하기", "注册并开始", "Sign up to start", "登録して始める", "Đăng ký để bắt đầu", "Daftar dan mulai", "สมัครและเริ่มใช้งาน"]);
  catalog.set("무료로 1시간 써 보기",["무료로 1시간 써 보기", "免费体验 1 小时", "Try free for 1 hour", "1時間無料で試す", "Dùng thử miễn phí 1 giờ", "Coba gratis 1 jam", "ทดลองใช้ฟรี 1 ชั่วโมง"]);
  catalog.set("회원가입",["회원가입", "注册", "Sign up", "会員登録", "Đăng ký", "Daftar", "สมัครสมาชิก"]);
  catalog.set("1시간 무료체험",["1시간 무료체험", "1 小时免费体验", "1-hour free trial", "1時間無料お試し", "Dùng thử miễn phí 1 giờ", "Uji coba gratis 1 jam", "ทดลองใช้ฟรี 1 ชั่วโมง"]);
  catalog.set("결제하고 이용",["결제하고 이용", "付款并使用", "Pay and use", "支払いと利用", "Thanh toán và sử dụng", "Bayar dan gunakan", "ชำระเงินและใช้งาน"]);
  extra.set("아이디를 정하고 휴대폰 번호만 인증하면 됩니다.",["Choose an ID and verify your mobile number.", "设置账号并验证手机号码即可。"]);
  extra.set("로그인하고 버튼을 누르면 바로 시작합니다.",["Log in and press the button to start at once.", "登录后点击按钮即可开始。"]);
  extra.set("카드·간편결제를 마치면 기기를 준비해 드립니다.",["Pay by card or easy pay and we prepare your phone.", "使用银行卡或快捷支付后，我们会为您准备设备。"]);
  extra.set("1대부터, 직접 시작",["Start on your own, from one phone", "一台起，自助开始"]);
  extra.set("별도 프로그램 설치 없이 PC나 스마트폰 브라우저에서 로그인해 내 기기를 이용합니다.",["Log in from a PC or phone browser and use your phone. No extra program to install.", "无需安装程序，在电脑或手机浏览器登录即可使用您的设备。"]);
  extra.set("정식 결제 전에 같은 접속 방식으로 짧게 써보실 수 있습니다. 가입하고 로그인한 뒤 버튼을 누르면 바로 시작합니다.",["Try the same connection briefly before you pay. Sign up, log in and press the button to start.", "付款前可以用相同方式短暂体验。注册并登录后点击按钮即可开始。"]);
  extra.set("가입 후 바로 시작",["Starts right after signup", "注册后立即开始"]);
  extra.set("빈 기기가 있으면 바로 시작합니다. 버튼을 누른 때부터 1시간이 갑니다.",["Starts at once if a phone is free. The hour begins when you press the button.", "有空闲设备即可开始。从点击按钮起计时 1 小时。"]);
  extra.set("가입부터 이용까지, 네 단계.",["From signup to use in four steps.", "从注册到使用，只需四步。"]);
  extra.set("아이디와 비밀번호를 정하고 휴대폰 번호를 인증합니다.",["Choose an ID and password and verify your mobile number.", "设置账号和密码并验证手机号码。"]);
  extra.set("로그인한 뒤 ‘1시간 무료체험하기’를 누르면 빈 기기로 바로 시작합니다.",["Log in and press the 1-hour free trial button to start on a free phone.", "登录后点击“1 小时免费体验”，即可使用空闲设备开始。"]);
  extra.set("요금제 선택과 결제",["Choose a plan and pay", "选择套餐并付款"]);
  extra.set("내 기기 이용",["Use your phone", "使用我的设备"]);
  extra.set("결제가 확인되면 기기를 준비합니다. 준비가 끝난 때부터 이용 시간이 갑니다.",["We prepare your phone once payment is confirmed. Your time starts when it is ready.", "确认付款后我们会准备设备，准备完成后开始计时。"]);
  extra.set("이미 이용 중이신가요? 기간 연장도 로그인한 뒤 콘솔에서 하실 수 있습니다.",["Already a customer? Log in to extend your rental in the console.", "已经在使用？登录控制台即可续期。"]);
  extra.set("체험은 어떻게 시작하나요?",["How do I start a trial?", "如何开始体验？"]);
  extra.set("여러 대가 필요하면요?",["What if I need several phones?", "需要多台怎么办？"]);
  extra.set("입니다. 내 폰의 배터리·발열 걱정 없이 모바일 게임을 24시간 돌려두고, 앱 테스트와 SNS·커머스 계정 운영에도 그대로 씁니다. 가입하고 바로 써 본 뒤, 한 달 단위로 이용하세요.",[". Keep mobile games running 24 hours without wearing out your own phone, and use it for app testing and social or commerce accounts. Sign up, try it at once, then rent by the month.", "。无需担心自己手机的电池和发热，让手机游戏 24 小时运行，也可用于应用测试和社交、电商账号运营。注册后即可体验，按月使用。"]);
  // Prices and ways to pay (2026-12-24), in every language. "#" stands for a number, kept in the same order.
  const priceText = new Map([
    ["PRICING · 🎉 오픈 특가",["PRICING · 🎉 오픈 특가", "价格 · 🎉 开业特价", "PRICING · 🎉 OPENING PRICE", "料金 · 🎉 オープン特価", "BẢNG GIÁ · 🎉 Giá khai trương", "HARGA · 🎉 Harga pembukaan", "ราคา · 🎉 ราคาเปิดตัว"]],
    ["가벼운 화면 확인 · 공용 IP (게임·계정 운영은 스탠다드 권장)",["가벼운 화면 확인 · 공용 IP (게임·계정 운영은 스탠다드 권장)", "轻量使用 · 共享 IP（游戏和账号运营建议选择标准版）", "Light use · shared IP (Standard recommended for games and accounts)", "軽い利用 · 共有IP（ゲーム・アカウント運用はスタンダード推奨）", "Dùng nhẹ · IP dùng chung (chơi game, quản lý tài khoản nên chọn Standard)", "Pemakaian ringan · IP bersama (untuk game dan akun disarankan Standard)", "ใช้งานเบา ๆ · IP ร่วม (เล่นเกมหรือดูแลบัญชีแนะนำ Standard)"]],
    ["전용 IP 미포함 (동일 IP 제재 위험 앱 비추천)",["전용 IP 미포함 (동일 IP 제재 위험 앱 비추천)", "不含专用 IP（不建议用于限制相同 IP 的应用）", "No dedicated IP (not for apps that restrict shared IPs)", "専用IPなし（同一IPを制限するアプリには非推奨）", "Không có IP riêng (không nên dùng cho ứng dụng hạn chế trùng IP)", "Tanpa IP khusus (tidak disarankan untuk aplikasi yang membatasi IP sama)", "ไม่มี IP เฉพาะ (ไม่แนะนำกับแอปที่จำกัด IP ซ้ำ)"]],
    ["본인 계정 운영 · 고정 IP가 필요할 때",["본인 계정 운영 · 고정 IP가 필요할 때", "运营自己的账号 · 需要固定 IP 时", "For your own accounts · when you need a fixed IP", "自分のアカウント運用 · 固定IPが必要な時", "Quản lý tài khoản riêng · khi cần IP cố định", "Untuk akun sendiri · saat perlu IP tetap", "ดูแลบัญชีของตนเอง · เมื่อต้องการ IP คงที่"]],
    ["ADB 명령 · 스크린샷 수집",["ADB 명령 · 스크린샷 수집", "ADB 命令 · 截图采集", "ADB commands · screenshot capture", "ADBコマンド · スクリーンショット取得", "Lệnh ADB · chụp màn hình", "Perintah ADB · tangkapan layar", "คำสั่ง ADB · เก็บภาพหน้าจอ"]],
    ["고사양 3D 앱 · 기업 테스트용",["고사양 3D 앱 · 기업 테스트용", "高配置 3D 应用 · 企业测试", "Demanding 3D apps · business testing", "高負荷3Dアプリ · 企業テスト向け", "Ứng dụng 3D nặng · kiểm thử doanh nghiệp", "Aplikasi 3D berat · pengujian bisnis", "แอป 3D สเปกสูง · ทดสอบสำหรับองค์กร"]],
    ["월 #회 스크립트 · 세팅 대행",["월 #회 스크립트 · 세팅 대행", "每月 # 次脚本·设置代办", "Script and setup help, # time a month", "月#回のスクリプト・設定代行", "Hỗ trợ script · cài đặt # lần mỗi tháng", "Bantuan skrip · pengaturan # kali per bulan", "ช่วยตั้งค่าและสคริปต์เดือนละ # ครั้ง"]],
    ["#시간 문의 접수 · 운영시간 내 대응",["#시간 문의 접수 · 운영시간 내 대응", "# 小时接收咨询 · 营业时间内回复", "Inquiries accepted # hours · answered during service hours", "#時間問い合わせ受付 · 営業時間内に対応", "Nhận câu hỏi # giờ · trả lời trong giờ làm việc", "Pertanyaan diterima # jam · dijawab pada jam layanan", "รับคำถาม # ชั่วโมง · ตอบในเวลาทำการ"]],
    ["다기기 세트 구성 가능",["다기기 세트 구성 가능", "可配置多设备组合", "Multi-phone sets available", "複数端末のセット構成可", "Có thể ghép bộ nhiều máy", "Tersedia paket multi-ponsel", "จัดชุดหลายเครื่องได้"]],
    ["자주 묻는 질문",["자주 묻는 질문", "常见问题", "Frequently asked questions", "よくある質問", "Câu hỏi thường gặp", "Pertanyaan umum", "คำถามที่พบบ่อย"]],
    ["추가 문의는 운영시간 내 카톡 채널로 안내해 드립니다.",["추가 문의는 운영시간 내 카톡 채널로 안내해 드립니다.", "如有其他问题，请在营业时间内通过 KakaoTalk 咨询。", "For anything else, ask us on KakaoTalk during service hours.", "その他のご質問は営業時間内にKakaoTalkでご案内します。", "Câu hỏi khác được trả lời qua KakaoTalk trong giờ làm việc.", "Pertanyaan lain dijawab lewat KakaoTalk pada jam layanan.", "สอบถามเพิ่มเติมทาง KakaoTalk ในเวลาทำการ"]],
    ["결제는 어떻게 하나요?",["결제는 어떻게 하나요?", "如何付款？", "How do I pay?", "支払い方法は？", "Thanh toán thế nào?", "Bagaimana cara membayar?", "ชำระเงินอย่างไร"]],
    ["체험은 어떻게 시작하나요?",["체험은 어떻게 시작하나요?", "如何开始体验？", "How do I start a trial?", "体験はどうやって始めますか？", "Bắt đầu dùng thử thế nào?", "Bagaimana memulai uji coba?", "เริ่มทดลองใช้อย่างไร"]],
    ["라이트의 공용 IP와 스탠다드의 전용 IP는 뭐가 다른가요?",["라이트의 공용 IP와 스탠다드의 전용 IP는 뭐가 다른가요?", "轻量版的共享 IP 与标准版的专用 IP 有何不同？", "How do Lite's shared IP and Standard's dedicated IP differ?", "ライトの共有IPとスタンダードの専用IPの違いは？", "IP dùng chung của Lite khác gì IP riêng của Standard?", "Apa beda IP bersama Lite dan IP khusus Standard?", "IP ร่วมของ Lite ต่างจาก IP เฉพาะของ Standard อย่างไร"]],
    ["라이트 요금제는 여러 이용자가 같은 한국 출구 IP를 함께 사용합니다. 그래서 다른 이용자와 IP가 겹칠 수 있고, 동일 IP 다중 접속을 막거나 제재하는 게임·계정 운영에는 맞지 않습니다. 본인 계정이나 게임용으로 쓰신다면 기기마다 #:# 전용 한국 IP가 붙는",["라이트 요금제는 여러 이용자가 같은 한국 출구 IP를 함께 사용합니다. 그래서 다른 이용자와 IP가 겹칠 수 있고, 동일 IP 다중 접속을 막거나 제재하는 게임·계정 운영에는 맞지 않습니다. 본인 계정이나 게임용으로 쓰신다면 기기마다 #:# 전용 한국 IP가 붙는", "轻量版由多位用户共用同一韩国出口 IP，可能与其他用户重复，不适合限制同一 IP 多重登录的游戏或账号运营。如用于自己的账号或游戏，请选择每台设备配有 #:# 专用韩国 IP 的", "On Lite, several users share the same Korean exit IP, so it may overlap with others and does not suit games or accounts that restrict many logins from one IP. For your own accounts or games, choose a plan with a #:# dedicated Korean IP per phone:", "ライトは複数の利用者が同じ韓国の出口IPを共有します。そのため他の利用者とIPが重なることがあり、同一IPからの多重接続を制限するゲームやアカウント運用には向きません。ご自身のアカウントやゲーム用には、端末ごとに#:#の専用韓国IPが付く", "Với Lite, nhiều người dùng chung một IP Hàn Quốc nên có thể trùng IP, không phù hợp với game hoặc tài khoản hạn chế nhiều lượt đăng nhập cùng IP. Nếu dùng cho tài khoản riêng hoặc chơi game, hãy chọn gói có IP Hàn Quốc riêng #:# cho mỗi máy:", "Di Lite, beberapa pengguna memakai IP Korea yang sama sehingga bisa tumpang tindih dan tidak cocok untuk game atau akun yang membatasi banyak login dari satu IP. Untuk akun sendiri atau game, pilih paket dengan IP Korea khusus #:# per ponsel:", "แพ็กเกจ Lite ผู้ใช้หลายคนใช้ IP เกาหลีร่วมกัน จึงอาจซ้ำกับผู้อื่นและไม่เหมาะกับเกมหรือบัญชีที่จำกัดการเข้าใช้หลายครั้งจาก IP เดียว หากใช้กับบัญชีของตนเองหรือเล่นเกม โปรดเลือกแพ็กเกจที่มี IP เกาหลีเฉพาะ #:# ต่อเครื่อง:"]],
    ["스탠다드 이상",["스탠다드 이상", "标准版或以上套餐", "Standard or higher", "スタンダード以上", "Standard trở lên", "Standard atau lebih tinggi", "Standard ขึ้นไป"]],
    ["을 선택해 주세요. 공용 IP 선택으로 인한 서비스 내 제한·제재는 환불 사유에 해당하지 않습니다.",["을 선택해 주세요. 공용 IP 선택으로 인한 서비스 내 제한·제재는 환불 사유에 해당하지 않습니다.", "。因选择共享 IP 而在服务内受到的限制不属于退款理由。", ". Restrictions inside a service caused by choosing a shared IP are not grounds for a refund.", "をお選びください。共有IPを選んだことによるサービス内の制限は返金の対象になりません。", ". Hạn chế trong dịch vụ do chọn IP dùng chung không phải là lý do hoàn tiền.", ". Pembatasan di dalam layanan akibat memilih IP bersama bukan alasan pengembalian dana.", " ข้อจำกัดในบริการที่เกิดจากการเลือก IP ร่วมไม่ถือเป็นเหตุให้คืนเงิน"]],
    ["여러 대가 필요하면요?",["여러 대가 필요하면요?", "需要多台怎么办？", "What if I need several phones?", "複数台が必要な場合は？", "Nếu cần nhiều máy thì sao?", "Bagaimana jika perlu beberapa ponsel?", "หากต้องการหลายเครื่อง"]],
    ["화면이 멈추거나 접속이 끊깁니다.",["화면이 멈추거나 접속이 끊깁니다.", "画面卡住或连接中断。", "The screen freezes or the connection drops.", "画面が止まる、接続が切れる場合は？", "Màn hình bị đứng hoặc mất kết nối.", "Layar macet atau koneksi terputus.", "หน้าจอค้างหรือการเชื่อมต่อหลุด"]],
    ["앱 상태, 기기 또는 네트워크에 따라 접속이 중단될 수 있습니다. 카톡으로 알려주시면 확인하고, 필요한 경우 정상 기기로 교체합니다. 남은 이용 기간은 유지됩니다.",["앱 상태, 기기 또는 네트워크에 따라 접속이 중단될 수 있습니다. 카톡으로 알려주시면 확인하고, 필요한 경우 정상 기기로 교체합니다. 남은 이용 기간은 유지됩니다.", "连接可能因应用状态、设备或网络而中断。请通过 KakaoTalk 告知，我们会检查并在必要时更换正常设备。剩余期限保持不变。", "Access can stop because of the app, the phone or the network. Tell us on KakaoTalk; we check and replace the phone if needed. Your remaining time is kept.", "アプリの状態、端末、ネットワークにより接続が中断することがあります。KakaoTalkでお知らせいただければ確認し、必要に応じて正常な端末に交換します。残りの期間は維持されます。", "Kết nối có thể gián đoạn do ứng dụng, máy hoặc mạng. Hãy báo qua KakaoTalk, chúng tôi sẽ kiểm tra và đổi máy khi cần. Thời gian còn lại được giữ nguyên.", "Akses dapat terhenti karena aplikasi, ponsel, atau jaringan. Beri tahu lewat KakaoTalk; kami periksa dan ganti ponsel bila perlu. Sisa waktu tetap berlaku.", "การเชื่อมต่ออาจหยุดเพราะแอป เครื่อง หรือเครือข่าย แจ้งทาง KakaoTalk เราจะตรวจสอบและเปลี่ยนเครื่องให้หากจำเป็น เวลาที่เหลือยังคงเดิม"]],
    ["만료 전 연장하면 쓰던 기기 그대로 쓸 수 있나요?",["만료 전 연장하면 쓰던 기기 그대로 쓸 수 있나요?", "到期前续期可以继续使用原设备吗？", "If I extend before it ends, do I keep the same phone?", "期限前に延長すれば同じ端末を使い続けられますか？", "Gia hạn trước khi hết hạn thì có giữ nguyên máy không?", "Jika diperpanjang sebelum berakhir, apakah ponselnya tetap sama?", "หากต่ออายุก่อนหมดเวลา ใช้เครื่องเดิมต่อได้หรือไม่"]],
    ["#대",["#대", "# 台", "# phone(s)", "#台", "# máy", "# ponsel", "# เครื่อง"]],
    ["#원",["#원", "# 韩元", "KRW #", "#ウォン", "# KRW", "KRW #", "# วอน"]],
    ["월 #원꼴",["월 #원꼴", "约合每月 # 韩元", "about KRW # / month", "月あたり約 #ウォン", "khoảng # KRW / tháng", "sekitar KRW # / bulan", "ประมาณ # วอน / เดือน"]],
    ["결제 방식",["결제 방식", "付款方式", "How to pay", "支払い方法", "Hình thức thanh toán", "Cara bayar", "วิธีชำระเงิน"]],
    ["기기 수",["기기 수", "设备数量", "Number of phones", "台数", "Số thiết bị", "Jumlah ponsel", "จำนวนเครื่อง"]],
    ["#개월 일시불",["#개월 일시불", "# 个月一次性付款", "# month, one payment", "#か月 一括払い", "# tháng, trả một lần", "# bulan, sekali bayar", "# เดือน จ่ายครั้งเดียว"]],
    ["#개월 선결제",["#개월 선결제", "预付 # 个月", "# months prepaid", "#か月 前払い", "Trả trước # tháng", "Prabayar # bulan", "จ่ายล่วงหน้า # เดือน"]],
    ["매월 자동 연장",["매월 자동 연장", "每月自动续期", "Renews every month", "毎月自動更新", "Tự động gia hạn hằng tháng", "Diperpanjang tiap bulan", "ต่ออายุอัตโนมัติทุกเดือน"]],
    ["준비 중",["준비 중", "准备中", "Coming soon", "準備中", "Sắp có", "Segera hadir", "เร็ว ๆ นี้"]],
    ["매월 결제",["매월 결제", "每月付款", "Paid every month", "毎月払い", "Trả hằng tháng", "Bayar tiap bulan", "จ่ายทุกเดือน"]],
    ["한 번만 결제",["한 번만 결제", "仅付款一次", "Paid once", "1回のみのお支払い", "Chỉ trả một lần", "Sekali bayar", "จ่ายครั้งเดียว"]],
    ["자동 결제 없음",["자동 결제 없음", "无自动扣款", "No automatic payment", "自動決済なし", "Không tự động trừ tiền", "Tanpa pembayaran otomatis", "ไม่มีการหักเงินอัตโนมัติ"]],
    ["라이트",["라이트", "轻量版", "Lite", "ライト", "Lite", "Lite", "Lite"]],
    ["스탠다드",["스탠다드", "标准版", "Standard", "スタンダード", "Standard", "Standard", "Standard"]],
    ["프리미엄",["프리미엄", "高级版", "Premium", "プレミアム", "Premium", "Premium", "Premium"]],
    ["원",["원", "韩元", "KRW", "ウォン", "KRW", "KRW", "วอน"]],
    ["#~#원",["#~#원", "#~# 韩元", "KRW #–#", "#~#ウォン", "#–# KRW", "KRW #–#", "#–# วอน"]],
    ["(스탠다드 월 #원)",["(스탠다드 월 #원)", "（标准版每月 # 韩元）", "(Standard: KRW # / month)", "（スタンダード 月 #ウォン）", "(Standard: # KRW / tháng)", "(Standard: KRW # / bulan)", "(Standard: # วอน / เดือน)"]],
    ["(오픈 특가)",["(오픈 특가)", "（开业特价）", "(opening price)", "（オープン特価）", "(giá khai trương)", "(harga pembukaan)", "(ราคาเปิดตัว)"]],
    ["오픈 특가",["오픈 특가", "开业特价", "Opening price", "オープン特価", "Giá khai trương", "Harga pembukaan", "ราคาเปิดตัว"]],
    ["추천 요금제",["추천 요금제", "推荐套餐", "Recommended", "おすすめプラン", "Gói đề xuất", "Disarankan", "แพ็กเกจแนะนำ"]],
    ["#% 할인",["#% 할인", "优惠 #%", "#% off", "#%割引", "Giảm #%", "Diskon #%", "ลด #%"]],
    ["정가보다 #% 이상 저렴",["정가보다 #% 이상 저렴", "比原价低 #% 以上", "at least #% off", "定価より#%以上お得", "Rẻ hơn ít nhất #%", "Hemat minimal #%", "ถูกกว่าอย่างน้อย #%"]],
    ["부가세 포함",["부가세 포함", "含增值税", "VAT included", "付加価値税込み", "Đã gồm VAT", "Termasuk PPN", "รวม VAT แล้ว"]],
    ["언제든 해지",["언제든 해지", "随时可取消", "Cancel any time", "いつでも解約可", "Hủy bất cứ lúc nào", "Batal kapan saja", "ยกเลิกได้ทุกเมื่อ"]],
    ["일반 월 정가",["일반 월 정가", "每月原价", "Regular monthly price", "通常の月額定価", "Giá gốc hằng tháng", "Harga normal per bulan", "ราคาปกติต่อเดือน"]],
    ["이 요금제의 특징",["이 요금제의 특징", "套餐特点", "What this plan adds", "このプランの特長", "Điểm riêng của gói này", "Keunggulan paket ini", "จุดเด่นของแพ็กเกจนี้"]],
    ["모든 요금제 공통",["모든 요금제 공통", "所有套餐均包含", "Included in every plan", "全プラン共通", "Có trong mọi gói", "Ada di semua paket", "รวมอยู่ในทุกแพ็กเกจ"]],
    ["정기결제 준비 중",["정기결제 준비 중", "定期付款准备中", "Monthly payment coming soon", "定期払いは準備中", "Thanh toán hằng tháng sắp có", "Pembayaran bulanan segera hadir", "ชำระรายเดือนเร็ว ๆ นี้"]],
    ["기본 사양 폰",["기본 사양 폰", "标准配置手机", "Standard-spec phone", "標準スペックの端末", "Máy cấu hình tiêu chuẩn", "Ponsel spesifikasi standar", "เครื่องสเปกมาตรฐาน"]],
    ["고급 사양 폰",["고급 사양 폰", "高配置手机", "High-spec phone", "高スペックの端末", "Máy cấu hình cao", "Ponsel spesifikasi tinggi", "เครื่องสเปกสูง"]],
    ["우선 장애 대응",["우선 장애 대응", "优先处理故障", "Priority support for faults", "障害対応を優先", "Ưu tiên xử lý sự cố", "Prioritas penanganan gangguan", "ดูแลปัญหาก่อนใคร"]],
    ["안드로이드 실기기 #대",["안드로이드 실기기 #대", "# 台安卓真机", "# real Android phone", "Android実機 #台", "# điện thoại Android thật", "# ponsel Android asli", "มือถือ Android จริง # เครื่อง"]],
    ["리모트랙 웹 원격제어",["리모트랙 웹 원격제어", "RemoteRack 网页远程控制", "RemoteRack web remote control", "RemoteRackのWeb遠隔操作", "Điều khiển từ xa qua web RemoteRack", "Kendali jarak jauh web RemoteRack", "ควบคุมระยะไกลผ่านเว็บ RemoteRack"]],
    ["#시간 상시 구동",["#시간 상시 구동", "# 小时持续运行", "Runs # hours a day", "#時間稼働", "Hoạt động # giờ", "Aktif # jam", "ทำงานตลอด # ชั่วโมง"]],
    ["파일 · 앱(APK) 전송",["파일 · 앱(APK) 전송", "文件·应用(APK)传输", "File and app (APK) transfer", "ファイル・アプリ(APK)転送", "Truyền tệp · ứng dụng (APK)", "Transfer file · aplikasi (APK)", "ส่งไฟล์ · แอป (APK)"]],
    ["만료 #일 전 안내",["만료 #일 전 안내", "到期前 # 天提醒", "Reminder # day before it ends", "期限の#日前にお知らせ", "Nhắc trước khi hết hạn # ngày", "Pengingat # hari sebelum berakhir", "แจ้งเตือนก่อนหมดอายุ # วัน"]],
    ["공용 출구 IP (다른 이용자와 IP 겹칠 수 있음)",["공용 출구 IP (다른 이용자와 IP 겹칠 수 있음)", "共享出口 IP（可能与其他用户相同）", "Shared exit IP (may overlap with other users)", "共有IP（他の利用者と重なる場合あり）", "IP dùng chung (có thể trùng người khác)", "IP bersama (bisa sama dengan pengguna lain)", "IP ร่วม (อาจซ้ำกับผู้ใช้อื่น)"]],
    ["전용 한국 IP #:#",["전용 한국 IP #:#", "专用韩国 IP #:#", "Dedicated Korean IP, #:#", "専用の韓国IP #:#", "IP Hàn Quốc riêng #:#", "IP Korea khusus #:#", "IP เกาหลีเฉพาะ #:#"]],
    ["가입하면 #시간 무료체험 · 체험 후 자동 결제 없음",["가입하면 #시간 무료체험 · 체험 후 자동 결제 없음", "注册即可免费体验 # 小时 · 体验后不会自动扣款", "#-hour free trial when you sign up · no automatic charge after it", "登録で#時間無料体験 · 体験後の自動決済なし", "Dùng thử miễn phí # giờ khi đăng ký · không tự động trừ tiền sau đó", "Coba gratis # jam saat mendaftar · tanpa tagihan otomatis sesudahnya", "สมัครแล้วทดลองฟรี # ชั่วโมง · ไม่มีการหักเงินอัตโนมัติหลังทดลอง"]],
    ["일시불은 자동 결제 없음 · 매월 자동 연장은 선택 · 만료 #일 전 안내",["일시불은 자동 결제 없음 · 매월 자동 연장은 선택 · 만료 #일 전 안내", "一次性付款不会自动扣款 · 每月自动续期可选 · 到期前 # 天提醒", "One-time payments never renew · monthly renewal is optional · reminder # day before it ends", "一括払いは自動決済なし · 毎月自動更新は任意 · 期限の#日前にお知らせ", "Trả một lần không tự gia hạn · gia hạn hằng tháng là tùy chọn · nhắc trước # ngày", "Sekali bayar tidak diperpanjang otomatis · perpanjangan bulanan opsional · pengingat # hari sebelumnya", "จ่ายครั้งเดียวไม่ต่ออายุอัตโนมัติ · ต่ออายุรายเดือนเลือกได้ · แจ้งเตือนก่อน # วัน"]],
    ["리모트랙 요금은 #대 · #개월 일시불(#일) · 부가세 포함 기준입니다. 다른 서비스의 요금·기기 환경·응답 속도는 업체마다 다릅니다. 실제 이용 환경은 무료체험으로 확인해 주세요.",["리모트랙 요금은 #대 · #개월 일시불(#일) · 부가세 포함 기준입니다. 다른 서비스의 요금·기기 환경·응답 속도는 업체마다 다릅니다. 실제 이용 환경은 무료체험으로 확인해 주세요.", "RemoteRack 价格以 # 台 · # 个月一次性付款（# 天）· 含增值税为准。其他服务的价格、设备环境和响应速度因商家而异。请通过免费体验确认实际环境。", "RemoteRack prices are for # phone, # month paid once (# days), VAT included. Prices, devices and response times differ by provider. Use the free trial to check for yourself.", "RemoteRackの料金は#台・#か月一括払い（#日）・付加価値税込みです。他社の料金、端末環境、応答速度は事業者により異なります。実際の環境は無料体験でご確認ください。", "Giá RemoteRack tính cho # máy, # tháng trả một lần (# ngày), đã gồm VAT. Giá, thiết bị và tốc độ của dịch vụ khác tùy nhà cung cấp. Hãy dùng thử miễn phí để kiểm tra.", "Harga RemoteRack untuk # ponsel, # bulan sekali bayar (# hari), termasuk PPN. Harga, perangkat, dan kecepatan layanan lain berbeda-beda. Silakan coba gratis untuk memastikan.", "ราคา RemoteRack คิดต่อ # เครื่อง # เดือน จ่ายครั้งเดียว (# วัน) รวม VAT ราคา อุปกรณ์ และความเร็วของบริการอื่นต่างกันไป โปรดทดลองฟรีเพื่อตรวจสอบ"]],
    ["모든 가격은 기기 #대 기준이며 부가세를 포함한 최종 결제금액입니다. 결제수단에 따라 더 받지 않습니다.",["모든 가격은 기기 #대 기준이며 부가세를 포함한 최종 결제금액입니다. 결제수단에 따라 더 받지 않습니다.", "所有价格均按 # 台设备计算，为含增值税的最终付款金额。不会因付款方式另行加价。", "All prices are for # phone and are the final amount, VAT included. No payment method costs extra.", "価格はすべて端末#台あたりで、付加価値税を含む最終お支払い額です。支払い手段による追加料金はありません。", "Mọi giá tính cho # máy và là số tiền cuối cùng, đã gồm VAT. Không phụ thu theo hình thức thanh toán.", "Semua harga untuk # ponsel dan merupakan jumlah akhir termasuk PPN. Tidak ada biaya tambahan menurut cara bayar.", "ราคาทั้งหมดคิดต่อ # เครื่อง เป็นยอดชำระสุดท้ายรวม VAT ไม่มีค่าใช้จ่ายเพิ่มตามวิธีชำระเงิน"]],
    ["#대 기준 총 결제액과 월 환산 금액입니다. 할인은 서로 더해지지 않으며, 고른 결제 방식의 가격 하나만 적용됩니다.",["#대 기준 총 결제액과 월 환산 금액입니다. 할인은 서로 더해지지 않으며, 고른 결제 방식의 가격 하나만 적용됩니다.", "按 # 台计算的付款总额及每月折算金额。优惠不可叠加，仅适用所选付款方式的价格。", "Total payment and its monthly equivalent for # phone. Discounts do not add up; only the price of the way you choose applies.", "#台あたりのお支払い総額と月換算額です。割引は併用されず、選んだ支払い方法の価格だけが適用されます。", "Tổng thanh toán và số tiền quy đổi mỗi tháng cho # máy. Các ưu đãi không cộng dồn; chỉ áp dụng giá của hình thức bạn chọn.", "Total pembayaran dan setara per bulan untuk # ponsel. Diskon tidak digabung; hanya harga cara bayar pilihan Anda yang berlaku.", "ยอดชำระรวมและยอดเฉลี่ยต่อเดือนสำหรับ # เครื่อง ส่วนลดใช้ร่วมกันไม่ได้ ใช้ราคาตามวิธีชำระที่เลือกเท่านั้น"]],
    ["일시불 (#·#·#·#개월)",["일시불 (#·#·#·#개월)", "一次性付款（#·#·#·# 个月）", "One payment (#, #, # or # months)", "一括払い（#·#·#·#か月）", "Trả một lần (#, #, # hoặc # tháng)", "Sekali bayar (#, #, #, atau # bulan)", "จ่ายครั้งเดียว (#, #, # หรือ # เดือน)"]],
    ["한 번만 결제하고, 기간이 끝나도 자동으로 다시 결제되지 않습니다. #개월은 #일입니다.",["한 번만 결제하고, 기간이 끝나도 자동으로 다시 결제되지 않습니다. #개월은 #일입니다.", "仅付款一次，到期后不会自动再次扣款。# 个月为 # 天。", "You pay once and are not charged again when the period ends. # month is # days.", "お支払いは1回のみで、期間が終わっても自動で再決済されません。#か月は#日です。", "Bạn chỉ trả một lần và không bị trừ tiền lại khi hết hạn. # tháng là # ngày.", "Anda membayar sekali dan tidak ditagih lagi saat masa berakhir. # bulan adalah # hari.", "จ่ายครั้งเดียว ไม่มีการเรียกเก็บซ้ำเมื่อครบกำหนด # เดือนเท่ากับ # วัน"]],
    ["매월 자동 연장 (선택)",["매월 자동 연장 (선택)", "每月自动续期（可选）", "Monthly renewal (optional)", "毎月自動更新（任意）", "Gia hạn hằng tháng (tùy chọn)", "Perpanjangan bulanan (opsional)", "ต่ออายุรายเดือน (ไม่บังคับ)"]],
    ["동의한 분만 매월 같은 날 결제되고 쓰던 기기가 한 달씩 이어집니다. 콘솔에서 언제든 해지할 수 있고, 이미 결제한 기간은 끝까지 씁니다.",["동의한 분만 매월 같은 날 결제되고 쓰던 기기가 한 달씩 이어집니다. 콘솔에서 언제든 해지할 수 있고, 이미 결제한 기간은 끝까지 씁니다.", "仅对同意的用户在每月同一天扣款，原设备逐月续期。可随时在控制台取消，已付款的期限可使用至到期。", "Only if you agree: you are charged on the same day every month and keep your phone for another month. Cancel any time in the console and keep the time you have paid for.", "同意した方だけ毎月同じ日に決済され、使用中の端末が1か月ずつ延長されます。コンソールでいつでも解約でき、支払い済みの期間は最後まで使えます。", "Chỉ khi bạn đồng ý: trừ tiền vào cùng một ngày mỗi tháng và giữ máy đang dùng thêm một tháng. Hủy bất cứ lúc nào trong bảng điều khiển, vẫn dùng hết thời gian đã trả.", "Hanya jika Anda setuju: ditagih pada tanggal yang sama tiap bulan dan ponsel Anda berlanjut sebulan lagi. Batalkan kapan saja di konsol; waktu yang sudah dibayar tetap berlaku.", "เฉพาะผู้ที่ยินยอมเท่านั้น จะหักเงินวันเดียวกันทุกเดือนและใช้เครื่องเดิมต่ออีกหนึ่งเดือน ยกเลิกได้ทุกเมื่อในคอนโซล ช่วงเวลาที่ชำระแล้วยังใช้ได้จนครบ"]],
    ["정기결제는 준비 중입니다. 지금은 일시불로 이용해 주세요.",["정기결제는 준비 중입니다. 지금은 일시불로 이용해 주세요.", "定期付款正在准备中。目前请使用一次性付款。", "Monthly payment is not available yet. Please use a one-time payment for now.", "定期払いは準備中です。現在は一括払いをご利用ください。", "Thanh toán hằng tháng chưa sẵn sàng. Hiện vui lòng trả một lần.", "Pembayaran bulanan belum tersedia. Untuk saat ini gunakan sekali bayar.", "การชำระรายเดือนยังไม่พร้อม ขณะนี้โปรดใช้แบบจ่ายครั้งเดียว"]],
    ["#대까지 바로 주문할 수 있고, 더 필요하시면 카톡 채널로 견적을 드립니다.",["#대까지 바로 주문할 수 있고, 더 필요하시면 카톡 채널로 견적을 드립니다.", "最多可直接订购 # 台，如需更多请通过 KakaoTalk 询价。", "Order up to # phones directly; for more, ask us for a quote on KakaoTalk.", "#台まで直接注文できます。それ以上はKakaoTalkでお見積もりします。", "Đặt trực tiếp tối đa # máy; cần nhiều hơn, hãy hỏi báo giá qua KakaoTalk.", "Pesan langsung hingga # ponsel; untuk lebih banyak, minta penawaran lewat KakaoTalk.", "สั่งได้โดยตรงสูงสุด # เครื่อง หากต้องการมากกว่านี้ ขอใบเสนอราคาทาง KakaoTalk"]],
    ["마음에 들면 콘솔의 ‘주문하기’에서 요금제, 기기 수, 결제 방식을 고르고 카드·간편결제로 결제합니다.",["마음에 들면 콘솔의 ‘주문하기’에서 요금제, 기기 수, 결제 방식을 고르고 카드·간편결제로 결제합니다.", "满意的话，在控制台的“下单”中选择套餐、设备数量和付款方式，并用银行卡或快捷支付付款。", "If you like it, choose a plan, number of phones and way to pay under Order in the console, then pay by card or easy pay.", "気に入ったら、コンソールの「注文する」でプラン、台数、支払い方法を選び、カード・簡単決済でお支払いください。", "Nếu hài lòng, chọn gói, số máy và hình thức thanh toán ở mục đặt thuê trong bảng điều khiển rồi trả bằng thẻ hoặc thanh toán nhanh.", "Jika cocok, pilih paket, jumlah ponsel, dan cara bayar di menu pesan pada konsol, lalu bayar dengan kartu atau bayar cepat.", "หากพอใจ เลือกแพ็กเกจ จำนวนเครื่อง และวิธีชำระเงินในเมนูสั่งซื้อของคอนโซล แล้วชำระด้วยบัตรหรือวิธีชำระง่าย"]],
    ["상담 없이 한 대부터 시작합니다. 가입하고 요금제를 골라 결제하면 됩니다. #대까지 한 번에 주문할 수 있습니다.",["상담 없이 한 대부터 시작합니다. 가입하고 요금제를 골라 결제하면 됩니다. #대까지 한 번에 주문할 수 있습니다.", "无需咨询，一台起租。注册、选择套餐并付款即可。一次最多可订购 # 台。", "Start with one phone, no consultation needed. Sign up, choose a plan and pay. You can order up to # phones at once.", "相談なしで1台から始められます。登録してプランを選び、お支払いください。一度に#台まで注文できます。", "Bắt đầu từ một máy, không cần tư vấn. Đăng ký, chọn gói và thanh toán. Đặt tối đa # máy một lần.", "Mulai dari satu ponsel tanpa konsultasi. Daftar, pilih paket, dan bayar. Bisa memesan hingga # ponsel sekaligus.", "เริ่มได้ตั้งแต่หนึ่งเครื่องโดยไม่ต้องปรึกษา สมัคร เลือกแพ็กเกจ แล้วชำระเงิน สั่งได้สูงสุดครั้งละ # เครื่อง"]],
    ["가입하고 로그인한 뒤 콘솔의 ‘주문하기’에서 요금제, 기기 수, 결제 방식을 고르고 카드·간편결제로 결제합니다. 결제가 확인되면 기기를 준비하고, 준비가 끝난 때부터 이용 시간이 갑니다. 사업자 고객의 세금계산서 발행 등은 별도로 안내드립니다.",["가입하고 로그인한 뒤 콘솔의 ‘주문하기’에서 요금제, 기기 수, 결제 방식을 고르고 카드·간편결제로 결제합니다. 결제가 확인되면 기기를 준비하고, 준비가 끝난 때부터 이용 시간이 갑니다. 사업자 고객의 세금계산서 발행 등은 별도로 안내드립니다.", "注册并登录后，在控制台的“下单”中选择套餐、设备数量和付款方式，并用银行卡或快捷支付付款。确认付款后准备设备，准备完成后开始计时。企业客户的税务发票等另行说明。", "Sign up, log in, choose a plan, number of phones and way to pay under Order in the console, and pay by card or easy pay. We prepare your phone once payment is confirmed, and your time starts when it is ready. Tax invoices for business customers are handled separately.", "登録してログイン後、コンソールの「注文する」でプラン、台数、支払い方法を選び、カード・簡単決済でお支払いください。確認後に端末を準備し、準備が終わった時から利用時間が始まります。事業者向けの税金計算書は別途ご案内します。", "Đăng ký, đăng nhập, chọn gói, số máy và hình thức thanh toán rồi trả bằng thẻ hoặc thanh toán nhanh. Máy được chuẩn bị khi xác nhận thanh toán và thời gian tính từ khi máy sẵn sàng. Hóa đơn thuế cho doanh nghiệp được hướng dẫn riêng.", "Daftar, masuk, pilih paket, jumlah ponsel, dan cara bayar, lalu bayar dengan kartu atau bayar cepat. Ponsel disiapkan setelah pembayaran dikonfirmasi dan waktu dihitung sejak siap. Faktur pajak untuk bisnis ditangani terpisah.", "สมัครและเข้าสู่ระบบ เลือกแพ็กเกจ จำนวนเครื่อง และวิธีชำระเงิน แล้วชำระด้วยบัตรหรือวิธีชำระง่าย เมื่อยืนยันการชำระแล้วจะเตรียมเครื่อง และเริ่มนับเวลาเมื่อเครื่องพร้อม ใบกำกับภาษีสำหรับธุรกิจแจ้งแยกต่างหาก"]],
    ["가입하고 로그인하면 ‘#시간 무료체험하기’ 버튼이 보입니다. 누르면 빈 기기로 바로 시작하고, 그때부터 #시간이 갑니다. 처음 한 번만 쓸 수 있으며, 빈 기기가 없으면 잠시 뒤 다시 시도해 주세요. 끝나면 기기에 저장한 내용은 지워집니다. 체험은 정기결제와 관계가 없고, 끝난 뒤 자동으로 결제되지 않습니다.",["가입하고 로그인하면 ‘#시간 무료체험하기’ 버튼이 보입니다. 누르면 빈 기기로 바로 시작하고, 그때부터 #시간이 갑니다. 처음 한 번만 쓸 수 있으며, 빈 기기가 없으면 잠시 뒤 다시 시도해 주세요. 끝나면 기기에 저장한 내용은 지워집니다. 체험은 정기결제와 관계가 없고, 끝난 뒤 자동으로 결제되지 않습니다.", "注册并登录后会看到“# 小时免费体验”按钮。点击后立即使用空闲设备，并开始计时 # 小时。仅限首次使用；如无空闲设备，请稍后再试。结束后设备中保存的内容会被清除。体验与定期付款无关，结束后不会自动扣款。", "Sign up and log in to see the #-hour free trial button. Press it to start on a free phone; the # hour begins then. It can be used once. If no phone is free, please try again later. Anything saved on the phone is erased afterwards. The trial has nothing to do with monthly payment and you are not charged when it ends.", "登録してログインすると「#時間無料体験」ボタンが表示されます。押すと空いている端末ですぐ始まり、その時から#時間です。利用は初回のみで、空きがない場合は後でもう一度お試しください。終了後、端末に保存した内容は消去されます。体験は定期払いとは関係なく、終了後に自動決済されることはありません。", "Đăng ký và đăng nhập để thấy nút dùng thử miễn phí # giờ. Nhấn để bắt đầu ngay với máy trống; # giờ tính từ lúc đó. Chỉ dùng được một lần; nếu không có máy trống, hãy thử lại sau. Dữ liệu trên máy sẽ bị xóa khi kết thúc. Dùng thử không liên quan đến thanh toán hằng tháng và không bị trừ tiền sau đó.", "Daftar dan masuk untuk melihat tombol coba gratis # jam. Tekan untuk mulai di ponsel kosong; # jam dihitung sejak itu. Hanya sekali; jika tidak ada ponsel kosong, coba lagi nanti. Isi ponsel dihapus setelah selesai. Uji coba tidak terkait pembayaran bulanan dan tidak ada tagihan sesudahnya.", "สมัครและเข้าสู่ระบบแล้วจะเห็นปุ่มทดลองฟรี # ชั่วโมง กดเพื่อเริ่มใช้เครื่องว่างทันที และนับ # ชั่วโมงจากตอนนั้น ใช้ได้ครั้งเดียว หากไม่มีเครื่องว่างโปรดลองใหม่ภายหลัง ข้อมูลในเครื่องจะถูกลบเมื่อจบ การทดลองไม่เกี่ยวกับการชำระรายเดือน และไม่มีการหักเงินหลังจบ"]],
    ["#대까지는 콘솔의 주문 화면에서 기기 수를 골라 한 번에 결제할 수 있습니다. 그보다 많으면 카톡 채널로 대수와 사용 목적을 알려주세요.",["#대까지는 콘솔의 주문 화면에서 기기 수를 골라 한 번에 결제할 수 있습니다. 그보다 많으면 카톡 채널로 대수와 사용 목적을 알려주세요.", "# 台以内可在控制台下单页面选择设备数量并一次付款。如需更多，请通过 KakaoTalk 告知台数和用途。", "For up to # phones, choose the number on the order screen in the console and pay at once. For more, tell us the number and purpose on KakaoTalk.", "#台まではコンソールの注文画面で台数を選び、まとめてお支払いいただけます。それ以上はKakaoTalkで台数と用途をお知らせください。", "Tối đa # máy: chọn số lượng ở màn hình đặt thuê và trả một lần. Nhiều hơn, hãy cho biết số máy và mục đích qua KakaoTalk.", "Hingga # ponsel: pilih jumlah di layar pesanan dan bayar sekaligus. Lebih dari itu, beri tahu jumlah dan tujuannya lewat KakaoTalk.", "ไม่เกิน # เครื่อง เลือกจำนวนในหน้าสั่งซื้อและชำระครั้งเดียว หากมากกว่านั้นแจ้งจำนวนและวัตถุประสงค์ทาง KakaoTalk"]],
    ["네. 만료 전에 콘솔의 ‘주문하기’에서 쓰던 기기의 연장을 골라 결제해 주세요. 연장이 확인되면 기존 기기의 이용기간이 이어집니다. 연장하지 않으면 만료 후 기기가 반납·초기화되므로 필요한 자료는 미리 백업해 주세요. 일시불은 자동으로 다시 결제되지 않습니다.",["네. 만료 전에 콘솔의 ‘주문하기’에서 쓰던 기기의 연장을 골라 결제해 주세요. 연장이 확인되면 기존 기기의 이용기간이 이어집니다. 연장하지 않으면 만료 후 기기가 반납·초기화되므로 필요한 자료는 미리 백업해 주세요. 일시불은 자동으로 다시 결제되지 않습니다.", "可以。到期前在控制台的“下单”中选择原设备续期并付款，确认后使用期限将延续。若不续期，到期后设备会被收回并重置，请提前备份所需资料。一次性付款不会自动再次扣款。", "Yes. Before it ends, choose the extension for your phone under Order in the console and pay. Your period on the same phone continues. Without an extension the phone is returned and erased, so back up what you need. One-time payments are not charged again automatically.", "はい。期限前にコンソールの「注文する」で使用中の端末の延長を選び、お支払いください。確認後、同じ端末の利用期間が続きます。延長しない場合は端末が返却・初期化されるため、必要なデータは事前に保存してください。一括払いが自動で再決済されることはありません。", "Có. Trước khi hết hạn, chọn gia hạn máy đang dùng và thanh toán. Thời hạn trên cùng máy sẽ tiếp tục. Nếu không gia hạn, máy sẽ bị thu hồi và xóa, hãy sao lưu trước. Trả một lần không tự động trừ tiền lại.", "Ya. Sebelum berakhir, pilih perpanjangan ponsel Anda lalu bayar. Masa sewa di ponsel yang sama berlanjut. Tanpa perpanjangan ponsel dikembalikan dan dihapus, jadi cadangkan data Anda. Sekali bayar tidak ditagih ulang otomatis.", "ได้ ก่อนหมดอายุให้เลือกต่ออายุเครื่องเดิมแล้วชำระเงิน ระยะเวลาบนเครื่องเดิมจะต่อเนื่อง หากไม่ต่อ เครื่องจะถูกคืนและล้างข้อมูล โปรดสำรองข้อมูลไว้ก่อน แบบจ่ายครั้งเดียวไม่มีการเรียกเก็บซ้ำอัตโนมัติ"]],
    ["매월 정기결제는 어떻게 되나요?",["매월 정기결제는 어떻게 되나요?", "每月定期付款如何进行？", "How does monthly payment work?", "毎月の定期払いはどうなりますか？", "Thanh toán hằng tháng hoạt động thế nào?", "Bagaimana pembayaran bulanan bekerja?", "การชำระรายเดือนทำงานอย่างไร"]],
    ["원하는 분만 고르는 선택형 자동 연장입니다. 주문할 때 매월 결제 금액, 다음 결제일, 해지 방법을 확인하고 직접 동의해야 시작합니다. 카드는 PayApp 결제창에서 등록하며 리모트랙은 카드 번호를 받거나 저장하지 않습니다.",["원하는 분만 고르는 선택형 자동 연장입니다. 주문할 때 매월 결제 금액, 다음 결제일, 해지 방법을 확인하고 직접 동의해야 시작합니다. 카드는 PayApp 결제창에서 등록하며 리모트랙은 카드 번호를 받거나 저장하지 않습니다.", "这是可选的自动续期。下单时需确认每月付款金额、下次付款日和取消方法，并亲自同意后才会开始。银行卡在 PayApp 付款页面登记，RemoteRack 不会接收或保存卡号。", "It is an optional automatic renewal. It starts only after you check the monthly amount, next payment date and how to cancel, and agree yourself. You register your card on the PayApp page; RemoteRack never receives or stores the card number.", "希望する方だけが選ぶ自動更新です。注文時に毎月の金額、次回決済日、解約方法を確認し、ご自身で同意した場合のみ始まります。カードはPayAppの決済画面で登録し、RemoteRackがカード番号を受け取ったり保存したりすることはありません。", "Đây là gia hạn tự động tùy chọn. Chỉ bắt đầu sau khi bạn xem số tiền mỗi tháng, ngày thanh toán tiếp theo, cách hủy và tự đồng ý. Thẻ được đăng ký trên trang PayApp; RemoteRack không nhận hay lưu số thẻ.", "Ini perpanjangan otomatis opsional. Hanya dimulai setelah Anda memeriksa jumlah bulanan, tanggal pembayaran berikutnya, cara membatalkan, dan menyetujuinya sendiri. Kartu didaftarkan di halaman PayApp; RemoteRack tidak menerima atau menyimpan nomor kartu.", "เป็นการต่ออายุอัตโนมัติแบบเลือกได้ เริ่มเมื่อคุณตรวจยอดต่อเดือน วันชำระครั้งถัดไป วิธียกเลิก และยินยอมด้วยตนเองเท่านั้น ลงทะเบียนบัตรในหน้า PayApp โดย RemoteRack ไม่รับหรือเก็บหมายเลขบัตร"]],
    ["매월 결제가 확인되면 쓰던 기기의 기간이 한 달 늘어납니다. 결제가 실패하면 문자로 알려 드리고, 이미 결제한 기간이 끝나면 접속이 끝납니다.",["매월 결제가 확인되면 쓰던 기기의 기간이 한 달 늘어납니다. 결제가 실패하면 문자로 알려 드리고, 이미 결제한 기간이 끝나면 접속이 끝납니다.", "每月付款确认后，原设备期限延长一个月。付款失败时会以短信通知，已付款的期限结束后访问即终止。", "Each confirmed payment adds a month on the same phone. If a payment fails we text you, and access ends when the time you paid for runs out.", "毎月の決済が確認されると、同じ端末の期間が1か月延びます。決済に失敗した場合はSMSでお知らせし、支払い済みの期間が終わると接続も終了します。", "Mỗi lần thanh toán được xác nhận sẽ thêm một tháng cho cùng máy. Nếu thất bại, chúng tôi nhắn tin và quyền truy cập kết thúc khi hết thời gian đã trả.", "Setiap pembayaran yang dikonfirmasi menambah sebulan di ponsel yang sama. Jika gagal, kami mengirim SMS dan akses berakhir saat masa yang dibayar habis.", "ทุกครั้งที่ยืนยันการชำระ จะเพิ่มอีกหนึ่งเดือนบนเครื่องเดิม หากชำระไม่สำเร็จจะแจ้งทาง SMS และสิทธิ์เข้าใช้จะสิ้นสุดเมื่อครบเวลาที่ชำระไว้"]],
    ["정기결제는 어떻게 해지하나요?",["정기결제는 어떻게 해지하나요?", "如何取消定期付款？", "How do I cancel monthly payment?", "定期払いはどうやって解約しますか？", "Làm sao để hủy thanh toán hằng tháng?", "Bagaimana cara membatalkan pembayaran bulanan?", "ยกเลิกการชำระรายเดือนอย่างไร"]],
    ["콘솔에 로그인해 고객 센터의 ‘정기결제 해지’를 누르면 다음 결제부터 청구하지 않습니다. 이미 결제한 기간은 끝까지 쓸 수 있습니다.",["콘솔에 로그인해 고객 센터의 ‘정기결제 해지’를 누르면 다음 결제부터 청구하지 않습니다. 이미 결제한 기간은 끝까지 쓸 수 있습니다.", "登录控制台，在客服中心点击“取消定期付款”后，将不再收取后续费用。已付款的期限可使用至到期。", "Log in to the console and press “Cancel monthly payment” in the customer center. You are not charged again and keep the time you have paid for.", "コンソールにログインし、カスタマーセンターの「定期払いを解約」を押すと、次回から請求されません。支払い済みの期間は最後まで使えます。", "Đăng nhập bảng điều khiển và nhấn “Hủy thanh toán hằng tháng” trong trung tâm khách hàng. Bạn không bị tính phí nữa và vẫn dùng hết thời gian đã trả.", "Masuk ke konsol dan tekan “Batalkan pembayaran bulanan” di pusat pelanggan. Anda tidak ditagih lagi dan waktu yang sudah dibayar tetap berlaku.", "เข้าสู่ระบบคอนโซลแล้วกด “ยกเลิกการชำระรายเดือน” ในศูนย์ลูกค้า จะไม่มีการเรียกเก็บครั้งถัดไป และใช้ได้จนครบช่วงเวลาที่ชำระแล้ว"]],
    ["요금이 바뀌면 이미 결제한 주문은 어떻게 되나요?",["요금이 바뀌면 이미 결제한 주문은 어떻게 되나요?", "价格变动后，已付款的订单会怎样？", "What happens to orders I already paid for if prices change?", "料金が変わったら、支払い済みの注文はどうなりますか？", "Nếu giá thay đổi, đơn đã trả thì sao?", "Jika harga berubah, bagaimana pesanan yang sudah dibayar?", "หากราคาเปลี่ยน คำสั่งซื้อที่ชำระแล้วจะเป็นอย่างไร"]],
    ["이미 결제한 주문과 이용 기간은 그대로입니다. 새 요금은 새로 주문하거나 연장할 때부터 적용됩니다.",["이미 결제한 주문과 이용 기간은 그대로입니다. 새 요금은 새로 주문하거나 연장할 때부터 적용됩니다.", "已付款的订单和使用期限保持不变。新价格自新下单或续期时起适用。", "Orders and time you have already paid for stay as they are. New prices apply from your next order or extension.", "支払い済みの注文と利用期間はそのままです。新料金は新しい注文または延長から適用されます。", "Đơn và thời hạn đã trả giữ nguyên. Giá mới áp dụng từ lần đặt mới hoặc gia hạn tiếp theo.", "Pesanan dan masa yang sudah dibayar tidak berubah. Harga baru berlaku mulai pesanan atau perpanjangan berikutnya.", "คำสั่งซื้อและระยะเวลาที่ชำระแล้วคงเดิม ราคาใหม่ใช้กับการสั่งซื้อหรือต่ออายุครั้งถัดไป"]]
  ]);
  const NUMBER=/\d[\d,]*/g;
  function priceWords(text,lang){
    const numbers=text.match(NUMBER)||[], row=priceText.get(text)||priceText.get(text.replace(NUMBER,'#'));
    return row ? row[codes.indexOf(lang)].replace(/#/g,()=>numbers.shift()) : null;
  }
  const longKeys=[...extra.keys(),...catalog.keys()].filter(k=>k.length>20).sort((a,b)=>b.length-a.length);
  function translate(text,lang){
    const original=clean(text);
    const words=priceWords(original,lang);
    if(words!==null)return words;
    const col=lang==='en'?0:1;
    if(isFull(lang) && extra.has(original))return extra.get(original)[col];
    const exact=catalog.get(original)?.[codes.indexOf(lang)];
    if(exact!=null)return exact;
    if(isFull(lang)){
      for(const [re,fn] of numberRules){const m=re.exec(original);if(m)return fn(m.slice(1))[col];}
      for(const key of longKeys){
        if(original.length<=key.length || !original.startsWith(key+' ')) continue;
        const rest=original.slice(key.length);
        const separator=rest.startsWith(' · ')?' · ':' ';
        const head=translate(key,lang), tail=translate(rest.slice(separator.length),lang);
        if(head!==null && tail!==null) return head+separator+tail;
      }
      if(original.includes(' · ')){
        const parts=original.split(' · ');
        const values=parts.map(part=>translate(part,lang));
        if(values.some(v=>v!==null)) return parts.map((part,i)=>values[i]??part).join(' · ');
      }
    }
    return null;
  }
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

    const base=new WeakMap(), attrsBase=new WeakMap();
    const selector='nav .nav-links, nav .nav-cta, header.hero, section:not(#policy), .mobile-cta, .mobile-bar';
    const extendedSelector='nav .logo, #configError, #devBanner';
    const excluded='footer, #policy, #termsModal, .js-terms, label[for="ag1"], label[for="ag2"], .privacy-note, .privacy-hint, input, textarea, #rr-lang-picker, [data-rr-i18n-ignore]';
    const fullExcluded='.privacy-box, #depBank, #depAccount, #depHolder, #successNo';
    const blocks=Array.from(document.querySelectorAll(selector)).filter(el=>!el.closest(excluded));
    const extendedBlocks=Array.from(document.querySelectorAll(extendedSelector)).filter(el=>!el.closest(excluded) && !blocks.includes(el));
    const legalRoots=Array.from(document.querySelectorAll('#policy, #termsModal, #orderForm .agree, #orderForm .privacy-box'))
      .filter(el=>el.matches?.('#policy, #termsModal, #orderForm .agree, #orderForm .privacy-box'));
    for (const el of legalRoots) el.setAttribute('lang','ko');
    const policyLabel=document.querySelector('#policy .eyebrow');
    const originalPolicyLabel=policyLabel?.textContent;
    const originalTitle=document.title;
    const updateText = (n, fullOnly) => {
      if (!n.parentElement || n.parentElement.closest(excluded)) return;
      const current=n.nodeValue;
      const record=base.get(n);
      if (record?.rendered===current && locale===record.locale) return;
      const original=record?.rendered===current ? record.source : current;
      const planConsoleLabel = clean(original)==='모클루(moclou) 웹 콘솔' && n.parentElement.closest('#plansGrid');
      const neutralLabel = planConsoleLabel ? ({ko:'웹 콘솔 이용',en:'Web console access','zh-CN':'网页控制台访问'})[locale] : null;
      const translated = neutralLabel ?? (
        (fullOnly && !isFull(locale)) || (isFull(locale) && n.parentElement.closest(fullExcluded)) ? null : translate(original,locale)
      );
      const value=translated===null ? original : original.replace(/\S[\s\S]*\S|\S/,()=>translated);
      base.set(n,{source:original,rendered:value,locale});
      if (value!==current) n.nodeValue=value;
    };
    const attributeSelector='[aria-label], [title], input[placeholder], textarea[placeholder], img[alt]';
    function updateAttributes(el) {
      if (el.closest('footer, #policy, #termsModal, .privacy-box, .agree, #rr-lang-picker, [data-rr-i18n-ignore]')) return;
      const prior=attrsBase.get(el)||{};
      for(const name of ['aria-label','title','placeholder','alt']){
        const current=el.getAttribute(name);
        if(current===null) continue;
        const previous=prior[name];
        if(previous?.rendered===current && previous.locale===locale)continue;
        const original=previous?.rendered===current ? previous.source : current;
        const value=isFull(locale)?(translate(original,locale)??original):original;
        prior[name]={source:original,rendered:value,locale};
        if(value!==current)el.setAttribute(name,value);
      }
      attrsBase.set(el,prior);
    }
    let queued=false;
    const refresh=()=>{
      queued=false;
      for (const el of [...blocks,...extendedBlocks]) {
        const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
        for (let node=walker.nextNode();node;node=walker.nextNode()) updateText(node,extendedBlocks.includes(el));
        if(el.matches?.(attributeSelector)) updateAttributes(el);
        for(const node of el.querySelectorAll?.(attributeSelector)||[]) updateAttributes(node);
      }
      if(originalTitle) document.title=isFull(locale)?(translate(originalTitle,locale)??originalTitle):originalTitle;
      if(policyLabel){
        const label=locale==='en'?'POLICY · KOREAN ORIGINAL':locale==='zh-CN'?'政策 · 韩文原文':originalPolicyLabel;
        if(policyLabel.textContent!==label)policyLabel.textContent=label;
        if(isFull(locale))policyLabel.setAttribute('lang',locale);else policyLabel.removeAttribute('lang');
      }
    };
    if (typeof MutationObserver==='function') {
      const observer=new MutationObserver(()=>{ if(!queued){queued=true; requestAnimationFrame(refresh);} });
      [...blocks,...extendedBlocks].forEach(el=>observer.observe(el,{
        subtree:true,childList:true,characterData:true,attributes:true,
        attributeFilter:['aria-label','title','placeholder','alt']
      }));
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
