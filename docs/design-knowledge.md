# AI design knowledge v0.1 — reusable across projects
2026-12-03. This is our own synthesis and evaluation framework, not a claim that upstream skills are installed or audited. Star counts are volatile and not a quality or security criterion.

| Reference | Role / adoption rule |
| --- | --- |
| [Hallmark](https://github.com/Nutlope/hallmark) | Avoid generic AI UI; inspect composition, hierarchy, redundant cards and styling. |
| [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Establish audience, design tokens, typography, accessibility and responsive rules first. |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Art direction; choose a coherent editorial or brand language, avoid decoration without purpose. |
| [Scroll World](https://github.com/oso95/scroll-world) | Optional immersive narrative; not for information-heavy scholarly pages. Candidate URL, verify before use. |
| [Jakub's Skills](https://github.com/jakubkrehel/skills) | Detail and interaction craft; keyboard, focus, spacing, animation restraint. |
| [Frontend Slides](https://github.com/zarazhangrui/frontend-slides) | Standalone HTML presentations for lectures; separate from the site. |
| Diagram Design (cathrynlavery) | Publication diagrams; verify exact upstream repository and license before use. |
| [Archify](https://github.com/tt-a1i/archify) | Semantic architecture and workflow diagrams; distinguish evidence from conceptual models. |
| [AI Website Cloner](https://github.com/JCodesMore/ai-website-cloner-template) | Analyze public examples; do not copy proprietary assets, branding or code without rights. |
| [Stitch Skills](https://github.com/google-labs-code/stitch-skills) | Design-system extraction / prototyping; use only with configured access. |
| [Impeccable](https://github.com/pbakaus/impeccable) | Critique, audit, polish; verify actual browser behavior. |

## Workflow
1. Identify purpose, audience, reading order, primary tasks and constraints. Read DESIGN.md before editing.
2. Choose one visual direction; set semantic colors, typography, spacing, component states and responsive breakpoints. Avoid gratuitous badges, gradients, shadows, pill buttons and dashboard cards.
3. Preserve content, semantics, existing API contracts and publication controls. Prefer native controls, lightweight SVG and local CSS. Do not introduce remote code or unnecessary libraries.
4. Check at 320, 375, 393, 768, 1024, 1440 CSS px; test keyboard/focus, 200% zoom, contrast (WCAG AA), touch targets, reduced motion, long titles, code, tables, empty/error/loading states. Confirm no horizontal page overflow. Verify actual devices or browser automation; distinguish static checks from browser checks.
5. Review before/after screenshots, test core functionality, inspect diff, then release through existing CI. Verify production and keep rollback available.
6. Record decisions and failures in project DESIGN.md. Do not execute third-party installation scripts without reviewing source, licenses, permissions, pinned version and dependencies. Never send secrets or unpublished research to external services. A skill can inform a design without being installed.

## Per-project visual direction
Academic sites: editorial hierarchy, readable Japanese serif headings, restrained ink/paper palette, source-led diagrams. Fiction: art direction and narrative motion. Finance: legibility and data-first controls. Publishing: typography and book-led hierarchy. One brand system per project; common safety and testing standards.
