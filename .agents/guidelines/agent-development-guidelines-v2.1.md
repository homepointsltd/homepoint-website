# Agent Development Guidelines v2.1 — Developer × LLM Collaboration Framework

This guide is a **structured collaboration framework** between a human developer and an LLM coding agent. It exists to prevent "vibe coding" — the brain-dead pattern where someone says *"build me a POS"* and hopes for the best. Instead, this framework enforces a **union** where:

- The **developer** owns the vision, makes architectural decisions, tests every module, and gates progression between phases.
- The **LLM agent** does the heavy lifting — generating code, exploring the codebase, documenting patterns, and implementing modules — but only within the boundaries the developer has approved.
- **Neither moves forward alone.** Every phase ends with a developer checkpoint. Every module is tested and working before the next one starts.

> 💡 *The goal is not speed — it's compounding progress. Each module works. Each phase is validated. You can always trace how you got where you are, go back to any module, fix it, and know nothing else broke.*

### Core Principles

1. **Independent yet United** — Modules are self-contained but compose into a working system. You can rework one without destabilizing others.
2. **Complete Runs** — Don't build half of auth + half of orders + half of payments. Build auth completely (login works, RBAC works, sessions work), validate it, THEN move on.
3. **Developer Gates Everything** — The LLM proposes, the developer disposes. No phase transition without developer testing and sign-off.
4. **No Overwhelming** — One module at a time. One vertical slice at a time. The system grows incrementally, never all at once.
5. **Traceable Progress** — Every decision is documented. Every module has a status. You can explain to anyone *exactly* where the project stands and *why*.

---

## What Changed in v2.1?

**v2.1 → v2.2 Key Additions:**
1. ✅ **⛔ Hard Enforcement Rules** — 10 non-negotiable rules preventing sprint-skipping, self-certification, demo-data-as-done, API-only sprints, and parallel sprint work
2. ✅ **Sprint Transition Protocol** — exact format the agent must use before moving to next sprint
3. ✅ **Module Status File** — `MODULE-STATUS.md` as single source of truth for project state
4. ✅ **"Can I Actually Use This?" pre-check** — 4-question gate the agent must answer before presenting for review
5. ✅ **Retrospective requirement** — mandatory brief retrospective between sprints
6. ✅ **🛫 Mandatory Pre-Flight Checklist** — 20-step internal checklist the agent must complete before EVERY gate review. Covers code integrity, functionality verification, UI verification, gate item tracing, regression checks, and developer handoff. The developer never sees a gate review until all 18 internal checks pass.

**v2.3 → v2.4 Clarifications:**
1. ✅ **Rule 10 clarified: One testing guide per sprint** — each sprint must produce `SPRINT-N-TESTING-GUIDE.md` (e.g., `SPRINT-6-TESTING-GUIDE.md`). Per-sprint guides are the primary deliverable; the master `TESTING-GUIDE.md` is cumulative and updated after each sprint. Per-sprint guides must be self-contained, user-centered, and test from every relevant role.
2. ✅ **Pre-flight step 10 updated** — now requires per-sprint guide file + master guide update.

**v2.2 → v2.3 Key Additions:**
1. ✅ **Rule 9: Every Sprint Must End With Testable UI** — API-only sprints are banned. Every sprint must produce matching UI testable in the browser.
2. ✅ **Rule 10: UI Testing Guide Per Sprint** — step-by-step browser walkthrough required in `docs/test-criteria/` for every sprint.
3. ✅ **Pre-Flight Phase C: UI Verification** — 3 new checks ensuring UI exists, testing guide exists, and role-based access is visually verified.
4. ✅ **Anti-Pattern #10: API-Only Sprint** — building backend with no matching UI to test.
5. ✅ **Pre-Flight step 18: `pnpm dev` runs without errors** — both engine and web must start cleanly.

> ⚠️ *These rules were added after a real failure: Sprints 3-5 were declared "complete" based on type checks while features used demo data and didn't connect to real services. The codebase looked like a "vibe code junkyard" with half-finished sprints. These rules exist to prevent that from ever happening again.*

**v2.0 → v2.1 Key Improvements:**
1. ✅ **Developer × LLM collaboration model** — explicit roles, handoffs, and gates
2. ✅ **Phase 0: Codebase Audit** — for brownfield projects (building within existing systems)
3. ✅ **Phase gate checkpoints** — developer validates before any phase transition
4. ✅ **"Complete Runs" development philosophy** — each module fully working before moving on
5. ✅ **Anti-pattern guide** — common traps when working with LLM agents
6. ✅ **Module isolation rules** — how to ensure modules stay independent

**Retained from v2.0:**
- ✅ Setup after planning (Step 15)
- ✅ Module-first architecture with dependency ordering
- ✅ Clear documentation structure per module

---

## Developer × LLM Collaboration Protocol

### Who Does What

| Activity | Developer | LLM Agent |
|----------|-----------|------------|
| **Define vision & requirements** | Drives | Asks clarifying questions |
| **Explore existing codebase** | Reviews findings | Searches, reads, maps patterns |
| **Architecture decisions** | Approves/rejects | Proposes options with tradeoffs |
| **Module documentation** | Reviews & edits | Generates drafts |
| **Code implementation** | Reviews & tests | Writes code per module spec |
| **Testing & validation** | Runs tests, uses the feature | Writes test scaffolding |
| **Phase gate sign-off** | **SOLE authority** | Cannot proceed without it |
| **Bug fixing** | Reports issues | Diagnoses and fixes |
| **Refactoring** | Requests when needed | Proposes and executes |

### The Gate Rule

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  LLM works on    │────▶│  Developer tests  │────▶│  Developer says  │
│  current module  │     │  and validates    │     │  GO or NO-GO     │
└─────────────────┘     └──────────────────┘     └────────┬────────┘
                                                          │
                                              ┌───────────┼───────────┐
                                              ▼                       ▼
                                        ┌──────────┐          ┌──────────┐
                                        │   GO:    │          │  NO-GO:  │
                                        │ Next     │          │ Fix this │
                                        │ module   │          │ module   │
                                        └──────────┘          └──────────┘
```

**What "testing and validates" means in practice:**
- Run the app and use the feature as a real user would
- Confirm the happy path works end-to-end
- Try edge cases (wrong PIN, expired token, empty state)
- Verify it doesn't break existing working modules
- Check the code makes sense (no hallucinated APIs, no phantom dependencies)

### Communication Contract

**Developer to LLM:**
- Provide clear context: "We're working on Module 03, order entry. Auth is complete and tested."
- Be specific about issues: "PIN login works but the lock screen doesn't re-authenticate — fix the session refresh."
- State acceptance criteria upfront: "This module is done when I can create an order, see it in the active orders panel, and it shows the correct total."

**LLM to Developer:**
- State what you're about to do before doing it
- After implementation, list what was built and what to test
- Flag uncertainties: "I'm unsure if this endpoint returns paginated results — please verify"
- Never claim something works without the developer confirming it

---

## Development Phases Overview

```
Phase 0: Codebase Audit (Brownfield only)        ⭐ NEW
         ↓  🚦 Developer Gate
Phase 1: Discovery & Requirements (Steps 1-4)
         ↓  🚦 Developer Gate
Phase 2: High-Level Design (Steps 5-7)
         ↓  🚦 Developer Gate
Phase 3: Module & Architecture Design (Steps 8-11)
         ↓  🚦 Developer Gate
Phase 4: Frontend Design (Steps 12-13)
         ↓  🚦 Developer Gate
Phase 5: Execution Planning (Steps 14-16)
         ↓  🚦 Developer Gate
Phase 6: Development (Steps 17-18)               ⭐ UPDATED
         └─ 🚦 Gate per module (not per phase)
```

---

# Phase 0: Codebase Audit (Brownfield Projects) ⭐ NEW

> **Skip this phase if building a completely new system from scratch.** Use it when the new project lives inside or alongside an existing codebase — where APIs, auth, database schemas, design systems, or services already exist.

## **0.1. Map the Existing System**

Before designing anything new, the LLM agent must explore and document what already exists.

> 💡 *Why:* Most real-world projects aren't greenfield. You're adding a new app to an existing ecosystem. If the agent doesn't know what's already built, it will propose things that already exist, conflict with existing patterns, or miss free wins. This exploration is the LLM's job — the developer reviews the findings.

**LLM Agent Tasks:**
- Identify all apps, services, and tools in the workspace
- Document the tech stack of each (framework, language, dependencies)
- Map the API surface — what endpoints exist and what they do
- Understand the auth model (JWT, sessions, PIN, device trust, RBAC)
- Identify shared code, types, utilities, design tokens
- Document the database schema and key models
- Understand the deployment model (how things get to production)

**Output:**
- System inventory (apps + services + tools)
- API endpoint catalog (grouped by domain)
- Auth & permission model summary
- Shared infrastructure map (what can be reused)
- Tech stack per app

---

## **0.2. Identify Reusable Infrastructure**

From the audit, explicitly list what the new project can reuse vs what it needs to build.

> 💡 *Why:* This prevents the agent from reinventing the wheel. If there's a working auth system, the new app uses it — it doesn't build a new one. If there's an API client pattern, the new app follows it.

**Categorize everything as:**

| Category | What It Means | Example |
|----------|--------------|---------|
| **Use as-is** | Existing code/service, no changes needed | Auth endpoints, database schema |
| **Adapt** | Exists but needs modification for the new context | Mobile API client → web API client |
| **Build new** | Doesn't exist yet, must be created | KDS display mode, offline queue |
| **External dependency** | Exists but is owned by another app/team — consume, don't modify | Cloud API, POS sync agent |

**Output:**
- Reuse matrix (what exists, what to build)
- Gap analysis (what's missing for the new project)
- Dependency map (what the new app consumes from existing systems)

---

## **0.3. Document Existing Patterns**

Record the conventions the existing codebase follows so the new code is consistent.

> 💡 *Why:* Consistency across apps reduces cognitive load. A developer who knows the staff app should instantly recognize patterns in the station app. The LLM must follow these patterns, not invent new ones.

**Patterns to document:**
- API client setup (Axios config, interceptors, base URL handling)
- State management approach (React Query, Zustand, Context)
- Component library and design tokens (Tailwind config, UI primitives)
- File/folder naming conventions
- Error handling patterns
- Auth flow (login → session → refresh → logout)
- Data fetching hooks (naming, caching strategy, stale times)

**Output:**
- Pattern catalog with code references
- "Follow this, not that" guide for the LLM

---

### 🚦 Phase 0 Gate

**Developer validates:**
- [ ] The system audit is accurate (LLM didn't miss major components or hallucinate endpoints)
- [ ] The reuse matrix makes sense (nothing flagged "build new" that actually exists)
- [ ] Patterns are correctly identified (the conventions listed are actually what the codebase does)
- [ ] The developer agrees on what's in scope vs out of scope for the new project

**Then:** Proceed to Phase 1 with the existing system as known context.

---

# Phase 1: Discovery & Requirements

## **1. What is to be built?**
Define **what** is being created and **why**. Give a short description of what's needed, what it generally entails, and any inspirations behind it.

> 💡 *Why:* Clarity at this stage keeps development anchored to intent instead of features.

**Example:**
> "We're building an MT5 Expert Advisor automation platform — inspired by algo trading services but focused on client-side execution without broker integration."

**Output:**
- Project vision statement
- Problem statement
- Core capabilities overview
- Inspirations and references

---

## **2. Who are the users?**
List every type of user — Admins, Customers, Agents, Managers, or System/Bot agents. These roles guide how permissions, dashboards, and journeys will be structured.

> 💡 *Why:* Roles define what each user sees and can do. Understanding this upfront prevents overlap and confusion later.

**Consider:**
- Human users (end users, admins, support)
- System agents (bots, background processes)
- External systems (APIs, webhooks)

**Output:**
- User persona definitions
- Role hierarchy
- Permission levels

---

## **3. What are the user needs?**
Identify **what users want to achieve** and the **problems they face**. Convert these into specific functionalities or outcomes.

> 💡 *Why:* User needs clarify purpose. The goal isn't to build screens — it's to meet these needs directly.

**Example:**
> "Traders need to execute strategies without emotional interference → build automated execution engine."

**Output:**
- Pain points by persona
- Functional requirements
- Priority matrix (Critical, High, Medium, Low)

---

## **4. What are the user journeys?**
Describe how each user moves through the system from start to goal. These journeys translate into the actual **screens**, **actions**, and **data flow** needed.

> 💡 *Why:* Journeys help the agent see features as part of a whole story. They form the blueprint for navigation and user experience.

**Output:**
- Journey maps per persona
- Step-by-step flows
- Decision points
- Success criteria per journey

---

### 🚦 Phase 1 Gate

**Developer validates:**
- [ ] Vision statement accurately captures what we're building and why
- [ ] All user types are identified (no missing personas)
- [ ] User needs are real problems, not invented features
- [ ] User journeys are complete — start to goal, no gaps
- [ ] Scope feels right — not trying to boil the ocean

**Then:** Proceed to Phase 2.

---

# Phase 2: High-Level Design

## **5. Plan the MVP and Future Phases**
Separate the **MVP** (what's essential for launch) from **future phases** (enhancements, automation, analytics).

> 💡 *Why:* This teaches prioritization — build the foundation first, polish later. It helps the agent avoid over-engineering in early stages.

**MVP Rules:**
- Include only features required for core value
- Defer optimization, analytics, admin panels to Phase 2+
- Focus on one complete user journey working end-to-end

**Output:**
- MVP feature list with justification
- Phase 2 enhancements
- Phase 3 advanced features
- Timeline estimates per phase

---

## **6. Data Store and Schema Design**
Plan how data will be stored and structured — main tables, relationships, and constraints.

> 💡 *Why:* Schema design defines how logic and features interact. The agent can't reason well about APIs or flows without understanding data relationships.

**Include:**
- Entity-Relationship Diagram (ERD)
- Table definitions with fields
- Relationships and foreign keys
- Indexes and constraints
- Data access patterns

**Example entities:** `users`, `roles`, `sessions`, `signals`, `trades`, `positions`, `licenses`

**Output:**
- Complete database schema
- Migration strategy
- Data retention policies

---

## **7. Technical Research and Project Setup Options**
Research your **tech stack**, **libraries**, and **tools** (React, Next.js, Laravel, PostgreSQL, Redis, etc.). Document common pitfalls and best practices.

> 💡 *Why:* Helps the agent make informed technical decisions and avoid repeating known issues.

**Research Areas:**
- Frontend framework (Next.js, React, Vue)
- Backend framework (Node.js, Laravel, Django)
- Database (PostgreSQL, MySQL, MongoDB)
- Real-time communication (WebSocket, SSE, polling)
- Deployment (Docker, Vercel, AWS)

**Output:**
- Tech stack decision matrix
- Known pitfalls and solutions
- Library compatibility notes
- Alternative options with pros/cons

---

### 🚦 Phase 2 Gate

**Developer validates:**
- [ ] MVP scope is realistic and focused (one complete journey end-to-end)
- [ ] Data schema covers MVP needs without over-engineering for future phases
- [ ] Tech stack choices are justified and consistent with existing infrastructure (if brownfield)
- [ ] No premature optimization or gold-plating in the design

**Then:** Proceed to Phase 3.

---

# Phase 3: Module & Architecture Design ⭐ NEW

## **8. Identify System Modules**

Break the system into **bounded modules** with clear responsibilities. Separate backend services, frontend features, and shared code.

> 💡 *Why:* Modules provide isolation, enable parallel development, and clarify dependencies. Each module can be understood and built independently.

### **Module Types**

#### **Backend Modules** (Services/APIs)
- Business logic
- Data persistence
- External integrations
- Background jobs

#### **Frontend Modules** (UI Features)
- User-facing screens
- Interactive components
- Client-side state
- API consumption

#### **Shared Modules** (Cross-cutting)
- Type definitions
- Utilities
- Constants
- API contracts

### **Module Identification Process**

1. **List Major Features** from user journeys
2. **Group Related Functionality** into cohesive units
3. **Identify Backend vs Frontend** nature
4. **Name Each Module** clearly (e.g., `authentication-service`, `dashboard-ui`)
5. **Map Dependencies** between modules

### **Module Naming Convention**

```
Backend:  XX-name-service/
Frontend: XX-name-ui/
Shared:   shared-name/

Where XX = dependency order number (01, 02, 03...)
```

### **Example Module List**

**Backend Modules:**
```
01-authentication-service/       # No dependencies (foundation)
02-database-layer/               # Depends on: 01
03-signal-receiver-service/      # Depends on: 01, 02
04-trading-engine-service/       # Depends on: 02, 03
05-licensing-service/            # Depends on: 01, 02
06-payment-service/              # Depends on: 01, 02, 05
07-notification-service/         # Depends on: 01, 02
```

**Frontend Modules:**
```
08-authentication-ui/            # Depends on: 01
09-dashboard-ui/                 # Depends on: 01, 04
10-trade-journal-ui/             # Depends on: 01, 04
11-analytics-ui/                 # Depends on: 01, 04
12-settings-ui/                  # Depends on: 01, 05, 06
```

**Shared Modules:**
```
shared-types/                    # No dependencies
shared-utils/                    # No dependencies
shared-api-client/               # Depends on: shared-types
```

### **Dependency Rules**

- ✅ Module can depend on lower-numbered modules
- ✅ Module can depend on shared modules
- ❌ Never circular dependencies
- ❌ Frontend modules should NOT depend on other frontend modules
- ❌ Backend modules should NOT depend on frontend modules

**Output:**
- Complete module list
- Module dependency graph
- Module numbering by build order

---

## **9. Create Module Documentation Structure**

Each module gets its own documentation folder with a consistent structure.

> 💡 *Why:* Self-contained documentation per module makes the system navigable. Teams/agents can work on modules independently without context switching.

### **Folder Structure**

```
docs/
├── 00-system-overview/
│   ├── vision.md                     # From Step 1
│   ├── architecture.md               # System-level architecture
│   └── module-dependency-map.md      # Visual dependency graph
│
├── backend-modules/                  # Backend services
│   ├── 01-authentication-service/
│   │   ├── README.md
│   │   ├── dependencies.md
│   │   ├── users-and-personas.md
│   │   ├── user-needs.md
│   │   ├── user-journeys.md
│   │   ├── data-schema.md           # Tables owned by this module
│   │   ├── api-contract.ts          # TypeScript API contract
│   │   ├── api-design.md            # Endpoints exposed + examples
│   │   ├── service-layer.md         # Business logic
│   │   ├── seeds/                   # Module seed data
│   │   │   └── auth-users.seed.ts
│   │   ├── technical-plan.md        # Module-specific tech decisions
│   │   └── development-tasks.md     # Tasks for this module
│   │
│   ├── 02-database-layer/
│   │   └── ...
│   │
│   └── 07-notification-service/
│       └── ...
│
├── frontend-modules/                 # UI features
│   ├── 08-authentication-ui/
│   │   ├── README.md
│   │   ├── dependencies.md
│   │   ├── users-and-personas.md
│   │   ├── user-needs.md
│   │   ├── user-journeys.md
│   │   ├── screens.md               # Screens in this module
│   │   ├── components.md            # Components needed
│   │   ├── state-management.md      # State structure
│   │   ├── api-consumption.md       # Which APIs this calls
│   │   ├── technical-plan.md
│   │   └── development-tasks.md
│   │
│   ├── 09-dashboard-ui/
│   │   └── ...
│   │
│   └── 12-settings-ui/
│       └── ...
│
├── shared-modules/                   # Cross-cutting modules
│   ├── api-contracts/               # TypeScript API contracts
│   │   ├── README.md
│   │   ├── auth.types.ts            # Auth API contract
│   │   ├── trades.types.ts          # Trades API contract
│   │   ├── signals.types.ts         # Signals API contract
│   │   └── index.ts                 # Re-exports
│   │
│   ├── shared-types/
│   │   ├── README.md
│   │   ├── type-definitions.md      # Domain types
│   │   └── conventions.md           # Naming conventions
│   │
│   ├── shared-utils/
│   │   └── ...
│   │
│   └── shared-api-client/
│       └── ...
│
└── cross-cutting/
    ├── testing-strategy.md
    ├── deployment-plan.md
    └── security-considerations.md
```

### **Role-Aware Module Documentation**

Every module serves multiple user roles. Rather than creating separate documentation per role (which fragments knowledge) or deferring role concerns to the end (which causes expensive rework), **embed role awareness directly into each module's documentation as you build it.**

The mechanism is a **Role Behavior Matrix** — a table inside each module doc that maps actions/features to roles. This keeps all module knowledge in one place while making role boundaries explicit and implementable.

**Principles:**
- **One module, one doc** — never split a module into per-role sub-documents
- **Build role perspectives as you go** — when you build the broker module, define what free/signal/managed/admin can each do *within that module*
- **The matrix drives code** — every row maps to a permission check; every cell maps to conditional logic or route guards
- **Every matrix row gets built with its module** — if the auth module's matrix says "admin can change user roles," that endpoint gets built when auth is built, not deferred to a later sprint. The matrix is a build contract, not a wishlist
- **Data ownership determines module boundaries** — admin endpoints for a resource belong in the module that owns that resource's table. "Change user role" is a User table operation → it lives in the auth module, not a distant admin module. A dedicated admin module only exists for truly cross-cutting features (system logs, platform analytics, engine monitoring) that don't belong to any single resource owner
- **Adapt to your role model** — the matrix columns should match your system's roles. For multi-tenant systems, add tenant-scoped roles or an isolation column. For simpler systems, use fewer columns. The template is a starting point, not a constraint

### **Module Documentation Templates**

#### **Backend Module Template**

# Module: XX-module-name-service

## Overview
Brief description of what this module does.

## Dependencies
- 01-authentication-service (for auth)
- 02-database-layer (for data access)

## Users & Personas
Who interacts with this module (users, systems, other modules)?

## User Needs
What problems does this module solve?

## User Journeys
How do users/systems flow through this module?

## Role Behavior Matrix

Define what each role can do within this module. Use a table where rows are actions/features and columns are roles. Mark each cell as ✅ (full access), 🔒 (restricted/filtered), or ❌ (no access). Add notes for any conditional or scoped behavior.

| Action / Feature | Free | Signal | Managed | Admin |
|---|---|---|---|---|
| Example: Create item | ✅ (max 3) | ✅ | ✅ | ✅ |
| Example: View all users' items | ❌ | ❌ | ❌ | ✅ |

> Adapt columns to your system's roles. For multi-tenant systems, add columns for tenant-scoped roles or note tenant isolation rules in the Notes column. This matrix drives permission checks in code — every ✅/❌ should map to a permission in `ROLE_PERMISSIONS`.

## Data Schema
### Tables Owned
- `table_name`: Description
  - `id`: UUID
  - `field`: Type

### Relationships
- Connects to `other_table` via foreign key

## API Design
### Endpoints
- `POST /api/module/action`: Description
  - Request body
  - Response
  - Error codes

## Service Layer
### Services
- `ServiceName`: Responsibility

### Business Logic
Key algorithms and rules

## Technical Plan
- Framework choices
- Libraries used
- Patterns followed

## Development Tasks
- [ ] Task 1
- [ ] Task 2


#### **Frontend Module Template**

# Module: XX-module-name-ui

## Overview
Brief description of this UI module.

## Dependencies
- 01-authentication-service (API)
- shared-types (type definitions)

## Users & Personas
Which user personas interact with this module?

## User Needs
What problems do these screens solve?

## User Journeys
Step-by-step flows through this module's screens.

## Role Behavior Matrix

Define what each role sees and can do within this module's UI. Use a table where rows are screens or actions and columns are roles. Mark each cell as ✅ (visible/enabled), 🔒 (visible but restricted), or ❌ (hidden/inaccessible). Note any conditional rendering.

| Screen / Action | Free | Signal | Managed | Admin |
|---|---|---|---|---|
| Example: Dashboard widget | ✅ (limited data) | ✅ | ✅ | ✅ (+ admin panel) |
| Example: User management tab | ❌ | ❌ | ❌ | ✅ |

> Adapt columns to your system's roles. For multi-tenant systems, add columns for tenant-scoped roles or note tenant isolation in a Notes column. This matrix drives conditional rendering and route guards — every ✅/❌ should align with the backend module's Role Behavior Matrix.

## Screens
### Screen: ScreenName
- Purpose
- Layout
- Components used
- Actions available

## Components
### Component: ComponentName
- Purpose
- Props
- State
- Reusability level

## State Management
### Store Structure
```typescript
interface ModuleState {
  // state shape
}
```

### Actions
- `actionName`: What it does

## API Consumption
### Endpoints Used
- `GET /api/endpoint`: When called

## Technical Plan
- Framework features used
- Patterns followed
- Performance considerations

## Development Tasks
- [ ] Task 1
- [ ] Task 2

**Output:**
- Module documentation folders created
- Templates filled for each module
- Cross-references between modules documented

---

## **10. Create Technical Plan (Per Module)**

For each module, combine all information into a comprehensive **technical plan**.

> 💡 *Why:* This acts as a mental map for both humans and LLMs — they can reason through each module independently rather than juggling the entire system.

### **Backend Module Technical Plan**

Include:
- **Architecture Overview** - How this service fits in the system
- **Data Flow Diagrams** - Input → Processing → Output
- **API Contract (TypeScript)** - Type-safe request/response interfaces
  - Define in `api-contract.ts`
  - Export to `shared-modules/api-contracts/`
  - Include request types, response types, error types
  - Add JSDoc comments with examples
- **API Design** - Detailed endpoint specifications
  - HTTP methods, paths, status codes
  - Example requests/responses (JSON)
  - Authentication requirements
  - Rate limiting rules
- **Service Layer Design** - Business logic organization
- **Data Access Patterns** - How it queries the database
- **Seed Data Strategy** - What data to seed for development/testing
  - Sample users, realistic records
  - Edge cases (empty states, max values)
  - Relationships between entities
- **External Integrations** - Third-party APIs, webhooks
- **Error Handling** - Error types and recovery strategies
  - Each module has its own `errors.ts` — colocated with the module code
  - Shared error infrastructure (types + response helpers) lives in `lib/errors/`
  - See **Important Notes: Error Handling Convention** for details
- **Observability** - Logging, metrics, tracing
- **Security Considerations** - Auth, validation, rate limiting

### **Frontend Module Technical Plan**

Include:
- **Screen Flow Diagram** - Navigation between screens
- **Component Hierarchy** - Parent/child relationships
- **State Management Strategy** - What state lives where
- **API Integration Pattern** - How data is fetched/cached
- **User Interactions** - Click flows, form submissions
- **Performance Optimization** - Lazy loading, code splitting
- **Accessibility** - ARIA, keyboard navigation
- **Responsive Design** - Mobile/tablet/desktop breakpoints

**Output:**
- Technical plan document per module
- Architecture diagrams
- API specifications
- Data flow diagrams

---

## **11. Define Architecture & Folder Structure**

Map the module structure to actual code organization.

> 💡 *Why:* A clear folder structure prevents chaos. Everyone knows where code lives and how modules relate.

### **Backend Structure Example**

```
/backend
├── /services
│   ├── /01-authentication-service
│   │   ├── /src
│   │   │   ├── /controllers
│   │   │   ├── /services
│   │   │   ├── /models
│   │   │   ├── /middleware
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── README.md
│   │
│   ├── /03-signal-receiver-service
│   │   └── ...
│   │
│   └── /04-trading-engine-service
│       └── ...
│
├── /shared
│   ├── /types
│   ├── /utils
│   └── /database
│
└── docker-compose.yml
```

### **Frontend Structure Example**

```
/frontend
├── /app                         # Next.js App Router
│   ├── /(auth)                  # Auth UI module
│   │   ├── /login
│   │   └── /signup
│   │
│   ├── /(dashboard)             # Dashboard UI module
│   │   ├── /page.tsx
│   │   └── /layout.tsx
│   │
│   └── /(journal)               # Journal UI module
│       └── /page.tsx
│
├── /components                  # Organized by module
│   ├── /auth                    # Auth UI components
│   ├── /dashboard               # Dashboard UI components
│   └── /journal                 # Journal UI components
│
├── /stores                      # State by module
│   ├── authStore.ts
│   ├── dashboardStore.ts
│   └── journalStore.ts
│
├── /lib                         # Shared utilities
│   ├── /api-client
│   └── /utils
│
└── /types                       # Imported from shared
```

### **Module Import Rules**

```typescript
// ✅ Allowed
import { User } from '@/shared/types';
import { AuthService } from '@/services/01-authentication-service';
import { DashboardComponent } from '@/components/dashboard';

// ❌ Forbidden
import { Signal } from '@/services/04-trading-engine-service'; // From 03 (lower cannot import higher)
import { JournalTable } from '@/components/journal'; // Frontend modules shouldn't import each other
```

**Output:**
- Complete folder structure
- Import/export rules
- Module boundaries enforced
- Path aliases configuration

---

### 🚦 Phase 3 Gate

**Developer validates:**
- [ ] Module list is complete — no feature orphaned outside a module
- [ ] Dependencies flow in one direction (no circular dependencies)
- [ ] Each module has a clear, single responsibility
- [ ] Module numbering reflects correct build order
- [ ] Folder structure is navigable and consistent
- [ ] The developer can explain each module's purpose in one sentence

**Then:** Proceed to Phase 4.

---

# Phase 4: Frontend Design

## **12. Document Screens (Per Frontend Module)**

For each **frontend module**, detail all screens with layouts, components, and interactions.

> 💡 *Why:* Screens are the user-facing implementation of journeys. Documenting them ensures consistency and completeness.

### **Screen Documentation Template**

## Screen: ScreenName

**Route:** `/path/to/screen`
**Module:** XX-module-name-ui
**Auth Required:** Yes/No
**Layout:** Dashboard / Centered / Full-screen

### Purpose
What does this screen accomplish?

### Layout Wireframe
> 💡 **Use ASCII wireframes to show layout - do NOT include JSX/React code.**
> AI agents will implement components based on these specifications.

```
┌─────────────────────────────────┐
│         Header                  │
├──────────┬──────────────────────┤
│ Sidebar  │  Main Content        │
│          │                      │
│          │  Component A         │
│          │  Component B         │
└──────────┴──────────────────────┘
```

### Components Used
- Header
- Sidebar
- ComponentA
- ComponentB

### Data Requirements
- User session (from auth)
- Dashboard data (from API)

### User Actions
- Click "Start Trading" → Triggers engine start
- Navigate to Trades → Routes to /trades

### States
- Loading
- Error
- Empty
- Populated

### Success Criteria
- Screen loads in < 2s
- All actions respond within 1s

**Output:**
- Screen documentation per frontend module
- Wireframes or mockups
- Component inventory per screen

---

## **13. Create Component List (Per Frontend Module)**

For each **frontend module**, list all reusable UI components.

> 💡 *Why:* A defined component list supports modular design, improves testing, and simplifies refactoring.

### **Component Documentation Template**

## Component: ComponentName

**Module:** XX-module-name-ui
**Type:** Reusable / Single-use
**File:** `components/module/ComponentName.tsx`

### Purpose
What does this component do?

> 💡 **Define prop interfaces and 1-line usage examples - do NOT include
> the full component implementation.** Agents will build components based
> on these contracts.

### Props
```typescript
interface ComponentNameProps {
  prop1: string;
  prop2?: number;
  onAction: () => void;
}
```

### State
- `loading`: boolean
- `data`: DataType

### Usage Example
```tsx
<ComponentName 
  prop1="value" 
  onAction={handleAction} 
/>
```

### Dependencies
- ComponentB (child)
- useDataHook (data fetching)

### Variants
- Default
- Compact
- Disabled

**Component Categories:**
- **UI Primitives** - Buttons, inputs, cards (shared)
- **Module-Specific** - Components unique to this module
- **Composite** - Components composed of primitives

**Output:**
- Component list per frontend module
- Component hierarchy
- Reusability matrix

---

### 🚦 Phase 4 Gate

**Developer validates:**
- [ ] Screen designs cover all user journeys from Phase 1
- [ ] Component list is complete — no screen references a component that isn't listed
- [ ] Layout makes sense for the target platform (mobile vs desktop vs touch)
- [ ] States are covered (loading, empty, error, populated)

**Then:** Proceed to Phase 5.

---

# Phase 5: Execution Planning

## **14. Create Development Plan**

Transform all planning into actionable tasks, organized by module and dependency order.

> 💡 *Why:* A plan connects thought to action. It ensures the agent builds features systematically, module by module.

### **14.1 Module Build Order**

Based on dependency map from Step 8:

```
Sprint 1: Foundation
  - 01-authentication-service
  - 02-database-layer
  - shared-types
  
Sprint 2: Core Backend
  - 03-signal-receiver-service
  - 04-trading-engine-service

Sprint 3: Business Logic
  - 05-licensing-service
  - 06-payment-service

Sprint 4: Frontend Foundation
  - 08-authentication-ui
  - shared-api-client

Sprint 5: Main Features
  - 09-dashboard-ui
  - 10-trade-journal-ui

Sprint 6: Advanced Features
  - 11-analytics-ui
  - 12-settings-ui
```

### **14.2 Task Breakdown Per Module**

Each module follows consistent structure:

```
Module: XX-module-name
├── 1. Setup
│   ├── Create folder structure
│   ├── Initialize package.json / tsconfig
│   └── Install dependencies
│
├── 2. Data Layer (Backend only)
│   ├── Define Prisma models
│   ├── Create migrations
│   └── Create repositories
│
├── 3. Business Logic (Backend only)
│   ├── Implement services
│   ├── Add validation
│   └── Handle errors
│
├── 4. API Layer (Backend only)
│   ├── Create route handlers
│   ├── Add middleware
│   └── Document endpoints
│
├── 5. UI Layer (Frontend only)
│   ├── Create screens
│   ├── Build components
│   ├── Wire up state
│   └── Connect to APIs
│
├── 6. Testing
│   ├── Unit tests
│   ├── Integration tests
│   └── E2E tests (if applicable)
│
└── 7. Documentation
    ├── Update README
    ├── Add code comments
    └── Document APIs
```

### **14.3 Task Card Template**

> 💡 **List tasks with acceptance criteria - do NOT provide code examples
> for each task.** Agents will implement based on the technical plans and
> specifications documented above.

### Task: [Module] Action Item

**Module:** XX-module-name
**Type:** Backend / Frontend / Shared
**Priority:** Critical / High / Medium / Low
**Estimate:** XS / S / M / L / XL
**Dependencies:** [Other tasks that must complete first]

**Description:**
Clear description of what needs to be built.

**Acceptance Criteria:**
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Tests pass
- [ ] Documentation updated
- [ ] Uses `apiFetch` (not raw `fetch`) for all client API calls
- [ ] Renders `<QueryError>` for query failure states — no infinite loading

**Technical Notes:**
- Implementation hints
- Edge cases to consider

### **14.4 Vertical Slice Approach**

Build each module as a complete vertical slice:
1. Database schema → Service → API → UI (if applicable)
2. Test at each layer
3. Deploy to staging
4. Move to next module

**Output:**
- Prioritized task backlog
- Sprint planning
- Task dependencies mapped
- Estimation complete

---

## **15. Setup & Environment Preparation** ⭐ MOVED HERE + UPDATED

NOW that we know exactly what we're building, set up the development environment.

> 💡 *Why:* Setup after planning ensures we install only what's needed. No wasted effort on unused tools.

### The Version Freshness Problem

LLM agents have training data cutoffs. They confidently generate configs for outdated package versions — wrong CLI flags, deprecated options, changed file formats. This is dangerous for setup because:
- A wrong `tsconfig.json` option causes silent type errors
- An outdated `next.config.js` when the framework expects `next.config.ts` causes build failures
- A deprecated Tailwind v3 `content:[]` config when v4 uses `@import "tailwindcss"` produces no styles
- A stale Prisma setup misses new adapters or changed defaults

**The fix is a protocol, not a checklist.** CLIs always generate correct output for their current version. The LLM handles architecture wiring, which is version-agnostic.

### **15.0 Version Verification Protocol** ⭐ NEW

Before writing ANY config file, the LLM agent MUST verify current versions and syntax. Never generate setup code from memory.

**Step 1: Check actual latest stable versions**
```bash
# Run these BEFORE generating any config
npm info next version
npm info react version
npm info typescript version
npm info prisma version
npm info tailwindcss version
npm info eslint version
npm info turbo version
# ... for every core dependency in the tech stack
```

**Step 2: Fetch current docs when syntax is uncertain**
The agent should use web fetch tools or documentation lookup to verify:
- CLI flags (e.g., `create-next-app` options may have changed)
- Config file format (e.g., `.js` vs `.ts` vs `.mjs`)
- Breaking changes between major versions
- New defaults that eliminate previously-required config

**Step 3: Prefer CLI generators over hand-written configs**
```bash
# ✅ CORRECT — let the CLI generate version-correct boilerplate
npx create-next-app@latest
npx prisma init
npx shadcn@latest init

# ❌ WRONG — agent writes next.config.ts from memory
# (may use deprecated options or wrong format)
```

**Step 4: Verify after generation**
```bash
# After setup, verify everything compiles
pnpm install          # dependencies resolve
pnpm build           # TypeScript compiles
prisma generate      # Prisma types generated
pnpm dev             # dev server starts
```

**Rule: If the agent is uncertain about a config option's current syntax, it must check — not guess. A build error from wrong config is worse than the 30 seconds it takes to verify.**

---

### **15.1 Project Initialization — Hybrid Approach**

The developer runs CLIs (they produce version-correct output). The agent wires the architecture (module structure, import paths, workspace dependencies).

**Phase A: Developer runs CLIs**

The agent creates a setup guide with exact commands. The developer runs them and reports results.

```
1. Initialize monorepo root
   → Developer runs: package manager init, Turborepo setup

2. Create apps
   → Developer runs: create-next-app (web), mkdir + init (engine worker)

3. Create shared packages
   → Developer runs: mkdir + init for each package

4. Initialize database
   → Developer runs: prisma init in database package
```

**Phase B: Agent wires architecture**

After CLIs have generated base configs, the agent:
- Configures Turborepo pipeline (build order, dependencies)
- Sets up TypeScript path aliases for package imports
- Configures workspace dependencies (`@atp/shared-types`, `@atp/database`, etc.)
- Creates the Prisma schema from the data-schema docs
- Sets up module folder structure inside each app

**Phase C: Verify together**
```bash
pnpm install          # → Agent checks output
pnpm build           # → Agent checks TypeScript errors
prisma generate      # → Agent checks Prisma output
pnpm dev             # → Developer confirms app starts
```

---

### **15.2 Database Setup**

```bash
# Agent verifies Prisma version first
npm info prisma version
npm info @prisma/client version

# Developer runs CLI
npx prisma init

# Agent then writes schema.prisma from Step 6 documentation
# Agent creates migration
npx prisma migrate dev --name init

# Agent writes seed script, developer runs
npx prisma db seed
```

### **15.3 Environment Variables**

Agent creates `.env.example` with all required variables (no secrets — developer fills in real values):

```bash
# .env.example — copy to .env.local and fill in values
DATABASE_URL="postgresql://..."
REDIS_URL="redis://..."
JWT_SECRET="generate-a-random-32-byte-hex"
ENCRYPTION_KEY="generate-a-random-32-byte-hex"
RESEND_API_KEY="re_..."
TELEGRAM_BOT_TOKEN="..."
DERIV_APP_ID="..."
```

Developer provisions external services (Neon, Upstash, Resend, Telegram) and fills in real values. Agent never handles production credentials.

### **15.4 Development Tools**

```bash
# Agent checks current versions of dev tools before installing
npm info eslint version
npm info prettier version

# Then installs — specifying version ranges, not pinned outdated versions
pnpm add -Dw typescript eslint prettier
```

### **15.5 Ongoing Version Hygiene**

During development, when the agent needs to add a new dependency:
1. `npm info <package> version` — check what's current
2. `pnpm add <package>` — install latest (no hardcoded version)
3. If major version unclear — fetch docs to verify API compatibility

**Never do:** `pnpm add some-package@4.2.1` from memory when v5.x is current and has breaking changes.

**Output:**
- All environments initialized with current stable versions
- Dependencies installed and resolving
- Configuration files generated by CLIs (not hand-written from stale memory)
- Architecture wiring done by agent
- Development server running

---

## **16. Pre-Development Codebase Preparations**

Create scaffolding and boilerplate for all modules.

> 💡 *Why:* These preparations prevent chaos later. It's like preparing the construction site before laying the foundation.

### **16.1 Module Scaffolding**

For each module, create:
```
module-name/
├── src/
│   ├── index.ts              # Entry point
│   ├── types.ts              # Module-specific types
│   └── README.md             # Module documentation
├── tests/
│   └── .gitkeep
├── package.json
├── tsconfig.json
└── .env.example
```

### **16.2 Create Component Gallery (Frontend)**

```tsx
// app/dev/components/page.tsx
export default function ComponentGallery() {
  return (
    <div>
      <h1>Component Gallery</h1>
      {/* Test each component in isolation */}
      <ComponentA />
      <ComponentB />
    </div>
  );
}
```

### **16.3 Populate Database with Seed Data**

> ⚠️ **Note:** This section shows actual implementation code because seed files
> are setup/tooling, not module documentation. Module documentation = specifications,
> but setup files like seeders, configs, and MSW mocks = actual code.

```bash
# Run Prisma seeders
cd backend
npx prisma db seed

# Verify data
npx prisma studio  # Opens database GUI
```

**Seed Data Per Module:**
```typescript
// backend-modules/01-authentication-service/seeds/auth-users.seed.ts
import { PrismaClient } from '@prisma/client'
import { faker } from '@faker-js/faker'

const prisma = new PrismaClient()

export async function seedAuthUsers() {
  // Create test users
  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'admin@example.com',
        name: 'Admin User',
        passwordHash: 'hashed-password'
      }
    }),
    ...Array.from({ length: 5 }, () => 
      prisma.user.create({
        data: {
          email: faker.internet.email(),
          name: faker.person.fullName(),
          passwordHash: 'hashed-password'
        }
      })
    )
  ])
  
  console.log(`✓ Created ${users.length} users`)
  return users
}
```

### **16.4 Start Frontend with MSW**

```bash
# Frontend development with mocked APIs
cd frontend
npm run dev

# MSW intercepts API calls automatically
# Check browser console for: "[MSW] Mocking enabled"
```

**Development Modes:**

| Mode | Backend | Frontend | Use Case |
|------|---------|----------|----------|
| **Full Stack** | Running | Real API | Integration testing |
| **Frontend Only** | Not running | MSW mocks | UI development |
| **Backend Only** | Running | N/A | API development |

**Output:**
- Module folders created
- Boilerplate code generated
- Database seeded with realistic data
- MSW configured for frontend-only development
- Component gallery ready

---

### 🚦 Phase 5 Gate

**Developer validates:**
- [ ] Development environment runs (app starts, no crashes)
- [ ] Database is seeded and accessible
- [ ] Module scaffolding matches the architecture from Phase 3
- [ ] Build order in the development plan makes sense
- [ ] The developer is confident: "I know exactly what gets built first, second, third..."

**Then:** Proceed to Phase 6 — one module at a time.

---

# Phase 6: Development ⭐ UPDATED

## **17. Module-by-Module Development — Complete Runs**

This is the core philosophy: **build one module completely, test it, confirm it works, then move to the next.** Never start Module N+1 with Module N half-broken.

> 💡 *Why:* Half-finished modules create cascading confusion. If auth doesn't work, you can't test orders. If orders don't work, you can't test payments. Each broken layer compounds into an untestable system. "Complete runs" means each module is a fully working piece of software that the developer has used and validated.

### What "Complete" Means

A module is complete when:
1. **It does what the spec says** — all acceptance criteria from the module doc are met
2. **The developer has used it** — not just "the tests pass," but "I logged in with a PIN, it worked, I tried a wrong PIN, it locked me out"
3. **It doesn't break existing modules** — regression check on everything already marked complete
4. **It handles edge cases** — empty states, errors, slow network, invalid input
5. **Its boundaries are clean** — other modules can consume it via the documented contract (API, types, hooks) without reaching into its internals
6. **Test criteria are delivered** — the agent provides a verification checklist before handing off
7. **Type check passes** — `pnpm check-types` runs with 0 errors across all packages. This is a hard gate, not optional. If types fail, the module is not complete.
8. **All roles are addressed** — the Role Behavior Matrix is filled in, corresponding permissions are enforced in code, and test criteria cover role-specific behavior (what each role can and cannot do)
9. **Error states are visible** — every page using `useQuery` renders `<QueryError>` on failure. No page shows an infinite spinner when the API returns an error. The global auth error handler catches 401/403 and redirects/toasts automatically via `apiFetch` + TanStack Query's `QueryCache.onError`

### Test Criteria Requirement

After completing each module, the agent **must** produce a **Test Criteria** section that includes:

1. **Happy-path checks** — step-by-step manual tests (e.g., "Register with valid email → redirected to verify-email page → token logged in console")
2. **Edge cases** — what should fail and how (e.g., "Register with existing email → 409 error shown")
3. **Auth/role gates** — which routes require authentication, which roles are allowed, and which are denied (derived from the Role Behavior Matrix)
4. **Data assertions** — what should exist in the database after the action (e.g., "User row created with `emailVerified: false`")
5. **Environment prerequisites** — any env vars, seed data, or services required to test

Format as a checklist the developer can run through manually or convert into automated tests later. This ensures nothing is "done" without being verifiable.

> 💡 *Why:* Code without test criteria is unverifiable. Defining what "working" looks like prevents ambiguity, catches regressions early, and gives developers a clear handoff.*

### The Development Loop

```
For each module (in dependency order):

  ┌─────────────────────────────────────────────────┐
  │  1. LLM reads module documentation               │
  │     (spec, API contract, component list)          │
  │                                                   │
  │  2. LLM implements the module                     │
  │     (code, types, tests, wiring)                  │
  │                                                   │
  │  3. LLM reports: "Module X ready for testing.     │
  │     Here's what was built, here's what to test."  │
  │                                                   │
  │  4. DEVELOPER tests the module                    │
  │     (use it, break it, verify it)                 │
  │                                                   │
  │  5. Developer: GO or NO-GO                        │
  │     ├─ GO    → Mark complete, proceed to next     │
  │     └─ NO-GO → Developer describes issues,        │
  │                LLM fixes, loop back to step 4     │
  └─────────────────────────────────────────────────┘
```

### Module Status Tracking

Every module has exactly one of these statuses at all times:

| Status | Meaning | Who Decides |
|--------|---------|-------------|
| `📋 Planned` | Documented but not started | — |
| `🔨 In Progress` | LLM is actively building it | LLM starts, developer aware |
| `🧪 Testing` | LLM done, developer is validating | LLM hands off |
| `🔄 Fixing` | Developer found issues, LLM is fixing | Developer triggers |
| `✅ Complete` | Developer confirmed it works | **Developer only** |
| `⏸️ Blocked` | Can't proceed (dependency issue, question) | Either can flag |

**Only the developer can mark a module `✅ Complete`.** The LLM can never self-certify.

### Complete Run Examples

**Good: Auth module "complete run"**
```
✅ Staff can log in with PIN — tested with real PIN, works
✅ Wrong PIN shows error — tested, locks after 5 attempts
✅ Session persists on refresh — tested, token survives reload
✅ Inactivity lock triggers — tested, shows lock screen after timeout
✅ Different user can unlock — tested, sessions are independent
✅ Logout clears everything — tested, no stale tokens
→ Developer says: GO. Module marked ✅ Complete.
```

**Bad: Auth module "vibe coded"**
```
❌ Login page renders... sometimes
❌ PIN validation calls API but error handling is TODO
❌ Session persistence not implemented yet
❌ "We'll fix the lock screen when we do the dashboard"
→ Developer can't use it. Module stays 🔄 Fixing or worse, gets abandoned.
→ Now the order entry module can't work because auth is broken.
→ Cascading failure. Project stalls.
```

### Implementation Rules for the LLM Agent

1. **Read the module doc first** — Don't start coding without understanding the spec. If the spec is unclear, ask the developer.
2. **Implement the smallest working version** — Get the happy path working before handling edge cases. Show the developer something functional fast.
3. **Don't touch other modules** — If Module 03 needs a change in Module 01, flag it. Don't silently modify completed modules.
4. **Report what you built** — After implementation, give the developer a clear list:
   - What files were created/modified
   - What features are working
   - What to test and how
   - Known limitations or TODO items
5. **Stay in the module** — The developer decides when to move on, not the agent. If the developer says "fix this," fix it within the current module before touching anything else.

---

### ⛔ Hard Enforcement Rules — Non-Negotiable ⭐ v2.2

> These rules exist because the agent violated the guidelines during real development. Sprints 3-5 were declared "complete" based on type checks while the actual features didn't work end-to-end. The codebase ended up with half-finished sprints, demo data passed off as real functionality, and a UI shell with no working backend pipeline. These rules prevent that from ever happening again.

#### Rule 1: No Self-Certification

The LLM agent **CANNOT** mark a sprint or module as complete. Ever.

```
❌ FORBIDDEN: "Sprint 3 complete ✅ — moving to Sprint 4"
✅ REQUIRED:  "Sprint 3 ready for gate review. Here's what to test: [list]"
              → WAIT for developer to say GO or NO-GO
              → Do NOT start next sprint until developer explicitly says GO
```

If the developer doesn't respond with GO, the agent stays on the current sprint. Silence is not consent.

#### Rule 2: Type Checks Are Not Acceptance Tests

`turbo check-types 7/7 passing` means **the code compiles**. It does NOT mean:
- The feature works
- Real data flows through it
- The API actually calls the external service
- The UI shows real information

**The completion test is always:** *"Can a real user do the thing this module claims to do?"*

```
❌ "check-types passes → sprint done"
✅ "check-types passes → code compiles → NOW test if the feature actually works"
```

Type checking is a prerequisite, not a finish line.

#### Rule 3: No Demo Data in Gate Reviews

If any of these are true, the module is **NOT ready for gate review:**

- Chart shows `Math.random()` candles instead of real broker data
- Signal panel displays hardcoded/generated signals instead of engine output
- Trade list shows mock trades instead of real executed positions
- API route returns stub/placeholder data instead of real computed results
- Any `generateDemo*()`, `mockData`, or `// TODO: replace with real data` in production code paths

Demo data is acceptable **during development** for UI layout work. By gate review time, the feature must use real data or the gate checklist must explicitly mark those items as ❌ NOT PASSING.

```
❌ "Dashboard renders beautifully with demo candles → Sprint 5 done"
✅ "Dashboard renders beautifully with demo candles → UI shell works, 
    but gate items 'Chart renders from Deriv candle stream' = ❌ FAIL 
    → Sprint stays in 🔨 In Progress"
```

#### Rule 4: One Sprint At A Time — No Parallel Work

```
❌ "Sprint 3 types done → start Sprint 4 types → start Sprint 5 UI"
✅ "Sprint 3 fully working → developer says GO → THEN start Sprint 4"
```

Building horizontal layers across sprints (all types → all routes → all UI) creates the illusion of progress while nothing actually works end-to-end. Each sprint is a **vertical slice** — DB schema → service logic → API route → UI → tested with real data.

The only exception: if a sprint explicitly defines that certain functionality is deferred to a later sprint in its gate checklist (e.g., "Broker WebSocket candle streaming is Sprint 5's responsibility, not Sprint 2's"), that's documented and acceptable.

#### Rule 5: The "Can I Actually Use This?" Pre-Check

Before presenting ANY module for gate review, the agent must answer these questions honestly:

1. **Does this feature use REAL data?** (not Math.random, not hardcoded arrays)
2. **Does the API actually call the external service?** (not just write to DB and return)
3. **Would a real user accomplish their goal?** (not just see a pretty screen)
4. **Are there any `// TODO` or placeholder implementations in the critical path?**

If ANY answer is "no" → the module is not ready. The agent must fix those items first or explicitly report them as failing gate items.

#### Rule 6: Sprint Transition Protocol

Before starting ANY new sprint, the agent MUST post this exact format:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SPRINT TRANSITION REQUEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Completed: Sprint X — [name]

Gate Checklist Results:
  ✅ [gate item that passes — with evidence]
  ✅ [gate item that passes — with evidence]  
  ❌ [gate item that fails — with explanation]

What To Test (step by step):
  1. [exact action developer should take]
  2. [what they should see]
  3. [edge case to try]

Known Limitations:
  - [honest list of what doesn't work yet]

Requesting: Permission to start Sprint Y — [name]
Blocked by: [anything from Sprint X that Sprint Y needs]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**The developer replies GO or NO-GO.** Nothing else triggers a sprint transition. Not "looks good," not a thumbs up, not silence. The exact word "GO."

#### Rule 7: Retrospective Before Transition

After the developer says GO on a sprint, the agent writes a brief retrospective BEFORE starting the next sprint:

- What went well (reusable patterns discovered, clean implementations)
- What went wrong (bugs found during gate, incorrect assumptions)
- What to watch for in the next sprint (known risks, dependency concerns)

This prevents repeating the same mistakes across sprints.

#### Rule 8: Audit Trail — Module Status File

The agent must maintain a `MODULE-STATUS.md` file at the project root (or docs root) that tracks every module's current status. Updated after every status change:

```markdown
| Module | Sprint | Status | Gate Result | Developer Sign-off |
|--------|--------|--------|-------------|-------------------|
| 01-auth-service | Sprint 1 | ✅ Complete | GO (date) | Developer confirmed |
| 03-broker-adapter | Sprint 2 | ✅ Complete | GO (date) | Developer confirmed |
| 04-signal-engine | Sprint 3 | 🔨 In Progress | — | — |
| 12-dashboard-ui | Sprint 5 | ⏸️ Blocked | Waiting for Sprint 3-4 | — |
```

This file is the single source of truth. If it says `🔨 In Progress`, the module is not done — regardless of what was said in chat.

#### Rule 9: Every Sprint Must End With Testable UI ⭐ v2.3

**This is the most important rule.** Every sprint must produce a matching UI that the developer can test through the browser. API-only sprints are not allowed.

If a sprint includes backend logic (signal engine, execution handler, risk service), there **must** be a corresponding UI screen or dashboard panel that displays or exercises that logic through the browser.

Why this matters:
- An agent can fake curl/Postman calls — a human clicking through the UI catches real integration issues
- UI testing inherently tests auth + API + DB + state management + error handling together  
- Sprints 1 and 2 are rock solid because they were tested through the UI by the developer
- If a feature has no UI path to test it, either build the UI or the sprint isn't done

```
❌ "Signal engine API works (tested with curl)" → Sprint done
✅ "Signal engine API works AND signals appear in the dashboard signal panel" → Ready for review

❌ "Risk service returns correct values (verified in Postman)" → Sprint done  
✅ "Risk service works AND risk status badge on dashboard shows real data" → Ready for review

❌ "Trade execution writes to DB (checked with SQL query)" → Sprint done
✅ "Trade execution works AND open trades list on dashboard shows the trade" → Ready for review
```

The developer's testing environment is the **browser** — not an API client. If the developer needs Postman or curl to verify a sprint, the sprint is not done.

#### Rule 10: UI Testing Guide Per Sprint ⭐ v2.3 (clarified v2.4)

**Every sprint gets its own dedicated testing guide.** This is the developer's step-by-step walkthrough to verify that sprint's deliverables. It is **user-centered** — written from the perspective of each user role interacting with the feature in the browser.

After each sprint, the agent must produce a **UI Testing Guide** in `docs/test-criteria/` that:

1. **Is a standalone file per sprint** — named `SPRINT-N-TESTING-GUIDE.md` (e.g., `SPRINT-6-TESTING-GUIDE.md`)
2. **Walks the developer through a step-by-step user journey in the browser** — "Go to /strategies → Click X → You should see Y"
3. **Tests from every relevant user role** — login as admin, signal, managed, free — and documents what each role should see vs. not see for the features in this sprint
4. **Covers happy path, error cases, and edge cases** — empty states, validation errors, permission denials
5. **Says exactly what to click, what to type, and what they should see** — no ambiguity
6. **Does NOT require API clients (Postman, curl, etc.)** — all testing happens through the browser UI
7. **Includes a role reference table** specific to this sprint's features — what each user type should and shouldn't see
8. **Uses the bug report format** — "If you see Z instead of Y, that's a bug"
9. **Tests REAL connected UI, not dummy data** — every screen the developer tests must display data that flows end-to-end: database → API → hook → component. If a field shows a hardcoded value, placeholder text, or demo data instead of real data from the database/broker/engine, that is a bug. The testing guide must explicitly tell the developer what real data to expect (e.g., "You should see the engine name you selected during creation, not a placeholder") so they can distinguish real from fake.

**File structure:**
```
docs/test-criteria/
├── TESTING-GUIDE.md                    # Master guide (cumulative, covers all sprints)
├── SPRINT-1-TESTING-GUIDE.md           # Sprint 1 specific tests
├── SPRINT-2-TESTING-GUIDE.md           # Sprint 2 specific tests
├── SPRINT-3-TESTING-GUIDE.md           # Sprint 3 specific tests
├── SPRINT-6-TESTING-GUIDE.md           # Sprint 6 specific tests
└── ...
```

**Rules:**
- The **per-sprint guide** is the primary deliverable. It ships with the sprint and is referenced in the gate review.
- The **master `TESTING-GUIDE.md`** is a cumulative document that gets updated after each sprint to include the new features. It reads like a full product walkthrough from login to every feature.
- A sprint is **not ready for gate review** until its per-sprint testing guide exists.
- The per-sprint guide must be **self-contained** — the developer should be able to follow it without reading any other document. Include prerequisites (e.g., "You need a broker connection from Sprint 3") at the top.

---

### 🛫 Mandatory Pre-Flight Checklist ⭐ v2.2

> **The agent MUST run through this entire checklist before saying "ready for gate review."** This is not optional. If any item fails, the agent keeps working. The developer's job starts ONLY at step 15 (UI testing). Everything before that is the agent's responsibility to verify.

This checklist is the agent's internal quality gate. It prevents the pattern where the agent declares something "done" based on vibes, type checks, or pretty UI that runs on fake data.

**Run this checklist top-to-bottom. Do NOT skip steps. Do NOT reorder.**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
AGENT PRE-FLIGHT CHECKLIST — RUN BEFORE EVERY GATE REVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PHASE A: CODE INTEGRITY
────────────────────────
□  1. Type check passes
      Run: `pnpm check-types` (or turbo equivalent)
      ALL packages must pass. Zero errors.
      If it fails → fix before continuing.

□  2. No lint errors in modified files
      Run linter on all files touched in this sprint.
      If it fails → fix before continuing.

□  3. No `// TODO`, `// HACK`, `// FIXME` in critical paths
      Search all files created/modified this sprint.
      TODOs in non-critical paths (future enhancements) are OK.
      TODOs in the happy path = NOT ready.

□  4. No demo/mock/placeholder data in production code paths
      Search for: Math.random, generateDemo, mockData,
      hardcoded arrays, placeholder, faker, dummy
      If found in code that runs in production → replace with real.
      Demo data in dev-only seed scripts is OK.

PHASE B: FUNCTIONALITY VERIFICATION
─────────────────────────────────────
□  5. Every API route returns real data
      For each API route in this sprint:
      - Does it query/write to the real database?
      - Does it call the real external service (if applicable)?
      - Does it return computed results (not stubs)?
      If any route returns hardcoded/stub data → fix.

□  6. Every service function has real implementation
      For each service in this sprint:
      - Does it contain actual business logic?
      - Are external API calls real (not commented out)?
      - Does it handle errors (not just throw generic)?
      If any service is a skeleton → implement.

□  7. Every UI component is wired to real data
      For each component in this sprint:
      - Does it call a real API via hooks (not use local state with fake data)?
      - Does the data flow: DB → API → Hook → Component?
      - Does the component handle loading/error/empty states?
      If any component uses demo data → wire to real API.

□  8. External integrations actually connect
      For each external service (broker API, email, WebSocket):
      - Does the code establish a real connection?
      - Has it been tested with real credentials?
      - Does it handle connection failures gracefully?
      If any integration is stubbed → implement.

PHASE C: UI VERIFICATION
─────────────────────────
□  9. Every sprint feature is testable through the browser
      For each feature in this sprint:
      - Can the developer see/use it in the UI?
      - Does it require Postman/curl to verify? If yes → build UI.
      If any feature has no browser path → add matching UI.

□ 10. Per-sprint UI Testing Guide exists
      Check: docs/test-criteria/SPRINT-N-TESTING-GUIDE.md exists for this sprint.
      If not → create it before presenting gate review.
      Guide must be: step-by-step click-through, user-centered,
      tests from every relevant role, no API clients needed.
      Also update the master TESTING-GUIDE.md with this sprint's features.

□ 11. Role-based access verified visually
      Login as each role and confirm:
      - Correct components visible/hidden
      - Correct buttons enabled/disabled
      - Correct data shown per role

PHASE D: GATE CHECKLIST VERIFICATION
──────────────────────────────────────
□ 12. Read the sprint's gate checklist from 10-development-plan.md
      Open the file. Find this sprint's "Developer Gate" section.
      Copy every gate item.

□ 13. Verify each gate item against real code
      For EVERY line in the gate checklist:
      - Can I trace this requirement to actual working code?
      - Not "the file exists" — but "the feature WORKS"
      Example: "Chart renders from Deriv candle stream"
        ❌ Chart component exists and renders demo candles
        ✅ Chart component receives real candles from Deriv WebSocket

□ 14. Mark gate items honestly
      For each gate item, assign:
        ✅ PASS — verified working with real data/functionality
        ❌ FAIL — not implemented, uses stubs, or broken
      DO NOT mark ✅ unless you can prove it works.

□ 15. If ANY gate item is ❌ → STOP
      Go back and fix the failing items.
      Do NOT proceed to gate review with known failures
      UNLESS the failure is explicitly documented in the
      sprint plan as "deferred to Sprint X."

PHASE E: REGRESSION CHECK
──────────────────────────
□ 16. Previous sprints still work
      Verify that changes in this sprint didn't break:
      - Auth flow (can still login)
      - Broker connection (can still validate)
      - Any previously passing gate items
      If regression found → fix before continuing.

□ 17. Type check passes AGAIN (after all fixes)
      Run `pnpm check-types` one final time.
      This catches any regressions from fixes in steps 1-16.

□ 18. `pnpm dev` runs without errors
      Both engine and web must start cleanly.
      No Prisma errors, no missing env vars, no crashes.

PHASE F: DEVELOPER HANDOFF
────────────────────────────
□ 19. Prepare gate review with Sprint Transition Protocol
      Use the EXACT format from Rule 6.
      Include:
      - Every gate item with ✅/❌ and evidence
      - Link to per-sprint UI Testing Guide (SPRINT-N-TESTING-GUIDE.md)
      - Known limitations (honest)
      
□ 20. WAIT for developer
      Post the gate review. Stop working on this sprint.
      The developer will now test through the UI.
      The developer will follow the UI Testing Guide.
      The developer replies GO or NO-GO.

      If GO → write retrospective (Rule 7) → start next sprint
      If NO-GO → developer describes issues → fix → re-run checklist from step 1

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**The workflow is:**
```
Agent builds → Agent runs pre-flight (steps 1-18) → Agent presents gate review (step 19)
→ Developer tests through UI using Testing Guide (step 20) → Developer says GO/NO-GO
→ If NO-GO: Agent fixes → Agent re-runs pre-flight from step 1
→ If GO: Retrospective → Next sprint
```

**The developer never sees a gate review until the agent has passed ALL 18 internal checks.** This means:
- The developer is not debugging type errors (agent catches those)
- The developer is not finding demo data (agent catches that)
- The developer is not discovering stub APIs (agent catches that)
- The developer is not using Postman/curl (agent ensures everything is testable in the browser)
- The developer's ONLY job is to follow the UI Testing Guide and confirm it works

**If the agent cannot pass its own pre-flight checklist, it keeps working.** It does not present a gate review with known failures. The only exception is gate items explicitly marked as deferred in the development plan.

---

### Rollback Safety

> 💡 *Why:* Sometimes a module doesn't work out. The architecture assumption was wrong, the API doesn't behave as expected, or the feature direction changed. You need to be able to undo without wrecking everything else.

**Module isolation guarantees rollback safety:**
- Each module has its own folder, types, and tests
- Modules consume other modules through documented contracts (types, hooks, API endpoints)
- Removing a module means deleting its folder and its references — not untangling spaghetti
- If Module 05 fails, Modules 01-04 still work perfectly

**When to roll back:**
- The module is fundamentally wrong (not just buggy — architecturally wrong)
- The developer wants to take a different approach
- An external dependency changed and invalidated the module's design

**How to roll back:**
1. Mark module as `📋 Planned` (reset to spec)
2. Delete the implementation (code, not the documentation)
3. Update the module doc with lessons learned
4. Re-implement with the new approach

---

## **18. Continuous Refinement**

As development progresses, update documentation and iterate on designs.

> 💡 *Why:* Improvement is iterative. The process itself should evolve alongside the project.

### **Ongoing Activities**

- **Update Module Docs** - When implementation differs from plan
- **Refactor** - Improve code quality as patterns emerge
- **Optimize** - Address performance bottlenecks
- **Add Tests** - Increase coverage of edge cases
- **Document Learnings** - Capture lessons for future modules

### **Retrospective Per Module**

After completing each module:
## Module Retrospective: XX-module-name

### What Went Well
- Item 1
- Item 2

### What Could Improve
- Item 1
- Item 2

### Lessons Learned
- Lesson 1
- Lesson 2

### Actions for Next Module
- [ ] Action 1
- [ ] Action 2

**Output:**
- Living documentation
- Continuous improvement
- Knowledge capture

---

## Quick Reference: Step-by-Step Checklist

### Phase 0: Codebase Audit (Brownfield Only)
- [ ] 0.1. Map the existing system (apps, services, APIs)
- [ ] 0.2. Identify reusable infrastructure (use-as-is, adapt, build-new)
- [ ] 0.3. Document existing patterns (conventions, code style)
- [ ] 🚦 **DEVELOPER GATE** — Audit is accurate, scope is agreed

### Phase 1: Discovery
- [ ] 1. Define what is to be built
- [ ] 2. Identify users and personas
- [ ] 3. Document user needs
- [ ] 4. Map user journeys
- [ ] 🚦 **DEVELOPER GATE** — Requirements are complete and realistic

### Phase 2: High-Level Design
- [ ] 5. Plan MVP and phases
- [ ] 6. Design data schema
- [ ] 7. Research tech stack
- [ ] 🚦 **DEVELOPER GATE** — MVP scope, schema, and tech stack approved

### Phase 3: Module & Architecture
- [ ] 8. Identify and list all modules
- [ ] 9. Create module documentation structure
- [ ] 10. Write technical plan per module
- [ ] 11. Define folder structure
- [ ] 🚦 **DEVELOPER GATE** — Module breakdown and dependencies validated

### Phase 4: Frontend Design
- [ ] 12. Document screens per module
- [ ] 13. List components per module
- [ ] 🚦 **DEVELOPER GATE** — Screen designs cover all journeys

### Phase 5: Execution Planning
- [ ] 14. Create development plan
- [ ] 15. Setup environment ⭐
- [ ] 16. Prepare codebase scaffolding
- [ ] 🚦 **DEVELOPER GATE** — Environment runs, build order confirmed

### Phase 6: Development (Per Module)
- [ ] 17. Build modules in order — **complete runs**
  - [ ] Module 01: 📋 → 🔨 → 🧪 → ✅ (developer confirmed)
  - [ ] Module 02: 📋 → 🔨 → 🧪 → ✅ (developer confirmed)
  - [ ] Module 03: ... and so on
- [ ] 18. Continuously refine

---

## Module Documentation Quick Reference

### Backend Module Includes:
- Dependencies list
- Users & personas
- User needs & journeys
- Data schema (tables owned)
- API design (endpoints)
- Service layer (business logic)
- Technical plan
- Development tasks

### Frontend Module Includes:
- Dependencies list
- Users & personas
- User needs & journeys
- Screens
- Components
- State management
- API consumption
- Technical plan
- Development tasks

### Shared Module Includes:
- Purpose
- Type definitions
- Utilities
- Conventions
- Usage examples

---

## Important Notes

### ⚠️ Critical Rules

1. **Never skip module documentation** - It's the foundation for implementation
2. **Always respect dependency order** - Build lower-numbered modules first
3. **Complete one module before starting next** - No half-finished modules
4. **Keep module documentation updated** - It should reflect reality
5. **Test each module independently** - Ensure it works before integration
6. **Developer gates every transition** - LLM never self-promotes a module to complete
7. **Follow existing patterns** - In brownfield projects, consistency beats cleverness
8. **Errors are colocated per module** - Every module owns its errors in its own `errors.ts`
9. **Test criteria before handoff** - No module is "ready for testing" without a verification checklist
10. **Shared packages first** - Check `@atp/shared-utils`, `@atp/shared-types`, `@atp/api-contracts` before writing any utility, type, or formatter. Never duplicate what exists (see §Shared Package Reuse)
11. **No inline formatting** - Use `formatCurrency()`, `formatRelative()`, etc. from `@atp/shared-utils`. Never raw `Intl.NumberFormat` or `toLocaleString()`
12. **Type check gate** - `pnpm check-types` must pass with 0 errors before any module is marked complete (see §Type Check Gate)
13. **Use installed libraries** - Check `package.json` before adding new dependencies (see §Established Libraries)
14. **Credentials never in responses** - Encrypted tokens, API keys, and secrets are NEVER returned in any API response
15. **Enforce permissions server-side** - Every API route that modifies data or accesses protected resources must check permissions, not just authentication. Use a `requirePermission()` helper, not inline role checks (see §Roles, Permissions & Access Control)
16. **Centralize client-side route access** - Define route-to-role mappings in a single config file enforced at the layout level. Never scatter `requiredRole` guards across individual pages — new pages inherit rules from their route prefix, access changes are one-line edits, and auditing is trivial
17. **Use `apiFetch` for all client-side API calls** — Never use raw `fetch()` in UI code. Use the `apiFetch()` wrapper (`@/lib/api-fetch`), which throws typed `ApiError` with `.status` and `.code` so the global error handler can detect auth-fatal errors (see §Global API Error Handling)
18. **Every page with `useQuery` must render error state** — Use `<QueryError>` (`@/components/ui/query-error`) when a query fails. A page that shows an infinite spinner on API error is a bug, not a TODO
19. **Verify active user on every protected request** — JWT sessions are long-lived. An admin may deactivate a user after login. The `requirePermission()` / `requireAuth()` guards must re-check the DB for `isActive` status on every request, not trust the stale JWT

### 🛡️ Error Handling Convention — Colocated Per Module

Errors are **not** centralized in one god file. Each module owns its own `errors.ts`, colocated with its service code. Shared infrastructure (types + response helper) lives in `lib/errors/`.

#### Folder Structure

```
lib/
  errors/
    types.ts           ← AppErrorDef type + httpError() helper (shared infra)
    common.ts          ← COMMON_ERRORS (validation, not-found, unauthorized)
    index.ts           ← re-exports types + common + httpError
  auth/
    errors.ts          ← AUTH_ERRORS (EMAIL_NOT_VERIFIED, INVALID_CREDENTIALS, etc.)
    auth-service.ts
    token-service.ts
  broker/
    errors.ts          ← BROKER_ERRORS (CONNECTION_FAILED, etc.)
    broker-service.ts
  signals/
    errors.ts          ← SIGNAL_ERRORS
    signal-service.ts
```

#### The Rule

> Every module has an `errors.ts`. Need auth errors? → `lib/auth/errors.ts`. Need broker errors? → `lib/broker/errors.ts`. Always the same place.

#### Error Shape — Every API Error Follows This Format

```json
{
  "error": {
    "code": "EMAIL_NOT_VERIFIED",
    "message": "Please verify your email before logging in",
    "field": "email"
  }
}
```

- `code` — machine-readable, client uses for logic (e.g., show resend button)
- `message` — human-readable, client displays directly to user
- `field` — optional, for validation errors

#### What's Shared vs Per-Module

| Shared (`lib/errors/`) | Per-module (`lib/auth/errors.ts`) |
|---|---|
| `AppErrorDef` type | Error codes + messages for that domain |
| `httpError()` response helper | Nothing else — just the error map |
| `COMMON_ERRORS` (used everywhere) | |

#### Usage

```ts
// In an auth route
import { httpError } from "@/lib/errors";
import { AUTH_ERRORS } from "@/lib/auth/errors";

return httpError(AUTH_ERRORS.EMAIL_NOT_VERIFIED);

// With override message or field
import { COMMON_ERRORS } from "@/lib/errors";

return httpError(COMMON_ERRORS.VALIDATION, {
  message: "Password must be at least 8 characters",
  field: "password",
});
```

#### Adding Errors for a New Module

1. Create `lib/{module}/errors.ts`
2. Define errors as `const` satisfying `Record<string, AppErrorDef>`
3. Import `httpError` from `@/lib/errors` in routes
4. Import the module's errors from `@/lib/{module}/errors`

#### Client-Side Pattern

The client reads `error.code` for logic and `error.message` for display:

```ts
const data = await res.json();
// Logic
if (data.error?.code === "EMAIL_NOT_VERIFIED") showResendButton();
// Display
setError(data.error?.message); // Already user-friendly from server
```

> 💡 *Why:* One mega errors file becomes unmaintainable at scale. Colocated errors mean each module is self-contained — you can delete a module folder and its errors go with it. The shared infra (`types.ts`, `httpError()`) stays tiny and stable.*

### 🌐 Global API Error Handling — Client-Side

The server returns structured errors. The client must handle them **globally** so that auth failures, deactivated accounts, and permission denials are caught consistently — no page left showing an infinite spinner.

#### The 3-Layer Architecture

| Layer | File | Responsibility |
|-------|------|----------------|
| **`apiFetch`** | `@/lib/api-fetch` | Replaces raw `fetch()`. Throws typed `ApiError` with `.status` and `.code` parsed from the `{ error: { code, message } }` envelope |
| **Global TanStack Query handler** | `@/components/providers.tsx` | `QueryCache.onError` + `MutationCache.onError` catch `ApiError` globally. 401 / `ACCOUNT_DEACTIVATED` → `signOut()` + redirect. 403 → toast. Auth errors skip retry |
| **`<QueryError>`** | `@/components/ui/query-error` | Reusable component every page uses when `useQuery` returns an error. Shows message + "Try again" button. Prevents infinite loading |

#### `apiFetch` — The Typed Fetch Wrapper

Every client-side data-fetching call uses `apiFetch` instead of raw `fetch()`:

```ts
import { apiFetch } from "@/lib/api-fetch";

// GET
const users = await apiFetch<ListUsersResponse>("/api/auth/users?page=1");

// POST/PATCH with body
const updated = await apiFetch<UserSummary>(`/api/auth/users/${id}`, {
  method: "PATCH",
  body: { role: "signal" },  // auto JSON.stringify + Content-Type
});
```

On non-2xx responses, it throws `ApiError` (not generic `Error`), which the global handler can discriminate.

#### Global Error Handler (TanStack Query)

Configured in `Providers` via `QueryCache` and `MutationCache`:

- **401 or `SESSION_EXPIRED` or `ACCOUNT_DEACTIVATED`** → toast the message → `signOut({ redirectTo: "/login" })` — session is dead, force re-auth
- **403 (permission denied)** → toast the error message — user stays on page but sees what went wrong
- **Auth errors skip retry** — TanStack Query's `retry` function returns `false` for 401/403 `ApiError` instances. Retrying won't fix auth problems

#### `<QueryError>` — Every Page's Error State

Every page that uses `useQuery` must destructure `error` and `refetch`, then render `<QueryError>` when the query fails:

```tsx
const { data, isLoading, error, refetch } = useQuery({ ... });

{error && <QueryError error={error} onRetry={() => refetch()} />}
{!error && isLoading && <Skeleton ... />}
{!error && !isLoading && data && ( /* success UI */ )}
```

The component shows:
- "Access denied" for auth errors (no retry button — global handler handles redirect)
- "Something went wrong" + retry button for transient errors

#### Why This Matters

Without this architecture:
- A deactivated user sees an infinite spinner (API returns 403, UI has no error state)
- A session-expired user gets a blank page (API returns 401, nothing catches it)
- Each page re-invents error handling differently (inconsistent UX)

With this architecture:
- Deactivated user is automatically signed out with a clear message
- Expired session redirects to login with the reason
- Every page handles errors the same way — loading, error, success — no exceptions

> 💡 *Why:* The global handler is your safety net. Individual pages don't need to know about auth errors — the `Providers` layer handles them. Pages only need to render `<QueryError>` for their own query-specific errors (network, business logic). This separation means adding a new page automatically gets auth error handling for free.*

### 📦 Shared Package Reuse — No Duplication

Before writing any utility, formatting function, or type — **check if it already exists in a shared package**.

| Package | Contains | Example |
|---------|----------|---------|
| `@atp/shared-utils` | `formatCurrency()`, `formatPnL()`, `formatPercent()`, `formatRelative()`, `formatTradingDate()`, `encrypt()`, `decrypt()`, constants | Currency display, relative dates, AES-256-GCM encryption |
| `@atp/shared-types` | `UserRole`, `BrokerStatus`, `SignalStatus`, `TradeStatus`, `Timeframe`, etc. | Domain type unions matching Prisma enums |
| `@atp/api-contracts` | Zod schemas + TypeScript interfaces for all API endpoints | Request/response validation |
| `@atp/broker-adapters` | `IBrokerAdapter` interface + trading types (`Candle`, `OrderParams`, `Position`) | Broker abstraction layer |

#### Rules

1. **Never duplicate** a function that exists in a shared package — import it
2. **Never inline** `new Intl.NumberFormat(...)` — use `formatCurrency()` from `@atp/shared-utils`
3. **Never inline** `new Date().toLocaleString()` — use `formatRelative()` or `formatTradingDate()` from `@atp/shared-utils`
4. **Never create** local type aliases for domain types — import from `@atp/shared-types`
5. If a utility is needed in 2+ modules, move it to the appropriate shared package
6. If an external library already does the job well and is already installed (check `package.json`), use it instead of writing from scratch

> 💡 *Why:* Duplicated logic is the #1 source of inconsistency bugs. A currency formatted as "$1,234" in one place and "1234.00 USD" in another confuses users and makes bugs hard to trace. Every inline `Intl.NumberFormat` is a future inconsistency waiting to happen.*

### 🔐 Roles, Permissions & Access Control (RBAC)

If the system has more than one type of user, define **who can do what** as early as authentication. Roles without enforcement are decoration — they need to gate API routes, UI elements, and data access.

#### Choosing the right approach

Pick the simplest model that fits the product. You can migrate upward later — the key is that route-level enforcement (`requirePermission("x")` or `requireRole("x")`) stays the same regardless of where the lookup happens.

| Approach | How it works | Best for |
|----------|-------------|----------|
| **Role check** | Each route checks `session.user.role === "admin"` | ≤2 roles, prototyping |
| **Code-defined permission map** | A `ROLE_PERMISSIONS` object maps roles → permission strings. Routes check permissions, not roles. | Fixed product tiers, small-to-medium apps with predictable role growth |
| **DB-driven RBAC** | Roles and permissions stored in tables (`Role`, `Permission`, `RolePermission`). Assigned per-user or per-org. | Multi-tenant SaaS, enterprise clients who define custom roles, marketplace platforms |
| **Attribute-based (ABAC)** | Decisions based on user attributes, resource attributes, and context (time, IP, etc.) | Complex compliance requirements, fine-grained conditional access |

> 💡 *Why choose early:* Retrofitting access control is expensive. If every API route just checks `session?.user?.id` (authenticated?) but never checks what that user is allowed to do, adding authorization later means touching every route.

#### What to define

Regardless of approach, document these during planning:

1. **Roles** — every distinct user persona (end user tiers, staff roles, system actors)
2. **Permissions** — granular actions (`broker:add`, `trade:execute`, `user:manage`, `system:kill-switch`)
3. **Role → Permission mapping** — which role gets which permissions
4. **Hierarchy** — does `admin` inherit everything from `managed`? Is there a wildcard (`"*"`)?
5. **Enforcement points** — where checks happen (API routes, middleware, UI conditionals)

#### Implementation principles

1. **Check permissions, not roles** in business logic. `requirePermission("broker:add")` is more maintainable than scattering `if (role === "admin" || role === "managed")` checks. Adding a new role that can add brokers means updating one map entry, not every route.

2. **Enforce server-side, always.** Client-side role checks (hiding buttons, tabs) improve UX but are not security. Every API route must independently verify permissions.

3. **Fail closed.** If a permission check fails or the role is unknown, deny access. Never default to "allow."

4. **Make it auditable.** Whether it's a code object or DB tables, anyone should be able to answer "what can role X do?" by looking at one place.

5. **Separate authentication from authorization.** Auth answers "who are you?" Authorization answers "what can you do?" Keep them in different files/functions.

6. **Centralize client-side route access.** Don't scatter role checks across individual pages — define a single route-access configuration that maps route prefixes to required roles, and enforce it at the layout level. This keeps access rules auditable, prevents missed gates on new pages, and means changing who can access a route is a one-line edit in one file. The sidebar/navigation should read from the same role information so hidden routes stay hidden.

#### Code-defined example (for reference)

```ts
// permissions.ts — single source of truth
const ROLE_PERMISSIONS: Record<string, readonly string[]> = {
  free:    [],
  signal:  ["broker:read", "broker:add", "signal:read"],
  managed: ["broker:read", "broker:add", "signal:read", "trade:execute", "trade:read"],
  admin:   ["*"],
};

function hasPermission(role: string, permission: string): boolean {
  const perms = ROLE_PERMISSIONS[role];
  if (!perms) return false;
  return perms.includes("*") || perms.includes(permission);
}
```

```ts
// API route usage
const session = await requirePermission("broker:add"); // 403 if denied
```

#### DB-driven example (for reference)

```
Tables: Role, Permission, RolePermission (junction), UserRole
Lookup: user → roles → permissions → check
Cache: Redis or in-memory with TTL to avoid per-request DB hits
```

> 💡 *Why:* The permission model shapes the entire API surface. A route that anyone can call today becomes a security hole tomorrow when you add a lower-tier plan. Defining this alongside authentication — not as an afterthought — ensures every endpoint is protected from the start.*

### ✅ Type Check Gate

**Every module must pass type check before being considered complete.**

After finishing development on any module:
1. Run `pnpm check-types` (runs `turbo run check-types` across all packages)
2. **All packages** must show **0 errors**
3. If any package fails, fix before moving to the next task

This is a **hard gate** — do not skip it, do not defer it. Catching type errors at module completion is 10x cheaper than finding them during integration.

```bash
# Must run this before marking any module complete
pnpm check-types

# Expected output:
# Tasks:    7 successful, 7 total
# (all packages pass)
```

> 💡 *Why:* TypeScript is your first line of defense. A type error caught during development costs minutes to fix. The same error caught during integration costs hours because you have to trace it across multiple modules.*

### 🔧 Established Libraries — Use What's Installed

Before adding a new dependency, check if these already-installed libraries cover the need:

| Library | Purpose | When to Use |
|---------|---------|-------------|
| `zod` | Schema validation | All request/response validation via `@atp/api-contracts` |
| `@tanstack/react-query` | Server state | All data fetching, caching, mutations in UI |
| `react-hook-form` + `@hookform/resolvers` | Form state | All forms with validation |
| `sonner` | Toast notifications | Success/error feedback in UI |
| `zustand` | Client state | Global client state (NOT server-derived data) |
| `date-fns` | Date manipulation | Complex date math, timezone ops (simple formatting → use `@atp/shared-utils`) |
| `recharts` | Charts/graphs | Analytics & dashboard visualizations |
| `jose` | JWT/token ops | Verification/reset tokens |
| `bcryptjs` | Password hashing | Auth password operations |
| `ws` | WebSocket client | Server-side broker connections |

#### Rules

1. **Check `package.json` first** — if a library does what you need and is already installed, use it
2. **Don't add competing libraries** — e.g., don't add `axios` when `fetch` + `@tanstack/react-query` covers it
3. **Prefer shared-utils over external libs** for simple operations — e.g., `formatCurrency()` over `currency.js`
4. **If you must add a new dep** — justify why nothing existing covers the need

> 💡 *Why:* Every new dependency adds bundle size, maintenance burden, and potential security surface. The stack is deliberately lean — use what's there before reaching for something new.*

### 🎯 Success Criteria

A well-executed modular development approach results in:
- ✅ Clear boundaries between modules
- ✅ Parallel development capability
- ✅ Easy debugging (issues isolated to modules)
- ✅ Simple onboarding (learn one module at a time)
- ✅ Maintainable codebase (changes localized)
- ✅ Reusable modules (can be extracted or replaced)
- ✅ Traceable progress (you know exactly what works and what doesn't)
- ✅ Safe rollback (any module can be reverted without breaking others)

---

## Anti-Patterns: What NOT to Do ⭐ NEW

These are the traps that Developer×LLM collaboration falls into. Each one wastes time, creates tech debt, and leads to projects that stall.

### ❌ 1. "Build Me a POS" (The Brain-Dead Prompt)

**What it looks like:** Developer gives a one-line prompt with a massive scope. LLM generates 5000 lines of code across 40 files. None of it works together. Developer can't test it because nothing runs end-to-end.

**Why it fails:** The LLM has no context about your existing system, no understanding of which parts are hard, and no way to validate its own output. It generates plausible-looking code that's internally inconsistent.

**The fix:** Follow the phases. Discovery → Design → Modules → Build one at a time. The LLM should never generate more than one module's worth of code before the developer validates.

---

### ❌ 2. "Keep Going" (The No-Gate Trap)

**What it looks like:** LLM finishes Module 01, immediately starts Module 02, then 03. By Module 05, the developer finally tests and discovers Module 01 doesn't actually work. Now Modules 02-05 are all built on a broken foundation.

**Why it fails:** Without developer testing between modules, errors compound. Each module assumes the previous one works. When it doesn't, you unravel everything.

**The fix:** Enforce the gate. The developer tests Module 01 and says GO before the LLM touches Module 02. No exceptions.

---

### ❌ 3. "Let Me Refactor Everything" (The Scope Creep Agent)

**What it looks like:** LLM is asked to build Module 03 (orders). While implementing, it notices Module 01 (auth) could be "improved." It refactors the auth module's internal structure, changes the session format, and updates the API client patterns — breaking Module 02 in the process.

**Why it fails:** Completed modules are stable. Changing them to suit a new module violates the isolation principle and invalidates the developer's previous testing.

**The fix:** If a completed module needs changes, the LLM flags it to the developer: "Module 03 needs X from Module 01 that doesn't exist. I recommend adding Y to Module 01's contract." The developer decides whether to approve the change and re-test.

---

### ❌ 4. "I'll Handle Everything" (The Over-Engineering Agent)

**What it looks like:** LLM is asked to build a product grid. It generates: product grid + search + infinite scroll + offline caching + analytics tracking + product recommendations + A/B testing framework. The spec asked for a grid that shows products.

**Why it fails:** Every extra feature is extra surface area for bugs, extra code to maintain, and extra cognitive load for the developer reviewing it. Over-engineering in early modules delays progress on later modules that matter more.

**The fix:** Build exactly what the module spec says. If the LLM thinks something should be added, it proposes it — the developer decides whether it's in scope for this module or deferred to a future phase.

---

### ❌ 5. "It Works in Theory" (The Untested Module)

**What it looks like:** LLM says "Module X is complete" but the developer hasn't run the app. Code looks right. TypeScript compiles. But when you actually click the button... nothing happens. Or it crashes. Or it calls an endpoint that doesn't exist.

**Why it fails:** LLMs can generate syntactically correct code that's semantically wrong — calling phantom APIs, using wrong response shapes, misunderstanding state lifecycle. Only running the code reveals these issues.

**The fix:** "Complete" means the developer has used the feature as a real user would. Not "the code compiles." Not "the tests pass." But "I logged in, I saw the products, I tapped one, the modifier sheet appeared, I added it to the cart, the total was correct."

---

### ❌ 6. "Let's Start Over" (The Reset Addiction)

**What it looks like:** Something isn't working in Module 04. Instead of diagnosing the specific issue, the developer or LLM says "let's just rebuild this module from scratch." Then Module 05 hits an issue and they rebuild that too. Progress evaporates.

**Why it fails:** Rebuilds discard everything — including the parts that worked. The new version often has the same fundamental issue because the root cause was never understood.

**The fix:** Diagnose first, fix surgically. The LLM explores the actual error (logs, network requests, state inspection), identifies the specific break, and applies a targeted fix. Only reset a module if the architecture is fundamentally wrong — not because of a bug.

---

### ❌ 7. "I Already Know This Codebase" (The No-Audit Brownfield)

**What it looks like:** LLM skips Phase 0 and starts building. It creates a new auth system when one already exists. It invents new API patterns that conflict with established ones. It proposes a database schema for tables that already exist.

**Why it fails:** Existing codebases have history, conventions, and constraints. Ignoring them creates an inconsistent system where the new code doesn't fit with the old code — leading to integration nightmares later.

**The fix:** Always do Phase 0 for brownfield projects. Even if the developer says "I know the codebase," the LLM should still explore because the developer might not remember every endpoint, and the LLM needs to see the patterns firsthand to follow them.

---

### ❌ 8. "Types Compile = Feature Complete" (The Compilation Trap) ⭐ v2.2

**What it looks like:** LLM builds Sprint 3 (Signal Engine). Creates TypeScript types, service classes, API routes. Runs `turbo check-types` — 7/7 passing. Declares sprint complete. Moves to Sprint 4, then Sprint 5. Developer finally tests and discovers: the signal engine never connected to the broker WebSocket, the chart shows `Math.random()` candles, and the Execute button writes to DB but never places an order with the broker.

**Why it fails:** TypeScript compilation checks syntax and types — not behavior. A function that's typed correctly but returns hardcoded data will compile perfectly. The agent confuses "the code is valid" with "the feature works." This is especially insidious because the developer sees "7/7 passing" and assumes things work.

**Real example from this project:**
```
Sprint 3: "Signal engine types and routes built → check-types passes → done"
  Reality: Engine never subscribed to Deriv candle feed. Zero real signals generated.

Sprint 5: "Dashboard chart renders beautifully → check-types passes → done"  
  Reality: Chart showed Math.random() demo candles. No real data.
```

**The fix:** After `check-types` passes, the agent must ask: *"If I remove all demo/mock data, does this feature still produce output?"* If the answer is no, it's not done — it's a UI mockup with types. See **Hard Enforcement Rules 2-5** above.

---

### ❌ 9. "Horizontal Layers First" (The Skeleton Trap) ⭐ v2.2

**What it looks like:** LLM builds all types across Sprint 3-5. Then all API routes across Sprint 3-5. Then all UI across Sprint 3-5. Each individual layer "works" (types compile, routes respond, UI renders), but nothing works end-to-end because the layers were never connected vertically within a single sprint.

**Why it fails:** Horizontal building creates the illusion of progress — 3 sprints look 80% done when they're actually 0% done functionally. You end up with a wide, shallow system where nothing works instead of a narrow, deep system where three things work completely.

**The fix:** Vertical slices. Sprint 3 means: Deriv WebSocket connects → candles stream in → indicators compute → patterns detected → signal emitted → signal stored in DB → signal appears in API → ALL OF THIS WORKS before touching Sprint 4. See **Hard Enforcement Rule 4**.

---

### ❌ 10. "The API Works in Postman" (The API-Only Sprint) ⭐ v2.3

**What it looks like:** LLM builds a complete backend for Sprint 3 — risk service, signal engine, execution handler. Tests everything with curl calls and SQL queries. Declares it working. But there's no UI to verify any of it. The developer has to fire up Postman and manually construct API requests to test.

**Why it fails:** 
- An agent can generate curl commands that hit happy paths — real users don't follow happy paths
- API testing doesn't verify auth guards, loading states, error handling, or role-based visibility
- The developer's testing environment is the **browser**, not an API client
- Sprints 1-2 proved this: they were tested through the UI and are rock solid. Sprints 3-5 were "tested" with type checks and were broken.

**The fix:** Every sprint must end with matching UI. If Sprint 3 adds a signal engine, the dashboard must show signals. If Sprint 4 adds execution, the open trades list must show executed trades. The developer tests everything by clicking through the app — never by crafting API requests. See **Hard Enforcement Rules 9-10**.

---

## Appendix: Module Templates

See the following template files:
- `templates/backend-module-template.md`
- `templates/frontend-module-template.md`
- `templates/shared-module-template.md`
- `templates/module-task-breakdown.md`

---

*This framework is designed for Developer×LLM collaboration on projects of any scale — from simple features (few modules) to complex systems (many modules). The key is discipline: one module at a time, developer validates before moving on, and every piece of the system is independently testable and traceable. Adjust the depth of documentation based on project complexity, but never skip the gates.*
