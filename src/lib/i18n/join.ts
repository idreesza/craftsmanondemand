// Worker signup strings in the six launch languages.
// English is the source. The other languages are first-pass translations and
// should be reviewed by native speakers before launch.

import type { TradeGroupId } from "@/lib/trades";

export const joinLocales = ["en", "es", "zh-hans", "zh-hant", "tl", "vi", "ar"] as const;
export type JoinLocale = (typeof joinLocales)[number];

export const localeMeta: Record<JoinLocale, { label: string; htmlLang: string; dir: "ltr" | "rtl" }> = {
  en: { label: "English", htmlLang: "en", dir: "ltr" },
  es: { label: "Español", htmlLang: "es", dir: "ltr" },
  "zh-hans": { label: "简体中文", htmlLang: "zh-Hans", dir: "ltr" },
  "zh-hant": { label: "繁體中文", htmlLang: "zh-Hant", dir: "ltr" },
  tl: { label: "Tagalog", htmlLang: "tl", dir: "ltr" },
  vi: { label: "Tiếng Việt", htmlLang: "vi", dir: "ltr" },
  ar: { label: "العربية", htmlLang: "ar", dir: "rtl" },
};

export function isJoinLocale(value: string): value is JoinLocale {
  return (joinLocales as readonly string[]).includes(value);
}

export interface JoinDict {
  eyebrow: string;
  title: string;
  subtitle: string;
  offer: string;
  language: string;
  steps: [string, string, string, string];
  fullName: string;
  phone: string;
  email: string;
  next: string;
  back: string;
  chooseTrades: string;
  searchTrades: string;
  selected: string;
  years: string;
  pricing: string;
  perHour: string;
  perJob: string;
  hourlyRate: string;
  minHours: string;
  flatPrice: string;
  licenseNote: string;
  customTalent: string;
  customTalentHint: string;
  zip: string;
  radius: string;
  radiusHint: string;
  miles: string;
  agreeIndependent: string;
  agreeTerms: string;
  submit: string;
  submitting: string;
  successTitle: string;
  successBody: string;
  errorGeneric: string;
  errorRequired: string;
  pickTrade: string;
  groups: Record<TradeGroupId, string>;
  /** One plain line per group saying what kinds of jobs belong there. Optional per language. */
  groupHints?: Partial<Record<TradeGroupId, string>>;
}

const en: JoinDict = {
  eyebrow: "For workers",
  title: "Get paid for your skills, on your own time",
  subtitle:
    "List what you're good at, show your work, and pick up jobs near you when you're free. Any skill counts.",
  offer: "Join now and your first 6 months are free.",
  language: "Language",
  steps: ["About you", "Your skills", "Your area", "Finish"],
  fullName: "Full name",
  phone: "Mobile phone",
  email: "Email",
  next: "Next",
  back: "Back",
  chooseTrades: "What do you do? Pick all that apply.",
  searchTrades: "Search skills…",
  selected: "selected",
  years: "Years of experience",
  pricing: "How do you charge?",
  perHour: "By the hour",
  perJob: "By the job",
  hourlyRate: "Hourly rate ($)",
  minHours: "Minimum hours",
  flatPrice: "Starting price per job ($)",
  licenseNote:
    "This work may need a state license. You can still sign up — add your license later to earn the Licensed stamp.",
  customTalent: "Don't see your skill? Describe it",
  customTalentHint: "For example: painting art on floors and sealing it with epoxy.",
  zip: "Home ZIP code",
  radius: "How far will you travel?",
  radiusHint: "Free profiles show to homeowners within 15 miles.",
  miles: "miles",
  agreeIndependent:
    "I work for myself. I set my own prices and hours, and I'm responsible for my own work.",
  agreeTerms: "I agree to the Terms of Service and Privacy Policy.",
  submit: "Create my profile",
  submitting: "Creating…",
  successTitle: "You're in!",
  successBody:
    "Your profile is saved. Next we'll text you to verify your phone, then you can add work photos and your ID to earn your stamps.",
  errorGeneric: "Something went wrong. Please try again.",
  errorRequired: "Please fill in this step before continuing.",
  pickTrade: "Pick at least one skill, or describe your own.",
  groups: {
    home: "Home repair & build",
    metal: "Metal & fabrication",
    licensed: "Licensed trades",
    outdoor: "Outdoor & yard",
    moving: "Moving & hauling",
    cleaning: "Cleaning",
    tech: "Tech & install",
    art: "Art & creative",
    auto: "Auto",
    events: "Events",
    personal: "Personal care",
    pets: "Pets",
  },
  groupHints: {
    home: "Repairs and building around the house, plus offices, shops and warehouses: handyman, carpentry, painting, floors, roofs, fixtures, equipment repair.",
    metal: "Welding, iron gates and railings, steel buildings, blacksmithing and metal art.",
    licensed: "Work that usually needs a state license in Texas, like plumbing, gas, electrical, HVAC, pest control, alarms and fire safety.",
    outdoor: "Lawns, landscaping, trees, pools and gutters.",
    moving: "Moving, packing, junk hauling, deliveries, heavy items and towing.",
    cleaning: "Homes, Airbnbs, offices and buildings, plus pressure washing, carpets, cleanouts and damage restoration.",
    tech: "Phone, computer and electronics repair, data recovery, tech help, Wi-Fi, networking and AV.",
    art: "Murals, signs and printing, photography, woodworking, jewelry, framing and other custom work.",
    auto: "Mobile mechanics, auto glass, wraps, tint, detailing, tires, boats, RVs and small engines.",
    events: "DJs, bands, bartenders, catering, decor, entertainers and event crews.",
    personal: "Hair, nails, makeup, massage, fitness, lessons, notaries, errands and other services.",
    pets: "Grooming, dog walking, pet sitting, training and animal care.",
  },
};

const es: JoinDict = {
  eyebrow: "Para trabajadores",
  title: "Gana dinero con tus habilidades, a tu propio ritmo",
  subtitle:
    "Muestra lo que sabes hacer y tus trabajos, y toma empleos cerca de ti cuando tengas tiempo libre. Cualquier habilidad cuenta.",
  offer: "Regístrate ahora y tus primeros 6 meses son gratis.",
  language: "Idioma",
  steps: ["Sobre ti", "Tus habilidades", "Tu zona", "Terminar"],
  fullName: "Nombre completo",
  phone: "Teléfono celular",
  email: "Correo electrónico",
  next: "Siguiente",
  back: "Atrás",
  chooseTrades: "¿A qué te dedicas? Elige todas las que apliquen.",
  searchTrades: "Buscar habilidades…",
  selected: "seleccionadas",
  years: "Años de experiencia",
  pricing: "¿Cómo cobras?",
  perHour: "Por hora",
  perJob: "Por trabajo",
  hourlyRate: "Tarifa por hora ($)",
  minHours: "Horas mínimas",
  flatPrice: "Precio inicial por trabajo ($)",
  licenseNote:
    "Este trabajo puede requerir una licencia estatal. Aun así puedes registrarte; agrega tu licencia después para obtener el sello de Licenciado.",
  customTalent: "¿No ves tu habilidad? Descríbela",
  customTalentHint: "Por ejemplo: pintar arte en pisos y sellarlo con epóxico.",
  zip: "Código postal de tu casa",
  radius: "¿Qué tan lejos puedes viajar?",
  radiusHint: "Los perfiles gratis se muestran a clientes dentro de 15 millas.",
  miles: "millas",
  agreeIndependent:
    "Trabajo por mi cuenta. Pongo mis propios precios y horarios, y soy responsable de mi trabajo.",
  agreeTerms: "Acepto los Términos de servicio y la Política de privacidad.",
  submit: "Crear mi perfil",
  submitting: "Creando…",
  successTitle: "¡Ya estás dentro!",
  successBody:
    "Tu perfil está guardado. Te enviaremos un mensaje para verificar tu teléfono y luego podrás agregar fotos de tu trabajo y tu identificación para obtener tus sellos.",
  errorGeneric: "Algo salió mal. Inténtalo de nuevo.",
  errorRequired: "Completa este paso antes de continuar.",
  pickTrade: "Elige al menos una habilidad o describe la tuya.",
  groups: {
    home: "Reparación y construcción",
    metal: "Metal y fabricación",
    licensed: "Oficios con licencia",
    outdoor: "Exterior y jardín",
    moving: "Mudanzas y acarreo",
    cleaning: "Limpieza",
    tech: "Tecnología e instalación",
    art: "Arte y creatividad",
    auto: "Autos",
    events: "Eventos",
    personal: "Cuidado personal",
    pets: "Mascotas",
  },
  groupHints: {
    home: "Reparaciones y construcción en casa, además de oficinas, tiendas y almacenes: mantenimiento, carpintería, pintura, pisos, techos, exhibidores y reparación de equipo.",
    metal: "Soldadura, rejas y barandales, edificios de acero, herrería y arte en metal.",
    licensed: "Trabajos que normalmente requieren licencia estatal en Texas, como plomería, gas, electricidad, aire acondicionado, control de plagas, alarmas y seguridad contra incendios.",
    outdoor: "Césped, jardinería, árboles, piscinas y canaletas.",
    moving: "Mudanzas, empaque, retiro de basura, entregas, artículos pesados y grúas.",
    cleaning: "Casas, Airbnbs, oficinas y edificios, además de lavado a presión, alfombras, vaciados y restauración por daños.",
    tech: "Reparación de teléfonos, computadoras y electrónicos, recuperación de datos, ayuda tecnológica, Wi-Fi, redes y audio y video.",
    art: "Murales, letreros e impresión, fotografía, carpintería artística, joyería, enmarcado y otros trabajos a la medida.",
    auto: "Mecánicos a domicilio, vidrios de auto, rotulado, polarizado, detallado, llantas, lanchas, RVs y motores pequeños.",
    events: "DJ, bandas, bartenders, comida, decoración, animadores y equipos para eventos.",
    personal: "Cabello, uñas, maquillaje, masajes, ejercicio, clases, notarios, mandados y otros servicios.",
    pets: "Aseo, paseo y cuidado de mascotas, entrenamiento y cuidado de animales.",
  },
};

const zhHans: JoinDict = {
  eyebrow: "工人专区",
  title: "用你的手艺赚钱，时间由你安排",
  subtitle: "展示你的技能和作品，有空时接附近的活。任何技能都可以。",
  offer: "现在加入，前 6 个月免费。",
  language: "语言",
  steps: ["关于你", "你的技能", "服务区域", "完成"],
  fullName: "姓名",
  phone: "手机号码",
  email: "电子邮箱",
  next: "下一步",
  back: "上一步",
  chooseTrades: "你做什么工作？可多选。",
  searchTrades: "搜索技能…",
  selected: "已选",
  years: "工作年限",
  pricing: "你怎么收费？",
  perHour: "按小时",
  perJob: "按单",
  hourlyRate: "每小时价格（美元）",
  minHours: "最少小时数",
  flatPrice: "每单起价（美元）",
  licenseNote: "这项工作可能需要州执照。你仍然可以注册，之后添加执照即可获得“持证”标志。",
  customTalent: "没有找到你的技能？请描述",
  customTalentHint: "例如：在地板上绘画并用环氧树脂封层。",
  zip: "住址邮编",
  radius: "你愿意去多远的地方工作？",
  radiusHint: "免费资料会展示给 15 英里内的房主。",
  miles: "英里",
  agreeIndependent: "我是自雇人士。我自己定价、自己安排时间，并对自己的工作负责。",
  agreeTerms: "我同意服务条款和隐私政策。",
  submit: "创建我的资料",
  submitting: "正在创建…",
  successTitle: "注册成功！",
  successBody: "你的资料已保存。我们会发短信验证你的手机，之后你可以上传作品照片和身份证件来获得认证标志。",
  errorGeneric: "出了点问题，请重试。",
  errorRequired: "请先完成这一步再继续。",
  pickTrade: "请至少选择一项技能，或描述你自己的技能。",
  groups: {
    home: "房屋维修与建造",
    metal: "金属与焊接",
    licensed: "持证行业",
    outdoor: "户外与庭院",
    moving: "搬家与运输",
    cleaning: "清洁",
    tech: "科技与安装",
    art: "艺术与创意",
    auto: "汽车",
    events: "活动",
    personal: "个人护理",
    pets: "宠物",
  },
};

const zhHant: JoinDict = {
  eyebrow: "工人專區",
  title: "用你的手藝賺錢，時間由你安排",
  subtitle: "展示你的技能和作品，有空時接附近的工作。任何技能都可以。",
  offer: "現在加入，前 6 個月免費。",
  language: "語言",
  steps: ["關於你", "你的技能", "服務區域", "完成"],
  fullName: "姓名",
  phone: "手機號碼",
  email: "電子郵件",
  next: "下一步",
  back: "上一步",
  chooseTrades: "你做什麼工作？可多選。",
  searchTrades: "搜尋技能…",
  selected: "已選",
  years: "工作年資",
  pricing: "你怎麼收費？",
  perHour: "按小時",
  perJob: "按件",
  hourlyRate: "每小時價格（美元）",
  minHours: "最少時數",
  flatPrice: "每件起價（美元）",
  licenseNote: "這項工作可能需要州執照。你仍然可以註冊，之後加上執照即可獲得「持證」標章。",
  customTalent: "沒有找到你的技能？請描述",
  customTalentHint: "例如：在地板上繪畫並用環氧樹脂封層。",
  zip: "住家郵遞區號",
  radius: "你願意到多遠的地方工作？",
  radiusHint: "免費檔案會顯示給 15 英里內的屋主。",
  miles: "英里",
  agreeIndependent: "我是自僱人士。我自己定價、自己安排時間，並對自己的工作負責。",
  agreeTerms: "我同意服務條款和隱私權政策。",
  submit: "建立我的檔案",
  submitting: "正在建立…",
  successTitle: "註冊成功！",
  successBody: "你的檔案已儲存。我們會傳簡訊驗證你的手機，之後你可以上傳作品照片和身分證件來獲得認證標章。",
  errorGeneric: "發生錯誤，請再試一次。",
  errorRequired: "請先完成這一步再繼續。",
  pickTrade: "請至少選擇一項技能，或描述你自己的技能。",
  groups: {
    home: "房屋維修與建造",
    metal: "金屬與焊接",
    licensed: "持證行業",
    outdoor: "戶外與庭院",
    moving: "搬家與運輸",
    cleaning: "清潔",
    tech: "科技與安裝",
    art: "藝術與創意",
    auto: "汽車",
    events: "活動",
    personal: "個人護理",
    pets: "寵物",
  },
};

const tl: JoinDict = {
  eyebrow: "Para sa mga manggagawa",
  title: "Kumita gamit ang iyong galing, sa sarili mong oras",
  subtitle:
    "Ipakita ang iyong kakayahan at mga nagawa, at kumuha ng trabaho malapit sa iyo kapag bakante ka. Lahat ng kasanayan ay puwede.",
  offer: "Sumali ngayon at libre ang unang 6 na buwan.",
  language: "Wika",
  steps: ["Tungkol sa iyo", "Iyong kasanayan", "Iyong lugar", "Tapusin"],
  fullName: "Buong pangalan",
  phone: "Numero ng cellphone",
  email: "Email",
  next: "Susunod",
  back: "Bumalik",
  chooseTrades: "Ano ang trabaho mo? Piliin lahat ng angkop.",
  searchTrades: "Maghanap ng kasanayan…",
  selected: "napili",
  years: "Taon ng karanasan",
  pricing: "Paano ka maningil?",
  perHour: "Kada oras",
  perJob: "Kada trabaho",
  hourlyRate: "Bayad kada oras ($)",
  minHours: "Pinakamababang oras",
  flatPrice: "Panimulang presyo kada trabaho ($)",
  licenseNote:
    "Maaaring kailangan ng lisensya ng estado para sa trabahong ito. Puwede ka pa ring mag-sign up — idagdag ang lisensya mo mamaya para sa Licensed na tatak.",
  customTalent: "Wala ang kasanayan mo? Ilarawan ito",
  customTalentHint: "Halimbawa: pagpinta ng sining sa sahig at pagbabalot nito ng epoxy.",
  zip: "ZIP code ng tirahan",
  radius: "Gaano kalayo ka handang bumiyahe?",
  radiusHint: "Ang libreng profile ay makikita ng mga may-bahay sa loob ng 15 milya.",
  miles: "milya",
  agreeIndependent:
    "Nagtatrabaho ako para sa sarili ko. Ako ang nagtatakda ng presyo at oras ko, at responsable ako sa sarili kong trabaho.",
  agreeTerms: "Sumasang-ayon ako sa Terms of Service at Privacy Policy.",
  submit: "Gawin ang aking profile",
  submitting: "Ginagawa…",
  successTitle: "Kasali ka na!",
  successBody:
    "Na-save na ang profile mo. Magte-text kami para i-verify ang phone mo, saka ka makakapagdagdag ng larawan ng trabaho at ID para sa iyong mga tatak.",
  errorGeneric: "May nagkamali. Pakisubukang muli.",
  errorRequired: "Pakikumpleto ang hakbang na ito bago magpatuloy.",
  pickTrade: "Pumili ng kahit isang kasanayan, o ilarawan ang sarili mo.",
  groups: {
    home: "Pagkukumpuni at paggawa ng bahay",
    metal: "Metal at fabrication",
    licensed: "Mga trabahong may lisensya",
    outdoor: "Labas at bakuran",
    moving: "Paglilipat at paghahakot",
    cleaning: "Paglilinis",
    tech: "Tech at pag-install",
    art: "Sining at malikhain",
    auto: "Sasakyan",
    events: "Mga event",
    personal: "Personal na pangangalaga",
    pets: "Alagang hayop",
  },
};

const vi: JoinDict = {
  eyebrow: "Dành cho thợ",
  title: "Kiếm tiền bằng tay nghề, theo thời gian của bạn",
  subtitle:
    "Giới thiệu kỹ năng và sản phẩm của bạn, nhận việc gần nhà khi rảnh. Kỹ năng nào cũng được.",
  offer: "Tham gia ngay, miễn phí 6 tháng đầu.",
  language: "Ngôn ngữ",
  steps: ["Về bạn", "Kỹ năng", "Khu vực", "Hoàn tất"],
  fullName: "Họ và tên",
  phone: "Số điện thoại di động",
  email: "Email",
  next: "Tiếp",
  back: "Quay lại",
  chooseTrades: "Bạn làm nghề gì? Chọn tất cả những gì phù hợp.",
  searchTrades: "Tìm kỹ năng…",
  selected: "đã chọn",
  years: "Số năm kinh nghiệm",
  pricing: "Bạn tính giá thế nào?",
  perHour: "Theo giờ",
  perJob: "Theo việc",
  hourlyRate: "Giá mỗi giờ ($)",
  minHours: "Số giờ tối thiểu",
  flatPrice: "Giá khởi điểm mỗi việc ($)",
  licenseNote:
    "Công việc này có thể cần giấy phép của tiểu bang. Bạn vẫn có thể đăng ký — thêm giấy phép sau để nhận dấu Có giấy phép.",
  customTalent: "Không thấy kỹ năng của bạn? Hãy mô tả",
  customTalentHint: "Ví dụ: vẽ tranh trên sàn và phủ epoxy.",
  zip: "Mã ZIP nơi ở",
  radius: "Bạn có thể đi xa bao nhiêu?",
  radiusHint: "Hồ sơ miễn phí hiển thị cho chủ nhà trong vòng 15 dặm.",
  miles: "dặm",
  agreeIndependent:
    "Tôi làm việc tự do. Tôi tự đặt giá và giờ làm, và tự chịu trách nhiệm về công việc của mình.",
  agreeTerms: "Tôi đồng ý với Điều khoản dịch vụ và Chính sách quyền riêng tư.",
  submit: "Tạo hồ sơ của tôi",
  submitting: "Đang tạo…",
  successTitle: "Bạn đã tham gia!",
  successBody:
    "Hồ sơ của bạn đã được lưu. Chúng tôi sẽ nhắn tin để xác minh số điện thoại, sau đó bạn có thể thêm ảnh công việc và giấy tờ tùy thân để nhận dấu xác minh.",
  errorGeneric: "Đã xảy ra lỗi. Vui lòng thử lại.",
  errorRequired: "Vui lòng hoàn thành bước này trước khi tiếp tục.",
  pickTrade: "Chọn ít nhất một kỹ năng, hoặc mô tả kỹ năng của bạn.",
  groups: {
    home: "Sửa chữa và xây dựng nhà",
    metal: "Kim loại và gia công",
    licensed: "Nghề cần giấy phép",
    outdoor: "Ngoài trời và sân vườn",
    moving: "Chuyển nhà và vận chuyển",
    cleaning: "Dọn dẹp",
    tech: "Công nghệ và lắp đặt",
    art: "Nghệ thuật và sáng tạo",
    auto: "Ô tô",
    events: "Sự kiện",
    personal: "Chăm sóc cá nhân",
    pets: "Thú cưng",
  },
};

const ar: JoinDict = {
  eyebrow: "للعمّال والحِرفيين",
  title: "اكسب من مهارتك، في الوقت الذي يناسبك",
  subtitle: "اعرض مهاراتك وأعمالك، واحصل على أعمال قريبة منك في وقت فراغك. أي مهارة مقبولة.",
  offer: "انضم الآن واحصل على أول 6 أشهر مجانًا.",
  language: "اللغة",
  steps: ["عنك", "مهاراتك", "منطقتك", "إنهاء"],
  fullName: "الاسم الكامل",
  phone: "رقم الجوال",
  email: "البريد الإلكتروني",
  next: "التالي",
  back: "رجوع",
  chooseTrades: "ما هو عملك؟ اختر كل ما ينطبق.",
  searchTrades: "ابحث عن مهارة…",
  selected: "مختارة",
  years: "سنوات الخبرة",
  pricing: "كيف تحدد سعرك؟",
  perHour: "بالساعة",
  perJob: "بالعمل",
  hourlyRate: "السعر بالساعة ($)",
  minHours: "الحد الأدنى للساعات",
  flatPrice: "السعر المبدئي لكل عمل ($)",
  licenseNote: "قد يتطلب هذا العمل رخصة من الولاية. يمكنك التسجيل الآن، وأضف رخصتك لاحقًا للحصول على ختم «مرخّص».",
  customTalent: "لم تجد مهارتك؟ صِفها",
  customTalentHint: "مثال: الرسم على الأرضيات ثم تغطيتها بالإيبوكسي.",
  zip: "الرمز البريدي لمنزلك",
  radius: "إلى أي مسافة يمكنك التنقل؟",
  radiusHint: "الملفات المجانية تظهر لأصحاب المنازل ضمن 15 ميلًا.",
  miles: "ميل",
  agreeIndependent: "أعمل لحسابي الخاص. أحدد أسعاري وساعاتي بنفسي، وأنا مسؤول عن عملي.",
  agreeTerms: "أوافق على شروط الخدمة وسياسة الخصوصية.",
  submit: "أنشئ ملفي",
  submitting: "جارٍ الإنشاء…",
  successTitle: "تم تسجيلك!",
  successBody: "تم حفظ ملفك. سنرسل لك رسالة للتحقق من رقمك، ثم يمكنك إضافة صور أعمالك وهويتك للحصول على أختام التوثيق.",
  errorGeneric: "حدث خطأ. حاول مرة أخرى.",
  errorRequired: "يرجى إكمال هذه الخطوة قبل المتابعة.",
  pickTrade: "اختر مهارة واحدة على الأقل، أو صِف مهارتك.",
  groups: {
    home: "صيانة وبناء المنازل",
    metal: "المعادن والحدادة",
    licensed: "مهن تتطلب رخصة",
    outdoor: "الأعمال الخارجية والحدائق",
    moving: "النقل والعفش",
    cleaning: "التنظيف",
    tech: "التقنية والتركيب",
    art: "الفن والإبداع",
    auto: "السيارات",
    events: "المناسبات",
    personal: "العناية الشخصية",
    pets: "الحيوانات الأليفة",
  },
};

export const joinDicts: Record<JoinLocale, JoinDict> = {
  en,
  es,
  "zh-hans": zhHans,
  "zh-hant": zhHant,
  tl,
  vi,
  ar,
};

export function pickLocaleFromHeader(acceptLanguage: string | null): JoinLocale {
  if (!acceptLanguage) return "en";
  const tags = acceptLanguage
    .split(",")
    .map((part) => part.split(";")[0].trim().toLowerCase())
    .filter(Boolean);
  for (const tag of tags) {
    if (tag.startsWith("zh")) {
      return tag.includes("hant") || tag.endsWith("-tw") || tag.endsWith("-hk") || tag.endsWith("-mo")
        ? "zh-hant"
        : "zh-hans";
    }
    if (tag.startsWith("fil")) return "tl";
    const base = tag.split("-")[0];
    if (isJoinLocale(base)) return base;
  }
  return "en";
}
