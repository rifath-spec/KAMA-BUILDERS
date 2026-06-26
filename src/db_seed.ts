import { DatabaseSchema } from './types';

export const seedDatabase: DatabaseSchema = {
  projects: [
    {
      id: "p1",
      title: "The Zenith Commercial Tower",
      slug: "zenith-commercial-tower",
      category: "Commercial",
      client: "Zenith Holdings Corp",
      location: "Financial District, Metropolis",
      budget: "$124,500,000",
      duration: "32 Months",
      status: "Completed",
      completion_date: "2025-11-15",
      description: "A state-of-the-art 45-story commercial skyscraper featuring advanced sustainable architecture, an intelligent triple-glazed glass facade, double-deck elevator systems, and integrated solar power generation. This iconic tower stands as a model of contemporary urban engineering, receiving double LEED Platinum certification for its environmental design and carbon neutrality.",
      thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      project_images: [
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80"
      ],
      technologies: ["BIM modeling (LOD 500)", "Triple-Glazed Smart Facade", "Seismic Dampers", "Solar-Glass PV Panels"],
      materials: ["Ultra-High Performance Concrete", "Structural Steel S355", "Recycled Low-E Glass", "Aluminum composite panels"],
      specifications: [
        { label: "Height", value: "210 Meters" },
        { label: "Total Area", value: "85,000 sqm" },
        { label: "LEED Certification", value: "LEED Platinum" },
        { label: "Structural Type", value: "Composite Steel-Concrete Core" }
      ],
      created_at: "2025-11-20T10:00:00Z"
    },
    {
      id: "p2",
      title: "Nordic Luxury Residences",
      slug: "nordic-luxury-residences",
      category: "Residential",
      client: "Solaria Living Development",
      location: "Bayfront Marina, West Coast",
      budget: "$48,200,000",
      duration: "20 Months",
      status: "Completed",
      completion_date: "2026-03-10",
      description: "A cluster of 12 premium high-end residential villas overlooking the private bay. Built with natural organic materials including seasoned Scandinavian timber, raw volcanic basalt stones, and thermal smart-glass. Features bespoke floating infinity pools, subterranean automated parking garages, and a custom microgrid energy management system.",
      thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      project_images: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
      ],
      technologies: ["Passive House standards", "Geothermal Heating & Cooling", "Tesla Powerwall Grid Integration", "KNX Smart Home Automation"],
      materials: ["Nordic Larchwood", "Volcanic Basalt Panels", "Low-carbon concrete", "Titanium-zinc standing seam roofing"],
      specifications: [
        { label: "Total Units", value: "12 Exclusive Villas" },
        { label: "Energy Source", value: "Geothermal & Solar" },
        { label: "Foundation", value: "Reinforced Concrete Piers" },
        { label: "Water System", value: "Rainwater harvesting with reverse osmosis" }
      ],
      created_at: "2026-03-15T12:00:00Z"
    },
    {
      id: "p3",
      title: "Metropolis Delta Bridge",
      slug: "metropolis-delta-bridge",
      category: "Bridges",
      client: "Department of Transportation",
      location: "Delta Estuary Route 9",
      budget: "$210,000,000",
      duration: "40 Months",
      status: "In Progress",
      completion_date: "2027-08-30",
      description: "A massive multi-span cable-stayed bridge crossing the Delta Estuary, connecting the shipping terminal to the transcontinental highway system. Engineered to withstand category 5 hurricanes and magnitude 8.5 seismic tremors. Features heavy steel pylons, aerodynamic deck designs, and a state-of-the-art optical fiber health monitoring system.",
      thumbnail: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      project_images: [
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=80"
      ],
      technologies: ["Dynamic Wind Tunnel Testing", "Real-time Fiber Optic Stress Monitoring", "Cathodic Corrosion Protection"],
      materials: ["High-strength structural steel Q460", "Prestressed concrete strands", "Epoxy-coated steel reinforcement"],
      specifications: [
        { label: "Total Length", value: "2.4 Kilometers" },
        { label: "Main Span", value: "680 Meters" },
        { label: "Pylon Height", value: "155 Meters" },
        { label: "Clearance Height", value: "48 Meters over high tide" }
      ],
      created_at: "2024-04-10T08:00:00Z"
    },
    {
      id: "p4",
      title: "Kama Eco-Industrial Gigafactory",
      slug: "kama-eco-industrial-gigafactory",
      category: "Factories",
      client: "AeroTech Batteries Corp",
      location: "Industrial Corridor East",
      budget: "$185,000,000",
      duration: "24 Months",
      status: "In Progress",
      completion_date: "2026-12-15",
      description: "The design-build of an advanced high-tech lithium battery production gigafactory. Spanning 150,000 square meters of high-precision cleanrooms, specialized dry-rooms maintaining strict relative humidity under 1%, and heavy automated storage and retrieval systems. The plant runs entirely on a dedicated 20MW solar grid with high-efficiency thermal recovery.",
      thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
      project_images: [
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1513828729020-56f22b5aebb7?auto=format&fit=crop&w=1200&q=80"
      ],
      technologies: ["Specialized Dry-room HVAC (Dew Point -45°C)", "Automated Guided Vehicle (AGV) tracks", "Integrated Fire suppression class A-D"],
      materials: ["Epoxy self-leveling flooring", "FM-approved metal sandwich panels", "Stainless steel pipelines 316L"],
      specifications: [
        { label: "Floor Area", value: "150,000 sqm" },
        { label: "Cleanroom Class", value: "ISO Class 5 & 7" },
        { label: "Power Capacity", value: "35 MVA Dual feeds" },
        { label: "Roof PV System", value: "12 MWp solar capacity" }
      ],
      created_at: "2025-01-10T09:30:00Z"
    }
  ],
  services: [
    {
      id: "s1",
      title: "Commercial Construction",
      slug: "commercial-construction",
      icon: "Building2",
      description: "Developing world-class skyscrapers, mixed-use corporate complexes, multi-tenant commercial centers, and smart offices utilizing high-tech BIM designs and modern engineering standards.",
      cover_image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      benefits: [
        "Faster occupancy through advanced modular and dry-construction methods",
        "Triple-glazed energy efficiency reducing HVAC operational costs by 35%",
        "LEED-compliant development patterns for premium institutional value",
        "Scalable open-span steel layouts that allow flexible interior alterations"
      ],
      process: [
        { step: 1, title: "Pre-construction & Feasibility", desc: "Detailed geotechnical survey, regulatory clearance, financial viability analysis, and detailed architectural budgeting." },
        { step: 2, title: "BIM & High-Fidelity Design", desc: "Generating LOD 400 Building Information Models ensuring zero collision of services, mechanical, structural, or plumbing systems." },
        { step: 3, title: "Substructure & Excavation", desc: "Executing massive earthwork, building contiguous pile walls, and constructing concrete core foundations." },
        { step: 4, title: "Superstructure Erection", desc: "Assembly of core reinforced shear walls and rapid high-strength structural steel frameworks." },
        { step: 5, title: "Facade & Fitting Out", desc: "Installing double/triple glazed intelligent unitized facades, MEP setups, and interior premium spatial layouts." }
      ],
      gallery: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80"
      ],
      faqs: [
        { question: "What is the typical timeline for a 20-story commercial tower?", answer: "A typical high-rise tower requires between 24 and 30 months from initial site breaking to hand-over, depending on site constraints, foundation requirements, and finishes." },
        { question: "Does Kama Builders support design-build contracts?", answer: "Yes, more than 70% of our commercial works are design-build, giving the client a single point of responsibility for absolute accountability, shorter timelines, and lower pricing variance." }
      ]
    },
    {
      id: "s2",
      title: "Industrial Construction",
      slug: "industrial-construction",
      icon: "Factory",
      description: "Heavy engineering services for high-tech factories, processing plants, cleanrooms, data centers, logistics warehouses, and advanced manufacturing complexes.",
      cover_image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
      benefits: [
        "Cleanroom certification compliance down to ISO Class 4",
        "Bespoke structural loading configurations up to 50kN/sqm",
        "High-performance explosion-proof and anti-static architectural options",
        "Full mechanical, electrical, and plumbing engineering tailored to specialized machinery"
      ],
      process: [
        { step: 1, title: "Industrial Diagnostics", desc: "Analyzing utility feeds, thermal profiles, vibration tolerances, and chemical-waste compliance requirements." },
        { step: 2, title: "BIM Layout Planning", desc: "Designing complex overhead gantries, process piping layouts, and critical utility paths." },
        { step: 3, title: "Heavy Foundation Casting", desc: "Pouring massive vibration-isolated machinery foundation blocks with heavy steel rebar cages." },
        { step: 4, title: "Precision Architectural Assembly", desc: "Erecting cleanrooms, heavy structural steel trusses, and installing high-grade specialized thermal roofing panels." }
      ],
      gallery: [
        "https://images.unsplash.com/photo-1513828729020-56f22b5aebb7?auto=format&fit=crop&w=600&q=80"
      ],
      faqs: [
        { question: "How do you control vibrations for highly sensitive microchip or laboratory equipment?", answer: "We implement isolated inertial mass foundations decoupled from the main structure using specialized elastomeric or air-spring dampening cushions." }
      ]
    },
    {
      id: "s3",
      title: "Civil Infrastructure & Bridges",
      slug: "civil-infrastructure-and-bridges",
      icon: "Milestone",
      description: "Constructing critical lifelines including multi-span highway flyovers, post-tensioned bridges, concrete highways, and high-capacity storm water management tunnels.",
      cover_image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      benefits: [
        "Ultra-high lifespan design exceeding 100 years of service life",
        "Advanced post-tensioning concrete technologies for larger clear-spans",
        "Highly experienced in-house marine foundation piling specialists",
        "Continuous structural health feedback via IoT fiber sensor loops"
      ],
      process: [
        { step: 1, title: "Hydrological & Geotechnical Analysis", desc: "Understanding soil-rock interaction under water beds, seismic faults, and historical climate stress levels." },
        { step: 2, title: "Piling & Caisson Construction", desc: "Sinking underwater piers and pouring robust foundation caissons inside dry cofferdams." },
        { step: 3, title: "Segmental Precasting", desc: "Precasting large bridge segments in controlled factory environments to guarantee concrete compressive strength." },
        { step: 4, title: "Deck Erection & Post-Tensioning", desc: "Launching concrete segments with heavy cranes, threading high-strength steel strands, and applying hydraulic tension." }
      ],
      gallery: [
        "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=600&q=80"
      ],
      faqs: [
        { question: "What concrete specifications are used for maritime foundations?", answer: "We use sulfate-resistant low-heat hydration cement with microsilica additives, maintaining a low water-to-cement ratio (<0.35) combined with galvanic zinc anodes to protect embedded rebar." }
      ]
    },
    {
      id: "s4",
      title: "Residential Construction",
      slug: "residential-construction",
      icon: "Home",
      description: "Creating luxurious, eco-friendly private residential estates, apartment towers, and high-end modern residential communities following Passive House guidelines.",
      cover_image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      benefits: [
        "Acoustic isolation surpassing STC 60 ratings between suites",
        "Ultra-low carbon construction footprint via organic timber structures",
        "Fully integrated centralized home automation and multi-zone climate control",
        "Uncompromised attention to bespoke high-end marble, hardwood, and premium finishes"
      ],
      process: [
        { step: 1, title: "Bespoke Conceptualization", desc: "Collaborating with high-profile interior architects and landscape designers to detail the client's luxury requirements." },
        { step: 2, title: "Foundation & Basement Works", desc: "Excavations, structural retaining walls, and casting moisture-sealed subterranean garages." },
        { step: 3, title: "Structural Framing", desc: "Erecting insulated concrete forms or timber-glulam post-beam assemblies." },
        { step: 4, title: "Premium Fit-Outs", desc: "Imported marble laying, custom integrated cabinetry, and commissioning advanced audio-visual and security systems." }
      ],
      gallery: [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80"
      ],
      faqs: [
        { question: "Are your luxury homes smart-home enabled out-of-the-box?", answer: "Yes, we implement complete KNX or Control4 infrastructure networks routing all light, climate, shading, and CCTV systems into a unified touch-and-voice dashboard." }
      ]
    }
  ],
  blogs: [
    {
      id: "b1",
      title: "Sustainable Concrete: Redefining Structural Materials",
      slug: "sustainable-concrete-redefining-structural-materials",
      cover_image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1200&q=80",
      content: "As the construction sector accounts for a significant portion of global CO2 emissions, the transition to sustainable building materials has moved from a progressive choice to an absolute necessity. Concrete is the most consumed substance on Earth after water, meaning any small reduction in its carbon density yields enormous global impacts. In this whitepaper, we dissect the composition of low-carbon concrete, explore fly-ash and blast-furnace slag replacements, and inspect real-world compression strength curves of geopolymer-activated concrete mixes used in our latest high-rise developments.",
      author: "Dr. Alistair Vance, Head of Civil R&D",
      category: "Engineering Insights",
      tags: ["Sustainability", "Concrete Technology", "Structural Design"],
      created_at: "2026-05-14T08:00:00Z"
    },
    {
      id: "b2",
      title: "BIM LOD 500: The Lifecycle of Digital Twins",
      slug: "bim-lod-500-lifecycle-digital-twins",
      cover_image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
      content: "Building Information Modeling (BIM) has completely transformed how projects are designed, modeled, and assembled. However, the true value of BIM manifests after the keys are handed over. By advancing models to Level of Development (LOD) 500, we deliver an accurate digital twin of the finished physical structure. This digital twin represents every conduit, pipe, valve, structural reinforcement, and sensor in the building, tied directly into the facility management software to allow automated preventative maintenance and massive energy optimization across decades.",
      author: "Marcus Chen, Chief Technology Officer",
      category: "BIM & Technology",
      tags: ["BIM", "Digital Twin", "Skyscraper Technology"],
      created_at: "2026-06-02T09:15:00Z"
    },
    {
      id: "b3",
      title: "Safety First: Achieving 5 Million Safe Hours",
      slug: "safety-first-achieving-5-million-safe-hours",
      cover_image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
      content: "At KAMA BUILDERS (PVT) LTD, our primary metric of project success is simple: every team member returns home safely at the end of their shift. Achieving 5 million safe working hours across four high-risk heavy industrial sites is not an accident; it is the result of strict procedural compliance, automated site zoning using AI-powered safety cameras, rigorous daily tool-box talks, and an empowering 'Stop-Work Authority' held by every single site operative regardless of rank.",
      author: "Sarah Jenkins, VP of HSE Operations",
      category: "Corporate Culture",
      tags: ["Safety", "HSE", "Industrial Site Safety"],
      created_at: "2026-06-20T11:45:00Z"
    }
  ],
  careers: [
    {
      id: "c1",
      title: "Senior Structural Project Manager",
      department: "Project Management Office",
      location: "Corporate Headquarters",
      salary: "$140,000 - $175,000 / year",
      description: "We are seeking a seasoned, licensed Senior Structural Project Manager to oversee large-scale high-rise commercial steel-composite structures from groundbreaking to handover. You will hold financial accountability, manage multi-discipline subcontractor teams, and liaise with institutional clients and civic regulators.",
      status: "Active",
      requirements: [
        "Bachelor of Science in Civil/Structural Engineering (Master's preferred)",
        "Active Professional Engineer (PE) License or equivalent chartered status",
        "Minimum 10 years of direct construction management experience on structures exceeding 30 floors",
        "Expert proficiency in Primavera P6, Autodesk Revit, and BIM 360 platforms",
        "Outstanding track record of delivering projects under-budget and with zero major safety incidents"
      ],
      benefits: [
        "Comprehensive premium family medical, dental, and vision cover",
        "401(k) retirement matching up to 6% with immediate vesting",
        "Corporate vehicle allowance, high-end company laptop, and iPad",
        "Performance-linked project completion bonuses (up to 20% of base salary)",
        "Fully funded professional development courses and structural licensing renewals"
      ]
    },
    {
      id: "c2",
      title: "Lead Bim Specialist (LOD 400+)",
      department: "Digital Twin Engineering",
      location: "Regional Office",
      salary: "$110,000 - $135,000 / year",
      description: "KAMA BUILDERS (PVT) LTD is hiring a Lead BIM Specialist to head the generation, collision-checking, and field-synchronization of LOD 400 modeling pipelines for critical data center and semiconductor plant cleanroom designs.",
      status: "Active",
      requirements: [
        "Degree in Architectural Engineering, Construction Technology, or equivalent",
        "5+ years of BIM coordination experience focusing on complex industrial MEP piping and HVAC ducting",
        "Advanced certified mastery of Autodesk Revit, Navisworks Manage, and Dynamo scripting",
        "Experience translating point-cloud 3D laser scanner data into accurate as-built models",
        "Superb structural coordination, spatial comprehension, and written documentation skills"
      ],
      benefits: [
        "Premium health, dental, and prescription coverage",
        "Flexible working hybrid model when not required on active site checks",
        "Generous 25 days annual paid time off plus national holidays",
        "Performance-based annual bonuses",
        "Unlimited access to specialized software certification courses"
      ]
    }
  ],
  applications: [],
  contact_messages: [
    {
      id: "m1",
      name: "Johnathan Smith",
      email: "jsmith@metroholdings.com",
      phone: "+1 (555) 382-9901",
      message: "We are putting together a pre-qualification file for a 15-story residential building near the port. Could you send over your regional pre-qualification file and corporate capability statement?",
      created_at: "2026-06-25T14:30:00Z"
    }
  ],
  quote_requests: [
    {
      id: "q1",
      name: "Elizabeth Connor",
      company: "Nexus Logistics Group",
      email: "econnor@nexus-logistics.com",
      phone: "+1 (555) 910-4422",
      project_type: "Industrial Storage Center",
      location: "East Port Logistics Park",
      budget: "$15,000,000 - $25,000,000",
      timeline: "12 - 18 Months",
      message: "We plan to erect a 40,000 square meter automated storage facility with high-rack loading (28 meters height) and self-leveling super-flat flooring. We already have the site survey and architectural concept schematics ready for estimation.",
      status: "Pending",
      created_at: "2026-06-26T08:00:00Z"
    }
  ],
  testimonials: [
    {
      id: "t1",
      name: "David Vance",
      company: "Zenith Holdings Corp",
      designation: "Chief Executive Officer",
      rating: 5,
      review: "KAMA BUILDERS delivered the Zenith Commercial Tower ahead of schedule, despite massive logistical headwinds. Their adherence to BIM digital twins saved us millions in post-construction spatial integration, and the structural quality is absolutely superb.",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      project: "Zenith Commercial Tower"
    },
    {
      id: "t2",
      name: "Helena Rostova",
      company: "Solaria Living Development",
      designation: "Managing Director",
      rating: 5,
      review: "Working with Kama Builders on the Bayfront Marina residential villas was an absolute pleasure. Their team possesses an unmatched eye for architectural detail, and their dedication to zero-carbon materials met our highest sustainability targets perfectly.",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80",
      project: "Nordic Luxury Residences"
    }
  ],
  company_info: {
    name: "KAMA BUILDERS (PVT) LTD",
    logo: "KAMA BUILDERS",
    address: "KAMA Corporate HQ, 45 Galle Road, Colombo 03, Sri Lanka",
    email: "corporate@kamabuilders.com",
    phone: "+94 (11) 555-KAMA",
    whatsapp: "+94777555262",
    socialLinks: {
      facebook: "https://facebook.com/kamabuilders",
      twitter: "https://twitter.com/kamabuilders",
      linkedin: "https://linkedin.com/company/kamabuilders",
      instagram: "https://instagram.com/kamabuilders"
    },
    stats: [
      { label: "Active Mega Projects", value: 14, suffix: "+" },
      { label: "Completed Projects", value: 382, suffix: "" },
      { label: "Expert Civil Engineers", value: 85, suffix: "+" },
      { label: "Safe Million Hours", value: 5, suffix: "M+" }
    ],
    partners: [
      { name: "Global Steel Works", logo: "https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=120&h=50&q=80" },
      { name: "Holcim Cement Corp", logo: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=120&h=50&q=80" },
      { name: "Autodesk BIM Partner", logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=120&h=50&q=80" },
      { name: "Schneider Electric", logo: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=120&h=50&q=80" }
    ],
    clients: [
      { name: "Zenith Holdings", logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=120&h=50&q=80" },
      { name: "Solaria Living", logo: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=120&h=50&q=80" },
      { name: "Nexus Logistics", logo: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=120&h=50&q=80" }
    ],
    hero: {
      title: "BUILDING STRONG FOUNDATIONS FOR BETTER FUTURES",
      subtitle: "KAMA BUILDERS (PVT) LTD builds landmark commercial, heavy industrial, and critical civil infrastructure. Backed by state-of-the-art BIM modeling, world-class environmental compliance, and an unyielding commitment to occupational safety.",
      bgImage: "/src/assets/images/hero_construction_1782492360145.jpg",
      ctaPrimary: "Request Technical Proposal",
      ctaSecondary: "Explore Landmark Portfolio"
    },
    seo: {
      metaTitle: "KAMA BUILDERS (PVT) LTD | Heavy Industrial, Commercial, Civil Infrastructure",
      metaDescription: "KAMA BUILDERS (PVT) LTD designs and constructs world-class commercial developments, heavy factories, robust bridges, and state-of-the-art infrastructure projects with elite safety standards.",
      keywords: "construction, commercial contractor, civil engineering, industrial factory builder, design-build firm, KAMA builders, structural steel skyscrapers"
    }
  }
};
