import json
import os

diary_schedule = [
    # Week 1
    {
        "id": "2026-06-25",
        "dayNum": 1,
        "title": "A New Chapter Begins 🚀",
        "summary": "First day at StayChat AI! Transitioning from learning web fundamentals in college to building production software for the hospitality industry.",
        "week": 1,
        "category": "Onboarding",
        "portal": "StayChat AI",
        "tags": ["Onboarding", "TR-103", "Career", "StayChat AI"],
        "isFeatured": True,
        "images": ["/assets/college_logo.png"],
        "sod": [
            "Complete company onboarding and environment orientations",
            "Understand the scope of TR-103 training and product deliverables",
            "Meet the senior developer and review expectations"
        ],
        "challenges": [
            "Understanding the shift in mindset required when working on an enterprise SaaS codebase compared to personal college projects where shortcuts don't have real consequences."
        ],
        "learned": [
            "Production software engineering is 40% writing code and 60% understanding architecture, data flow, and product constraints.",
            "StayChat AI's dual-portal architecture: The internal Agent Login Portal and the customer-facing Main Portal."
        ],
        "timeSpent": ["9:30 AM — 6:00 PM (Orientation, codebase access setup, reading documentation)"],
        "eod": [
            "Repository access granted on GitHub",
            "Initial setup walkthrough completed with team mentor",
            "Clear understanding of the next 4 weeks of training"
        ],
        "experience": [
            "Pehele din thoda nervous tha, but the team welcomed me warmly! Seeing a real tech startup environment where code touches actual hotel operations was deeply inspiring. Kal se proper setup shuru!"
        ],
        "takeaway": "Real-world engineering starts with listening and understanding the domain before writing a single line of code."
    },
    {
        "id": "2026-06-26",
        "dayNum": 2,
        "title": "Two Portals, One Curious Developer",
        "summary": "Diving into the architectural difference between the hotel-facing Main Portal and the internal Agent Login Portal.",
        "week": 1,
        "category": "Architecture",
        "portal": "System Architecture",
        "tags": ["Architecture", "Agent Login", "Main Portal", "Multi-Tenant"],
        "isFeatured": False,
        "images": ["/assets/Agent-Login/dashboard.png"],
        "sod": [
            "Map out the data flow between StayChat-website and Agent-Login repositories",
            "Inspect user stories for hotel admins versus internal platform staff",
            "Understand why these two systems are decoupled"
        ],
        "challenges": [
            "Realizing that hotel managers should never see internal billing quotas, feature flags, or cross-hotel revenue metrics, which necessitated a completely isolated operations portal."
        ],
        "learned": [
            "Separation of Concerns: Decoupling internal operations from client-facing applications prevents accidental privilege escalation and reduces surface area for bugs.",
            "The Agent Login Portal handles platform maintainers, pricing tiers, and global metrics, while the Main Portal handles room rates, live guest chat, and WhatsApp automations."
        ],
        "timeSpent": ["10:00 AM — 6:30 PM (Architecture study, diagrams, schema notes)"],
        "eod": [
            "Documented high-level system boundary between the two portals",
            "Identified key API routes needed across both backends"
        ],
        "experience": [
            "Seeing both sides of a SaaS company made everything click. In college we usually build one monolith. Here, having an internal operations dashboard makes total sense. Maza aa raha hai!"
        ],
        "takeaway": "Decoupling internal operations from public clients is fundamental for multi-tenant SaaS safety."
    },
    {
        "id": "2026-06-27",
        "dayNum": 3,
        "title": "It Works on My Machine... Hopefully 💻",
        "summary": "Configuring local Python virtual environments, Vite dev servers, Docker containers, and environment variables.",
        "week": 1,
        "category": "DevOps & Setup",
        "portal": "Environment",
        "tags": ["Docker", "Vite", "Flask", "Python", "Local Setup"],
        "isFeatured": False,
        "images": [],
        "sod": [
            "Clone repositories: StayChat-Agent-Login-Frontend, Backend, and New-DB",
            "Configure Python 3 virtualenvs with requirements.txt",
            "Setup .env secrets for local MongoDB connection and CORS origins",
            "Spin up both frontend apps with Vite"
        ],
        "challenges": [
            "Encountering node version mismatches and python package conflicts. Apparently, installing dependencies is also an Olympic sport of patience! 😂"
        ],
        "learned": [
            "Using python-dotenv to isolate environment configurations cleanly between local development and production Docker containers.",
            "Vite's lightning-fast HMR compared to older Webpack setups."
        ],
        "timeSpent": ["9:45 AM — 6:15 PM (Environment debugging, virtualenv, dependency installation)"],
        "eod": [
            "Both backends running cleanly on localhost:8000 and localhost:5000",
            "Agent Login frontend running on localhost:5173",
            "First successful API ping response received from Flask"
        ],
        "experience": [
            "Jab terminal pe 'Healthy: Connected to StayChat database' print hua, alag hi sukoon mila! Half the battle in any software project is getting the local environment running smoothly."
        ],
        "takeaway": "Clean environment isolation and reproducible setups save days of debugging down the road."
    },
    {
        "id": "2026-06-28",
        "dayNum": 4,
        "title": "Understanding the Bigger Picture 🏨",
        "summary": "Sunday architectural reflection on hospitality workflows, guest journey lifecycles, and automated WhatsApp touchpoints.",
        "week": 1,
        "category": "Domain Knowledge",
        "portal": "Hospitality Domain",
        "tags": ["Domain", "Hospitality", "Guest Journey", "Reflections"],
        "isFeatured": False,
        "images": ["/assets/Main-Portal/chats.png"],
        "sod": [
            "Read domain documentation on hotel reservation lifecycles",
            "Understand check-in, in-stay amenity requests, and checkout feedback flows",
            "Review how WhatsApp AI bots interact with guest queries in real-time"
        ],
        "challenges": [
            "Understanding industry terminology like PMS (Property Management System), ADR (Average Daily Rate), RevPAR, and early/late checkout upsells."
        ],
        "learned": [
            "Hotels lose significant revenue when guest inquiries go unanswered after hours. StayChat AI solves this by automating instantaneous responses with AI personas.",
            "Upsells (early check-in, breakfast buffets, airport taxis) represent the highest-margin profit for hotels."
        ],
        "timeSpent": ["11:00 AM — 3:00 PM (Domain reading, note-taking, architectural synthesis)"],
        "eod": [
            "Created mental model of how hotel staff interact with guest data",
            "Ready to inspect database collections tomorrow with full domain context"
        ],
        "experience": [
            "Weekend reading helped me realize why features like 'EarlyLateCheckout' and 'LastMinutePromotion' exist. Good developers don't just write code; they understand why the client needs it."
        ],
        "takeaway": "Domain context transforms abstract API endpoints into real solutions that drive client business."
    },
    {
        "id": "2026-06-29",
        "dayNum": 5,
        "title": "MongoDB, We Meet Again 🍃",
        "summary": "Exploring the document collections: Hotels, Users, Hotel-Users, Wallet, and the new v4 flat schema plan.",
        "week": 1,
        "category": "Database",
        "portal": "MongoDB",
        "tags": ["MongoDB", "NoSQL", "Database Design", "Collections"],
        "isFeatured": False,
        "images": [],
        "sod": [
            "Inspect collections in StayChat database using MongoDB Compass",
            "Understand relationship between Hotels, Hotel-Users, and Wallet documents",
            "Review the proposed plans in New-DB for schema normalization"
        ],
        "challenges": [
            "Historical tech debt: Users were previously split between 'Users' (owners) and 'Hotel-Users' (staff), making cross-collection queries tedious."
        ],
        "learned": [
            "Document schema trade-offs: Embedding sub-documents offers fast reads but can cause document bloating; referencing via ObjectIds requires application-level joins.",
            "The proposed v4 flat schema plans to unify users under property_code indexes."
        ],
        "timeSpent": ["9:30 AM — 6:30 PM (MongoDB Compass analysis, queries, schema diagramming)"],
        "eod": [
            "Mapped all 12 key collections across StayChat database",
            "Wrote test Python scripts with PyMongo to query mock hotel records"
        ],
        "experience": [
            "Four collections walked into an API, and it was my responsibility to introduce them to each other! MongoDB Compass really helped visualize how data is structured."
        ],
        "takeaway": "In NoSQL, schema design is not non-existent; it is a conscious decision tailored to application query patterns."
    },
    {
        "id": "2026-06-30",
        "dayNum": 6,
        "title": "Who Are You? — Authentication Edition 🛡️",
        "summary": "Studying JWT session tokens, bcrypt password hashing, and custom authentication decorators in Flask.",
        "week": 1,
        "category": "Backend",
        "portal": "Agent Login",
        "tags": ["Auth", "JWT", "Flask", "bcrypt", "Security"],
        "isFeatured": False,
        "images": [],
        "sod": [
            "Read middleware/auth.py in StayChat-Agent-Login-Backend",
            "Inspect token verification logic, HTTP-only cookies, and session headers",
            "Trace login endpoint /api/v1/auth/login"
        ],
        "challenges": [
            "Understanding the security difference between storing auth tokens in localStorage (vulnerable to XSS) versus HttpOnly cookies (inaccessible to malicious scripts)."
        ],
        "learned": [
            "Python's functools.wraps is essential when creating custom decorators like @require_auth so Flask maintains route endpoint names.",
            "Flask's 'g' object provides thread-safe request context for injecting the current authenticated agent."
        ],
        "timeSpent": ["10:00 AM — 6:00 PM (Reading auth middleware, tracing decorator lifecycle)"],
        "eod": [
            "Understood login lifecycle from POST /login to token issuance",
            "Documented how g.current_agent becomes available in protected blueprints"
        ],
        "experience": [
            "Security is fascinating when you see it in production. In college tutorials people casually store JWTs in localStorage. Here, HttpOnly cookies and SameSite protection show real professional rigor."
        ],
        "takeaway": "Never leave authentication to client-side trust; the server must validate credentials on every request."
    },
    {
        "id": "2026-07-01",
        "dayNum": 7,
        "title": "One Week, A Different Perspective 🎯",
        "summary": "Completing Week 1: Git workflow review, team sync, and readiness to build the Agent Login frontend.",
        "week": 1,
        "category": "Weekly Review",
        "portal": "StayChat AI",
        "tags": ["Git", "GitHub", "Team Sync", "Retrospective"],
        "isFeatured": False,
        "images": [],
        "sod": [
            "Review Git branching policy (feature/agent-login-ui, pull requests, no direct pushes to master)",
            "Summarize Week 1 findings in technical diary notes",
            "Align with mentor on Week 2 UI component deliverables"
        ],
        "challenges": [
            "Learning to write clear, atomic commit messages rather than 'updated stuff' or 'fixed bug' lol."
        ],
        "learned": [
            "Git remembers everything — unfortunately including our mistakes if we don't branch carefully!",
            "Code reviews are not criticism; they are the fastest way to learn senior engineering practices."
        ],
        "timeSpent": ["9:30 AM — 5:30 PM (Weekly sync, Git branch setup, UI checklist creation)"],
        "eod": [
            "Week 1 objectives 100% completed",
            "Created feature branch for Agent Login UI components",
            "Drafted component hierarchy for Week 2"
        ],
        "experience": [
            "Pehla hafta nikal gaya aur lagta hai kitna kuch seekhne ko mila! Next week is all about building real frontend screens. Time to get my hands dirty with React and Tailwind!"
        ],
        "takeaway": "A disciplined Git workflow and clear team communication are what separate hobby projects from professional engineering."
    },
    # Week 2
    {
        "id": "2026-07-02",
        "dayNum": 8,
        "title": "Time to Actually Build Something 🛠️",
        "summary": "Building the main Agent Dashboard view with metric cards, recent activity feeds, and responsive navigation.",
        "week": 2,
        "category": "Frontend",
        "portal": "Agent Login",
        "tags": ["React", "Tailwind CSS", "Dashboard", "UI Design"],
        "isFeatured": False,
        "images": ["/assets/Agent-Login/dashboard.png"],
        "sod": [
            "Scaffold AgentDashboard.jsx in StayChat-Agent-Login-Frontend",
            "Implement top-level statistics cards (Active Hotels, Maintainers, Revenue, System Health)",
            "Build Recent Activities audit stream component"
        ],
        "challenges": [
            "Structuring responsive Tailwind grids that scale elegantly from mobile screens (320px) up to 2K monitors without layout breaks."
        ],
        "learned": [
            "Tailwind's grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 utility classes allow clean, media-query-free responsiveness.",
            "Creating visual hierarchy using subtle borders and typography weights rather than heavy drop shadows."
        ],
        "timeSpent": ["9:30 AM — 6:30 PM (Component coding, responsive styling, flexbox/grid adjustments)"],
        "eod": [
            "AgentDashboard.jsx rendered and tested on multiple viewport widths",
            "Integrated Lucide icons for visual consistency",
            "Committed initial dashboard view to feature branch"
        ],
        "experience": [
            "Building something that actually looks like a sleek SaaS product is such a high! Tailwind CSS makes styling so fast once you internalize the utility classes."
        ],
        "takeaway": "Good UI design is about restraint — generous whitespace, readable fonts, and consistent spacing."
    },
    {
        "id": "2026-07-03",
        "dayNum": 9,
        "title": "Write Once, Reuse Everywhere 🧩",
        "summary": "Developing reusable form inputs, custom select dropdowns, and confirmation modal dialogs.",
        "week": 2,
        "category": "Frontend Architecture",
        "portal": "Agent Login",
        "tags": ["Component Design", "React", "FormInput", "Modals"],
        "isFeatured": False,
        "images": [],
        "sod": [
            "Create components/common/FormInput.jsx with label, icon, and error props",
            "Build CustomSelect.jsx for consistent styling across browsers",
            "Implement ConfirmDialog.jsx for dangerous operations like account deletion"
        ],
        "challenges": [
            "Handling dropdown click-outside events cleanly with useEffect and event listeners to prevent open dropdowns from staying stuck."
        ],
        "learned": [
            "Prop design matters: Passing icon components as props allows flexible, polymorphic UI elements.",
            "Always clean up window event listeners in useEffect return functions to prevent memory leaks."
        ],
        "timeSpent": ["10:00 AM — 6:45 PM (Reusable component architecture, accessibility testing)"],
        "eod": [
            "FormInput, CustomSelect, and ConfirmDialog ready in components/common/",
            "Replaced scattered input tags across forms with unified components"
        ],
        "experience": [
            "Writing reusable components takes more thought upfront, but watching future forms come together in 10 lines of code feels like magic. Pure satisfaction!"
        ],
        "takeaway": "Investing time in solid primitive components pays compounding dividends across the entire application."
    },
    {
        "id": "2026-07-04",
        "dayNum": 10,
        "title": "Managing Hotels Without Owning One 🏨",
        "summary": "Building the Hotel Management directory and the hotel onboarding multi-step wizard.",
        "week": 2,
        "category": "Frontend",
        "portal": "Agent Login",
        "tags": ["Hotel Management", "Onboarding", "React", "Table UI"],
        "isFeatured": False,
        "images": ["/assets/Agent-Login/hotel_management.png", "/assets/Agent-Login/onboarding.png"],
        "sod": [
            "Build HotelManagement.jsx directory view with search and property status badges",
            "Develop Onboarding.jsx multi-step wizard for provisioning new properties",
            "Connect mock hotel state and pagination controls"
        ],
        "challenges": [
            "Designing a table that doesn't feel cramped when displaying property codes, active plans, owners, and actions simultaneously."
        ],
        "learned": [
            "Using table-fixed with proportional column widths (e.g. w-[30%], w-[20%]) prevents annoying horizontal jumps when data changes.",
            "Step wizards benefit from explicit active/completed step state machines."
        ],
        "timeSpent": ["9:45 AM — 6:30 PM (HotelManagement and Onboarding UI development)"],
        "eod": [
            "HotelManagement.jsx and Onboarding.jsx fully styled and functional",
            "Tested status badge transitions and search filtering"
        ],
        "experience": [
            "The onboarding wizard looks so crisp! Seeing the step indicators turn green as you advance through hotel setup makes the software feel real."
        ],
        "takeaway": "Complex workflows become effortless for users when broken down into guided, progressive steps."
    },
    {
        "id": "2026-07-05",
        "dayNum": 11,
        "title": "Users, Users and More Users 👥",
        "summary": "Sunday engineering session: Building the hierarchical System User Management view.",
        "week": 2,
        "category": "Frontend",
        "portal": "Agent Login",
        "tags": ["User Management", "React", "Accordion", "State"],
        "isFeatured": False,
        "images": ["/assets/Agent-Login/users_management.png"],
        "sod": [
            "Build UserManagement.jsx with expandable hotel cards",
            "Render nested user rows showing hotel staff roles (Admin, Staff, Manager)",
            "Add wallet balance preview and active subscription badge per hotel"
        ],
        "challenges": [
            "Managing accordion expansion state without causing full list re-renders when toggling a single hotel card."
        ],
        "learned": [
            "Keeping expanded IDs in a Set or Map allows O(1) toggle checks rather than mutating deep nested objects.",
            "Avatar initials generator helper function for clean user badges."
        ],
        "timeSpent": ["11:30 AM — 4:30 PM (Component development, nested list styling)"],
        "eod": [
            "UserManagement.jsx completed with expandable hotel sections",
            "Integrated user status toggle buttons with visual indicators"
        ],
        "experience": [
            "Sunday coding session was super productive. Listening to lo-fi beats while building nested UI cards is my favorite developer therapy."
        ],
        "takeaway": "Hierarchical data requires intuitive visual nesting so users never lose context of which entity owns what."
    },
    {
        "id": "2026-07-06",
        "dayNum": 12,
        "title": "Not Every Button Is for Everyone 🔒",
        "summary": "Developing AdminAccess.jsx with role-aware action controls and maintainer guard screens.",
        "week": 2,
        "category": "Frontend & Security",
        "portal": "Agent Login",
        "tags": ["AdminAccess", "Role-Aware UI", "Security", "Guards"],
        "isFeatured": False,
        "images": ["/assets/Agent-Login/admin_access.png"],
        "sod": [
            "Create AdminAccess.jsx for managing platform admins and maintainers",
            "Implement Access Restricted guard screen for Level 1 Maintainers",
            "Add Add Team Member modal with form validation"
        ],
        "challenges": [
            "Ensuring that action buttons (toggle status, delete) are visibly disabled if the logged-in user does not have sufficient hierarchy privilege."
        ],
        "learned": [
            "Hiding elements in UI is good UX, but disabling them with explanatory tooltips teaches users about platform permission boundaries.",
            "Using useMemo for instant client-side filtering across username, email, role, and active status."
        ],
        "timeSpent": ["9:30 AM — 7:00 PM (AdminAccess.jsx, modals, validation, hierarchy checks)"],
        "eod": [
            "AdminAccess.jsx complete (960 lines of clean, structured React code)",
            "Role badges configured with distinct colors for Master Admin, Co-Admin, and Maintainer"
        ],
        "experience": [
            "This view is the crown jewel of the Agent Login frontend. Seeing the role badges and permission tooltips work seamlessly is so satisfying!"
        ],
        "takeaway": "Client-side permission awareness prevents user frustration before requests ever reach the server."
    },
    {
        "id": "2026-07-07",
        "dayNum": 13,
        "title": "The Business Side of Code 💳",
        "summary": "Building Billing, CRM, and Pricing Plan interfaces for the operations team.",
        "week": 2,
        "category": "Frontend",
        "portal": "Agent Login",
        "tags": ["Billing", "CRM", "Pricing Plans", "SaaS Business"],
        "isFeatured": False,
        "images": ["/assets/Agent-Login/billing_crm.png", "/assets/Agent-Login/pricing_plans.png"],
        "sod": [
            "Build BillingCRM.jsx with Subscriptions, AutoReminders, and PaymentCharts tabs",
            "Develop PricingPlans.jsx for configuring tier fees and feature quotas",
            "Connect status filters and modal reminder triggers"
        ],
        "challenges": [
            "Presenting financial subscription metrics and renewal statuses cleanly without overwhelming the operations viewer."
        ],
        "learned": [
            "SaaS business metrics: MRR (Monthly Recurring Revenue), churn alerts, and subscription tier distributions.",
            "Creating responsive tabular data with quick action drawers for setting reminders."
        ],
        "timeSpent": ["10:00 AM — 6:30 PM (Billing, CRM, and PricingPlans views)"],
        "eod": [
            "BillingCRM.jsx and PricingPlans.jsx completed and integrated into AgentLayout",
            "All navigation links tested in AgentSidebar"
        ],
        "experience": [
            "Coding payment charts and reminder modals gives you a real appreciation of SaaS economics. Engineering and business work hand in hand."
        ],
        "takeaway": "Software exists to serve business outcomes; building clear operational dashboards empowers teams to act quickly."
    },
    {
        "id": "2026-07-08",
        "dayNum": 14,
        "title": "Dark Mode Is Not Just a Black Background 🌙",
        "summary": "Implementing the global ThemeContext system, local storage persistence, and dark/light mode consistency.",
        "week": 2,
        "category": "Frontend Architecture",
        "portal": "Agent Login",
        "tags": ["ThemeContext", "Dark Mode", "Tailwind CSS", "UX"],
        "isFeatured": False,
        "images": ["/assets/Agent-Login/platform_settings.png"],
        "sod": [
            "Build ThemeContext.jsx with React Context API and localStorage sync",
            "Add ThemeToggleSwitch.jsx in the Header component",
            "Audit all Agent Login components for text contrast in both light and dark themes"
        ],
        "challenges": [
            "Changing the background to dark was the easy part. Then came the invisible black text on dark cards! 😭 Had to systematically apply text-slate-900 dark:text-slate-100 everywhere."
        ],
        "learned": [
            "Tailwind's class-based dark mode (document.documentElement.classList.add('dark')) provides instant, zero-reload theme switching.",
            "Defining balanced color tokens (e.g. slate-50/white for light, #07070A/#0E0E16 for dark) creates a cohesive editorial feel."
        ],
        "timeSpent": ["9:30 AM — 6:30 PM (ThemeContext creation, component-wide theme audit)"],
        "eod": [
            "100% dark mode coverage across all Agent Login views",
            "Theme preference persists reliably across browser refreshes",
            "Week 2 frontend milestone successfully achieved!"
        ],
        "experience": [
            "Switching between light and dark mode and seeing every single border, card, and modal respond flawlessly feels incredible. Frontend milestone complete!"
        ],
        "takeaway": "A professional dark theme requires deliberate attention to text contrast, subtle borders, and surface depths."
    },
    # Week 3
    {
        "id": "2026-07-09",
        "dayNum": 15,
        "title": "Flask, But This Time at Scale 🐍",
        "summary": "Beginning Week 3: Transitioning to backend engineering with Flask Application Factory and Blueprint architecture.",
        "week": 3,
        "category": "Backend",
        "portal": "Agent Login Backend",
        "tags": ["Flask", "Blueprints", "App Factory", "Python"],
        "isFeatured": False,
        "images": [],
        "sod": [
            "Study app.py in StayChat-Agent-Login-Backend",
            "Inspect create_app() factory pattern and Blueprint registration",
            "Setup logging handlers and dynamic CORS resource definitions"
        ],
        "challenges": [
            "Avoiding circular import traps when blueprints need database connections and current_app contexts."
        ],
        "learned": [
            "The Application Factory pattern allows creating multiple app instances for testing and avoids global state pollution.",
            "Registering blueprints with url_prefix='/api/v1/...' cleanly scopes routing domains."
        ],
        "timeSpent": ["9:30 AM — 6:30 PM (Flask architecture review, blueprint refactoring)"],
        "eod": [
            "Understood backend directory layout: auth, dashboard, hotels, admin, billing blueprints",
            "Verified health check endpoint /api/v1/health returning database ping"
        ],
        "experience": [
            "Moving to Python Flask after a week of React is refreshing! Flask blueprints are so clean when structured properly. Time to build the real security logic tomorrow."
        ],
        "takeaway": "Modular backend design keeps enterprise APIs testable, maintainable, and easy to navigate."
    },
    {
        "id": "2026-07-10",
        "dayNum": 16,
        "title": "Not Everyone Gets the Admin Button 🔐",
        "summary": "Designing and implementing the three-tier Role-Based Access Control hierarchy in admin_accessAgent.py.",
        "week": 3,
        "category": "Backend & Security",
        "portal": "Agent Login Backend",
        "tags": ["RBAC", "Security", "Flask", "Hierarchy", "admin_accessAgent"],
        "isFeatured": True,
        "images": ["/assets/Agent-Login/admin_access.png"],
        "sod": [
            "Define numerical hierarchy levels: Admin (3), Co-Admin (2), Maintainer (1)",
            "Implement get_role_level() helper and hierarchy comparison logic",
            "Build GET /api/v1/admin/get-admins with Maintainer blocking (403)",
            "Build POST /api/v1/admin/create-admin with single Master Admin constraint"
        ],
        "challenges": [
            "The core challenge: Hiding a button on the frontend secures nothing! Someone can make curl or postman requests directly. The backend must independently enforce hierarchy weight: caller level must strictly exceed target level."
        ],
        "learned": [
            "RBAC is not a boolean check (isAdmin?); it is a relational hierarchy check ($L_{actor} > L_{target}$).",
            "A Co-Admin can create Maintainers, but cannot create another Co-Admin or modify the Master Admin."
        ],
        "timeSpent": ["9:30 AM — 7:15 PM (RBAC logic implementation, edge-case testing with Postman)"],
        "eod": [
            "Core RBAC endpoints implemented and tested in admin_accessAgent.py",
            "403 Forbidden returned reliably when lower roles attempt unauthorized operations",
            "Master Admin uniqueness strictly enforced"
        ],
        "experience": [
            "Everyone wants admin access, but unfortunately for them, the backend has trust issues! 😂 One thing this work made me appreciate is the difference between making a feature work and making it secure."
        ],
        "takeaway": "Authorization must always be enforced at the server layer regardless of frontend presentation."
    },
    {
        "id": "2026-07-11",
        "dayNum": 17,
        "title": "Passwords Are Not Plain Text 🔑",
        "summary": "Integrating bcrypt salt hashing, input sanitization, and account provisioning logic.",
        "week": 3,
        "category": "Backend & Security",
        "portal": "Agent Login Backend",
        "tags": ["bcrypt", "Hashing", "Security", "Python"],
        "isFeatured": False,
        "images": [],
        "sod": [
            "Implement bcrypt.gensalt() password hashing in create_portal_admin()",
            "Ensure password hashes are never returned in JSON projection queries ({\"password\": 0})",
            "Add duplicate email and username validation before insertion"
        ],
        "challenges": [
            "Ensuring UTF-8 byte encoding and decoding when working with bcrypt in Python without string type errors."
        ],
        "learned": [
            "Salting prevents rainbow table attacks by appending unique random bytes to each password hash before computation.",
            "Projections in PyMongo: Never return password hashes in client response payloads, even if hashed."
        ],
        "timeSpent": ["10:00 AM — 6:00 PM (Bcrypt integration, projection testing, unit verification)"],
        "eod": [
            "Bcrypt hashing verified on new account creations",
            "Projections verified to exclude sensitive fields across all GET endpoints"
        ],
        "experience": [
            "Writing clean password hashing code feels like putting real lock and key on a vault. Solid engineering practice in action."
        ],
        "takeaway": "Treat user credentials with extreme care: hash with salt, sanitize inputs, and never project secrets."
    },
    {
        "id": "2026-07-12",
        "dayNum": 18,
        "title": "The Button Said Yes, the Server Said No ⚡",
        "summary": "Sunday deep-dive: Solving the optimistic UI update challenge and graceful rollback on network error.",
        "week": 3,
        "category": "Full Stack",
        "portal": "Agent Login",
        "tags": ["Optimistic UI", "Rollback", "State Management", "UX"],
        "isFeatured": False,
        "images": [],
        "sod": [
            "Analyze status toggle latency between frontend switch and Flask endpoint",
            "Implement optimistic UI update in AdminAccess.jsx",
            "Build rollback logic if the PATCH request returns 403 or network failure"
        ],
        "challenges": [
            "Preventing visual layout jitter during fast status switches while keeping state in sync with server truth if an error occurs."
        ],
        "learned": [
            "Optimistic UI pattern: Update local React state immediately, fire asynchronous fetch in background, catch error and revert state to previous snapshot if rejected.",
            "Fixed-width table containers prevent row jitter during state transitions."
        ],
        "timeSpent": ["11:00 AM — 4:00 PM (Optimistic update implementation, edge case testing)"],
        "eod": [
            "Smooth, instantaneous toggle switch interaction verified",
            "Rollback mechanism successfully tested by simulating server 403 errors"
        ],
        "experience": [
            "Optimistic UI makes an app feel like it's running locally at 120 FPS. When done with proper rollback, it's the gold standard of modern frontend UX."
        ],
        "takeaway": "Optimistic updates deliver elite user experience when backed by bulletproof error rollback."
    },
    {
        "id": "2026-07-13",
        "dayNum": 19,
        "title": "Every Action Leaves a Footprint 📝",
        "summary": "Building automated administrative audit logging into the RecentActivities MongoDB collection.",
        "week": 3,
        "category": "Backend",
        "portal": "Agent Login Backend",
        "tags": ["Audit Logs", "MongoDB", "Activity Tracking", "Compliance"],
        "isFeatured": False,
        "images": [],
        "sod": [
            "Write log_activity() helper in admin_accessAgent.py",
            "Hook audit logs into account creation, status toggle, and account deletion",
            "Store timestamp, display_time, actor username, and event description"
        ],
        "challenges": [
            "Ensuring audit logging errors never crash the primary business operation (wrapping logging in safe try/except)."
        ],
        "learned": [
            "Audit trails are non-negotiable in multi-admin systems: If a team member is disabled, you must know who toggled it and when.",
            "Using timezone-aware datetime.now(timezone.utc) prevents UTC vs local time confusion."
        ],
        "timeSpent": ["9:45 AM — 6:15 PM (Audit logger helper, blueprint hooks, testing)"],
        "eod": [
            "RecentActivities collection populating automatically on all admin actions",
            "Agent Dashboard activity feed displaying live operational audit events"
        ],
        "experience": [
            "Watching the Recent Activities feed on the dashboard light up whenever an admin action happens makes the whole system feel alive."
        ],
        "takeaway": "In enterprise systems, every mutation must be auditable, traceable, and timestamped."
    },
    {
        "id": "2026-07-14",
        "dayNum": 20,
        "title": "Four Collections, One Response 🔄",
        "summary": "Engineering the multi-collection MongoDB data aggregation endpoint in user_managementAgent.py.",
        "week": 3,
        "category": "Backend & Database",
        "portal": "Agent Login Backend",
        "tags": ["Data Aggregation", "MongoDB", "Python", "Performance"],
        "isFeatured": False,
        "images": ["/assets/Agent-Login/users_management.png"],
        "sod": [
            "Write GET /api/v1/users/system-users in user_managementAgent.py",
            "Aggregate documents from Hotels, Wallet, Hotel-Users, and Users collections",
            "Deduplicate hotel IDs and map staff users under parent hotel objects"
        ],
        "challenges": [
            "In MongoDB, joining data across four collections without a SQL relational foreign key requires careful application-level mapping to avoid O(N*M) performance bottlenecks."
        ],
        "learned": [
            "Using dictionary lookups (admin_map = {u['UserID']: u for u in all_main_users}) reduces O(N) linear scans to O(1) hash table lookups.",
            "Cross-collection mutations: Finding whether a user ID belongs to Users or Hotel-Users dynamically."
        ],
        "timeSpent": ["9:30 AM — 6:45 PM (Aggregation algorithm, dictionary indexing, JSON structure optimization)"],
        "eod": [
            "/system-users endpoint delivering complete hierarchical data in ~80ms",
            "UserManagement.jsx frontend hooked to live backend response"
        ],
        "experience": [
            "Solving the multi-collection aggregation problem felt like solving a great algorithmic puzzle. Code ran fast, memory was clean, team was happy!"
        ],
        "takeaway": "Smart in-memory data structures (like hash maps) turn sluggish database aggregations into blazingly fast responses."
    },
    {
        "id": "2026-07-15",
        "dayNum": 21,
        "title": "Features Without Another Deployment 🚀",
        "summary": "Building Cost Intelligence, Feature Gating, and Platform Settings backend blueprints.",
        "week": 3,
        "category": "Backend",
        "portal": "Agent Login Backend",
        "tags": ["Feature Gates", "Cost Intelligence", "Platform Settings", "Blueprints"],
        "isFeatured": False,
        "images": ["/assets/Agent-Login/cost_intelligence.png", "/assets/Agent-Login/feature_gates_1.png"],
        "sod": [
            "Implement Feature_GateAgent.py for per-hotel feature flag management",
            "Build Cost_IntelligenceAgent.py for tracking LLM token and WhatsApp API costs",
            "Develop Platform_SettingsAgent.py for platform environment parameters"
        ],
        "challenges": [
            "Designing feature gates that allow enabling experimental tools (like voice AI) for pilot hotels without modifying code or redeploying servers."
        ],
        "learned": [
            "Feature flags decouple code deployment from feature release.",
            "Cost intelligence: Tracking operational costs per property is how SaaS startups protect their margins."
        ],
        "timeSpent": ["9:30 AM — 6:30 PM (Feature gate endpoints, cost calculation logic)"],
        "eod": [
            "All Agent Login backend blueprints registered and tested",
            "Week 3 backend and RBAC milestones successfully completed!"
        ],
        "experience": [
            "Completed Week 3 with flying colors! From RBAC to multi-collection aggregation to feature gating, the Agent Login backend is now fully operational."
        ],
        "takeaway": "Dynamic feature gating gives operations teams immense agility without risking production stability."
    },
    # Week 4
    {
        "id": "2026-07-16",
        "dayNum": 22,
        "title": "A New Portal, Familiar Problems 🌐",
        "summary": "Beginning Week 4: Contributing to the StayChat Main Portal backend in routes/user_routes.py.",
        "week": 4,
        "category": "Backend",
        "portal": "StayChat Main Portal",
        "tags": ["Main Portal", "user_routes", "Staff Registration", "Flask"],
        "isFeatured": False,
        "images": ["/assets/Main-Portal/dashboard.png"],
        "sod": [
            "Inspect routes/user_routes.py in StayChat-Backend",
            "Implement POST /users/register for hotel admins to add staff members",
            "Generate unique 6-digit user_id and hash passwords with bcrypt",
            "Implement PATCH /users/update-permissions and PATCH /users/toggle-status"
        ],
        "challenges": [
            "Adapting to the new v4 flat schema (web_db.users) where hotel staff and owners share a unified collection indexed by property_code."
        ],
        "learned": [
            "Random unique ID generation with collision check loops: while True: user_id = str(random.randint(100000, 999999))...",
            "Using PyMongo's ReturnDocument.AFTER to immediately return the updated document in one atomic query."
        ],
        "timeSpent": ["9:30 AM — 6:45 PM (Main portal user routes, registration logic, testing)"],
        "eod": [
            "Staff registration, permission updates, and online/offline toggle endpoints verified",
            "Integrated check_auth() middleware across all user management routes"
        ],
        "experience": [
            "Working on the Main Portal feels great because this is the code that hotel staff actually interact with every day. Clean code, clean APIs!"
        ],
        "takeaway": "Atomic database operations (find_one_and_update) prevent race conditions in user profile mutations."
    },
    {
        "id": "2026-07-17",
        "dayNum": 23,
        "title": "What Plan Are You On? 📦",
        "summary": "Building the subscription plan retrieval API in routes/subscription_plan_routes.py.",
        "week": 4,
        "category": "Backend",
        "portal": "StayChat Main Portal",
        "tags": ["Subscription API", "Pricing Plans", "Flask", "Entitlements"],
        "isFeatured": False,
        "images": [],
        "sod": [
            "Author GET /subscription/current in routes/subscription_plan_routes.py",
            "Extract active plan_id from request.hotels_subscription_plan context",
            "Query Hotel_Pricing_Plans in staychat_db and return template plan details"
        ],
        "challenges": [
            "Ensuring graceful fallback when a hotel is on a custom trial or has no explicit plan document attached."
        ],
        "learned": [
            "Projection sanitization: Stripping internal metadata (is_default, is_active, sort_order) before delivering plan details to the frontend.",
            "Client-side entitlement gates rely on this endpoint to lock or unlock navigation tabs."
        ],
        "timeSpent": ["10:00 AM — 5:45 PM (Subscription route authoring, edge case validation)"],
        "eod": [
            "/subscription/current returning accurate plan templates",
            "Frontend can now dynamically adapt UI based on Basic, Pro, or Enterprise tiers"
        ],
        "experience": [
            "Simple, clean endpoint that solves a massive product need. Feature gating on the client starts with knowing the active subscription."
        ],
        "takeaway": "Clean API contracts keep frontend feature gates decoupled from complex backend billing logic."
    },
    {
        "id": "2026-07-18",
        "dayNum": 24,
        "title": "Goodbye, Twenty useStates 👋",
        "summary": "Refactoring scattered form state across Login, Signup, and EditProfile using React Hook Form.",
        "week": 4,
        "category": "Frontend Architecture",
        "portal": "StayChat Main Portal",
        "tags": ["React Hook Form", "Forms", "Validation", "Performance"],
        "isFeatured": True,
        "images": [],
        "sod": [
            "Audit existing form inputs in Login.jsx, Signup.jsx, and EditProfile.jsx",
            "Replace useState-per-field with useForm() from react-hook-form",
            "Implement declarative validation rules (required, email regex, minLength)",
            "Connect formState.errors for clean inline error messaging"
        ],
        "challenges": [
            "My relationship with unnecessary useState variables is officially over! 😂 Tracking 15 form fields with separate states was causing the entire component to re-render on every single keystroke."
        ],
        "learned": [
            "React Hook Form uses uncontrolled inputs under the hood via refs, completely isolating input state and preventing wasteful component re-renders.",
            "The register API makes form fields declarative and drastically reduces boilerplate code."
        ],
        "timeSpent": ["9:30 AM — 6:30 PM (Form refactoring, regex validation, performance profiling)"],
        "eod": [
            "Login, Signup, and EditProfile refactored with React Hook Form",
            "Eliminated 30+ redundant useState hooks",
            "Zero typing lag on slower client devices"
        ],
        "experience": [
            "The difference in performance is night and day! Seeing clean validation errors appear instantly without lag made me realize why senior devs love React Hook Form."
        ],
        "takeaway": "Choose tools that work with the DOM's native strengths rather than fighting against React's render cycle."
    },
    {
        "id": "2026-07-19",
        "dayNum": 25,
        "title": "Promotions Are More Complicated Than Discounts 🏷️",
        "summary": "Sunday UI session: Contributing to the Control Centre promotion creation forms and upsell modules.",
        "week": 4,
        "category": "Frontend",
        "portal": "StayChat Main Portal",
        "tags": ["Control Centre", "Promotions", "Upsells", "React"],
        "isFeatured": False,
        "images": ["/assets/Main-Portal/leads_and_enquries.png"],
        "sod": [
            "Inspect src/components/controlCenter/promotion/ modules",
            "Contribute to multi-step promotion forms: EarlyBird, LastMinute, LongStay, Coupon",
            "Handle dynamic conditional fields based on promotion type"
        ],
        "challenges": [
            "Handling date range pickers and blackout date restrictions that must be validated to prevent hotels from offering discounts during peak sold-out weekends."
        ],
        "learned": [
            "Hotel promotion logic is intricate: A 'LastMinutePromotion' requires advance hour triggers, while an 'EarlyBirdPromotion' requires booking window constraints.",
            "Modular promotion sub-components keep complex conditional logic maintainable."
        ],
        "timeSpent": ["11:00 AM — 5:00 PM (Control centre forms, promotion type UI testing)"],
        "eod": [
            "Promotion creation drawer forms responsive and validated",
            "Integrated blackout date selector component"
        ],
        "experience": [
            "Building promotion engines shows you how hospitality revenue managers think. It's not just 10% off; it's about stimulating demand when rooms would otherwise sit empty."
        ],
        "takeaway": "Enterprise business rules often require flexible, conditional form architectures."
    },
    {
        "id": "2026-07-20",
        "dayNum": 26,
        "title": "Rooms, Rates and Restrictions 📊",
        "summary": "Working on the Rates and Inventory management interfaces and rate threshold protection.",
        "week": 4,
        "category": "Frontend",
        "portal": "StayChat Main Portal",
        "tags": ["Rates & Inventory", "Calendar", "Bulk Updates", "Hospitality"],
        "isFeatured": False,
        "images": ["/assets/Main-Portal/rates_and_inventory.png"],
        "sod": [
            "Inspect src/components/rates/ManageRatesAndInventory.jsx",
            "Work on BulkUpdateRates, BulkUpdateInventory, and BulkUpdateRestrictions drawers",
            "Implement RateThresholdProtection guardrails against accidental pricing typos"
        ],
        "challenges": [
            "Preventing hotel managers from accidentally entering 500 INR instead of 5000 INR for a luxury suite, which could cause massive operational losses."
        ],
        "learned": [
            "Guardrail patterns: RateThresholdProtection sets hard minimum and maximum bounds with warning confirmation prompts before applying bulk rate updates.",
            "Calendar grid layouts require precise cell alignment and sticky room type headers."
        ],
        "timeSpent": ["9:30 AM — 7:00 PM (Rates grid components, bulk update drawers, threshold guards)"],
        "eod": [
            "Bulk update drawers and rate protection guards functioning smoothly",
            "Rates and Inventory calendar verified across screen sizes"
        ],
        "experience": [
            "Working on the rates matrix is intense because a pricing bug in production could cost real money. Putting safety thresholds in place felt genuinely impactful."
        ],
        "takeaway": "Defensive UI design protects users from costly human errors in high-stakes operational workflows."
    },
    {
        "id": "2026-07-21",
        "dayNum": 27,
        "title": "Dark Mode Strikes Again 🌗",
        "summary": "Extending ThemeContext across the Main Portal: Chat backgrounds, Rates calendar, and Control Centre.",
        "week": 4,
        "category": "Frontend",
        "portal": "StayChat Main Portal",
        "tags": ["Dark Mode", "ThemeContext", "Tailwind CSS", "UI Polish"],
        "isFeatured": False,
        "images": ["/assets/Main-Portal/chats.png", "/assets/Main-Portal/rates_and_inventory.png"],
        "sod": [
            "Audit Main Portal components for theme switching compliance",
            "Configure distinct chat wallpaper backgrounds: chatLightBackground.jpeg vs chatDarkBackground.jpeg",
            "Standardize modal backdrops and drawer styling in dark mode"
        ],
        "challenges": [
            "Ensuring calendar grid borders and table cells in ManageRatesAndInventory remain crisp and readable without high-contrast eye fatigue."
        ],
        "learned": [
            "Dynamic asset swapping based on theme: Using isDark boolean to conditionally switch background images in chat containers.",
            "Consistency is king: Maintaining identical padding, typography, and border radiuses across both themes."
        ],
        "timeSpent": ["10:00 AM — 6:15 PM (Main portal theme audit, asset switching, contrast tuning)"],
        "eod": [
            "All major Main Portal views tested and verified in dark and light modes",
            "Chat inbox, Rates matrix, and Control Centre visually polished"
        ],
        "experience": [
            "Dark mode with the custom chat background looks stunning! It gives the product that premium, modern feel that hoteliers love."
        ],
        "takeaway": "Delightful software pays attention to aesthetic details that make everyday work feel effortless."
    },
    {
        "id": "2026-07-22",
        "dayNum": 28,
        "title": "A Database Is More Than a Collection 📐",
        "summary": "Participating in database schema design discussions for the new v4 flat database architecture.",
        "week": 4,
        "category": "Database Design",
        "portal": "System Architecture",
        "tags": ["Database Design", "Schema v4", "System Design", "MongoDB"],
        "isFeatured": True,
        "images": [],
        "sod": [
            "Review proposed plans in official-repositories/New-DB/plans/",
            "Participate in senior developer discussion on migrating from legacy collections to flat schema",
            "Document schema decisions: unified users collection, decoupled pricing plans, isolated wallet ledger"
        ],
        "challenges": [
            "Evaluating migration complexity: How to restructure live user documents without causing downtime for onboarded hotel properties."
        ],
        "learned": [
            "Unifying users under a single collection indexed by property_code removes duplicate code paths and speeds up queries.",
            "Decoupling pricing plan templates (Hotel_Pricing_Plans) from individual hotel subscriptions ensures plan price adjustments don't retroactively mutate historical contracts.",
            "Schema design is fundamentally a business decision as much as a technical one."
        ],
        "timeSpent": ["9:30 AM — 6:30 PM (Design review, schema notes documentation, query benchmarks)"],
        "eod": [
            "Documented v4 database architecture specifications",
            "Synthesized schema design decisions for internship report",
            "Week 4 technical deliverables complete!"
        ],
        "experience": [
            "Sitting in on architecture discussions and seeing how senior engineers think about data modeling was one of the biggest highlights of my entire internship. Truly inspiring."
        ],
        "takeaway": "Great software architecture is built on thoughtful data models that anticipate business evolution."
    },
    # Closing Days
    {
        "id": "2026-07-23",
        "dayNum": 29,
        "title": "Frontend Meets Backend 🤝",
        "summary": "End-to-end integration testing, CORS debugging, and payload contract validation between React and Flask.",
        "week": 5,
        "category": "Integration & Testing",
        "portal": "Full Stack",
        "tags": ["Integration", "CORS", "Testing", "Full Stack"],
        "isFeatured": False,
        "images": ["/assets/Agent-Login/dashboard.png"],
        "sod": [
            "Run full-system integration tests between Agent Login Frontend and Backend",
            "Verify all CRUD routes: admin creation, status toggle, hotel search, billing rems",
            "Verify CORS headers with credentials support across ports 5173 and 8000"
        ],
        "challenges": [
            "Resolving pre-flight OPTIONS request handling in Flask CORS when custom Authorization and Content-Type headers are passed."
        ],
        "learned": [
            "CORS preflight requests (OPTIONS status 204) must be handled gracefully by Flask before POST/PATCH payloads are parsed.",
            "End-to-end testing catches the subtle mismatches between camelCase frontend JSON and snake_case Python keys."
        ],
        "timeSpent": ["9:30 AM — 6:00 PM (E2E testing, Postman test collections, CORS resolution)"],
        "eod": [
            "All Agent Login and Main Portal endpoints tested end-to-end",
            "Zero preflight CORS errors",
            "Clean network tab across all major workflows"
        ],
        "experience": [
            "When frontend and backend talk to each other without a single red line in the console... that's pure developer bliss. We're almost at the finish line!"
        ],
        "takeaway": "Integration testing is where theory meets reality; never declare a feature finished until end-to-end flow is verified."
    },
    {
        "id": "2026-07-24",
        "dayNum": 30,
        "title": "The Last Round of Debugging 🔍",
        "summary": "Code cleanup, PR reviews, documentation finalization, and preparing the TR-103 training submission.",
        "week": 5,
        "category": "Code Quality",
        "portal": "StayChat AI",
        "tags": ["Code Review", "Clean Code", "PR", "TR-103", "Documentation"],
        "isFeatured": False,
        "images": [],
        "sod": [
            "Run linter checks and eliminate unused imports across React components",
            "Clean up console.logs and temporary debugging print statements in Python files",
            "Submit final feature branch pull requests for senior developer review",
            "Review TR-103 internship documentation and daily diary entries"
        ],
        "challenges": [
            "Resisting the urge to add 'just one more feature' and focusing on polish, stability, and thorough documentation."
        ],
        "learned": [
            "Clean code is not code that has clever tricks; clean code is code that the next engineer can read and understand without a headache.",
            "Documenting what you built is just as important as building it."
        ],
        "timeSpent": ["9:30 AM — 5:30 PM (Code review, linting, PR merging, report proofreading)"],
        "eod": [
            "All PRs reviewed and merged cleanly",
            "Documentation finalized and verified against college TR-103 syllabus",
            "Ready for the final sign-off tomorrow"
        ],
        "experience": [
            "Maza aaya... eventually, after every single error disappeared! Reviewing everything I accomplished in these 30 days feels surreal. Huge growth from Day 1."
        ],
        "takeaway": "Professional engineers take pride in clean documentation and disciplined code cleanliness."
    },
    {
        "id": "2026-07-25",
        "dayNum": 31,
        "title": "Signing Off, But Not Stopping ❤️",
        "summary": "Final internship day: Gratitude, reflections on my growth from trainee to full-stack developer, and future horizons.",
        "week": 5,
        "category": "Milestone & Reflections",
        "portal": "StayChat AI",
        "tags": ["Milestone", "Gratitude", "Conclusion", "Growth", "Future"],
        "isFeatured": True,
        "images": ["/assets/Arshdeep_Anand_Internship_Completion_Certificate.jpg"],
        "sod": [
            "Final demo of completed Agent Login features to the engineering team",
            "Collect internship completion certificate from StayChat AI leadership",
            "Express gratitude to mentors, colleagues, and college faculty",
            "Write the final internship diary reflection"
        ],
        "challenges": [
            "Saying goodbye to a daily routine that taught me so much in such an intensive, exciting month!"
        ],
        "learned": [
            "One month at a real startup taught me more practical engineering than months of passive tutorial watching.",
            "I now understand the full lifecycle of a SaaS feature: From business requirement -> database schema -> Flask API & security -> React UI & state -> PR review & deployment.",
            "Confidence: Knowing that I can contribute meaningful, production-grade code to an active codebase."
        ],
        "timeSpent": ["10:00 AM — 4:30 PM (Final presentation, certificate handover, farewell sync)"],
        "eod": [
            "Internship officially completed with top commendations",
            "Internship Certificate awarded for Software Developer Intern role",
            "All 31 days of developer diary documented and published on GitHub"
        ],
        "experience": [
            "Signing off from the internship, but definitely not from the terminal! ❤️ Bohot kuch seekha, bohot maza aaya. Huge thanks to StayChat AI, my mentors, GNDEC Ludhiana, and everyone who supported this journey. This is just the beginning of what I will build. Onwards and upwards! 🚀"
        ],
        "takeaway": "The best way to learn software engineering is to build real things for real users. Stay curious, keep building."
    }
]

output_path = "/Users/arsh/Documents/companyProjects/StayChat/report-file/training-blogs/src/data/diary/entries.json"
os.makedirs(os.path.dirname(output_path), exist_ok=True)
with open(output_path, "w", encoding="utf-8") as f:
    json.dump(diary_schedule, f, indent=2, ensure_ascii=False)

print(f"Generated {len(diary_schedule)} diary entries in {output_path}")
