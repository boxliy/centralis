export type Locale = 'en' | 'zh' | 'ms';

export const SHOPEE_SHOP_URL = 'https://shopee.com.my/shop/1096681980';

export interface HeroSlide {
  id: string;
  image: string;
  kicker: Record<Locale, string>;
  title: Record<Locale, string>;
  badge: string;
  darkText: boolean;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'qr410',
    image: '/images/hero-banner.jpg',
    kicker: {
      en: 'High-Speed Fulfillment · Zero Ink',
      zh: '全新升级 · 高效免墨打印',
      ms: 'Pantas & Tepat · Tanpa Dakwat',
    },
    title: {
      en: 'Industrial A6 Waybill Printer',
      zh: '高速宽幅热敏面单打印机',
      ms: 'Pencetak Waybill Termal A6',
    },
    badge: 'Rhebar QR-410',
    darkText: true,
  },
  {
    id: 'warehouse',
    image: '/images/scene-warehouse.jpg',
    kicker: {
      en: 'Shopee · Lazada · TikTok Shop',
      zh: '电商仓储 · 批量打单利器',
      ms: 'Shopee · Lazada · TikTok Shop',
    },
    title: {
      en: 'Built for Daily Parcel Volume',
      zh: '稳定应对每日海量快递面单',
      ms: 'Direka untuk Operasi Gudang Harian',
    },
    badge: 'BY-482BT · Bluetooth + USB',
    darkText: false,
  },
  {
    id: 'retail',
    image: '/images/scene-retail.jpg',
    kicker: {
      en: 'Retail · Café · Bakery',
      zh: '零售门店 · 咖啡烘焙标签',
      ms: 'Runcit · Kafe · Bakeri',
    },
    title: {
      en: 'Wireless Portable Label Makers',
      zh: '便携无线打印，价签日期一贴即成',
      ms: 'Pencetak Label Mudah Alih Tanpa Wayar',
    },
    badge: 'Rhebar B21',
    darkText: false,
  },
];

export interface ProductSeries {
  id: string;
  tag: Record<Locale, string>;
  title: Record<Locale, string>;
  sub: Record<Locale, string>;
  model: string;
  image: string;
}

export const PRODUCT_SERIES: ProductSeries[] = [
  {
    id: 'waybill',
    tag: { en: 'Series', zh: '系列', ms: 'Siri' },
    title: { en: 'A6 Waybill Printers', zh: 'A6 快递面单机', ms: 'Pencetak Waybill A6' },
    sub: {
      en: '300 mm/s industrial thermal printing',
      zh: '300 mm/s 高速批量面单打印',
      ms: 'Cetakan termal pantas 300 mm/s',
    },
    model: 'QR-410',
    image: '/images/qr410-hero.jpg',
  },
  {
    id: 'bluetooth',
    tag: { en: 'Series', zh: '系列', ms: 'Siri' },
    title: { en: 'Bluetooth & USB Printers', zh: '蓝牙双模面单机', ms: 'Pencetak Bluetooth & USB' },
    sub: {
      en: 'Direct printing from phone or PC',
      zh: '手机蓝牙与电脑 USB 双模直连',
      ms: 'Cetak terus dari telefon atau PC',
    },
    model: 'BY-482BT / E70BT',
    image: '/images/by482bt.jpg',
  },
  {
    id: 'portable',
    tag: { en: 'Series', zh: '系列', ms: 'Siri' },
    title: { en: 'Portable Label Makers', zh: '便携蓝牙标签机', ms: 'Pencetak Label Mudah Alih' },
    sub: {
      en: '2-inch cordless pricing & F&B tags',
      zh: '2 寸无线便携，价签与烘焙日期',
      ms: '2 inci tanpa wayar untuk harga & F&B',
    },
    model: 'B21 / Mini',
    image: '/images/b21.jpg',
  },
  {
    id: 'consumables',
    tag: { en: 'Series', zh: '系列', ms: 'Siri' },
    title: { en: 'Thermal Labels & Rolls', zh: '三防热敏耗材', ms: 'Label & Gulung Termal' },
    sub: {
      en: 'Waterproof A6 rolls, fanfold & tapes',
      zh: '防水防油防刮，卷装与折叠全规格',
      ms: 'Kalis air & minyak, gulung & lipatan',
    },
    model: '100×150 mm · BPA-Free',
    image: '/images/labels.jpg',
  },
];

export interface SolutionScene {
  id: string;
  tab: Record<Locale, string>;
  title: Record<Locale, string>;
  desc: Record<Locale, string>;
  hardware: string;
  image: string;
}

export const SOLUTIONS: SolutionScene[] = [
  {
    id: 'ecommerce',
    tab: { en: 'E-Commerce', zh: '电商快递', ms: 'E-Dagang' },
    title: {
      en: 'E-Commerce Fulfillment & Courier Waybills',
      zh: '电商平台与快递电子面单方案',
      ms: 'Pemenuhan E-Dagang & Waybill Kurier',
    },
    desc: {
      en: 'One-click A6 100×150mm airway bills for Shopee, Lazada, TikTok Shop, J&T Express, Pos Laju & SPX.',
      zh: '完美适配 Shopee、Lazada、TikTok Shop 以及 J&T、Pos Laju、SPX 标准 A6 面单，扫码清晰不漏单。',
      ms: 'Cetakan waybill A6 100×150mm pantas untuk Shopee, Lazada, TikTok Shop, J&T, Pos Laju & SPX.',
    },
    hardware: 'QR-410 · BY-482BT · A6 Three-Proof Labels',
    image: '/images/scene-warehouse.jpg',
  },
  {
    id: 'retail',
    tab: { en: 'Retail & Café', zh: '商超烘焙', ms: 'Runcit & Kafe' },
    title: {
      en: 'Retail Pricing, Café Cups & Bakery Dates',
      zh: '商超价签、饮品杯贴与烘焙保质期方案',
      ms: 'Tanda Harga Runcit, Kafe & Bakeri',
    },
    desc: {
      en: 'Print clean RM price tags, ingredient lists, and expiry stickers wirelessly right at the counter.',
      zh: '无线便携打印马币价签、配料表、生产与到期日期，适应门店与后厨高频贴标需求。',
      ms: 'Cetak tanda harga RM, senarai bahan dan tarikh luput tanpa wayar terus di kaunter.',
    },
    hardware: 'B21 Portable · Waterproof Price Rolls',
    image: '/images/scene-retail.jpg',
  },
  {
    id: 'warehouse',
    tab: { en: 'Warehouse & 3PL', zh: '仓储物流', ms: 'Gudang & 3PL' },
    title: {
      en: 'Warehouse SKU Barcodes & Rack Labeling',
      zh: '仓储货位条码与出入库标识方案',
      ms: 'Kod Bar SKU Gudang & Label Rak',
    },
    desc: {
      en: 'Batch print durable Code128 and QR labels for inbound pallets, bin locations, and carton manifests.',
      zh: '支持批量生成 Code128 条码与二维码，搭配耐刮合成标签，提升入库与盘点效率。',
      ms: 'Cetakan pukal kod bar Code128 & QR tahan lasak untuk rak, palet dan inventori gudang.',
    },
    hardware: 'QR-410 Industrial · Synthetic Barcode Rolls',
    image: '/images/qr410-hero.jpg',
  },
  {
    id: 'office',
    tab: { en: 'Office & Assets', zh: '办公资产', ms: 'Pejabat & Aset' },
    title: {
      en: 'Office Filing, Cable Flags & Asset Tagging',
      zh: '办公档案、机房线缆与固定资产标识',
      ms: 'Fail Pejabat, Label Kabel & Aset IT',
    },
    desc: {
      en: 'Organize binders, server cables, and shared office equipment with clean waterproof adhesive labels.',
      zh: '规范整理文件夹脊标、机房网线对折标签与办公设备编码，持久清晰不脱落。',
      ms: 'Susun fail pejabat, kabel rangkaian dan peralatan dengan pelekat kalis air yang kemas.',
    },
    hardware: 'B21 / Mini Series · Cable & Tape Rolls',
    image: '/images/b21.jpg',
  },
];

export const ADVANTAGES = [
  {
    id: 'inkless',
    num: '01',
    title: { en: 'Zero Ink, Zero Toner', zh: '热敏直打 · 零墨盒', ms: 'Tanpa Dakwat & Toner' },
    desc: {
      en: 'Direct thermal printheads rated for 50 km+ output—only thermal sticker paper needed.',
      zh: '工业级热敏打印头寿命超 50 公里，告别墨盒碳粉，装纸即打。',
      ms: 'Kepala cetak termal tahan 50 km+—hanya perlukan kertas pelekat termal.',
    },
  },
  {
    id: 'multi',
    num: '02',
    title: { en: 'Phone & PC Ready', zh: '全平台无缝连接', ms: 'Telefon & PC Serasi' },
    desc: {
      en: 'Print via Bluetooth or USB across iOS, Android, Windows 10/11 & macOS.',
      zh: '支持蓝牙与 USB 双模连接，兼容 iOS、Android、Windows 与 macOS。',
      ms: 'Sambungan Bluetooth & USB untuk iOS, Android, Windows & macOS.',
    },
  },
  {
    id: 'media',
    num: '03',
    title: { en: 'Three-Proof Quality', zh: '三防加厚耗材', ms: 'Kualiti Kalis Air' },
    desc: {
      en: 'Waterproof, oil-proof, scratch-resistant and BPA-free thermal labels.',
      zh: '防水防油防刮涂层，强粘不翘边，扫码识别率稳定可靠。',
      ms: 'Kalis air, minyak & calar dengan pelekat kuat bebas BPA.',
    },
  },
  {
    id: 'local',
    num: '04',
    title: { en: 'Malaysia Ready Stock', zh: '马来西亚本地现货', ms: 'Stok Sedia Malaysia' },
    desc: {
      en: 'Fast local dispatch from Shopee MY Official Store with EN / 中文 / BM support.',
      zh: 'Shopee 马来西亚官方旗舰店现货直发，提供中/英/马来语售后支持。',
      ms: 'Penghantaran pantas dari Kedai Rasmi Shopee MY dengan sokongan tempatan.',
    },
  },
];

export const CONTACTS = [
  {
    id: 'shopee',
    label: { en: 'Shopee Official Store', zh: 'Shopee 官方旗舰店', ms: 'Kedai Rasmi Shopee' },
    value: 'shopee.com.my/shop/1096681980',
    note: {
      en: 'Retail orders, product details & live store chat.',
      zh: '在线下单、查看现货与店铺即时客服。',
      ms: 'Pesanan runcit, stok sedia & sembang terus.',
    },
    href: SHOPEE_SHOP_URL,
    external: true,
  },
  {
    id: 'email',
    label: { en: 'Email / Wholesale', zh: '商务与批发邮箱', ms: 'E-mel / Borong' },
    value: 'mike@oneprt.com',
    note: {
      en: 'Bulk orders, B2B quotations & technical assistance.',
      zh: '批量采购、企业报价、OEM 合作与技术协助。',
      ms: 'Pesanan pukal, sebut harga B2B & sokongan teknikal.',
    },
    href: 'mailto:mike@oneprt.com',
  },
  {
    id: 'whatsapp',
    label: { en: 'WhatsApp', zh: 'WhatsApp 客服', ms: 'WhatsApp' },
    value: 'Scan QR to Chat',
    note: {
      en: 'Scan the QR code with WhatsApp for quick product & order support.',
      zh: '使用 WhatsApp 扫描二维码，快速咨询产品、驱动与采购报价。',
      ms: 'Imbas kod QR menggunakan WhatsApp untuk pertanyaan pantas.',
    },
  },
];

export const COPY: Record<Locale, Record<string, string>> = {
  en: {
    navHome: 'Home',
    navProducts: 'Products',
    navSolutions: 'Solutions',
    navAdvantages: 'Why Rhebar',
    navContact: 'Contact',
    navShop: 'Shopee Store',
    heroCta: 'Shop on Shopee',
    productsTitle: 'Smart Thermal Labeling',
    productsSub: 'Integrated thermal printers and waterproof supplies engineered for faster daily operations.',
    solutionsTitle: 'Industry Labeling Solutions',
    solutionsSub: 'Tailored hardware and consumables across e-commerce, retail, warehousing, and office teams.',
    solutionCta: 'Explore on Shopee',
    advantagesTitle: 'Why Rhebar Malaysia',
    advantagesSub: 'Reliable hardware, clean output, and responsive local support.',
    contactTitle: 'Contact Us',
    contactSub: 'Reach our Malaysia team for retail orders, technical help, or wholesale inquiries.',
    contactBannerTitle: 'Rhebar Malaysia Local Support',
    contactBannerDesc: 'Direct local dispatch from our Shopee Malaysia store, with pre-sales advice, setup assistance, and B2B bulk pricing.',
    contactHoursLabel: 'Service Hours',
    contactHoursVal: 'Mon – Sat · 09:00 – 18:00 MYT',
    contactDispatchLabel: 'Fulfillment',
    contactDispatchVal: 'Malaysia Ready Stock · Fast Local Dispatch',
    contactWhatsappTitle: 'Scan QR Code to Chat',
    contactShopeeBtn: 'Open Shopee Official Store',
    contactOpen: 'Open',
    contactCopy: 'Copy',
    contactCopied: 'Copied',
    footerDesc: 'Thermal label printers, portable label makers, and waterproof sticker rolls for Malaysia.',
    footerColProducts: 'Products',
    footerColSolutions: 'Solutions',
    footerColContact: 'Official Channels',
  },
  zh: {
    navHome: '首页',
    navProducts: '产品中心',
    navSolutions: '解决方案',
    navAdvantages: '产品优势',
    navContact: '联系我们',
    navShop: 'Shopee 商城',
    heroCta: '前往 Shopee 选购',
    productsTitle: '专注标签智能管理',
    productsSub: '硬件与热敏耗材一体化配套，为马来西亚电商、零售与仓储提供更简单的打印体验。',
    solutionsTitle: '多行业标签打印解决方案',
    solutionsSub: '覆盖电商面单、商超烘焙、仓储物流与办公资产，提升贴标效率、降低耗材成本。',
    solutionCta: '前往 Shopee 查看方案',
    advantagesTitle: 'Rhebar 核心优势',
    advantagesSub: '免墨稳定打印、三防耗材与马来西亚本地服务保障。',
    contactTitle: '联系我们',
    contactSub: '如需零售咨询、技术协助或企业批量采购报价，欢迎随时联系我们。',
    contactBannerTitle: '马来西亚本地服务与渠道支持',
    contactBannerDesc: 'Shopee 马来西亚官方店本地现货直发，提供售前选型、驱动安装协助与企业大宗采购报价。',
    contactHoursLabel: '服务时间',
    contactHoursVal: '周一至周六 · 09:00 – 18:00 (MYT)',
    contactDispatchLabel: '本地发货',
    contactDispatchVal: '马来西亚本地仓现货 · 快速直发',
    contactWhatsappTitle: '扫码添加 WhatsApp 联系',
    contactShopeeBtn: '进入 Shopee 官方旗舰店',
    contactOpen: '前往',
    contactCopy: '复制',
    contactCopied: '已复制',
    footerDesc: '专注马来西亚市场的热敏面单打印机、便携标签机与三防热敏耗材品牌。',
    footerColProducts: '主要产品',
    footerColSolutions: '行业方案',
    footerColContact: '官方渠道',
  },
  ms: {
    navHome: 'Utama',
    navProducts: 'Produk',
    navSolutions: 'Penyelesaian',
    navAdvantages: 'Kelebihan',
    navContact: 'Hubungi Kami',
    navShop: 'Kedai Shopee',
    heroCta: 'Beli di Shopee',
    productsTitle: 'Pengurusan Label Pintar',
    productsSub: 'Pencetak termal dan bekalan kalis air bersepadu untuk operasi harian yang lebih pantas.',
    solutionsTitle: 'Penyelesaian Label Mengikut Industri',
    solutionsSub: 'Direka untuk e-dagang, runcit, gudang dan pejabat di seluruh Malaysia.',
    solutionCta: 'Lihat di Shopee',
    advantagesTitle: 'Kelebihan Rhebar Malaysia',
    advantagesSub: 'Perkakasan tahan lasak, cetakan jelas dan sokongan tempatan yang pantas.',
    contactTitle: 'Hubungi Kami',
    contactSub: 'Hubungi pasukan Malaysia kami untuk pesanan runcit, sokongan teknikal atau borong.',
    contactBannerTitle: 'Sokongan Tempatan Rhebar Malaysia',
    contactBannerDesc: 'Penghantaran terus stok sedia dari Kedai Rasmi Shopee Malaysia bersama bantuan teknikal dan harga borong B2B.',
    contactHoursLabel: 'Waktu Operasi',
    contactHoursVal: 'Isnin – Sabtu · 09:00 – 18:00 MYT',
    contactDispatchLabel: 'Penghantaran',
    contactDispatchVal: 'Stok Sedia Malaysia · Penghantaran Pantas',
    contactWhatsappTitle: 'Imbas Kod QR untuk Sembang',
    contactShopeeBtn: 'Buka Kedai Rasmi Shopee',
    contactOpen: 'Buka',
    contactCopy: 'Salin',
    contactCopied: 'Disalin',
    footerDesc: 'Pencetak label termal, pencetak mudah alih dan pelekat kalis air untuk Malaysia.',
    footerColProducts: 'Produk Utama',
    footerColSolutions: 'Penyelesaian',
    footerColContact: 'Saluran Rasmi',
  },
};
