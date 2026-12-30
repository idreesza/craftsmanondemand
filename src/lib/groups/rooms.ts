// Worker group chats: one per trade group in each metro area. Towns outside a
// metro share a statewide chat for their trade. A chat is only a name
// ("movers.19100"), so nothing is created until someone writes in it.
import data from "./areas.json";

/** [key, name shown, signup trade slugs from src/lib/trades.ts] */
const GROUPS: [string, string, string][] = [
  ["handyman", "Handymen", "handyman childproofing pet-door-install mailbox-and-house-number-install grab-bars-railings-and-ramps caulking-weatherstripping-and-draft-sealing blinds-shades-and-curtain-rods window-screen-repair-and-rescreening smoke-and-co-detectors apartment-make-ready-tech furniture-assembly closet-systems-and-shelving garage-organization office-furniture-and-cubicle-install retail-store-fixtures-and-shelving warehouse-racking-install trade-show-booth-setup"],
  ["carpenters", "Carpenters & cabinet makers", "carpenter finish-carpenter cabinet-maker framing-carpenter woodworker furniture-refinishing-and-restoration"],
  ["painters", "Painters & drywall", "painter drywall drywall-patching-and-texture cabinet-painting-and-refinishing wallpaper-hanging-and-removal popcorn-ceiling-removal stucco-and-plaster decorative-painter"],
  ["flooring", "Flooring & tile", "flooring tile-setter epoxy-floors countertops hardwood-floor-refinisher"],
  ["builders", "Builders & remodelers", "remodeler custom-home-builder kitchen-and-bath-remodeler room-additions-and-garage-conversions foundation-repair shed-and-tiny-home-builder demolition land-surveyor drafter-and-home-plan-designer home-inspector pergolas-and-patio-covers storm-shelters-and-safe-rooms"],
  ["concrete", "Concrete, masonry & asphalt", "concrete mason hardscaper parking-lot-striping-and-sealcoating asphalt-patching"],
  ["roofing", "Roofing, gutters & siding", "roofer gutters siding insulation chimney-sweep-and-caps"],
  ["windows-doors", "Windows, doors & glass", "windows-doors glazier door-repair-and-install security-doors-and-window-bars window-security-film commercial-and-automatic-door-repair storefront-glass rolling-steel-and-dock-door"],
  ["fence-deck", "Fence & deck builders", "fence deck-pergola fence-and-deck-staining"],
  ["garage-door", "Garage door techs", "garage-door"],
  ["appliance", "Appliance & equipment repair", "appliance-repair appliance-install loading-dock-equipment-repair forklift-and-pallet-jack-repair restaurant-equipment-repair coffee-and-espresso-machine-repair vending-machine-repair commercial-laundry-machine-repair gym-and-fitness-equipment-repair elevator-mechanic"],
  ["welders", "Welders & metal workers", "welder metal-fabricator ornamental-iron steel-buildings-carports-and-barns blacksmith-and-bladesmith metal-art-and-sculpture"],
  ["plumbers", "Plumbers", "plumber water-heater-install-and-repair drain-cleaning-and-sewer-camera natural-gas-lines propane-lines-and-appliances water-softeners-and-filtration backflow septic well-pump irrigation"],
  ["electricians", "Electricians & solar", "electrician lighting-outlets-and-ceiling-fans panel-upgrades-and-rewiring ev-charger-install standby-generator-install solar smart-thermostat-swaps"],
  ["hvac", "HVAC & refrigeration", "hvac mini-split-install commercial-refrigeration-and-walk-in ice-machine-repair air-duct-cleaner"],
  ["locksmiths", "Locksmiths", "locksmith safe-opening-and-install smart-and-keypad-locks car-key-programming-and-lockouts"],
  ["security", "Alarms, cameras & fire safety", "alarm-installer security-cameras access-control-and-keycards fire-extinguisher-service fire-alarm-install-and-inspection fire-sprinklers security-guards-and-event-security private-investigator"],
  ["pest", "Pest & wildlife control", "pest-control mosquito-misting wildlife-and-critter-removal bee-and-wasp-nest-removal"],
  ["yard", "Lawn, landscaping & trees", "landscaper lawn-care tree-trimmer holiday-lights sod-and-seeding outdoor-kitchens-and-fire-pits artificial-turf drainage-and-french-drains stump-grinding chainsaw-carving-and-tree-sculpture landscape-lighting playset-and-trampoline-assembly gardening-and-raised-beds lawn-weed-control-and-fertilizing office-plant-care"],
  ["pools", "Pool & spa", "pool-tech pool-equipment-repair pool-building-plastering-and-tile hot-tub-and-spa-repair"],
  ["cleaners", "Cleaners & restoration", "pressure-washer office-cleaner garage-cleanout window-cleaner house-cleaner deep-cleaner carpet-cleaner post-construction-cleaner airbnb-turnover-cleaning roof-and-house-soft-washing tile-and-grout-cleaning solar-panel-cleaning trash-can-cleaning restaurant-hood-cleaning fleet-and-truck-washing parking-lot-sweeping graffiti-removal biohazard-and-trauma-cleanup water-damage-drying fire-and-smoke-restoration laundry-and-ironing-pickup mold"],
  ["movers", "Movers", "mover packer specialty-mover moving-labor safe-and-gun-safe-moving hot-tub-and-heavy-item office-relocation storage-and-container-loading"],
  ["hauling", "Junk removal & hauling", "junk-removal appliance-haul-away dumpster-and-roll-off-service hoarding-and-estate-cleanouts e-waste-pickup-and-recycling"],
  ["drivers", "Towing, delivery & drivers", "tow-operator truck-delivery courier-and-same-day-delivery car-hauling hot-shot-trucking heavy-equipment-operator"],
  ["mechanics", "Mechanics (auto, boat & engine)", "mobile-mechanic mobile-tire auto-a-c-repair diesel-and-truck-mechanic fleet-maintenance motorcycle-repair mobile-rv-repair boat-and-marine-repair small-engine-repair golf-cart-repair-and-customizing trailer-repair-and-hitch-install bicycle-and-e-bike-repair"],
  ["detailing", "Detailing, tint, glass & body", "auto-detailer windshield-repair car-audio vehicle-wrap window-tint paintless-dent-repair body-and-paint boat-detailing car-and-boat-upholstery"],
  ["devices", "Phone, computer & electronics repair", "computer-repair phone-repair electronics-repair phone-screen-replacement phone-battery-replacement charging-port-speaker-and-camera water-damaged-phone-cleanup ipad-and-tablet-screen-repair back-glass-repair new-phone-setup-and-data smartwatch-and-earbud-repair laptop-screen-and-keyboard-replacement laptop-battery-and-charging-repair virus-and-malware-removal slow-computer-tune-ups new-computer-setup-and-data memory-and-ssd-upgrades custom-gaming-pc-builds mac-repair-and-setup windows-and-software-installs printer-setup-and-repair data-recovery backup-setup photo-and-video-digitizing old-photo-restoration secure-data-wiping-and-hard account-and-email-recovery-help tech-help-for-seniors one-on-one-tech-lessons parental-controls-and-kids-device tv-repair projector-repair game-console-repair controller-repair microsoldering-and-board-repair camera-and-lens-repair drone-repair audio-gear-and-amplifier-repair turntables-and-vintage-electronics arcade-and-pinball-machine-repair hoverboard-and-electric-scooter-repair 3d-printer-repair electronics-battery-replacement printer-and-copier-service website-and-google-listing-setup business-email-and-social-media security-checkups"],
  ["networking", "Networking, AV & TV mounting", "tv-mounting smart-home home-theater network-cabling streaming-and-tv-setup baby-monitor-and-pet-camera gaming-and-vr-setup home-office-and-desk-setup office-computer-setups-and-moves tablet-and-kiosk-setup wi-fi-and-mesh-setup network-closet-and-rack-cleanup small-business-it-support projector-and-screen-install conference-room-av-and-video av-networking whole-home-and-office-speakers digital-signage-and-menu-boards commercial-tv-and-video-wall phone-systems-and-voip point-of-sale-setup tv-antenna-satellite-and-starlink fiber-splicing intercoms-and-doorbell-systems"],
  ["signs", "Signs, print & branding", "sign-painter office-and-lobby-signs lit-signs-and-channel-letters neon-and-led-sign-repair sign-install window-graphics-and-vinyl-lettering office-wall-graphics-and-wallpaper vehicle-lettering-and-fleet-graphics banners-and-yard-signs engraving-and-plaques ada-and-braille-signs wayfinding-and-directory-signs real-estate-sign-posts large-format-printing screen-printing-and-custom-apparel promo-products graphic-and-logo-designer"],
  ["makers", "Artists & makers", "muralist graffiti-artist upholsterer tailor leatherworker embroidery epoxy-art custom-drapery stained-glass pottery-and-ceramics jewelry-making-and-repair watch-and-clock-repair shoe-and-boot-repair calligrapher interior-decorator-and-home-stager picture-framing ice-sculptor 3d-printing-and-laser-cutting knife-and-tool-sharpening instrument-repair-and-piano-tuning rug-and-textile-repair sewing-machine-repair"],
  ["events", "Events & entertainment", "event-setup dj personal-chef photographer videographer live-band-and-musicians mc-and-host drone-operator photo-booth tent-and-stage-crew event-lighting-and-sound-tech balloon-decor florist event-planner-and-decorator food-truck cakes-and-desserts face-painting-and-henna kids-entertainer bounce-house-setup wedding-officiant valet-parking karaoke-host"],
  ["beauty", "Barbers, hair & beauty", "mobile-barber makeup-artist massage-therapist hairstylist hair-braider nail-tech eyelash-extensions esthetician spray-tan"],
  ["lessons", "Lessons & fitness", "personal-trainer yoga-and-fitness-instructor music-lessons tutoring language-lessons driving-instructor swim-instructor cooking-and-baking-classes sewing-and-craft-classes"],
  ["pets", "Pet care", "pet-sitter pet-groomer dog-trainer pet-waste-removal aquarium-setup-and-cleaning chicken-coop-and-animal-pen farrier pet-photographer mobile-vet"],
  ["other", "Other skills", "mobile-notary-and-loan-signing process-server interpreter translator auctioneer estate-sale-organizer professional-organizer senior-move-manager errand-runner-and-personal-assistant"],
];

export const GROUP_LIST = GROUPS.map(([key, name]) => ({ key, name }));
const GROUP_NAME = new Map(GROUPS.map(([key, name]) => [key, name]));
export const GROUP_OF_TRADE = new Map(GROUPS.flatMap(([key, , slugs]) => slugs.split(" ").map((s) => [s, key] as const)));

const AREAS = data.areas as unknown as Record<string, [string, string]>;
const PREFIXES = data.prefixes as Record<string, string>;
const STATES = data.stateNames as Record<string, string>;
const AREA_OF_ZIP = new Map<string, string>();
for (const [area, [, zips]] of Object.entries(AREAS)) for (const zip of zips.split(" ")) AREA_OF_ZIP.set(zip, area);

/** A metro code ("19100") or, outside any metro, a state code ("TX"). Null for a ZIP that isn't a US one. */
export function areaForZip(zip: string): string | null {
  if (!/^\d{5}$/.test(zip)) return null;
  return AREA_OF_ZIP.get(zip) ?? PREFIXES[zip.slice(0, 3)] ?? null;
}

export function areaName(area: string): string {
  return AREAS[area]?.[0] ?? (STATES[area] ? `${STATES[area]} (statewide)` : area);
}

export type Room = { id: string; group: string; area: string; name: string };

export function room(id: string): Room | null {
  const [group, area, extra] = id.split(".");
  const groupName = GROUP_NAME.get(group);
  if (!groupName || !area || extra !== undefined || !(AREAS[area] || STATES[area])) return null;
  return { id, group, area, name: `${groupName}, ${areaName(area)}` };
}

/** The chats a worker belongs to: one per trade group they signed up with, in their own area. */
export function roomsFor(zip: string, tradeSlugs: string[]): Room[] {
  const area = areaForZip(zip);
  if (!area) return [];
  // A worker who only described their own talent goes to "Other skills".
  const groups = tradeSlugs.length ? tradeSlugs.map((s) => GROUP_OF_TRADE.get(s) ?? "other") : ["other"];
  return [...new Set(groups)].map((g) => room(`${g}.${area}`)!);
}

export const RULES: [string, string][] = [
  ["Be respectful", "No insults, threats or attacks on anyone, including for where they're from, their faith, sex or age."],
  ["Don't trouble anyone", "No rude talk, picking on someone or bothering them again and again."],
  ["No cursing", "Keep the language clean, even when a job went badly."],
  ["Nothing 18+ or 21+", "No sexual content, alcohol, tobacco, drugs, gambling or weapons."],
  ["Disagree about the work, not the person", "If it gets heated, stop replying. Report the message instead of arguing."],
  ["Keep it about the work", "Share tips, tools, suppliers and what you've learned on jobs."],
  ["No ads or spam", "Don't sell, recruit for other apps or repeat the same post."],
  ["Keep private details out", "No phone numbers, emails or links, and don't name or accuse a customer or another worker."],
  ["Set your own prices", "Don't agree on rates with other workers. That can break the law."],
];
export const RULES_AFTER = "An automated AI watcher may also read messages and flag cursing or rude talk, even if nobody reports it. It only flags: a person decides who is locked out. It also takes unnamed notes on what workers find good or bad, to improve the site. You can report a post or a person. A post that 3 workers report is hidden. We can remove any post, and lock anyone who breaks these rules out of group chats.";

export const REPORT_REASONS: [string, string][] = [
  ["cursing", "Cursing"],
  ["adult", "18+ or 21+ content"],
  ["rude", "Rude talk or troubling someone"],
  ["spam", "Ads or spam"],
  ["other", "Something else"],
];
