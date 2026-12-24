// Content for the /locations/<slug> pages. Each city has its own copy on purpose:
// do not replace it with a find-and-replace template.

export interface Metro {
  slug: string;
  name: string;
  short: string;
  open: boolean; // homeowners open here first
}

export interface City {
  slug: string;
  name: string;
  metro: string;
  county: string;
  intro: string;
  local: string;
  popular: string[]; // trade ids
}

export const metros: Metro[] = [
  { slug: "dallas-fort-worth", name: "Dallas–Fort Worth", short: "DFW", open: true },
  { slug: "austin-area", name: "Greater Austin", short: "Austin area", open: false },
  { slug: "houston-area", name: "Greater Houston", short: "Houston area", open: false },
];

export const metroIntro: Record<string, [string, string]> = {
  "dallas-fort-worth": [
    "Dallas–Fort Worth is where Crafty opens for homeowners first. The area covers two big cities and a ring of suburbs, so the pro who is ten minutes away is often better value than one from across the metroplex.",
    "Clay soil that swells and shrinks, spring hail and long hot summers shape the work here: cracked drywall and sticking doors, roof and gutter repairs, and air conditioners that run for months.",
  ],
  "austin-area": [
    "Workers in Austin and the towns around it can create a free profile now. Homeowner matching opens in Dallas–Fort Worth first, so a job request from the Austin area puts you on the list and tells us which trades to open next.",
    "Hill Country limestone, strong sun, cedar season and sudden heavy rain make drainage, exterior paint, air filtration and yard work regular needs.",
  ],
  "houston-area": [
    "Workers across Greater Houston can create a free profile now. Homeowner matching opens in Dallas–Fort Worth first, so a job request from the Houston area puts you on the list and tells us which trades to open next.",
    "Humidity, heavy rain and hurricane season make mildew cleaning, drainage, roof checks, generator wiring and air conditioning steady work here.",
  ],
};

const c = (slug: string, name: string, metro: string, county: string, popular: string, intro: string, local: string): City => ({
  slug, name, metro, county, popular: popular.split(" "), intro, local,
});

const D = "dallas-fort-worth";
const A = "austin-area";
const H = "houston-area";

export const cities: City[] = [
  c("dallas-tx", "Dallas", D, "Dallas County", "handyman plumbing electrical hvac painting moving locksmith cleaning",
    "Dallas homes run from 1920s cottages in Oak Cliff and East Dallas to high-rise condos in Uptown, and they do not all need the same hands.",
    "Older houses often call for plumbing updates, pier-and-beam repairs and careful trim work, while apartment dwellers mostly need moving help, TV mounting and assembly."),
  c("fort-worth-tx", "Fort Worth", D, "Tarrant County", "handyman fence roofing welding plumbing hvac lawn towing",
    "Fort Worth stretches from the older bungalows of the Near Southside to new subdivisions far north around Alliance.",
    "Bigger lots and working trucks mean steady demand for fence, gate and welding work alongside the usual home repairs."),
  c("arlington-tx", "Arlington", D, "Tarrant County", "handyman hvac moving mobile-mechanic painting cleaning appliance junk",
    "Arlington sits between Dallas and Fort Worth, with a university, the stadiums and a lot of rental housing.",
    "Move-in and move-out season around UT Arlington keeps movers, cleaners and painters busy."),
  c("plano-tx", "Plano", D, "Collin County", "painting garage-door smart-home plumbing electrical pool cleaning flooring",
    "Much of Plano was built from the 1970s through the 1990s, so original fixtures, floors and water heaters are reaching replacement age.",
    "Homeowners here often look for flooring and paint updates, pool care and smart home work."),
  c("irving-tx", "Irving", D, "Dallas County", "moving assembly tv-mounting cleaning building-cleaning computer-repair locksmith auto-detailing",
    "Irving mixes Las Colinas offices and apartments with long-standing neighborhoods, a few minutes from DFW Airport.",
    "Frequent relocations bring moving, assembly and mounting jobs, and offices need regular cleaning."),
  c("garland-tx", "Garland", D, "Dallas County", "handyman tile roofing fence mobile-mechanic concrete plumbing lawn",
    "Garland has many established single-family streets northeast of Dallas, reaching to the Lake Ray Hubbard shoreline.",
    "Fence replacement, driveway repair and kitchen or bath tile are common projects in homes of this age."),
  c("frisco-tx", "Frisco", D, "Collin and Denton counties", "epoxy tv-mounting smart-home deck window-cleaning pool cleaning pet-grooming",
    "Frisco grew quickly and much of its housing is new, so the work is more about finishing and upgrading than fixing.",
    "Garage floor coatings, patio covers, mounted TVs and smart locks are typical requests for a newer home."),
  c("mckinney-tx", "McKinney", D, "Collin County", "carpentry painting landscaping deck photography handyman hvac fence",
    "McKinney pairs a historic downtown square and older homes with large newer communities on its edges.",
    "Older homes near the square reward careful carpentry and paint prep, while newer yards need landscaping and patios."),
  c("denton-tx", "Denton", D, "Denton County", "moving cleaning assembly painting murals handyman computer-repair dj",
    "Denton is a college town with UNT and Texas Woman's University, a busy square and a strong arts scene.",
    "Student moves, rental turnovers, DJs for events and mural work all have a natural home here."),
  c("grand-prairie-tx", "Grand Prairie", D, "Dallas, Tarrant and Ellis counties", "handyman moving mobile-mechanic towing hvac fence concrete welding",
    "Grand Prairie runs a long way north to south, from older central neighborhoods to newer streets near Joe Pool Lake.",
    "Highways in every direction make mobile mechanics, towing and hauling useful alongside home repair."),
  c("mesquite-tx", "Mesquite", D, "Dallas County", "handyman plumbing electrical fence lawn junk mobile-mechanic painting",
    "Mesquite, just east of Dallas, has many mid-century and 1980s homes that are ready for repairs and refreshes.",
    "Think older pipes and panels, worn fences and cleanout jobs before a sale or new tenant."),
  c("carrollton-tx", "Carrollton", D, "Denton and Dallas counties", "drywall painting flooring garage-door gutters handyman appliance cleaning",
    "Carrollton's mature neighborhoods north of Dallas have big trees and homes that have seen a few decades of soil movement.",
    "Drywall cracks, sticking doors, gutter cleaning and floor replacement come up often."),
  c("richardson-tx", "Richardson", D, "Dallas and Collin counties", "phone-repair computer-repair electrical tree plumbing painting tailoring handyman",
    "Richardson combines the Telecom Corridor and UT Dallas with shaded mid-century neighborhoods.",
    "Tree trimming and updates to 1960s and 1970s homes sit next to tech repair for students and offices."),
  c("lewisville-tx", "Lewisville", D, "Denton County", "moving cleaning auto-detailing hvac handyman pressure-washing assembly towing",
    "Lewisville sits on the I-35E corridor beside Lewisville Lake, with plenty of apartments and family homes.",
    "Apartment moves, pressure washing and vehicle care are practical local needs."),
  c("allen-tx", "Allen", D, "Collin County", "painting epoxy pool window-cleaning catering smart-home handyman makeup",
    "Allen is a family suburb between Plano and McKinney, mostly homes from the 1990s onward.",
    "Repaints, garage floors, pool upkeep and party help are typical here."),
  c("euless-tx", "Euless", D, "Tarrant County", "moving handyman hvac towing locksmith cleaning assembly appliance",
    "Euless is a compact city next to DFW Airport with a large share of apartments and townhomes.",
    "Lockouts, assembly, appliance repair and short-notice moves suit its busy, frequently relocating residents."),
  c("bedford-tx", "Bedford", D, "Tarrant County", "handyman drywall plumbing painting tree gutters appliance garage-door",
    "Bedford's homes were largely built in the 1970s and 1980s, and its streets are well shaded.",
    "Repair and refresh work leads: drywall, fixtures, water heaters, trees and gutters."),
  c("hurst-tx", "Hurst", D, "Tarrant County", "handyman electrical roofing fence mobile-mechanic lawn carpet-cleaning painting",
    "Hurst is a small, settled Mid-Cities community between Fort Worth and DFW Airport.",
    "Maintenance on older roofs, fences and wiring is the everyday work."),
  c("grapevine-tx", "Grapevine", D, "Tarrant County", "photography catering bartending deck pool cleaning window-cleaning dj",
    "Grapevine is known for its historic Main Street, its lake and a calendar full of events.",
    "Alongside home care, short-term stays need cleaners and gatherings need photographers, chefs and bartenders."),
  c("flower-mound-tx", "Flower Mound", D, "Denton County", "landscaping tree pool deck fence epoxy pet-sitting window-cleaning",
    "Flower Mound lies between Lake Grapevine and Lewisville Lake, with roomy lots and mature landscaping.",
    "Outdoor work stands out: trees, landscaping, pools, decks and long fence lines."),
  c("mansfield-tx", "Mansfield", D, "Tarrant County and neighboring counties", "handyman fence concrete lawn garage-door pet-grooming assembly hvac",
    "Mansfield, south of Arlington, has added many newer family neighborhoods around its older downtown.",
    "New owners ask for fences, patios, lawn care and help setting up the house."),
  c("north-richland-hills-tx", "North Richland Hills", D, "Tarrant County", "handyman roofing hvac gutters appliance painting mobile-tire junk",
    "North Richland Hills is a Mid-Cities suburb with a wide mix of home ages.",
    "Roof and gutter checks after spring storms, and AC repairs in summer, are the seasonal peaks."),
  c("keller-tx", "Keller", D, "Tarrant County", "landscaping epoxy deck pool electrical painting pet-sitting cleaning",
    "Keller is a residential city north of Fort Worth with larger homes and yards.",
    "Projects lean toward backyard living: covered patios, lighting, pools and planting."),
  c("southlake-tx", "Southlake", D, "Tarrant County", "builder carpentry woodworking smart-home landscaping pool cleaning catering",
    "Southlake is known for large homes, where finish quality matters as much as speed.",
    "Built-ins, remodels, smart home setups and regular house care are good fits for workers with strong photo portfolios."),
  c("coppell-tx", "Coppell", D, "Dallas County", "painting flooring tile cleaning smart-home moving lawn computer-repair",
    "Coppell is a leafy family city on the north side of DFW Airport.",
    "Homes from the 1980s and 1990s bring floor, paint and bathroom updates."),
  c("rowlett-tx", "Rowlett", D, "Dallas and Rockwall counties", "roofing fence pressure-washing handyman welding lawn gutters towing",
    "Rowlett is wrapped by Lake Ray Hubbard, with many homes near the water.",
    "Wind off the lake and storm seasons keep roof, fence and exterior cleaning work coming."),
  c("wylie-tx", "Wylie", D, "Collin County", "fence concrete tv-mounting smart-home assembly lawn pet-grooming painting",
    "Wylie, near Lavon Lake, has grown from a small town into a busy suburb with many newer homes.",
    "Typical jobs are first-year ones: fences, patios, mounting, assembly and lawn care."),
  c("austin-tx", "Austin", A, "Travis County", "handyman moving cleaning hvac murals photography phone-repair landscaping",
    "Austin has old central neighborhoods, fast-growing apartment districts and a lot of creative work.",
    "Movers, cleaners, AC techs and muralists all have plenty to do, and water-wise landscaping matters."),
  c("round-rock-tx", "Round Rock", A, "Williamson County", "handyman garage-door painting pool hvac lawn epoxy moving",
    "Round Rock is a large suburb north of Austin with many family homes.",
    "Garage, yard and summer cooling jobs are the regulars."),
  c("cedar-park-tx", "Cedar Park", A, "Williamson County", "fence deck pressure-washing tree window-cleaning smart-home handyman duct-cleaning",
    "Cedar Park, northwest of Austin, sits at the edge of the Hill Country among cedar and oak.",
    "Trees, fences, decks and allergy-season air cleaning come up often."),
  c("pflugerville-tx", "Pflugerville", A, "Travis County", "assembly tv-mounting lawn handyman cleaning concrete pet-sitting mobile-mechanic",
    "Pflugerville is a growing suburb northeast of Austin with many newer homes.",
    "Setup jobs, lawn care and driveway or patio concrete are common."),
  c("georgetown-tx", "Georgetown", A, "Williamson County", "carpentry painting landscaping handyman gutters appliance upholstery pet-sitting",
    "Georgetown combines a historic courthouse square with large retirement and family communities.",
    "Dependable small repairs, restoration carpentry and yard help are valued here."),
  c("leander-tx", "Leander", A, "Williamson County", "fence epoxy smart-home tv-mounting landscaping pool garage-door cleaning",
    "Leander has been one of the faster growing cities in the Austin area, with street after street of new homes.",
    "New owners add fences, landscaping, garage floors and smart devices."),
  c("kyle-tx", "Kyle", A, "Hays County", "handyman lawn moving assembly fence mobile-mechanic hvac painting",
    "Kyle sits on I-35 south of Austin and has grown quickly with commuter households.",
    "Practical help leads: moving, assembly, lawn, fence and car work at home."),
  c("buda-tx", "Buda", A, "Hays County", "welding fence concrete handyman tree catering dj pet-grooming",
    "Buda keeps a small-town main street while new neighborhoods fill in around it.",
    "Gates, fences and patios, plus local events that need food and music."),
  c("san-marcos-tx", "San Marcos", A, "Hays County", "moving cleaning assembly murals phone-repair computer-repair dj junk",
    "San Marcos is home to Texas State University and the spring-fed river through town.",
    "Student moves and rental turnovers drive cleaning, hauling, assembly and tech repair."),
  c("hutto-tx", "Hutto", A, "Williamson County", "lawn fence concrete assembly tv-mounting handyman pet-sitting appliance",
    "Hutto is a small city east of Round Rock that has added many new homes.",
    "Fencing, yard setup and help getting settled are typical."),
  c("houston-tx", "Houston", H, "Harris County", "hvac handyman plumbing electrical moving pressure-washing towing roofing",
    "Houston is huge and spread out, so a nearby pro saves real driving time.",
    "Humidity and storms bring mildew, roof leaks and AC breakdowns, and flooded rooms need drywall and floor work."),
  c("sugar-land-tx", "Sugar Land", H, "Fort Bend County", "pool landscaping painting cleaning hvac window-cleaning catering tile",
    "Sugar Land is a planned-community city southwest of Houston with many HOA neighborhoods.",
    "Exterior upkeep, pools, yards and home entertaining are the common requests."),
  c("katy-tx", "Katy", H, "Harris, Fort Bend and Waller counties", "epoxy fence smart-home pool assembly lawn pet-grooming hvac",
    "Katy covers a small historic city and a much wider fast-growing area west of Houston.",
    "Newer homes bring garage, fence, smart home and pool jobs."),
  c("the-woodlands-tx", "The Woodlands", H, "Montgomery County", "tree gutters roofing pressure-washing deck landscaping window-cleaning photography",
    "The Woodlands is built among tall pines north of Houston.",
    "Tree work, gutters, roof debris and washing off green growth are regular jobs."),
  c("pearland-tx", "Pearland", H, "Brazoria County and neighbors", "handyman painting hvac fence cleaning appliance garage-door mobile-mechanic",
    "Pearland is a large suburb south of Houston with mostly newer single-family homes.",
    "Fence repair after storms, AC service and repaints are frequent."),
  c("pasadena-tx", "Pasadena", H, "Harris County", "welding mobile-mechanic handyman roofing plumbing electrical junk towing",
    "Pasadena is an industrial and working city southeast of Houston, where many residents are skilled tradespeople themselves.",
    "It is a strong place for welders and mechanics to list side work, and for older homes needing repairs."),
  c("league-city-tx", "League City", H, "Galveston County and Harris County", "roofing pressure-washing electrical deck auto-detailing hvac pet-sitting flooring",
    "League City sits between Houston and Galveston, close to the water.",
    "Salt air and storm season make exterior washing, roof checks and backup power wiring useful."),
  c("conroe-tx", "Conroe", H, "Montgomery County", "deck tree welding pool handyman towing lawn concrete",
    "Conroe is the Montgomery County seat, with Lake Conroe on its west side.",
    "Lake homes need deck and exterior work, and wooded lots need tree care."),
  c("spring-tx", "Spring", H, "Harris County", "handyman hvac tree gutters carpet-cleaning moving locksmith painting",
    "Spring is a large unincorporated community north of Houston.",
    "Established wooded neighborhoods bring tree, gutter, repair and AC work."),
  c("cypress-tx", "Cypress", H, "Harris County", "pool epoxy landscaping smart-home cleaning fence dj barber",
    "Cypress is a fast-growing unincorporated area northwest of Houston.",
    "Master-planned neighborhoods mean pool, garage, yard and family event jobs."),
  c("baytown-tx", "Baytown", H, "Harris and Chambers counties", "welding roofing hvac mobile-mechanic handyman plumbing pressure-washing junk",
    "Baytown sits on Galveston Bay east of Houston, with many shift workers.",
    "Weather-worn exteriors, vehicle repair at home and metal work are common needs."),
  c("missouri-city-tx", "Missouri City", H, "Fort Bend and Harris counties", "painting flooring plumbing lawn catering barber cleaning hvac",
    "Missouri City is an established suburb southwest of Houston.",
    "Updating floors and paint, keeping yards and hiring help for family gatherings lead the list."),
];

export const cityBySlug = (slug: string) => cities.find((x) => x.slug === slug);
export const metroBySlug = (slug: string) => metros.find((x) => x.slug === slug);
