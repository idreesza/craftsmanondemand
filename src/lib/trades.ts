// Master trade catalog for worker signup.
//
// Source: the CraftsmanOnDemand Trade List (93 trades in 12 groups).
// `license` is a hint for the UI only — Texas rules, written from general
// knowledge and not yet legally reviewed. Other states differ.
//   none     = no statewide license in Texas
//   depends  = depends on the work (e.g. moving for hire, drone work)
//   required = a state license is required in Texas
//
// Names are English + Spanish for now. Other launch languages fall back to
// English until professional translations are in.

export type LicenseHint = "none" | "depends" | "required";

export type TradeGroupId =
  | "home"
  | "metal"
  | "licensed"
  | "outdoor"
  | "moving"
  | "cleaning"
  | "tech"
  | "art"
  | "auto"
  | "events"
  | "personal"
  | "pets";

export interface Trade {
  slug: string;
  group: TradeGroupId;
  en: string;
  es: string;
  license: LicenseHint;
}

const t = (
  slug: string,
  group: TradeGroupId,
  en: string,
  es: string,
  license: LicenseHint = "none"
): Trade => ({ slug, group, en, es, license });

export const tradeGroups: TradeGroupId[] = [
  "home",
  "metal",
  "licensed",
  "outdoor",
  "moving",
  "cleaning",
  "tech",
  "art",
  "auto",
  "events",
  "personal",
  "pets",
];

export const trades: Trade[] = [
  // Home repair & build
  t("handyman", "home", "Handyman", "Reparaciones generales (handyman)"),
  t("carpenter", "home", "Carpenter", "Carpintero"),
  t("finish-carpenter", "home", "Finish / trim carpenter", "Carpintero de acabados"),
  t("cabinet-maker", "home", "Cabinet maker", "Ebanista / gabinetes"),
  t("drywall", "home", "Drywall installer & taper", "Instalador de drywall (tablaroca)"),
  t("painter", "home", "Painter (interior / exterior)", "Pintor (interior / exterior)"),
  t("flooring", "home", "Flooring installer", "Instalador de pisos"),
  t("tile-setter", "home", "Tile setter", "Instalador de azulejo"),
  t("mason", "home", "Mason / bricklayer", "Albañil / ladrillero"),
  t("concrete", "home", "Concrete finisher", "Acabados de concreto"),
  t("roofer", "home", "Roofer", "Techador"),
  t("gutters", "home", "Gutter installer", "Instalador de canaletas"),
  t("siding", "home", "Siding installer", "Instalador de revestimiento (siding)"),
  t("windows-doors", "home", "Window & door installer", "Instalador de ventanas y puertas"),
  t("glazier", "home", "Glazier", "Vidriero"),
  t("insulation", "home", "Insulation installer", "Instalador de aislamiento"),
  t("fence", "home", "Fence builder", "Constructor de cercas"),
  t("deck-pergola", "home", "Deck & pergola builder", "Constructor de terrazas y pérgolas"),
  t("garage-door", "home", "Garage door technician", "Técnico de puertas de garaje"),
  t("epoxy-floors", "home", "Epoxy floor installer", "Instalador de pisos epóxicos"),
  t("countertops", "home", "Countertop installer", "Instalador de encimeras"),
  t("appliance-repair", "home", "Appliance repair tech", "Técnico en reparación de electrodomésticos"),
  t("remodeler", "home", "Remodeler / general contractor", "Remodelador / contratista general"),

  // Metal & fabrication
  t("welder", "metal", "Welder", "Soldador"),
  t("metal-fabricator", "metal", "Metal fabricator", "Fabricante de metal"),
  t("ornamental-iron", "metal", "Ornamental ironworker", "Herrero ornamental"),

  // Licensed trades (Texas)
  t("plumber", "licensed", "Plumber", "Plomero", "required"),
  t("electrician", "licensed", "Electrician", "Electricista", "required"),
  t("hvac", "licensed", "HVAC technician", "Técnico de aire acondicionado (HVAC)", "required"),
  t("locksmith", "licensed", "Locksmith", "Cerrajero", "required"),
  t("alarm-installer", "licensed", "Security / alarm installer", "Instalador de alarmas y seguridad", "required"),
  t("pest-control", "licensed", "Pest control technician", "Técnico de control de plagas", "required"),
  t("irrigation", "licensed", "Irrigation / sprinkler tech", "Técnico de riego / aspersores", "required"),
  t("backflow", "licensed", "Backflow tester", "Probador de contraflujo", "required"),
  t("mold", "licensed", "Mold remediator", "Remediación de moho", "required"),
  t("septic", "licensed", "Septic installer / servicer", "Instalador / servicio de fosas sépticas", "required"),
  t("well-pump", "licensed", "Water well / pump installer", "Instalador de pozos / bombas de agua", "required"),
  t("home-inspector", "licensed", "Home inspector", "Inspector de viviendas", "required"),
  t("solar", "licensed", "Solar installer / retailer", "Instalador de paneles solares", "required"),

  // Outdoor & yard
  t("landscaper", "outdoor", "Landscaper", "Paisajista"),
  t("lawn-care", "outdoor", "Lawn care", "Cuidado de césped"),
  t("hardscaper", "outdoor", "Hardscaper", "Hardscape (adoquines y muros)"),
  t("tree-trimmer", "outdoor", "Tree trimmer / arborist", "Podador de árboles / arborista"),
  t("pressure-washer", "cleaning", "Pressure washer", "Lavado a presión"),
  t("office-cleaner", "cleaning", "Office & building cleaner", "Limpieza de oficinas y edificios"),
  t("garage-cleanout", "cleaning", "Garage cleanout & cleaning", "Limpieza y vaciado de garajes"),
  t("pool-tech", "outdoor", "Pool cleaner / tech", "Limpieza y técnico de piscinas"),
  t("window-cleaner", "cleaning", "Window cleaner", "Limpiador de ventanas"),
  t("holiday-lights", "outdoor", "Holiday light installer", "Instalador de luces navideñas"),

  // Moving & hauling
  t("mover", "moving", "Moving helper / mover", "Ayudante de mudanza", "depends"),
  t("packer", "moving", "Packer", "Empacador"),
  t("junk-removal", "moving", "Junk removal / hauler", "Retiro de basura y escombros"),
  t("furniture-assembly", "moving", "Furniture assembler", "Armado de muebles"),
  t("truck-delivery", "moving", "Truck delivery driver", "Repartidor con camioneta"),
  t("specialty-mover", "moving", "Piano / specialty mover", "Mudanza de pianos y artículos especiales"),
  t("tow-operator", "moving", "Tow operator", "Operador de grúa", "required"),

  // Cleaning
  t("house-cleaner", "cleaning", "House cleaner", "Limpieza de casas"),
  t("deep-cleaner", "cleaning", "Move-out / deep cleaner", "Limpieza profunda / de mudanza"),
  t("carpet-cleaner", "cleaning", "Carpet & upholstery cleaner", "Limpieza de alfombras y tapicería"),
  t("post-construction-cleaner", "cleaning", "Post-construction cleaner", "Limpieza post-construcción"),
  t("air-duct-cleaner", "cleaning", "Air duct cleaner", "Limpieza de ductos de aire"),

  // Tech & install
  t("tv-mounting", "tech", "TV mounter", "Instalación de televisores"),
  t("smart-home", "tech", "Smart home installer", "Instalador de casa inteligente"),
  t("home-theater", "tech", "Home theater / AV installer", "Instalador de cine en casa / audio y video"),
  t("network-cabling", "tech", "Network / low-voltage cabler", "Cableado de red / bajo voltaje"),
  t("computer-repair", "tech", "Computer repair", "Reparación de computadoras"),
  t("phone-repair", "tech", "Phone & tablet repair", "Reparación de teléfonos y tabletas"),
  t("electronics-repair", "tech", "Electronics repair (TVs, consoles, audio)", "Reparación de electrónicos"),

  // Art & creative
  t("muralist", "art", "Muralist", "Muralista"),
  t("graffiti-artist", "art", "Graffiti / street artist", "Artista de grafiti"),
  t("sign-painter", "art", "Sign painter / letterer", "Rotulista"),
  t("decorative-painter", "art", "Decorative / faux finish painter", "Pintor decorativo"),
  t("woodworker", "art", "Custom woodworker", "Carpintero artesanal"),
  t("upholsterer", "art", "Upholsterer", "Tapicero"),
  t("tailor", "art", "Tailor / seamstress", "Sastre / costurera"),
  t("leatherworker", "art", "Leatherworker", "Artesano del cuero"),
  t("photographer", "art", "Photographer", "Fotógrafo"),
  t("videographer", "art", "Videographer / drone operator", "Videógrafo / operador de dron", "depends"),

  // Auto
  t("mobile-mechanic", "auto", "Mobile mechanic", "Mecánico a domicilio"),
  t("auto-detailer", "auto", "Auto detailer", "Detallado de autos"),
  t("mobile-tire", "auto", "Mobile tire tech", "Llantero a domicilio"),
  t("windshield-repair", "auto", "Auto glass / windshield repair", "Vidrios de auto y parabrisas"),
  t("car-audio", "auto", "Car audio installer", "Instalador de audio para autos"),
  t("vehicle-wrap", "auto", "Vehicle wrap installer (vinyl car wraps)", "Instalador de vinil para autos (car wrap)"),

  // Events
  t("event-setup", "events", "Event setup crew", "Montaje de eventos"),
  t("bartender", "events", "Bartender", "Bartender", "depends"),
  t("dj", "events", "DJ", "DJ"),
  t("personal-chef", "events", "Personal chef / caterer", "Chef personal / banquetes", "depends"),

  // Personal care
  t("mobile-barber", "personal", "Mobile barber / hairstylist", "Barbero / estilista a domicilio", "required"),
  t("makeup-artist", "personal", "Makeup artist", "Maquillista", "depends"),
  t("massage-therapist", "personal", "Massage therapist", "Masajista", "required"),

  // Pets
  t("pet-sitter", "pets", "Dog walker / pet sitter", "Paseador / cuidador de mascotas"),
  t("pet-groomer", "pets", "Mobile pet groomer", "Peluquero de mascotas a domicilio"),
];

export const tradeSlugs = new Set(trades.map((tr) => tr.slug));

export function tradeName(trade: Trade, locale: string): string {
  return locale === "es" ? trade.es : trade.en;
}
