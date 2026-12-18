# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- Added English/Spanish (`en` / `es`) internationalization for the portfolio home page with automatic browser locale detection (`navigator.languages` / `navigator.language`) and a manual `EN | ES` switch persisted in `localStorage` (`/cv` remains English-only):
  - Domain locale model and resolution logic (`src/domain/Locale.ts`, `src/domain/Locale.test.ts`).
  - Typed EN/ES UI dictionaries (`src/infrastructure/i18n/`) and Spanish job/project datasets (`data/jobsData.es.json`, `data/projectsData.es.json`), with locale-aware `JobRepository` and `ProjectRepository` (`src/infrastructure/i18n/i18n.test.ts`).
  - `LocaleProvider` (`src/components/i18n/LocaleProvider.tsx`) and `LanguageSwitch` (`src/components/languageSwitch/LanguageSwitch.tsx`, `languageSwitch.module.scss`) integrated into `NavBar` and all home page sections.
- Added B2B Services section (`src/components/services/Services.tsx`, `src/components/services/services.module.scss`) between About and Work on the Home page, plus a `Services` navigation link in `NavBar.tsx`.
- Added 3 Avionics & Copper architecture SVG covers under `public/images/projects/`: `case-study-mcp-platform.svg`, `case-study-llm-eval.svg`, and `case-study-process-automation.svg`.
- Created interactive `LogoHexM` SVG isotype component (`src/components/logo/LogoHexM.tsx`, `src/components/logo/logoHexM.module.scss`) featuring an open-base hexagon, 3 internal vertical bars forming an "M", and an afterburner hover animation (`thrustPulse` / `corePulse`).
- Added SVG favicon (`public/favicon.svg`) with the new Hexagon M mark.
- Added `.nvmrc` pinning Node.js `26` (Active LTS).
- Added `"engines": { "node": ">=26.0.0" }` to `package.json`.
- Added changelog update requirement prior to commits in `agents.md`.
- Initialized `CHANGELOG.md`.
- Added agent skill configuration and lockfile (`.agents/`, `skills-lock.json`).


### Changed
- **Language Selector Dropdown & Placement**:
  - Converted `LanguageSwitch` (`src/components/languageSwitch/LanguageSwitch.tsx`, `languageSwitch.module.scss`) into a compact, extensible dropdown menu driven by `SUPPORTED_LOCALES`, and moved it from `NavBar` (`src/components/navBar/NavBar.tsx`, `navBar.module.scss`) into `Footer` (`src/components/footer/Footer.tsx`, `footer.module.scss`).
- **About Me Copy Update**:
  - Updated `about.paragraphs` in `src/infrastructure/i18n/en.ts` and `src/infrastructure/i18n/es.ts` to reflect a product-focused framing, services/integrations work, process automation value, and systems/bottlenecks perspective from Siemens and Airbus projects.
- **Professional Branding, Experience & Case Studies Standardization**:
  - Standardized headline/title across Hero (`Presentation.tsx`), metadata (`layout.tsx`), and `personalData.json` to `"Senior Software Engineer — AI Agents & Process Automation"`, and rewrote Hero tagline, About Me (`About.tsx`), Services (`Services.tsx`), Mercado Libre bullets (`data/jobsData.json`), `/cv` summary (`src/app/cv/page.tsx`), case study copy (`data/projectsData.json`), and SVG footer labels in a direct engineering tone.
  - Updated Mercado Libre experience (`01-2026 -> Present`) in `data/jobsData.json` with the new role title, 6 impact bullets, and tags (`Go`, `MCP`, `AI Agents`, `Generative AI`, `Clean Architecture`, `Observability`).
  - Updated `/cv` accent colors (`src/app/cv/page.tsx`, `src/app/cv/page.module.scss`) to the Avionics & Copper palette (`#121316`, `#1C1E24`, `#5A6070`, `#C8644B`, `#E07A5F`) while preserving the original `Georgia, serif` typography and layout, added categorized Technical Skills & Languages (`skillCategories` in `data/personalData.json` and `src/domain/PersonalInfo.ts`), updated the contact line to include `mstefanutti.com`, and polished experience (`data/jobsData.json`) and education (`data/education.json`) entries.
  - Fixed active job tab border visibility in `src/components/jobs/jobs.module.scss` by raising `.highlight` above `.tabButton` (`z-index: 3`) and setting `border-left-color` / `border-bottom-color` to `var(--accent-primary)` on `.tabButtonActive`.
  - Replaced legacy projects (`Sneakers shop`, `Movies App`, `Weather App`) in `data/projectsData.json` with 3 technical case studies plus PokeApp (retaining its original `./images/pokemon.gif` cover, live demo, and GitHub links), extended `src/domain/Project.ts` with optional `subtitle`, and updated `MainProject.tsx` / `mainProject.module.scss` to render 16:9 `object-cover` covers without clipping.
- **Avionics & Copper Redesign (`Look & Feel`)**:
  - Updated global CSS custom properties in `src/app/globals.css` to the `Avionics & Copper` color palette (`#121316` background, `#1C1E24` surface, `#F3F4F6` primary text, `#9CA3AF` secondary text, `#E07A5F` aeronautical copper primary accent, and `#F2CC8F` technical amber secondary accent).
  - Updated Hero section (`src/components/presentation/Presentation.tsx`, `src/components/presentation/presentation.module.scss`) with the new professional title (`"Senior Software Engineer — AI Agents & Process Automation"`), copper/amber visual hierarchy, and updated lead statement highlighting scalable backend architecture, MCP servers, and process automation.
  - Updated `data/personalData.json` and `src/app/layout.tsx` metadata with the new role title and description, plus `suppressHydrationWarning` on root document tags.
  - Replaced airplane icon across `NavBar`, `SectionTitle`, and `src/resources/paper-plane.svg` with the new Hexagon M isotype.
  - Harmonized section styles across `About`, `Jobs`, `MainProject`, `Contact`, `SocialMedia`, `NavBar`, and `Footer` to use the `Avionics & Copper` surface and accent tokens.
- **Jobs Tab Selector & Hydration Fixes**:
  - Removed `assetPrefix: "."` from `next.config.js` and aligned `"dev"` script in `package.json` (`next dev --webpack`) so client hydration chunks load reliably in both dev and static export builds.
  - Hardened `Jobs` tab selector (`src/components/jobs/Jobs.tsx`, `src/components/jobs/jobs.module.scss`) with inline `--activeTabId` CSS custom properties, explicit hidden panel classes (`.tabPanelHidden`), `pointer-events: none` on `.highlight`, and safe handling for empty `companyWebSite` links.
  - Fixed HTML phrasing/nesting in `Icon.tsx` (`<span>` wrapper), `SocialMedia.tsx` (`<li>` wrapper for email link), and `About.tsx` (styled `<a>` button).
- **Node.js 26 LTS Upgrade & Agent Documentation**:
  - Updated GitHub Pages workflow (`.github/workflows/nextjs.yml`) to read Node version from `.nvmrc` (`node-version-file: ".nvmrc"`).
  - Upgraded `@types/node` from `25.5.0` to `26.6.12` in `package.json` and `pnpm-lock.yaml`.
  - Updated `agents.md` for Node.js `v26.x` / `nvm use`, aligned directory structure (`src/resources/`, removed nonexistent `src/application/`), and committed Next.js 16 managed agent rule/upgrade blocks.
- **Security & Vulnerability Fixes**:
  - Configured dependency overrides in `pnpm-workspace.yaml` to remediate security advisories reported in GitHub Dependabot and `pnpm audit`:
    - Updated `css-what` to `>=8.1.0` (resolved to `8.1.0`) to fix 3 CSS selector parsing/serialization advisories (GHSA-4x64-245j-54h4 / Dependabot #178, GHSA-2xp8-p559-r942 / Dependabot #177, GHSA-9j36-46c5-8qff / Dependabot #176).
    - Updated `minimatch@>=7.0.0 <11.0.8` to `>=11.0.8` (resolved to `11.0.12`) to fix globparts amplification DoS and `minimatch.escape()` mismatch advisories (GHSA-c859-jr93-m5j4 / Dependabot #174, GHSA-g3hv-75wg-m249 / Dependabot #171).
    - Updated `vite` to `>=8.3.5` (resolved to `8.3.5`, matching Dependabot PR #97) to fix 5 advisories in `vite` and `launch-editor` (GHSA-587h-7wmj-h5pm / Dependabot #166, GHSA-698v-4r3x-3vcv / Dependabot #165, GHSA-r825-w8mm-5pxw / Dependabot #167, GHSA-rq7h-c2jc-7f22, GHSA-9jrq-w75r-8gcw).
    - Updated `zod` to `>=4.6.6` (resolved to `4.6.7`) to fix memory exhaustion vulnerability when validating oversized constrained collections (GHSA-mrhx-c7xc-m3w5).
    - Updated `sharp` to `0.35.5` to fix CVE-2026-96889 in bundled `librsvg` (GHSA-wq5f-xc86-pv6w, Dependabot #164).
    - Updated `brace-expansion@^5` to `5.0.12` to fix 6 denial-of-service vulnerabilities (GHSA-3jxr-9vmj-r5cp, GHSA-q2hr-2g5m-vwhr, GHSA-mh99-v99m-4gvg, GHSA-rgw5-rvv9-x895, GHSA-6j4f-fj2g-mc7p, GHSA-qhr7-859c-m2p7, Dependabot #106 and #160).
    - Updated `@babel/core` to `>=7.29.7` to address arbitrary file read vulnerability via `sourceMappingURL` comments (GHSA-4x5r-pxfx-6jf8, Dependabot #104).
    - Updated `yaml` to `>=2.8.3` to fix stack overflow vulnerability in nested collections (GHSA-48c2-rrv3-qjmp).
    - Updated `@eslint/plugin-kit` to `>=0.3.4` to fix regular expression denial of service in `ConfigCommentParser` (GHSA-xffm-g5w8-qvg7).
  - Updated `pnpm-lock.yaml` with patched resolutions.
- **Dependencies & Build Tooling**:
  - Moved `@svgr/webpack` from `dependencies` to `devDependencies` in `package.json`.
  - Moved `eslint` and `eslint-config-next` from `dependencies` to `devDependencies` in `package.json`.
  - Cleaned `next.config.js` by removing obsolete experimental `mdxRs` flag and commented-out loader wrappers.
  - Regenerated lockfile (`pnpm-lock.yaml`), pruning 233 unused packages.
- **Testing Configuration**:
  - Configured `passWithNoTests: true` in `vitest.config.ts` to allow the test suite to pass cleanly without failing when zero test suites remain.
- **Assets & Icons**:
  - Pruned icon barrel (`src/resources/icons.tsx`) to import and export only the 8 active icons (`chevronDown`, `email`, `github`, `link`, `linkedin`, `menu`, `paperPlane`, `twitter`).
  - Narrowed `Icons` TypeScript type in `src/components/icon/Icon.tsx` to active icon keys.
  - Normalized Twitter/X icon (`src/resources/twitter.svg`) to standard 24x24 `viewBox` with `fill="currentColor"`, matching margins and sleek brand proportions.
- **Documentation**:
  - Updated `docs/architecture.md` to align with the Clean Architecture layers for the portfolio and CV without blog references.
  - Updated `agents.md` directory structure to remove `data/articles/` and references to filesystem MDX reading.
  - Completed and checked off all checklist items in `docs/todo/01-remove-blog-functionality.md`.
  - Completed and checked off all checklist items in `docs/todo/02-remove-dead-legacy-files.md`.
  - Completed and checked off all checklist items in `docs/todo/03-prune-dependencies-and-clean-config.md`.
  - Completed and checked off all checklist items in `docs/todo/04-prune-unused-svg-assets.md`.

### Removed
- Removed the Services section (`<Services />`) from `src/app/page.tsx` and its `/#services` navigation link from `src/components/navBar/NavBar.tsx` for now.
- Removed the hero `lead` subtitle from `src/components/presentation/Presentation.tsx`, `src/infrastructure/i18n/types.ts`, `src/infrastructure/i18n/en.ts`, and `src/infrastructure/i18n/es.ts` (and updated `src/infrastructure/i18n/i18n.test.ts`).
- Removed third-party inspiration attribution from `Footer` (`src/components/footer/Footer.tsx`).
- **Unused SVG Assets & Imports**:
  - Removed 13 unreferenced SVG assets from `src/resources/`: `arrow-left.svg`, `arrow-right.svg`, `check.svg`, `chevron-right.svg`, `chevron-up.svg`, `close.svg`, `codely.svg`, `facebook.svg`, `info.svg`, `instagram.svg`, `play.svg`, `tiktok.svg`, and `twitch.svg`.
  - Removed unused `Icon` import from `src/components/about/About.tsx`.
- **Blog & MDX Dependencies**:
  - Removed blog-specific runtime dependencies: `next-mdx-remote`, `@mdx-js/loader`, `@mdx-js/react`, `@next/mdx`, `dayjs`, `glob`, `reading-time`, `rehype-autolink-headings`, `rehype-code-titles`, `rehype-highlight`, and `rehype-slug`.
  - Removed MDX types package: `@types/mdx`.
- **ESLint Compatibility Packages**:
  - Removed obsolete ESLint compatibility wrappers: `@eslint/eslintrc` and `@eslint/js`.
- **Legacy Prototype & Template Files**:
  - Removed obsolete standalone test HTML mockup (`test.html`).
  - Removed leftover Create-React-App HTML template (`public/index.html`).
  - Removed empty placeholder skills data file (`data/skils.json`).
  - Removed commented-out icon button component and its stylesheet (`src/components/icon/InconButton.tsx`, `src/components/icon/iconButton.module.scss`).
  - Removed orphaned duplicate LinkedIn SVG asset (`src/components/socialmedia/linkedin.svg`).
  - Removed unused Next.js MDX configuration adapter (`mdx-components.tsx`).
- **Presentation Routes**:
  - Removed Next.js App Router blog pages and layout (`src/app/blog/page.tsx`, `src/app/blog/layout.tsx`, `src/app/blog/page.module.scss`).
  - Removed dynamic article routes and MDX client renderer (`src/app/blog/[slug]/page.tsx`, `src/app/blog/[slug]/MdxContent.tsx`, `src/app/blog/[slug]/slug.module.scss`).
  - Next.js build now only generates `/`, `/_not-found`, and `/cv`.
- **UI Components**:
  - Removed blog navigation bar component and stylesheet (`src/components/blogNavBar/BlogNavBar.tsx`, `src/components/blogNavBar/blogNavBar.module.scss`).
  - Removed blog header component and stylesheet (`src/components/blog-header/BlogHeader.tsx`, `src/components/blog-header/blogHeader.module.scss`).
  - Removed article card and card container components and stylesheets (`src/components/article-card/ArticleCard.tsx`, `src/components/article-card/ArticleContainer.tsx`, `src/components/article-card/articleCard.module.scss`, `src/components/article-card/articles.module.scss`).
  - Removed dead/commented-out blog navigation link from `src/components/navBar/NavBar.tsx`.
- **Data Files**:
  - Removed markdown article files from `data/articles/` (`an_example.mdx`, `ejemplo.mdx`, `solid.mdx`).
- **Domain Layer**:
  - Removed `Article`, `Frontmatter`, `Post`, and `ArticleMetadata` entities from `src/domain/Article.ts`.
- **Application Layer**:
  - Removed article application service and its unit tests (`src/application/article.service.ts`, `src/application/article.service.test.ts`).
- **Infrastructure Layer**:
  - Removed MDX file repository adapter and its unit tests (`src/infrastructure/file-managment/mdx-file-repository.ts`, `src/infrastructure/file-managment/mdx-file-repository.test.ts`).
