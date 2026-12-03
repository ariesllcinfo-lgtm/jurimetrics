# Jurimetrics design system v0.3
## Intent
A Japanese independent scholarly publication for law, data and computation. The primary tasks are reading public articles and exploring the computational lab. Tone: quiet, exact, editorial, not a SaaS dashboard. The site is a preview, not an official journal or judicial institution.
## Tokens
Paper #f8f7f2; ink #202d29; muted #53635b; accent #245c50; border #cbd1c6; surface #fffefa. Japanese Mincho/Georgia headings, system sans body; no external font calls. Fluid horizontal padding 18–64px, content shell max 1240px, article shell max 900px. Use semantic CSS variables from public/design.css.
## Composition
Editorial masthead; a single main headline and two reading/lab actions; explanatory SVG showing observation, modelling and validation, clearly labelled as conceptual; rule-separated research index rather than boxed cards; generous readable article column; existing lab with tabular numerals and explicit assumptions. Mobile at 760px uses a native disclosure navigation with 44px minimum summary height, single-column hero/lab; research index single-column at 480px. Tables/code scroll within article content, not the viewport. No automatic motion.
## Non-negotiable
Keep Notion as source of truth, explicit 公開可 gating, no-store APIs, noindex/nofollow preview, existing article URLs and calculation model. Do not expose drafts, secrets or private Notion content. Prefer local CSS, native controls and DOM textContent. Do not invent research metrics or affiliations.
## Acceptance
See docs/design-knowledge.md. Test navigation with keyboard and mobile, article list/detail/empty/error, long titles and table/code overflow, and lab defaults (100/90/80 => 90/72/28), extremes and resize. Confirm no horizontal body overflow at widths 320–1440. Verify noindex and API unchanged. Browser QA is required before production release.

## v0.4 direction (supersedes v0.3 visual tokens)
Scientific editorial: dark ink hero and computational lab, warm white reading surface, acid-green mathematical accents, original SVG, typography-led research index. Hallmark and Taste Skill source guidance consulted; selected rules applied. Full upstream lint and browser gate not installed or executed. Preserve all API and publication requirements above.

## v0.5 motion and palette (supersedes v0.4 acid accents)
User preference: no neon. Use muted bronze #c4ae88 on navy #17212b; paper reading area remains light. Hero type enters once; SVG lines draw progressively (normalized pathLength); section/index entries animate once at intersection without hiding content pending scripts; lab bars use scaleX rather than layout-changing width animation. Hover/focus, mobile menu and anchor scroll are restrained. Respect prefers-reduced-motion; no infinite decorative loops, no third-party motion libraries. Browser QA still required.
