export const categories = [
  "All Projects",
  "Social Media Design",
  "Print Design",
  "Branding & Identity",
  "Marketing Materials",
  "Digital Design",
] as const;

export type ProjectCategory = (typeof categories)[number];
type WorkCategory = Exclude<ProjectCategory, "All Projects">;

type ProjectBase = {
  id: string;
  title: string;
  subtitle?: string;
  category: WorkCategory;
  label: string;
  image: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square";
  imageFit?: "cover" | "contain";
  discipline?: string;
  gallery?: {
    image: string;
    alt: string;
    caption: string;
    aspect: "portrait" | "landscape" | "square";
  }[];
};

type CaseStudyDetails = {
  overview: string;
  challenge: string;
  objectives: string[];
  direction: string;
  execution: string;
  presentation: string;
  tools: string[];
};

export type Project = ProjectBase &
  (CaseStudyDetails & { imageOnly?: false } | { imageOnly: true });

export const portfolioProjects: Project[] = [
  {
    id: "haveno-property-flyer",
    title: "A Visit Away",
    subtitle: "Haveno property flyer & presentation concepts",
    category: "Print Design",
    discipline: "Graphic Design · Promotional Print Design",
    label: "Self-initiated promotional design concept",
    image: "/images/print/haveno-property-flyer-presentation.jpg",
    alt: "Haveno real-estate flyer design concept with a blue city skyline, property price, buying and leasing services, feature list, and sample contact details",
    aspect: "landscape",
    gallery: [
      {
        image: "/images/print/haveno-property-flyer-hand-mockup.jpg",
        alt: "A hand-held mockup of the blue Haveno property flyer, showing an angled city skyline cover, sample price, property services, features, and QR code",
        caption: "01 — Hand-held flyer mockup",
        aspect: "landscape",
      },
      {
        image: "/images/print/haveno-property-flyer-presentation.jpg",
        alt: "A pair of Haveno property flyer presentation mockups featuring a city skyline, $100,000 sample price, buying and leasing services, property features, and placeholder contact information",
        caption: "02 — Flyer design presentation",
        aspect: "landscape",
      },
    ],
    overview:
      "A promotional real-estate flyer and mockup concept featuring the Haveno name shown in the artwork. A vivid blue city skyline leads into a structured property flyer with a sample price, service list, home features, and contact area.",
    challenge:
      "Present property services and illustrative listing details in a flyer that is easy to scan, while keeping the city imagery and property information visually connected.",
    objectives: [
      "Create a clear hierarchy between the headline, sample price, services, property features, and contact details.",
      "Use the skyline and blue palette to establish a consistent real-estate visual direction.",
      "Show the flyer design in both hand-held and paired presentation mockups.",
    ],
    direction:
      "A saturated blue, charcoal, and white palette pairs a city-skyline photograph with angled graphic divisions. Bright blue icons and highlights organize the informational sections.",
    execution:
      "The flyer presents the headline “Your New Property is Just a Visit Away,” a sample $100,000 starting price, and sections for home buying, home selling, rental and leasing, and investment property. A property-features list, supporting descriptive copy, contact strip, and QR graphic complete the layout. The artwork is shown as a hand-held mockup and as a paired flyer presentation.",
    presentation:
      "Presented as sample promotional print artwork. The Haveno identity, property and service claims, listed price, contact information, city details, and QR code are illustrative placeholders; this is not a real listing, transaction, or brand affiliation.",
    tools: [
      "Promotional Layout Study",
      "Typography & Visual Composition",
      "Architectural Image Presentation",
      "Print Design Concept",
    ],
  },
  {
    id: "modern-living",
    title: "Modern Living",
    subtitle: "A property presentation through contemporary design",
    category: "Print Design",
    discipline: "Graphic Design · Promotional Print Design",
    label: "Self-initiated promotional design concept",
    image: "/images/print/modern-living-property-flyer-design.png",
    alt: "Modern Living real estate promotional flyer concept featuring a contemporary residence, interior photographs, property highlights, and a bronze price banner",
    aspect: "portrait",
    imageFit: "contain",
    gallery: [
      {
        image: "/images/print/modern-living-property-flyer-mockup.png",
        alt: "Mockup presentation of the Modern Living promotional flyer on a tabletop, showing a modern property, illustrative highlights, sample price, and placeholder contact details",
        caption: "01 — Property flyer mockup",
        aspect: "square",
      },
      {
        image: "/images/print/modern-living-property-flyer-design.png",
        alt: "Full-page Modern Living promotional flyer design with a modern house, supporting interior photos, listing highlights, and illustrative listing details",
        caption: "02 — Promotional flyer design",
        aspect: "square",
      },
    ],
    overview:
      "A promotional real estate flyer concept for an imagined property listing. The design highlights a modern architectural exterior alongside selected interior spaces, combining property imagery, structured information, and a refined layout to create an informative yet visually appealing presentation.",
    challenge:
      "Create a professional property advertisement that presents architectural features, interior highlights, and essential listing information in a clear and visually engaging format.",
    objectives: [
      "Establish a strong visual hierarchy for the property title, highlights, and listing details.",
      "Showcase exterior and interior photography through a balanced image composition.",
      "Create a polished and reusable layout suitable for real estate promotional materials.",
    ],
    direction:
      "A deep forest green, warm bronze, and soft cream palette creates a sophisticated and contemporary visual identity. Clean typography, geometric sections, architectural photography, and subtle accent details bring structure and elegance to the overall composition.",
    execution:
      "A real estate promotional flyer concept featuring a prominent modern residential exterior, supporting interior photographs, a property highlights section, and a featured price banner. Contact information and location details are arranged along the bottom to complete the advertisement layout.",
    presentation:
      "Presented as sample real estate advertising artwork only. The property, listing information, pricing, and contact details are illustrative placeholders and are not associated with an actual property listing or real estate transaction.",
    tools: [
      "SVG Vector Artwork",
      "Promotional Layout Study",
      "Typography & Visual Composition",
      "Architectural Image Presentation",
      "Print Design Concept",
    ],
  },
  {
    id: "dot-and-key-sunscreen",
    title: "Dot & Key Sunscreen",
    subtitle: "A citrus-bright skincare product advertisement",
    category: "Social Media Design",
    label: "Self-initiated advertising concept",
    image: "/images/social-media/dot-and-key-vitamin-c-sunscreen.jpg",
    alt: "Dot & Key Vitamin C + E sunscreen social advertisement concept in vibrant citrus orange with product-focused composition",
    aspect: "portrait",
    overview:
      "A self-initiated skincare advertisement concept for Dot & Key Vitamin C + E sunscreen. An orange-toned product scene pairs a centered sunscreen tube with citrus fruit, tropical leaves, and bold campaign typography.",
    challenge:
      "Make the sunscreen the clear hero while giving the promotional layout a fresh, energetic skincare feel.",
    objectives: [
      "Keep the product prominent and easy to recognize.",
      "Use citrus imagery and color to support the fresh campaign direction.",
      "Balance the headline, product information, and supporting graphics in a portrait layout.",
    ],
    direction:
      "Bright orange tones, fresh citrus, and tropical leaf details create an energetic backdrop. A centered product pack and expressive headline establish the main reading order.",
    execution:
      "The concept places a Vitamin C + E sunscreen tube between orange slices on a vivid orange ground. Palm leaves, benefit icons, and the closing line “Be confident. Be you.” complete the promotional composition.",
    presentation:
      "Presented as a self-initiated advertising concept. It is not affiliated with or commissioned by Dot & Key, and no product claims are independently verified.",
    tools: [
      "Social Media Advertisement",
      "Product-Focused Composition",
      "Typography & Visual Hierarchy",
      "Digital Art Direction",
    ],
  },
  {
    id: "boat-premium-earbuds",
    title: "boAt Premium Earbuds",
    subtitle: "A premium audio campaign in muted sage",
    category: "Social Media Design",
    label: "Self-initiated advertising concept",
    image: "/images/social-media/boat-premium-earbuds.jpg",
    alt: "boAt premium earbuds social advertisement concept with green wireless earbuds floating above a geometric pedestal on a textured sage background",
    aspect: "portrait",
    overview:
      "A self-initiated consumer-technology advertisement concept for premium boAt earbuds. Two green wireless earbuds and their charging case float above a geometric display plinth.",
    challenge:
      "Give the earbuds a premium product presentation while keeping the case and earbud details as the visual focus.",
    objectives: [
      "Make the product silhouette and charging case the focal point.",
      "Use typography and simple shapes to suggest a polished, modern campaign.",
      "Build visual depth without overcrowding the product composition.",
    ],
    direction:
      "A muted sage palette, textured background, oversized headline, and quiet geometric forms create contrast while keeping the product presentation restrained.",
    execution:
      "The advertisement pairs the “Premium boAt Airbuds” headline with a floating set of green earbuds and a charging case. A geometric pedestal, subtle oversized background lettering, and soft shadows add depth.",
    presentation:
      "Presented as a self-initiated advertising concept. It is not affiliated with or commissioned by boAt, and no product claims are independently verified.",
    tools: [
      "Social Media Advertisement",
      "Product-Focused Composition",
      "Typography & Visual Hierarchy",
      "Digital Art Direction",
    ],
  },
  {
    id: "lotus-face-cream",
    title: "Lotus Face Cream",
    subtitle: "An orange-toned skincare product campaign",
    category: "Social Media Design",
    label: "Self-initiated advertising concept",
    image: "/images/social-media/lotus-face-cream-ad.jpg",
    alt: "Lotus Face Cream advertisement concept with a centered orange tube, lotus-flower emblem, and tiered orange podium against a bright geometric backdrop",
    aspect: "portrait",
    overview:
      "A skincare product advertisement concept featuring a Lotus Face Cream tube centered against a vivid orange geometric backdrop and staged on a tiered display.",
    challenge:
      "Create a strong product hero image with a clear relationship between the product name, flower emblem, and warm campaign color.",
    objectives: [
      "Keep the face cream packaging centered and easy to read.",
      "Use the lotus emblem and warm color to create a memorable visual anchor.",
      "Give the product a dimensional presentation with simple display forms.",
    ],
    direction:
      "A saturated orange palette, triangular framing, and stepped podium create a bold, clean product stage. The lotus-flower emblem adds a botanical accent.",
    execution:
      "The portrait ad centers the orange cream tube above a series of rounded display steps, with “Lotus Face Cream” and product copy visible on the pack.",
    presentation:
      "Presented as a self-initiated product-ad concept for portfolio display. It is not affiliated with or commissioned by the featured brand, and no skincare claims are independently verified.",
    tools: [
      "Social Media Advertisement",
      "Product Staging Concept",
      "Colour & Composition",
      "Digital Art Direction",
    ],
  },
  {
    id: "herbavore-bakuchiol",
    title: "Herbavore Bakuchiol",
    subtitle: "A serum campaign in layered violet",
    category: "Social Media Design",
    label: "Self-initiated advertising concept",
    image: "/images/social-media/herbavore-bakuchiol-serum-ad.jpg",
    alt: "Herbavore Bakuchiol serum advertisement concept with a glass dropper bottle on a violet geometric pedestal and a flowing line",
    aspect: "portrait",
    overview:
      "A product-focused serum advertisement with a glass dropper bottle displayed against a saturated violet backdrop. The composition also includes a profile illustration, cloud form, ribbed panel, and sweeping line.",
    challenge:
      "Use decorative background elements without taking attention away from the serum bottle and its label.",
    objectives: [
      "Place the serum bottle at the center of the visual hierarchy.",
      "Create depth through contrasting textures and geometric forms.",
      "Pair product information with supporting brand imagery.",
    ],
    direction:
      "Rich purple tones, vertically ribbed texture, and an elevated violet plinth create a cohesive product stage. A light flowing line adds movement around the bottle.",
    execution:
      "The ad presents the Bakuchiol dropper bottle on a raised platform with the label text “Natural Retinol Alternative.” A white profile mark and soft cloud detail balance the upper corner.",
    presentation:
      "Presented as a self-initiated product-ad concept for portfolio display. It is not affiliated with or commissioned by the featured brands, and no ingredient or skincare claims are independently verified.",
    tools: [
      "Social Media Advertisement",
      "Product-Focused Composition",
      "Colour & Visual Hierarchy",
      "Digital Art Direction",
    ],
  },
  {
    id: "nuface-beauty-tech",
    title: "NuFACE Beauty Tech",
    subtitle: "A technology-led facial-care campaign",
    category: "Social Media Design",
    label: "Self-initiated advertising concept",
    image: "/images/social-media/nuface-beauty-tech-ad.jpg",
    alt: "NuFACE Beauty Tech advertisement concept showing a white facial-care device and cream against a sculptural teal backdrop",
    aspect: "portrait",
    overview:
      "A beauty-tech advertisement concept presenting a white facial-care device alongside a skincare tube. Teal architectural shapes create a clean, technology-inspired product scene.",
    challenge:
      "Present two related products in one composition while keeping the device, campaign headline, and supporting message easy to scan.",
    objectives: [
      "Show the device and skincare product together as a clear product pairing.",
      "Create a strong reading hierarchy between headline and product details.",
      "Use the background structure to frame rather than compete with the products.",
    ],
    direction:
      "A cool aqua palette, curved arch, and fluted vertical panels create a polished backdrop for the white products and restrained typography.",
    execution:
      "The layout features the headline “The Future of Facial Care,” supporting campaign copy, a handheld facial-care device, and a matching product tube arranged on staggered teal plinths.",
    presentation:
      "Presented as a self-initiated product-ad concept for portfolio display. It is not affiliated with or commissioned by NuFACE, and no beauty or product claims are independently verified.",
    tools: [
      "Social Media Advertisement",
      "Product Pairing & Layout",
      "Typography & Visual Hierarchy",
      "Digital Art Direction",
    ],
  },
  {
    id: "special-falooda",
    title: "Special Falooda",
    subtitle: "A vivid campaign for a chilled drink",
    category: "Social Media Design",
    label: "Self-initiated advertising concept",
    image: "/images/social-media/special-falooda-ad.jpg",
    alt: "Special Falooda advertisement concept with a layered fruit-topped drink in front of oversized red type and small dessert illustrations",
    aspect: "portrait",
    overview:
      "A bold drink advertisement concept built around a large glass of layered falooda. Oversized red lettering, a short campaign line, and small dessert illustrations create a lively promotional graphic.",
    challenge:
      "Make the colorful drink stand out against a type-heavy background while keeping the campaign message readable.",
    objectives: [
      "Make the drink the central focal point.",
      "Use oversized typography to create energy and repetition.",
      "Retain clear contrast for the headline and supporting campaign line.",
    ],
    direction:
      "A deep red field and bold white type frame the vivid layers of the drink. Small food illustrations on the light border add a playful secondary detail.",
    execution:
      "The poster-style ad uses “Special Falooda” and the line “A Chilled Fusion of Flavors in Every Sip” around a prominent glass of layered, fruit-topped drink.",
    presentation:
      "Presented as a self-initiated beverage-ad concept for portfolio display. No business affiliation, product release, or campaign results are implied.",
    tools: [
      "Social Media Advertisement",
      "Food & Beverage Composition",
      "Typography & Visual Hierarchy",
      "Digital Art Direction",
    ],
  },
  {
    id: "gigi-acnon",
    title: "GIGI Laboratories ACNON",
    subtitle: "A cool-toned skincare product presentation",
    category: "Social Media Design",
    label: "Self-initiated advertising concept",
    image: "/images/social-media/gigi-laboratories-acnon-ad.jpg",
    alt: "GIGI Laboratories ACNON skincare products staged on pale blue geometric platforms in a softly ribbed blue setting",
    aspect: "portrait",
    overview:
      "A skincare product advertisement concept featuring two white GIGI Laboratories ACNON packages arranged on geometric platforms in a cool blue setting.",
    challenge:
      "Present two products clearly in a quiet, minimal composition without losing the contrast and hierarchy of their labels.",
    objectives: [
      "Show both skincare products as part of one coordinated range.",
      "Use simple geometry to create a structured product display.",
      "Keep the cool palette light and consistent across the composition.",
    ],
    direction:
      "Soft blue tones, subtle vertical ribs, and curved architectural forms frame the white packages while preserving a calm, clinical visual mood.",
    execution:
      "The portrait layout places an ACNON bottle and day-control moisturizer tube on separate pale blue plinths, with a circular backdrop and matching blue vertical panels.",
    presentation:
      "Presented as a self-initiated product-ad concept for portfolio display. It is not affiliated with or commissioned by GIGI Laboratories, and no skincare claims are independently verified.",
    tools: [
      "Social Media Advertisement",
      "Product Range Presentation",
      "Colour & Visual Hierarchy",
      "Digital Art Direction",
    ],
  },
  {
    id: "ziks-jersey",
    title: "ZIK'S JERSEY",
    subtitle: "A visual identity built for sport and self-expression",
    category: "Branding & Identity",
    discipline: "Brand Identity · Sportswear & Merchandise",
    label: "Visual identity project",
    image: "/images/branding/ziks-jersey-identity-board.png",
    alt: "ZIK'S JERSEY identity board pairing an orange, white, and deep navy palette with bold typography and branded jersey mockups",
    aspect: "portrait",
    imageFit: "contain",
    gallery: [
      {
        image: "/images/branding/ziks-jersey-merchandise-watch.png",
        alt: "ZIK'S JERSEY branding applied to dark sportswear and a smartwatch with a bright orange accent field",
        caption: "01 — Apparel and smartwatch applications",
        aspect: "portrait",
      },
      {
        image: "/images/branding/ziks-jersey-apparel-merchandise.jpg",
        alt: "ZIK'S JERSEY identity shown on wristbands, a bottle, a hoodie, and a sports smartwatch against a dark background",
        caption: "02 — Merchandise and accessories",
        aspect: "portrait",
      },
      {
        image: "/images/branding/ziks-jersey-logo-social-identity.png",
        alt: "Geometric ZIK'S JERSEY logo variations on orange and navy fields, with a construction study and social profile presentation",
        caption: "03 — Mark exploration and social identity",
        aspect: "portrait",
      },
      {
        image: "/images/branding/ziks-jersey-identity-board.png",
        alt: "ZIK'S JERSEY identity board with typography, orange, white, and navy palette, stitched badge, and jersey mockup",
        caption: "04 — Identity system and jersey",
        aspect: "portrait",
      },
      {
        image: "/images/branding/ziks-jersey-cap-and-teamwear.png",
        alt: "ZIK'S JERSEY branding applied to a navy cap, team jersey, and printed collateral",
        caption: "05 — Teamwear and printed collateral",
        aspect: "portrait",
      },
      {
        image: "/images/branding/ziks-jersey-football-and-accessories.png",
        alt: "ZIK'S JERSEY geometric mark applied to a football, drawstring bag, and branded smartwatch interface",
        caption: "06 — Football and digital applications",
        aspect: "portrait",
      },
    ],
    overview:
      "Bringing a brand to life goes beyond creating a beautiful logo. It is about building a visual identity that gives the brand its own personality, communicates its essence, and makes it recognisable. For ZIK'S JERSEY, the identity brings a distinctive mark and visual language across sportswear, merchandise, and digital presentations.",
    challenge:
      "Develop a recognisable visual identity that communicates ZIK'S JERSEY's personality and carries consistently from the core logo to apparel, merchandise, and digital touchpoints.",
    objectives: [
      "Create a distinctive geometric brand mark and flexible logo applications.",
      "Build a cohesive colour and typography system with a clear, sport-inspired personality.",
      "Show how the identity extends across jerseys, accessories, merchandise, and digital placements.",
    ],
    direction:
      "A vivid orange, white, and deep navy palette balances energetic contrast with a dark, premium feel. A geometric Z-inspired symbol anchors the system, while bold display typography gives the identity a confident sportswear character.",
    execution:
      "The identity presentation brings together the geometric logo, mark exploration, colour palette, and typography. Branded applications show the system on jerseys, teamwear, caps, wristbands, bottles, hoodies, a smartwatch, a football, printed collateral, and a social profile.",
    presentation:
      "Presented as a visual identity project for ZIK'S JERSEY using the supplied brand artwork and applications. No additional claims about commissioning, brand launch, or product availability are made.",
    tools: [
      "Visual Identity Development",
      "Logo System & Mark Exploration",
      "Typography & Colour Palette",
      "Apparel and Merchandise Applications",
      "Digital Brand Presentation",
    ],
  },
  {
    id: "arkan-brand-identity",
    title: "ARKAN",
    subtitle: "Architecture & engineering brand identity",
    category: "Branding & Identity",
    discipline: "Brand Identity · Architecture & Engineering",
    label: "Brand identity presentation",
    image: "/images/branding/arkan-office-and-website.jpg",
    alt: "ARKAN identity presentation combining an architectural office wall sign and a desktop website mockup",
    aspect: "portrait",
    gallery: [
      {
        image: "/images/branding/arkan-office-and-website.jpg",
        alt: "ARKAN wall signage and website mockup featuring an architectural project, navigation, and service metrics",
        caption: "01 — Office Sign & Website",
        aspect: "portrait",
      },
      {
        image: "/images/branding/arkan-stationery.jpg",
        alt: "ARKAN branded notebooks and pen in black, off-white, and deep green",
        caption: "02 — Stationery",
        aspect: "portrait",
      },
      {
        image: "/images/branding/arkan-employee-id.jpg",
        alt: "ARKAN employee identification badge mockup with a portrait and architectural engineer title",
        caption: "03 — Employee ID",
        aspect: "portrait",
      },
      {
        image: "/images/branding/arkan-business-cards.jpg",
        alt: "ARKAN business card mockups with contact details and geometric brand accents",
        caption: "04 — Business Cards",
        aspect: "portrait",
      },
      {
        image: "/images/branding/arkan-brand-brochure.jpg",
        alt: "ARKAN brochure and architectural presentation mockups with the phrase Building with Purpose",
        caption: "05 — Brochure Presentation",
        aspect: "portrait",
      },
      {
        image: "/images/branding/arkan-building-banners.jpg",
        alt: "ARKAN black, green, and off-white vertical banners displayed outside a modern building",
        caption: "06 — Exterior Banners",
        aspect: "portrait",
      },
      {
        image: "/images/branding/arkan-brand-applications.jpg",
        alt: "ARKAN identity board with logo construction, color palette, hard hat, and branded workwear",
        caption: "07 — Identity & Workwear",
        aspect: "portrait",
      },
    ],
    overview:
      "An architecture and engineering visual identity presented through an angular monogram and ARKAN wordmark. The supplied mockups carry the identity across a wall sign, desktop website, stationery, employee ID, business cards, brochure, exterior banners, and workwear.",
    challenge:
      "Keep a consistent, professional identity across digital, printed, workplace, and staff applications.",
    objectives: [
      "Establish a recognizable logo and restrained color palette.",
      "Apply the identity consistently across web, stationery, and signage.",
      "Show the system in context through coordinated mockups.",
    ],
    direction:
      "Black, off-white, and deep green create a refined architectural palette. The angular monogram, generous spacing, and geometric accents are repeated across the applications.",
    execution:
      "The presentation pairs a building-themed website with an office wall sign, then extends the visual system to notebooks, a pen, an employee badge, business cards, a brochure, exterior banners, and branded workwear.",
    presentation:
      "The supplied artwork is presented as an identity and application study. Names, contact details, service claims, and figures visible in the mockups are shown as artwork and have not been independently verified.",
    tools: ["Tools not specified"],
  },
  {
    id: "cup-of-c-cafe",
    title: "Cup of C",
    subtitle: "Café signage and a take-away cup",
    category: "Marketing Materials",
    discipline: "Café Promotion · Signage & Packaging",
    label: "Promotional design concept",
    image: "/images/marketing/cup-of-c-cafe-signage.jpg",
    alt: "Cup of C café promotion shown on a round storefront sign, hanging banner, and iced drink cup",
    aspect: "square",
    overview:
      "A café promotion presentation built around the “Cup of C” wordmark. A storefront scene brings together a round projecting sign, a tall fabric banner, and an iced drink cup carrying the same playful mark.",
    challenge:
      "Make the café name and cup symbol easy to recognize across street-facing signage and a takeaway drink.",
    objectives: [
      "Keep the Cup of C logo recognizable across different placements.",
      "Pair storefront signage with branded drink packaging.",
      "Show the café identity in a warm, inviting shop environment.",
    ],
    direction:
      "A high-contrast black-and-cream logo with a steaming cup motif stands out against warm café lighting, dark banner fabric, and the amber tones of an iced drink.",
    execution:
      "The visual presentation shows a circular exterior sign, a matching hanging banner with the line “Sip · Enjoy · Repeat,” and a clear cup printed with the logo. A menu board and counter scene add context to the café setting.",
    presentation:
      "Shown as promotional design artwork based on the supplied image. The presentation does not establish a client relationship, business launch, or production status.",
    tools: [
      "Café Promotional Design",
      "Logo Application",
      "Signage & Packaging Presentation",
    ],
  },
  {
    id: "blue-canopy-popup",
    title: "Blue Canopy Pop-Up",
    subtitle: "A branded café stall for an outdoor event",
    category: "Marketing Materials",
    discipline: "Event Promotion · Pop-Up Display",
    label: "Promotional design concept",
    image: "/images/marketing/blue-canopy-popup-cafe.jpg",
    alt: "Outdoor café pop-up with a matching deep-blue canopy and service counter, coffee equipment, pastry display, and an A-frame menu",
    aspect: "square",
    overview:
      "An outdoor café stall presentation with coordinated deep-blue canopy and counter graphics. Coffee equipment, a pastry case, seating, and a freestanding menu sign show the proposed display in an event setting.",
    challenge:
      "Make a temporary café stand identifiable while keeping the main counter, service equipment, and menu presentation visually organized.",
    objectives: [
      "Carry one bold visual identity across the canopy and front counter.",
      "Keep the stall recognizable within a busy outdoor setting.",
      "Show menu information in a separate, easy-to-spot display.",
    ],
    direction:
      "A rich blue canopy and counter create a cohesive focal point, contrasted with light lettering and a simple café menu presentation.",
    execution:
      "The supplied scene includes the branded canopy and counter skirt, an espresso station, a pastry display, nearby seating, and an A-frame board with a drink image and menu layout.",
    presentation:
      "Shown as an outdoor event display concept based on the supplied image. The stall and café branding are presented for portfolio viewing only; no event or commercial deployment is claimed.",
    tools: [
      "Event Display Design",
      "Pop-Up Stall Branding",
      "Promotional Layout Presentation",
    ],
  },
  {
    id: "master-every-season",
    title: "Master Every Season",
    subtitle: "A minimal embroidered cap concept",
    category: "Marketing Materials",
    discipline: "Apparel Graphics · Product Mockup",
    label: "Promotional design concept",
    image: "/images/marketing/master-every-season-cap.jpg",
    alt: "Front-and-back mockup of a black cap with an angular embroidered emblem at the front and “Master Every Season” embroidered above the rear strap",
    aspect: "landscape",
    overview:
      "A front-and-back cap presentation focused on a compact embroidered emblem. The reverse view pairs the adjustable strap with the line “Master Every Season.”",
    challenge:
      "Make a small front-facing cap mark feel distinctive while using the rear panel for a second detail without overcrowding the product.",
    objectives: [
      "Create a simple, high-contrast emblem suited to embroidery.",
      "Show the cap from both the front and back.",
      "Balance the front mark with a short line of rear embroidery.",
    ],
    direction:
      "A restrained all-black cap and dark studio setting let the fine light-colored front emblem and curved back lettering stand out.",
    execution:
      "The product mockup presents the structured cap from two angles, highlighting the front embroidery, rear “Master Every Season” lettering, and adjustable metal clasp.",
    presentation:
      "Presented as a cap graphic and product visualization based on the supplied image. No product release or commercial availability is implied.",
    tools: [
      "Apparel Graphic Design",
      "Embroidery Placement Study",
      "Product Mockup Presentation",
    ],
  },
  {
    id: "ronshu-corner",
    title: "Ronshu Corner",
    subtitle: "A pop-up food brand identity in use",
    category: "Marketing Materials",
    discipline: "Brand Promotion · Food Service",
    label: "Promotional design concept",
    image: "/images/marketing/ronshu-corner-brand-applications.jpg",
    alt: "Ronshu Corner pop-up food identity board with a chef illustration, alternate logo versions, social profile, takeaway cup, sign, and apron",
    aspect: "square",
    overview:
      "A visual presentation for Ronshu Corner, a pop-up food identity. The chef illustration and wordmark are shown alongside logo variations, a social profile, takeaway packaging, storefront signage, and apron branding.",
    challenge:
      "Keep a character-led food logo recognizable while adapting it to small digital placements and different physical surfaces.",
    objectives: [
      "Build a recognizable primary logo around the illustrated chef.",
      "Show alternate, monochrome, transparent, and profile-ready logo treatments.",
      "Present the identity across takeaway packaging, signage, and an apron.",
    ],
    direction:
      "A navy wordmark and illustrated crest pair with warm cream and restrained gold accents, giving the pop-up presentation a classic hospitality feel.",
    execution:
      "The supplied board combines the primary Ronshu Corner logo with alternate and black-and-white versions, a social profile treatment, a takeaway cup, a projecting shop sign, and an apron application.",
    presentation:
      "Shown as brand-promotion artwork based on the supplied image. No additional claims about commissioning, opening status, or commercial use are made.",
    tools: [
      "Logo Application",
      "Hospitality Brand Presentation",
      "Packaging & Signage Mockups",
    ],
  },
  {
    id: "cafe-logo-applications",
    title: "Café Logo Applications",
    subtitle: "An illustrated drink emblem across cups and signage",
    category: "Marketing Materials",
    discipline: "Hospitality Promotion · Logo Applications",
    label: "Promotional design concept",
    image: "/images/marketing/illustrated-cafe-sign-and-cup.jpg",
    alt: "Illustrated café emblem showing hands shaking a drink, applied to a takeaway cup and a deep-blue projecting storefront sign",
    aspect: "landscape",
    overview:
      "A compact café identity presentation centered on an illustration of hands shaking a drink. The emblem and bold wordmark appear on a takeaway cup and a projecting exterior sign.",
    challenge:
      "Keep a detailed illustrated emblem legible and cohesive when applied to both a small cup and a larger street-facing sign.",
    objectives: [
      "Make the illustrated drink emblem the main point of recognition.",
      "Maintain a consistent logo treatment across packaging and signage.",
      "Contrast the navy display elements against a clean, light background.",
    ],
    direction:
      "A navy wordmark and circular illustration create a strong focal point, while white surfaces keep the cup and sign applications clean and readable.",
    execution:
      "The supplied presentation pairs the round illustrated emblem with a takeaway cup and a projecting rectangular sign on a building exterior.",
    presentation:
      "Presented as café promotional artwork based on the supplied image. No additional brand, client, or commercial launch claims are implied.",
    tools: [
      "Illustrated Logo Application",
      "Packaging Presentation",
      "Exterior Signage Mockup",
    ],
  },
  {
    id: "portfolio-sections",
    title: "Portfolio Sections",
    category: "Digital Design",
    label: "Digital Design",
    image:
      "/images/digital/506757186_1854879375355007_1380201085175314025_n.jpg",
    alt: "Black-and-white portfolio thank-you page with a portrait image and oversized typography",
    aspect: "landscape",
    imageOnly: true,
    gallery: [
      {
        image:
          "/images/digital/506757186_1854879375355007_1380201085175314025_n.jpg",
        alt: "Portfolio thank-you page with a portrait and oversized thank-you type",
        caption: "01 — Thank You",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506470937_1854879288688349_4950520022440959304_n.jpg",
        alt: "Portfolio extras page with an illustrated portrait and large type",
        caption: "02 — Extras",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506348161_1854879152021696_3525467124326788228_n.jpg",
        alt: "Portfolio social media section page with a featured social advertisement",
        caption: "03 — Social Media",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506354561_1854878682021743_1267756421430199641_n.jpg",
        alt: "Portfolio branding section page with a featured identity application",
        caption: "04 — Branding",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506490895_1854878472021764_5366617916740282630_n.jpg",
        alt: "Portfolio merchandise section page with black apparel artwork",
        caption: "05 — Merch Design",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506404691_1854878295355115_1923228412014823258_n.jpg",
        alt: "Portfolio poster section page with a featured green poster",
        caption: "06 — Poster",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "vector-arts",
    title: "Vector Arts",
    category: "Digital Design",
    label: "Digital Design",
    image:
      "/images/digital/506213237_1854879365355008_6056986168937050270_n.jpg",
    alt: "Vector art presentation featuring four colorful illustrated portraits",
    aspect: "landscape",
    imageOnly: true,
  },
  {
    id: "publication-materials",
    title: "Publication Materials",
    category: "Digital Design",
    label: "Digital Design",
    image:
      "/images/digital/506442701_1854879295355015_7426284701763650460_n.jpg",
    alt: "Publication design presentation with a field-trip poster, Teachers' Day graphic, and birthday post",
    aspect: "landscape",
    imageOnly: true,
  },
  {
    id: "real-estate-social-ads",
    title: "Real Estate Social Ads",
    category: "Digital Design",
    label: "Digital Design",
    image:
      "/images/digital/578258336_1983916559117954_5119448272554034796_n.jpg",
    alt: "Three real-estate social advertisements featuring a house and apartment buildings",
    aspect: "landscape",
    imageOnly: true,
  },
  {
    id: "sportswear-social-ads",
    title: "Sportswear Social Ads",
    category: "Digital Design",
    label: "Digital Design",
    image:
      "/images/digital/541021019_1921893058653638_8727680712177205997_n.jpg",
    alt: "Sportswear social advertisement collage featuring athletic shorts and bold promotional layouts",
    aspect: "landscape",
    imageOnly: true,
  },
  {
    id: "food-social-ads",
    title: "Food & Beverage Social Ads",
    category: "Digital Design",
    label: "Digital Design",
    image:
      "/images/digital/506441722_1854879182021693_333863268911526357_n.jpg",
    alt: "Food promotion graphics for a burger, chicken biryani, and sushi rolls",
    aspect: "landscape",
    imageOnly: true,
    gallery: [
      {
        image:
          "/images/digital/506441722_1854879182021693_333863268911526357_n.jpg",
        alt: "Promotional graphics for a burger, chicken biryani, and sushi rolls",
        caption: "01 — Food Promotions",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506456924_1854879178688360_5785868098640606970_n.jpg",
        alt: "Korean food promotions for bibimbap, tteokbokki, and bulgogi",
        caption: "02 — Korean Food Promotions",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "product-advertisement-layouts",
    title: "Product Advertisement Layouts",
    category: "Digital Design",
    label: "Digital Design",
    image:
      "/images/digital/506398881_1854879275355017_808190716336377233_n.jpg",
    alt: "Product advertisement layout presentation featuring beverage and sneaker graphics",
    aspect: "landscape",
    imageOnly: true,
  },
  {
    id: "wags-whiskers-identity",
    title: "Wags & Whiskers",
    category: "Digital Design",
    label: "Digital Design",
    image:
      "/images/digital/506400500_1854879095355035_869131702948374257_n.jpg",
    alt: "Wags & Whiskers pet brand identity presentation with stationery, packaging, and a mobile layout",
    aspect: "landscape",
    imageOnly: true,
    gallery: [
      {
        image:
          "/images/digital/506400500_1854879095355035_869131702948374257_n.jpg",
        alt: "Pet brand identity mockups with stationery, packaging, and a mobile layout",
        caption: "01 — Brand Applications",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506341421_1854879078688370_2793115536243443316_n.jpg",
        alt: "Yellow exterior mural with pet illustrations and a Wags & Whiskers message",
        caption: "02 — Exterior Mural",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506589607_1854879062021705_3484823477509442926_n.jpg",
        alt: "Pet brand application collage with cups, signage, stickers, a tote, and a cat poster",
        caption: "03 — Brand Applications",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506387815_1854879005355044_6166033639451169061_n.jpg",
        alt: "Pet brand phone case and exterior sign mockups",
        caption: "04 — Signage & Accessories",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506453973_1854878908688387_4354376470590968487_n.jpg",
        alt: "Pet brand identity board showing logo, colors, and logo grid",
        caption: "05 — Identity Board",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506470854_1854878988688379_1140224331234890063_n.jpg",
        alt: "Pet brand mark presented over a photograph of two dogs",
        caption: "06 — Brand Image",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "rd-sash-identity",
    title: "RD Sash",
    category: "Digital Design",
    label: "Digital Design",
    image:
      "/images/digital/541282943_1921893061986971_2179865703880640666_n.jpg",
    alt: "RD Sash identity presentation with a monogram, architectural imagery, type choices, and sample collateral",
    aspect: "landscape",
    imageOnly: true,
    gallery: [
      {
        image:
          "/images/digital/541282943_1921893061986971_2179865703880640666_n.jpg",
        alt: "RD Sash identity and collateral presentation board",
        caption: "01 — Identity Presentation",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/541773563_1921893031986974_4592177824673887172_n.jpg",
        alt: "RD Sash logo presentation over a monochrome architectural photograph",
        caption: "02 — Logo Presentation",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "gridnest-identity",
    title: "Gridnest",
    category: "Digital Design",
    label: "Digital Design",
    image:
      "/images/digital/506792362_1854878892021722_3759193158774623237_n.jpg",
    alt: "Gridnest smart-home security window advertisement in a dark blue storefront",
    aspect: "landscape",
    imageOnly: true,
    gallery: [
      {
        image:
          "/images/digital/506792362_1854878892021722_3759193158774623237_n.jpg",
        alt: "Gridnest security campaign displayed in a storefront window",
        caption: "01 — Storefront Campaign",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506288442_1854878832021728_5093167123647488039_n.jpg",
        alt: "Gridnest branded cup and exterior sign mockups",
        caption: "02 — Brand Applications",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506467709_1854878942021717_2466935201497648249_n.jpg",
        alt: "Gridnest campaign collage with security displays, devices, and a vehicle graphic",
        caption: "03 — Campaign Applications",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506269986_1854878798688398_4513104982027174488_n.jpg",
        alt: "Gridnest identity applications across a storefront, phone screen, pattern, and business card",
        caption: "04 — Identity Applications",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506436152_1854878715355073_8862294507589579264_n.jpg",
        alt: "Gridnest identity board showing the logo, colors, and logo grid",
        caption: "05 — Identity Board",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506350299_1854878722021739_1730550915295126944_n.jpg",
        alt: "Gridnest logo applied to a modern building exterior",
        caption: "06 — Building Application",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "grftee-apparel",
    title: "GRFTEE Apparel & Merch",
    category: "Digital Design",
    label: "Digital Design",
    image:
      "/images/digital/506473309_1854878618688416_2573141332737199643_n.jpg",
    alt: "GRFTEE branded digital billboard with bold black, white, and violet graphics",
    aspect: "landscape",
    imageOnly: true,
    gallery: [
      {
        image:
          "/images/digital/506473309_1854878618688416_2573141332737199643_n.jpg",
        alt: "GRFTEE graphic billboard displayed on a dark storefront",
        caption: "01 — Digital Billboard",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506263479_1854878602021751_653390283082035818_n.jpg",
        alt: "Black GRFTEE tote bag with oversized typography",
        caption: "02 — Tote Design",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/541035107_1921893041986973_6411936653813350956_n.jpg",
        alt: "GRFTEE t-shirt collection with illustrated and typographic graphics",
        caption: "03 — Shirt Designs",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506352543_1854878518688426_1502564352066493081_n.jpg",
        alt: "GRFTEE black t-shirt and apparel release graphic",
        caption: "04 — Apparel Release",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506352335_1854878498688428_1525159988980738093_n.jpg",
        alt: "GRFTEE black t-shirt collection with front and back graphics",
        caption: "05 — T-Shirt Collection",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "poster-designs",
    title: "Poster Designs",
    category: "Digital Design",
    label: "Digital Design",
    image:
      "/images/digital/506473309_1854878415355103_6212508657817662888_n.jpg",
    alt: "Three poster designs displayed in outdoor frames",
    aspect: "landscape",
    imageOnly: true,
    gallery: [
      {
        image:
          "/images/digital/506473309_1854878415355103_6212508657817662888_n.jpg",
        alt: "Three typographic poster designs in outdoor display frames",
        caption: "01 — Poster Display",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506399802_1854878418688436_6630774388360932406_n.jpg",
        alt: "Three graphic poster designs displayed in a park setting",
        caption: "02 — Poster Series",
        aspect: "landscape",
      },
      {
        image:
          "/images/digital/506355207_1854878382021773_4889625125023059499_n.jpg",
        alt: "A row of varied poster designs shown on a long outdoor display",
        caption: "03 — Outdoor Poster Display",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "modern-muse",
    title: "Modern Muse",
    category: "Digital Design",
    label: "Digital Design",
    image:
      "/images/digital/506354026_1854878315355113_3078209613203887841_n.jpg",
    alt: "Modern Muse editorial poster and print mockup featuring a monochrome portrait",
    aspect: "landscape",
    imageOnly: true,
  },
];

export const capabilityAreas = [
  "Instagram posts & campaigns",
  "Promotional graphics & ads",
  "Branded social templates",
  "Brochures & buyer / seller guides",
  "Flyers, postcards & business cards",
  "Editorial layouts, posters & print ads",
  "Logo & identity systems",
  "Stationery & reusable templates",
  "Banners, A-frame & table displays",
  "Apparel graphics & event promotions",
  "Digital layouts & web graphics",
];

export const skillGroups: {
  title: string;
  skills: { name: string; level?: string }[];
}[] = [
  {
    title: "Visual design",
    skills: [
      { name: "Canva" },
      { name: "Adobe Photoshop" },
      { name: "Adobe Illustrator" },
      { name: "Adobe InDesign" },
      { name: "Figma" },
    ],
  },
  {
    title: "Creative practice",
    skills: [
      { name: "AI-assisted creative workflows" },
      { name: "Visual communication" },
      { name: "Layout & typography" },
      { name: "Brand consistency" },
    ],
  },
  {
    title: "Web technologies",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "Next.js" },
    ],
  },
];

export const processSteps = [
  {
    title: "Understanding the project",
    description: "Clarify the purpose, audience, needs, and scope.",
  },
  {
    title: "Research & visual direction",
    description: "Explore references and agree a thoughtful design direction.",
  },
  {
    title: "Design & development",
    description: "Build the visual system and create considered layouts.",
  },
  {
    title: "Review & revisions",
    description: "Refine the work through clear, constructive feedback.",
  },
  {
    title: "Final delivery",
    description: "Prepare agreed assets and a clear, organized handoff.",
  },
];
