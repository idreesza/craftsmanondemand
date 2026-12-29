// The free, built-in chat guide: matches what a visitor typed to a site topic or a trade
// and answers with fixed text and links. No AI service and no cost.
import { CRAFTY_TRADES } from "@/lib/crafty-trades";
import { tradeById } from "@/lib/seo/trades";
import { cities } from "@/lib/seo/cities";
import { chatText, EMAIL, type ChatLocale } from "./text";

export interface ChatLink {
  label: string;
  href: string;
}
export interface ChatReply {
  reply: string;
  links: ChatLink[];
  chips: string[];
}

export const TOPICS = ["hire", "join", "cost", "license", "areas", "services", "how", "contact"] as const;
export type Topic =
  | (typeof TOPICS)[number]
  | "examples"
  | "account"
  | "payment"
  | "privacy"
  | "emergency"
  | "notOffered"
  | "bot"
  | "thanks"
  | "hello";

// Everyday words for a trade. Same idea as KEYWORDS in public/crafty.js, plus a few in other languages.
const TRADE_WORDS: Record<string, string[]> = {
  plumbing: ["leak", "leaking", "leaks", "faucet", "toilet", "drain", "pipe", "water heater", "sink", "clog", "clogged", "shower valve", "plumb", "plumber", "plumbing", "fuga", "gotea", "grifo", "inodoro", "plomero", "fregadero", "tubo", "tubero", "lababo", "ống nước", "rò nước", "漏水", "水管", "马桶", "سباك", "تسريب", "يسرب"],
  electrical: ["outlet", "light", "lights", "wiring", "breaker", "switch", "ceiling fan", "electric", "electrical", "electrician", "power", "electricista", "enchufe", "luz", "luces", "kuryente", "elektrisyan", "thợ điện", "ổ cắm", "电工", "插座", "كهرباء", "كهربائي"],
  handyman: ["shelf", "shelves", "hang", "handyman", "small repair", "blinds", "odd jobs", "manitas", "杂活"],
  painting: ["paint", "painting", "repaint", "stain", "painter", "pintar", "pintura", "pintor", "pintura ng bahay", "sơn nhà", "油漆", "粉刷", "دهان", "صباغ"],
  carpentry: ["wood", "trim", "cabinet", "carpentry", "carpenter", "door frame", "carpintero", "木工", "نجار"],
  hvac: ["ac", "a/c", "air conditioning", "air conditioner", "heat", "heater", "furnace", "thermostat", "hvac", "aire acondicionado", "calefaccion", "aircon", "máy lạnh", "空调", "مكيف", "تكييف"],
  flooring: ["floor", "floors", "laminate", "hardwood", "vinyl plank", "piso", "pisos"],
  tile: ["tile", "backsplash", "grout", "azulejo", "瓷砖", "بلاط"],
  roofing: ["roof", "roofer", "shingle", "shingles", "roof leak", "techo", "bubong", "mái nhà", "屋顶", "سقف"],
  drywall: ["drywall", "sheetrock", "hole in the wall", "hole in wall", "tablaroca"],
  deck: ["deck", "pergola", "patio cover"],
  builder: ["remodel", "renovation", "addition", "builder", "contractor", "kitchen remodel", "bathroom remodel", "remodelacion", "装修"],
  fence: ["fence", "fencing", "gate", "cerca", "bakod"],
  concrete: ["concrete", "slab", "sidewalk", "concreto"],
  epoxy: ["epoxy", "garage floor", "coating"],
  "garage-door": ["garage door", "garage opener", "door opener", "garage spring"],
  appliance: ["washer", "dryer", "fridge", "refrigerator", "dishwasher", "oven", "stove", "appliance", "lavadora", "refrigerador", "nevera"],
  locksmith: ["lock", "locked out", "key", "keys", "rekey", "deadbolt", "locksmith", "cerrajero", "开锁", "锁匠", "أقفال"],
  welding: ["weld", "welding", "welder", "metal gate", "railing", "soldador"],
  landscaping: ["yard", "landscaping", "sprinkler", "mulch", "plants", "jardin", "jardinero", "庭院"],
  lawn: ["lawn", "mow", "mowing", "grass", "edging", "cesped", "damo", "cắt cỏ", "割草"],
  tree: ["tree", "trees", "stump", "branch", "limb", "arbol"],
  pool: ["pool", "hot tub", "spa", "piscina", "alberca"],
  gutters: ["gutter", "gutters", "downspout"],
  cleaning: ["clean", "cleaning", "cleaner", "deep clean", "maid", "house cleaning", "limpieza", "limpiar", "linis", "dọn dẹp", "清洁", "打扫", "تنظيف"],
  "building-cleaning": ["office cleaning", "commercial cleaning", "building cleaning", "janitorial"],
  "pressure-washing": ["pressure wash", "pressure washing", "power wash", "power washing", "pressure washer"],
  "garage-cleaning": ["garage cleanout", "clean garage", "clean my garage", "garage cleaning", "clean out garage"],
  "window-cleaning": ["window cleaning", "clean windows", "wash windows"],
  "carpet-cleaning": ["carpet", "carpet cleaning", "upholstery", "couch cleaning", "stain on carpet", "alfombra"],
  "duct-cleaning": ["air duct", "duct cleaning", "vents"],
  moving: ["move", "moving", "movers", "mudanza", "mudarme", "lipat", "chuyển nhà", "搬家", "نقل عفش", "انتقال"],
  junk: ["junk", "haul away", "haul", "dump run", "trash removal", "basura"],
  assembly: ["assemble", "assembly", "ikea", "furniture assembly"],
  towing: ["tow", "towing", "tow truck", "grua"],
  "mobile-mechanic": ["mechanic", "brakes", "oil change", "car battery", "engine", "check engine", "car won t start", "car wont start", "alternator", "mecanico", "修车", "ميكانيكي"],
  "auto-glass": ["windshield", "auto glass", "car window", "car glass", "cracked windshield", "parabrisas"],
  "vehicle-wraps": ["car wrap", "vinyl wrap", "vehicle wrap", "truck wrap"],
  "auto-detailing": ["detailing", "car wash", "interior detail"],
  "mobile-tire": ["flat tire", "tire", "tires", "spare tire", "llanta"],
  "car-audio": ["car stereo", "car audio", "car speakers", "subwoofer"],
  "phone-repair": ["iphone", "cracked screen", "ipad", "phone screen", "screen replacement", "pantalla"],
  "computer-repair": ["laptop", "computer", "pc", "mac", "virus", "computadora"],
  "electronics-repair": ["console", "ps5", "xbox", "playstation", "nintendo", "tv repair", "speaker repair"],
  "tv-mounting": ["tv", "mount tv", "tv mount", "mount a tv", "television"],
  "smart-home": ["smart home", "ring doorbell", "doorbell camera", "security camera", "smart thermostat", "wifi"],
  murals: ["mural", "wall art", "graffiti"],
  photography: ["photographer", "photo shoot", "headshots", "fotografo"],
  woodworking: ["custom furniture", "woodworking", "table build"],
  tailoring: ["alterations", "hem", "tailor", "sew"],
  dj: ["dj", "music for party"],
  catering: ["chef", "catering", "cook for"],
  barber: ["haircut", "barber", "hairstylist"],
  makeup: ["makeup"],
  "pet-grooming": ["groom", "grooming", "dog bath"],
  "massage-therapist": ["massage"],
  "mobile-notary-and-loan-signing": ["notary"],
  "pest-control": ["pest", "bugs", "roaches", "cockroaches", "termites", "mice", "rats", "plagas", "cucarachas"],
  "pet-sitting": ["dog walk", "dog walker", "pet sitter", "pet sitting"],
};

const TOPIC_WORDS: Record<Exclude<Topic, "emergency" | "notOffered">, string[]> = {
  bot: ["are you a person", "are you a real person", "are you real", "are you human", "are you a human", "are you a bot", "are you a robot", "are you ai", "eres una persona", "eres un robot", "eres real", "tao ka ba", "bạn có phải người", "真人", "机器人吗", "هل انت انسان", "هل أنت شخص"],
  join: ["sign up", "signup", "register", "join", "create profile", "create a profile", "my profile", "i am a", "i m a", "im a", "i work", "get jobs", "find work", "find jobs", "need work", "need a job", "looking for work", "looking for a job", "registrarme", "registro", "inscribirme", "busco trabajo", "mag sign up", "mag register", "đăng ký", "tìm việc", "注册", "加入", "找工作", "接活", "تسجيل", "أسجل", "انضم", "ابحث عن عمل", "أبحث عن عمل"],
  hire: ["hire", "need a pro", "need someone", "need help with", "find a pro", "find someone", "request", "book", "quote", "estimate", "contratar", "necesito", "solicitar", "cotizacion", "kailangan", "cần thợ", "找师傅", "请人", "预约", "أحتاج", "اطلب"],
  cost: ["cost", "price", "prices", "pricing", "fee", "fees", "free", "how much", "charge", "commission", "percent", "cuanto", "precio", "costo", "gratis", "comision", "magkano", "presyo", "bayad ba", "libre", "bao nhiêu", "giá", "phí", "miễn phí", "多少钱", "价格", "费用", "免费", "收费", "كم", "سعر", "رسوم", "مجاني", "تكلفة"],
  license: ["license", "licenses", "licensed", "licence", "insured", "insurance", "verified", "verify", "verification", "background check", "safe", "trust", "scam", "legit", "licencia", "seguro", "verificado", "confiable", "lisensya", "giấy phép", "bảo hiểm", "执照", "保险", "认证", "安全", "رخصة", "تأمين", "موثوق"],
  areas: ["area", "areas", "city", "cities", "where", "location", "near me", "zip", "texas", "ciudad", "ciudades", "donde", "zona", "saan", "lugar", "thành phố", "ở đâu", "khu vực", "城市", "哪里", "地区", "أين", "مدينة", "منطقة"],
  services: ["services", "service", "trades", "categories", "category", "what can", "what kind", "what do you offer", "servicios", "oficios", "serbisyo", "dịch vụ", "服务", "种类", "خدمات"],
  how: ["how does it work", "how it works", "how do i use", "what is crafty", "what is this", "about crafty", "como funciona", "que es crafty", "paano", "hoạt động", "怎么用", "如何使用", "是什么", "كيف يعمل", "ما هو"],
  contact: ["guarantee", "warranty", "garantia", "contact", "email", "phone number", "call you", "talk to a human", "human", "real person", "support", "complaint", "problem with the site", "bug", "feedback", "contacto", "correo", "queja", "liên hệ", "联系", "客服", "投诉", "تواصل", "شكوى"],
  account: ["log in", "login", "sign in", "account", "password", "delete", "remove my", "edit my", "change my", "update my", "unsubscribe", "cuenta", "contrasena", "borrar", "eliminar", "tài khoản", "đăng nhập", "xóa", "账户", "登录", "删除", "حساب", "دخول", "حذف"],
  examples: ["review", "reviews", "rating", "ratings", "example", "examples", "real workers", "resenas", "opiniones", "đánh giá", "评价", "评论", "تقييم"],
  payment: ["pay", "payment", "pago", "pagar", "bayad", "thanh toán", "付款", "支付", "دفع"],
  privacy: ["privacy", "terms", "my data", "policy", "privacidad", "terminos", "quyền riêng tư", "điều khoản", "隐私", "条款", "الخصوصية", "الشروط"],
  thanks: ["thanks", "thank you", "thx", "bye", "gracias", "adios", "salamat", "cảm ơn", "谢谢", "再见", "شكرا"],
  hello: ["hi", "hello", "hey", "hola", "buenas", "kumusta", "xin chào", "chào", "你好", "您好", "مرحبا", "السلام"],
};

const EMERGENCY = ["smell gas", "smell of gas", "gas leak", "on fire", "house fire", "sparks", "sparking", "burning smell", "smoke coming", "carbon monoxide", "electrocuted", "huele a gas", "fuga de gas", "incendio", "chispas", "amoy gas", "sunog", "mùi gas", "cháy", "煤气味", "燃气泄漏", "着火", "火花", "رائحة غاز", "حريق", "شرر"];
// Work the site does not list (nothing 18+ or 21+).
const NOT_OFFERED = ["bartender", "bartending", "mobile bar", "tattoo", "permanent makeup", "microblading", "piercing", "gunsmith", "escort", "strippers", "stripper", "cantinero", "tatuaje", "纹身", "调酒", "وشم"];

// Written without spaces between words, so matched anywhere in the text.
const NO_SPACES = /[\u3400-\u9fff\u0600-\u06ff]/;

const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u064b-\u065f]/g, "")
    .replace(/đ/g, "d");
const clean = (s: string) => ` ${fold(s).replace(/[^\p{L}\p{N}/]+/gu, " ").trim()} `;

function count(text: string, words: string[]) {
  let n = 0;
  for (const w of words) {
    const k = clean(w).trim();
    if (NO_SPACES.test(w) ? text.includes(k) : text.includes(` ${k} `)) n += k.includes(" ") ? 2 : 1;
  }
  return n;
}

// Trade names count only as whole phrases ("piano moving", "window tint", "roofer"), never as
// loose words, so "are you a real person" does not read as "Real estate sign posts".
const TOO_GENERAL = new Set("install repair setup other design lessons service services".split(" "));
const NAME_PHRASES = CRAFTY_TRADES.filter(([id]) => id !== "other").flatMap(([id, name]) =>
  name
    .replace(/\([^)]*\)/g, "")
    .split(/,| and /)
    .map((p) => clean(p).trim())
    .filter((p) => p.length > 3 && !TOO_GENERAL.has(p))
    .map((p) => [id, p] as const),
);

export function matchTrade(message: string): string | null {
  const s = clean(message);
  let best: string | null = null;
  let score = 0;
  for (const [id, words] of Object.entries(TRADE_WORDS)) {
    const n = count(s, words);
    if (n > score) [best, score] = [id, n];
  }
  for (const [id, phrase] of NAME_PHRASES) {
    if (!s.includes(` ${phrase} `) && !s.includes(` ${phrase}s `)) continue;
    const n = phrase.split(" ").length * 1.5;
    if (n > score) [best, score] = [id, n];
  }
  return best && CRAFTY_TRADES.some(([id]) => id === best) ? best : null;
}

export const isEmergency = (message: string) => count(clean(message), EMERGENCY) > 0;
export const isNotOffered = (message: string) => count(clean(message), NOT_OFFERED) > 0;

const inDFW = (zip: string) => /^(75[0-3]|76[0-2])\d{2}$/.test(zip);
const fill = (s: string, trade: string) => s.replace("{trade}", trade);
export const tradeName = (id: string) => CRAFTY_TRADES.find((t) => t[0] === id)?.[1] ?? "";
const joinPath = (locale: ChatLocale) => `/join/${locale === "zh" ? "zh-hans" : locale}`;

export function tradeLinks(id: string, locale: ChatLocale, description = ""): ChatLink[] {
  const t = chatText[locale].links;
  const page = tradeById(id);
  const name = page?.name ?? tradeName(id);
  const request = new URLSearchParams({ trade: id });
  if (description) request.set("d", description.slice(0, 200));
  const links: ChatLink[] = [
    { label: t.requestTrade, href: `/request?${request}` },
    { label: fill(t.pros, name), href: `/find?trade=${encodeURIComponent(id)}` },
  ];
  if (page) links.push({ label: fill(t.about, name), href: `/services/${page.slug}` });
  return links;
}

export function answerTopic(topic: Topic, locale: ChatLocale): ChatReply {
  const s = chatText[locale];
  const l = s.links;
  const find = { label: l.find, href: "/find" };
  const request = { label: l.request, href: "/request" };
  const join = { label: l.join, href: joinPath(locale) };
  const how = { label: l.how, href: "/how-it-works" };
  const email = { label: l.email, href: `mailto:${EMAIL}` };
  const links: Record<Topic, ChatLink[]> = {
    hire: [find, request],
    join: [join, how],
    cost: [join, how],
    license: [how],
    areas: [{ label: l.cities, href: "/locations" }, request],
    services: [{ label: l.services, href: "/services" }, find],
    how: [how, find, join],
    contact: [email],
    account: [email],
    payment: [how, { label: l.terms, href: "/terms" }],
    privacy: [{ label: l.privacy, href: "/privacy" }, { label: l.terms, href: "/terms" }],
    examples: [find, request],
    emergency: [],
    bot: [email],
    notOffered: [{ label: l.services, href: "/services" }],
    thanks: [],
    hello: [],
  };
  const chips = topic === "emergency" ? [] : TOPICS.filter((x) => x !== topic).slice(0, topic === "hello" ? 8 : 4);
  return { reply: s[topic], links: links[topic], chips: [...chips] };
}

/** Best built-in answer for free text. `matched` is false when nothing on the site fits. */
export function answerText(message: string, locale: ChatLocale): ChatReply & { matched: boolean } {
  const s = chatText[locale];
  const done = (r: ChatReply) => ({ ...r, matched: true });
  if (isEmergency(message)) return done(answerTopic("emergency", locale));
  if (isNotOffered(message)) return done(answerTopic("notOffered", locale));

  const text = clean(message);
  const scores = (Object.keys(TOPIC_WORDS) as (keyof typeof TOPIC_WORDS)[])
    .map((topic) => [topic, count(text, TOPIC_WORDS[topic])] as const)
    .filter(([, n]) => n > 0);
  const has = (topic: Topic) => scores.some(([t]) => t === topic);
  const trade = matchTrade(message);

  if (has("bot")) return done(answerTopic("bot", locale));
  if (has("account")) return done(answerTopic("account", locale));
  if (has("join")) return done(answerTopic("join", locale));

  if (trade) {
    const name = tradeById(trade)?.name ?? tradeName(trade);
    // Start the request with their words only when they describe a job, not ask a question.
    const links = tradeLinks(trade, locale, !scores.length && message.trim().split(/\s+/).length >= 4 ? message.trim() : "");
    const chips = ["cost", "license", "areas"];
    if (has("license")) {
      const page = tradeById(trade);
      // Only say a license may apply where the site itself states one for the trade.
      const reply = page?.license
        ? locale === "en" ? `${page.license} Crafty doesn’t check licenses yet.` : fill(s.licenseTrade, name)
        : s.license;
      return done({ reply, links, chips: ["cost", "areas", "how"] });
    }
    if (has("cost")) return done({ reply: `${s.costTrade} ${s.cost}`, links, chips: ["license", "areas", "how"] });
    return done({ reply: fill(s.trade, name), links, chips });
  }

  const zip = message.match(/(?<!\d)\d{5}(?!\d)/)?.[0];
  if (zip) return done({ ...answerTopic("areas", locale), reply: inDFW(zip) ? s.zipIn : s.zipOut });
  const city = cities.find((c) => text.includes(` ${fold(c.name)} `));
  if (city) {
    const r = answerTopic("areas", locale);
    return done({ ...r, links: [{ label: city.name, href: `/locations/${city.slug}` }, ...r.links] });
  }

  // Ties go to the more specific topic; greetings and thanks only win on their own.
  const order: Topic[] = ["license", "contact", "examples", "cost", "payment", "privacy", "how", "areas", "services", "hire", "thanks", "hello"];
  const best = scores
    .filter(([t]) => t !== "thanks" && t !== "hello")
    .sort((a, b) => b[1] - a[1] || order.indexOf(a[0]) - order.indexOf(b[0]))[0] ?? scores[0];
  if (best) return done(answerTopic(best[0], locale));

  return { reply: s.fallback, links: answerTopic("hire", locale).links, chips: [...TOPICS], matched: false };
}
