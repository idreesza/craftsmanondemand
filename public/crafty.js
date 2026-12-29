/* Crafty (CraftsmanOnDemand) site script. Plain JS, no build step.
   Each page sets <body data-page="..."> and gets its own init below.

   BACKEND: the three forms post JSON to the endpoints in CONFIG.
   They are empty in this preview, so nothing is sent anywhere and the
   page says so. Before going live, point each one at a real backend
   (for example a serverless function that saves to the database and
   sends the confirmation email through Resend). See README.md. */
{
const CONFIG = {
  signupEndpoint: '',   // worker signup  -> POST {name, accountType, trade, otherSkill, zip, phone, email, language}
  requestEndpoint: '/api/leads'   // set to '/api/leads' once these pages live inside the Next.js app; homeowner job request (also used as the waitlist outside DFW) -> POST {trade, description, zip, when, date, name, phone, email, contact, pro, inServiceArea}
};

/* ---------- Data ---------- */
/* Trades grouped into 17 categories (filters on the homepage and Find a pro).
   From the Crafty trade categories research (377 trades), plus four broad trades kept from the first list.
   Optional fields 4-6: license kind (license = Texas state license, federal, check = depends on the job),
   who issues it, and a short note. These are research notes, not legal advice; Crafty checks no license yet. */
const CATEGORIES = [
  ["home", "Home repair & handyman"],
  ["build", "Building & remodeling"],
  ["systems", "Plumbing, electrical & HVAC"],
  ["outdoor", "Outdoor, yard & pools"],
  ["cleaning", "Cleaning & restoration"],
  ["auto", "Auto, boats & engines"],
  ["electronics", "Phones, computers & electronics"],
  ["network", "Networking, AV & office tech"],
  ["security", "Locks, security & fire safety"],
  ["business", "Office & commercial services"],
  ["signs", "Signs, print & branding"],
  ["moving", "Moving, hauling & delivery"],
  ["events", "Events & entertainment"],
  ["creative", "Art & custom making"],
  ["beauty", "Beauty & personal care"],
  ["pets", "Pets & animals"],
  ["lessons", "Lessons & other services"]
];
const TRADES = [
  ["handyman", "Handyman (small repairs, odd jobs)", "home"],
  ["tv-mounting", "TV, mirror and art mounting", "home"],
  ["assembly", "Furniture assembly", "home"],
  ["drywall-patching-and-texture", "Drywall patching and texture", "home"],
  ["painting", "Interior painting", "home"],
  ["exterior-painting", "Exterior painting", "home"],
  ["cabinet-painting-and-refinishing", "Cabinet painting and refinishing", "home"],
  ["wallpaper-hanging-and-removal", "Wallpaper hanging and removal", "home"],
  ["door-repair-and-install", "Door repair and install", "home"],
  ["window-screen-repair-and-rescreening", "Window screen repair and rescreening", "home"],
  ["blinds-shades-and-curtain-rods", "Blinds, shades and curtain rods", "home"],
  ["closet-systems-and-shelving", "Closet systems and shelving", "home"],
  ["caulking-weatherstripping-and-draft-sealing", "Caulking, weatherstripping and draft sealing", "home"],
  ["grab-bars-railings-and-ramps", "Grab bars, railings and ramps (aging in place)", "home"],
  ["childproofing", "Childproofing", "home"],
  ["appliance-install", "Appliance install", "home", "", "", "gas hookups need a plumber or propane license"],
  ["appliance", "Appliance repair", "home", "federal", "EPA 608 card to handle refrigerant", ""],
  ["garage-door", "Garage door repair and openers", "home"],
  ["garage-organization", "Garage organization (shelving, ceiling racks, cabinets)", "home"],
  ["gutters", "Gutter cleaning and repair", "home"],
  ["chimney-sweep-and-caps", "Chimney sweep and caps", "home"],
  ["holiday-and-permanent-light-install", "Holiday and permanent light install", "home"],
  ["mailbox-and-house-number-install", "Mailbox and house-number install", "home"],
  ["pet-door-install", "Pet door install", "home"],
  ["builder", "General contractor and remodeler", "build", "", "", "no state license; many cities require registration"],
  ["custom-home-builder", "Custom home builder", "build"],
  ["kitchen-and-bath-remodeler", "Kitchen and bath remodeler", "build"],
  ["room-additions-and-garage-conversions", "Room additions and garage conversions", "build"],
  ["framing-carpenter", "Framing carpenter", "build"],
  ["finish-and-trim-carpenter", "Finish and trim carpenter", "build"],
  ["cabinet-maker-and-installer", "Cabinet maker and installer", "build"],
  ["countertop-fabricator-and-installer", "Countertop fabricator and installer", "build"],
  ["drywall", "Drywall hanger and finisher", "build"],
  ["flooring", "Flooring installer (LVP, hardwood, carpet)", "build"],
  ["hardwood-floor-refinisher", "Hardwood floor refinisher", "build"],
  ["tile", "Tile setter", "build"],
  ["epoxy", "Epoxy floor coatings (garages, metallic floors, shops)", "build"],
  ["concrete", "Concrete (driveways, patios, stamped and stained)", "build"],
  ["foundation-repair", "Foundation repair", "build"],
  ["mason", "Mason (brick, block, stone)", "build"],
  ["stucco-and-plaster", "Stucco and plaster", "build"],
  ["roofing", "Roofer", "build", "", "", "no state license; a voluntary roofing license exists"],
  ["siding-installer", "Siding installer", "build"],
  ["window-and-door-installer", "Window and door installer", "build"],
  ["glazier", "Glazier (shower doors, mirrors, glass)", "build"],
  ["insulation", "Insulation (blown-in, spray foam)", "build"],
  ["deck", "Deck and porch builder", "build"],
  ["pergolas-and-patio-covers", "Pergolas and patio covers", "build"],
  ["fence", "Fence builder", "build"],
  ["welding", "Welder and metal fabricator", "build"],
  ["ornamental-iron-and-security-doors", "Ornamental iron and security doors", "build"],
  ["steel-buildings-carports-and-barns", "Steel buildings, carports and barns", "build"],
  ["shed-and-tiny-home-builder", "Shed and tiny-home builder", "build"],
  ["demolition", "Demolition", "build"],
  ["popcorn-ceiling-removal", "Popcorn ceiling removal", "build", "check", "test for asbestos first; asbestos removal needs a DSHS license", ""],
  ["home-inspector", "Home inspector", "build", "license", "Texas Real Estate Commission (TREC)", ""],
  ["land-surveyor", "Land surveyor", "build", "license", "Texas Board of Professional Engineers and Land Surveyors", ""],
  ["drafter-and-home-plan-designer", "Drafter and home plan designer", "build", "", "", "most houses need no license; architects are licensed separately"],
  ["carpentry", "Carpentry", "build"],
  ["plumbing", "Plumber", "systems", "license", "Texas State Board of Plumbing Examiners (TSBPE)", ""],
  ["water-heater-install-and-repair", "Water heater install and repair", "systems", "license", "TSBPE", ""],
  ["drain-cleaning-and-sewer-camera", "Drain cleaning and sewer camera", "systems", "license", "TSBPE drain cleaner registration", ""],
  ["natural-gas-lines", "Natural gas lines", "systems", "license", "TSBPE (plumber with gas endorsement)", ""],
  ["propane-lines-and-appliances", "Propane (LP-gas) lines and appliances", "systems", "license", "Railroad Commission of Texas LP-gas license", ""],
  ["water-softeners-and-filtration", "Water softeners and filtration", "systems", "license", "TSBPE water treatment specialist", ""],
  ["backflow-testing", "Backflow testing", "systems", "license", "TCEQ", ""],
  ["septic-install-and-repair", "Septic install and repair", "systems", "license", "TCEQ on-site sewage license", ""],
  ["water-well-and-pump", "Water well and pump", "systems", "license", "TDLR", ""],
  ["electrical", "Electrician", "systems", "license", "TDLR", ""],
  ["lighting-outlets-and-ceiling-fans", "Lighting, outlets and ceiling fans", "systems", "license", "TDLR electrician", ""],
  ["panel-upgrades-and-rewiring", "Panel upgrades and rewiring", "systems", "license", "TDLR", ""],
  ["ev-charger-install", "EV charger install", "systems", "license", "TDLR electrician", ""],
  ["standby-generator-install", "Standby generator install", "systems", "license", "TDLR electrician; the propane side needs the Railroad Commission license", ""],
  ["solar-install", "Solar install", "systems", "license", "electrical work by a TDLR electrician; residential solar sellers register with TDLR", ""],
  ["hvac", "HVAC repair and install", "systems", "license", "TDLR air conditioning and refrigeration", ""],
  ["mini-split-install", "Mini-split install", "systems", "license", "TDLR air conditioning and refrigeration", ""],
  ["commercial-refrigeration-and-walk-in", "Commercial refrigeration and walk-in coolers", "systems", "license", "TDLR air conditioning and refrigeration", ""],
  ["smart-thermostat-swaps", "Smart thermostat swaps", "systems", "", "", "simple swaps; new wiring is electrical work"],
  ["lawn", "Lawn mowing and edging", "outdoor"],
  ["landscaping", "Landscaping and design", "outdoor"],
  ["sod-and-seeding", "Sod and seeding", "outdoor"],
  ["hardscaping", "Hardscaping (pavers, retaining walls)", "outdoor"],
  ["outdoor-kitchens-and-fire-pits", "Outdoor kitchens and fire pits", "outdoor"],
  ["artificial-turf", "Artificial turf", "outdoor"],
  ["drainage-and-french-drains", "Drainage and French drains", "outdoor"],
  ["tree", "Tree trimming and removal", "outdoor"],
  ["stump-grinding", "Stump grinding", "outdoor"],
  ["chainsaw-carving-and-tree-sculpture", "Chainsaw carving and tree sculpture", "outdoor"],
  ["sprinkler-and-irrigation", "Sprinkler and irrigation", "outdoor", "license", "TCEQ licensed irrigator", ""],
  ["lawn-weed-control-and-fertilizing", "Lawn weed control and fertilizing for hire", "outdoor", "license", "Texas Department of Agriculture pest control license", ""],
  ["pest-control", "Pest control (bugs, termites, rodents)", "outdoor", "license", "Texas Department of Agriculture", ""],
  ["mosquito-misting", "Mosquito misting", "outdoor", "license", "Texas Department of Agriculture", ""],
  ["wildlife-and-critter-removal", "Wildlife and critter removal", "outdoor", "check", "depends on the animal", ""],
  ["landscape-lighting", "Landscape lighting", "outdoor"],
  ["pool", "Pool cleaning", "outdoor"],
  ["pool-equipment-repair", "Pool equipment repair (pumps, heaters, filters)", "outdoor"],
  ["pool-building-plastering-and-tile", "Pool building, plastering and tile", "outdoor"],
  ["hot-tub-and-spa-repair", "Hot tub and spa repair", "outdoor"],
  ["fence-and-deck-staining", "Fence and deck staining", "outdoor"],
  ["playset-and-trampoline-assembly", "Playset and trampoline assembly", "outdoor"],
  ["gardening-and-raised-beds", "Gardening and raised beds", "outdoor"],
  ["cleaning", "House cleaning", "cleaning"],
  ["deep-and-move-out-cleaning", "Deep and move-out cleaning", "cleaning"],
  ["airbnb-turnover-cleaning", "Airbnb turnover cleaning", "cleaning"],
  ["building-cleaning", "Office and commercial janitorial", "cleaning"],
  ["post-construction-and-building-cleaning", "Post-construction and building cleaning", "cleaning"],
  ["pressure-washing", "Pressure washing (driveways, garages, buildings)", "cleaning"],
  ["roof-and-house-soft-washing", "Roof and house soft washing", "cleaning"],
  ["garage-cleaning", "Garage cleaning and cleanouts", "cleaning"],
  ["window-cleaning", "Window cleaning (homes, storefronts, high-rise)", "cleaning"],
  ["carpet-cleaning", "Carpet and upholstery cleaning", "cleaning"],
  ["tile-and-grout-cleaning", "Tile and grout cleaning", "cleaning"],
  ["duct-cleaning", "Air duct and dryer vent cleaning", "cleaning"],
  ["solar-panel-cleaning", "Solar panel cleaning", "cleaning"],
  ["trash-can-cleaning", "Trash can cleaning", "cleaning"],
  ["restaurant-hood-cleaning", "Restaurant hood cleaning", "cleaning", "", "", "city fire codes apply"],
  ["fleet-and-truck-washing", "Fleet and truck washing", "cleaning"],
  ["parking-lot-sweeping", "Parking lot sweeping", "cleaning"],
  ["graffiti-removal", "Graffiti removal", "cleaning"],
  ["hoarding-and-estate-cleanouts", "Hoarding and estate cleanouts", "cleaning"],
  ["biohazard-and-trauma-cleanup", "Biohazard and trauma cleanup", "cleaning", "check", "medical waste rules", ""],
  ["water-damage-drying", "Water damage drying", "cleaning"],
  ["mold-remediation", "Mold remediation", "cleaning", "license", "TDLR for jobs over 25 square feet", ""],
  ["fire-and-smoke-restoration", "Fire and smoke restoration", "cleaning"],
  ["laundry-and-ironing-pickup", "Laundry and ironing pickup", "cleaning"],
  ["mobile-mechanic", "Mobile mechanic", "auto"],
  ["auto-glass", "Auto glass replacement and chip repair", "auto"],
  ["vehicle-wraps", "Vinyl wraps and paint protection film", "auto"],
  ["window-tint", "Window tint", "auto"],
  ["auto-detailing", "Detailing and ceramic coating", "auto"],
  ["paintless-dent-repair", "Paintless dent repair", "auto"],
  ["body-and-paint", "Body and paint", "auto"],
  ["mobile-tire", "Mobile tire service", "auto"],
  ["car-audio", "Car audio, remote start and dash cams", "auto"],
  ["auto-a-c-repair", "Auto A/C repair", "auto", "federal", "EPA 609 card", ""],
  ["diesel-and-truck-mechanic", "Diesel and truck mechanic", "auto"],
  ["fleet-maintenance", "Fleet maintenance", "auto"],
  ["motorcycle-repair", "Motorcycle repair", "auto"],
  ["mobile-rv-repair", "Mobile RV repair", "auto"],
  ["boat-and-marine-repair", "Boat and marine repair", "auto"],
  ["boat-detailing", "Boat detailing", "auto"],
  ["small-engine-repair", "Small engine repair (mowers, generators, chainsaws)", "auto"],
  ["golf-cart-repair-and-customizing", "Golf cart repair and customizing", "auto"],
  ["trailer-repair-and-hitch-install", "Trailer repair and hitch install", "auto"],
  ["car-and-boat-upholstery", "Car and boat upholstery", "auto"],
  ["bicycle-and-e-bike-repair", "Bicycle and e-bike repair", "auto"],
  ["towing", "Towing and roadside", "auto", "license", "TDLR", ""],
  ["car-key-programming-and-lockouts", "Car key programming and lockouts", "auto", "license", "Texas DPS locksmith license", ""],
  ["phone-screen-replacement", "Phone screen replacement (at your door)", "electronics"],
  ["phone-battery-replacement", "Phone battery replacement", "electronics"],
  ["charging-port-speaker-and-camera", "Charging port, speaker and camera repair", "electronics"],
  ["water-damaged-phone-cleanup", "Water-damaged phone cleanup", "electronics"],
  ["ipad-and-tablet-screen-repair", "iPad and tablet screen repair", "electronics"],
  ["back-glass-repair", "Back glass repair", "electronics"],
  ["new-phone-setup-and-data", "New phone setup and data transfer (old phone to new)", "electronics"],
  ["smartwatch-and-earbud-repair", "Smartwatch and earbud repair", "electronics"],
  ["computer-repair", "On-site computer repair", "electronics"],
  ["laptop-screen-and-keyboard-replacement", "Laptop screen and keyboard replacement", "electronics"],
  ["laptop-battery-and-charging-repair", "Laptop battery and charging repair", "electronics"],
  ["virus-and-malware-removal", "Virus and malware removal", "electronics"],
  ["slow-computer-tune-ups", "Slow computer tune-ups", "electronics"],
  ["new-computer-setup-and-data", "New computer setup and data transfer", "electronics"],
  ["memory-and-ssd-upgrades", "Memory and SSD upgrades", "electronics"],
  ["custom-gaming-pc-builds", "Custom gaming PC builds", "electronics"],
  ["mac-repair-and-setup", "Mac repair and setup", "electronics"],
  ["windows-and-software-installs", "Windows and software installs", "electronics"],
  ["printer-setup-and-repair", "Printer setup and repair", "electronics"],
  ["data-recovery", "Data recovery (hard drives, SSDs, phones, memory cards)", "electronics"],
  ["backup-setup", "Backup setup (cloud and external drives)", "electronics"],
  ["photo-and-video-digitizing", "Photo and video digitizing (VHS tapes, slides, film)", "electronics"],
  ["old-photo-restoration", "Old photo restoration", "electronics"],
  ["secure-data-wiping-and-hard", "Secure data wiping and hard drive destruction", "electronics"],
  ["account-and-email-recovery-help", "Account and email recovery help", "electronics", "", "", "for the owner’s own accounts"],
  ["tech-help-for-seniors", "Tech help for seniors (in-home lessons)", "electronics"],
  ["one-on-one-tech-lessons", "One-on-one tech lessons (phone basics, video calls, apps)", "electronics"],
  ["smart-home", "Smart-home setup (doorbells, speakers, thermostats, lights)", "electronics"],
  ["streaming-and-tv-setup", "Streaming and TV setup (apps, sound bars, remotes)", "electronics"],
  ["parental-controls-and-kids-device", "Parental controls and kids’ device setup", "electronics"],
  ["baby-monitor-and-pet-camera", "Baby monitor and pet camera setup", "electronics"],
  ["gaming-and-vr-setup", "Gaming and VR setup", "electronics"],
  ["home-office-and-desk-setup", "Home office and desk setup (monitors, docks, cable management)", "electronics"],
  ["tv-repair", "TV repair", "electronics"],
  ["projector-repair", "Projector repair (lamps, boards, alignment)", "electronics"],
  ["game-console-repair", "Game console repair (HDMI ports, overheating)", "electronics"],
  ["controller-repair", "Controller repair (stick drift, buttons)", "electronics"],
  ["microsoldering-and-board-repair", "Microsoldering and board repair", "electronics"],
  ["camera-and-lens-repair", "Camera and lens repair", "electronics"],
  ["drone-repair", "Drone repair", "electronics"],
  ["audio-gear-and-amplifier-repair", "Audio gear and amplifier repair", "electronics"],
  ["turntables-and-vintage-electronics", "Turntables and vintage electronics", "electronics"],
  ["arcade-and-pinball-machine-repair", "Arcade and pinball machine repair", "electronics"],
  ["hoverboard-and-electric-scooter-repair", "Hoverboard and electric scooter repair", "electronics"],
  ["3d-printer-repair", "3D printer repair", "electronics"],
  ["electronics-battery-replacement", "Electronics battery replacement (tools, toys, handhelds)", "electronics"],
  ["office-computer-setups-and-moves", "Office computer setups and moves", "electronics"],
  ["printer-and-copier-service", "Printer and copier service", "electronics"],
  ["website-and-google-listing-setup", "Website and Google listing setup", "electronics"],
  ["business-email-and-social-media", "Business email and social media setup", "electronics"],
  ["security-checkups", "Security checkups (passwords, backups, phishing training)", "electronics"],
  ["tablet-and-kiosk-setup", "Tablet and kiosk setup (restaurants, shops, check-in desks)", "electronics"],
  ["e-waste-pickup-and-recycling", "E-waste pickup and recycling", "electronics"],
  ["phone-repair", "Phone and tablet repair", "electronics"],
  ["electronics-repair", "Electronics repair", "electronics"],
  ["wi-fi-and-mesh-setup", "Wi-Fi and mesh setup (homes and offices)", "network"],
  ["network-cabling", "Network cabling (Cat6 and fiber runs)", "network"],
  ["network-closet-and-rack-cleanup", "Network closet and rack cleanup", "network"],
  ["small-business-it-support", "Small-business IT support", "network"],
  ["projector-and-screen-install", "Projector and screen install", "network"],
  ["conference-room-av-and-video", "Conference room AV and video-call setup", "network"],
  ["av-networking", "AV networking (projectors and displays on the office network)", "network"],
  ["home-theater-install", "Home theater install", "network"],
  ["whole-home-and-office-speakers", "Whole-home and office speakers", "network"],
  ["digital-signage-and-menu-boards", "Digital signage and menu boards", "network"],
  ["commercial-tv-and-video-wall", "Commercial TV and video wall mounting", "network"],
  ["phone-systems-and-voip", "Phone systems and VoIP", "network"],
  ["point-of-sale-setup", "Point-of-sale (POS) setup", "network"],
  ["tv-antenna-satellite-and-starlink", "TV antenna, satellite and Starlink install", "network"],
  ["fiber-splicing", "Fiber splicing", "network"],
  ["intercoms-and-doorbell-systems", "Intercoms and doorbell systems", "network"],
  ["locksmith", "Locksmith (lockouts, rekeying)", "security", "license", "Texas DPS Private Security", ""],
  ["safe-opening-and-install", "Safe opening and install", "security", "license", "Texas DPS locksmith license", ""],
  ["smart-and-keypad-locks", "Smart and keypad locks", "security", "license", "Texas DPS when it is locksmith work", ""],
  ["security-cameras", "Security cameras", "security", "license", "Texas DPS alarm license when it is a security system", ""],
  ["alarm-systems", "Alarm systems", "security", "license", "Texas DPS", ""],
  ["access-control-and-keycards", "Access control and keycards", "security", "license", "Texas DPS", ""],
  ["security-doors-and-window-bars", "Security doors and window bars", "security"],
  ["window-security-film", "Window security film", "security"],
  ["storm-shelters-and-safe-rooms", "Storm shelters and safe rooms", "security"],
  ["smoke-and-co-detectors", "Smoke and CO detectors", "security", "", "", "hardwired ones need an electrician"],
  ["fire-extinguisher-service", "Fire extinguisher service", "security", "license", "State Fire Marshal’s Office", ""],
  ["fire-alarm-install-and-inspection", "Fire alarm install and inspection", "security", "license", "State Fire Marshal’s Office", ""],
  ["fire-sprinklers", "Fire sprinklers", "security", "license", "State Fire Marshal’s Office", ""],
  ["security-guards-and-event-security", "Security guards and event security", "security", "license", "Texas DPS", ""],
  ["private-investigator", "Private investigator", "security", "license", "Texas DPS", ""],
  ["office-furniture-and-cubicle-install", "Office furniture and cubicle install", "business"],
  ["retail-store-fixtures-and-shelving", "Retail store fixtures and shelving install (slatwall, gondolas, displays)", "business"],
  ["warehouse-racking-install", "Warehouse racking install", "business"],
  ["trade-show-booth-setup", "Trade show booth setup", "business"],
  ["commercial-and-automatic-door-repair", "Commercial and automatic door repair", "business"],
  ["storefront-glass", "Storefront glass", "business"],
  ["rolling-steel-and-dock-door", "Rolling steel and dock door repair", "business"],
  ["loading-dock-equipment-repair", "Loading dock equipment repair", "business"],
  ["forklift-and-pallet-jack-repair", "Forklift and pallet jack repair", "business"],
  ["restaurant-equipment-repair", "Restaurant equipment repair", "business"],
  ["ice-machine-repair", "Ice machine repair", "business", "license", "TDLR air conditioning and refrigeration", ""],
  ["coffee-and-espresso-machine-repair", "Coffee and espresso machine repair", "business"],
  ["vending-machine-repair", "Vending machine repair", "business"],
  ["commercial-laundry-machine-repair", "Commercial laundry machine repair", "business"],
  ["gym-and-fitness-equipment-repair", "Gym and fitness equipment repair", "business"],
  ["office-plant-care", "Office plant care", "business"],
  ["parking-lot-striping-and-sealcoating", "Parking lot striping and sealcoating", "business"],
  ["asphalt-patching", "Asphalt patching", "business"],
  ["apartment-make-ready-tech", "Apartment make-ready tech", "business"],
  ["elevator-mechanic", "Elevator mechanic", "business", "license", "TDLR", ""],
  ["office-and-lobby-signs", "Office and lobby signs (dimensional letters, acrylic, metal)", "signs"],
  ["lit-signs-and-channel-letters", "Lit signs and channel letters", "signs", "license", "TDLR electrical sign license for the wiring", ""],
  ["neon-and-led-sign-repair", "Neon and LED sign repair", "signs", "license", "TDLR electrical sign license", ""],
  ["sign-install", "Sign install (non-lit signs)", "signs"],
  ["window-graphics-and-vinyl-lettering", "Window graphics and vinyl lettering", "signs"],
  ["office-wall-graphics-and-wallpaper", "Office wall graphics and wallpaper murals", "signs"],
  ["vehicle-lettering-and-fleet-graphics", "Vehicle lettering and fleet graphics", "signs"],
  ["banners-and-yard-signs", "Banners and yard signs", "signs"],
  ["sign-painting", "Hand-painted signs and gold leaf", "signs"],
  ["engraving-and-plaques", "Engraving and plaques", "signs"],
  ["ada-and-braille-signs", "ADA and braille signs", "signs"],
  ["wayfinding-and-directory-signs", "Wayfinding and directory signs", "signs"],
  ["real-estate-sign-posts", "Real estate sign posts", "signs"],
  ["large-format-printing", "Large-format printing", "signs"],
  ["screen-printing-and-custom-apparel", "Screen printing and custom apparel", "signs"],
  ["embroidery", "Embroidery", "signs"],
  ["promo-products", "Promo products", "signs"],
  ["moving", "Movers", "moving", "license", "TxDMV registration for household moves for hire; labor-only help needs none", ""],
  ["moving-labor", "Moving labor (loading and unloading)", "moving"],
  ["packing-and-unpacking", "Packing and unpacking", "moving"],
  ["junk", "Junk removal", "moving"],
  ["furniture-and-marketplace-delivery", "Furniture and marketplace delivery", "moving"],
  ["piano-moving", "Piano moving", "moving"],
  ["safe-and-gun-safe-moving", "Safe and gun safe moving", "moving"],
  ["hot-tub-and-heavy-item", "Hot tub and heavy item moving", "moving"],
  ["office-relocation", "Office relocation", "moving"],
  ["storage-and-container-loading", "Storage and container loading", "moving"],
  ["appliance-haul-away", "Appliance haul-away", "moving"],
  ["courier-and-same-day-delivery", "Courier and same-day delivery", "moving"],
  ["dumpster-and-roll-off-service", "Dumpster and roll-off service", "moving"],
  ["car-hauling", "Car hauling", "moving", "federal", "USDOT authority for trips across state lines", ""],
  ["hot-shot-trucking", "Hot shot trucking", "moving", "federal", "USDOT; a CDL for heavy loads", ""],
  ["heavy-equipment-operator", "Heavy equipment operator (skid steer, excavator)", "moving"],
  ["dj", "DJ", "events"],
  ["live-band-and-musicians", "Live band and musicians", "events"],
  ["mc-and-host", "MC and host", "events"],
  ["event-photographer", "Event photographer", "events"],
  ["videographer", "Videographer", "events"],
  ["drone-operator", "Drone operator", "events", "federal", "FAA Part 107 for paid flying", ""],
  ["photo-booth", "Photo booth", "events"],
  ["event-setup-and-teardown", "Event setup and teardown", "events"],
  ["tent-and-stage-crew", "Tent and stage crew", "events"],
  ["event-lighting-and-sound-tech", "Event lighting and sound tech", "events"],
  ["balloon-decor", "Balloon decor", "events"],
  ["florist", "Florist", "events"],
  ["event-planner-and-decorator", "Event planner and decorator", "events"],
  ["catering", "Private chef and caterer", "events", "check", "food handler card and local health permits", ""],
  ["food-truck", "Food truck", "events", "", "", "city permits"],
  ["cakes-and-desserts", "Cakes and desserts", "events", "", "", "Texas cottage food rules"],
  ["face-painting-and-henna", "Face painting and henna", "events"],
  ["kids-entertainer", "Kids entertainer (magician, clown)", "events"],
  ["bounce-house-setup", "Bounce house setup", "events"],
  ["wedding-officiant", "Wedding officiant", "events"],
  ["valet-parking", "Valet parking", "events"],
  ["karaoke-host", "Karaoke host", "events"],
  ["murals", "Muralist", "creative"],
  ["graffiti-artist", "Graffiti artist (commissioned walls, garage doors, shopfronts)", "creative"],
  ["epoxy-art", "Epoxy art (river tables, art floors)", "creative"],
  ["woodworking", "Custom woodworker", "creative"],
  ["furniture-refinishing-and-restoration", "Furniture refinishing and restoration", "creative"],
  ["upholstery", "Upholsterer", "creative"],
  ["tailoring", "Tailor and alterations", "creative"],
  ["custom-drapery", "Custom drapery", "creative"],
  ["leatherworker", "Leatherworker", "creative"],
  ["blacksmith-and-bladesmith", "Blacksmith and bladesmith", "creative"],
  ["metal-art-and-sculpture", "Metal art and sculpture", "creative"],
  ["stained-glass", "Stained glass", "creative"],
  ["pottery-and-ceramics", "Pottery and ceramics", "creative"],
  ["jewelry-making-and-repair", "Jewelry making and repair", "creative"],
  ["watch-and-clock-repair", "Watch and clock repair", "creative"],
  ["shoe-and-boot-repair", "Shoe and boot repair", "creative"],
  ["calligrapher", "Calligrapher", "creative"],
  ["graphic-and-logo-designer", "Graphic and logo designer", "creative"],
  ["interior-decorator-and-home-stager", "Interior decorator and home stager", "creative"],
  ["picture-framing", "Picture framing", "creative"],
  ["ice-sculptor", "Ice sculptor", "creative"],
  ["3d-printing-and-laser-cutting", "3D printing and laser cutting", "creative"],
  ["faux-finishes-and-venetian-plaster", "Faux finishes and Venetian plaster", "creative"],
  ["knife-and-tool-sharpening", "Knife and tool sharpening", "creative"],
  ["instrument-repair-and-piano-tuning", "Instrument repair and piano tuning", "creative"],
  ["rug-and-textile-repair", "Rug and textile repair", "creative"],
  ["photography", "Photography", "creative"],
  ["barber", "Mobile barber", "beauty", "license", "TDLR", ""],
  ["hairstylist", "Hairstylist", "beauty", "license", "TDLR cosmetology", ""],
  ["hair-braider", "Hair braider", "beauty", "", "", "Texas dropped the braiding license in 2019"],
  ["makeup", "Makeup artist", "beauty", "check", "usually a TDLR esthetician license", ""],
  ["nail-tech", "Nail tech", "beauty", "license", "TDLR", ""],
  ["eyelash-extensions", "Eyelash extensions", "beauty", "license", "TDLR", ""],
  ["esthetician", "Esthetician", "beauty", "license", "TDLR", ""],
  ["massage-therapist", "Massage therapist", "beauty", "license", "TDLR", ""],
  ["personal-trainer", "Personal trainer", "beauty"],
  ["yoga-and-fitness-instructor", "Yoga and fitness instructor", "beauty"],
  ["spray-tan", "Spray tan", "beauty", "check", "", ""],
  ["dog-walker", "Dog walker", "pets"],
  ["pet-sitting", "Pet sitter", "pets"],
  ["pet-grooming", "Mobile groomer", "pets"],
  ["dog-trainer", "Dog trainer", "pets"],
  ["pet-waste-removal", "Pet waste removal", "pets"],
  ["aquarium-setup-and-cleaning", "Aquarium setup and cleaning", "pets"],
  ["chicken-coop-and-animal-pen", "Chicken coop and animal pen builder", "pets"],
  ["farrier", "Farrier (horseshoeing)", "pets"],
  ["pet-photographer", "Pet photographer", "pets"],
  ["bee-and-wasp-nest-removal", "Bee and wasp nest removal", "pets", "check", "Texas Department of Agriculture rules", ""],
  ["mobile-vet", "Mobile vet", "pets", "license", "Texas Board of Veterinary Medical Examiners", ""],
  ["music-lessons", "Music lessons", "lessons"],
  ["tutoring", "Tutoring", "lessons"],
  ["language-lessons", "Language lessons", "lessons"],
  ["driving-instructor", "Driving instructor", "lessons", "license", "TDLR", ""],
  ["swim-instructor", "Swim instructor", "lessons"],
  ["cooking-and-baking-classes", "Cooking and baking classes", "lessons"],
  ["sewing-and-craft-classes", "Sewing and craft classes", "lessons"],
  ["mobile-notary-and-loan-signing", "Mobile notary and loan signing", "lessons", "license", "Texas Secretary of State notary commission", ""],
  ["process-server", "Process server", "lessons", "license", "Judicial Branch Certification Commission", ""],
  ["interpreter", "Interpreter", "lessons", "license", "court interpreters by the Judicial Branch Certification Commission; sign language by state certification", ""],
  ["translator", "Translator", "lessons"],
  ["auctioneer", "Auctioneer", "lessons", "license", "TDLR", ""],
  ["estate-sale-organizer", "Estate sale organizer", "lessons"],
  ["professional-organizer", "Professional organizer", "lessons"],
  ["senior-move-manager", "Senior move manager", "lessons"],
  ["errand-runner-and-personal-assistant", "Errand runner and personal assistant", "lessons"],
  ["sewing-machine-repair", "Sewing machine repair", "lessons"],
  ["other","Other skill","other"]
];
/* One plain line per category: what kinds of jobs belong there. */
const CAT_DESC = {
  "all": "Every kind of pro on Crafty, in 17 categories. Pick one to narrow it down, or describe your problem below.",
  "home": "Small repairs and installs around the house: handyman jobs, mounting, painting, doors, garage doors, gutters and appliances.",
  "build": "Bigger projects: remodels, carpentry, floors, tile, concrete, roofs, fences, decks, welding and inspections.",
  "systems": "Plumbing, gas, electrical, HVAC, solar and water systems. Most of this work needs a Texas license.",
  "outdoor": "Lawns, landscaping, trees, sprinklers, pest control, pools and hot tubs.",
  "cleaning": "Homes, Airbnbs, offices and buildings, plus pressure washing, carpets, ducts, cleanouts and damage restoration.",
  "auto": "Cars, trucks, boats and engines: mobile mechanics, glass, wraps, tint, detailing, tires, towing and small engines.",
  "electronics": "Phone, tablet and computer repair at your door, data recovery, tech help and electronics repair.",
  "network": "Wi-Fi, network cabling, home theater, office AV, phone systems and point-of-sale setup.",
  "security": "Locksmiths, cameras, alarms, access control, safes and fire safety. Much of this needs a Texas license.",
  "business": "Work for offices, shops, restaurants and warehouses: fixtures, racking, commercial doors and equipment repair.",
  "signs": "Office and lit signs, window graphics, vehicle lettering, banners, printing, embroidery and engraving.",
  "moving": "Movers, moving labor, packing, junk removal, deliveries, heavy items and hauling.",
  "events": "Parties and events: DJs, bands, photographers, setup crews, decor, chefs and entertainers.",
  "creative": "Murals, custom woodwork, upholstery, tailoring, metal art, jewelry, framing and other custom-made work.",
  "beauty": "Mobile barbers, hair, nails, makeup, massage and fitness. Most beauty work needs a Texas license.",
  "pets": "Dog walking, pet sitting, grooming, training, aquariums and animal care.",
  "lessons": "Lessons and tutoring, notaries, translators, organizers, errands and other services."
};
const catOf = id => (TRADES.find(t => t[0] === id) || [,,'other'])[2];
const catName = id => (CATEGORIES.find(c => c[0] === id) || [,'Other'])[1];
const tradeName = id => (TRADES.find(t => t[0] === id) || [,'Other skill'])[1];

/* Sample profiles. Every one is an example, shown as such, until real workers join.
   No ratings or review counts: nobody has reviews yet. */
const PROS = [
  {id:'marcus', name:'Marcus T.', trade:'plumbing', area:'Dallas, TX', extras:['handyman'], photo:true, idv:false, lic:false, kind:'independent', free:true,  langs:['English','Español'],
   bio:'Reliable local plumber. Clear pricing. Honest work.', photos:['Under-sink repair','Water heater hookup','New faucet install']},
  {id:'james',  name:'James L.',  trade:'electrical', area:'Dallas, TX', extras:[], photo:true, idv:false, lic:false, kind:'independent', free:false, langs:['English'],
   bio:'Lighting, outlets and ceiling fans. Clean, careful work.', photos:['Panel tidy-up','Outlet replacement','Light fixture install']},
  {id:'tony',   name:'Tony R.',   trade:'carpentry', area:'Dallas, TX', extras:['painting','drywall'], photo:true, idv:false, lic:false, kind:'independent', free:true,  langs:['English','Español'],
   bio:'Carpentry, repairs and renovations.', ba:[{job:'Door frame repair', before:'Split, rotted frame', after:'New trim, painted'}], photos:['Trim and molding','Custom shelving','Door frame repair']},
  {id:'maria',  name:'Maria G.',  trade:'painting', area:'Fort Worth, TX', extras:['drywall'], photo:true, idv:false, lic:false, kind:'independent', free:true, langs:['Español','English'],
   bio:'Interior and exterior painting. Neat and on time.', ba:[{job:'Living room repaint', before:'Faded, scuffed walls', after:'Fresh two-tone paint'}], photos:['Living room repaint','Cabinet refresh','Exterior trim']},
  {id:'ahmed',  name:'Ahmed K.',  trade:'handyman', area:'Arlington, TX', extras:['painting','carpentry'], photo:true, idv:false, lic:false, kind:'independent', free:false, langs:['English','العربية'],
   bio:'TV mounting, furniture assembly and small home repairs.', photos:['TV wall mount','Shelf install','Furniture assembly']},
  {id:'luis',   name:'Luis & Sons Moving', trade:'moving', area:'Irving, TX', extras:['cleaning'], photo:true, idv:false, lic:false, kind:'company', free:true, langs:['Español','English'],
   bio:'Two- and three-person crews for local moves and heavy items.', photos:['Truck loading','Furniture wrap','Apartment move']},
  {id:'linh',   name:'Linh N.',   trade:'tile', area:'Garland, TX', extras:['flooring'], photo:true, idv:false, lic:false, kind:'independent', free:false, langs:['Tiếng Việt','English'],
   bio:'Tile, backsplashes and floor repairs.', photos:['Kitchen backsplash','Shower tile','Grout repair']},
  {id:'dee',    name:'Dee W.',    trade:'locksmith', area:'Plano, TX', extras:[], photo:false, idv:false, lic:false, kind:'independent', free:true, langs:['English'],
   bio:'Lockouts, rekeys and new locks.', photos:['Deadbolt install','Rekey service','Smart lock setup']},
  {id:'rafael', name:'Rafael M.', trade:'mobile-mechanic', area:'Garland, TX', extras:['auto-glass'], photo:true, idv:false, lic:false, kind:'independent', free:true, langs:['Español','English'],
   bio:'Brakes, batteries and diagnostics at your driveway.', ba:[{job:'Windshield replacement', before:'Cracked windshield', after:'New glass'}], photos:['Brake job','Battery swap','Engine diagnostics']},
  {id:'kevin', name:'Kevin T.', trade:'phone-repair', area:'Richardson, TX', extras:['computer-repair','electronics-repair'], photo:true, idv:false, lic:false, kind:'independent', free:false, langs:['Tiếng Việt','English'],
   bio:'Cracked screens, batteries and charging ports, done at your door.', photos:['iPhone screen','Tablet battery','Laptop keyboard']},
  {id:'sparkle', name:'Bright Space Cleaning', trade:'building-cleaning', area:'Dallas, TX', extras:['pressure-washing','garage-cleaning'], photo:true, idv:false, lic:false, kind:'company', free:true, langs:['English','Español'],
   bio:'Offices, garages and driveways, from weekly cleaning to one-time jobs.', pano:[{job:'Office floor deep clean', before:'Office before cleaning', after:'Office after cleaning'}], ba:[{job:'Driveway pressure wash', before:'Stained concrete', after:'Clean driveway'},{job:'Garage cleanout', before:'Packed garage', after:'Swept and organized'}], photos:['Office floor','Pressure-washed driveway','Garage cleanout']},
];
const proById = id => PROS.find(p => p.id === id);
/* Trades that need a state license in Texas: verification asks for a license number for these. */
const LICENSED = ['electrical','plumbing','hvac','locksmith'];
/* Search rules:
   - Profiles without a profile photo are kept but hidden from homeowner search.
   - Main-trade matches come first, then workers who list the trade as an extra.
   - Within each group, verified workers ($10 badge) rank higher. */
const rank = l => l.filter(p => p.photo).sort((a, b) => (b.idv - a.idv));
const prosFor = (t, list = PROS) => !t || t === 'all' ? rank(list) :
  [...rank(list.filter(p => p.trade === t)), ...rank(list.filter(p => p.trade !== t && p.extras.includes(t)))];

/* Plain-words job description -> likely trade (simple keyword match, no AI). */
const KEYWORDS = {
  plumbing:['leak','leaking','faucet','toilet','drain','pipe','water heater','sink','clog','clogged','shower valve','plumb'],
  electrical:['outlet','light','lights','wiring','breaker','switch','ceiling fan','electric','electrical','power'],
  handyman:['shelf','shelves','hang','handyman','small repair','blinds','odd jobs'],
  painting:['paint','painting','repaint','stain'],
  carpentry:['wood','trim','cabinet','carpentry','door frame'],
  hvac:['ac','a/c','air conditioning','air conditioner','heat','heater','furnace','thermostat','hvac'],
  flooring:['floor','floors','laminate','hardwood','vinyl plank'],
  tile:['tile','backsplash','grout'],
  roofing:['roof','shingle','shingles','roof leak'],
  drywall:['drywall','sheetrock','hole in the wall','hole in wall','patch'],
  deck:['deck','pergola','patio cover'],
  builder:['remodel','renovation','addition','build','builder','contractor','kitchen remodel','bathroom remodel'],
  fence:['fence','fencing','gate'],
  concrete:['concrete','concrete driveway','slab','sidewalk'],
  epoxy:['epoxy','garage floor','coating'],
  'garage-door':['garage door','garage opener','door opener','garage spring'],
  appliance:['washer','dryer','fridge','refrigerator','dishwasher','oven','stove','appliance'],
  locksmith:['lock','locked out','key','keys','rekey','deadbolt'],
  welding:['weld','welding','welder','metal gate','railing'],
  landscaping:['yard','landscaping','sprinkler','mulch','plants'],
  lawn:['lawn','mow','mowing','grass','edging'],
  tree:['tree','trees','stump','branch','limb'],
  pool:['pool','hot tub','spa'],
  gutters:['gutter','gutters','downspout'],
  cleaning:['clean','cleaning','deep clean','maid','house cleaning'],
  'building-cleaning':['office cleaning','commercial cleaning','building cleaning','janitorial','office'],
  'pressure-washing':['pressure wash','pressure washing','power wash','power washing','pressure washer'],
  'garage-cleaning':['garage cleanout','clean garage','clean my garage','garage cleaning','clean out garage'],
  'window-cleaning':['window cleaning','clean windows','wash windows'],
  'carpet-cleaning':['carpet','carpet cleaning','upholstery','couch cleaning','stain on carpet'],
  'duct-cleaning':['air duct','duct cleaning','vents'],
  moving:['move','moving','movers','truck','boxes'],
  junk:['junk','haul away','haul','dump run','trash removal'],
  assembly:['assemble','assembly','ikea','furniture assembly'],
  towing:['tow','towing','tow truck'],
  'mobile-mechanic':['mechanic','brakes','oil change','car battery','engine','check engine','car won t start','car wont start','alternator'],
  'auto-glass':['windshield','auto glass','car window','car glass','cracked windshield'],
  'vehicle-wraps':['wrap','car wrap','vinyl wrap','vehicle wrap','truck wrap','vinyl'],
  'auto-detailing':['detail','detailing','car wash','interior detail'],
  'mobile-tire':['flat tire','tire','tires','spare tire'],
  'car-audio':['car stereo','car audio','car speakers','subwoofer'],
  'phone-repair':['phone','iphone','android','cracked screen','tablet','ipad','phone screen'],
  'computer-repair':['laptop','computer','pc','mac','virus'],
  'electronics-repair':['console','ps5','xbox','playstation','nintendo','tv repair','speaker repair'],
  'tv-mounting':['tv','mount','mount tv','tv mount','mount a tv'],
  'smart-home':['smart home','ring doorbell','doorbell camera','security camera','smart thermostat','wifi'],
  murals:['mural','wall art','graffiti'],
  photography:['photographer','photos','photo shoot','headshots'],
  'sign-painting':['sign','signage','lettering'],
  woodworking:['custom furniture','woodworking','table build'],
  upholstery:['reupholster','upholstery repair'],
  tailoring:['alterations','hem','tailor','sew'],
  dj:['dj','music for party'],
  catering:['chef','catering','cook for'],
  barber:['haircut','barber','hairstylist'],
  makeup:['makeup'],
  'pet-grooming':['groom','grooming','dog bath'],
  'pet-sitting':['dog walk','dog walker','pet sitter','pet sitting']
};
function guessTrade(text){
  const s = ' ' + String(text || '').toLowerCase().replace(/[^a-z0-9/ ]+/g,' ') + ' ';
  let best = null, score = 0;
  for (const [t, words] of Object.entries(KEYWORDS)) {
    const n = words.filter(w => s.includes(' ' + w + ' ')).length;
    if (n > score) { score = n; best = t; }
  }
  // Also count words shared with each trade's name, so trades without keywords can be found.
  // A name match counts a bit more than a loose keyword like "repair".
  const STOP = ' and the for with from your home house repair repairs install installs setup service services small jobs work custom ';
  for (const t of TRADES) {
    if (t[0] === 'other') continue;
    const words = t[1].toLowerCase().replace(/[^a-z0-9 ]+/g,' ').split(' ').filter(w => w.length > 3 && !STOP.includes(' ' + w + ' '));
    const n = words.filter(w => s.includes(' ' + w + ' ') || s.includes(' ' + w + 's ') || (w.endsWith('s') && s.includes(' ' + w.slice(0, -1) + ' '))).length;
    if (n * 1.5 > score) { score = n * 1.5; best = t[0]; }
  }
  return best;
}
/* License note for a trade, in plain words. Honest about what Crafty has not checked. */
function licenseNote(id){
  const t = TRADES.find(x => x[0] === id);
  if (!t || (!t[3] && !t[5])) return '';
  const [, , , kind, who, note] = t;
  if (kind === 'license') return `Texas usually requires a license for this work. Issued by: ${who}. Ask the pro for their license number; Crafty doesn’t check licenses yet.`;
  if (kind === 'federal') return `This work needs a federal card or permit: ${who}. Ask the pro to show it.`;
  if (kind === 'check') return `A license or permit may be needed, depending on the job${who ? `: ${who}` : ''}. Ask the pro before you hire.`;
  return `Good to know: ${note}.`;
}
const licenseHTML = id => { const n = licenseNote(id); return n ? `<p class="lic-note">${esc(n)}</p>` : ''; };

/* Problem helper: asks the site's AI endpoint which trade fits a problem written in plain words.
   Falls back to the keyword matcher when the endpoint is missing, off or unsure. */
const SUGGEST_ENDPOINT = '/api/suggest-trade';
async function suggestTrade(text){
  const t = String(text || '').trim().slice(0, 300);
  if (!t) return null;
  if (SUGGEST_ENDPOINT) {
    try {
      const r = await fetch(SUGGEST_ENDPOINT, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({problem: t})});
      if (r.ok) {
        const d = await r.json();
        if (d && d.trade && TRADES.some(x => x[0] === d.trade && x[0] !== 'other')) return {trade: d.trade, note: d.note || '', ai: true};
      }
    } catch (e) {}
  }
  const g = guessTrade(t);
  return g ? {trade: g, note: '', ai: false} : null;
}

/* Dallas–Fort Worth ZIP prefixes (approximate: 750–753, 760–762). Homeowners open here first. */
const inDFW = zip => /^(75[0-3]|76[0-2])\d{2}$/.test(zip);

/* ZIP -> "City, ST". Returns '' when the service has no such ZIP and null when it can't be asked. */
async function lookupZip(zip){
  try {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 4000);
    const r = await fetch('https://api.zippopotam.us/us/' + zip, {signal: stop.signal, referrerPolicy: 'no-referrer'});
    clearTimeout(timer);
    if (r.status === 404) return '';
    if (!r.ok) return null;
    const p = (await r.json()).places?.[0];
    return p && p['place name'] && p['state abbreviation'] ? p['place name'] + ', ' + p['state abbreviation'] : null;
  } catch (e) { return null; }
}

/* ---------- Helpers ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const params = new URLSearchParams(location.search);
const ICON_TOOL = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>';
const ICON_ALL = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 5.6L19.5 9l-5.7 1.5L12 16l-1.8-5.5L4.5 9l5.7-1.4zM19 15l.9 2.4 2.1.6-2.1.7L19 21l-.9-2.3-2.1-.7 2.1-.6z"/></svg>';
const ICON_CHECK = '<svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="10" cy="10" r="10"/><path d="m5.5 10.2 3 3 6-6.4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const YES = '<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8.5 3 3 7-7"/></svg>';
const NO  = '<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke-width="2.4" stroke-linecap="round"><path d="m4 4 8 8M12 4l-8 8"/></svg>';

/* Picture and short explanation of a kind of job (data from /trade-info.js). */
function jobPicHTML(id){
  const i = window.CRAFTY_INFO && window.CRAFTY_INFO[id];
  if (!i) return '';
  const [slug, blurb, alt, src] = i;
  return `<div class="job-pic"><img src="${esc(src)}" alt="${esc(alt)}" width="480" height="360"><div><b>${esc(tradeName(id))}</b><span>${esc(blurb)}</span><a href="/services/${slug}">What this covers</a><small>AI-generated illustration</small></div></div>`;
}

/* A phone or email stamp shows only once that worker has actually verified it
   (phoneVerifiedAt / emailVerifiedAt in the database). Example profiles have none. */
function verifiedStamps(p){
  return (p.phoneVerified ? `<span class="chip">${ICON_CHECK}Phone verified</span>` : '')
    + (p.emailVerified ? `<span class="chip">${ICON_CHECK}Email verified</span>` : '');
}

function tradeOptions(selected, withBlank, onlyCat){
  const opt = ([id, n]) => `<option value="${id}"${id === selected ? ' selected' : ''}>${esc(n)}</option>`;
  const groups = CATEGORIES.filter(([c]) => !onlyCat || c === onlyCat).map(([c, cn]) =>
    `<optgroup label="${esc(cn)}">${TRADES.filter(t => t[2] === c).map(opt).join('')}</optgroup>`).join('');
  return (withBlank ? '<option value="">Choose a trade</option>' : '') + groups + (onlyCat ? '' : opt(TRADES.find(t => t[0] === 'other')));
}

function cardHTML(p){
  const photos = p.photos.map((c, i) =>
    `<figure class="ph ${['','ph-a','ph-b'][i]}" data-photo="${esc(p.id)}-${i+1}"><span>${esc(c)}</span></figure>`).join('');
  return `<article class="card">
    <div class="card-photos">${photos}<span class="badge-free">6 months free</span></div>
    <div class="card-body">
      <div class="who"><span class="avatar" aria-hidden="true">${esc(p.name.split(' ').map(w => w[0]).join('').slice(0, 2))}</span>
      <h3>${esc(p.name)} <span class="example">Example profile</span></h3></div>
      <p class="meta">${esc(tradeName(p.trade))} • ${esc(p.area)}${p.kind === 'company' ? ' • Company' : ''}</p>
      ${p.extras.length ? `<p class="also">Also: ${p.extras.map(t => esc(tradeName(t))).join(', ')}</p>` : ''}
      <div class="chips">${p.idv ? `<span class="chip chip-v">${ICON_CHECK}ID verified</span>` : ''}${p.lic ? `<span class="chip chip-v">${ICON_CHECK}Licensed</span>` : ''}${verifiedStamps(p)}${p.free ? '<span class="chip chip-o">Free today</span>' : ''}${p.ba && p.ba.length ? '<span class="chip chip-ba">Before &amp; after</span>' : ''}${p.pano && p.pano.length ? '<span class="chip chip-ba">360° view</span>' : ''}</div>
      <p class="new">New: no reviews yet</p>
      <p class="bio">${esc(p.bio)}</p>
    </div>
    <a class="btn btn-green" href="/profile?id=${encodeURIComponent(p.id)}">View Profile <span aria-hidden="true">→</span></a>
  </article>`;
}

/* Before & after: two photos stacked, a slider shows more of one or the other.
   The range input covers the frame, so it works by drag, tap and keyboard. */
function baHTML(job, before, after, opts = {}){
  const side = (cls, content) => opts.img
    ? `<img class="ba-img ${cls}" src="${content}" alt="">`
    : `<figure class="ph ${cls === 'ba-before' ? 'ph-b' : ''} ba-img ${cls}"><span>${esc(content)}</span></figure>`;
  return `<div class="ba" style="--pos:50%">
    ${side('ba-after', after)}${side('ba-before', before)}
    <span class="ba-tag ba-tag-b">Before</span><span class="ba-tag ba-tag-a">After</span>
    <span class="ba-line" aria-hidden="true"><span class="ba-knob">‹ ›</span></span>
    <input class="ba-range" type="range" min="0" max="100" value="50" aria-label="Before and after: ${esc(job)}. Slide left to see more of the after photo, right to see more of the before.">
  </div>${job ? `<p class="ba-cap">${esc(job)}</p>` : ''}`;
}
/* 360° before & after: drag to look around the room, switch between before and after.
   Part of the $10/month plan (up to three 360° photos in total) and the $50 plan (up to 20: 10 before-and-after pairs). */
function panoHTML(job, before, after, opts = {}){
  const strip = (cls, content) => opts.img
    ? `<div class="pano-strip ${cls}" style="background-image:url('${content}')"></div>`
    : `<div class="pano-strip ph ${cls === 'pano-before' ? 'ph-b' : ''} ${cls}"><span>${esc(content)}</span></div>`;
  return `<div class="pano" data-show="after" style="--pan:50%">
    ${strip('pano-before', before)}${strip('pano-after', after)}
    <span class="pano-tag">360° view</span>
    <div class="pano-switch" role="group" aria-label="Show">
      <button type="button" data-show="before" aria-pressed="false">Before</button><button type="button" data-show="after" aria-pressed="true">After</button>
    </div>
    <input class="pano-range" type="range" min="0" max="100" value="50" aria-label="Look around: ${esc(job)}">
    <span class="pano-hint" aria-hidden="true">‹ drag to look around ›</span>
  </div>${job ? `<p class="ba-cap">${esc(job)}</p>` : ''}`;
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.pano-switch button'); if (!b) return;
  const box = b.closest('.pano'); box.dataset.show = b.dataset.show;
  box.querySelectorAll('.pano-switch button').forEach(x => x.setAttribute('aria-pressed', x === b));
});
document.addEventListener('input', e => {
  if (e.target.classList && e.target.classList.contains('pano-range')) e.target.parentElement.style.setProperty('--pan', e.target.value + '%');
});
document.addEventListener('input', e => {
  if (e.target.classList && e.target.classList.contains('ba-range')) e.target.parentElement.style.setProperty('--pos', e.target.value + '%');
});

const CAT_ICON = {
  "all": "<rect x=\"4\" y=\"4\" width=\"6.5\" height=\"6.5\" rx=\"1.6\"/><rect x=\"13.5\" y=\"4\" width=\"6.5\" height=\"6.5\" rx=\"1.6\"/><rect x=\"4\" y=\"13.5\" width=\"6.5\" height=\"6.5\" rx=\"1.6\"/><rect x=\"13.5\" y=\"13.5\" width=\"6.5\" height=\"6.5\" rx=\"1.6\"/>",
  "home": "<path d=\"M3.5 11.5 12 4l8.5 7.5\"/><path d=\"M6 10v10h12V10\"/><path d=\"M10 20v-5.5h4V20\"/>",
  "build": "<path d=\"M3 20h18\"/><path d=\"M5 20v-6h6v6M11 20v-9h8v9\"/><path d=\"M5 14l3-3 3 3\"/>",
  "systems": "<path d=\"M13 3 6 13h5l-1 8 7-10h-5z\"/>",
  "outdoor": "<path d=\"M5 19c0-8 5.5-13 15-14-.5 9.5-6 15-14 15\"/><path d=\"M5 19 14 10\"/>",
  "cleaning": "<path d=\"M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18\"/>",
  "auto": "<path d=\"M4 15.5v-3l2-5h12l2 5v3\"/><path d=\"M3.5 15.5h17v2.5h-17z\"/><circle cx=\"7.5\" cy=\"15.5\" r=\".6\"/><circle cx=\"16.5\" cy=\"15.5\" r=\".6\"/>",
  "electronics": "<rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2.2\"/><path d=\"M11 18.5h2\"/>",
  "network": "<path d=\"M2.5 9a14 14 0 0 1 19 0\"/><path d=\"M5.5 12.5a9.5 9.5 0 0 1 13 0\"/><path d=\"M8.5 16a5 5 0 0 1 7 0\"/><circle cx=\"12\" cy=\"19\" r=\".8\"/>",
  "security": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7.5a4 4 0 0 1 8 0V11\"/><path d=\"M12 15v2\"/>",
  "business": "<rect x=\"3.5\" y=\"7.5\" width=\"17\" height=\"12\" rx=\"2\"/><path d=\"M9 7.5V5.5h6v2\"/><path d=\"M3.5 12.5h17\"/>",
  "signs": "<path d=\"M12 21V3\"/><path d=\"M5 5h11l3 2.5-3 2.5H5z\"/><path d=\"M19 12H8l-3 2.5L8 17h11z\"/>",
  "moving": "<path d=\"M2.5 6.5h11v9h-11z\"/><path d=\"M13.5 9.5h4l3 3.5v2.5h-7\"/><circle cx=\"6.5\" cy=\"17.5\" r=\"1.8\"/><circle cx=\"17\" cy=\"17.5\" r=\"1.8\"/>",
  "events": "<path d=\"M9 18V5.5l10-2V16\"/><circle cx=\"6.5\" cy=\"18\" r=\"2.5\"/><circle cx=\"16.5\" cy=\"16\" r=\"2.5\"/>",
  "creative": "<path d=\"M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.5-2.2-.6-1.5.3-2.8 1.9-2.8H18a3 3 0 0 0 3-3C21 7 17 3 12 3z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7.5\" r=\"1\"/>",
  "beauty": "<circle cx=\"6.5\" cy=\"17.5\" r=\"2.5\"/><circle cx=\"17.5\" cy=\"17.5\" r=\"2.5\"/><path d=\"M8.5 16 18 4M15.5 16 6 4\"/>",
  "pets": "<circle cx=\"7\" cy=\"9\" r=\"1.8\"/><circle cx=\"11\" cy=\"6\" r=\"1.8\"/><circle cx=\"15.5\" cy=\"7\" r=\"1.8\"/><circle cx=\"18\" cy=\"11\" r=\"1.8\"/><path d=\"M8 17.5c0-3 2-5.5 4.5-5.5s4.5 2.5 4.5 5c0 2-2 2.5-4.5 2.5S8 19.5 8 17.5z\"/>",
  "lessons": "<path d=\"M3 6.5c3-1.5 6-1.5 9 .5 3-2 6-2 9-.5V19c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5z\"/><path d=\"M12 7v12.5\"/>"
};
const catIcon = c => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${CAT_ICON[c] || CAT_ICON.home}</svg>`;
function renderPills(container, current, onPick){
  const all = [['all','All'], ...CATEGORIES];
  container.innerHTML = all.map(([id, n]) =>
    `<button type="button" class="pill" data-t="${id}" aria-pressed="${id === current}">${catIcon(id)}<span>${esc(n)}</span></button>`).join('');
  container.addEventListener('click', e => {
    const b = e.target.closest('.pill'); if (!b) return;
    container.querySelectorAll('.pill').forEach(x => x.setAttribute('aria-pressed', x === b));
    onPick(b.dataset.t);
  });
}
/* Pros in a category: main trade in that category first, then extras. */
const prosInCat = c => [...rank(PROS.filter(p => catOf(p.trade) === c)), ...rank(PROS.filter(p => catOf(p.trade) !== c && p.extras.some(e => catOf(e) === c)))];
function wireArrows(prev, next, row){
  if (!prev || !next || !row) return;
  prev.addEventListener('click', () => row.scrollBy({left: -row.clientWidth * .7, behavior: 'smooth'}));
  next.addEventListener('click', () => row.scrollBy({left:  row.clientWidth * .7, behavior: 'smooth'}));
}

/* Validation: marks bad fields, returns first error message or ''. */
function check(fields){
  let msg = '';
  for (const [el, ok, text] of fields) {
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (!ok && !msg) { msg = text; el.focus(); }
  }
  return msg;
}
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const phoneOk = v => v.replace(/\D/g, '').length >= 10;
const zipOk = v => /^\d{5}$/.test(v.trim());

async function send(endpoint, data){
  if (!endpoint) return 'preview';
  const r = await fetch(endpoint, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data)});
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return 'sent';
}
const PREVIEW_NOTE = ' (Preview: this form isn’t connected yet, so nothing was sent.)';

function showOk(el, text){ el.textContent = text; el.hidden = false; el.focus?.(); }

/* ---------- Pages ---------- */
const pages = {

  home(){
    // Audience switch in the hero
    const tabs = document.querySelectorAll('[data-aud]');
    const show = aud => {
      tabs.forEach(t => t.setAttribute('aria-pressed', t.dataset.aud === aud));
      $('heroWorker').hidden = aud !== 'worker';
      $('heroHome').hidden = aud !== 'home';
    };
    tabs.forEach(t => t.addEventListener('click', () => show(t.dataset.aud)));
    show(location.hash === '#homeowners' ? 'home' : 'worker');

    // Trades + example cards
    const cards = $('cards');
    const draw = c => {
      const list = c === 'all' ? PROS.filter(p => p.photo).slice(0, 3) : prosInCat(c).slice(0, 6);
      cards.innerHTML = list.length ? list.map(cardHTML).join('') :
        `<div class="empty"><p><b>No ${esc(catName(c).toLowerCase())} example yet.</b> Be one of the first ${esc(catName(c).toLowerCase())} pros on Crafty.</p>
         <a class="btn btn-orange" href="/join">Create Free Profile <span aria-hidden="true">→</span></a></div>`;
      $('exFind').href = '/find' + (c === 'all' ? '' : '?cat=' + c);
      $('catDesc').textContent = CAT_DESC[c] || '';
    };
    renderPills($('pills'), 'all', draw);
    wireArrows($('pillPrev'), $('pillNext'), $('pills'));
    draw('all');

    // Problem helper: describe the problem, get the right trade
    const hf = $('helpForm');
    if (hf) hf.addEventListener('submit', async e => {
      e.preventDefault();
      const q = $('helpQ').value.trim(), out = $('helpOut');
      if (!q) { out.textContent = 'Type what’s wrong, like “garage door won’t close”.'; return; }
      out.textContent = 'Finding the right pro…';
      $('helpPic').innerHTML = '';
      const r = await suggestTrade(q);
      if (!r) {
        out.innerHTML = `We couldn’t tell from that. Pick a category above, or <a href="/request?${new URLSearchParams({d: q})}">send us the job</a> and we’ll match you.`;
        return;
      }
      const href = '/find?' + new URLSearchParams({cat: catOf(r.trade), trade: r.trade, q});
      $('helpPic').innerHTML = jobPicHTML(r.trade);
      out.innerHTML = `This sounds like a <b>${esc(tradeName(r.trade))}</b> job (${esc(catName(catOf(r.trade)))}).${r.note ? ' ' + esc(r.note) : ''} <a class="btn btn-green btn-sm" href="${href}">See ${esc(tradeName(r.trade))} pros <span aria-hidden="true">→</span></a>`;
    });

    // Comparison table
    const rows = [
      ['Lead fees', [1,'Never'], [0,'You pay per lead'], [1,'None']],
      ['What you pay', [1,'5% only on jobs you complete in the app'], [0,'For every lead, even ones that never answer'], [1,'Usually free']],
      ['Talk to homeowners', [1,'Directly'], [1,'Yes, after paying for the lead'], [1,'Yes']],
      ['Profile with work photos', [1,'Free'], [1,'Yes'], [0,'Usually just an ad']]
    ];
    const cell = (c, l) => c ? `<td data-l="${l}"><span class="${c[0] ? 'y' : 'n'}">${c[0] ? YES : NO}${esc(c[1])}</span></td>` : '';
    $('cmpBody').innerHTML = rows.map(r =>
      `<tr><th scope="row">${esc(r[0])}</th>${cell(r[1],'Crafty')}${cell(r[2],'Lead-fee sites')}${cell(r[3],'Classified sites')}</tr>`).join('');

    // Homeowner searches -> find page
    for (const f of document.querySelectorAll('form[data-find]')) {
      f.addEventListener('submit', e => {
        e.preventDefault();
        const q = f.querySelector('[name=q]').value.trim();
        location.href = '/find' + (q ? '?q=' + encodeURIComponent(q) : '');
      });
    }
  },

  find(){
    const q = $('fQ'), zip = $('fZip'), trade = $('fTrade'), freeOnly = $('fFree');
    const cat = $('fCat');
    cat.innerHTML = '<option value="">All categories</option>' + CATEGORIES.map(([c, n]) => `<option value="${c}">${esc(n)}</option>`).join('');
    const startTrade = params.get('trade') || '';
    cat.value = params.get('cat') || (startTrade ? catOf(startTrade) : '');
    const fillTrades = () => {
      const keep = trade.value || startTrade;
      trade.innerHTML = '<option value="">All trades</option>' + tradeOptions(keep, false, cat.value || null).replace(/<option value="other"[^>]*>Other skill<\/option>/, '');
    };
    fillTrades();
    const showDesc = () => { $('fCatDesc').textContent = cat.value ? CAT_DESC[cat.value] : ''; };
    showDesc();
    cat.addEventListener('change', () => { trade.value = ''; fillTrades(); showDesc(); draw(); });
    q.value = params.get('q') || '';
    let kind = 'both';
    const kinds = document.querySelectorAll('[data-kind]');
    kinds.forEach(b => b.addEventListener('click', () => {
      kind = b.dataset.kind; kinds.forEach(x => x.setAttribute('aria-pressed', x === b)); draw();
    }));
    const hint = $('fHint');

    let asked = '';
    async function suggest(){
      let g = q.value.trim() && guessTrade(q.value);
      if (!g && SUGGEST_ENDPOINT && q.value.trim().split(/\s+/).length >= 2 && q.value.trim() !== asked) {
        asked = q.value.trim();
        const r = await suggestTrade(asked);
        g = r && r.trade;
      }
      if (g && g !== trade.value) {
        hint.innerHTML = `This sounds like a <b>${esc(tradeName(g))}</b> job. <button type="button" class="linkbtn" id="useHint">Show ${esc(tradeName(g))} pros</button>`;
        $('useHint').addEventListener('click', () => { cat.value = catOf(g); fillTrades(); trade.value = g; hint.textContent = ''; draw(); });
      } else hint.textContent = '';
    }
    function draw(){
      const t = trade.value;
      const words = q.value.trim().toLowerCase();
      const g = !t && words ? guessTrade(words) : null;
      $('fPic').innerHTML = jobPicHTML(t || g) + licenseHTML(t || g);
      const base = (t || g) ? prosFor(t || g) : cat.value ? prosInCat(cat.value) : prosFor('');
      const list = base.filter(p =>
        (kind === 'both' || p.kind === kind) &&
        (!freeOnly.checked || p.free));
      $('fCount').textContent = list.length ? `${list.length} example ${list.length === 1 ? 'profile' : 'profiles'}` : '';
      $('results').innerHTML = list.length ? list.map(cardHTML).join('') :
        `<div class="empty"><p><b>No matching example profiles.</b> Tell us about the job and we’ll match you with pros as they join.</p>
         <a class="btn btn-orange" href="/request?${new URLSearchParams({trade: t || g || '', d: q.value.trim()})}">Request a Job <span aria-hidden="true">→</span></a></div>`;
      $('fReq').href = '/request?' + new URLSearchParams({trade: t || g || '', d: q.value.trim(), zip: zip.value.trim()});
      const z = zip.value.trim();
      $('fArea').textContent = zipOk(z) && !inDFW(z)
        ? 'We’re opening in Dallas–Fort Worth first. Request a job anyway and we’ll tell you when pros are available in your area.' : '';
    }
    $('findForm').addEventListener('submit', e => { e.preventDefault(); suggest(); draw(); });
    for (const el of [trade, freeOnly, zip]) el.addEventListener('change', draw);
    q.addEventListener('input', suggest);
    suggest(); draw();
  },

  profile(){
    const p = proById(params.get('id')) || PROS[0];
    document.title = `${p.name}, ${tradeName(p.trade)} in ${p.area} | Crafty`;
    $('pPhotos').innerHTML = p.photos.map((c, i) =>
      `<figure class="ph ${['','ph-a','ph-b'][i]}" data-photo="${esc(p.id)}-${i+1}"><span>${esc(c)}</span></figure>`).join('');
    const ba = p.ba || [];
    $('pBaWrap').hidden = !ba.length;
    const pano = p.pano || [];
    $('pBaWrap').hidden = !ba.length && !pano.length;
    $('pBa').innerHTML = pano.map(b => `<div class="ba-item">${panoHTML(b.job, 'Before: ' + b.before + ' (360° photo)', 'After: ' + b.after + ' (360° photo)')}</div>`).join('')
      + ba.map(b => `<div class="ba-item">${baHTML(b.job, 'Before: ' + b.before, 'After: ' + b.after)}</div>`).join('');
    $('pName').textContent = p.name;
    $('pMeta').textContent = `${tradeName(p.trade)} • ${p.area}${p.kind === 'company' ? ' • Company' : ' • Independent worker'}`;
    $('pBio').textContent = p.bio;
    $('pMain').textContent = tradeName(p.trade);
    $('pIdv').hidden = !p.idv; $('pLic').hidden = !p.lic;
    $('pContact').innerHTML = verifiedStamps(p);
    $('pAvatar').textContent = p.name.split(' ').map(w => w[0]).join('').slice(0, 2);
    $('pHidden').hidden = p.photo;
    $('pExtras').textContent = p.extras.length ? p.extras.map(tradeName).join(', ') : 'None listed';
    $('pLangs').textContent = p.langs.join(', ');
    $('pFree').textContent = p.free ? 'Free today' : 'Not marked free today';
    $('pFree').className = p.free ? 'chip chip-o' : 'chip chip-off';
    // Availability: a simple dropdown the worker sets on their own profile. Homeowners only see the tag.
    const av = $('pAvail');
    if (av) {
      const LABELS = {today:'Free today', week:'Free this week', busy:'Busy today', away:'Away for now'};
      av.value = p.free ? 'today' : 'busy';
      const show = () => {
        const v = av.value;
        $('pFree').textContent = LABELS[v];
        $('pFree').className = (v === 'today' || v === 'week') ? 'chip chip-o' : 'chip chip-off';
        $('pAvailNote').textContent = (v === 'today' || v === 'week')
          ? 'Homeowners nearby see that you’re available.'
          : 'Homeowners can still see your profile and send you requests for later.';
      };
      av.addEventListener('change', show); show();
    }
    $('pReq').href = '/request?' + new URLSearchParams({pro: p.id, trade: p.trade});
    $('pMore').href = '/find?trade=' + p.trade;
    $('pMore').textContent = `See more ${tradeName(p.trade)} pros`;
  },

  request(){
    const pro = proById(params.get('pro'));
    $('rTrade').innerHTML = tradeOptions(params.get('trade') || (pro && pro.trade) || '', true);
    const rLic = document.createElement('div'); rLic.setAttribute('aria-live', 'polite');
    $('rTrade').closest('label').after(rLic);
    const showLic = () => { rLic.innerHTML = licenseHTML($('rTrade').value); };
    $('rTrade').addEventListener('change', showLic); showLic();
    if (params.get('d')) $('rDesc').value = params.get('d');
    if (params.get('zip')) $('rZip').value = params.get('zip');
    if (pro) { $('rPro').hidden = false; $('rProName').textContent = pro.name; }

    $('rDesc').addEventListener('input', () => {
      const g = guessTrade($('rDesc').value);
      if (g && !$('rTrade').value) { $('rTrade').value = g; showLic(); }
    });
    $('rWhen').addEventListener('change', () => { $('rDateWrap').hidden = $('rWhen').value !== 'date'; });
    $('rDateWrap').hidden = $('rWhen').value !== 'date';
    const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    $('rDate').min = today.toISOString().slice(0, 10);

    if ($('rPhotos')) $('rPhotos').addEventListener('change', () => {
      const files = [...$('rPhotos').files].slice(0, 5);
      $('rThumbs').innerHTML = '';
      for (const f of files) {
        if (!f.type.startsWith('image/')) continue;
        const img = document.createElement('img');
        img.alt = 'Your photo: ' + f.name;
        img.src = URL.createObjectURL(f);
        $('rThumbs').append(img);
      }
    });

    // Shows the city for the ZIP (Zippopotam.us, no key). Only the 5 digits are sent; if the
    // lookup is slow or down, the form works as before. It never blocks sending a request.
    let zipAsked = '';
    $('rZip').addEventListener('input', async () => {
      const z = $('rZip').value.trim();
      if (z === zipAsked) return;
      zipAsked = z;
      $('rZipBy').hidden = true;
      const area = !zipOk(z) ? '' : (inDFW(z)
        ? 'Good news: you’re in Dallas–Fort Worth, where we open first.'
        : 'We’re opening in Dallas–Fort Worth first. Send your request and we’ll tell you when pros are available near you.');
      $('rArea').textContent = area;
      if (!area) return;
      const hit = await lookupZip(z);
      if (hit === null || z !== zipAsked) return;
      $('rArea').textContent = hit ? hit + '. ' + area : 'We couldn’t find that ZIP code. Please check it.';
      $('rZipBy').hidden = !hit;
    });
    $('rZip').dispatchEvent(new Event('input'));

    $('requestForm').addEventListener('submit', async e => {
      e.preventDefault();
      const v = id => $(id).value.trim();
      const msg = check([
        [$('rTrade'), !!v('rTrade'), 'Pick the kind of pro you need.'],
        [$('rDesc'), v('rDesc').length >= 10, 'Tell us a little about the job (at least a sentence).'],
        [$('rZip'), zipOk(v('rZip')), 'Enter the 5-digit ZIP code where the job is.'],
        [$('rDate'), v('rWhen') !== 'date' || !!v('rDate'), 'Pick a date for the job.'],
        [$('rName'), !!v('rName'), 'Enter your name.'],
        [$('rPhone'), phoneOk(v('rPhone')), 'Enter a phone number with area code.'],
        [$('rEmail'), emailOk(v('rEmail')), 'Enter a valid email address.']
      ]);
      $('rErr').textContent = msg;
      if (msg) return;
      const dfw = inDFW(v('rZip'));
      // Shaped for the Next.js app's /api/leads (leadSchema): saved to the database, then
      // Resend sends the team notice and a confirmation to the homeowner.
      const contact = (document.querySelector('[name=contact]:checked') || {}).value || 'text';
      const when = v('rWhen') === 'date' ? v('rDate') : $('rWhen').selectedOptions[0].textContent;
      const data = {fullName: v('rName'), email: v('rEmail'), phone: v('rPhone'), zipcode: v('rZip'),
        category: v('rTrade'), title: (tradeName(v('rTrade')) + ': ' + v('rDesc')).slice(0, 120),
        description: (v('rDesc') + '\n\nBest way to reach: ' + contact + (pro ? '\nAsked for: ' + pro.name : '')).slice(0, 2000),
        preferredDate: when.slice(0, 60), source: dfw ? 'request-page' : 'request-page-outside-dfw'};
      try {
        const r = await send(CONFIG.requestEndpoint, data);
        showOk($('rOk'), (dfw
          ? 'Thanks! Your job request is in. We’ll send it to pros near you, and they’ll contact you directly.'
          : 'Thanks! We saved your request. We’ll let you know as soon as pros are available in your area.')
          + (r === 'preview' ? PREVIEW_NOTE : ''));
        if (r !== 'preview') e.target.reset();
      } catch { $('rErr').textContent = 'Something went wrong sending your request. Please try again.'; }
    });
  },

  join(){
    /* Up to 5 trades. The first is the main trade (shown first, used for ranking);
       the rest are extras. Each trade needs 1–2 photos of real jobs. */
    const MAX_TRADES = 5, rowsEl = $('jRows');
    let seq = 0;
    function addRow(preset){
      if (rowsEl.children.length >= MAX_TRADES) return;
      const n = seq++;
      const row = document.createElement('div');
      row.className = 'trade-row';
      row.dataset.n = n;
      row.innerHTML = `
        <div class="tr-head"><b class="tr-title"></b><button type="button" class="linkbtn tr-remove">Remove</button></div>
        <label><span class="sr">Trade</span><select id="jTrade${n}" class="tr-trade">${tradeOptions(preset || '', true)}</select></label>
        <label class="tr-other" hidden>Tell us your skill<input id="jOther${n}" placeholder="e.g. wall murals, tree trimming"></label>
        <fieldset class="tr-style"><legend>How do you want to show your work?</legend>
          <label class="opt"><input type="radio" name="jStyle${n}" value="regular" checked> Regular photos <span class="help">1 or 2 photos of finished jobs</span></label>
          <label class="opt"><input type="radio" name="jStyle${n}" value="ba"> Before &amp; after <span class="help">Homeowners slide between how it was and how it ended</span></label>
          <label class="opt"><input type="radio" name="jStyle${n}" value="pano"> 360° before &amp; after <span class="plan-badge">$10 and $50 plans</span> <span class="help">Homeowners look around the whole space, before and after. The $10/month plan includes up to three 360° photos; the $50 plan includes up to 20 (10 before and 10 after). Paid plans aren’t open yet.</span></label>
        </fieldset>
        <div class="tr-reg">
          <label>Photos of real jobs in this trade (1 or 2)<input id="jPhotos${n}" type="file" accept="image/*" multiple class="tr-photos"></label>
          <div class="thumbs tr-thumbs"></div>
        </div>
        <div class="tr-ba" hidden>
          <div class="ba-pick">
            <label>Before photo<input id="jBefore${n}" type="file" accept="image/*" class="tr-before"></label>
            <label>After photo<input id="jAfter${n}" type="file" accept="image/*" class="tr-after"></label>
          </div>
          <label>What was the job? (optional)<input id="jBaJob${n}" maxlength="60" placeholder="e.g. Driveway pressure wash"></label>
          <div class="tr-baprev"></div>
        </div>
        <div class="tr-pano" hidden>
          <p class="help">Take a 360° photo with your phone’s panorama or 360 mode, or a 360 camera, before you start and after you finish. This turns on when you join the $10 or $50 plan. The $10 plan includes up to three 360° photos in total, and the $50 plan up to 20 (10 before and 10 after).</p>
          <div class="ba-pick">
            <label>Before 360° photo<input id="jPanoB${n}" type="file" accept="image/*"></label>
            <label>After 360° photo<input id="jPanoA${n}" type="file" accept="image/*"></label>
          </div>
          <div class="tr-panoprev"></div>
        </div>
        <label class="tr-lic" hidden>Texas license number for this trade<input id="jLic${n}" autocomplete="off"><span class="help">Needed for the verified badge in a licensed trade. We check it against the state's public license lookup.</span></label>`;
      rowsEl.append(row);
      const sel = row.querySelector('.tr-trade');
      sel.addEventListener('change', () => { row.querySelector('.tr-other').hidden = sel.value !== 'other'; syncVerify(); });
      row.querySelector('.tr-photos').addEventListener('change', e => {
        const th = row.querySelector('.tr-thumbs'); th.innerHTML = '';
        for (const f of [...e.target.files].slice(0, 2)) {
          if (!f.type.startsWith('image/')) continue;
          const img = document.createElement('img'); img.alt = 'Your job photo: ' + f.name; img.src = URL.createObjectURL(f); th.append(img);
        }
      });
      // Photo style: regular photos, or one before-and-after pair
      const styleOf = () => row.querySelector(`[name=jStyle${n}]:checked`).value;
      row.querySelectorAll(`[name=jStyle${n}]`).forEach(r => r.addEventListener('change', () => {
        row.querySelector('.tr-reg').hidden = styleOf() !== 'regular';
        row.querySelector('.tr-ba').hidden = styleOf() !== 'ba';
        row.querySelector('.tr-pano').hidden = styleOf() !== 'pano';
      }));
      const baPrev = () => {
        const b = $('jBefore' + n).files[0], a = $('jAfter' + n).files[0], box = row.querySelector('.tr-baprev');
        box.innerHTML = b && a && b.type.startsWith('image/') && a.type.startsWith('image/')
          ? '<p class="help">Preview: drag the slider to compare.</p>' + baHTML($('jBaJob' + n).value.trim(), URL.createObjectURL(b), URL.createObjectURL(a), {img: true})
          : '';
      };
      $('jBefore' + n).addEventListener('change', baPrev); $('jAfter' + n).addEventListener('change', baPrev);
      const panoPrev = () => {
        const b = $('jPanoB' + n).files[0], a = $('jPanoA' + n).files[0], box = row.querySelector('.tr-panoprev');
        box.innerHTML = b && a && b.type.startsWith('image/') && a.type.startsWith('image/')
          ? '<p class="help">Preview: drag to look around, and switch between before and after.</p>' + panoHTML('', URL.createObjectURL(b), URL.createObjectURL(a), {img: true})
          : '';
      };
      $('jPanoB' + n).addEventListener('change', panoPrev); $('jPanoA' + n).addEventListener('change', panoPrev);
      row.querySelector('.tr-remove').addEventListener('click', () => { row.remove(); relabel(); $('jAdd').focus(); });
      relabel();
      return row;
    }
    function relabel(){
      [...rowsEl.children].forEach((r, i) => {
        r.querySelector('.tr-title').textContent = i === 0 ? 'Main trade' : `Extra trade ${i}`;
        r.classList.toggle('main', i === 0);
        r.querySelector('.tr-remove').hidden = i === 0;
      });
      $('jAdd').hidden = rowsEl.children.length >= MAX_TRADES;
      $('jCount').textContent = `${rowsEl.children.length} of ${MAX_TRADES} trades`;
    }
    function syncVerify(){
      const on = $('jVerify').checked;
      $('jVerifyPanel').hidden = !on;
      for (const r of rowsEl.children) {
        const t = r.querySelector('.tr-trade').value;
        r.querySelector('.tr-lic').hidden = !(on && LICENSED.includes(t));
      }
    }
    $('jVerify').addEventListener('change', syncVerify);
    $('jPhoto').addEventListener('change', () => {
      $('jPhotoNote').textContent = $('jPhoto').files.length ? 'Thanks! Homeowners will see your profile in search.' :
        'You can add it later, but your profile stays hidden from homeowner search until you do.';
    });
    $('jAdd').addEventListener('click', () => addRow()?.querySelector('select').focus());
    addRow(params.get('trade') || '');

    const kinds = document.querySelectorAll('[name=accountType]');
    const kindLabel = () => {
      const company = (document.querySelector('[name=accountType]:checked') || {}).value === 'company';
      $('jNameLbl').textContent = company ? 'Company name' : 'Full name';
      $('jName').autocomplete = company ? 'organization' : 'name';
    };
    kinds.forEach(k => k.addEventListener('change', kindLabel)); kindLabel();

    $('joinForm').addEventListener('submit', async e => {
      e.preventDefault();
      const v = id => $(id).value.trim();
      const rows = [...rowsEl.children];
      const seen = new Set();
      const tradeChecks = rows.flatMap((r, i) => {
        const n = r.dataset.n, t = $('jTrade' + n).value, files = $('jPhotos' + n).files.length;
        const style = r.querySelector(`[name=jStyle${n}]:checked`).value, isBa = style === 'ba', isPano = style === 'pano';
        const label = i === 0 ? 'your main trade' : `extra trade ${i}`;
        const dup = t && t !== 'other' && seen.has(t); if (t) seen.add(t);
        return [
          [$('jTrade' + n), !!t && !dup, dup ? `You picked ${tradeName(t)} twice. Choose a different ${label}.` : `Pick ${label}.`],
          [$('jOther' + n), t !== 'other' || !!v('jOther' + n), `Tell us the skill for ${label}.`],
          [$('jPhotos' + n), isBa || isPano || (files >= 1 && files <= 2), `Add 1 or 2 photos of real jobs for ${label}.`],
          [$('jPanoB' + n), !isPano || $('jPanoB' + n).files.length === 1, `Add a before 360° photo for ${label}.`],
          [$('jPanoA' + n), !isPano || $('jPanoA' + n).files.length === 1, `Add an after 360° photo for ${label}.`],
          [$('jBefore' + n), !isBa || $('jBefore' + n).files.length === 1, `Add a before photo for ${label}.`],
          [$('jAfter' + n), !isBa || $('jAfter' + n).files.length === 1, `Add an after photo for ${label}.`],
          [$('jLic' + n), !$('jVerify').checked || !LICENSED.includes(t) || !!v('jLic' + n), `Add your Texas license number for ${tradeName(t)}, or untick “Get verified”.`]
        ];
      });
      const panoCount = rows.reduce((t, r) => t + (r.querySelector(`[name=jStyle${r.dataset.n}]:checked`).value === 'pano'
        ? $('jPanoB' + r.dataset.n).files.length + $('jPanoA' + r.dataset.n).files.length : 0), 0);
      const msg = check([
        [$('jName'), !!v('jName'), 'Enter your name.'],
        ...tradeChecks,
        [rows.find(r => r.querySelector(`[name=jStyle${r.dataset.n}]:checked`).value === 'pano')?.querySelector('[value=pano]') || $('jName'), panoCount <= 3,
          'The $10 plan includes up to three 360° photos (the $50 plan, up to 20: 10 before and 10 after). Use regular or before-and-after photos for your other trades.'],
        [$('jZip'), zipOk(v('jZip')), 'Enter the 5-digit ZIP code where you work.'],
        [$('jPhone'), phoneOk(v('jPhone')), 'Enter a mobile number with area code.'],
        [$('jEmail'), emailOk(v('jEmail')), 'Enter a valid email address.'],
        [$('jAgree'), $('jAgree').checked, 'Please agree to the Terms and Privacy Policy.']
      ]);
      $('jErr').textContent = msg;
      if (msg) return;
      // trades[0] is the main trade. Photos need file storage on the server (not in this preview).
      const trades = rows.map((r, i) => ({trade: $('jTrade' + r.dataset.n).value, otherSkill: v('jOther' + r.dataset.n),
        main: i === 0, photoStyle: r.querySelector(`[name=jStyle${r.dataset.n}]:checked`).value,
        photoCount: ['ba','pano'].includes(r.querySelector(`[name=jStyle${r.dataset.n}]:checked`).value) ? 2 : $('jPhotos' + r.dataset.n).files.length,
        beforeAfterJob: v('jBaJob' + r.dataset.n)}));
      const data = {name: v('jName'), accountType: (document.querySelector('[name=accountType]:checked') || {}).value,
        trades, zip: v('jZip'), phone: v('jPhone'), email: v('jEmail'), language: v('jLang'),
        hasProfilePhoto: $('jPhoto').files.length > 0,
        wants360: rows.some(r => r.querySelector(`[name=jStyle${r.dataset.n}]:checked`).value === 'pano'),
        // Verification: the ID check and the $10/year subscription run through Stripe (Identity + Checkout), re-checked yearly at renewal,
        // so the site never stores ID images or card details. Only license numbers are sent here.
        verify: $('jVerify').checked ? {requested: true, licenses: rows.map(r => ({trade: $('jTrade' + r.dataset.n).value, number: v('jLic' + r.dataset.n)})).filter(l => l.number)} : {requested: false}};
      try {
        const r = await send(CONFIG.signupEndpoint, data);
        showOk($('jOk'), 'You’re in! We’ll text you a code to verify your phone, then help you finish your profile. Your first 6 months are free.'
          + ($('jVerify').checked ? ' Next, we’ll send you a secure link to check your ID and pay the $10/year verification fee.' : '')
          + (data.wants360 ? ' Your 360° photos turn on when the $10 and $50 plans open. We’ll let you know.' : '')
          + (data.hasProfilePhoto ? '' : ' Add a profile photo so homeowners can find you in search.')
          + (r === 'preview' ? PREVIEW_NOTE : ''));
        if (r !== 'preview') e.target.reset();
      } catch { $('jErr').textContent = 'Something went wrong. Please try again.'; }
    });
  }
};

const page = document.body.dataset.page;
if (pages[page]) pages[page]();
}
