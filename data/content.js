/**
 * Dữ liệu nội dung cho Four Box 4U — Món quà nhỏ dành tặng Hằng.
 * Tách riêng khỏi logic ứng dụng để dễ chỉnh sửa và mở rộng ở Phase 2.
 */

window.GIFT_CONTENT = {
  recipient: "Hằng",
  occasion: "Kỷ yếu lớp 12",
  welcome: {
    title: "Chào Hằng!",
    question: "Cậu có muốn mở món quà nhỏ này không?",
    subtitle: "Một bất ngờ nho nhỏ được chuẩn bị riêng cho Hằng sau buổi chụp kỷ yếu.",
    yesLabel: "MỞ QUÀ NHA",
    noLabel: "ĐỂ SAU NHÉ",
    noThanksMessage: "Cậu chắc chưa đó? Bên trong có điều dễ thương đang chờ Hằng nè!",
    noThanksHint: "Xem thử một chút thôi — có cả bé mèo đang cổ vũ cho cậu nữa đó.",
    retryLabel: "THÔI ĐƯỢC RỒI, MỞ NÈ!"
  },
  dashboard: {
    heading: "Four Box 4U",
    subtitle: "Một món quà nhỏ đang chờ Hằng khám phá.",
    sideNoteTitle: "Bông hoa nhỏ tặng cậu",
    sideNoteText: "Chúc Hằng sau buổi chụp kỷ yếu hôm qua vẫn còn thật nhiều niềm vui và giữ mãi những khoảnh khắc xinh đẹp nhé.",
    footerMessage: "Mở một chiếc hộp. Nhận một điều bất ngờ. Dành riêng cho cậu.",
    checkinHint: "Kéo thả ảnh hoặc bấm để tải ảnh lên, tự tạo cho mình 1 góc check-in thật xinh nha Hằng!",
    emptyPhotoLabel: "Kéo thả hoặc bấm chọn ảnh ♡"
  },
  boxes: [
    {
      id: "flowers",
      number: "01",
      title: "HOA XINH",
      description: "Một lời chúc nhỏ gửi đến Hằng.",
      tag: "hoa & lời chúc",
      rotation: "-1.4deg",
      accent: "pink",
      sectionTitle: "Bó Hoa Lời Chúc",
      sectionIntro: "Mỗi bông hoa là một lời chúc dịu dàng gửi đến Hằng sau buổi chụp kỷ yếu thật đáng nhớ.",
      items: [
        {
          title: "Nắng Đẹp Hôm Qua",
          note: "Chắc hẳn buổi chụp kỷ yếu hôm qua đã bắt trọn thật nhiều nụ cười rạng rỡ nhất của cậu rồi."
        },
        {
          title: "Chặng Đường Phía Trước",
          note: "Chúc Hằng luôn giữ được tinh thần thật tốt cho những tháng cuối cấp sắp tới nha."
        },
        {
          title: "Luôn Tỏa Nắng",
          note: "Dù ở đâu, mong cậu vẫn luôn giữ được sự ấm áp và dễ thương như bây giờ."
        }
      ]
    },
    {
      id: "letters",
      number: "02",
      title: "THƯ TAY",
      description: "Vài dòng nhắn nhủ dành riêng cho cậu.",
      tag: "viết tay",
      rotation: "1.2deg",
      accent: "cream",
      sectionTitle: "Gửi Hằng,",
      sectionIntro: "Một bức thư nhỏ gửi đến Hằng sau buổi chụp kỷ yếu lớp 12.",
      letterParagraphs: [
        "Linh xin chào nha =)))",
        "t không biết làm gì nhiều nên món quà này có thể không được chỉn chu cho lắm, mong Hằng đừng chê hehe",
        "Thực sự thì giờ t cũng không biết nên viết gì vào đây cho hay cả, điểm văn t thấp lắm ..."
      ],
      letterBunny: "  (\\_/)\n ( •_•)\n / >💐   Tặng Hằng nè!",
      letterClosing: [
        "Chúc hằng luôn đạt được nhiều niềm vui và thành công trong cuộc sống nha"
      ],
      letterSignoff: "Happy Happy"
    },
    {
      id: "moments",
      number: "03",
      title: "KHOẢNH KHẮC",
      description: "Một chút vui vẻ và bất ngờ.",
      tag: "vui tươi & bất ngờ",
      rotation: "1.6deg",
      accent: "rose",
      sectionTitle: "Những Khoảnh Khắc Nhỏ",
      sectionIntro: "Vài điều nho nhỏ giúp Hằng mỉm cười khi xem lại những bức ảnh kỷ yếu hôm qua.",
      prompts: [
        "Check lại ảnh xem: Chắc chắn có ít nhất một tấm cười tít mắt siêu dễ thương luôn!",
        "Lời nhắc bỏ túi: Sau một ngày chụp ảnh mệt nhoài hôm qua, hôm nay nhớ nghỉ ngơi thật thoải mái nha.",
        "Bùa may mắn: Bé mèo chúc cậu chọn được thật nhiều tấm ảnh ưng ý để lưu làm kỷ niệm nè."
      ]
    },
    {
      id: "memories",
      number: "04",
      title: "KỶ NIỆM",
      description: "Lưu giữ những giây phút này.",
      tag: "khung ảnh polaroid",
      rotation: "-1.1deg",
      accent: "ivory",
      sectionTitle: "Góc Ảnh Kỷ Niệm",
      sectionIntro: "Những khung ảnh Polaroid đang chờ được lấp đầy bằng những tấm hình kỷ yếu hôm qua của Hằng.",
      frames: [
        { caption: "Khoảnh khắc trước giờ chụp", date: "Kỷ yếu lớp 12", tint: "warm" },
        { caption: "Ôm bó hoa thật xinh", date: "Buổi chụp kỷ yếu", tint: "pink" },
        { caption: "Nụ cười dưới nắng chiều", date: "Mãi nhớ nha", tint: "cream" }
      ]
    }
  ],
  polaroidStrip: [
    { id: "p1", caption: "kỷ yếu xinh!", rotation: "-3.5deg", icon: "cap" },
    { id: "p2", caption: "tặng Hằng nè", rotation: "2.4deg", icon: "flower" },
    { id: "p3", caption: "cười lên nào!", rotation: "-1.8deg", icon: "camera" },
    { id: "p4", caption: "meo meo ~", rotation: "3.1deg", icon: "cat" },
    { id: "p5", caption: "ngày thật đẹp", rotation: "-2.6deg", icon: "heart" }
  ]
};
