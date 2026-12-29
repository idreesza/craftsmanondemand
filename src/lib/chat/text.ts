// Words the free, built-in chat guide says, in the six launch languages (Chinese covers both join pages).
// Every answer repeats only what the site itself says. English is the source; the other
// languages are first-pass translations and should be checked by native speakers.

export const chatLocales = ["en", "es", "zh", "tl", "vi", "ar"] as const;
export type ChatLocale = (typeof chatLocales)[number];

export const isChatLocale = (v: string): v is ChatLocale => (chatLocales as readonly string[]).includes(v);

export interface ChatText {
  hire: string;
  join: string;
  cost: string;
  costTrade: string;
  license: string;
  licenseTrade: string; // {trade}
  areas: string;
  zipIn: string;
  zipOut: string;
  services: string;
  how: string;
  examples: string;
  contact: string;
  account: string;
  payment: string;
  privacy: string;
  emergency: string;
  notOffered: string;
  thanks: string;
  hello: string;
  trade: string; // {trade}
  bot: string;
  fallback: string;
  links: {
    find: string;
    request: string;
    join: string;
    services: string;
    cities: string;
    how: string;
    terms: string;
    privacy: string;
    email: string;
    pros: string; // {trade}
    requestTrade: string;
    about: string; // {trade}
  };
}

export const EMAIL = "hello@craftsmanondemand.com";

export const chatText: Record<ChatLocale, ChatText> = {
  en: {
    hire: "Tell me what you need done, like “my kitchen sink is leaking”, and I’ll point you to the right pro. You can also browse pros or send one job request. Profiles shown today are examples until real workers join.",
    join: "Creating a worker profile is free and takes four short steps: about you, your skills (up to 5), your area and finish. Early workers get 6 months free, with no lead fees.",
    cost: "Searching is free for homeowners. Workers create a free profile, early workers get 6 months free, and there are no lead fees. Crafty takes 5% only on jobs completed through the app.",
    costTrade: "For the job itself, each pro sets their own price, by the hour or by the job.",
    license: "Crafty doesn’t check licenses yet. For licensed work such as plumbing, electrical, AC or locksmith work, ask the pro for their license and look it up on the state agency’s website.",
    licenseTrade: "{trade}: Texas may require a license or permit for this work. Crafty doesn’t check licenses yet, so ask to see it and look it up.",
    areas: "Crafty opens for homeowners in Dallas–Fort Worth first. Workers in Austin, Houston and elsewhere can create a profile now, and homeowners elsewhere can send a job request.",
    zipIn: "That ZIP is in Dallas–Fort Worth, where Crafty opens first. Send a job request and describe what you need.",
    zipOut: "Crafty opens for homeowners in Dallas–Fort Worth first. You can still send a job request, so you’re on the list for your area.",
    services: "Crafty covers many kinds of skilled work, from home repair and plumbing to moving, auto, electronics, events and pets. Tell me the job, or browse the list.",
    how: "Homeowners: describe the job, compare pros, then talk to the pro directly. Workers: create a free profile, say when you’re free and get contacted.",
    examples: "The profiles on Crafty are examples until real workers join, so there are no real reviews yet.",
    contact: `You can email the Crafty team at ${EMAIL}.`,
    account: `Crafty doesn’t have a sign-in page yet. To change or remove your profile or information, email ${EMAIL}.`,
    payment: "You agree the price and time with the pro directly. Crafty doesn’t process payments at this time.",
    privacy: "The Privacy Policy and Terms are linked here. Both are still marked as drafts.",
    emergency: "This may be an emergency. If you smell gas or see fire or sparks, leave right away and call 911 or your utility company. Don’t wait for a reply here.",
    notOffered: "Crafty doesn’t list that kind of work.",
    thanks: "You’re welcome. Ask me anything else about Crafty.",
    hello: "Hi, I’m Crafty. I can help you find a pro, sign up as a worker or find your way around the site.",
    trade: "That sounds like a job for this trade: {trade}. You can send a job request (I’ve filled in the trade) or look at example profiles.",
    bot: `I’m an automated helper, not a person. To reach the Crafty team, email ${EMAIL}.`,
    fallback: "I’m not sure about that one. Tell me the job you need done, or pick a topic below.",
    links: { find: "Find a pro", request: "Request a job", join: "Create free profile", services: "All services", cities: "Cities we cover", how: "How it works", terms: "Terms", privacy: "Privacy", email: "Email the team", pros: "See {trade} profiles", requestTrade: "Request this job", about: "About {trade}" },
  },
  es: {
    hire: "Dime qué necesitas, por ejemplo “gotea el fregadero”, y te indico el profesional correcto. También puedes ver profesionales o enviar una solicitud. Los perfiles de hoy son ejemplos hasta que se unan trabajadores reales.",
    join: "Crear un perfil de trabajador es gratis y son cuatro pasos: sobre ti, tus habilidades (hasta 5), tu zona y terminar. Los primeros trabajadores tienen 6 meses gratis y no se cobra por cliente potencial.",
    cost: "Buscar es gratis para los dueños de casa. El perfil de trabajador es gratis, los primeros tienen 6 meses gratis y no se cobra por cliente potencial. Crafty cobra 5% solo en trabajos completados en la app.",
    costTrade: "Por el trabajo, cada profesional pone su precio, por hora o por trabajo.",
    license: "Crafty todavía no verifica licencias. Para trabajos con licencia, como plomería, electricidad, aire acondicionado o cerrajería, pide la licencia y consúltala en la agencia estatal.",
    licenseTrade: "{trade}: en Texas este trabajo puede requerir licencia o permiso. Crafty todavía no verifica licencias, así que pide verla y compruébala.",
    areas: "Crafty abre para dueños de casa primero en Dallas–Fort Worth. Los trabajadores de Austin, Houston y otros lugares ya pueden crear su perfil, y desde otras zonas puedes enviar una solicitud.",
    zipIn: "Ese código postal está en Dallas–Fort Worth, donde Crafty abre primero. Envía una solicitud y describe lo que necesitas.",
    zipOut: "Crafty abre para dueños de casa primero en Dallas–Fort Worth. Puedes enviar una solicitud para quedar en la lista de tu zona.",
    services: "Crafty cubre muchos oficios: reparaciones del hogar, plomería, mudanzas, autos, electrónica, eventos, mascotas y más. Dime el trabajo o mira la lista.",
    how: "Dueños de casa: describe el trabajo, compara y habla directamente con el profesional. Trabajadores: crea tu perfil gratis, indica cuándo estás libre y te contactan.",
    examples: "Los perfiles de Crafty son ejemplos hasta que se unan trabajadores reales, así que todavía no hay reseñas reales.",
    contact: `Puedes escribir al equipo de Crafty a ${EMAIL}.`,
    account: `Crafty todavía no tiene inicio de sesión. Para cambiar o borrar tu perfil o tus datos, escribe a ${EMAIL}.`,
    payment: "Acuerdas el precio y la hora directamente con el profesional. Crafty no procesa pagos por ahora.",
    privacy: "Aquí están la Política de privacidad y los Términos. Ambos siguen marcados como borrador.",
    emergency: "Esto puede ser una emergencia. Si hueles gas o ves fuego o chispas, sal de inmediato y llama al 911 o a tu compañía de servicios. No esperes respuesta aquí.",
    notOffered: "Crafty no ofrece ese tipo de trabajo.",
    thanks: "Con gusto. Pregúntame lo que quieras sobre Crafty.",
    hello: "Hola, soy Crafty. Te ayudo a encontrar un profesional, registrarte como trabajador o moverte por el sitio.",
    trade: "Parece un trabajo para este oficio: {trade}. Puedes enviar una solicitud (ya puse el oficio) o ver perfiles de ejemplo.",
    bot: `Soy un asistente automático, no una persona. Para hablar con el equipo de Crafty, escribe a ${EMAIL}.`,
    fallback: "No estoy seguro de eso. Dime qué trabajo necesitas o elige un tema abajo.",
    links: { find: "Buscar profesional", request: "Solicitar un trabajo", join: "Crear perfil gratis", services: "Todos los servicios", cities: "Ciudades", how: "Cómo funciona", terms: "Términos", privacy: "Privacidad", email: "Escribir al equipo", pros: "Ver perfiles: {trade}", requestTrade: "Solicitar este trabajo", about: "Sobre {trade}" },
  },
  zh: {
    hire: "告诉我您需要做什么，例如“厨房水槽漏水”，我会帮您找到合适的师傅。您也可以浏览师傅资料或提交一个工作请求。在真正的工人加入之前，目前的资料只是示例。",
    join: "创建工人资料免费，分四步：个人信息、技能（最多 5 项）、服务区域、完成。早期加入的工人前 6 个月免费，没有线索费。",
    cost: "房主搜索免费。工人创建资料免费，早期工人前 6 个月免费，没有线索费。Crafty 只对在应用内完成的工作收取 5%。",
    costTrade: "工作价格由师傅自己定，按小时或按单收费。",
    license: "Crafty 目前还不核查执照。水管、电工、空调、开锁等需要执照的工作，请向师傅索要执照，并在州政府网站查询。",
    licenseTrade: "{trade}：在德州这类工作可能需要执照或许可。Crafty 目前还不核查执照，请自行查看并核实。",
    areas: "Crafty 首先在达拉斯–沃斯堡向房主开放。奥斯汀、休斯敦等地的工人现在就可以创建资料，其他地区的房主也可以提交工作请求。",
    zipIn: "这个邮编在达拉斯–沃斯堡，是 Crafty 首先开放的地区。请提交工作请求并描述您的需要。",
    zipOut: "Crafty 首先在达拉斯–沃斯堡向房主开放。您仍可提交工作请求，登记您所在的地区。",
    services: "Crafty 涵盖多种技能：房屋维修、水管、搬家、汽车、电子产品、活动、宠物等。告诉我是什么工作，或浏览列表。",
    how: "房主：描述工作、比较师傅、直接联系。工人：创建免费资料、标明空闲时间、等房主联系。",
    examples: "在真正的工人加入之前，Crafty 上的资料只是示例，所以还没有真实评价。",
    contact: `您可以发邮件给 Crafty 团队：${EMAIL}。`,
    account: `Crafty 目前还没有登录页面。如需修改或删除您的资料或信息，请发邮件至 ${EMAIL}。`,
    payment: "价格和时间由您与师傅直接商定。Crafty 目前不处理付款。",
    privacy: "隐私政策和服务条款链接在这里，两者目前仍标为草稿。",
    emergency: "这可能是紧急情况。如果闻到煤气味或看到火或火花，请立即离开并拨打 911 或公用事业公司电话。不要在这里等回复。",
    notOffered: "Crafty 不提供这类工作。",
    thanks: "不客气。关于 Crafty 的问题都可以问我。",
    hello: "您好，我是 Crafty。我可以帮您找师傅、注册成为工人，或在网站上找到您要的页面。",
    trade: "这看起来属于这个工种：{trade}。您可以提交工作请求（工种已填好），或查看示例资料。",
    bot: `我是自动助手，不是真人。如需联系 Crafty 团队，请发邮件至 ${EMAIL}。`,
    fallback: "这个我不太确定。告诉我您需要做什么工作，或点下面的话题。",
    links: { find: "找师傅", request: "提交工作请求", join: "免费创建资料", services: "全部服务", cities: "服务城市", how: "使用方法", terms: "服务条款", privacy: "隐私政策", email: "发邮件给团队", pros: "查看 {trade} 资料", requestTrade: "请求这项工作", about: "关于 {trade}" },
  },
  tl: {
    hire: "Sabihin mo kung ano ang kailangang gawin, halimbawa “tumutulo ang lababo”, at ituturo ko ang tamang pro. Puwede ka ring tumingin ng mga pro o magpadala ng job request. Halimbawa pa lang ang mga profile hanggang may sumaling totoong manggagawa.",
    join: "Libre ang worker profile at apat na hakbang lang: tungkol sa iyo, mga skill (hanggang 5), lugar mo, at tapos. May 6 na buwang libre ang mga maagang sumali, at walang lead fee.",
    cost: "Libre ang paghahanap para sa may-ari ng bahay. Libre ang profile ng manggagawa, may 6 na buwang libre ang mga maaga, at walang lead fee. 5% lang ang kinukuha ng Crafty sa mga trabahong natapos sa app.",
    costTrade: "Sa mismong trabaho, ang pro ang nagtatakda ng presyo, kada oras o kada trabaho.",
    license: "Hindi pa sinusuri ng Crafty ang mga lisensya. Para sa trabahong may lisensya gaya ng tubero, elektrisyan, AC o locksmith, hingin ang lisensya at i-check sa website ng ahensya ng estado.",
    licenseTrade: "{trade}: maaaring kailangan ng lisensya o permit sa Texas. Hindi pa ito sinusuri ng Crafty, kaya hingin at i-check ito.",
    areas: "Unang magbubukas ang Crafty para sa mga may-ari ng bahay sa Dallas–Fort Worth. Puwede nang gumawa ng profile ang mga manggagawa sa Austin, Houston at iba pa, at puwedeng magpadala ng job request mula sa ibang lugar.",
    zipIn: "Nasa Dallas–Fort Worth ang ZIP na iyan, kung saan unang magbubukas ang Crafty. Magpadala ng job request.",
    zipOut: "Unang magbubukas ang Crafty sa Dallas–Fort Worth. Puwede ka pa ring magpadala ng job request para mailista ang lugar mo.",
    services: "Maraming klaseng skilled work sa Crafty: ayos ng bahay, tubero, lipat-bahay, sasakyan, electronics, events, alagang hayop at iba pa. Sabihin ang trabaho o tingnan ang listahan.",
    how: "May-ari ng bahay: ilarawan ang trabaho, magkumpara, at kausapin nang direkta ang pro. Manggagawa: gumawa ng libreng profile, ilagay kung kailan ka libre, at kokontakin ka.",
    examples: "Halimbawa pa lang ang mga profile sa Crafty hanggang may sumaling totoong manggagawa, kaya wala pang totoong review.",
    contact: `Puwede kang mag-email sa Crafty team: ${EMAIL}.`,
    account: `Wala pang sign-in page ang Crafty. Para baguhin o burahin ang profile o impormasyon mo, mag-email sa ${EMAIL}.`,
    payment: "Kayo ng pro ang mag-uusap sa presyo at oras. Hindi pa nagpoproseso ng bayad ang Crafty.",
    privacy: "Narito ang Privacy Policy at Terms. Naka-draft pa ang dalawa.",
    emergency: "Maaaring emergency ito. Kung may amoy gas, apoy o spark, lumabas agad at tumawag sa 911 o sa utility company. Huwag maghintay ng sagot dito.",
    notOffered: "Walang ganyang klaseng trabaho sa Crafty.",
    thanks: "Walang anuman. Magtanong ka pa tungkol sa Crafty.",
    hello: "Hi, ako si Crafty. Matutulungan kitang maghanap ng pro, mag-sign up bilang manggagawa, o hanapin ang pahinang kailangan mo.",
    trade: "Mukhang para ito sa: {trade}. Puwede kang magpadala ng job request (nailagay ko na ang trade) o tumingin ng mga halimbawang profile.",
    bot: `Awtomatikong katulong ako, hindi tao. Para sa Crafty team, mag-email sa ${EMAIL}.`,
    fallback: "Hindi ako sigurado diyan. Sabihin ang trabahong kailangan mo, o pumili ng paksa sa ibaba.",
    links: { find: "Maghanap ng pro", request: "Mag-request ng trabaho", join: "Gumawa ng libreng profile", services: "Lahat ng serbisyo", cities: "Mga lungsod", how: "Paano ito gumagana", terms: "Terms", privacy: "Privacy", email: "Mag-email sa team", pros: "Mga profile: {trade}", requestTrade: "I-request ito", about: "Tungkol sa {trade}" },
  },
  vi: {
    hire: "Hãy cho tôi biết bạn cần làm gì, ví dụ “bồn rửa bị rò nước”, tôi sẽ chỉ đúng thợ. Bạn cũng có thể xem hồ sơ thợ hoặc gửi yêu cầu công việc. Hồ sơ hiện tại chỉ là ví dụ cho đến khi có thợ thật tham gia.",
    join: "Tạo hồ sơ thợ miễn phí, gồm bốn bước: thông tin của bạn, kỹ năng (tối đa 5), khu vực và hoàn tất. Thợ đăng ký sớm được miễn phí 6 tháng, không mất phí khách tiềm năng.",
    cost: "Chủ nhà tìm kiếm miễn phí. Thợ tạo hồ sơ miễn phí, thợ sớm được miễn phí 6 tháng, không mất phí khách tiềm năng. Crafty chỉ lấy 5% trên công việc hoàn thành qua ứng dụng.",
    costTrade: "Giá công việc do mỗi thợ tự đặt, theo giờ hoặc theo việc.",
    license: "Crafty chưa kiểm tra giấy phép. Với việc cần giấy phép như ống nước, điện, máy lạnh hoặc khóa, hãy hỏi thợ giấy phép và tra trên trang của cơ quan tiểu bang.",
    licenseTrade: "{trade}: ở Texas việc này có thể cần giấy phép. Crafty chưa kiểm tra giấy phép, hãy yêu cầu xem và tự tra cứu.",
    areas: "Crafty mở cho chủ nhà tại Dallas–Fort Worth trước. Thợ ở Austin, Houston và nơi khác có thể tạo hồ sơ ngay, chủ nhà nơi khác có thể gửi yêu cầu.",
    zipIn: "Mã ZIP này thuộc Dallas–Fort Worth, nơi Crafty mở trước. Hãy gửi yêu cầu công việc.",
    zipOut: "Crafty mở tại Dallas–Fort Worth trước. Bạn vẫn có thể gửi yêu cầu để ghi tên khu vực của mình.",
    services: "Crafty có nhiều loại việc: sửa nhà, ống nước, chuyển nhà, ô tô, điện tử, sự kiện, thú cưng và hơn nữa. Cho tôi biết việc cần làm hoặc xem danh sách.",
    how: "Chủ nhà: mô tả công việc, so sánh và liên hệ trực tiếp với thợ. Thợ: tạo hồ sơ miễn phí, cho biết khi nào rảnh và được liên hệ.",
    examples: "Hồ sơ trên Crafty là ví dụ cho đến khi có thợ thật, nên chưa có đánh giá thật.",
    contact: `Bạn có thể gửi email cho đội Crafty: ${EMAIL}.`,
    account: `Crafty chưa có trang đăng nhập. Để sửa hoặc xóa hồ sơ, thông tin của bạn, hãy gửi email tới ${EMAIL}.`,
    payment: "Bạn thỏa thuận giá và giờ trực tiếp với thợ. Hiện Crafty không xử lý thanh toán.",
    privacy: "Chính sách quyền riêng tư và Điều khoản ở đây. Cả hai vẫn đang là bản nháp.",
    emergency: "Đây có thể là trường hợp khẩn cấp. Nếu ngửi thấy mùi gas, thấy lửa hoặc tia lửa, hãy ra ngoài ngay và gọi 911 hoặc công ty điện, gas. Đừng chờ trả lời ở đây.",
    notOffered: "Crafty không có loại công việc đó.",
    thanks: "Không có gì. Bạn cứ hỏi thêm về Crafty.",
    hello: "Chào bạn, tôi là Crafty. Tôi giúp bạn tìm thợ, đăng ký làm thợ hoặc tìm đúng trang trên website.",
    trade: "Việc này có vẻ thuộc nghề: {trade}. Bạn có thể gửi yêu cầu (tôi đã chọn sẵn nghề) hoặc xem hồ sơ ví dụ.",
    bot: `Tôi là trợ lý tự động, không phải người thật. Để liên hệ đội Crafty, hãy email ${EMAIL}.`,
    fallback: "Tôi chưa chắc về câu này. Cho tôi biết việc bạn cần, hoặc chọn chủ đề bên dưới.",
    links: { find: "Tìm thợ", request: "Gửi yêu cầu công việc", join: "Tạo hồ sơ miễn phí", services: "Tất cả dịch vụ", cities: "Các thành phố", how: "Cách hoạt động", terms: "Điều khoản", privacy: "Quyền riêng tư", email: "Email cho đội", pros: "Xem hồ sơ: {trade}", requestTrade: "Yêu cầu việc này", about: "Về {trade}" },
  },
  ar: {
    hire: "أخبرني بما تحتاج، مثل «حوض المطبخ يسرّب»، وسأدلك على المختص المناسب. يمكنك أيضًا تصفح المختصين أو إرسال طلب عمل. الملفات المعروضة الآن أمثلة حتى ينضم عمال حقيقيون.",
    join: "إنشاء ملف العامل مجاني ومن أربع خطوات: عنك، مهاراتك (حتى 5)، منطقتك، ثم الإنهاء. المنضمون الأوائل يحصلون على 6 أشهر مجانًا، ولا توجد رسوم على العملاء المحتملين.",
    cost: "البحث مجاني لأصحاب المنازل. ملف العامل مجاني، والأوائل يحصلون على 6 أشهر مجانًا، ولا توجد رسوم على العملاء المحتملين. تأخذ Crafty ‏5% فقط على الأعمال المنجزة عبر التطبيق.",
    costTrade: "أما سعر العمل فيحدده كل مختص بنفسه، بالساعة أو بالمهمة.",
    license: "لا تتحقق Crafty من التراخيص بعد. في الأعمال المرخّصة مثل السباكة والكهرباء والتكييف والأقفال، اطلب الرخصة وتحقق منها على موقع الجهة المختصة في الولاية.",
    licenseTrade: "{trade}: قد يتطلب هذا العمل رخصة أو تصريحًا في تكساس. لا تتحقق Crafty من التراخيص بعد، فاطلب رؤيتها وتحقق منها.",
    areas: "تفتح Crafty لأصحاب المنازل في دالاس–فورت وورث أولًا. يمكن للعمال في أوستن وهيوستن وغيرها إنشاء ملف الآن، ويمكن لأصحاب المنازل في أماكن أخرى إرسال طلب عمل.",
    zipIn: "هذا الرمز البريدي في دالاس–فورت وورث حيث تفتح Crafty أولًا. أرسل طلب عمل وصف ما تحتاجه.",
    zipOut: "تفتح Crafty في دالاس–فورت وورث أولًا. لا يزال بإمكانك إرسال طلب عمل لتسجيل منطقتك.",
    services: "تغطي Crafty أعمالًا كثيرة: إصلاح المنازل، السباكة، النقل، السيارات، الإلكترونيات، المناسبات، الحيوانات الأليفة وغيرها. أخبرني بالعمل أو تصفح القائمة.",
    how: "صاحب المنزل: صف العمل، قارن، ثم تواصل مباشرة مع المختص. العامل: أنشئ ملفًا مجانيًا، وحدد متى أنت متفرغ، وسيتم التواصل معك.",
    examples: "الملفات في Crafty أمثلة حتى ينضم عمال حقيقيون، لذلك لا توجد تقييمات حقيقية بعد.",
    contact: `يمكنك مراسلة فريق Crafty على ${EMAIL}.`,
    account: `لا توجد صفحة تسجيل دخول في Crafty بعد. لتعديل أو حذف ملفك أو بياناتك، راسل ${EMAIL}.`,
    payment: "تتفق على السعر والموعد مباشرة مع المختص. لا تعالج Crafty المدفوعات حاليًا.",
    privacy: "هذه سياسة الخصوصية والشروط، وكلتاهما ما زالت مسودة.",
    emergency: "قد تكون هذه حالة طارئة. إذا شممت رائحة غاز أو رأيت نارًا أو شررًا، غادر فورًا واتصل بـ 911 أو بشركة المرافق. لا تنتظر ردًا هنا.",
    notOffered: "لا تقدم Crafty هذا النوع من الأعمال.",
    thanks: "على الرحب والسعة. اسألني أي شيء آخر عن Crafty.",
    hello: "مرحبًا، أنا Crafty. أساعدك في إيجاد مختص، أو التسجيل كعامل، أو الوصول إلى الصفحة التي تريدها.",
    trade: "يبدو أن هذا من اختصاص: {trade}. يمكنك إرسال طلب عمل (اخترت لك التخصص) أو الاطلاع على ملفات نموذجية.",
    bot: `أنا مساعد آلي ولست شخصًا. للتواصل مع فريق Crafty راسل ${EMAIL}.`,
    fallback: "لست متأكدًا من ذلك. أخبرني بالعمل الذي تحتاجه، أو اختر موضوعًا بالأسفل.",
    links: { find: "ابحث عن مختص", request: "اطلب عملًا", join: "أنشئ ملفًا مجانيًا", services: "كل الخدمات", cities: "المدن", how: "كيف يعمل", terms: "الشروط", privacy: "الخصوصية", email: "راسل الفريق", pros: "ملفات: {trade}", requestTrade: "اطلب هذا العمل", about: "عن {trade}" },
  },
};
