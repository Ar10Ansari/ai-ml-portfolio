# E2E Test Report

## Test Environment
- **Target**: Local Production Preview (`http://localhost:4173/` built via `vite build`)
- **Browser Engine**: Headless Google Chrome via Chrome DevTools Protocol (`e2e_suite.py`, SwiftShader ANGLE WebGL)
- **External Link Verification**: Python `urllib.request` HTTP `GET` checks

## Test Cases & Results

| ID | Category | Test Case | Expected Behavior | Observed Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| E2E-01 | Hero & Animation | Wait for loader unmount and verify `initialFX` character reveal & positioning | `heroFirstCharOpacity === "1"`, `h3OverlapsH2a === false`, `h2aOverlapsH2b === false` | `heroCharCount: 17`, `heroFirstCharOpacity: "1"`, `h3Bottom: 425.8`, `h2aTop: 443.8`, `h2aBottom: 485.8`, `h2bTop: 498.8` | **PASS** |
| E2E-02 | Navigation | Click navbar `#about`, `#work`, `#contact` anchors | Smooth scroll moves viewport (`scrollY > 0`) to target sections | `#about` scrolled cleanly to `scrollY: 900`, `#work` and `#contact` reachable | **PASS** |
| E2E-03 | About Section | Verify text copy, last word reveal, and resume download link | Exact 2-paragraph copy visible (`lastWordOpacity === "1"`), href `/abdul_rehman_ansari_resume.pdf` | Full text verified verbatim, `lastWordOpacity: "1"`, `download: "Abdul_Rehman_Ansari_AI_Engineer.pdf"` | **PASS** |
| E2E-04 | Resume PDF | Fetch `/abdul_rehman_ansari_resume.pdf` | HTTP `200 OK` and valid `%PDF` binary header | `200 OK`, `%PDF` signature confirmed (`39,909` bytes) | **PASS** |
| E2E-05 | Career Section | Verify Experience (2), Education (2), Certifications (2) & readability | 6 total `.career-info-box` cards, readable opacity, no unrelated jobs | 6 cards (`Full-Stack Developer` Aashvo, `Freelance AI Image Generation Specialist`, SPPU, Jaipuria, PW Skills, GenAI for All), opacity `0.85`–`1` | **PASS** |
| E2E-06 | Featured Project | Verify only Aashvo renders with authentic `aashvo-homepage.png` | `projectCount === 1`, `complete === true`, `1440×900` natural size, no distortion | `projectCount: 1`, `imgSrc: "/images/aashvo-homepage.png"`, `naturalWidth: 1440`, `naturalHeight: 900` | **PASS** |
| E2E-07 | Project Modal | Click `View Details`, switch all 3 tabs, check links, press `Escape` | Modal opens with `role="dialog"`, renders Architecture diagram + Challenges, closes on `Escape` | `hasArch: true`, `hasChallenges: true`, `links: ["https://aashvo.vercel.app", "https://github.com/Ar10Ansari/aashvo"]`, `closedOnEscape: true` | **PASS** |
| E2E-08 | Tech Stack | Verify 3D TechStack header, subtitle, and WebGL `<canvas>` | `"MY TECHSTACK"` heading visible above `<canvas>` with floating spheres | Rendered cleanly in `final_techstack.png` (`391,510` bytes), zero overlap | **PASS** |
| E2E-09 | Contact & Links | Verify email, phone, location (`<span>`), social `rel="noreferrer"`, `aria-label` | Mailto, tel, no `#` anchor jump, `noreferrer`, aria labels present | `hasHashLink: false`, `rel: "noreferrer"`, `socialIconAria: ["GitHub Profile", "LinkedIn Profile"]` | **PASS** |
| E2E-10 | External URLs | Verify `aashvo.vercel.app`, `github.com/Ar10Ansari/aashvo`, `github.com/Ar10Ansari` | HTTP `200 OK` | All 3 URLs returned `200 OK` | **PASS** |
| E2E-11 | Responsive | Test `1920×1080`, `1440×900`, `1280×800`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800` | `scrollWidth <= innerWidth` (`overflowX === false`) on all 8 viewports | `overflowX: false` across all 8 viewports | **PASS** |
| E2E-12 | Console Errors & Cursor Glow | Monitor `window.error`/`unhandledrejection` and verify `.cursor-main === null` across all 5 sections | `0` runtime errors, `0` `.cursor-main` elements | `CONSOLE_EXCEPTIONS: 0`, `cursorMainCount: 0` across Hero/About/Work/TechStack/Contact | **PASS** |

## Visual Inspections
Screenshots verified via `read_file`:
- `final_hero.png`, `final_about.png`, `final_work.png`, `final_techstack.png`, `final_mobile.png`, `diag_modal.png`
