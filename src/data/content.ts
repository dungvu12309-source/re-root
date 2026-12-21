export interface WorldLocation {
  id: string;
  name: string;
  color: string;
  description: string;
  homeCardImage: string;
  homeAlign: 'left' | 'right';
  worldHeroImage: string;
  worldBgImage: string;
  worldCardImage: string;
  worldIcon: string;
  worldHeaderAlign: 'left' | 'right';
}

export interface RobotAnatomyPart {
  id: string;
  label: string;
  image: string;
  circleLeft: string;
  circleTop: string;
  labelPosition: 'above' | 'below';
  polylinePoints?: string;
  lineCoords?: { x1: number; y1: number; x2: number; y2: number };
}

export interface RobotData {
  slug: 'navie' | 'trash-robot' | 'crab-robot' | 'bee-robot';
  name: string;
  heroTitle: string;
  navLabel: string;
  accentColor: string;
  bannerTitleColor: string;
  bannerSvg: string;
  bannerImage: string;
  bannerAlign: 'left' | 'right';
  heroImage: string;
  features: string[];
  centerImage?: string;
  anatomyParts?: RobotAnatomyPart[];
  videoImage?: string;
  summary?: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  description: string;
  image: string;
  view: 'front' | 'back';
  fontFamily: 'sans' | 'alt';
}

export interface MissionItem {
  id: string;
  title: string;
  image: string;
}

export interface NewsItem {
  id: string;
  title: string;
  image: string;
  variant: 'welcome' | 'card';
  imageClassName?: string;
  summary: string;
  details: string[];
}

export const WORLD_LOCATIONS: WorldLocation[] = [
  {
    id: 'old-bridge',
    name: 'Cây Cầu Cũ',
    color: '#FFFFFF',
    description:
      'Cây cầu từng nối liền đôi bờ thành phố, giờ đây trở thành chứng tích của một thế giới tan rã. Dưới lớp bê tông nứt vỡ, dòng nước vẫn âm thầm trôi qua.',
    homeCardImage: '/assets/home/world-bridge.png',
    homeAlign: 'left',
    worldHeroImage: '/assets/world/bridge-card.png',
    worldBgImage: '/assets/world/bridge-bg.png',
    worldCardImage: '/assets/world/bridge-card.png',
    worldIcon: '/assets/world/bridge-icon.png',
    worldHeaderAlign: 'right',
  },
  {
    id: 'old-market',
    name: 'Chợ Cũ',
    color: '#FF9A68',
    description:
      'Nơi từng nhộn nhịp với những tiếng rao và dòng người qua lại, giờ chỉ còn những gian hàng đổ nát, bụi bặm và dấu tích của một cuộc sống đã biến mất.',
    homeCardImage: '/assets/home/world-market.png',
    homeAlign: 'right',
    worldHeroImage: '/assets/world/market-hero.png',
    worldBgImage: '/assets/world/market-card.png',
    worldCardImage: '/assets/world/market-card.png',
    worldIcon: '/assets/world/market-icon.svg',
    worldHeaderAlign: 'left',
  },
  {
    id: 'old-station',
    name: 'Ga Tàu Cũ',
    color: '#63C7E6',
    description:
      'Những chuyến tàu đã ngừng chạy từ lâu. Nhà ga hoang phế nằm im giữa những đường ray phủ đầy cỏ dại, lưu giữ dấu vết cuối cùng của những hành trình dang dở.',
    homeCardImage: '/assets/home/world-station.png',
    homeAlign: 'left',
    worldHeroImage: '/assets/world/station-card.png',
    worldBgImage: '/assets/world/station-bg.png',
    worldCardImage: '/assets/world/station-card.png',
    worldIcon: '/assets/world/station-icon.svg',
    worldHeaderAlign: 'right',
  },
  {
    id: 'abandoned-city',
    name: 'Đô Thị Bỏ Hoang',
    color: '#F8D788',
    description:
      'Những khu nhà từng là nơi hàng nghìn người sinh sống nay chìm trong tĩnh lặng. Thiên nhiên bắt đầu len lỏi qua từng bức tường, tìm cách giành lại vùng đất đã bị con người lãng quên.',
    homeCardImage: '/assets/home/world-city.png',
    homeAlign: 'right',
    worldHeroImage: '/assets/world/city-hero.png',
    worldBgImage: '/assets/world/city-card.png',
    worldCardImage: '/assets/world/city-card.png',
    worldIcon: '/assets/world/city-icon.png',
    worldHeaderAlign: 'left',
  },
];

export const ROBOTS: RobotData[] = [
  {
    slug: 'navie',
    name: 'Navie',
    heroTitle: 'NAVIE',
    navLabel: 'Navie',
    accentColor: '#7DB3FF',
    bannerTitleColor: '#5488A8',
    bannerSvg: '/assets/home/banner-navie.svg',
    bannerImage: '/assets/home/robot-navie.png',
    bannerAlign: 'left',
    heroImage: '/assets/robot/navie-hero.png',
    features: ['Khám phá địa hình', 'Cung cấp thông tin', 'Bạn đồng hành'],
    centerImage: '/assets/robot/navie-center.png',
    videoImage: '/assets/robot/navie-video.png',
    anatomyParts: [
      {
        id: 'sensor',
        label: 'Cảm biến môi trường',
        image: '/assets/robot/navie-sensor.png',
        circleLeft: '8.1%',
        circleTop: '15.4%',
        labelPosition: 'above',
        polylinePoints: '456,319 961,319 961,392',
      },
      {
        id: 'eye',
        label: 'Mắt Infrared (IR)',
        image: '/assets/robot/navie-eye.png',
        circleLeft: '74.4%',
        circleTop: '14.5%',
        labelPosition: 'above',
        polylinePoints: '1579,459 1579,581 1055,581',
      },
      {
        id: 'arm',
        label: 'Tay cơ khí',
        image: '/assets/robot/navie-arm.png',
        circleLeft: '8.1%',
        circleTop: '54%',
        labelPosition: 'below',
        lineCoords: { x1: 456, y1: 744, x2: 738, y2: 744 },
      },
      {
        id: 'thruster',
        label: 'Động cơ phản lực',
        image: '/assets/robot/navie-thruster.png',
        circleLeft: '74.4%',
        circleTop: '65.3%',
        labelPosition: 'below',
        polylinePoints: '1429,868 962,868 962,706',
      },
    ],
  },
  {
    slug: 'trash-robot',
    name: 'Robot Dọn Rác',
    heroTitle: 'ROBOT DỌN RÁC',
    navLabel: 'Robot Dọn rác',
    accentColor: '#93DC7C',
    bannerTitleColor: '#476819',
    bannerSvg: '/assets/home/banner-trash.svg',
    bannerImage: '/assets/home/robot-trash-4acab1.png',
    bannerAlign: 'right',
    heroImage: '/assets/robot/trash-hero.png',
    features: ['Thu thập rác tái chế', 'Vận chuyển'],
    centerImage: '/assets/robot/trash-center-2e21b6.png',
    videoImage: '/assets/robot/trash-video.png',
    anatomyParts: [
      {
        id: 'lid',
        label: 'Nắp khoang chứa',
        image: '/assets/robot/trash-lid.png',
        circleLeft: '74.4%',
        circleTop: '12.7%',
        labelPosition: 'above',
        polylinePoints: '1429,290 970,290 970,442',
      },
      {
        id: 'joint',
        label: 'Khớp xoay cơ khí',
        image: '/assets/robot/trash-joint.png',
        circleLeft: '10.4%',
        circleTop: '40%',
        labelPosition: 'above',
        lineCoords: { x1: 500, y1: 590, x2: 774, y2: 590 },
      },
      {
        id: 'leg',
        label: 'Bộ truyền động chân',
        image: '/assets/robot/trash-leg.png',
        circleLeft: '74.4%',
        circleTop: '67.3%',
        labelPosition: 'above',
        polylinePoints: '1429,898 1168,898 1168,797',
      },
    ],
  },
  {
    slug: 'crab-robot',
    name: 'Robot Cua',
    heroTitle: 'ROBOT CUA',
    navLabel: 'Robot Cua',
    accentColor: '#E4542E',
    bannerTitleColor: '#E4542E',
    bannerSvg: '/assets/home/banner-crab.svg',
    bannerImage: '/assets/home/robot-crab.png',
    bannerAlign: 'left',
    heroImage: '/assets/home/robot-crab.png',
    features: ['Di chuyển đa địa hình', 'Khai phá vật cản', 'Hỗ trợ phân loại'],
    summary:
      'Robot Cua được thiết kế với 6 chân cơ khí linh hoạt cùng cặp càng kẹp chắc chắn, giúp di chuyển qua các khu vực đổ nát, cầu sập và hỗ trợ dọn dẹp vật cản nặng trên hành trình khôi phục Trái Đất.',
  },
  {
    slug: 'bee-robot',
    name: 'Robot Ong',
    heroTitle: 'ROBOT ONG',
    navLabel: 'Robot Ong',
    accentColor: '#D9A200',
    bannerTitleColor: '#D9A200',
    bannerSvg: '/assets/home/banner-bee.svg',
    bannerImage: '/assets/home/robot-bee.png',
    bannerAlign: 'right',
    heroImage: '/assets/home/robot-bee.png',
    features: ['Thụ phấn tự động', 'Quét sinh thái trên cao', 'Phát tán hạt giống'],
    summary:
      'Robot Ong đảm nhiệm vai trò tái tạo hệ sinh thái từ trên không: tìm kiếm các vùng đất còn khả năng sinh trưởng, phát tán hạt giống và hỗ trợ thụ phấn cho những mầm cây đầu tiên.',
  },
];

export const CHARACTER_EQUIPMENT: EquipmentItem[] = [
  {
    id: 'mask',
    name: 'Mặt nạ phòng độc',
    description:
      'Mặt nạ nửa mặt màu xám đậm với hai phin lọc hai bên và van thở trung tâm, đóng vai trò bảo vệ đường hô hấp khỏi khói bụi, khí độc hay môi trường ô nhiễm.',
    image: '/assets/character/gear-mask.png',
    view: 'front',
    fontFamily: 'sans',
  },
  {
    id: 'gloves',
    name: 'Găng tay hở ngón',
    description:
      'Găng tay tông nâu sẫm – xám đậm thiết kế hở ngón, vừa bảo vệ mu bàn tay khi leo trèo, mang vác hoặc thao tác dụng cụ vừa giữ được sự linh hoạt và cảm giác đầu ngón tay.',
    image: '/assets/character/gear-gloves.png',
    view: 'front',
    fontFamily: 'alt',
  },
  {
    id: 'boots',
    name: 'Ủng cao cổ',
    description:
      'Đôi ủng màu đen/xám đậm có đế dày và đai ngang quanh cổ chân, giúp nâng đỡ cổ chân và bảo vệ bàn chân khi di chuyển qua bùn đất, gai nhọn hay địa hình gồ ghề.',
    image: '/assets/character/gear-boots.png',
    view: 'front',
    fontFamily: 'sans',
  },
  {
    id: 'backpack',
    name: 'Balo dã chiến',
    description:
      'Balo cỡ trung mang sau lưng mang họa tiết rằn ri xanh rêu và nâu đất kèm các ngăn phụ bên hông và đáy, dùng để chứa lương thực, dụng cụ sinh tồn hay chiến lợi phẩm trong những chuyến đi dài.',
    image: '/assets/character/gear-backpack.png',
    view: 'back',
    fontFamily: 'alt',
  },
  {
    id: 'cloak',
    name: 'Áo choàng',
    description:
      'Chiếc áo choàng dài phủ qua thân và chân với phần mũ trùm nâu đất sờn cũ cùng thân áo chuyển sắc nâu vàng – xanh rêu loang lổ, viền rách tự nhiên giúp che chắn thời tiết và ngụy trang hòa vào thiên nhiên, vùng hoang dã.',
    image: '/assets/character/gear-cloak.png',
    view: 'back',
    fontFamily: 'alt',
  },
];

export const CHARACTER_MISSIONS: MissionItem[] = [
  {
    id: 'seeds',
    title: 'Thu thập hạt giống',
    image: '/assets/character/mission-seeds.png',
  },
  {
    id: 'explore',
    title: 'Khám phá thế giới',
    image: '/assets/character/mission-explore.png',
  },
  {
    id: 'sort',
    title: 'Phân loại rác',
    image: '/assets/character/mission-sort.png',
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'welcome',
    title: 'CHÀO MỪNG ĐẾN VỚI RE:ROOT !',
    image: '/assets/news/news-welcome.png',
    variant: 'welcome',
    summary:
      'Chào mừng bạn đến với hành trình khôi phục Trái Đất cùng Root Keeper và người bạn đồng hành AI Navie.',
    details: [
      'Khám phá 4 khu vực hậu tận thế: Cây Cầu Cũ, Chợ Cũ, Ga Tàu Cũ và Đô Thị Bỏ Hoang.',
      'Thu thập hạt giống, phân loại rác tái chế và đánh thức hệ sinh thái đang ngủ yên.',
      'Đồng hành cùng đội ngũ robot chuyên biệt: Navie, Robot Dọn Rác, Robot Cua và Robot Ong.',
    ],
  },
  {
    id: 'schedule',
    title: 'LỊCH RA MẮT DỰ KIẾN',
    image: '/assets/news/news-schedule.png',
    variant: 'card',
    imageClassName: 'object-bottom',
    summary:
      'Lộ trình phát hành các phiên bản thử nghiệm và bản chính thức của RE:ROOT trên nền tảng PC.',
    details: [
      'Quý 2/2027: Mở đăng ký sớm & phát hành bản Alpha Test nội bộ.',
      'Quý 3/2027: Closed Beta dành cho người chơi đã đăng ký email nhận thông tin.',
      'Quý 4/2027: Ra mắt chính thức phiên bản PC với đầy đủ 4 chương thế giới.',
    ],
  },
  {
    id: 'rewards',
    title: 'PHẦN QUÀ RA MẮT !',
    image: '/assets/news/news-rewards.png',
    variant: 'card',
    summary:
      'Những phần quà đặc biệt dành riêng cho cộng đồng Root Keeper đăng ký sớm trước ngày ra mắt.',
    details: [
      'Trang phục Áo Choàng Tiên Phong độc quyền cho Root Keeper.',
      'Bộ skin phát sáng xanh ngọc dành cho robot đồng hành Navie.',
      'Gói hạt giống hiếm mở khóa sớm tại khu vực Cây Cầu Cũ.',
    ],
  },
];
