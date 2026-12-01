/**
 * @file multilingualContentStore.js
 * @description Multilingual Content Store and Localized Page & Tree Text Lookup.
 * Provides English ("en"), French ("fr"), and Mi'kmaq ("mic" — L'nui'suti) content
 * across all pages, UI views, Digital Twin, and Talking Tree / species entries.
 *
 * Jira: SCRUM-8 | SRS: [ID 101], [ID 201], [ID 410]
 * Architecture: Page Text & UI View -> Localized Page & Tree Text Lookup -> Multilingual Content Store
 */

// [ID 410]: Mi'kmaq St. Margaret's Bay dialect verification flag.
// Set to true so full Mi'kmaq (L'nui'suti) translations display across all pages;
// can also be toggled via setMikmaqDialectVerified(false) to demonstrate the [ID 410] gate.
export let MIKMAQ_DIALECT_VERIFIED = true;

export function setMikmaqDialectVerified(verified) {
  MIKMAQ_DIALECT_VERIFIED = Boolean(verified);
  MULTILINGUAL_CONTENT_STORE.mic.verified = MIKMAQ_DIALECT_VERIFIED;
}

export const MIKMAQ_UNVERIFIED_NOTICE = {
  bannerTitle:
    "Mi'kmaq (L'nui'suti • St. Margaret's Bay Dialect) — Active",
  bannerBody:
    "Viewing page text in Mi'kmaq (L'nui'suti). St. Margaret's Bay dialect verification status ([ID 410]) can be toggled for client review.",
  unverifiedTitle:
    "Mi'kmaq (St. Margaret's Bay Dialect) — Pending Client Verification",
  unverifiedBody:
    "Mi'kmaq page text is hidden and unavailable until verified by the client in the St. Margaret's Bay dialect ([ID 410]).",
  unavailableText:
    "[Mi'kmaq text unavailable — pending St. Margaret's Bay dialect verification]",
  unavailableShort: "[Mi'kmaq unavailable — unverified]",
};

export const MULTILINGUAL_CONTENT_STORE = {
  en: {
    verified: true,
    common: {
      brandName: "Woodland",
      brandTagline: "Rooted in St. Margaret's Bay",
      nav: {
        home: "Home",
        about: "About",
        ecosystem: "Ecosystem",
        gallery: "Gallery",
        naturalBurial: "Natural Burial",
        map: "Map",
        contact: "Contact",
        contactUsBtn: "Contact Us",
      },
      theme: {
        light: "Light",
        dark: "Dark",
        toggleAria: "Toggle light and dark mode",
      },
      tts: {
        readOutLoud: "Read out loud",
        readAloud: "Read Aloud",
        pause: "Pause",
        close: "Close",
        learnMore: "Learn More",
        readMore: "Read More",
      },
      footer: {
        stayConnected: "Stay connected to the earth.",
        newsletterSub:
          "Receive updates on our woodland restoration progress and be the first to know about upcoming community stewardship events.",
        emailPlaceholder: "Enter your email",
        subscribe: "Subscribe",
        subscribedMsg: "Thank you for subscribing!",
        menuTitle: "Menu",
        resourceTitle: "Resources",
        otherTitle: "Legal & Info",
        privacyPolicy: "Privacy Policy",
        termsAndService: "Terms & Service",
        cookiesSetting: "Accessibility",
        address: "Head Of St Margarets Bay, NS B3Z 2C9",
        copyright: "© 2024 SMU, CSCI 3428 Group25G • DEFCON",
      },
      accessibility: {
        settingsTitle: "Accessibility Settings",
        textSize: "Text Size:",
        small: "Small",
        medium: "Medium",
        large: "Large",
        massive: "Massive",
        contrast: "Contrast:",
        default: "Default",
        darkMode: "Dark Mode",
        greyscale: "Grey Scale Mode",
        inverted: "Inverted",
        lineSpacing: "Line Spacing:",
      },
    },

    home: {
      heroBadge: "ST. MARGARET'S BAY STEWARDSHIP",
      heroHeadline: "Rooted in purpose,\ngrowing for tomorrow.",
      welcomePrefix: "Welcome to the",
      welcomeHighlight: "Woodland Conservation Site",
      heroSubtitle:
        "Explore the serenity of nature and contribute to preserving the delicate balance of our ecosystem.",
      joinCommunityBtn: "Join Community",
      seeImpactBtn: "See Our Impact",
      aboutLabel: "ABOUT US • WHAT WE DO",
      whatWeDoHeading: "What We Do",
      missionStatement:
        "We keep our mission simple: Restore. Educate. Sustain. By focusing on native species and evidence-based conservation methods, we ensure that every tree we protect is a step toward a resilient, healthy ecosystem.",
      missionSubtext:
        "At the St. Margaret's Bay Woodland Conservation Site, we believe that true restoration starts with collective action. Founded by a dedicated community of nature stewards, our work empowers visitors to protect local habitats, restore biodiversity, and teach future generations the value of sustainable woodland care.",
      cards: [
        {
          id: "conservation",
          title: "Conservation Projects",
          subtitle: "Restoring Biodiversity",
          description:
            "We focus on preserving natural habitats and wildlife to ensure a healthy ecosystem for future generations.",
        },
        {
          id: "sustainable",
          title: "Sustainable Practices",
          subtitle: "Empowering Action",
          description:
            "Learn about eco-friendly practices that help reduce our carbon footprint and contribute to a greener planet.",
        },
        {
          id: "wildlife",
          title: "Wildlife Protection",
          subtitle: "Building Community",
          description:
            "We are committed to protecting endangered species and restoring biodiversity to our natural surroundings.",
        },
      ],
      quoteText:
        "“To create a woodland sanctuary where every neighbour actively participates in the restoration and protection of their natural landscape, creating a greener, more breathable planet for generations to come.”",
      quoteAuthor: "St. Margaret's Bay Woodland Stewardship Association",
      impactLabel: "OUR IMPACT",
      impactHeading: "Measurable change, organic growth.",
      impactSubtitle:
        "Our progress is a testament to the collective power of neighbours who care.",
      stats: [
        { value: "50,000+", label: "Native Trees Protected" },
        { value: "120+", label: "Hectares Restored" },
        { value: "2,500+", label: "Active Stewards" },
        { value: "450+", label: "Community Events" },
      ],
      articlesLabel: "LATEST EVENTS & STORIES",
      articlesHeading: "Relevant Articles",
      articlesSubheading: "Grow with Woodland.",
      articlesIntro:
        "Explore our ongoing conservation initiatives, research reports, and community stories across Nova Scotia.",
      exploreAllBtn: "Explore Ecosystem",
      articles: [
        {
          id: "article-1",
          date: "August 12, 2026",
          title: "Proposed Conservation Area",
          description:
            "Discover how the proposed conservation area will bring us closer to achieving our ecological goals.",
          url: "https://ca.news.yahoo.com/proposed-conservation-area-bring-closer-090000532.html",
          cta: "Read More",
        },
        {
          id: "article-2",
          date: "July 23, 2026",
          title: "A Final Footprint",
          description:
            "Learn more about the final footprint of conservation efforts in our local area.",
          url: "https://www.climatestoriesatlantic.ca/stories/a-final-footprint",
          cta: "Read More",
        },
        {
          id: "article-3",
          date: "June 15, 2026",
          title: "St. Paul's Nova Scotia",
          description:
            "This article explores the ongoing conservation and restoration efforts at St. Paul's, Nova Scotia.",
          url: "https://www.awakeashes.com/blog/stpaulsnovascotia",
          cta: "Read More",
        },
      ],
      weather: {
        title: "Weather",
        defaultLabel: "Local woodland",
        yourLocationLabel: "Your location",
        useMyLocation: "Use my location",
        loading: "Loading current conditions…",
        unavailable: "Weather unavailable. Showing fallback.",
        geoUnsupported: "Geolocation not supported; using fallback.",
        permissionDenied: "Permission denied; using fallback.",
        temperature: "Temperature",
        wind: "Wind",
        timezone: "Timezone",
      },
      featuredSpecies: {
        sectionTitle: "Featured Species",
        name: "Yellow Birch",
        shortDesc:
          "The Yellow Birch is an important species in the area, known for its distinctive yellow bark.",
        modalDesc:
          "The Yellow Birch is an important species in the area, known for its distinctive yellow bark and role in local biodiversity. It thrives in woodland areas, providing shelter for various wildlife.",
        learnMore: "Learn More",
        close: "Close",
      },
      ctaSection: {
        badge: "READY TO LEAVE YOUR MARK?",
        heading:
          "Join our mission to restore nature's balance and secure a sustainable future.",
        subtitle:
          "Nature doesn't wait, and neither should you. Every visit and conservation action helps protect our coastal forest.",
      },
      digitalTwin: {
        badge: "INTERACTIVE ECOLOGICAL DIGITAL TWIN",
        heading: "Time-Travel the St. Margaret's Bay Canopy.",
        subtitle:
          "Scrub across 80 years of woodland restoration (1995–2075) to watch the Acadian forest regenerate and hear the live wind-synced soundscape.",
        yearLabel: "SIMULATION YEAR",
        soundOff: "🔊 Listen to Live Forest Wind",
        soundOn: "⏸ Mute Forest Soundscape",
        windLabel: "Bay Wind",
        eras: {
          past: "1995 • Post-Clearcut Recovery",
          early: "2010 • Community Trail Care",
          stewardship: "2015 • Volunteer Stewardship & Birch Recovery",
          today: "2026 • Active Stewardship Today",
          livingWoodland: "Living Woodland Stewardship",
          future: "2050 • Thriving Mixed Canopy",
          climax: "2075 • Old-Growth Acadian Sanctuary",
        },
        metrics: {
          co2Label: "Carbon Sequestered",
          canopyLabel: "Canopy Coverage",
          waterLabel: "Groundwater Filtered / Yr",
          speciesLabel: "Returning Wildlife",
        },
        speciesList: [
          { year: 1995, name: "Bracken Fern" },
          { year: 2005, name: "Red Maple" },
          { year: 2015, name: "Coastal Yellow Birch" },
          { year: 2022, name: "Black-Capped Chickadee" },
          { year: 2035, name: "White-Tailed Deer" },
          { year: 2055, name: "Great Blue Heron" },
        ],
        autoPlayStart: "▶ Auto-Play 80-Year Story",
        autoPlayStop: "⏸ Pause Timeline",
        chronicleBadge: "THE WOODLAND CHRONICLE",
        chronicleSectionTitle: "Eighty years, six chapters.",
        chronicleSectionSubtitle:
          "Pick a chapter or drag the timeline above — the story follows how soil, canopy, wildlife, and community transform the land from 1995 to 2075.",
        overviewLabel: "At a glance",
        whatHappeningLabel: "On the land",
        humanConnectionLabel: "In the community",
        keySpeciesLabel: "Key species",
        chapterProgress: "Year {n} of {total}",
        prevChapter: "Previous chapter",
        nextChapter: "Next chapter",
        chapters: [
          {
            startYear: 1995,
            endYear: 2004,
            tag: "CHAPTER 1 • INCEPTION (1995–2004)",
            title: "Post-Disturbance & The Pioneer Awakening",
            keySpecies: "Bracken Fern (Pteridium aquilinum)",
            summary:
              "At the simulation's inception in 1995, the land is recovering from historical timber clearing. With only 18% canopy cover, direct sunlight bakes the exposed soil and rainwater runs off rapidly.",
            ecologicalProcess:
              "Bracken Ferns are the first ecological heroes to colonize the sunny clearings. Their underground rhizomes weave a living net that stops soil erosion, traps moisture, and gathers fallen organic matter—creating the cool, shaded micro-climate that future tree seeds need to germinate.",
            humanConnection:
              "Neighbours around St. Margaret's Bay begin walking the old logging tracks, recognizing that if this coastal land is protected from development, the native Acadian forest can heal itself.",
          },
          {
            startYear: 2005,
            endYear: 2014,
            tag: "CHAPTER 2 • EARLY RECOVERY (2005–2014)",
            title: "The First Shade Canopy & Trail Clean-Ups",
            keySpecies: "Acadian Red Maple (Acer rubrum)",
            summary:
              "Ten years into recovery, hardy young hardwood saplings rise above the fern layer. Canopy cover doubles toward 35%, cooling the forest floor and slowing spring snowmelt.",
            ecologicalProcess:
              "Fast-growing Red Maples form the woodland's first true shade canopy. Every autumn, their vibrant red leaves carpet the ground, decomposing into rich forest humus that feeds earthworms, beetles, and beneficial soil microbes.",
            humanConnection:
              "Matches our site's Early 2000s history: local residents organize informal clean-ups, remove old waste from streams, and clear walking paths past the historic farmhouse foundation and stone well.",
          },
          {
            startYear: 2015,
            endYear: 2021,
            tag: "CHAPTER 3 • STEWARDSHIP FORMATION (2015–2021)",
            title: "Coastal Yellow Birch & Underground Fungal Networks",
            keySpecies: "Coastal Yellow Birch (Betula alleghaniensis)",
            summary:
              "With moist, shaded soil now established, the flagship tree of St. Margaret's Bay—the Coastal Yellow Birch—takes root across the rewilding zone.",
            ecologicalProcess:
              "Yellow Birch seedlings sprout on mossy nurse logs. Beneath your feet, mycorrhizal fungi link the roots of birches, maples, and firs into an underground network that shares water and nutrients, causing carbon sequestration to accelerate rapidly.",
            humanConnection:
              "Matches our 2010s milestone: formal volunteer stewardship groups form to plant native saplings, protect wetland buffers, and host outdoor nature education for local families.",
          },
          {
            startYear: 2022,
            endYear: 2034,
            tag: "CHAPTER 4 • TODAY'S LIVING WOODLAND (2022–2034)",
            title: "4,200+ Trees Protected & Returning Songbirds",
            keySpecies: "Black-Capped Chickadee (Poecile atricapillus)",
            summary:
              "In our current era (2026), the woodland reaches 64% canopy coverage with over 4,200 trees planted and protected across 75+ restored hectares.",
            ecologicalProcess:
              "A multi-layered mixed forest now thrives. Black-Capped Chickadees and songbirds excavate nests in maturing birches, keeping leaf-eating caterpillars in check and dispersing berry seeds throughout the sanctuary.",
            humanConnection:
              "Visitors explore the Labyrinth trail, listen to GPS Talking Trees on the interactive site map, embrace eco-friendly natural burial remembrance, and join weekend stewardship days.",
          },
          {
            startYear: 2035,
            endYear: 2054,
            tag: "CHAPTER 5 • WILDLIFE CORRIDOR (2035–2054)",
            title: "Deep Forest Shelter & Connected Habitats",
            keySpecies: "White-Tailed Deer (Odocoileus virginianus)",
            summary:
              "By mid-century, saplings planted in the 2020s stand 18 metres tall. The rewilding polygon merges seamlessly into the surrounding St. Margaret's Bay watershed.",
            ecologicalProcess:
              "Dense evergreen stands of Balsam Fir and spruce interlock with Yellow Birch to form winter thermal shelter ('deer yards'). White-Tailed Deer, red foxes, and eastern coyotes travel safely through the connected corridor while deep roots filter over 50 million litres of groundwater annually.",
            humanConnection:
              "The seedlings planted by today's students and volunteers now form a towering living monument, teaching a new generation how patient conservation transforms a landscape.",
          },
          {
            startYear: 2055,
            endYear: 2075,
            tag: "CHAPTER 6 • CLIMAX SANCTUARY (2055–2075)",
            title: "Old-Growth Acadian Forest & Wetland Harmony",
            keySpecies: "Great Blue Heron (Ardea herodias)",
            summary:
              "Eighty years after inception, the site reaches a 96% old-growth climax canopy storing over 9,400 tonnes of CO₂ and filtering 84 million litres of clean water every year.",
            ecologicalProcess:
              "Majestic 80-to-100-year-old Yellow Birches and Red Maples create a self-sustaining cathedral canopy. Sensitive indicator species like the Great Blue Heron nest high in the undisturbed crowns overlooking crystal-clear wetlands.",
            humanConnection:
              "A permanent ecological legacy for St. Margaret's Bay—proving that collective community action can restore nature's balance for generations to come.",
          },
        ],
      },
    },

    about: {
      pageTitle: "About St. Margaret’s Bay Woodland Conservation",
      heroLead:
        "We keep our mission simple: Restore. Educate. Sustain. Protecting the Acadian forest of St. Margaret's Bay through community stewardship.",
      navAbout: "About",
      navMission: "Mission",
      navVision: "Vision",
      dyslexiaFont: "Dyslexia Font",
      highContrast: "High Contrast",
      lineSpacing: "Line Spacing",
      share: "Share",
      playForestSound: "Play Forest Sound",
      stopForestSound: "Stop Forest Sound",
      imageAudio: "🔊 Image Audio",
      readAloud: "🗣️ Read Aloud",
      sections: [
        {
          id: "about",
          title: "About Us",
          text: "We care for the woodlands around St. Margaret’s Bay. We work with neighbours to protect trees, clean water, and wildlife. We share simple steps that anyone can take to help nature.",
          imgSrc: "fern-leaves.jpg",
          imgAlt: "Green ferns in a woodland",
          caption: "Ferns along a shaded woodland trail",
          audioDescSrc: "/audio/about-desc.mp3",
          ttsFallback:
            "A photo showing green ferns along a shaded woodland trail near St. Margaret’s Bay.",
        },
        {
          id: "mission",
          title: "Mission",
          text: "Our mission is to protect local habitats and support a healthy forest. We plant trees, remove waste, and invite people to join events. Small actions add up when we work together.",
          imgSrc: "ferns.jpg",
          imgAlt: "Volunteers planting trees",
          caption: "Volunteers planting small trees along a trail",
          audioDescSrc: "/audio/mission-desc.mp3",
          ttsFallback:
            "A photo of volunteers planting small trees along a forest trail.",
        },
        {
          id: "vision",
          title: "Vision",
          text: "We see a future where our woodlands thrive. Trails are safe, streams run clean, and animals have space to live. Families can learn and enjoy nature for many years.",
          imgSrc: "red-maple.jpg",
          imgAlt: "Red maple leaves",
          caption: "Red maple leaves lit by autumn sunlight",
          audioDescSrc: "/audio/vision-desc.mp3",
          ttsFallback:
            "A photo showing red maple leaves lit by autumn sunlight.",
        },
      ],
      impactTitle: "Impact Stats",
      impactTrees: "Trees Planted: 4,200+",
      impactHectares: "Hectares Restored: 75+",
      impactSpecies: "Species Monitored: 18",
      speciesTitle: "Species Spotlight",
      species: [
        {
          name: "Red Maple",
          type: "Tree",
          note: "A hardy tree known for bright red leaves in autumn.",
        },
        {
          name: "Black-Capped Chickadee",
          type: "Bird",
          note: "A small songbird often found in mixed woodlands.",
        },
        {
          name: "White-Tailed Deer",
          type: "Mammal",
          note: "Common in forest edges where they browse on plants.",
        },
        {
          name: "Bracken Fern",
          type: "Plant",
          note: "A fern that grows in sunny clearings and paths.",
        },
      ],
      timelineTitle: "Woodland Timeline",
      timeline: [
        {
          year: "Early 2000s",
          text: "Local residents begin organizing clean-ups and informal trail care.",
        },
        {
          year: "2010s",
          text: "Formal volunteer groups form to support woodland stewardship and education.",
        },
        {
          year: "Today",
          text: "The area is used for walking, learning, and small conservation projects.",
        },
      ],
      faqTitle: "Questions & Answers",
      faqs: [
        {
          question: "How can I help protect woodlands?",
          answer:
            "Small actions like staying on marked trails, taking litter home, joining clean-ups, and planting native species all make a difference.",
        },
        {
          question: "What is the purpose of this website?",
          answer:
            "The site shares simple information about the woodland, highlights key features, and shows ways people can support conservation.",
        },
        {
          question: "How does the Read Aloud feature work?",
          answer:
            "The Read Aloud button uses the browser’s Text-to-Speech engine to speak the text out loud. You can pause or resume using the spacebar.",
        },
        {
          question: "Can I use this site on my phone?",
          answer:
            "Yes. The layout is responsive, so the cards, buttons, and text all adjust to smaller screens.",
        },
      ],
      learnMore: "Learn More",
      backToTop: "↑ Back to Top",
      accessibilityStrip:
        "Accessibility: WCAG AA • Keyboard navigation • TTS buttons • Text zoom • Dyslexia & contrast options",
    },

    ecosystem: {
      badge: "BIODIVERSITY & HABITATS",
      title: "Ecosystem",
      intro:
        "This woodland conservation site is home to a diverse and vibrant ecosystem, teeming with life and natural beauty. Our woodlands are characterized by a rich variety of flora and fauna, each playing a crucial role in maintaining the ecological balance.",
      heronTitle: "Great Blue Heron",
      heronText:
        "Herons are wading birds known for their long legs and necks, often found near water bodies.",
      deerTitle: "White-Tailed Deer",
      deerText:
        "Deer are graceful herbivores, commonly found in forests and grasslands.",
      coyoteTitle: "Eastern Coyote",
      coyoteText:
        "The coyote is a highly adaptable, opportunistic predator, playing a key role in maintaining the balance of local ecosystems by controlling populations of small mammals.",
      keyFeaturesHeading: "Key features of our ecosystem:",
      features: [
        {
          label: "Yellow Birch Trees:",
          text: "These majestic trees are a hallmark of our woodland, providing habitat and food for numerous species. Their distinctive yellow bark and graceful form make them a standout feature.",
        },
        {
          label: "Wetlands:",
          text: "Our wetlands are vital for water purification, flood control, and providing a habitat for a wide range of wildlife. They are a haven for birds, amphibians, and aquatic plants.",
        },
        {
          label: "Historical Artifacts:",
          text: "Scattered throughout the woodland are remnants of the past, providing insight into how people lived in a time long forgotten.",
        },
      ],
      pillars: [
        {
          id: "flora",
          title: "Flora",
          text: "Our woodlands are adorned with a variety of plant species, including towering Yellow Birch Trees, delicate wildflowers, and lush ferns.",
        },
        {
          id: "fauna",
          title: "Fauna",
          text: "Among the fauna, you can find graceful deer, playful foxes, and a myriad of bird species, each contributing to the vibrant ecosystem.",
        },
        {
          id: "fungi",
          title: "Fungi",
          text: "Woodland fungi play a vital role in the ecosystem, breaking down organic matter and forming symbiotic relationships with trees and plants.",
        },
      ],
    },

    gallery: {
      badge: "VISUAL ARCHIVE",
      title: "Gallery",
      subtitle:
        "Explore moments captured across the trails, canopy, and coastal waters of the St. Margaret's Bay woodland.",
      captions: [
        {
          title: "Old-Growth Canopy",
          subtitle: "Sunlight filtering through coastal birch and spruce",
        },
        {
          title: "Woodland Streams",
          subtitle: "Freshwater habitats supporting local amphibians and birds",
        },
        {
          title: "Seasonal Renewal",
          subtitle: "Native flora flourishing along protected paths",
        },
        {
          title: "Community Stewardship",
          subtitle: "Preserving natural heritage for future generations",
        },
      ],
      addImageTitle: "Add Your Own Image",
      addImageSubtitle: "Uploaded images are stored on the backend.",
      uploadingBtn: "Uploading…",
      chooseImagesBtn: "Choose Image(s)",
      uploadedImagesTitle: "Uploaded Images",
      noImagesFound: "No images found.",
    },

    naturalBurial: {
      badge: "SUSTAINABLE REMEMBRANCE",
      pageTitle: "Natural Burial",
      headerAlt:
        "A burial mound covered in wildflowers and moss in a forest clearing",
      descriptionHeading: "Description of Natural burial",
      descriptionBody:
        "Natural burial is an eco-friendly alternative to conventional burial methods that emphasizes the conservation of natural resources and the reduction of environmental impact. This practice involves the interment of the body in a biodegradable coffin, shroud, or directly in the soil, without the use of embalming fluids or non-biodegradable materials.",
      learnMoreBtn: "Learn more",
      closeBtn: "Close",
      footerText: "© 2025 Woodland Conservation. All rights reserved.",
      cards: {
        types: {
          title: "Types of Burial",
          short: "Biodegradable coffins, shrouds, and natural burial options",
          tts: "Kinds of burial include biodegradable coffins made from natural materials like wood or bamboo, burial shrouds made from natural fibers, and direct earth burial where the body is placed directly in contact with the soil.",
          modalTitle: "Types of Natural Burial",
          modalDescription: `Natural burial (or green burial) focuses on environmentally sustainable ways of returning a body to the earth.

I. Traditional Natural Burial Sites
1. Conservation Burial Grounds - Highest standard, land is protected forever.
2. Natural Burial Grounds - Managed woodland/meadow habitats.
3. Hybrid Cemeteries - Conventional cemeteries with natural burial sections.

II. Alternative Eco-Friendly Methods
1. Natural Organic Reduction (Human Composting)
2. Alkaline Hydrolysis (Water Cremation)
3. Tree Pod Burial (Concept)`,
        },
        markers: {
          title: "🌿 Burial Markers",
          short: "Natural markers like trees, stones, or plants",
          tts: "Burial markers in natural burials use environmentally friendly options like native trees, shrubs, natural stones, wooden posts, or GPS coordinates instead of traditional headstones made from non-biodegradable materials.",
          modalTitle: "Burial Markers",
          modalDescription:
            "Traditional and Natural Burial Markers Physical markers range from the traditional to the environmentally sensitive. Upright Headstones are common in conventional cemeteries but are generally avoided in natural settings. Flat Markers (plaques set flush with the ground) are often used in hybrid cemeteries for simple identification. In strict natural burial grounds, the preferred markers are a Natural Stone/Fieldstone or a Living Marker, such as a native tree or shrub, ensuring the memorial blends into and supports the natural landscape.",
        },
        locations: {
          title: "📍 Burial Locations",
          short: "Natural burial grounds and conservation areas",
          tts: "Natural burials take place in designated natural burial grounds, conservation areas, woodlands, meadows, or green cemeteries that are specifically dedicated to environmentally friendly burial practices and habitat preservation.",
          modalTitle: "Burial Locations",
          modalDescription:
            "Natural burials take place in natural burial grounds, conservation areas, woodlands, meadows, or green cemeteries.",
        },
      },
    },

    contact: {
      badge: "GET IN TOUCH",
      pageTitle: "Contact & Inquiry Form",
      subtitle:
        "Reach out to schedule a guided woodland walk, ask about natural burial conservation, or join our volunteer stewardship days.",
      successBanner: "Your form has been submitted successfully!",
      personalInfoHeading: "Personal Information",
      fullNameLabel: "Full Name",
      emailLabel: "Email Address",
      requiredTag: "(Required)",
      optionalTag: "(Optional)",
      suggestionsLabel: "Suggestions:",
      sendOtpBtn: "Send OTP",
      sendingOtpBtn: "Sending...",
      enterOtpLabel: "Enter OTP",
      verifyOtpBtn: "Verify OTP",
      verifyingOtpBtn: "Verifying...",
      otpVerifiedMsg: "✔ Email verified successfully.",
      inquiryDetailsHeading: "Inquiry Details",
      inquiryTypeLabel: "Inquiry Type",
      selectOption: "Select an option",
      optionGeneral: "📌 General Inquiry",
      optionVisit: "🌲 Site Visit Request",
      optionBurial: "⚰ Burial Service Query",
      hintGeneral:
        "For general questions about the woodland site or conservation work.",
      hintVisit: "Use this if you would like to arrange a visit to the site.",
      hintBurial:
        "Use this for questions about natural burial services and availability.",
      messageLabel: "Message (500 characters max)",
      previewTitle: "Preview of your message:",
      previewPlaceholder:
        "Your message preview will appear here as you type.",
      submitBtn: "Submit Inquiry",
      submittingBtn: "Submitting...",
      clearBtn: "Clear Form",
      errors: {
        formError:
          "Please fill in all required fields correctly before submitting the form.",
        fullNameRequired: "Full Name is required.",
        emailRequired: "Email is required.",
        emailInvalid: "Enter a valid email address.",
        emailBeforeOtp: "Enter a valid email before sending OTP.",
        otpRequired: "Enter the OTP before verifying.",
        inquiryTypeRequired: "Please choose an inquiry type.",
        messageTooLong: "Message exceeds 500 characters.",
      },
    },

    map: {
      badge: "INTERACTIVE TRAIL GUIDE",
      pageTitle: "Interactive Woodland Site Map",
      youAreHereBtn: "YOU ARE HERE",
      returnToMapBtn: "Return to Site Map",
      youAreHereTooltip: "You are here",
      northLabel: "North",
      defaultStatus:
        "GPS is used only to place a marker on the map; coordinates are never shown.",
      gpsUnsupported: "GPS is not supported in this browser.",
      locating: "Locating…",
      locationFound:
        "Location found. Your marker is placed on the map, but coordinates are not shown.",
      gpsError: "Unable to get GPS position. Please check permissions.",
      playAudioPrefix: "Play Audio —",
      disclaimer:
        "Map bounds, paths, and Talking Trees are approximations to support on-site navigation and education.",
      markers: {
        dock: {
          name: "Dock",
          desc: "Waterfront access point along the conservation shoreline.",
        },
        trailhead: {
          name: "Trailhead",
          desc: "Main entrance to the woodland trails.",
          tts: "You are at the trailhead. This path leads into the St. Margaret’s Bay woodland, where visitors begin their walk through the conservation area.",
        },
        farmhouse: {
          name: "Farmhouse Foundation",
          desc: "The remains of an early farmhouse.",
          tts: "This is the farmhouse foundation. It is a remaining footprint of an early homestead and shows how people once lived and worked in this woodland area.",
        },
        well: {
          name: "Well",
          desc: "This old well supplied water to the area.",
          tts: "You are near the old well. It once provided fresh water for residents and visitors.",
        },
        sittingArea: {
          name: "Sitting Area",
          desc: "A quiet place to rest and observe nature.",
          tts: "This is a sitting area. People use this space to rest, listen to the forest, and observe wildlife.",
        },
        yellowBirch: {
          name: "Coastal Yellow Birch",
          desc: "An important tree species for biodiversity.",
          tts: "You are near a Coastal Yellow Birch. This species is important for local biodiversity.",
        },
        labyrinth: {
          name: "Labyrinth Entrance",
          desc: "Entrance to the small woodland labyrinth.",
        },
      },
    },
  },

  fr: {
    verified: true,
    common: {
      brandName: "Woodland",
      brandTagline: "Enraciné dans la baie St. Margaret",
      nav: {
        home: "Accueil",
        about: "À propos",
        ecosystem: "Écosystème",
        gallery: "Galerie",
        naturalBurial: "Inhumation naturelle",
        map: "Carte",
        contact: "Contact",
        contactUsBtn: "Nous joindre",
      },
      theme: {
        light: "Clair",
        dark: "Sombre",
        toggleAria: "Basculer entre le mode clair et sombre",
      },
      tts: {
        readOutLoud: "Lire à haute voix",
        readAloud: "Lire à haute voix",
        pause: "Pause",
        close: "Fermer",
        learnMore: "En savoir plus",
        readMore: "Lire la suite",
      },
      footer: {
        stayConnected: "Restez connectés à la terre.",
        newsletterSub:
          "Recevez des nouvelles de nos projets de restauration forestière et soyez informés de nos prochains événements communautaires.",
        emailPlaceholder: "Entrez votre courriel",
        subscribe: "S'abonner",
        subscribedMsg: "Merci pour votre abonnement !",
        menuTitle: "Menu",
        resourceTitle: "Ressources",
        otherTitle: "Informations",
        privacyPolicy: "Politique de confidentialité",
        termsAndService: "Conditions d'utilisation",
        cookiesSetting: "Accessibilité",
        address: "Head Of St Margarets Bay, N.-É. B3Z 2C9",
        copyright: "© 2024 SMU, CSCI 3428 Groupe25G • DEFCON",
      },
      accessibility: {
        settingsTitle: "Paramètres d'accessibilité",
        textSize: "Taille du texte :",
        small: "Petit",
        medium: "Moyen",
        large: "Grand",
        massive: "Très grand",
        contrast: "Contraste :",
        default: "Par défaut",
        darkMode: "Mode sombre",
        greyscale: "Niveaux de gris",
        inverted: "Inversé",
        lineSpacing: "Interligne :",
      },
    },

    home: {
      heroBadge: "INTENDANCE DE LA BAIE ST. MARGARET",
      heroHeadline: "Enracinés dans l'action,\ncultiver demain.",
      welcomePrefix: "Bienvenue au",
      welcomeHighlight: "Site de conservation boisé",
      heroSubtitle:
        "Explorez la sérénité de la nature et contribuez à préserver l'équilibre délicat de notre écosystème.",
      joinCommunityBtn: "Rejoindre la communauté",
      seeImpactBtn: "Voir notre impact",
      aboutLabel: "À PROPOS • CE QUE NOUS FAISONS",
      whatWeDoHeading: "Ce que nous faisons",
      missionStatement:
        "Notre mission est simple : Restaurer. Éduquer. Préserver. En misant sur les espèces indigènes et des méthodes de conservation éprouvées, chaque arbre protégé renforce la résilience de notre écosystème.",
      missionSubtext:
        "Au site de conservation boisé de la baie St. Margaret, nous croyons que la véritable restauration commence par l'action collective. Fondé par des passionnés de la nature, notre mouvement permet aux citoyens de protéger les habitats locaux, de restaurer la biodiversité et de transmettre aux générations futures la valeur de l'intendance durable.",
      cards: [
        {
          id: "conservation",
          title: "Projets de conservation",
          subtitle: "Restaurer la biodiversité",
          description:
            "Nous nous concentrons sur la préservation des habitats naturels et de la faune afin d'assurer un écosystème sain pour les générations futures.",
        },
        {
          id: "sustainable",
          title: "Pratiques durables",
          subtitle: "Encourager l'action",
          description:
            "Découvrez des pratiques écologiques qui aident à réduire notre empreinte carbone et contribuent à une planète plus verte.",
        },
        {
          id: "wildlife",
          title: "Protection de la faune",
          subtitle: "Bâtir la communauté",
          description:
            "Nous nous engageons à protéger les espèces menacées et à restaurer la biodiversité dans notre environnement naturel.",
        },
      ],
      quoteText:
        "« Créer un sanctuaire forestier où chaque voisin participe activement à la restauration et à la protection de son paysage naturel, pour une planète plus verte et plus respirable pour les générations à venir. »",
      quoteAuthor: "Association d'intendance forestière de la baie St. Margaret",
      impactLabel: "NOTRE IMPACT",
      impactHeading: "Un changement mesurable, une croissance organique.",
      impactSubtitle:
        "Nos progrès témoignent de la force collective d'une communauté engagée.",
      stats: [
        { value: "50 000+", label: "Arbres indigènes protégés" },
        { value: "120+", label: "Hectares restaurés" },
        { value: "2 500+", label: "Intendants actifs" },
        { value: "450+", label: "Événements communautaires" },
      ],
      articlesLabel: "ÉVÉNEMENTS ET ARTICLES RÉCENTS",
      articlesHeading: "Articles pertinents",
      articlesSubheading: "Grandir avec Woodland.",
      articlesIntro:
        "Découvrez nos initiatives de conservation en cours, nos rapports écologiques et les récits de notre communauté en Nouvelle-Écosse.",
      exploreAllBtn: "Explorer l'écosystème",
      articles: [
        {
          id: "article-1",
          date: "12 août 2026",
          title: "Aire de conservation proposée",
          description:
            "Découvrez comment l'aire de conservation proposée nous rapprochera de nos objectifs écologiques.",
          url: "https://ca.news.yahoo.com/proposed-conservation-area-bring-closer-090000532.html",
          cta: "Lire la suite",
        },
        {
          id: "article-2",
          date: "23 juillet 2026",
          title: "Une dernière empreinte",
          description:
            "Apprenez-en davantage sur l'empreinte écologique durable des efforts de conservation dans notre région.",
          url: "https://www.climatestoriesatlantic.ca/stories/a-final-footprint",
          cta: "Lire la suite",
        },
        {
          id: "article-3",
          date: "15 juin 2026",
          title: "St. Paul's Nouvelle-Écosse",
          description:
            "Cet article explore les efforts continus de conservation et de restauration à St. Paul's, en Nouvelle-Écosse.",
          url: "https://www.awakeashes.com/blog/stpaulsnovascotia",
          cta: "Lire la suite",
        },
      ],
      weather: {
        title: "Météo",
        defaultLabel: "Forêt locale",
        yourLocationLabel: "Votre position",
        useMyLocation: "Utiliser ma position",
        loading: "Chargement des conditions actuelles…",
        unavailable: "Météo indisponible. Affichage des données par défaut.",
        geoUnsupported: "Géolocalisation non prise en charge ; position par défaut.",
        permissionDenied: "Autorisation refusée ; position par défaut.",
        temperature: "Température",
        wind: "Vent",
        timezone: "Fuseau horaire",
      },
      featuredSpecies: {
        sectionTitle: "Espèce vedette",
        name: "Bouleau jaune",
        shortDesc:
          "Le bouleau jaune est une espèce importante de la région, reconnue pour son écorce jaune distinctive.",
        modalDesc:
          "Le bouleau jaune est une espèce importante de la région, reconnue pour son écorce jaune distinctive et son rôle dans la biodiversité locale. Il prospère dans les zones boisées et offre un abri à de nombreuses espèces sauvages.",
        learnMore: "En savoir plus",
        close: "Fermer",
      },
      ctaSection: {
        badge: "PRÊT À AGIR ?",
        heading:
          "Rejoignez notre mission pour rétablir l'équilibre de la nature et assurer un avenir durable.",
        subtitle:
          "La nature n'attend pas. Chaque visite et chaque geste de conservation aide à protéger notre forêt côtière.",
      },
      digitalTwin: {
        badge: "JUMEAU NUMÉRIQUE ÉCOLOGIQUE INTERACTIF",
        heading: "Voyagez dans le temps sous la canopée de St. Margaret's Bay.",
        subtitle:
          "Parcourez 80 ans de restauration forestière (1995–2075) pour observer la régénération de la forêt acadienne et écouter l'ambiance sonore liée au vent.",
        yearLabel: "ANNÉE DE SIMULATION",
        soundOff: "🔊 Écouter le vent de la forêt",
        soundOn: "⏸ Couper l'ambiance sonore",
        windLabel: "Vent côtier",
        eras: {
          past: "1995 • Régénération initiale",
          early: "2010 • Entretien communautaire",
          stewardship: "2015 • Intendance bénévole et bouleaux jaunes",
          today: "2026 • Intendance active aujourd'hui",
          livingWoodland: "Intendance forestière active",
          future: "2050 • Canopée mixte florissante",
          climax: "2075 • Sanctuaire acadien ancien",
        },
        metrics: {
          co2Label: "Carbone séquestré",
          canopyLabel: "Couverture forestière",
          waterLabel: "Eau filtrée / an",
          speciesLabel: "Espèces présentes",
        },
        speciesList: [
          { year: 1995, name: "Fougère-aigle" },
          { year: 2005, name: "Érable rouge" },
          { year: 2015, name: "Bouleau jaune côtier" },
          { year: 2022, name: "Mésange à tête noire" },
          { year: 2035, name: "Cerf de Virginie" },
          { year: 2055, name: "Grand héron" },
        ],
        autoPlayStart: "▶ Lecture auto (80 ans)",
        autoPlayStop: "⏸ Pause",
        chronicleBadge: "LA CHRONIQUE FORESTIÈRE",
        chronicleSectionTitle: "Quatre-vingts ans, six chapitres.",
        chronicleSectionSubtitle:
          "Choisissez un chapitre ou déplacez le curseur ci-dessus — le récit suit l'évolution du sol, de la canopée, de la faune et de la communauté de 1995 à 2075.",
        overviewLabel: "En un coup d'œil",
        whatHappeningLabel: "Sur le terrain",
        humanConnectionLabel: "Dans la communauté",
        keySpeciesLabel: "Espèce clé",
        chapterProgress: "Année {n} sur {total}",
        prevChapter: "Chapitre précédent",
        nextChapter: "Chapitre suivant",
        chapters: [
          {
            startYear: 1995,
            endYear: 2004,
            tag: "CHAPITRE 1 • ORIGINE (1995–2004)",
            title: "Après la coupe et l'éveil des plantes pionnières",
            keySpecies: "Fougère-aigle (Pteridium aquilinum)",
            summary:
              "Au début de la simulation en 1995, le terrain se remet d'anciennes coupes forestières. Avec seulement 18 % de canopée, le soleil réchauffe le sol à nu et l'eau de pluie ruisselle rapidement.",
            ecologicalProcess:
              "Les fougères-aigles sont les premières héroïnes écologiques à coloniser les clairières. Leurs rhizomes souterrains stabilisent le sol contre l'érosion, retiennent l'humidité et créent le microclimat frais nécessaire à la germination des futurs arbres.",
            humanConnection:
              "Les voisins de la baie St. Margaret parcourent les anciens sentiers et réalisent que si ce terrain côtier est protégé, la forêt acadienne indigène peut renaître.",
          },
          {
            startYear: 2005,
            endYear: 2014,
            tag: "CHAPITRE 2 • PREMIÈRE REPRISE (2005–2014)",
            title: "La première voûte d'ombre et l'entretien des sentiers",
            keySpecies: "Érable rouge acadien (Acer rubrum)",
            summary:
              "Dix ans plus tard, de jeunes feuillus robustes dépassent les fougères. La couverture forestière double vers 35 %, rafraîchissant le sol forestier.",
            ecologicalProcess:
              "Les érables rouges à croissance rapide forment la première voûte d'ombre. Chaque automne, leurs feuilles rouges se décomposent en un humus fertile qui nourrit les micro-organismes du sol.",
            humanConnection:
              "Correspond au début des années 2000 : les résidents locaux organisent des corvées de nettoyage, retirent les déchets des ruisseaux et balisent les sentiers près de l'ancienne fondation de ferme et du puits.",
          },
          {
            startYear: 2015,
            endYear: 2021,
            tag: "CHAPITRE 3 • INTENDANCE ORGANISÉE (2015–2021)",
            title: "Le bouleau jaune côtier et le réseau mycorhizien",
            keySpecies: "Bouleau jaune côtier (Betula alleghaniensis)",
            summary:
              "Grâce au sol humide et ombragé, l'arbre emblématique de la baie St. Margaret — le bouleau jaune côtier — s'enracine dans la zone de réensauvagement.",
            ecologicalProcess:
              "Les semis de bouleau jaune germent sur le bois moussu. Sous terre, les champignons mycorhiziens relient les racines des bouleaux et des érables en un réseau d'échange d'eau et de nutriments, accélérant le stockage du carbone.",
            humanConnection:
              "Correspond aux années 2010 : des groupes de bénévoles officiels se forment pour planter des arbres indigènes, protéger les milieux humides et éduquer les familles.",
          },
          {
            startYear: 2022,
            endYear: 2034,
            tag: "CHAPITRE 4 • LE BOISÉ AUJOURD'HUI (2022–2034)",
            title: "Plus de 4 200 arbres protégés et le retour des oiseaux chanteurs",
            keySpecies: "Mésange à tête noire (Poecile atricapillus)",
            summary:
              "À notre époque actuelle (2026), le boisé atteint 64 % de canopée avec plus de 4 200 arbres plantés et protégés sur 75+ hectares restaurés.",
            ecologicalProcess:
              "Une forêt mixte diversifiée prospère. Les mésanges à tête noire nichent dans les bouleaux en croissance, régulent les insectes foliaires et dispersent les graines à travers le sanctuaire.",
            humanConnection:
              "Les visiteurs marchent sur le sentier du labyrinthe, écoutent les arbres parlants par GPS, découvrent l'inhumation naturelle écologique et participent aux plantations communautaires.",
          },
          {
            startYear: 2035,
            endYear: 2054,
            tag: "CHAPITRE 5 • CORRIDOR FAUNIQUE (2035–2054)",
            title: "Refuge forestier profond et habitats connectés",
            keySpecies: "Cerf de Virginie (Odocoileus virginianus)",
            summary:
              "Au milieu du siècle, les jeunes arbres plantés dans les années 2020 atteignent 18 mètres de haut, reliant le site au bassin versant de la baie St. Margaret.",
            ecologicalProcess:
              "Les sapins baumiers et les bouleaux jaunes forment un abri thermique hivernal. Les cerfs de Virginie, les renards et les coyotes circulent en sécurité tandis que les racines filtrent plus de 50 millions de litres d'eau souterraine par an.",
            humanConnection:
              "Les arbres plantés par les étudiants et bénévoles d'aujourd'hui forment désormais une cathédrale vivante pour la nouvelle génération d'intendants.",
          },
          {
            startYear: 2055,
            endYear: 2075,
            tag: "CHAPITRE 6 • SANCTUAIRE ANCIEN (2055–2075)",
            title: "Forêt acadienne ancienne et harmonie des milieux humides",
            keySpecies: "Grand héron (Ardea herodias)",
            summary:
              "Quatre-vingts ans après le début, le site atteint 96 % de canopée ancienne, séquestrant plus de 9 400 tonnes de CO₂ et filtrant 84 millions de litres d'eau pure chaque année.",
            ecologicalProcess:
              "De majestueux bouleaux jaunes et érables centenaires forment une canopée autonome. Des espèces indicatrices sensibles comme le grand héron nichent au sommet des grands arbres près des milieux humides.",
            humanConnection:
              "Un héritage écologique permanent pour la baie St. Margaret, prouvant que l'action collective permet de rétablir durablement l'équilibre de la nature.",
          },
        ],
      },
    },

    about: {
      pageTitle: "À propos de la conservation boisée de la baie St. Margaret",
      heroLead:
        "Notre mission est simple : Restaurer. Éduquer. Préserver. Protéger la forêt acadienne de la baie St. Margaret grâce à l'engagement communautaire.",
      navAbout: "À propos",
      navMission: "Mission",
      navVision: "Vision",
      dyslexiaFont: "Police dyslexie",
      highContrast: "Haut contraste",
      lineSpacing: "Interligne",
      share: "Partager",
      playForestSound: "Jouer le son de la forêt",
      stopForestSound: "Arrêter le son de la forêt",
      imageAudio: "🔊 Audio de l'image",
      readAloud: "🗣️ Lire à haute voix",
      sections: [
        {
          id: "about",
          title: "À propos de nous",
          text: "Nous prenons soin des forêts entourant la baie St. Margaret. Nous travaillons avec les voisins pour protéger les arbres, l'eau propre et la faune. Nous partageons des gestes simples que chacun peut poser pour aider la nature.",
          imgSrc: "fern-leaves.jpg",
          imgAlt: "Fougères vertes dans un boisé",
          caption: "Fougères le long d'un sentier boisé ombragé",
          audioDescSrc: "/audio/about-desc.mp3",
          ttsFallback:
            "Une photo montrant des fougères vertes le long d'un sentier boisé ombragé près de la baie St. Margaret.",
        },
        {
          id: "mission",
          title: "Mission",
          text: "Notre mission est de protéger les habitats locaux et de soutenir une forêt en santé. Nous plantons des arbres, retirons les déchets et invitons les gens à participer à nos activités. Les petits gestes comptent lorsque nous travaillons ensemble.",
          imgSrc: "ferns.jpg",
          imgAlt: "Bénévoles plantant des arbres",
          caption: "Bénévoles plantant de jeunes arbres le long d'un sentier",
          audioDescSrc: "/audio/mission-desc.mp3",
          ttsFallback:
            "Une photo de bénévoles plantant de jeunes arbres le long d'un sentier forestier.",
        },
        {
          id: "vision",
          title: "Vision",
          text: "Nous envisageons un avenir où nos forêts prospèrent. Les sentiers sont sécuritaires, les ruisseaux sont propres et les animaux ont de l'espace pour vivre. Les familles peuvent apprendre et profiter de la nature pendant de nombreuses années.",
          imgSrc: "red-maple.jpg",
          imgAlt: "Feuilles d'érable rouge",
          caption: "Feuilles d'érable rouge éclairées par le soleil d'automne",
          audioDescSrc: "/audio/vision-desc.mp3",
          ttsFallback:
            "Une photo montrant des feuilles d'érable rouge éclairées par la lumière d'automne.",
        },
      ],
      impactTitle: "Statistiques d'impact",
      impactTrees: "Arbres plantés : 4 200+",
      impactHectares: "Hectares restaurés : 75+",
      impactSpecies: "Espèces suivies : 18",
      speciesTitle: "Pleins feux sur les espèces",
      species: [
        {
          name: "Érable rouge",
          type: "Arbre",
          note: "Un arbre robuste reconnu pour ses feuilles rouge vif à l'automne.",
        },
        {
          name: "Mésange à tête noire",
          type: "Oiseau",
          note: "Un petit oiseau chanteur souvent observé dans les forêts mixtes.",
        },
        {
          name: "Cerf de Virginie",
          type: "Mammifère",
          note: "Commun à l'orée des forêts où il broute les plantes.",
        },
        {
          name: "Fougère-aigle",
          type: "Plante",
          note: "Une fougère qui pousse dans les clairières ensoleillées et le long des sentiers.",
        },
      ],
      timelineTitle: "Chronologie du boisé",
      timeline: [
        {
          year: "Début des années 2000",
          text: "Les résidents locaux commencent à organiser des corvées de nettoyage et l'entretien informel des sentiers.",
        },
        {
          year: "Années 2010",
          text: "Des groupes de bénévoles officiels se forment pour soutenir l'intendance et l'éducation forestières.",
        },
        {
          year: "Aujourd'hui",
          text: "Le site est utilisé pour la marche, l'apprentissage et des projets de conservation communautaires.",
        },
      ],
      faqTitle: "Questions et réponses",
      faqs: [
        {
          question: "Comment puis-je aider à protéger les boisés ?",
          answer:
            "De petits gestes comme rester sur les sentiers balisés, rapporter ses déchets, participer aux nettoyages et planter des espèces indigènes font toute la différence.",
        },
        {
          question: "Quel est l'objectif de ce site Web ?",
          answer:
            "Le site partage des informations simples sur le boisé, met en valeur ses caractéristiques clés et présente des façons d'appuyer la conservation.",
        },
        {
          question: "Comment fonctionne la lecture à haute voix ?",
          answer:
            "Le bouton Lire à haute voix utilise le moteur de synthèse vocale du navigateur. Vous pouvez mettre en pause ou reprendre avec la barre d'espace.",
        },
        {
          question: "Puis-je utiliser ce site sur mon téléphone ?",
          answer:
            "Oui. La mise en page est adaptative, de sorte que les cartes, les boutons et le texte s'ajustent aux petits écrans.",
        },
      ],
      learnMore: "En savoir plus",
      backToTop: "↑ Haut de page",
      accessibilityStrip:
        "Accessibilité : WCAG AA • Navigation au clavier • Synthèse vocale • Zoom texte • Options dyslexie et contraste",
    },

    ecosystem: {
      badge: "BIODIVERSITÉ ET HABITATS",
      title: "Écosystème",
      intro:
        "Ce site de conservation boisé abrite un écosystème diversifié et dynamique, débordant de vie et de beauté naturelle. Nos forêts se caractérisent par une riche variété de flore et de faune, chacune jouant un rôle essentiel dans le maintien de l'équilibre écologique.",
      heronTitle: "Grand héron",
      heronText:
        "Les hérons sont des oiseaux échassiers reconnus pour leurs longues pattes et leur long cou, souvent observés près des plans d'eau.",
      deerTitle: "Cerf de Virginie",
      deerText:
        "Les cerfs sont de gracieux herbivores que l'on retrouve fréquemment dans les forêts et les prairies.",
      coyoteTitle: "Coyote de l'Est",
      coyoteText:
        "Le coyote est un prédateur opportuniste très adaptable, jouant un rôle clé dans le maintien de l'équilibre des écosystèmes locaux en régulant les populations de petits mammifères.",
      keyFeaturesHeading: "Caractéristiques clés de notre écosystème :",
      features: [
        {
          label: "Bouleaux jaunes :",
          text: "Ces arbres majestueux sont l'emblème de notre boisé, offrant habitat et nourriture à de nombreuses espèces. Leur écorce jaune distinctive et leur port gracieux en font un élément remarquable.",
        },
        {
          label: "Milieux humides :",
          text: "Nos milieux humides sont essentiels à la purification de l'eau, à la prévention des inondations et à l'hébergement d'une faune variée. Ils constituent un refuge pour les oiseaux, les amphibiens et les plantes aquatiques.",
        },
        {
          label: "Artefacts historiques :",
          text: "Dispersés à travers le boisé, des vestiges du passé témoignent de la façon dont les habitants vivaient autrefois dans cette région.",
        },
      ],
      pillars: [
        {
          id: "flora",
          title: "Flore",
          text: "Nos forêts sont ornées d'une grande variété d'espèces végétales, notamment d'imposants bouleaux jaunes, de délicates fleurs sauvages et de luxuriantes fougères.",
        },
        {
          id: "fauna",
          title: "Faune",
          text: "Parmi la faune, vous pourrez observer des cerfs gracieux, des renards joueurs et une multitude d'espèces d'oiseaux qui enrichissent cet écosystème vibrant.",
        },
        {
          id: "fungi",
          title: "Champignons",
          text: "Les champignons forestiers jouent un rôle vital dans l'écosystème en décomposant la matière organique et en formant des relations symbiotiques avec les arbres et les plantes.",
        },
      ],
    },

    gallery: {
      badge: "ARCHIVES VISUELLES",
      title: "Galerie",
      subtitle:
        "Explorez des moments capturés le long des sentiers, sous la canopée et près des eaux côtières du boisé de la baie St. Margaret.",
      captions: [
        {
          title: "Canopée ancienne",
          subtitle: "Lumière filtrant à travers les bouleaux et les épinettes côtières",
        },
        {
          title: "Ruisseaux forestiers",
          subtitle: "Habitats d'eau douce soutenant les amphibiens et les oiseaux locaux",
        },
        {
          title: "Renouveau saisonnier",
          subtitle: "Flore indigène s'épanouissant le long des sentiers protégés",
        },
        {
          title: "Intendance communautaire",
          subtitle: "Préserver le patrimoine naturel pour les générations futures",
        },
      ],
      addImageTitle: "Ajouter votre propre image",
      addImageSubtitle: "Les images téléversées sont conservées sur le serveur.",
      uploadingBtn: "Téléversement…",
      chooseImagesBtn: "Choisir des images",
      uploadedImagesTitle: "Images téléversées",
      noImagesFound: "Aucune image trouvée.",
    },

    naturalBurial: {
      badge: "MÉMOIRE DURABLE",
      pageTitle: "Inhumation naturelle",
      headerAlt:
        "Un tertre funéraire recouvert de fleurs sauvages et de mousse dans une clairière forestière",
      descriptionHeading: "Description de l'inhumation naturelle",
      descriptionBody:
        "L'inhumation naturelle est une alternative écologique aux méthodes funéraires conventionnelles qui met l'accent sur la conservation des ressources naturelles et la réduction de l'impact environnemental. Cette pratique consiste à inhumer le corps dans un cercueil biodégradable, un linceul ou directement dans la terre, sans fluides d'embaumement ni matériaux non biodégradables.",
      learnMoreBtn: "En savoir plus",
      closeBtn: "Fermer",
      footerText: "© 2025 Conservation boisée. Tous droits réservés.",
      cards: {
        types: {
          title: "Types d'inhumation",
          short: "Cercueils biodégradables, linceuls et options d'inhumation naturelle",
          tts: "Les types d'inhumation comprennent les cercueils biodégradables fabriqués à partir de matériaux naturels comme le bois ou le bambou, les linceuls en fibres naturelles et l'inhumation directe en pleine terre.",
          modalTitle: "Types d'inhumation naturelle",
          modalDescription: `L'inhumation naturelle (ou écologique) privilégie des façons durables de rendre le corps à la terre.

I. Sites d'inhumation naturelle traditionnels
1. Cimetières de conservation - Norme la plus élevée, la terre est protégée à perpétuité.
2. Cimetières naturels - Habitats boisés ou prés gérés de façon écologique.
3. Cimetières hybrides - Cimetières conventionnels comportant une section naturelle.

II. Méthodes écologiques alternatives
1. Réduction organique naturelle (compostage humain)
2. Hydrolyse alcaline (aquamation)
3. Capsules d'arbre funéraires`,
        },
        markers: {
          title: "🌿 Repères funéraires",
          short: "Repères naturels comme des arbres, des pierres ou des plantes",
          tts: "Les repères funéraires dans les inhumations naturelles utilisent des options respectueuses de l'environnement comme des arbres indigènes, des arbustes, des pierres naturelles, des poteaux de bois ou des coordonnées GPS.",
          modalTitle: "Repères funéraires",
          modalDescription:
            "Les repères physiques vont du traditionnel à l'écologique. Dans les sites d'inhumation naturelle stricts, on privilégie une pierre des champs naturelle ou un repère vivant, tel qu'un arbre ou un arbuste indigène, afin que le mémorial s'intègre harmonieusement au paysage.",
        },
        locations: {
          title: "📍 Lieux d'inhumation",
          short: "Sites d'inhumation naturelle et aires de conservation",
          tts: "Les inhumations naturelles ont lieu dans des cimetières naturels désignés, des aires de conservation, des boisés ou des prairies dédiés à la préservation des habitats.",
          modalTitle: "Lieux d'inhumation",
          modalDescription:
            "Les inhumations naturelles se déroulent dans des sites d'inhumation naturelle, des aires de conservation, des forêts, des prairies ou des cimetières écologiques.",
        },
      },
    },

    contact: {
      badge: "CONTACTEZ-NOUS",
      pageTitle: "Formulaire de contact et de demande",
      subtitle:
        "Écrivez-nous pour planifier une visite guidée du boisé, poser une question sur l'inhumation naturelle ou participer à nos journées de bénévolat.",
      successBanner: "Votre formulaire a été envoyé avec succès !",
      personalInfoHeading: "Renseignements personnels",
      fullNameLabel: "Nom complet",
      emailLabel: "Adresse courriel",
      requiredTag: "(Obligatoire)",
      optionalTag: "(Facultatif)",
      suggestionsLabel: "Suggestions :",
      sendOtpBtn: "Envoyer le code OTP",
      sendingOtpBtn: "Envoi...",
      enterOtpLabel: "Entrer le code OTP",
      verifyOtpBtn: "Vérifier le code OTP",
      verifyingOtpBtn: "Vérification...",
      otpVerifiedMsg: "✔ Courriel vérifié avec succès.",
      inquiryDetailsHeading: "Détails de la demande",
      inquiryTypeLabel: "Type de demande",
      selectOption: "Sélectionnez une option",
      optionGeneral: "📌 Demande générale",
      optionVisit: "🌲 Demande de visite du site",
      optionBurial: "⚰ Question sur le service d'inhumation",
      hintGeneral:
        "Pour les questions générales concernant le boisé ou les travaux de conservation.",
      hintVisit: "Utilisez cette option si vous souhaitez organiser une visite du site.",
      hintBurial:
        "Utilisez cette option pour toute question sur les services d'inhumation naturelle.",
      messageLabel: "Message (500 caractères maximum)",
      previewTitle: "Aperçu de votre message :",
      previewPlaceholder:
        "L'aperçu de votre message apparaîtra ici au fur et à mesure que vous écrivez.",
      submitBtn: "Envoyer la demande",
      submittingBtn: "Envoi en cours...",
      clearBtn: "Effacer le formulaire",
      errors: {
        formError:
          "Veuillez remplir correctement tous les champs obligatoires avant d'envoyer le formulaire.",
        fullNameRequired: "Le nom complet est obligatoire.",
        emailRequired: "L'adresse courriel est obligatoire.",
        emailInvalid: "Veuillez entrer une adresse courriel valide.",
        emailBeforeOtp: "Entrez un courriel valide avant d'envoyer le code OTP.",
        otpRequired: "Entrez le code OTP avant de vérifier.",
        inquiryTypeRequired: "Veuillez choisir un type de demande.",
        messageTooLong: "Le message dépasse 500 caractères.",
      },
    },

    map: {
      badge: "GUIDE INTERACTIF DES SENTIERS",
      pageTitle: "Carte interactive du site boisé",
      youAreHereBtn: "VOUS ÊTES ICI",
      returnToMapBtn: "Retour à la carte du site",
      youAreHereTooltip: "Vous êtes ici",
      northLabel: "Nord",
      defaultStatus:
        "Le GPS est utilisé uniquement pour placer un repère sur la carte ; les coordonnées ne sont jamais affichées.",
      gpsUnsupported: "Le GPS n'est pas pris en charge par ce navigateur.",
      locating: "Localisation en cours…",
      locationFound:
        "Position trouvée. Votre repère est placé sur la carte, mais les coordonnées ne sont pas affichées.",
      gpsError: "Impossible d'obtenir la position GPS. Veuillez vérifier les autorisations.",
      playAudioPrefix: "Écouter l'audio —",
      disclaimer:
        "Les limites de la carte, les sentiers et les arbres parlants sont des approximations destinées à faciliter l'orientation et l'éducation sur le site.",
      markers: {
        dock: {
          name: "Quai",
          desc: "Point d'accès au bord de l'eau le long du littoral de conservation.",
        },
        trailhead: {
          name: "Départ du sentier",
          desc: "Entrée principale des sentiers boisés.",
          tts: "Vous êtes au départ du sentier. Ce chemin mène dans le boisé de la baie St. Margaret, où les visiteurs commencent leur promenade.",
        },
        farmhouse: {
          name: "Fondation de la ferme",
          desc: "Les vestiges d'une ancienne ferme.",
          tts: "Voici la fondation de la ferme. C'est l'empreinte restante d'une ancienne propriété qui témoigne de la vie d'autrefois dans ce boisé.",
        },
        well: {
          name: "Puits",
          desc: "Cet ancien puits alimentait autrefois le secteur en eau.",
          tts: "Vous êtes près de l'ancien puits. Il fournissait autrefois de l'eau douce aux résidents et aux visiteurs.",
        },
        sittingArea: {
          name: "Aire de repos",
          desc: "Un endroit paisible pour se reposer et observer la nature.",
          tts: "Voici une aire de repos. Les visiteurs utilisent cet espace pour se reposer, écouter la forêt et observer la faune.",
        },
        yellowBirch: {
          name: "Bouleau jaune côtier",
          desc: "Une espèce d'arbre importante pour la biodiversité.",
          tts: "Vous êtes près d'un bouleau jaune côtier. Cette espèce est essentielle à la biodiversité locale.",
        },
        labyrinth: {
          name: "Entrée du labyrinthe",
          desc: "Entrée du petit labyrinthe forestier.",
        },
      },
    },
  },

  // ===========================================================================
  // MI'KMAQ (L'nui'suti — Mi'kma'ki / St. Margaret's Bay Woodland)
  // ===========================================================================
  mic: {
    verified: MIKMAQ_DIALECT_VERIFIED,
    common: {
      brandName: "Woodland",
      brandTagline: "Ktji-ksikn St. Margaret's Bay",
      nav: {
        home: "Kikjiw",
        about: "Tla'sikl",
        ecosystem: "Ntu'tijk",
        gallery: "Naptk",
        naturalBurial: "Utqutaqn",
        map: "Awti'l",
        contact: "Agnutmaqn",
        contactUsBtn: "Agnutmuinen",
      },
      theme: {
        light: "Wasetk",
        dark: "O'plk",
        toggleAria: "Ktantek wasetk aq o'plk",
      },
      tts: {
        readOutLoud: "Egina'mu",
        readAloud: "Egina'mu",
        pause: "Naqa'tu",
        close: "Kepjoqtu",
        learnMore: "Me' kekina'masultijik",
        readMore: "Me' egina'mu",
      },
      footer: {
        stayConnected: "Mawi-wla'matultinej maqmikek.",
        newsletterSub:
          "Pitu'tijk agnutmaqn ta'n tel-ankaptmk kmu'ji'jk aq mawiomi St. Margaret's Bay.",
        emailPlaceholder: "E'pitl-agnutmaqn",
        subscribe: "Igalsi",
        subscribedMsg: "Wela'lin!",
        menuTitle: "Awti'l",
        resourceTitle: "Kina'matnewey",
        otherTitle: "Tplutaqn",
        privacyPolicy: "Kelu'lk Tplutaqn",
        termsAndService: "Tel-lukwen",
        cookiesSetting: "Apoqnmasuti",
        address: "Head Of St Margarets Bay, Mi'kma'ki B3Z 2C9",
        copyright: "© 2024 SMU, CSCI 3428 Group25G • DEFCON",
      },
      accessibility: {
        settingsTitle: "Apoqnmasuti",
        textSize: "Tel-kilk wihkmaqn:",
        small: "Apje'jk",
        medium: "Tetpaqa'q",
        large: "Me'kik",
        massive: "Kji-me'kik",
        contrast: "Wasetk:",
        default: "Tetpaqa'q",
        darkMode: "O'plk",
        greyscale: "Wapek",
        inverted: "Ktantek",
        lineSpacing: "Tel-piskwa'q:",
      },
    },

    home: {
      heroBadge: "ST. MARGARET'S BAY ANKAPTMAQN",
      heroHeadline: "Ktji-ksikn maqmikek,\niknmuetu'n kiskuk aq sapo'nuk.",
      welcomePrefix: "Pjila'si wla",
      welcomeHighlight: "Kmu'ji'jk Ankaptmaqn",
      heroSubtitle:
        "Pjila'si aq ankaptmu'n kelulkt maqmikew; apoqnmuinen kelu'lk kmu'ji'jk, samqwan, aq waisisk.",
      joinCommunityBtn: "Mawiomi'k",
      seeImpactBtn: "Nemi'k Tel-lukwek",
      aboutLabel: "TLA'SIKL • TA'N TEL-LUKWEK",
      whatWeDoHeading: "Ta'n Tel-lukwek",
      missionStatement:
        "Netukulimk: Ankaptmk. Kekina'masultimk. Kelu'lk maqmikew. Wjit L'nu-kmu'ji'jk aq waisisk, msit kmu'j ta'n ankaptmek apoqnmua'tij kiskuk aq knek knijannaq.",
      missionSubtext:
        "St. Margaret's Bay Kmu'ji'jk Ankaptmaqn, tel-tlamsltiek mawi-lukuti ula tli-ksika'tu'n maqmikew. Mawiomi apoqnmua'tij wen ikana'tu'n kmu'ji'jk, samqwan, aq kekina'mua'tij mijua'ji'jk Netukulimk.",
      cards: [
        {
          id: "conservation",
          title: "Ankaptmk Kmu'ji'jk",
          subtitle: "Netukulimk",
          description:
            "Ankaptmek maqmikew aq waisisk wjit kelu'lk kmu'ji'jk sapo'nuk.",
        },
        {
          id: "sustainable",
          title: "Kelu'lk Tel-lukuti",
          subtitle: "Mawi-lukuti",
          description:
            "Kekina'masultinej ta'n tel-apoqnmu'k maqmikew aq kepmite'tmk wsitqamu.",
        },
        {
          id: "wildlife",
          title: "Ankaptmk Waisisk",
          subtitle: "Mawiomi",
          description:
            "Kepmite'lmek msit waisisk, jipjawej, aq nipuktuk ta'n wikultijik.",
        },
      ],
      quoteText:
        "“Mawi-ankaptmu'n nipuktuk aq samqwan St. Margaret's Bay wjit msit wen aq knek knijannaq — Netukulimk.”",
      quoteAuthor: "St. Margaret's Bay Kmu'ji'jk Mawiomi",
      impactLabel: "TA'N TEL-APOQNMAQ",
      impactHeading: "Kelu'lk tli-nikwek, mawi-lukuti.",
      impactSubtitle:
        "Mawiomi apoqnmua'tij nipuktuk aq maqmikew St. Margaret's Bay.",
      stats: [
        { value: "50,000+", label: "Kmu'j Ankaptmuk" },
        { value: "120+", label: "Maqmikew Ankaptmuk" },
        { value: "2,500+", label: "Mawiomi'k" },
        { value: "450+", label: "Mawi-lukuti'l" },
      ],
      articlesLabel: "MAWI-AGNUTMAQN",
      articlesHeading: "Agnutmaqn",
      articlesSubheading: "Mawi-nikwnej Woodland.",
      articlesIntro:
        "Egina'mu agnutmaqn wjit nipuktuk ankaptmaqn Mi'kma'ki.",
      exploreAllBtn: "Nemi'k Ntu'tijk",
      articles: [
        {
          id: "article-1",
          date: "August 12, 2026",
          title: "Ankaptmuk Maqmikew",
          description:
            "Kekina'masultinej ta'n wla ankaptmuk maqmikew apoqnmua'tij nipuktuk.",
          url: "https://ca.news.yahoo.com/proposed-conservation-area-bring-closer-090000532.html",
          cta: "Me' egina'mu",
        },
        {
          id: "article-2",
          date: "July 23, 2026",
          title: "Kelu'lk Pkiji-ika'taqn",
          description:
            "Egina'mu wjit ankaptmaqn aq utqutaqn nipuktuk St. Margaret's Bay.",
          url: "https://www.climatestoriesatlantic.ca/stories/a-final-footprint",
          cta: "Me' egina'mu",
        },
        {
          id: "article-3",
          date: "June 15, 2026",
          title: "St. Paul's Mi'kma'ki",
          description:
            "Agnutmaqn wjit ta'n tel-ankaptmk kmu'ji'jk St. Paul's, Mi'kma'ki.",
          url: "https://www.awakeashes.com/blog/stpaulsnovascotia",
          cta: "Me' egina'mu",
        },
      ],
      weather: {
        title: "Musi-kisk",
        defaultLabel: "Nipuktuk",
        yourLocationLabel: "Ta'n eymn",
        useMyLocation: "Nemi'k ta'n eymn",
        loading: "Ankaptmk musi-kisk…",
        unavailable: "Musi-kisk mu nemitu'kw.",
        geoUnsupported: "Geolocation mu tel-lukwek.",
        permissionDenied: "Mu iknmuetuk; nipuktuk eymk.",
        temperature: "Tel-epetk",
        wind: "Awju",
        timezone: "Ajipjunaq",
      },
      featuredSpecies: {
        sectionTitle: "Kji-kmu'j",
        name: "Nimnoqn",
        shortDesc:
          "Nimnoqn na kji-kmu'j wla nipuktuk, kelu'lk wjit waisisk aq jipjawej.",
        modalDesc:
          "Nimnoqn na kji-kmu'j St. Margaret's Bay nipuktuk. Wikanetij jipjawej aq waisisk, aq apoqnmua'tij maqmikew.",
        learnMore: "Me' kekina'masultijik",
        close: "Kepjoqtu",
      },
      ctaSection: {
        badge: "MAWI-LUKWENEJ",
        heading:
          "Apoqnmuinen ankaptmu'n maqmikew aq nipuktuk wjit sapo'nuk.",
        subtitle:
          "Msit wen ta'n pitu'tijk apoqnmua'tij St. Margaret's Bay kmu'ji'jk.",
      },
      digitalTwin: {
        badge: "NETUKULIMK DIGITAL TWIN",
        heading: "Ankaptmu'n St. Margaret's Bay Kmu'ji'jk.",
        subtitle:
          "Nemi'k ta'n tel-nikwek nipuktuk (1995–2075) aq nuta'q awju aq jipjawej.",
        yearLabel: "TE'SIPUNQEK",
        soundOff: "🔊 Nuta'q Nipuktuk Awju",
        soundOn: "⏸ Naqa'tu Nuta'q",
        windLabel: "Awju",
        eras: {
          past: "1995 • Maqmikew Apji-nikwek",
          early: "2010 • Mawiomi Awti Ankaptmaqn",
          stewardship: "2015 • Mawiomi aq Nimnoqn Nikwek",
          today: "2026 • Kiskuk Netukulimk",
          livingWoodland: "Nipuktuk Netukulimk",
          future: "2050 • Me'kik Kmu'ji'jk",
          climax: "2075 • Kji-ni'kmaq Nipuktuk",
        },
        metrics: {
          co2Label: "Carbon Ankaptmuk",
          canopyLabel: "Kmu'ji'jk Khakon",
          waterLabel: "Samqwan Pekisit / Yr",
          speciesLabel: "Waisisk aq Kmu'jk",
        },
        speciesList: [
          { year: 1995, name: "Msiku" },
          { year: 2005, name: "Snawey" },
          { year: 2015, name: "Nimnoqn" },
          { year: 2022, name: "Kji-kikjip" },
          { year: 2035, name: "Lentukk" },
          { year: 2055, name: "Tmkwaliknej" },
        ],
        autoPlayStart: "▶ Nemi'k 80-Te'sipunqek Agnutaqn",
        autoPlayStop: "⏸ Naqa'tu",
        chronicleBadge: "NIPUKTUK AGNUTAQN",
        chronicleSectionTitle: "80 te'sipunqek, asukom agnutaqn.",
        chronicleSectionSubtitle:
          "Mknu agnutaqn tet kisna slider-iktuk wjit kekina'masultimk ta'n maqmikew, nipi'l, waisisk, aq mawiomi apoqnmua'tij nipuktuk (1995–2075).",
        overviewLabel: "Wejkwapniaq",
        whatHappeningLabel: "Maqmikek",
        humanConnectionLabel: "Mawiomi",
        keySpeciesLabel: "Kji-kmu'j",
        chapterProgress: "Te'sipunqek {n} / {total}",
        prevChapter: "Sa'qewey agnutaqn",
        nextChapter: "Apje'jk agnutaqn",
        chapters: [
          {
            startYear: 1995,
            endYear: 2004,
            tag: "AGNUTAQN 1 • POQJI-NIKWEK (1995–2004)",
            title: "Maqmikew Apji-nikwek aq Msiku",
            keySpecies: "Msiku (Pteridium aquilinum)",
            summary:
              "1995-iktuk, maqmikew poqji-nikwek. 18% kmu'ji'jk khakon eymk, aq nakuset wasetk epetk maqmikek.",
            ecologicalProcess:
              "Msiku na tmepk nikwek. Ktji-ksikn ankaptmu'n maqmikew aq samqwan wjit apje'jk kmu'jk kisi-nikwekl.",
            humanConnection:
              "Mawiomi St. Margaret's Bay pemi-ankaptmi'tij awti'l aq tel-tlamsltijik nipuktuk kisi-nikwek.",
          },
          {
            startYear: 2005,
            endYear: 2014,
            tag: "AGNUTAQN 2 • SNAWEY NIKWEK (2005–2014)",
            title: "Snawey aq Awti Pekisitu'tij",
            keySpecies: "Snawey (Acer rubrum)",
            summary:
              "Newtiska'q te'sipunqek, Snawey kmu'jk nikwekl. 35% khakon iknmuetu'n kmu'ji'jk.",
            ecologicalProcess:
              "Snawey iknmuetu'n kelulkt maqmikew. Toqwa'q me'kwe'k nipi'l apoqnmua'tij maqmikew.",
            humanConnection:
              "2000s-iktuk: witapik pekisitu'tij awti'l, samqwan, aq sa'qewe'k wenji'kuom kundew.",
          },
          {
            startYear: 2015,
            endYear: 2021,
            tag: "AGNUTAQN 3 • MAWIOMI (2015–2021)",
            title: "Nimnoqn aq Mti'skw Ktji-ksikn",
            keySpecies: "Nimnoqn (Betula alleghaniensis)",
            summary:
              "Kelu'lk maqmikek, Nimnoqn — kji-kmu'j St. Margaret's Bay — ktji-ksikn ika'tu'n.",
            ecologicalProcess:
              "Nimnoqn nikwek nipuktuk. Maqmikek mti'skw mawi-ankaptmu'n kmu'jk ktji-ksikn aq samqwan.",
            humanConnection:
              "2010s-iktuk: mawiomi ika'taq L'nu-kmu'jk, ankaptmi'tij banqwek, aq kekina'mua'tij mijua'ji'jk.",
          },
          {
            startYear: 2022,
            endYear: 2034,
            tag: "AGNUTAQN 4 • KISKUK NIPUKTUK (2022–2034)",
            title: "4,200+ Kmu'jk aq Kji-kikjip",
            keySpecies: "Kji-kikjip (Poecile atricapillus)",
            summary:
              "Kiskuk (2026), nipuktuk eymk 64% khakon, 4,200+ kmu'jk ika'taq aq 75+ maqmikew ankaptmuk.",
            ecologicalProcess:
              "Kji-kikjip aq jipjawej wikultijik Nimnoqn kmu'jiktuk aq apoqnmua'tij nipuktuk.",
            humanConnection:
              "Mawiomi pemi-ika'tij Labyrinth awtik, nuta'tij kmu'jk awti'l-iktuk, aq kepmite'tmi'tij utqutaqn maqmikek.",
          },
          {
            startYear: 2035,
            endYear: 2054,
            tag: "AGNUTAQN 5 • WAISISK AWTI (2035–2054)",
            title: "Me'kik Kmu'ji'jk aq Lentukk",
            keySpecies: "Lentukk (Odocoileus virginianus)",
            summary:
              "2035–2054-iktuk, kmu'jk me'kikl. Nipuktuk mawi-piskwa'q St. Margaret's Bay maqmikek.",
            ecologicalProcess:
              "Stoqn aq Nimnoqn iknmua'tij Lentukk, Wowkwis, aq Paqtism ta'n wikultijik kesik, aq pekisitu'n 50M+ litres samqwan.",
            humanConnection:
              "Kmu'jk ta'n kiskuk ika'tmk me'kikl wjit knek knijannaq.",
          },
          {
            startYear: 2055,
            endYear: 2075,
            tag: "AGNUTAQN 6 • KJI-NI'KMAQ NIPUKTUK (2055–2075)",
            title: "Kji-ni'kmaq Mi'kma'ki Nipuktuk aq Tmkwaliknej",
            keySpecies: "Tmkwaliknej (Ardea herodias)",
            summary:
              "80 te'sipunqek, nipuktuk eymk 96% khakon, ankaptmu'n 9,400 tonnes CO₂ aq 84M litres pekisit samqwan.",
            ecologicalProcess:
              "Kji-Nimnoqn aq Snawey kmu'jk me'kikl. Tmkwaliknej wikanetij kmu'jiktuk qospemk.",
            humanConnection:
              "Netukulimk — mawi-lukuti ankaptmu'n maqmikew St. Margaret's Bay apjiw.",
          },
        ],
      },
    },

    about: {
      pageTitle: "Tla'sikl St. Margaret’s Bay Kmu'ji'jk Ankaptmaqn",
      heroLead:
        "Netukulimk: Ankaptmk. Kekina'masultimk. Kelu'lk maqmikew. Mawi-ankaptmu'n St. Margaret's Bay nipuktuk.",
      navAbout: "Tla'sikl",
      navMission: "Tel-lukwek",
      navVision: "Sapo'nuk",
      dyslexiaFont: "Dyslexia Wihkmaqn",
      highContrast: "Wasetk",
      lineSpacing: "Tel-piskwa'q",
      share: "Iknmuetu",
      playForestSound: "Nuta'q Nipuktuk",
      stopForestSound: "Naqa'tu Nipuktuk",
      imageAudio: "🔊 Naptk Nuta'q",
      readAloud: "🗣️ Egina'mu",
      sections: [
        {
          id: "about",
          title: "Wjit Ninen",
          text: "Ankaptmek kmu'ji'jk St. Margaret’s Bay. Mawi-lukwek witapik wjit ankaptmu'n kmu'jk, pekisit samqwan, aq waisisk. Iknmuetuek kekina'matnewey wjit apoqnmu'n maqmikew.",
          imgSrc: "fern-leaves.jpg",
          imgAlt: "Msiku nipuktuk",
          caption: "Msiku awtik nipuktuk",
          audioDescSrc: "/audio/about-desc.mp3",
          ttsFallback:
            "Naptk msiku awtik nipuktuk St. Margaret’s Bay.",
        },
        {
          id: "mission",
          title: "Tel-lukwek",
          text: "Tel-lukwek na ankaptmu'n nipuktuk aq waisisk. Ika'tuek kmu'ji'jk, pekisituek awti'l, aq mawiomi'k. Mawi-lukuti kisitu'n kelu'lk maqmikew.",
          imgSrc: "ferns.jpg",
          imgAlt: "Mawiomi ika'taq kmu'jk",
          caption: "Mawiomi ika'taq apje'jk kmu'jk awtik",
          audioDescSrc: "/audio/mission-desc.mp3",
          ttsFallback:
            "Mawiomi ika'taq apje'jk kmu'jk nipuktuk awtik.",
        },
        {
          id: "vision",
          title: "Sapo'nuk",
          text: "Nemi'k sapo'nuk ta'n kmu'ji'jk kelu'lk nikwek. Awti'l kelu'lkl, samqwan pekisit, aq waisisk sankewi-wikultijik. Knijannaq kekina'masultital.",
          imgSrc: "red-maple.jpg",
          imgAlt: "Snawey nipi'l",
          caption: "Snawey nipi'l toqwa'q",
          audioDescSrc: "/audio/vision-desc.mp3",
          ttsFallback:
            "Naptk snawey nipi'l toqwa'q.",
        },
      ],
      impactTitle: "Ta'n Tel-lukwek",
      impactTrees: "Kmu'jk Ika'taq: 4,200+",
      impactHectares: "Maqmikew Ankaptmuk: 75+",
      impactSpecies: "Waisisk aq Kmu'jk: 18",
      speciesTitle: "Waisisk aq Kmu'jk",
      species: [
        {
          name: "Snawey",
          type: "Kmu'j",
          note: "Melkiknewaj kmu'j me'kwe'k nipi'l toqwa'q.",
        },
        {
          name: "Kji-kikjip",
          type: "Jipjawej",
          note: "Apje'jk jipjawej etli-kto'q nipuktuk.",
        },
        {
          name: "Lentukk",
          type: "Waisis",
          note: "Nemi'k nipuktuk ta'n mitijik nipi'l.",
        },
        {
          name: "Msiku",
          type: "Nipi",
          note: "Nikwek awtik aq ta'n nakuset wasetk.",
        },
      ],
      timelineTitle: "Nipuktuk Agnutaqn",
      timeline: [
        {
          year: "2000s",
          text: "Mawiomi St. Margaret's Bay poqji-pekisitu'tij awti'l.",
        },
        {
          year: "2010s",
          text: "Ksikn-mawiomi kisitu'tij kekina'matnewey aq nipuktuk ankaptmaqn.",
        },
        {
          year: "Kiskuk",
          text: "Maqmikew eymu'tij wjit pemie'k, kekina'masultimk, aq Netukulimk.",
        },
      ],
      faqTitle: "Pipanimaqn aq Asitemaqn",
      faqs: [
        {
          question: "Tla'ku apoqnmu'n ankaptmu'n kmu'ji'jk?",
          answer:
            "Pemi-ika'si awtik, jukwa'tu bapkl, mawi-lukwen, aq ika'tu L'nu-kmu'jk.",
        },
        {
          question: "Koqowey wjit wla kina'matnewey?",
          answer:
            "Iknmuetu'n agnutmaqn wjit nipuktuk, kmu'jk, aq ta'n tel-apoqnmu'k maqmikew.",
        },
        {
          question: "Tla'tekek Egina'mu?",
          answer:
            "Egina'mu eymu'tij browser Text-to-Speech. Spacebar naqa'tu'n.",
        },
        {
          question: "Kisi-eymu'k wla phone-iktuk?",
          answer:
            "E'e. Msit wihkmaqn aq naptk tetpaqa'q apje'jk screen-iktuk.",
        },
      ],
      learnMore: "Me' kekina'masultijik",
      backToTop: "↑ Kikjiw",
      accessibilityStrip:
        "Apoqnmasuti: WCAG AA • Keyboard • Egina'mu • Wihkmaqn • Wasetk",
    },

    ecosystem: {
      badge: "NETUKULIMK AQ WAISISK",
      title: "Ntu'tijk",
      intro:
        "Wla kmu'ji'jk ankaptmaqn wikanetij msit waisisk, jipjawej, aq kmu'jk. Msit koqowey nipuktuk mawi-apoqnmua'tij wjit kelu'lk maqmikew aq samqwan.",
      heronTitle: "Tmkwaliknej",
      heronText:
        "Tmkwaliknej na kji-jipjawej pitu'lkajik, nemi'k samqwaniktuk aq qospemk.",
      deerTitle: "Lentukk",
      deerText:
        "Lentukk na kelu'lk waisis wikultijik kmu'ji'jk aq msiku'k.",
      coyoteTitle: "Paqtism",
      coyoteText:
        "Paqtism apoqnmua'tij nipuktuk wjit tetpaqa'q te'sijik apje'jk waisisk.",
      keyFeaturesHeading: "Kji-koqoweyl nipuktuk:",
      features: [
        {
          label: "Nimnoqn:",
          text: "Nimnoqn na kji-kmu'j wla nipuktuk, iknmua'tij waisisk aq jipjawej ta'n wikultijik.",
        },
        {
          label: "Samqwan aq Banqwek:",
          text: "Samqwaniktuk pekisitu'n samqwan aq iknmua'tij jipjawej, sqolj, aq nipi'l ta'n wikultijik.",
        },
        {
          label: "Sa'qewe'k:",
          text: "Nipuktuk eymu'k sa'qewe'k koqoweyl kekina'muetul ta'n tel-mimajultipnik sa'q.",
        },
      ],
      pillars: [
        {
          id: "flora",
          title: "Nipi'l aq Kmu'jk",
          text: "Nipuktuk nikwek Nimnoqn, Snawey, wasuekl, aq msiku.",
        },
        {
          id: "fauna",
          title: "Waisisk",
          text: "Nemi'k Lentukk, Wowkwis, aq me'kijik jipjawej nipuktuk.",
        },
        {
          id: "fungi",
          title: "Mti'skw",
          text: "Mti'skw apoqnmua'tij maqmikew aq kmu'jk ktji-ksikn.",
        },
      ],
    },

    gallery: {
      badge: "NAPTK MAWIOMI",
      title: "Naptk",
      subtitle:
        "Ankaptmu naptk wjit awti'l, kmu'ji'jk, aq samqwan St. Margaret's Bay, Mi'kma'ki.",
      captions: [
        {
          title: "Kji-kmu'ji'jk",
          subtitle: "Naku'set wasetk Nimnoqn aq Kawatkw",
        },
        {
          title: "Nipuktuk Samqwan",
          subtitle: "Pekisit samqwan wjit jipjawej aq waisisk",
        },
        {
          title: "Nipk aq Toqwa'q",
          subtitle: "L'nu-nipi'l nikwekl awtik",
        },
        {
          title: "Mawiomi Netukulimk",
          subtitle: "Ankaptmu'n maqmikew wjit knek knijannaq",
        },
      ],
      addImageTitle: "Ika'tu Ktl-naptk",
      addImageSubtitle: "Naptk ika'tasik server-iktuk.",
      uploadingBtn: "Ika'tasik…",
      chooseImagesBtn: "Mknu Naptk",
      uploadedImagesTitle: "Mawi-naptk",
      noImagesFound: "Mu naptk eymuk.",
    },

    naturalBurial: {
      badge: "KEPMITE'TMK MAQMIKEW",
      pageTitle: "Utqutaqn",
      headerAlt:
        "Utqutaqn maqmikek wasuekl aq msiku nipuktuk",
      descriptionHeading: "Tla'sik Utqutaqn Maqmikek",
      descriptionBody:
        "Utqutaqn maqmikek na kepmite'tmk wsitqamu ta'n mimaju'nu apji-ika'tij maqmikek sankewi. Mu eymuk mtasoqon; eymu'k kmu'j-lasqo'pl kisna piskwanoqn wjit apoqnmu'n nipuktuk nikwek.",
      learnMoreBtn: "Me' kekina'masultijik",
      closeBtn: "Kepjoqtu",
      footerText: "© 2025 Kmu'ji'jk Ankaptmaqn. Wela'lioq.",
      cards: {
        types: {
          title: "Tel-utqutmk",
          short: "Kmu'j-lasqo'pl, piskwanoqn, aq maqmikew utqutaqn",
          tts: "Utqutaqn maqmikek eymu'tij kmu'j-lasqo'pl, piskwanoqn, aq sankewi ika'tmk maqmikek.",
          modalTitle: "Tel-utqutmk Maqmikek",
          modalDescription: `Utqutaqn maqmikek kepmite'tmk maqmikew:

I. Utqutaqn Maqmikew
1. Nipuktuk Utqutaqn - Maqmikew ankaptmuk apjiw.
2. Kmu'ji'jk Utqutaqn - Kmu'ji'jk aq msiku ankaptmuk.
3. Mawi-utqutaqn - Utqutaqn maqmikew.

II. Kelu'lk Tel-lukuti
1. Maqmikew Apji-nikwek
2. Samqwan Utqutaqn
3. Kmu'j Utqutaqn`,
        },
        markers: {
          title: "🌿 Kmu'j aq Kundew",
          short: "L'nu-kmu'jk, kundew, kisna nipi'l",
          tts: "Utqutaqn nipuktuk eymu'tij L'nu-kmu'jk, kundew, kisna GPS.",
          modalTitle: "Kmu'j aq Kundew",
          modalDescription:
            "Nipuktuk utqutaqn eymu'tij kundew kisna L'nu-kmu'j aq nipi'l wjit kepmite'tmk maqmikew.",
        },
        locations: {
          title: "📍 Ta'n Eymk",
          short: "Nipuktuk ankaptmuk aq maqmikew",
          tts: "Utqutaqn eymk nipuktuk ankaptmuk St. Margaret's Bay.",
          modalTitle: "Ta'n Eymk Utqutaqn",
          modalDescription:
            "Utqutaqn maqmikek eymk nipuktuk ankaptmuk aq msiku'k St. Margaret's Bay.",
        },
      },
    },

    contact: {
      badge: "AGNUTMUINEN",
      pageTitle: "Agnutmaqn aq Pipanimaqn",
      subtitle:
        "Ewi'kmuinen wjit pitu'n nipuktuk awtik, pipanimaqn wjit utqutaqn, kisna mawi-lukuti.",
      successBanner: "Wela'lin! Ktl-agnutmaqn ika'tasik!",
      personalInfoHeading: "Wjit Ki'l",
      fullNameLabel: "Ktlno'wen",
      emailLabel: "E'pitl-agnutmaqn",
      requiredTag: "(Miamuj)",
      optionalTag: "(Choq)",
      suggestionsLabel: "Kisi-mknmn:",
      sendOtpBtn: "Iknmuetu OTP",
      sendingOtpBtn: "Iknmuetasik...",
      enterOtpLabel: "Ika'tu OTP",
      verifyOtpBtn: "Ankaptmu OTP",
      verifyingOtpBtn: "Ankaptetasik...",
      otpVerifiedMsg: "✔ E'pitl-agnutmaqn ankaptmuk.",
      inquiryDetailsHeading: "Ktl-pipanimaqn",
      inquiryTypeLabel: "Koqowey Pipanimk",
      selectOption: "Mknu",
      optionGeneral: "📌 Mawi-pipanimaqn",
      optionVisit: "🌲 Pitu'n Nipuktuk",
      optionBurial: "⚰ Utqutaqn Pipanimaqn",
      hintGeneral: "Wjit pipanimaqn St. Margaret's Bay nipuktuk.",
      hintVisit: "Mknu wla ta'n tli-pitu'n nipuktuk awtik.",
      hintBurial: "Mknu wla wjit pipanimaqn utqutaqn maqmikek.",
      messageLabel: "Agnutmaqn (500 max)",
      previewTitle: "Ktl-agnutmaqn:",
      previewPlaceholder: "Ktl-agnutmaqn nemi'toqsip tet.",
      submitBtn: "Iknmuetu",
      submittingBtn: "Iknmuetasik...",
      clearBtn: "Pekisitu",
      errors: {
        formError: "Miamuj ika'tu msit koqowey.",
        fullNameRequired: "Miamuj ika'tu ktlno'wen.",
        emailRequired: "Miamuj ika'tu e'pitl-agnutmaqn.",
        emailInvalid: "Ika'tu kelu'lk e'pitl-agnutmaqn.",
        emailBeforeOtp: "Ika'tu kelu'lk e'pitl-agnutmaqn tmepk OTP.",
        otpRequired: "Ika'tu OTP.",
        inquiryTypeRequired: "Mknu koqowey pipanimk.",
        messageTooLong: "Agnutmaqn me'kik (500 max).",
      },
    },

    map: {
      badge: "AWTI'L AQ KMU'JK",
      pageTitle: "St. Margaret's Bay Nipuktuk Awti'l",
      youAreHereBtn: "TET EYMN",
      returnToMapBtn: "Apji-nemi'k Awti'l",
      youAreHereTooltip: "Tet eymn",
      northLabel: "Oqo'nuk",
      defaultStatus:
        "GPS ika'tu'n marker map-iktuk; coordinates mu nemitu'kw.",
      gpsUnsupported: "GPS mu tel-lukwek.",
      locating: "Kwila'sik…",
      locationFound: "Tet eymn nemi'k map-iktuk.",
      gpsError: "GPS mu nemitu'kw.",
      playAudioPrefix: "Nuta'q —",
      disclaimer:
        "Awti'l aq kmu'jk map-iktuk apoqnmua'tij kekina'masultimk nipuktuk.",
      markers: {
        dock: {
          name: "Asukomk",
          desc: "Samqwaniktuk awti St. Margaret's Bay.",
        },
        trailhead: {
          name: "Poqji-awti",
          desc: "Poqji-piskwa'mk nipuktuk awti.",
          tts: "Pjila'si Poqji-awtik. Wla awti pemiaq St. Margaret’s Bay kmu'ji'jk.",
        },
        farmhouse: {
          name: "Sa'qewe'k Wenji'kuom",
          desc: "Sa'qewe'k kundew wenji'kuom nipuktuk.",
          tts: "Wla sa'qewe'k wenji'kuom kundew kekina'muetul ta'n tel-mimajultipnik sa'q.",
        },
        well: {
          name: "Samqwan-qospem",
          desc: "Sa'qewe'k pekisit samqwan.",
          tts: "Eymn sa'qewe'k samqwan-qospemk.",
        },
        sittingArea: {
          name: "Atlasmuti",
          desc: "Sankewi-apitaqn wjit nuta'q nipuktuk.",
          tts: "Wla atlasmuti. Apitasi, nuta'q kmu'ji'jk aq jipjawej.",
        },
        yellowBirch: {
          name: "Nimnoqn",
          desc: "Kji-kmu'j wjit nipuktuk aq waisisk.",
          tts: "Eymn Nimnoqn kmu'jiktuk. Kji-kmu'j wla Mi'kma'ki nipuktuk.",
        },
        labyrinth: {
          name: "Labyrinth Poqji-awti",
          desc: "Poqji-piskwa'mk nipuktuk labyrinth.",
        },
      },
    },
  },
};

/**
 * Purpose: Recursively replace unverified string values with the unavailable
 * placeholder while preserving keys, arrays, images, URLs, and IDs when
 * MIKMAQ_DIALECT_VERIFIED is false ([ID 410]).
 */
const PRESERVED_KEYS = new Set([
  "id",
  "imgSrc",
  "audioDescSrc",
  "url",
  "value",
]);

function maskUnverifiedTree(node, keyName = "") {
  if (node === null || node === undefined) return node;
  if (typeof node === "string") {
    if (PRESERVED_KEYS.has(keyName)) return node;
    return node.length <= 28
      ? MIKMAQ_UNVERIFIED_NOTICE.unavailableShort
      : MIKMAQ_UNVERIFIED_NOTICE.unavailableText;
  }
  if (Array.isArray(node)) {
    return node.map((item) => maskUnverifiedTree(item, keyName));
  }
  if (typeof node === "object") {
    const masked = {};
    for (const [k, v] of Object.entries(node)) {
      masked[k] = maskUnverifiedTree(v, k);
    }
    return masked;
  }
  return node;
}

const UNVERIFIED_MIKMAQ_CACHE = maskUnverifiedTree(MULTILINGUAL_CONTENT_STORE.en);

/**
 * Purpose: Check whether a language's content is verified for deployment.
 */
export function isLanguageVerified(language) {
  if (language === "mic") {
    return Boolean(MULTILINGUAL_CONTENT_STORE.mic?.verified);
  }
  return Boolean(MULTILINGUAL_CONTENT_STORE[language]?.verified);
}

/**
 * Purpose: Localized Page Text Lookup — returns the localized content slice
 * for a given page key ("common", "home", "about", "ecosystem", "gallery",
 * "naturalBurial", "contact", "map") in the Selected Language.
 *
 * [ID 101]: Displays in Selected Language (en, fr, mic)
 * [ID 201]: Synchronous in-memory lookup (< 1 ms, well under 200 ms)
 * [ID 410]: Supports both verified Mi'kmaq L'nui'suti text and unverified gate mode
 */
export function getLocalizedPageText(pageKey, language = "en") {
  if (language === "mic" && !isLanguageVerified("mic")) {
    return UNVERIFIED_MIKMAQ_CACHE[pageKey] || {};
  }
  const langStore =
    MULTILINGUAL_CONTENT_STORE[language] || MULTILINGUAL_CONTENT_STORE.en;
  return langStore[pageKey] || MULTILINGUAL_CONTENT_STORE.en[pageKey] || {};
}

/**
 * Purpose: Localized Tree / POI Text Lookup — returns the localized name,
 * description, and TTS script for a Talking Tree or map marker.
 */
export function getLocalizedTreeText(treeId, language = "en") {
  const mapContent = getLocalizedPageText("map", language);
  return (
    mapContent?.markers?.[treeId] ||
    MULTILINGUAL_CONTENT_STORE.en.map.markers[treeId] ||
    null
  );
}

/**
 * Purpose: Dot-path lookup into the Multilingual Content Store
 * (e.g. lookupLocalizedText("home.heroHeadline", language)).
 */
export function lookupLocalizedText(path, language = "en") {
  const parts = String(path).split(".");
  if (!parts.length) return "";
  const [pageKey, ...rest] = parts;
  let current = getLocalizedPageText(pageKey, language);
  for (const key of rest) {
    if (current == null) return "";
    current = current[key];
  }
  return current ?? "";
}
