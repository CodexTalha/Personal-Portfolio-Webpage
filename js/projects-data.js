const PROJECTS_DATA = [
  {
    id: "kheshgi-terrain-gis",
    category: "civil",
    badge: "Civil / GIS",
    title: "Kheshgi Payan Terrain & Contour Analysis",
    shortDesc: "A terrain study with 5 m contours, hillshade, slope, aspect, and elevation profiles.",
    fullDesc: "Topographic study of Kheshgi Payan, District Nowshera, using Copernicus GLO-30 and NASA SRTM elevation data. The analysis covers a 5 m contour interval, elevation range, hillshade, slope, aspect, and terrain profiles in UTM Zone 42N (EPSG:32642).",
    deliverables: [
      "5 m elevation contours and site boundary",
      "Hillshade, slope classification, and aspect maps",
      "Elevation profiles and terrain summary"
    ],
    tags: ["QGIS", "AutoCAD", "Terrain Analysis"],
    image: "assets/images/kheshgi-terrain-poster-a3.png",
    imageAlt: "Kheshgi Payan terrain analysis poster with contour, hillshade, slope, and aspect maps",
    link: "assets/drawings/Kheshgi_Contours_Final.dwg",
    linkLabel: "Download contour drawing",
    downloadName: "Kheshgi_Contours_Final.dwg"
  },
  {
    id: "residential-floor-plan",
    category: "civil",
    badge: "AutoCAD",
    title: "Residential Floor Plan Concept",
    shortDesc: "A furnished three-bedroom concept plan arranged around an open court.",
    fullDesc: "Client concept for a furnished ground floor with three bedrooms, an open court, kitchen, family lounge, and entry. The supplied A3 sheet is drawn at 1:100 and prepared for client review.",
    deliverables: [
      "Three-bedroom ground-floor plan with an open court",
      "Room labels, furniture, doors, windows, and site dimensions",
      "A3 client-review sheet at 1:100"
    ],
    tags: ["AutoCAD", "Residential", "Floor Plan"],
    image: "assets/images/residential-floor-plan.png",
    imageAlt: "Residential floor plan around an open court"
  },
  {
    id: "currency-converter-app",
    category: "web",
    badge: "Web Development",
    title: "Currency Converter",
    shortDesc: "A responsive currency converter with live exchange rates and country flags.",
    fullDesc: "JavaScript currency converter that fetches exchange rates, updates country flags, validates amounts, and lets users swap currencies.",
    deliverables: [
      "Exchange rates loaded from a REST API",
      "Currency selection with flag updates",
      "Input validation and currency swapping"
    ],
    tags: ["JavaScript", "REST API", "HTML", "CSS"],
    image: "assets/images/currency-converter.png",
    imageAlt: "Currency converter interface",
    link: "https://github.com/CodexTalha/Currency-Converter",
    linkLabel: "View on GitHub"
  },
  {
    id: "browser-extensions-manager",
    category: "web",
    badge: "Web Development",
    title: "Browser Extensions Manager",
    shortDesc: "Search and filter extensions, switch themes, and save preferences.",
    fullDesc: "Responsive extensions dashboard built with HTML, CSS, and JavaScript, with search, active and inactive filters, theme controls, and saved preferences.",
    deliverables: [
      "Search and active status filters",
      "Light and dark themes",
      "Preferences saved between visits"
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    image: "assets/images/browser-extensions-manager-preview.png",
    imageAlt: "Browser extensions manager with search and status filters",
    link: "https://github.com/CodexTalha/browser-extensions-manager",
    linkLabel: "View on GitHub"
  },
  {
    id: "interactive-comments-section",
    category: "web",
    badge: "Web Development",
    title: "Interactive Comments",
    shortDesc: "A threaded comment interface with replies, voting, and saved state.",
    fullDesc: "Responsive comments interface built with HTML, CSS, and JavaScript. Users can reply to comments, vote, and keep changes with local storage.",
    deliverables: [
      "Threaded comments and replies",
      "Comment voting controls",
      "Comment state stored locally"
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    image: "assets/images/interactive-comments-section.png",
    imageAlt: "Interactive comments interface with a reply form",
    link: "https://github.com/CodexTalha/interactive-comments-section",
    linkLabel: "View on GitHub"
  },
  {
    id: "product-list-with-cart",
    category: "web",
    badge: "Web Development",
    title: "Product List with Cart",
    shortDesc: "A dessert storefront with an interactive cart and live totals.",
    fullDesc: "Responsive storefront built with HTML, CSS, and JavaScript. Shoppers can add desserts to a cart, adjust quantities, review totals, and confirm an order.",
    deliverables: [
      "Product cards with add-to-cart controls",
      "Cart quantities and calculated totals",
      "Order confirmation"
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    image: "assets/images/product-list-with-cart.png",
    imageAlt: "Dessert storefront with product cards and a shopping cart",
    link: "https://github.com/CodexTalha/product-list-with-cart",
    linkLabel: "View on GitHub"
  }
];
