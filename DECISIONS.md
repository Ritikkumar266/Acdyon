# DECISIONS.md

## 1. Why this approach over the obvious alternative?

I chose to build FlowForge as an interactive product experience rather than a static marketing page. The obvious alternative was to create a conventional SaaS landing page with a hero section, feature cards, screenshots, and a single CTA.

Instead, I made the product itself the primary demonstration. The homepage introduces FlowForge through an interactive workspace where users can explore projects, tasks, AI assistance, focus sessions, and workflow states. This makes the value proposition tangible instead of relying only on marketing copy.

I also avoided fabricated testimonials, user counts, customer logos, and unsupported metrics, as required by the challenge. The interface uses product interactions and realistic example workflow data instead of pretending these are real customers or production statistics.

## 2. One trade-off made under the time limit

The main trade-off was depth versus backend functionality. I prioritized a polished, responsive frontend with meaningful interactions and local React state rather than spending the available time building a real authentication system, database, and production backend.

With a real week, I would connect the workspace to a persistent backend, add authentication, synchronize tasks across sessions, and make the AI assistant use a real API with streaming responses. I would also add automated accessibility and responsive visual regression testing.

## 3. AI tools and personal verification

I used AI tools during development for brainstorming interaction patterns, generating implementation starting points, debugging React/Vite issues, and refining UI/UX ideas.

I did not treat generated output as final. I personally integrated the components, tested the interactions in the browser, fixed dependency and runtime errors, checked responsive layouts, and verified the production build. I also changed generated UI ideas when they did not fit the product—for example, replacing a basic focus timer and notification-style Easter egg with interactions that are actually connected to the FlowForge experience.

The final implementation was reviewed manually to ensure that I could explain the components, state changes, interactions, and design decisions used in the project.