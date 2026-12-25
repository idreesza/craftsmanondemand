// Master trade catalog for worker signup.
//
// Source: the CraftsmanOnDemand Trade List (93 trades in 12 groups), plus the
// Dec 2026 trade categories research (377 trades in 17 categories).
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

  // Added Dec 2026 from the Crafty trade categories research (377 trades). License hints are research notes, not legal advice.

  // Home, building and commercial
  t("drywall-patching-and-texture", "home", "Drywall patching and texture", "Parches y textura de drywall"),
  t("cabinet-painting-and-refinishing", "home", "Cabinet painting and refinishing", "Pintura y restauración de gabinetes"),
  t("wallpaper-hanging-and-removal", "home", "Wallpaper hanging and removal", "Instalación y retiro de papel tapiz"),
  t("door-repair-and-install", "home", "Door repair and install", "Reparación e instalación de puertas"),
  t("window-screen-repair-and-rescreening", "home", "Window screen repair and rescreening", "Reparación de mosquiteros"),
  t("blinds-shades-and-curtain-rods", "home", "Blinds, shades and curtain rods", "Persianas, cortinas y barras"),
  t("closet-systems-and-shelving", "home", "Closet systems and shelving", "Clósets y repisas"),
  t("caulking-weatherstripping-and-draft-sealing", "home", "Caulking, weatherstripping and draft sealing", "Sellado, burletes y corrientes de aire"),
  t("grab-bars-railings-and-ramps", "home", "Grab bars, railings and ramps (aging in place)", "Barras de apoyo, barandales y rampas"),
  t("childproofing", "home", "Childproofing", "Seguridad para niños en casa"),
  t("appliance-install", "home", "Appliance install", "Instalación de electrodomésticos"),
  t("garage-organization", "home", "Garage organization (shelving, ceiling racks, cabinets)", "Organización de garajes (repisas, racks, gabinetes)"),
  t("chimney-sweep-and-caps", "home", "Chimney sweep and caps", "Limpieza de chimeneas y tapas"),
  t("mailbox-and-house-number-install", "home", "Mailbox and house-number install", "Instalación de buzones y números de casa"),
  t("pet-door-install", "home", "Pet door install", "Instalación de puertas para mascotas"),
  t("custom-home-builder", "home", "Custom home builder", "Constructor de casas a la medida"),
  t("kitchen-and-bath-remodeler", "home", "Kitchen and bath remodeler", "Remodelación de cocinas y baños"),
  t("room-additions-and-garage-conversions", "home", "Room additions and garage conversions", "Ampliaciones y conversión de garajes"),
  t("framing-carpenter", "home", "Framing carpenter", "Carpintero de estructuras"),
  t("hardwood-floor-refinisher", "home", "Hardwood floor refinisher", "Restauración de pisos de madera"),
  t("foundation-repair", "home", "Foundation repair", "Reparación de cimientos"),
  t("stucco-and-plaster", "home", "Stucco and plaster", "Estuco y yeso"),
  t("pergolas-and-patio-covers", "home", "Pergolas and patio covers", "Pérgolas y techos de patio"),
  t("shed-and-tiny-home-builder", "home", "Shed and tiny-home builder", "Bodegas y casas pequeñas"),
  t("demolition", "home", "Demolition", "Demolición"),
  t("popcorn-ceiling-removal", "home", "Popcorn ceiling removal", "Retiro de techo de palomitas (popcorn)", "depends"),
  t("land-surveyor", "home", "Land surveyor", "Agrimensor", "required"),
  t("drafter-and-home-plan-designer", "home", "Drafter and home plan designer", "Dibujante y diseñador de planos de casas"),
  t("smart-thermostat-swaps", "home", "Smart thermostat swaps", "Cambio de termostatos inteligentes"),
  t("security-doors-and-window-bars", "home", "Security doors and window bars", "Puertas de seguridad y protecciones"),
  t("window-security-film", "home", "Window security film", "Película de seguridad para ventanas"),
  t("storm-shelters-and-safe-rooms", "home", "Storm shelters and safe rooms", "Refugios para tormentas y cuartos seguros"),
  t("smoke-and-co-detectors", "home", "Smoke and CO detectors", "Detectores de humo y monóxido"),
  t("office-furniture-and-cubicle-install", "home", "Office furniture and cubicle install", "Instalación de muebles de oficina y cubículos"),
  t("retail-store-fixtures-and-shelving", "home", "Retail store fixtures and shelving install (slatwall, gondolas, displays)", "Instalación de exhibidores y estantería para tiendas"),
  t("warehouse-racking-install", "home", "Warehouse racking install", "Instalación de racks de almacén"),
  t("trade-show-booth-setup", "home", "Trade show booth setup", "Montaje de stands para exposiciones"),
  t("commercial-and-automatic-door-repair", "home", "Commercial and automatic door repair", "Reparación de puertas comerciales y automáticas"),
  t("storefront-glass", "home", "Storefront glass", "Vidrio para fachadas comerciales"),
  t("rolling-steel-and-dock-door", "home", "Rolling steel and dock door repair", "Reparación de cortinas de acero y puertas de andén"),
  t("loading-dock-equipment-repair", "home", "Loading dock equipment repair", "Reparación de equipo de andén de carga"),
  t("forklift-and-pallet-jack-repair", "home", "Forklift and pallet jack repair", "Reparación de montacargas y patines"),
  t("restaurant-equipment-repair", "home", "Restaurant equipment repair", "Reparación de equipo de restaurante"),
  t("ice-machine-repair", "home", "Ice machine repair", "Reparación de máquinas de hielo", "required"),
  t("coffee-and-espresso-machine-repair", "home", "Coffee and espresso machine repair", "Reparación de cafeteras y máquinas de espresso"),
  t("vending-machine-repair", "home", "Vending machine repair", "Reparación de máquinas expendedoras"),
  t("commercial-laundry-machine-repair", "home", "Commercial laundry machine repair", "Reparación de lavadoras comerciales"),
  t("gym-and-fitness-equipment-repair", "home", "Gym and fitness equipment repair", "Reparación de equipo de gimnasio"),
  t("office-plant-care", "home", "Office plant care", "Cuidado de plantas de oficina"),
  t("parking-lot-striping-and-sealcoating", "home", "Parking lot striping and sealcoating", "Rayado y sellado de estacionamientos"),
  t("asphalt-patching", "home", "Asphalt patching", "Bacheo de asfalto"),
  t("apartment-make-ready-tech", "home", "Apartment make-ready tech", "Técnico de preparación de departamentos"),
  t("elevator-mechanic", "home", "Elevator mechanic", "Mecánico de elevadores", "required"),

  // Metal
  t("steel-buildings-carports-and-barns", "metal", "Steel buildings, carports and barns", "Edificios de acero, cocheras y graneros"),
  t("blacksmith-and-bladesmith", "metal", "Blacksmith and bladesmith", "Herrero y forjador de cuchillos"),
  t("metal-art-and-sculpture", "metal", "Metal art and sculpture", "Arte y escultura en metal"),

  // Licensed trades (Texas)
  t("water-heater-install-and-repair", "licensed", "Water heater install and repair", "Instalación y reparación de calentadores de agua", "required"),
  t("drain-cleaning-and-sewer-camera", "licensed", "Drain cleaning and sewer camera", "Destape de drenajes y cámara de drenaje", "required"),
  t("natural-gas-lines", "licensed", "Natural gas lines", "Líneas de gas natural", "required"),
  t("propane-lines-and-appliances", "licensed", "Propane (LP-gas) lines and appliances", "Líneas y aparatos de gas propano", "required"),
  t("water-softeners-and-filtration", "licensed", "Water softeners and filtration", "Suavizadores y filtros de agua", "required"),
  t("lighting-outlets-and-ceiling-fans", "licensed", "Lighting, outlets and ceiling fans", "Luces, contactos y ventiladores de techo", "required"),
  t("panel-upgrades-and-rewiring", "licensed", "Panel upgrades and rewiring", "Cambio de paneles y recableado", "required"),
  t("ev-charger-install", "licensed", "EV charger install", "Instalación de cargadores para autos eléctricos", "required"),
  t("standby-generator-install", "licensed", "Standby generator install", "Instalación de generadores de respaldo", "required"),
  t("mini-split-install", "licensed", "Mini-split install", "Instalación de minisplits", "required"),
  t("commercial-refrigeration-and-walk-in", "licensed", "Commercial refrigeration and walk-in coolers", "Refrigeración comercial y cuartos fríos", "required"),
  t("lawn-weed-control-and-fertilizing", "licensed", "Lawn weed control and fertilizing for hire", "Control de maleza y fertilización", "required"),
  t("mosquito-misting", "licensed", "Mosquito misting", "Fumigación de mosquitos", "required"),
  t("safe-opening-and-install", "licensed", "Safe opening and install", "Apertura e instalación de cajas fuertes", "required"),
  t("smart-and-keypad-locks", "licensed", "Smart and keypad locks", "Cerraduras inteligentes y de teclado", "required"),
  t("security-cameras", "licensed", "Security cameras", "Cámaras de seguridad", "required"),
  t("access-control-and-keycards", "licensed", "Access control and keycards", "Control de acceso y tarjetas", "required"),
  t("fire-extinguisher-service", "licensed", "Fire extinguisher service", "Servicio de extintores", "required"),
  t("fire-alarm-install-and-inspection", "licensed", "Fire alarm install and inspection", "Instalación e inspección de alarmas contra incendio", "required"),
  t("fire-sprinklers", "licensed", "Fire sprinklers", "Rociadores contra incendio", "required"),
  t("security-guards-and-event-security", "licensed", "Security guards and event security", "Guardias de seguridad y seguridad para eventos", "required"),
  t("private-investigator", "licensed", "Private investigator", "Investigador privado", "required"),

  // Outdoor
  t("sod-and-seeding", "outdoor", "Sod and seeding", "Pasto en rollo y siembra"),
  t("outdoor-kitchens-and-fire-pits", "outdoor", "Outdoor kitchens and fire pits", "Cocinas exteriores y fogatas"),
  t("artificial-turf", "outdoor", "Artificial turf", "Pasto artificial"),
  t("drainage-and-french-drains", "outdoor", "Drainage and French drains", "Drenaje y drenes franceses"),
  t("stump-grinding", "outdoor", "Stump grinding", "Triturado de tocones"),
  t("chainsaw-carving-and-tree-sculpture", "outdoor", "Chainsaw carving and tree sculpture", "Tallado con motosierra y escultura en árbol"),
  t("wildlife-and-critter-removal", "outdoor", "Wildlife and critter removal", "Retiro de animales silvestres", "depends"),
  t("landscape-lighting", "outdoor", "Landscape lighting", "Iluminación de jardín"),
  t("pool-equipment-repair", "outdoor", "Pool equipment repair (pumps, heaters, filters)", "Reparación de equipo de piscina (bombas, calentadores, filtros)"),
  t("pool-building-plastering-and-tile", "outdoor", "Pool building, plastering and tile", "Construcción, enyesado y azulejo de piscinas"),
  t("hot-tub-and-spa-repair", "outdoor", "Hot tub and spa repair", "Reparación de jacuzzis y spas"),
  t("fence-and-deck-staining", "outdoor", "Fence and deck staining", "Tinte de cercas y terrazas"),
  t("playset-and-trampoline-assembly", "outdoor", "Playset and trampoline assembly", "Armado de juegos infantiles y trampolines"),
  t("gardening-and-raised-beds", "outdoor", "Gardening and raised beds", "Jardinería y camas elevadas"),

  // Cleaning
  t("airbnb-turnover-cleaning", "cleaning", "Airbnb turnover cleaning", "Limpieza entre huéspedes de Airbnb"),
  t("roof-and-house-soft-washing", "cleaning", "Roof and house soft washing", "Lavado suave de techos y casas"),
  t("tile-and-grout-cleaning", "cleaning", "Tile and grout cleaning", "Limpieza de azulejo y juntas"),
  t("solar-panel-cleaning", "cleaning", "Solar panel cleaning", "Limpieza de paneles solares"),
  t("trash-can-cleaning", "cleaning", "Trash can cleaning", "Limpieza de botes de basura"),
  t("restaurant-hood-cleaning", "cleaning", "Restaurant hood cleaning", "Limpieza de campanas de restaurante"),
  t("fleet-and-truck-washing", "cleaning", "Fleet and truck washing", "Lavado de flotillas y camiones"),
  t("parking-lot-sweeping", "cleaning", "Parking lot sweeping", "Barrido de estacionamientos"),
  t("graffiti-removal", "cleaning", "Graffiti removal", "Retiro de grafiti"),
  t("hoarding-and-estate-cleanouts", "cleaning", "Hoarding and estate cleanouts", "Limpieza de acumulación y de herencias"),
  t("biohazard-and-trauma-cleanup", "cleaning", "Biohazard and trauma cleanup", "Limpieza de riesgos biológicos y escenas traumáticas", "depends"),
  t("water-damage-drying", "cleaning", "Water damage drying", "Secado por daños de agua"),
  t("fire-and-smoke-restoration", "cleaning", "Fire and smoke restoration", "Restauración por fuego y humo"),
  t("laundry-and-ironing-pickup", "cleaning", "Laundry and ironing pickup", "Recolección de ropa para lavar y planchar"),

  // Auto, boats and engines
  t("window-tint", "auto", "Window tint", "Polarizado de ventanas"),
  t("paintless-dent-repair", "auto", "Paintless dent repair", "Reparación de abolladuras sin pintura"),
  t("body-and-paint", "auto", "Body and paint", "Hojalatería y pintura"),
  t("auto-a-c-repair", "auto", "Auto A/C repair", "Reparación de aire acondicionado de autos", "depends"),
  t("diesel-and-truck-mechanic", "auto", "Diesel and truck mechanic", "Mecánico diésel y de camiones"),
  t("fleet-maintenance", "auto", "Fleet maintenance", "Mantenimiento de flotillas"),
  t("motorcycle-repair", "auto", "Motorcycle repair", "Reparación de motocicletas"),
  t("mobile-rv-repair", "auto", "Mobile RV repair", "Reparación de RV a domicilio"),
  t("boat-and-marine-repair", "auto", "Boat and marine repair", "Reparación de lanchas y motores marinos"),
  t("boat-detailing", "auto", "Boat detailing", "Detallado de lanchas"),
  t("small-engine-repair", "auto", "Small engine repair (mowers, generators, chainsaws)", "Reparación de motores pequeños (podadoras, generadores, motosierras)"),
  t("golf-cart-repair-and-customizing", "auto", "Golf cart repair and customizing", "Reparación y personalización de carritos de golf"),
  t("trailer-repair-and-hitch-install", "auto", "Trailer repair and hitch install", "Reparación de remolques e instalación de enganches"),
  t("car-and-boat-upholstery", "auto", "Car and boat upholstery", "Tapicería de autos y lanchas"),
  t("bicycle-and-e-bike-repair", "auto", "Bicycle and e-bike repair", "Reparación de bicicletas y bicis eléctricas"),
  t("car-key-programming-and-lockouts", "auto", "Car key programming and lockouts", "Programación de llaves de auto y aperturas", "required"),

  // Tech, networking and AV
  t("phone-screen-replacement", "tech", "Phone screen replacement (at your door)", "Cambio de pantalla de teléfono (a domicilio)"),
  t("phone-battery-replacement", "tech", "Phone battery replacement", "Cambio de batería de teléfono"),
  t("charging-port-speaker-and-camera", "tech", "Charging port, speaker and camera repair", "Reparación de puerto de carga, bocina y cámara"),
  t("water-damaged-phone-cleanup", "tech", "Water-damaged phone cleanup", "Limpieza de teléfonos mojados"),
  t("ipad-and-tablet-screen-repair", "tech", "iPad and tablet screen repair", "Reparación de pantalla de iPad y tabletas"),
  t("back-glass-repair", "tech", "Back glass repair", "Reparación de vidrio trasero"),
  t("new-phone-setup-and-data", "tech", "New phone setup and data transfer (old phone to new)", "Configuración de teléfono nuevo y paso de datos"),
  t("smartwatch-and-earbud-repair", "tech", "Smartwatch and earbud repair", "Reparación de relojes inteligentes y audífonos"),
  t("laptop-screen-and-keyboard-replacement", "tech", "Laptop screen and keyboard replacement", "Cambio de pantalla y teclado de laptop"),
  t("laptop-battery-and-charging-repair", "tech", "Laptop battery and charging repair", "Reparación de batería y carga de laptop"),
  t("virus-and-malware-removal", "tech", "Virus and malware removal", "Eliminación de virus y malware"),
  t("slow-computer-tune-ups", "tech", "Slow computer tune-ups", "Mantenimiento de computadoras lentas"),
  t("new-computer-setup-and-data", "tech", "New computer setup and data transfer", "Configuración de computadora nueva y paso de datos"),
  t("memory-and-ssd-upgrades", "tech", "Memory and SSD upgrades", "Mejoras de memoria y SSD"),
  t("custom-gaming-pc-builds", "tech", "Custom gaming PC builds", "Armado de PC gamer a la medida"),
  t("mac-repair-and-setup", "tech", "Mac repair and setup", "Reparación y configuración de Mac"),
  t("windows-and-software-installs", "tech", "Windows and software installs", "Instalación de Windows y programas"),
  t("printer-setup-and-repair", "tech", "Printer setup and repair", "Instalación y reparación de impresoras"),
  t("data-recovery", "tech", "Data recovery (hard drives, SSDs, phones, memory cards)", "Recuperación de datos (discos, SSD, teléfonos, memorias)"),
  t("backup-setup", "tech", "Backup setup (cloud and external drives)", "Configuración de respaldos (nube y discos externos)"),
  t("photo-and-video-digitizing", "tech", "Photo and video digitizing (VHS tapes, slides, film)", "Digitalización de fotos y videos (VHS, diapositivas, película)"),
  t("old-photo-restoration", "tech", "Old photo restoration", "Restauración de fotos antiguas"),
  t("secure-data-wiping-and-hard", "tech", "Secure data wiping and hard drive destruction", "Borrado seguro de datos y destrucción de discos"),
  t("account-and-email-recovery-help", "tech", "Account and email recovery help", "Ayuda para recuperar cuentas y correo"),
  t("tech-help-for-seniors", "tech", "Tech help for seniors (in-home lessons)", "Ayuda tecnológica para adultos mayores (clases en casa)"),
  t("one-on-one-tech-lessons", "tech", "One-on-one tech lessons (phone basics, video calls, apps)", "Clases de tecnología individuales (teléfono, videollamadas, apps)"),
  t("streaming-and-tv-setup", "tech", "Streaming and TV setup (apps, sound bars, remotes)", "Configuración de streaming y TV (apps, barras de sonido, controles)"),
  t("parental-controls-and-kids-device", "tech", "Parental controls and kids' device setup", "Control parental y equipos para niños"),
  t("baby-monitor-and-pet-camera", "tech", "Baby monitor and pet camera setup", "Configuración de monitores de bebé y cámaras de mascotas"),
  t("gaming-and-vr-setup", "tech", "Gaming and VR setup", "Configuración de videojuegos y realidad virtual"),
  t("home-office-and-desk-setup", "tech", "Home office and desk setup (monitors, docks, cable management)", "Oficina en casa y escritorio (monitores, docks, cables)"),
  t("tv-repair", "tech", "TV repair", "Reparación de televisores"),
  t("projector-repair", "tech", "Projector repair (lamps, boards, alignment)", "Reparación de proyectores"),
  t("game-console-repair", "tech", "Game console repair (HDMI ports, overheating)", "Reparación de consolas de videojuegos"),
  t("controller-repair", "tech", "Controller repair (stick drift, buttons)", "Reparación de controles (drift, botones)"),
  t("microsoldering-and-board-repair", "tech", "Microsoldering and board repair", "Microsoldadura y reparación de tarjetas"),
  t("camera-and-lens-repair", "tech", "Camera and lens repair", "Reparación de cámaras y lentes"),
  t("drone-repair", "tech", "Drone repair", "Reparación de drones"),
  t("audio-gear-and-amplifier-repair", "tech", "Audio gear and amplifier repair", "Reparación de equipo de audio y amplificadores"),
  t("turntables-and-vintage-electronics", "tech", "Turntables and vintage electronics", "Tocadiscos y electrónicos antiguos"),
  t("arcade-and-pinball-machine-repair", "tech", "Arcade and pinball machine repair", "Reparación de maquinitas y pinball"),
  t("hoverboard-and-electric-scooter-repair", "tech", "Hoverboard and electric scooter repair", "Reparación de hoverboards y scooters eléctricos"),
  t("3d-printer-repair", "tech", "3D printer repair", "Reparación de impresoras 3D"),
  t("electronics-battery-replacement", "tech", "Electronics battery replacement (tools, toys, handhelds)", "Cambio de baterías de electrónicos (herramientas, juguetes, consolas portátiles)"),
  t("office-computer-setups-and-moves", "tech", "Office computer setups and moves", "Instalación y mudanza de computadoras de oficina"),
  t("printer-and-copier-service", "tech", "Printer and copier service", "Servicio de impresoras y copiadoras"),
  t("website-and-google-listing-setup", "tech", "Website and Google listing setup", "Página web y perfil de Google"),
  t("business-email-and-social-media", "tech", "Business email and social media setup", "Correo de negocio y redes sociales"),
  t("security-checkups", "tech", "Security checkups (passwords, backups, phishing training)", "Revisión de seguridad (contraseñas, respaldos, phishing)"),
  t("tablet-and-kiosk-setup", "tech", "Tablet and kiosk setup (restaurants, shops, check-in desks)", "Tabletas y kioscos (restaurantes, tiendas, recepciones)"),
  t("e-waste-pickup-and-recycling", "tech", "E-waste pickup and recycling", "Recolección y reciclaje de electrónicos"),
  t("wi-fi-and-mesh-setup", "tech", "Wi-Fi and mesh setup (homes and offices)", "Wi-Fi y redes mesh (casas y oficinas)"),
  t("network-closet-and-rack-cleanup", "tech", "Network closet and rack cleanup", "Orden de cuartos y racks de red"),
  t("small-business-it-support", "tech", "Small-business IT support", "Soporte de TI para negocios pequeños"),
  t("projector-and-screen-install", "tech", "Projector and screen install", "Instalación de proyectores y pantallas"),
  t("conference-room-av-and-video", "tech", "Conference room AV and video-call setup", "Audio y video para salas de juntas"),
  t("av-networking", "tech", "AV networking (projectors and displays on the office network)", "Red de audio y video (proyectores y pantallas)"),
  t("whole-home-and-office-speakers", "tech", "Whole-home and office speakers", "Bocinas para casa y oficina"),
  t("digital-signage-and-menu-boards", "tech", "Digital signage and menu boards", "Pantallas digitales y menús"),
  t("commercial-tv-and-video-wall", "tech", "Commercial TV and video wall mounting", "Montaje de TVs comerciales y videowalls"),
  t("phone-systems-and-voip", "tech", "Phone systems and VoIP", "Conmutadores y telefonía VoIP"),
  t("point-of-sale-setup", "tech", "Point-of-sale (POS) setup", "Configuración de punto de venta (POS)"),
  t("tv-antenna-satellite-and-starlink", "tech", "TV antenna, satellite and Starlink install", "Antenas, satélite e instalación de Starlink"),
  t("fiber-splicing", "tech", "Fiber splicing", "Empalme de fibra óptica"),
  t("intercoms-and-doorbell-systems", "tech", "Intercoms and doorbell systems", "Intercomunicadores y timbres"),

  // Art, signs and custom making
  t("office-and-lobby-signs", "art", "Office and lobby signs (dimensional letters, acrylic, metal)", "Letreros de oficina y recepción"),
  t("lit-signs-and-channel-letters", "art", "Lit signs and channel letters", "Letreros luminosos y letras de canal", "required"),
  t("neon-and-led-sign-repair", "art", "Neon and LED sign repair", "Reparación de letreros de neón y LED", "required"),
  t("sign-install", "art", "Sign install (non-lit signs)", "Instalación de letreros (sin luz)"),
  t("window-graphics-and-vinyl-lettering", "art", "Window graphics and vinyl lettering", "Gráficos y rotulado de vinil para ventanas"),
  t("office-wall-graphics-and-wallpaper", "art", "Office wall graphics and wallpaper murals", "Gráficos de pared y murales de papel tapiz"),
  t("vehicle-lettering-and-fleet-graphics", "art", "Vehicle lettering and fleet graphics", "Rotulado de vehículos y flotillas"),
  t("banners-and-yard-signs", "art", "Banners and yard signs", "Lonas y letreros de jardín"),
  t("engraving-and-plaques", "art", "Engraving and plaques", "Grabado y placas"),
  t("ada-and-braille-signs", "art", "ADA and braille signs", "Letreros ADA y braille"),
  t("wayfinding-and-directory-signs", "art", "Wayfinding and directory signs", "Señalización y directorios"),
  t("real-estate-sign-posts", "art", "Real estate sign posts", "Postes para letreros de bienes raíces"),
  t("large-format-printing", "art", "Large-format printing", "Impresión de gran formato"),
  t("screen-printing-and-custom-apparel", "art", "Screen printing and custom apparel", "Serigrafía y ropa personalizada"),
  t("embroidery", "art", "Embroidery", "Bordado"),
  t("promo-products", "art", "Promo products", "Artículos promocionales"),
  t("epoxy-art", "art", "Epoxy art (river tables, art floors)", "Arte en resina epóxica (mesas río, pisos artísticos)"),
  t("furniture-refinishing-and-restoration", "art", "Furniture refinishing and restoration", "Restauración de muebles"),
  t("custom-drapery", "art", "Custom drapery", "Cortinas a la medida"),
  t("stained-glass", "art", "Stained glass", "Vitrales"),
  t("pottery-and-ceramics", "art", "Pottery and ceramics", "Cerámica y alfarería"),
  t("jewelry-making-and-repair", "art", "Jewelry making and repair", "Joyería y reparación de joyas"),
  t("watch-and-clock-repair", "art", "Watch and clock repair", "Reparación de relojes"),
  t("shoe-and-boot-repair", "art", "Shoe and boot repair", "Reparación de zapatos y botas"),
  t("calligrapher", "art", "Calligrapher", "Calígrafo"),
  t("graphic-and-logo-designer", "art", "Graphic and logo designer", "Diseñador gráfico y de logotipos"),
  t("interior-decorator-and-home-stager", "art", "Interior decorator and home stager", "Decorador de interiores y home staging"),
  t("picture-framing", "art", "Picture framing", "Enmarcado de cuadros"),
  t("ice-sculptor", "art", "Ice sculptor", "Escultor en hielo"),
  t("3d-printing-and-laser-cutting", "art", "3D printing and laser cutting", "Impresión 3D y corte láser"),
  t("knife-and-tool-sharpening", "art", "Knife and tool sharpening", "Afilado de cuchillos y herramientas"),
  t("instrument-repair-and-piano-tuning", "art", "Instrument repair and piano tuning", "Reparación de instrumentos y afinación de pianos"),
  t("rug-and-textile-repair", "art", "Rug and textile repair", "Reparación de tapetes y textiles"),

  // Moving and delivery
  t("moving-labor", "moving", "Moving labor (loading and unloading)", "Ayuda para cargar y descargar mudanzas"),
  t("safe-and-gun-safe-moving", "moving", "Safe and gun safe moving", "Mudanza de cajas fuertes y armeros"),
  t("hot-tub-and-heavy-item", "moving", "Hot tub and heavy item moving", "Mudanza de jacuzzis y artículos pesados"),
  t("office-relocation", "moving", "Office relocation", "Mudanza de oficinas"),
  t("storage-and-container-loading", "moving", "Storage and container loading", "Carga de bodegas y contenedores"),
  t("appliance-haul-away", "moving", "Appliance haul-away", "Retiro de electrodomésticos"),
  t("courier-and-same-day-delivery", "moving", "Courier and same-day delivery", "Mensajería y entregas el mismo día"),
  t("dumpster-and-roll-off-service", "moving", "Dumpster and roll-off service", "Servicio de contenedores de basura"),
  t("car-hauling", "moving", "Car hauling", "Transporte de autos", "depends"),
  t("hot-shot-trucking", "moving", "Hot shot trucking", "Transporte hot shot", "depends"),
  t("heavy-equipment-operator", "moving", "Heavy equipment operator (skid steer, excavator)", "Operador de maquinaria pesada (minicargador, excavadora)"),

  // Events
  t("live-band-and-musicians", "events", "Live band and musicians", "Banda en vivo y músicos"),
  t("mc-and-host", "events", "MC and host", "Maestro de ceremonias y anfitrión"),
  t("drone-operator", "events", "Drone operator", "Operador de dron", "depends"),
  t("photo-booth", "events", "Photo booth", "Cabina de fotos"),
  t("tent-and-stage-crew", "events", "Tent and stage crew", "Equipo de carpas y escenarios"),
  t("event-lighting-and-sound-tech", "events", "Event lighting and sound tech", "Técnico de luz y sonido para eventos"),
  t("balloon-decor", "events", "Balloon decor", "Decoración con globos"),
  t("florist", "events", "Florist", "Florista"),
  t("event-planner-and-decorator", "events", "Event planner and decorator", "Organizador y decorador de eventos"),
  t("mobile-bar", "events", "Mobile bar", "Barra móvil"),
  t("food-truck", "events", "Food truck", "Food truck"),
  t("cakes-and-desserts", "events", "Cakes and desserts", "Pasteles y postres"),
  t("face-painting-and-henna", "events", "Face painting and henna", "Pintacaritas y henna"),
  t("kids-entertainer", "events", "Kids entertainer (magician, clown)", "Animador infantil (mago, payaso)"),
  t("bounce-house-setup", "events", "Bounce house setup", "Instalación de brincolines"),
  t("wedding-officiant", "events", "Wedding officiant", "Oficiante de bodas"),
  t("valet-parking", "events", "Valet parking", "Valet parking"),
  t("karaoke-host", "events", "Karaoke host", "Anfitrión de karaoke"),

  // Beauty, fitness, lessons and services
  t("hairstylist", "personal", "Hairstylist", "Estilista", "required"),
  t("hair-braider", "personal", "Hair braider", "Trenzas"),
  t("nail-tech", "personal", "Nail tech", "Manicurista", "required"),
  t("eyelash-extensions", "personal", "Eyelash extensions", "Extensiones de pestañas", "required"),
  t("esthetician", "personal", "Esthetician", "Cosmetóloga facial (esteticista)", "required"),
  t("tattoo-artist", "personal", "Tattoo artist", "Tatuador", "required"),
  t("permanent-makeup", "personal", "Permanent makeup", "Maquillaje permanente", "required"),
  t("body-piercer", "personal", "Body piercer", "Perforador corporal (piercing)", "required"),
  t("personal-trainer", "personal", "Personal trainer", "Entrenador personal"),
  t("yoga-and-fitness-instructor", "personal", "Yoga and fitness instructor", "Instructor de yoga y ejercicio"),
  t("spray-tan", "personal", "Spray tan", "Bronceado en aerosol", "depends"),
  t("music-lessons", "personal", "Music lessons", "Clases de música"),
  t("tutoring", "personal", "Tutoring", "Tutorías"),
  t("language-lessons", "personal", "Language lessons", "Clases de idiomas"),
  t("driving-instructor", "personal", "Driving instructor", "Instructor de manejo", "required"),
  t("swim-instructor", "personal", "Swim instructor", "Instructor de natación"),
  t("cooking-and-baking-classes", "personal", "Cooking and baking classes", "Clases de cocina y repostería"),
  t("sewing-and-craft-classes", "personal", "Sewing and craft classes", "Clases de costura y manualidades"),
  t("mobile-notary-and-loan-signing", "personal", "Mobile notary and loan signing", "Notario móvil y firma de préstamos", "required"),
  t("process-server", "personal", "Process server", "Notificador judicial", "required"),
  t("interpreter", "personal", "Interpreter", "Intérprete", "required"),
  t("translator", "personal", "Translator", "Traductor"),
  t("auctioneer", "personal", "Auctioneer", "Subastador", "required"),
  t("estate-sale-organizer", "personal", "Estate sale organizer", "Organizador de ventas de herencias"),
  t("professional-organizer", "personal", "Professional organizer", "Organizador profesional"),
  t("senior-move-manager", "personal", "Senior move manager", "Asesor de mudanzas para adultos mayores"),
  t("errand-runner-and-personal-assistant", "personal", "Errand runner and personal assistant", "Mandados y asistente personal"),
  t("gunsmith", "personal", "Gunsmith", "Armero", "depends"),
  t("sewing-machine-repair", "personal", "Sewing machine repair", "Reparación de máquinas de coser"),

  // Pets
  t("dog-trainer", "pets", "Dog trainer", "Entrenador de perros"),
  t("pet-waste-removal", "pets", "Pet waste removal", "Limpieza de desechos de mascotas"),
  t("aquarium-setup-and-cleaning", "pets", "Aquarium setup and cleaning", "Instalación y limpieza de acuarios"),
  t("chicken-coop-and-animal-pen", "pets", "Chicken coop and animal pen builder", "Construcción de gallineros y corrales"),
  t("farrier", "pets", "Farrier (horseshoeing)", "Herrador de caballos"),
  t("pet-photographer", "pets", "Pet photographer", "Fotógrafo de mascotas"),
  t("bee-and-wasp-nest-removal", "pets", "Bee and wasp nest removal", "Retiro de panales de abejas y avispas", "depends"),
  t("mobile-vet", "pets", "Mobile vet", "Veterinario a domicilio", "required"),
];

export const tradeSlugs = new Set(trades.map((tr) => tr.slug));

export function tradeName(trade: Trade, locale: string): string {
  return locale === "es" ? trade.es : trade.en;
}
