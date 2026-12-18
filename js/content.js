/* =====================================================================
   CASA URASHIMA — SITE CONTENT
   ---------------------------------------------------------------------
   Every fact on the site comes from this file. Each carries its source
   and a `verified` flag.

   verified: true  -> stated by the restaurant itself (official Facebook
                      page, its posts, or its own menu pages).
   verified: false -> from guest reviews / third-party listings. Renders
                      with a "To verify" marker while devMode is on.

   PHOTOS: all photographs below come from the official Casa Urashima
   Facebook page (facebook.com/official.casa.urashima). Dish photos were
   matched using the restaurant's own labels: the numbered "Popular
   Menu" sheets, the labelled seafood collage, and post captions.
   Written permission from the restaurant is still needed before launch.
   ===================================================================== */

(function () {
  const P = (file, alt) => ({ src: "assets/photos/" + file + ".jpg", alt });

  window.CASA = {
    devMode: true,

    photos: {
      /* spaces & atmosphere */
      "hero-dish":       P("hero-dish", "A chef pours sauce from a small pan over a plated dish in the Casa Urashima kitchen"),
      "kitchen-plating": P("kitchen-plating", "Sauce poured from a pan over a plate of meat, mushroom cream and potato gratin in the Casa Urashima kitchen"),
      "night-exterior":  P("night-exterior", "Casa Urashima's lit wall and window at night"),
      "night-facade":    P("night-facade", "The Casa Urashima sign at night, with diners visible through the window"),
      "dining-room":     P("dining-room", "Casa Urashima's main dining room, with bench seating, wooden chairs and a rattan screen"),
      "dining-screen":   P("dining-screen", "Wooden tables beside a rattan folding screen in the Casa Urashima dining room"),
      "marble-room":     P("marble-room", "An oval marble table and wooden chairs under a pendant light"),
      "sign":            P("sign", "The Casa Urashima lettering on a white wall"),
      "fresh-catch":     P("fresh-catch", "Whole fresh red snapper and fish laid out in the kitchen"),

      /* dishes — high resolution */
      "blue-crab":       P("blue-crab", "Blue crab spaghetti in tomato cream sauce, topped with parsley"),
      "avocado-tuna":    P("avocado-tuna", "Sliced yellowfin tuna and avocado with wasabi cream"),
      "ribeye":          P("ribeye", "Grilled Angus ribeye steak, sliced and topped with rosemary, with French fries"),
      "vongole":         P("vongole", "Spaghetti vongole bianco with clams and parsley"),
      "chicken-thigh":   P("chicken-thigh", "Grilled chicken thigh with potato gratin and grilled zucchini"),
      "fish-and-chips":  P("fish-and-chips", "Mahi mahi fish and chips with tempura zucchini and dipping sauces"),

      /* dishes — from the restaurant's labelled Popular Menu sheets */
      "tuna-poki":               P("tuna-poki", "Tuna poki"),
      "beef-kelaguen":           P("beef-kelaguen", "Beef kelaguen topped with katsuobushi"),
      "arrosticini":             P("arrosticini", "Arrosticini lamb skewers"),
      "fried-shrimp-springroll": P("fried-shrimp-springroll", "Fried shrimp springrolls served upright in a glass"),
      "escargot":                P("escargot", "Escargot with toast"),
      "camembert":               P("camembert", "Camembert cheese with honey and thin toast"),
      "prosciutto-parmesan":     P("prosciutto-parmesan", "Prosciutto and parmesan cheese"),
      "prawn-ajillo":            P("prawn-ajillo", "Prawn and mushroom ajillo with French bread"),
      "foil-mushroom":           P("foil-mushroom", "Foil-baked mushrooms"),
      "brussels-sprouts":        P("brussels-sprouts", "Fried Brussels sprouts"),
      "spinach-shrimp-salad":    P("spinach-shrimp-salad", "Spinach and shrimp salad"),
      "hokkigai-salad":          P("hokkigai-salad", "Hokkigai surf clam salad"),
      "corn-potage":             P("corn-potage", "Corn potage soup"),
      "french-fries":            P("french-fries", "French fries with dipping sauces"),
      "potato-gratin":           P("potato-gratin", "Potato gratin"),
      "grilled-scallop":         P("grilled-scallop", "Grilled scallops"),
      "grilled-fish-salsa":      P("grilled-fish-salsa", "Grilled yellowfin tuna with herb salsa sauce"),
      "deep-fried-local-fish":   P("deep-fried-local-fish", "Deep-fried whole local snapper on a banana leaf"),
      "fried-oyster":            P("fried-oyster", "Panko-fried oysters on spinach"),
      "oyster-cream-saute":      P("oyster-cream-saute", "Oyster and spinach cream sauté"),
      "coconut-shrimp-curry":    P("coconut-shrimp-curry", "Coconut shrimp curry with butter rice"),
      "moscow-mule":             P("moscow-mule", "Moscow mules in copper mugs"),
      "garlic-ribeye":           P("garlic-ribeye", "Garlic Angus ribeye steak topped with garlic chips"),
      "lamb-chop":               P("lamb-chop", "Roasted lamb chops"),
      "moroccan-lamb-stew":      P("moroccan-lamb-stew", "Moroccan lamb stew with chickpeas"),
      "pork-belly":              P("pork-belly", "Stewed pork belly"),
      "chicken-cacciatore":      P("chicken-cacciatore", "Chicken cacciatore"),
      "beef-stroganoff":         P("beef-stroganoff", "Beef stroganoff with rice"),
      "margherita":              P("margherita", "Margherita pizza with fresh basil"),
      "ribeye-pizza":            P("ribeye-pizza", "Rib eye steak pizza"),
      "carbonara":               P("carbonara", "Spaghetti carbonara"),
      "bolognese":               P("bolognese", "Spaghetti bolognese"),
      "sea-urchin":              P("sea-urchin", "Sea urchin cream spaghetti with seaweed"),
      "pappardelle":             P("pappardelle", "Mushroom cream pappardelle"),
      "squid-ink":               P("squid-ink", "Squid ink spaghetti with squid rings"),
      "sorbet":                  P("sorbet", "Today's sorbet"),
      "creme-caramel":           P("creme-caramel", "Crème caramel with strawberries"),
      "creme-brulee":            P("creme-brulee", "Crème brûlée with strawberries"),
      "shiratama-zenzai":        P("shiratama-zenzai", "Shiratama zenzai, rice cakes in red bean soup"),
      "fruits-parfait":          P("fruits-parfait", "Fruits parfait"),
      "fondant-chocolat":        P("fondant-chocolat", "Fondant chocolat with berries"),
      "affogato":                P("affogato", "Affogato, vanilla ice cream with espresso")
    },

    brand: {
      name: "Casa Urashima",
      kanji: "浦島",
      tagline: "Where Japanese Artistry Meets Island Flavors.",
      positioning: "An Intimate Culinary Experience. Inspired by Japan. Crafted in Saipan."
    },

    facts: {
      founded: { value: "2001", verified: true, source: "Official Facebook page (“Founded in 2001”); Saipan Tribune, May 2020" },
      cuisine: { value: "A modern take on Japanese / Italian fusion cuisine, curated by Chef Taro Okawa", verified: true, source: "Official Facebook page intro" },
      history: { value: "Behind Kristo Rai Church until 15 August 2023; reopened on Micro Beach Road, next to New Wave Dental, on 7 September 2023", verified: true, source: "Official Facebook posts: relocation announcement, “Last 2 days operation at present location”, Grand Opening 2023 Sep 07" },
      service: { value: "Made to order; dishes arrive as they are ready and are meant to be shared", verified: false, source: "Tripadvisor guest reviews, 2021–2025" },
      reservations: { value: "Reservations recommended", verified: false, source: "Official posts ask guests to reserve; “limited seating” comes from guest reviews" },
      services: { value: "Dine-in · Outdoor seating · Take-out", verified: true, source: "Official Facebook page" },
      parking: { value: "Parking lot for guests", verified: true, source: "Official Facebook post (July 4th)" },
      price: { value: "$$$", verified: true, source: "Official Facebook page" }
    },

    contact: {
      reserveDisplay: "+1 (670) 233-3303",
      reserveHref: "tel:+16702333303",
      whatsappDisplay: "+1 (670) 287-3303",
      whatsapp: "16702873303",
      email: "casaurashima@gmail.com",
      facebook: "https://www.facebook.com/official.casa.urashima",
      instagram: "https://www.instagram.com/official_casa_urashima/",
      verified: true,
      source: "Official posts: “Reservation 670-233-3303 / WhatsApp 670-287-3303”; Instagram handle from the official Grand Opening flyer"
    },

    location: {
      street: "Micro Beach Road",
      landmark: "Next to New Wave Dental",
      locality: "Garapan",
      region: "MP",
      postal: "96950",
      placeId: "ChIJEXD4KvGw2GYRjoWJgGPxY2A",
      verified: false,
      source: "Street and landmark from official posts (verified). The Google map pin is Google's listing; check that it shows the Micro Beach Road location."
    },

    hours: {
      verified: true,
      source: "Official Facebook posts: “Dinner Monday–Saturday 5:30pm–10pm”; latest post: “We open only TAKEOUT order. Monday – Friday 11am–2pm”, last order 1:30. Sunday closed is inferred from “Monday–Saturday”.",
      rows: [
        { day: "Dinner", sub: "Monday – Saturday", times: ["5:30 PM – 10:00 PM"] },
        { day: "Lunch", sub: "Monday – Friday", times: ["11:00 AM – 2:00 PM", "Take-out only · last order 1:30"] },
        { day: "Sunday", sub: "", times: ["Closed"] }
      ]
    },

    /* ------------------------------------------------------------------
       SIGNATURE DISHES — names, descriptions and prices from the official
       menu; each photo is the restaurant's own photo of that dish.
       ------------------------------------------------------------------ */
    signature: [
      {
        slug: "blue-crab", menu: "pasta", kanji: "蟹", no: 45, price: "$18",
        name: "Blue Crab Spaghetti",
        line: "Crab, in a tomato cream sauce.",
        copy: "A long-standing house favourite, and one of the dishes guests tell each other not to miss.",
        source: "Official menu #45; Saipan Tribune 2020 and guest reviews (popularity)", verified: true
      },
      {
        slug: "avocado-tuna", menu: "appetizers", kanji: "鮪", no: 1, price: "$12",
        name: "Avocado & Yellowfin Tuna",
        line: "Served with wasabi cream.",
        copy: "First on the menu: yellowfin tuna and avocado, finished with a cool wasabi cream.",
        source: "Official menu #1", verified: true
      },
      {
        slug: "ribeye", menu: "meat", kanji: "炙", no: 22, price: "$36",
        name: "Grilled Angus Ribeye Steak",
        line: "Rosemary, soy sauce, olive oil.",
        copy: "Angus ribeye grilled and topped with rosemary, soy sauce and olive oil. It is also the centrepiece of the Dinner Set for two.",
        source: "Official menu #22 and Dinner Set", verified: true
      },
      {
        slug: "vongole", menu: "pasta", kanji: "貝", no: 44, price: "$16",
        name: "Vongole Bianco",
        line: "Clams, garlic, olive oil.",
        copy: "Clams and garlic with olive oil, in a light white-wine sauce lifted with lemon, chilli and parsley, as the restaurant describes it.",
        source: "Official menu #44; official post caption “Spaghetti Vongole”", verified: true
      },
      {
        slug: "chicken-thigh", menu: "meat", kanji: "鶏", no: 27, price: "$18",
        name: "Grilled Chicken Thigh",
        line: "Crisp skin, teriyaki.",
        copy: "Grilled until the skin is crisp and the meat stays juicy, then glazed in a sweet, tangy teriyaki of soy sauce and mirin.",
        source: "Official menu #27; official post caption “Grilled chicken thigh”", verified: true
      },
      {
        slug: "fish-and-chips", menu: "sea", kanji: "魚", no: 18, price: "$22",
        name: "Mahi Mahi Fish and Chips",
        line: "Local fish, three sauces.",
        copy: "A local mahi mahi fritter with French fries and three of the kitchen's special sauces.",
        source: "Official menu #18; labelled “Mahi” in the official seafood post", verified: true
      }
    ],

    /* ------------------------------------------------------------------
       MENU — transcribed from the official menu pages on Facebook.
       ------------------------------------------------------------------ */
    menuNote: "Prices and dishes are from the official menu posted on the Casa Urashima Facebook page. Confirm they are current before launch.",

    menu: [
      { id: "appetizers", label: "Appetizers", jp: "前菜", items: [
        { no: 1, name: "Avocado & Yellowfin Tuna", price: "$12", desc: "Served with wasabi cream.", photo: "avocado-tuna" },
        { no: 2, name: "Tuna Poki", price: "$12", desc: "Hawaiian salad of tuna cubes tossed with soy sauce, sesame oil and green onion.", photo: "tuna-poki" },
        { no: 3, name: "Beef Kelaguen", price: "$12", desc: "Marinated beef, Chamorro style, topped with katsuobushi.", photo: "beef-kelaguen" },
        { no: 4, name: "Fresh Springroll", price: "$12", desc: "Served with a Thai-style peanut hot sauce." },
        { no: 5, name: "Fried Shrimp Springroll", price: "$12", desc: "Minced shrimp and vegetables wrapped in rice paper and deep fried.", photo: "fried-shrimp-springroll" },
        { no: 6, name: "Escargot", price: "$12", desc: "Served with thin sliced toast.", photo: "escargot" },
        { no: 7, name: "Camembert Cheese", price: "$12", desc: "Served with honey and thin sliced toast.", photo: "camembert" },
        { no: 8, name: "Prosciutto & Parmesan Cheese", price: "$14", desc: "The best chaser for wine.", photo: "prosciutto-parmesan" },
        { no: 9, name: "Prawn & Mushroom Ajillo", price: "$12", desc: "Olive oil and garlic, served with toasted French bread.", photo: "prawn-ajillo" },
        { no: 10, name: "Foil Baked Mushroom", price: "$14", desc: "Natural woods flavour, wrapped in foil.", photo: "foil-mushroom" },
        { no: 11, name: "Fried Brussels Sprouts", price: "S $10 · L $14", desc: "Served with wasabi cream.", photo: "brussels-sprouts" },
        { no: null, name: "Arrosticini", price: "$12", desc: "Lamb skewers with a sprinkle of spice (3 pcs).", photo: "arrosticini" },
        { no: null, name: "Peetan Tofu", price: "$12", desc: "Topped with century egg, dried shrimp and Chinese pickles." }
      ]},
      { id: "salad", label: "Salad & Soup", jp: "菜", items: [
        { no: 12, name: "Green Apple & Pear Caesar Salad", price: "$12", desc: "Three types of cheese, tossed in an anchovy-garlic cream dressing." },
        { no: 13, name: "Avocado Tomato Salad", price: "$12", desc: "Japanese salty plum dressing." },
        { no: 14, name: "Spinach & Shrimp Salad", price: "$14", desc: "Sautéed shrimp and spinach tossed in a Thai fish sauce dressing.", photo: "spinach-shrimp-salad" },
        { no: null, name: "Hokkigai (Surf Clam) Salad", price: "$12", desc: "Gochujang dressing with juicy clams and fresh vegetables — savoury, sweet and spicy.", photo: "hokkigai-salad" },
        { no: 15, name: "Corn Potage Soup", price: "$8", desc: "Creamy and tasty.", photo: "corn-potage" }
      ]},
      { id: "sea", label: "Seafood", jp: "海", items: [
        { no: 16, name: "Grilled Scallop", price: "$42", desc: "White wine butter sauce.", photo: "grilled-scallop" },
        { no: 17, name: "Grilled Fish, Herb Salsa Sauce", price: "$22", desc: "Grilled medium-rare yellowfin tuna topped with a Mexican herb sauce.", photo: "grilled-fish-salsa" },
        { no: 18, name: "Mahi Mahi Fish and Chips", price: "$22", desc: "Local fish fritter and French fries with three special sauces.", photo: "fish-and-chips" },
        { no: 19, name: "Deep Fried Local Fish", price: "S $18 · L $30", desc: "Locally caught snapper.", photo: "deep-fried-local-fish" },
        { no: 20, name: "Fried Oyster", price: "$20", desc: "Juicy oysters, panko coated and deep fried.", photo: "fried-oyster" },
        { no: 21, name: "Oyster & Spinach Cream Sauté", price: "$22", desc: "Oyster, bacon and spinach in a cream stew.", photo: "oyster-cream-saute" },
        { no: null, name: "Coconut Shrimp Curry", price: "$24", desc: "Garlic shrimp in an aromatic coconut curry sauce, served with butter rice.", photo: "coconut-shrimp-curry" }
      ]},
      { id: "meat", label: "Meat", jp: "肉", items: [
        { no: 22, name: "Grilled Angus Ribeye Steak", price: "$36", desc: "Topped with rosemary, soy sauce and olive oil.", photo: "ribeye" },
        { no: 23, name: "Garlic Angus Ribeye Steak", price: "$40", desc: "Pan-sautéed and topped with garlic butter soy sauce.", photo: "garlic-ribeye" },
        { no: 24, name: "Roasted Lamb Chop", price: "$44", desc: "Tender lamb with balsamic vinegar and herb sauce.", photo: "lamb-chop" },
        { no: 25, name: "Moroccan Lamb Stew", price: "$22", desc: "Cumin, cinnamon and cardamom with tomato and chickpeas.", photo: "moroccan-lamb-stew" },
        { no: 26, name: "Stewed Pork Belly", price: "$20", desc: "Sweet, savoury soy sauce with notes of star anise.", photo: "pork-belly" },
        { no: 27, name: "Grilled Chicken Thigh", price: "$18", desc: "Crispy skin and juicy meat with teriyaki sauce.", photo: "chicken-thigh" },
        { no: null, name: "Chicken Cacciatore", price: "$22", desc: "Tender chicken sauté in a broth-based sauce of anchovy, garlic, caper and wine vinegar.", photo: "chicken-cacciatore" },
        { no: null, name: "Beef Stroganoff", price: "$24", desc: "Golden-seared beef strips in a demi-glace tomato sauce.", photo: "beef-stroganoff" },
        { no: null, name: "Sides", price: "$2 – $8", desc: "French fries $8 · Potato gratin $3 · Rice or bread $2.", photo: "french-fries" }
      ]},
      { id: "pizza", label: "Pizza", jp: "窯", note: "All pizzas are 8 inch with a crispy crust. Half & half combinations available.", items: [
        { no: 28, name: "Margherita", price: "$16", desc: "Fresh basil and tomato.", photo: "margherita" },
        { no: 29, name: "Bacon & Mushroom", price: "$16", desc: "A popular duo." },
        { no: 30, name: "Anchovy Garlic", price: "$16", desc: "Salty sardine and minced garlic." },
        { no: 31, name: "Clam and Garlic", price: "$16", desc: "With dried seaweed (nori)." },
        { no: 32, name: "Miso Pizza", price: "$16", desc: "Sweet miso sauce, sausage and bell pepper." },
        { no: 33, name: "Pepperoni Pizza", price: "$16", desc: "Everyone's favourite." },
        { no: 34, name: "Quattro Formaggi", price: "$16", desc: "A combination of four kinds of cheese." },
        { no: 35, name: "Rib Eye Steak Pizza", price: "$24", desc: "Not available as half & half.", photo: "ribeye-pizza" }
      ]},
      { id: "pasta", label: "Pasta & Risotto", jp: "麺", items: [
        { no: 38, name: "Tomato Basil", price: "$16", desc: "Stewed tomato and fresh basil." },
        { no: 39, name: "Carbonara", price: "$16", desc: "Crispy bacon, egg cream and parmesan cheese.", photo: "carbonara" },
        { no: 40, name: "Bolognese", price: "$16", desc: "Ground meat and porcini mushroom in a tomato base.", photo: "bolognese" },
        { no: 41, name: "Eringi Peperoncino", price: "$16", desc: "Sautéed eringi mushroom with olive oil." },
        { no: 42, name: "Cod Roe", price: "$16", desc: "Cod roe, fresh cream and olive oil." },
        { no: 43, name: "Salty Plum", price: "$16", desc: "Umeboshi pickled plum with herbs." },
        { no: 44, name: "Vongole Bianco", price: "$16", desc: "Surf clam and garlic with olive oil.", photo: "vongole" },
        { no: 45, name: "Blue Crab", price: "$18", desc: "Crab with tomato cream sauce.", photo: "blue-crab" },
        { no: 46, name: "Sea Urchin", price: "$18", desc: "Sea urchin and fresh cream with seaweed.", photo: "sea-urchin" },
        { no: 47, name: "Mushroom Cream Pappardelle", price: "$18", desc: "Homemade fresh pasta with a thick cream sauce.", photo: "pappardelle" },
        { no: null, name: "Squid Ink Spaghetti", price: "$18", desc: "Rich and briny, with the faint saltiness of the sea — made for squid.", photo: "squid-ink" },
        { no: 36, name: "Cheese Risotto", price: "$13", desc: "A cheese lover's choice." },
        { no: 37, name: "Mushroom Cream Risotto", price: "$13", desc: "Rich, thick porcini cream." }
      ]},
      { id: "dessert", label: "Desserts", jp: "甘味", items: [
        { no: 48, name: "Today's Sorbet", price: "$5", desc: "A refreshing fruit taste.", photo: "sorbet" },
        { no: 49, name: "Crème Caramel", price: "$6", desc: "Popular homemade pudding.", photo: "creme-caramel" },
        { no: 50, name: "Crème Brûlée", price: "$6", desc: "Custard with a burnt-sugar top.", photo: "creme-brulee" },
        { no: 51, name: "Shiratama Zenzai", price: "$6", desc: "Rice cake and red bean paste.", photo: "shiratama-zenzai" },
        { no: 52, name: "Fruits Parfait", price: "$7", desc: "Seasonal fruits with vanilla ice cream.", photo: "fruits-parfait" },
        { no: 53, name: "Fondant Chocolat", price: "$6", desc: "Warm chocolate lava cake.", photo: "fondant-chocolat" },
        { no: 54, name: "Ice Cream", price: "$5", desc: "Häagen-Dazs vanilla." },
        { no: 55, name: "Affogato", price: "$7", desc: "Ice cream and espresso.", photo: "affogato" }
      ]},
      { id: "set", label: "Dinner Set", jp: "献立", items: [
        { set: true, name: "Dinner Set", price: "$120", priceNote: "For two · $60 per additional person", photo: "ribeye",
          courses: ["Fresh springroll", "Fried shrimp springroll", "Caesar salad", "Grilled scallop", "Grilled Angus ribeye steak", "A choice of pasta", "Dessert"] }
      ]},
      { id: "lunch", label: "Lunch", jp: "昼", note: "Take-out only · Monday – Friday, 11 AM – 2 PM (last order 1:30) · Every item comes with a mini green salad · Credit cards accepted.", items: [
        { no: null, name: "Pasta", price: "$16", desc: "Tomato basil · Carbonara · Eringi peperoncino · Cod roe · Salty plum · Vongole bianco · Sea urchin (+$2)." },
        { no: null, name: "Pizza", price: "$16", desc: "Margherita · Bacon mushroom · Anchovy garlic · Clam garlic · Miso sausage · Pepperoni · Quattro formaggi." }
      ]},
      { id: "bar", label: "Bar", jp: "酒", items: [
        { no: null, name: "Moscow Mule", price: "$8", desc: "Vodka, homemade ginger syrup, lime juice, soda.", photo: "moscow-mule" },
        { no: null, name: "El Diablo", price: "$8", desc: "Tequila, homemade ginger syrup, cassis, lime juice, soda." },
        { no: null, name: "Homemade Ginger Ale", price: "$4", desc: "Made in house." },
        { no: null, name: "Homemade Ginger Tea (pot)", price: "$8", desc: "Made in house." },
        { no: null, name: "Shirley Temple", price: "$5", desc: "Ginger syrup, grenadine, soda. Non-alcoholic." },
        { no: null, name: "Cocktails", price: "$7", desc: "Martini · Gin tonic · Vodka tonic · Vodka martini · Kamikaze · Screwdriver · Piña colada · Rum & coke · Margarita · Tequila sunrise · Campari orange / soda · White Russian · Kahlúa milk · Cassis orange / soda." },
        { no: null, name: "Asahi Draft", price: "$6 · $8", desc: "350 ml / 500 ml." },
        { no: null, name: "Beer", price: "$5 – $7", desc: "Budweiser · Bud Light · Heineken · Michelob Ultra · Corona · Big Wave." },
        { no: null, name: "Wine by the Glass", price: "$7", desc: "Sauvignon blanc · Chardonnay · Riesling · Merlot · Cabernet sauvignon." },
        { no: null, name: "Wine by the Bottle", price: "$35 – $100", desc: "House whites and reds $35 · Robert Mondavi Napa Valley Cabernet $70 · Champagne from Veuve Clicquot and Moët & Chandon $100." },
        { no: null, name: "Whisky & Brandy", price: "$7 – $20", desc: "Chivas Regal · Jack Daniel's · Jameson · Crown Royal · Wild Turkey · Johnnie Walker Black · Hennessy V.S.O.P. · Hibiki." },
        { no: null, name: "Coffee, Tea & Soft Drinks", price: "$3.5 – $6", desc: "Hot coffee · Espresso · Cappuccino · Hot tea pot · Iced tea · Juices · Sodas." }
      ]}
    ],

    /* ------------------------------------------------------------------
       GALLERY — 3 tall + 4 wide + 6 square, ordered to tile the 4-column
       (and 2-column mobile) grid with no gaps.
       ------------------------------------------------------------------ */
    gallery: [
      { slug: "marble-room", label: "Dining room — the marble table", shape: "tall" },
      { slug: "dining-screen", label: "Dining room", shape: "wide" },
      { slug: "blue-crab", label: "Blue crab spaghetti", shape: "square" },
      { slug: "avocado-tuna", label: "Avocado & yellowfin tuna", shape: "square" },
      { slug: "chicken-thigh", label: "Grilled chicken thigh", shape: "square" },
      { slug: "vongole", label: "Vongole bianco", shape: "tall" },
      { slug: "fresh-catch", label: "Fresh catch", shape: "wide" },
      { slug: "ribeye", label: "Grilled Angus ribeye steak", shape: "square" },
      { slug: "night-facade", label: "Casa Urashima at night", shape: "tall" },
      { slug: "kitchen-plating", label: "In the kitchen", shape: "wide" },
      { slug: "fish-and-chips", label: "Mahi mahi fish and chips", shape: "square" },
      { slug: "dining-room", label: "Main dining room", shape: "wide" },
      { slug: "sign", label: "Casa Urashima", shape: "square" }
    ]
  };
})();
