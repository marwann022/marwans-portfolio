import { franchiseWebsite } from './franchise212.js';
import { vactivesProject } from './vactives.js';

// Project scope and design goals; quantitative impact is only published with documented evidence.
export const projects = {
  vactives: vactivesProject,
  "smartmeet": {
    "id": "smartmeet",
    "num": "02",
    "name": "SmartMeet",
    "sortDate": { "year": 2026, "month": null },
    "kind": "AI meeting intelligence & workspace",
    "accent": "blue",
    "image": "/smartmeet-pages/Codex Image Aug 17, 2026, 06_29_53 PM.png",
    "headline": "Turning live meeting audio into structured, actionable team knowledge.",
    "blurb": "AI meeting intelligence and productivity platform transforming live conversations into structured transcripts, action items, decisions, and team knowledge.",
    "meta": {
      "context": "ITI graduation project",
      "roleTitle": "UI/UX Design & Frontend Development",
      "statusShort": "Developed prototype",
      "techStack": "Vue 3 · Node.js · Figma",
      "product": "AI Meeting Workspace & Knowledge Platform",
      "users": "Engineering, Product & Operations Teams",
      "period": "2026 · ITI graduation project",
      "deliverables": "Meeting review interface, task board, Figma components, and Vue frontend."
    },
    "thesis": "A raw transcript is noise; actionable extraction is signal. SmartMeet transforms passive meetings into verifiable, searchable team context.",
    "facts": [
      [
        "AI Engine",
        "Speech-to-Text & Summarization"
      ],
      [
        "RAG Search",
        "Cross-meeting knowledge retrieval"
      ],
      [
        "Vue 3 + Node",
        "Full-stack web application"
      ]
    ],
    "overview": {
      "client": "ITI Graduation Capstone Project",
      "timeframe": "2026",
      "team": "Graduation project team",
      "role": "UI/UX Designer & Frontend Developer",
      "platforms": "Responsive Web Application",
      "tools": "Figma, Vue 3, Vite, TailwindCSS, Express, MongoDB"
    },
    "constraints": [
      "AI API Latency: Summarization calls took 3–5 seconds per payload, requiring distinct non-blocking loading states so users didn't assume the app froze.",
      "4-Month Capstone Scope: Required strict prioritization of core meeting workflows over secondary integrations.",
      "Multi-Tenant Privacy: Strict data isolation requirements between organization workspaces."
    ],
    "screens": {
      "thumbnail": "/smartmeet-pages/Codex Image Aug 17, 2026, 06_29_53 PM.png",
      "knowledgeAi": "/smartmeet-pages/knowledge-ai.jpg",
      "tasks": "/smartmeet-pages/Codex Image Aug 17, 2026, 06_30_03 PM.png",
      "dashboard": "/smartmeet-pages/Codex Image Aug 17, 2026, 06_29_59 PM.png",
      "archive": "/smartmeet-pages/archive.jpg",
      "communityChat": "/smartmeet-pages/community-chat.jpg",
      "pricing": "/smartmeet-pages/pricing.jpg",
      "features": "/smartmeet-pages/features.jpg",
      "settings": "/smartmeet-pages/settings.jpg",
      "meetingReview": "/smartmeet-pages/Codex Image Aug 17, 2026, 06_29_53 PM.png",
      "newMeeting": "/smartmeet-pages/Codex Image Aug 17, 2026, 06_30_07 PM.png"
    },
    "aiDesign": {
      "title": "AI Product Design: Automation vs. Human Control",
      "summary": "Designing AI interfaces requires explicit boundaries between system generation and human verification.",
      "matrix": [
        {
          "feature": "Speech-to-Text Transcription",
          "aiAction": "Real-time audio stream conversion & speaker tagging",
          "userControl": "User can edit transcript text, reassign speaker tags, and flag misinterpretations",
          "rationale": "Audio clarity varies; users must remain the source of truth for official records."
        },
        {
          "feature": "Action Item Extraction",
          "aiAction": "Parses sentences with task intent, assignees, and deadlines",
          "userControl": "User verifies extracted task before it syncs to team task board",
          "rationale": "Prevents false-positive tasks from cluttering project boards."
        },
        {
          "feature": "Decision Logging",
          "aiAction": "Highlights key consensus statements made during meeting",
          "userControl": "One-click approval or manual edit of logged decision",
          "rationale": "Decisions carry organizational weight and require explicit human sign-off."
        },
        {
          "feature": "RAG Knowledge Search",
          "aiAction": "Semantic vector search across historical meeting transcripts",
          "userControl": "Filter by project, date, speaker, or decision type with source citation links",
          "rationale": "Provides transparent citations back to original timestamps so users can verify AI context."
        }
      ],
      "outputRationale": "Why separate Summary, Decisions, Action Items, and Transcript? Combining everything into one generated block creates cognitive overwhelm. Structuring output into distinct cards allows users to jump directly to their specific need—whether reviewing a decision or auditing a task."
    },
    "devImplementation": {
      "title": "Design-to-Development: Vue 3 Execution",
      "summary": "Understanding frontend code directly informed how UI component hierarchies and state flows were designed in Figma.",
      "points": [
        {
          "heading": "Sync-Scroll Split Workspace",
          "detail": "Designed and implemented a persistent split view where clicking a transcript timestamp automatically scrolls the video player to that moment, keeping video and text synchronized."
        },
        {
          "heading": "Optimistic Loading UI for AI Requests",
          "detail": "Built skeletal pulse loaders for summary extraction to bridge the 3–5s API response window, eliminating perceived latency."
        },
        {
          "heading": "Reusable Component Data Flow",
          "detail": "Architected atomic Vue 3 components (`TranscriptRow`, `ActionCard`, `DecisionBadge`) using TailwindCSS tokens matching Figma design tokens."
        }
      ]
    },
    "decisions": [
      {
        "title": "Meeting Review in a Split Workspace",
        "problem": "Reviewing generated summaries, decisions, and action items separately can make it harder to retain context.",
        "options": "Tabbed sidebar vs. persistent split workspace view.",
        "decision": "Designed a review workspace with a main summary area and adjacent decision and action-item panels.",
        "why": "Makes the generated content easier to review alongside related meeting information.",
        "tradeoff": "Several panels compete for space on smaller laptop screens.",
        "result": "A split review layout keeps generated notes and supporting context available together."
      },
      {
        "title": "Explicit Human Task Verification Loop",
        "problem": "Extracted tasks need a review step before they become team commitments.",
        "options": "Automatic task sync to task board vs. manual verification queue.",
        "decision": "Implemented a staging drawer where users review and confirm AI-extracted tasks before board sync.",
        "why": "Maintains high team trust in project task boards.",
        "tradeoff": "Adds one additional confirmation click for users.",
        "result": "A review step lets people edit and confirm extracted tasks before adding them to the board."
      }
    ],
    "outcomes": {
      "delivered": "Meeting review interface, task board, Figma components, and Vue frontend.",
      "hypothesized": "Help teams review generated summaries and confirm action items before adding them to a task board.",
      "validationPlan": "Evaluate task review time, correction effort, and successful confirmation with representative meeting participants."
    },
    "ownershipBreakdown": {
      "iOwned": [
        "Product UI/UX design & interactive prototype in Figma",
        "Tokenized design system mapped to TailwindCSS",
        "Vue 3 frontend component development & state management",
        "Frontend state management for meeting review screens"
      ],
      "collaboratedOn": "Node.js REST API integration, MongoDB schema design, and RAG search API connection with engineering team.",
      "outOfScope": "Raw ML Whisper model training and backend audio processing pipeline."
    },
    "reflections": [
      "If rebuilding today, I would implement keyboard shortcuts (Cmd+K) for rapid transcript bookmarking and inline task assignment.",
      "Designing AI products requires explicit confidence indicators and instant source citations so users never feel forced to trust machine output blindly."
    ],
    "roleMap": [
      "Real-time speech-to-text & speaker tagging",
      "Automated AI summary & action item extraction",
      "Sync-scroll video & transcript workspace",
      "Cross-meeting RAG vector search"
    ]
  },
  "wecare": {
    "id": "wecare",
    "num": "03",
    "name": "WeCare",
    "sortDate": { "year": 2024, "month": null },
    "kind": "Healthcare appointment experience",
    "accent": "blue",
    "image": "/WeCare/Behance/WeCare Thumbnail .jpg",
    "headline": "Reducing uncertainty between discovering a doctor and completing an appointment.",
    "blurb": "End-to-end healthcare product experience covering doctor discovery, progressive 3-step scheduling, transparent pricing, and post-care support.",
    "meta": {
      "context": "Independent healthcare UX exploration",
      "roleTitle": "UI/UX Designer",
      "statusShort": "Figma prototype",
      "techStack": "Figma · iOS Design System",
      "product": "Mobile Healthcare Booking & Telehealth App",
      "users": "Patients seeking specialist medical consultations",
      "period": "2024 · UX exploration",
      "deliverables": "Doctor discovery, appointment booking, and telehealth interface designs."
    },
    "thesis": "Clear credentials, consultation fees, and booking steps support a more understandable appointment journey.",
    "facts": [
      [
        "20+",
        "Mobile screens designed"
      ],
      [
        "3-Step",
        "Progressive booking wizard"
      ],
      [
        "UX Focus",
        "Anxiety-reducing trust hierarchy"
      ]
    ],
    "overview": {
      "client": "Healthcare Mobile App Exploration",
      "timeframe": "2 Months (2024)",
      "team": "Product Designer (Solo)",
      "role": "UI/UX Designer",
      "platforms": "iOS Native Mobile UI",
      "tools": "Figma, Mobile Interaction Patterns"
    },
    "constraints": [
      "Touch Screen Target Sizes: Minimum 44px touch targets and 16px body text for accessible reading during stressful health moments.",
      "Information Density vs. Calmness: Displaying complex medical credentials, consultation fees, and available slots without overwhelming the screen."
    ],
    "trustHierarchy": {
      "title": "Patient Trust & Information Hierarchy",
      "summary": "Anxious patients make decisions based on clear credential hierarchy and cost transparency.",
      "hierarchyOrder": [
        {
          "rank": "01",
          "element": "Specialty & Verified Badges",
          "why": "Immediately confirms doctor qualifications and medical board verification."
        },
        {
          "rank": "02",
          "element": "Transparent Consultation Pricing",
          "why": "Displays upfront fees before scheduling begins to eliminate bill anxiety."
        },
        {
          "rank": "03",
          "element": "Real Patient Reviews & Ratings",
          "why": "Builds peer validation and sets clear expectations for care quality."
        },
        {
          "rank": "04",
          "element": "Next Available Appointment Slot",
          "why": "Provides immediate clarity on urgent vs. standard availability."
        }
      ]
    },
    "journeyFlow": [
      {
        "step": "01",
        "label": "Discover",
        "screen": "/WeCare/Home.png",
        "caption": "Patient home dashboard & doctor search with category filters, upcoming appointments, and top-rated specialists."
      },
      {
        "step": "02",
        "label": "Schedule",
        "screen": "/WeCare/Doctor’s Info.png",
        "caption": "Specialist profile with credentials, verified 4.8 rating, upfront fee ($25), and calendar date & time slot selector."
      },
      {
        "step": "03",
        "label": "Confirm",
        "screen": "/WeCare/Checkout.png",
        "caption": "Instant booking confirmation with clinic location map, payment receipt summary, and direct navigation instructions."
      }
    ],
    "galleryScreens": [
      {
        "name": "Home Discovery",
        "path": "/WeCare/Home.png"
      },
      {
        "name": "Doctor Search",
        "path": "/WeCare/Search.png"
      },
      {
        "name": "Doctor Credentials & Schedule",
        "path": "/WeCare/Doctor’s Info.png"
      },
      {
        "name": "Booking Details",
        "path": "/WeCare/Appointment Details.png"
      },
      {
        "name": "Payment Methods",
        "path": "/WeCare/Payment methods.png"
      },
      {
        "name": "Booking Confirmed",
        "path": "/WeCare/Checkout.png"
      },
      {
        "name": "Telehealth Doctors",
        "path": "/WeCare/Chat option.png"
      },
      {
        "name": "Audio Consultation",
        "path": "/WeCare/Audio call.png"
      },
      {
        "name": "Patient Profile",
        "path": "/WeCare/Chat option-1.png"
      },
      {
        "name": "Notifications",
        "path": "/WeCare/Notifications.png"
      }
    ],
    "decisions": [
      {
        "title": "Progressive 3-Step Wizard over Single Long Form",
        "problem": "A long booking form presents several decisions at once on a small screen.",
        "options": "Long scrolling single form vs. progressive 3-step wizard (Doctor → Date/Time → Confirmation).",
        "decision": "Implemented a 3-step wizard with step indicator and cost preview.",
        "why": "Isolates decisions into manageable steps, reassuring anxious users at each phase.",
        "tradeoff": "Requires 2 additional tap transitions.",
        "result": "The prototype separates doctor selection, scheduling, and confirmation into distinct stages."
      },
      {
        "title": "Upfront Price Display on Search Cards",
        "problem": "Showing fees only at checkout can leave people uncertain about the cost of an appointment.",
        "options": "Hidden fee until checkout vs. upfront consultation price on doctor cards.",
        "decision": "Placed transparent consultation fees directly beside doctor rating badges.",
        "why": "Transparency builds patient trust and prevents drop-off at checkout.",
        "tradeoff": "Takes up visual space on search summary cards.",
        "result": "Consultation fees are visible before the final booking confirmation."
      }
    ],
    "outcomes": {
      "delivered": "Doctor discovery, appointment booking, and telehealth interface designs.",
      "hypothesized": "Make appointment steps and consultation fees clear before patients confirm a booking.",
      "validationPlan": "Evaluate doctor selection and booking tasks, including unavailable appointments and payment recovery."
    },
    "ownershipBreakdown": {
      "iOwned": [
        "End-to-end mobile UX journey mapping & user flow architecture",
        "High-fidelity iOS native UI component library in Figma",
        "Progressive 3-step scheduling wizard interaction design",
        "Clickable prototype for usability testing & crits"
      ],
      "collaboratedOn": "Peer design crits on accessible typography scale and calm medical color palettes.",
      "outOfScope": "Production mobile app development and medical EHR database integration."
    },
    "reflections": [
      "Designing for healthcare requires prioritizing clarity and standard mental models over visual novelty; familiar mobile patterns build patient trust.",
      "If expanding this system, I would design dedicated accessibility modes for elderly patients, including high-contrast color switches and larger touch targets."
    ],
    "roleMap": [
      "Find specialist doctors with verified credentials",
      "Schedule via progressive 3-step calendar wizard",
      "Review transparent fee breakdowns before booking",
      "Access post-care digital receipts & messaging"
    ]
  },
  "goldera": {
    "id": "goldera",
    "num": "01",
    "name": "GolderaPharm",
    "sortDate": { "year": 2026, "month": 5 },
    "kind": "Role-based pharmaceutical CRM",
    "accent": "lime",
    "image": "/covers/goldera.jpg",
    "headline": "Connecting Manager oversight and Medical Rep field execution in one pharmaceutical CRM.",
    "blurb": "Enterprise CRM redesigned across 43+ screens for pharmaceutical sales managers and medical representatives managing territories, forecasts, visits, and performance.",
    "meta": {
      "context": "GolderaPharm · Client CRM redesign",
      "roleTitle": "UI/UX Designer",
      "statusShort": "2026 Redesign & developer handoff",
      "techStack": "Figma · Token Architecture",
      "product": "Enterprise Pharmaceutical Sales & Field Management CRM",
      "users": "Sales Managers & Medical Representatives",
      "period": "Jan–May 2026",
      "deliverables": "43+ redesigned screens, Manager & Medical Rep workflows, reusable components, and developer handoff."
    },
    "thesis": "One tokenized component system connects real-time territory oversight for managers with fast daily execution for medical representatives.",
    "facts": [
      [
        "2 Roles",
        "Manager & Medical Rep"
      ],
      [
        "43+",
        "Redesigned CRM UI screens"
      ],
      [
        "1 System",
        "Tokenized Figma component library"
      ]
    ],
    "overview": {
      "client": "GolderaPharm Enterprise System",
      "timeframe": "Jan–May 2026",
      "team": "Marwan Ashraf (UI/UX Design) & Ebrahim Emad (Engineering)",
      "role": "UI/UX Designer",
      "platforms": "Web Desktop Dashboard & Tablet Field Web App",
      "tools": "Figma, User Flow Mapping, Design Tokens"
    },
    "constraints": [
      "Compliance Audit Trails: Structured visit reporting required clear verification of doctor calls, product samples, and territory updates.",
      "Lean Engineering Token System: Built in close collaboration with Ebrahim Emad so Manager and Medical Rep workspaces share one reusable component foundation.",
      "Field-Ready Speed: Medical Representatives needed quick visit logging and monthly forecast allocation without wading through management-only analytics."
    ],
    "roleArchitecture": {
      "title": "One Operating System, Two Connected Workspaces",
      "roles": [
        {
          "name": "Sales Manager",
          "focus": "Macro Visibility, Forecasts & Team Oversight",
          "color": "#0d244a",
          "screen": "/Golderapharm/redesign/manager-performance.jpg",
          "duties": "Sales revenue tracking, territory filtering, forecast approvals, team management, coaching, and appraisals."
        },
        {
          "name": "Medical Representative",
          "focus": "Daily Field Execution, Visits & Allocations",
          "color": "#be9e1c",
          "screen": "/Golderapharm/redesign/rep-overview.jpg",
          "duties": "Daily visit agenda, doctor call reporting, monthly product forecast allocation, and target achievement tracking."
        }
      ]
    },
    "edgeStates": [
      {
        "title": "Structured Field Visit Reporting",
        "description": "Guided visit report form captures doctor feedback, samples, and next actions cleanly without breaking daily schedule flow.",
        "screen": "/Golderapharm/redesign/rep-visit-report.jpg"
      },
      {
        "title": "Forecast Approval & Allocation Loop",
        "description": "Rep-level monthly product allocations roll directly into Manager territory forecast review tables.",
        "screen": "/Golderapharm/redesign/manager-forecast.jpg"
      }
    ],
    "systemGallery": [
      {
        "title": "Manager Performance Dashboard",
        "screen": "/Golderapharm/redesign/manager-performance.jpg"
      },
      {
        "title": "Medical Rep Daily Overview",
        "screen": "/Golderapharm/redesign/rep-overview.jpg"
      },
      {
        "title": "Manager Forecast Review",
        "screen": "/Golderapharm/redesign/manager-forecast.jpg"
      },
      {
        "title": "Rep Forecast Allocation",
        "screen": "/Golderapharm/redesign/rep-forecast-allocation.jpg"
      },
      {
        "title": "Medical Rep Visit Report",
        "screen": "/Golderapharm/redesign/rep-visit-report.jpg"
      },
      {
        "title": "Manager Team Management",
        "screen": "/Golderapharm/redesign/manager-team.jpg"
      }
    ],
    "decisions": [
      {
        "title": "Two Role-Scoped Workspaces over One Cluttered Dashboard",
        "problem": "Medical Representatives need fast daily visit and allocation actions without unrelated management analytics.",
        "options": "Single configurable dashboard vs. two dedicated role-scoped workspaces sharing one component foundation.",
        "decision": "Built two focused workspaces (21 Manager screens and 22 Medical Rep screens) powered by shared design tokens.",
        "why": "Medical Reps prioritize execution speed; Managers prioritize territory visibility and forecast approvals.",
        "tradeoff": "Requires maintaining two distinct navigation shells.",
        "result": "Both roles get focused daily workflows while engineering reuses one unified UI component library."
      },
      {
        "title": "Closed-Loop Field Reporting to Manager Forecasts",
        "problem": "Disconnected visit logs and monthly forecasts forced managers to reconcile spreadsheets manually.",
        "options": "Separate reporting modules vs. connected allocation and visit flows feeding directly into manager dashboards.",
        "decision": "Unified rep forecast allocation and visit reports with manager approval tables using consistent data cards.",
        "why": "Every completed doctor visit and allocation updates territory performance in real time.",
        "tradeoff": "Required tighter upfront data-model alignment with engineering.",
        "result": "Manager dashboards reflect live field execution without duplicate manual reporting."
      }
    ],
    "outcomes": {
      "delivered": "43+ redesigned screens across Manager (21) and Medical Rep (22) workspaces, reusable Figma tokens, and developer handoff.",
      "hypothesized": "Give Managers clear territory oversight while keeping Medical Rep daily visit and forecast tasks fast.",
      "validationPlan": "Compare visit-entry completion time, forecast approval speed, and error recovery across representative field tasks."
    },
    "ownershipBreakdown": {
      "iOwned": [
        "Complete 2026 UI/UX redesign across 43+ Manager and Medical Rep screens",
        "Dual-role information architecture & permission-scoped navigation",
        "Tokenized Figma component library aligned with backend data schemas",
        "Developer handoff specs and interactive state documentation"
      ],
      "collaboratedOn": "Data model alignment, frontend architecture, and engineering handoff with Ebrahim Emad.",
      "outOfScope": "Database infrastructure and legacy ERP software integration."
    },
    "reflections": [
      "Enterprise SaaS clarity comes from disciplined component reuse and clear role boundaries rather than packing every metric onto one screen.",
      "Close collaboration with Ebrahim Emad during the redesign ensured every data table, filter bar, and forecast state mapped cleanly to production code."
    ],
    "roleMap": [
      "Manager: Territory sales visibility, forecast approvals & team appraisals",
      "Medical Rep: Daily visit agenda, call reporting & product allocation",
      "Unified: Shared tokenized Figma component system across 43+ screens"
    ]
  },
  "hmz": {
    "id": "hmz",
    "num": "04",
    "name": "HMZ E-Learning",
    "sortDate": { "year": 2025, "month": null },
    "kind": "EdTech learning rhythm & progress system",
    "accent": "coral",
    "image": "/HMZ/Home.png",
    "headline": "Designing tangible progress milestones into online learning.",
    "blurb": "An E-learning experience designed from deep UX research through a scalable, accessible interface system.",
    "meta": {
      "context": "E-learning · Team UX project",
      "roleTitle": "UI/UX Designer",
      "statusShort": "Figma prototype",
      "techStack": "Figma · Component Library",
      "product": "EdTech Online Learning Platform",
      "users": "Self-paced adult learners & university students",
      "period": "2025 · Team UX project",
      "deliverables": "Course discovery, learner dashboard, user flows, wireframes, and reusable Figma components."
    },
    "thesis": "Learners stay motivated when course progress is tangible. Visual milestones and bite-sized curriculum structures reduce course drop-off.",
    "facts": [
      [
        "15+",
        "Designed platform pages"
      ],
      [
        "1",
        "Scalable component system"
      ],
      [
        "UX Focus",
        "Progress momentum & course rhythm"
      ]
    ],
    "overview": {
      "client": "EdTech UX Exploration",
      "timeframe": "2 Months (2025)",
      "team": "UX design team project",
      "role": "UI/UX Designer",
      "platforms": "Web & Mobile Web",
      "tools": "Figma, User Flow Mapping, Prototyping"
    },
    "constraints": [
      "Designed as an independent exploratory project based on heuristic analysis of Coursera and Udemy."
    ],
    "screens": {
      "home": "/HMZ/Home.png",
      "courses": "/HMZ/Courses.png",
      "courseInfo": "/HMZ/Course Info.png",
      "dashboard": "/HMZ/Dashboard.png",
      "pricing": "/HMZ/Pricing.png",
      "services": "/HMZ/Services.png",
      "about": "/HMZ/About.png"
    },
    "decisions": [
      {
        "title": "Visual Milestone Progress Timeline",
        "problem": "Students felt overwhelmed by long flat lists of video links.",
        "options": "Flat list vs. visual milestone timeline showing active, completed, and upcoming units.",
        "decision": "Designed a milestone timeline with visual progress indicators.",
        "why": "Reinforces a sense of momentum and accomplishment.",
        "tradeoff": "Requires more vertical screen space.",
        "result": "The interface presents lesson structure and learner progress together."
      }
    ],
    "outcomes": {
      "delivered": "Course discovery, learner dashboard, user flows, wireframes, and reusable Figma components.",
      "hypothesized": "Make course structure and learner progress easier to scan.",
      "validationPlan": "Evaluate finding a lesson, resuming a course, and understanding progress with self-paced learners."
    },
    "ownershipBreakdown": {
      "iOwned": [
        "Heuristic analysis of legacy EdTech platforms and curriculum drop-off patterns",
        "Student progress dashboard & visual milestone timeline design",
        "Scalable Figma design system for course catalogs and video player controls",
        "Interactive desktop and mobile web prototypes"
      ],
      "collaboratedOn": "Independent design exploration.",
      "outOfScope": "Production frontend web development and video streaming infrastructure."
    },
    "reflections": [
      "Course structure and progress need to be understandable before adding more visual detail.",
      "If taking this to production, I would design personalized adaptive quizzes that dynamically suggest review units based on student quiz scores."
    ],
    "roleMap": [
      "Browse course discovery & recommendations",
      "Track learning rhythm & visual milestone progress",
      "Engage with gamified achievement rewards"
    ]
  },
  franchise212: franchiseWebsite,
  "imdb": {
    "id": "imdb",
    "num": "06",
    "name": "IMDb Redesign",
    "sortDate": { "year": 2024, "month": null },
    "kind": "Entertainment interface redesign",
    "accent": "coral",
    "image": "/IMDB Redesign/Cover - Light.jpg",
    "headline": "Reconsidering a content-heavy legacy database through modular dark UI.",
    "blurb": "A UI redesign exploration for an entertainment discovery platform focused on visual hierarchy, reduced clutter, and intuitive browsing.",
    "meta": {
      "context": "Independent entertainment UI redesign",
      "roleTitle": "UI/UX Designer",
      "statusShort": "UI concept",
      "techStack": "Figma · Cinematic Design System",
      "product": "Entertainment Media Database Redesign",
      "users": "Moviegoers, film enthusiasts & television fans",
      "period": "2024 · Redesign exploration",
      "deliverables": "Discovery, movie details, search, and cast interface concepts."
    },
    "thesis": "A dark cinematic visual system allows film artwork and ratings to shine without cluttering core metadata.",
    "facts": [
      [
        "UI Study",
        "Focused interface concept"
      ],
      [
        "Content-First",
        "Improved information architecture"
      ],
      [
        "Dark UI",
        "Modern visual hierarchy"
      ]
    ],
    "overview": {
      "client": "UI/UX Redesign Concept",
      "timeframe": "1 Month (2024)",
      "team": "UI/UX Designer (Solo)",
      "role": "UI/UX Designer",
      "platforms": "Desktop Web Interface",
      "tools": "Figma, Dark Mode Design System"
    },
    "constraints": [
      "Retaining all legacy IMDb metadata (ratings, cast, trivia, trailers, reviews) while eliminating visual noise."
    ],
    "decisions": [
      {
        "title": "Modular Media Cards over Dense Data Tables",
        "problem": "Legacy IMDb cast listings and trailer grids fought for visual attention.",
        "options": "Dense text tables vs. modular dark-mode content cards.",
        "decision": "Organized details into structured dark-mode cards with high contrast hierarchy.",
        "why": "Allows users to quickly scan cast lists, ratings, and streaming options.",
        "tradeoff": "Slightly less text density per screen.",
        "result": "Movie and cast information is grouped into scannable content cards."
      }
    ],
    "outcomes": {
      "delivered": "Discovery, movie details, search, and cast interface concepts.",
      "hypothesized": "Improve visual hierarchy and scanning of movie and cast information.",
      "validationPlan": "Evaluate finding cast details and adding a title to a watchlist against the current experience."
    },
    "ownershipBreakdown": {
      "iOwned": [
        "Information architecture restructuring for high-density entertainment data",
        "Cinematic dark-mode component design system in Figma",
        "Modular card layouts for ratings, streaming options, and cast lists",
        "Faceted search and filter modal interaction flows"
      ],
      "collaboratedOn": "Independent concept study.",
      "outOfScope": "Production web development and media streaming API integration."
    },
    "reflections": [
      "Redesigning a high-traffic legacy platform requires deep respect for established mental models; visual refinement must enhance, not break, intuitive discovery.",
      "If iterating further, I would design customized community discussion boards and user review moderation flows."
    ],
    "roleMap": [
      "Scan trending titles & ratings",
      "Browse cast & crew metadata",
      "Select streaming options & watchlist"
    ],
    "screens": {
      "cover": "/IMDB Redesign/Cover - Light.jpg",
      "redesign": "/IMDB Redesign/IMDB 2Redesign.jpg",
      "frame": "/IMDB Redesign/Frame.png",
      "multiFrame": "/IMDB Redesign/Frame 1948755426.png",
      "feed": "/IMDB Redesign/S6.png",
      "watchlist": "/IMDB Redesign/S7.png",
      "search": "/IMDB Redesign/S8.png",
      "details": "/IMDB Redesign/S9.png"
    }
  }
};

export const projectKeys = ["vactives", "franchise212", "goldera", "smartmeet", "wecare", "hmz", "imdb"];

projectKeys.forEach((id, index) => { projects[id].num = String(index + 1).padStart(2, '0'); });

// Latest shipped client work leads the selected projects.
export const flagshipProjects = projectKeys.slice(0, 5).map(id => projects[id]);

// Secondary Extended Work
export const secondaryProjects = [
  projects.hmz,
  projects.imdb
];
