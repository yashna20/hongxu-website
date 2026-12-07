/* =========================================================
   SITE CONTENT — edit this file to update the website.
   Every page reads from here, so a paper added once shows up
   on its scale page AND on the Publications page.
   ========================================================= */

   const PROFILE = {
    name: "Hongxu Zhou",
    title: "Postdoctoral Research Associate",
    org: "Illinois Sustainable Technology Center (ISTC), Prairie Research Institute",
    university: "University of Illinois Urbana-Champaign",
    email: "hongxu@illinois.edu",            // TODO: confirm with Dr. Zhou
    location: "Champaign, Illinois",
    address: "One Hazelwood Drive, MC-676, Champaign, IL 61820",
    photo: "assets/images/headshot.jpg",
    links: {
      scholar: "https://scholar.google.com/citations?user=zJ4fSfsAAAAJ&hl=zh-CN",
      linkedin: "https://www.linkedin.com/in/hongxu-zhou-baa895257",
      orcid: "",                              // TODO: ORCID URL (leave "" to hide)
      directory: "https://directory.illinois.edu/detail?userId=hongxu@illinois.edu&widgetId=32"
    },
    cv: "assets/cv.pdf"                       // TODO: drop his CV PDF here
  };
  
  /* The three research scales (wording from his Research Vision doc) */
  const SCALES = [
    {
      id: "lab",
      name: "Laboratory scale",
      short: "Laboratory",
      page: "laboratory.html",
      focus: "Material and technology innovation",
      image: "assets/images/scale-lab.jpg",
      cardTitle: "Experimental investigations",
      cardText: "Material innovation, fundamental mechanisms, and technology development",
      summary: "Develop functional materials and treatment technologies, investigate pollutant removal and transformation mechanisms, and optimize material properties and operating conditions.",
      examples: ["Designer biochar", "Nutrient sorption", "PFAS capture and destruction"],
      examplesText: "designer biochar, nutrient sorption, and PFAS capture and destruction"
    },
    {
      id: "field",
      name: "Field scale",
      short: "Field",
      page: "field.html",
      focus: "Engineering validation and optimization",
      image: "assets/images/scale-field.jpg",
      cardTitle: "Field experiments and observations",
      cardText: "Technology validation, performance evaluation, and system optimization",
      summary: "Evaluate treatment performance under real-world environmental and hydraulic conditions through field experiments and monitoring.",
      examples: ["Agricultural drainage treatment", "Woodchip bioreactors", "Biochar-based systems", "Nature-based solutions"],
      examplesText: "agricultural drainage treatment, woodchip bioreactors, biochar-based systems, and nature-based solutions"
    },
    {
      id: "landscape",
      name: "Landscape scale",
      short: "Landscape",
      page: "landscape.html",
      focus: "Data-driven environmental management",
      image: "assets/images/scale-landscape.jpg",
      cardTitle: "Data-driven environmental management",
      cardText: "Spatial prioritization, predictive modeling, and precision decision-making",
      summary: "Integrate monitoring, spatial analysis, statistical synthesis, and machine learning to characterize pollution patterns and support targeted interventions.",
      examples: ["PFAS monitoring and mapping", "Meta-analysis of biochar-amended nature-based systems", "Watershed-scale treatment prioritization"],
      examplesText: "PFAS monitoring and mapping, meta-analysis of biochar-amended nature-based systems, and future watershed-scale treatment prioritization"
    }
  ];
  
  /* Five fundamental research questions (from Dr. Zhou's slides) */
  const QUESTIONS = [
    { q: "What", label: "Technology selection", image: "assets/images/q-what.jpg",
      text: "What materials or treatment technologies are best suited for specific pollutants and environmental conditions?",
      keys: ["Material selection", "Pollutant characteristics", "Technology screening", "Treatment suitability"] },
    { q: "How", label: "Technology innovation", image: "assets/images/q-how.jpg",
      text: "How can we design and optimize effective and sustainable treatment technologies?",
      keys: ["Material design", "Pollutant removal mechanisms", "Process optimization", "Engineering design"] },
    { q: "Where", label: "Precision implementation", image: "assets/images/q-where.jpg",
      text: "Where should treatment technologies be implemented to maximize environmental benefits?",
      keys: ["Spatial analysis", "Pollution hotspots", "Site prioritization", "Technology–site matching"] },
    { q: "When", label: "Adaptive management", image: "assets/images/q-when.jpg",
      text: "When should technologies be deployed, operated, maintained, or regenerated under changing environmental conditions?",
      keys: ["Temporal variability", "Dynamic monitoring", "Performance prediction", "Adaptive operation"] },
    { q: "At what cost", label: "System sustainability", image: "assets/images/q-cost.jpg",
      text: "How can we balance treatment effectiveness, economic feasibility, and environmental impacts?",
      keys: ["Techno-economic analysis (TEA)", "Life cycle assessment (LCA)", "Cost-effectiveness", "Environmental trade-offs"] }
  ];
  
  /* Projects. status: "completed" | "ongoing" | "future"
     Source: Dr. Zhou's University of Illinois directory profile */
  const PROJECTS = [
    { title: "From Tap to Tributary: mapping and evaluating PFAS concentrations across campus and the Champaign–Urbana water systems", scale: "landscape", status: "ongoing", years: "2025–2027", role: "PI", funder: "UIUC Student Sustainability Committee" },
    { title: "Develop a “magic” magnetic biochar to mitigate PFAS from biosolids", scale: "lab", status: "ongoing", years: "2025–2026", role: "Co-PI", funder: "USGS Illinois Water Resources Research 104B" },
    { title: "Recovering the lost nutrients from subsurface drainage systems towards agricultural sustainability", scale: "field", status: "completed", years: "2022–2024", role: "PI", funder: "North Central Region SARE" },
    { title: "Sustainable biochar for phosphorus removal and recovery (R2)", scale: "lab", status: "completed", years: "2022–2024", role: "PI", funder: "UIUC Student Sustainability Committee" },
    { title: "Meta-analysis of biochar-amended nature-based systems", scale: "landscape", status: "ongoing", years: "", role: "", funder: "" }
  ];
  
  /* Publications. Source: Dr. Zhou's University of Illinois directory profile,
     titles and authors checked against each paper's DOI record.
     "scales" = which research scale the paper belongs to. CONFIRM WITH DR. ZHOU.
     A paper can belong to more than one scale: scales: ["lab", "field"] */
  const PUBLICATIONS = [
    { year: 2026, authors: "Zhou, H., et al.",
      title: "Treatment trains vs. single-stage biochar-enhanced woodchip bioreactors",   // TODO: replace with exact title from Google Scholar
      journal: "Journal of Cleaner Production", details: "571, 148857",
      link: "https://doi.org/10.1016/j.jclepro.2026.148857", scales: ["field"] },
    { year: 2026, authors: "Zhou, H., Timalsina, H., et al.",
      title: "Performance, stability, and cost-effectiveness of a bioreactor-biochar (B2) system for nutrient removal from agricultural drainage",
      journal: "Journal of Water Process Engineering", details: "81, 109258",
      link: "https://doi.org/10.1016/j.jwpe.2025.109258", scales: ["field"] },
    { year: 2024, authors: "Zhou, H., Timalsina, H., Chen, P., Circenis, S., Cooke, R., Oladeji, O., Tian, G., Lollato, R. P., Bhattarai, R., Zheng, W.",
      title: "Exploring the engineering-scale potential of designer biochar pellets for phosphorus loss reduction from tile-drained agroecosystems",
      journal: "Water Research", details: "267, 122500",
      link: "https://doi.org/10.1016/j.watres.2024.122500", scales: ["field"] },
    { year: 2024, authors: "Zhou, H., et al.",
      title: "Simultaneous removal of nutrients and pharmaceuticals and personal care products using two-stage woodchip bioreactor-biochar treatment systems",
      journal: "Journal of Hazardous Materials", details: "480, 135882",
      link: "https://doi.org/10.1016/j.jhazmat.2024.135882", scales: ["lab"] },
    { year: 2024, authors: "Zhou, H., Zheng, W., Cooke, R., Oladeji, O., et al.",
      title: "Sorption materials for phosphorus reduction in drained agricultural fields: Gaps between the results from laboratory evaluation and field application",
      journal: "Ecological Engineering", details: "207, 107351",
      link: "https://doi.org/10.1016/j.ecoleng.2024.107351", scales: ["lab", "field"] },
    { year: 2023, authors: "Zhou, H., Margenot, A. J., Zheng, W., Wardropper, C. B., Cusick, R. D., Bhattarai, R.",
      title: "Advancing circular nutrient economy to achieve benefits beyond nutrient loss reduction in the Mississippi/Atchafalaya River basin",
      journal: "Journal of Soil and Water Conservation", details: "78(4), 82A–84A",
      link: "https://doi.org/10.2489/jswc.2023.0323A", scales: ["landscape"] },
    { year: 2022, authors: "Zhou, H., Margenot, A. J., Li, Y., Si, B., Wang, T., Zhang, Y., Li, S., Bhattarai, R.",
      title: "Phosphorus pollution control using waste-based adsorbents: Material synthesis, modification, and sustainability",
      journal: "Critical Reviews in Environmental Science and Technology", details: "52(12), 2023–2059",
      link: "https://doi.org/10.1080/10643389.2020.1866414", scales: ["lab"] },
    { year: 2022, authors: "Zhou, H., et al.",
      title: "Towards sustainable coal industry: Turning coal bottom ash into wealth",
      journal: "Science of The Total Environment", details: "804, 149985",
      link: "https://doi.org/10.1016/j.scitotenv.2021.149985", scales: ["lab"] },
    { year: 2019, authors: "Zhou, H., et al.",
      title: "Utilization of coal fly and bottom ash pellet for phosphorus adsorption: Sustainable management and evaluation",
      journal: "Resources, Conservation & Recycling", details: "149, 372–380",
      link: "https://doi.org/10.1016/j.resconrec.2019.06.017", scales: ["lab"] }
  ];
  
  /* Short news items for the home page (newest first) */
  const NEWS = [
    { date: "2026", text: "Named a Trailblazers in Engineering Fellow, Purdue University College of Engineering." },
    { date: "2026", text: "Received the PRI Noteworthy Accomplishment by a Postdoctoral Fellow Award." },
    { date: "2026", text: "Two papers on bioreactor-biochar systems published in Journal of Cleaner Production and Journal of Water Process Engineering." },
    { date: "2025", text: "Started “From Tap to Tributary,” a campus-wide PFAS mapping project, as PI." }
  ];
  
  const EDUCATION = [
    { degree: "Ph.D., Soil and Water Resource Engineering", place: "University of Illinois Urbana-Champaign", year: "2024" }
  ];
  
  /* Source: Dr. Zhou's University of Illinois directory profile */
  const AWARDS = [
    { year: "2026", text: "Trailblazers in Engineering Fellow, Purdue University College of Engineering" },
    { year: "2026", text: "PRI Noteworthy Accomplishment by a Postdoctoral Fellow, Prairie Research Institute" },
    { year: "2025–26", text: "Soil and Water Conservation Society Emerging Leaders Program" },
    { year: "2025", text: "Water 2025 Travel Award, Water (MDPI)" },
    { year: "2024", text: "Travel Award, 2025 Global Young Scientist Summit, Singapore" },
    { year: "2024", text: "First Place, Boyd-Scott Graduate Research Award, ASABE" },
    { year: "2024", text: "Ben and Georgeann Jones Graduate Student Award for Research Excellence, UIUC" },
    { year: "2023", text: "First Place, Soils and Environmental Quality Oral Presentation Competition, ASA-CSSA-SSSA" },
    { year: "2023", text: "Graduate College Conference Presentation Award, UIUC" },
    { year: "2023–24", text: "Safe Water Scholarship, Illinois Section AWWA" },
    { year: "2023–24", text: "Waste Management Research Scholarship (Round II), Air & Waste Management Association" },
    { year: "2023–24", text: "Mavis Future Faculty Fellow, Grainger College of Engineering, UIUC" },
    { year: "2023–24", text: "Mentor Award, Illinois Scholars Undergraduate Research Program, UIUC" },
    { year: "2022–24", text: "NCR-SARE Graduate Student Grant Award, USDA" },
    { year: "2022–23", text: "Waste Management Research Scholarship, Air & Waste Management Association" },
    { year: "2022–24", text: "Student-led Project, Student Sustainability Committee, UIUC" }
  ];