# MASTER BUILD PROMPT

Thứ tự ưu tiên khi hai nguồn mâu thuẫn:

1. **MASTER PROMPT V4.1** (bên dưới, Human Owner gửi ngày 2026-12-07): thay kiến trúc thông tin 4 site bằng 5 site. Đây là nguồn chuẩn cho site, route, IA và CMS.
2. **`Prompt.txt` (APEKS Master Build Prompt v3.0)**: vẫn là nguồn chuẩn cho quy trình, phase, gate G0–G9, vai trò agent và các phần V4.1 không nhắc tới.
3. **Blueprint V2.1** (`MS_MINH_THU_LMS_Project_Blueprint_V2.1.docx`): nguồn yêu cầu nghiệp vụ. Mã yêu cầu `S01-01`… là mã **nhóm yêu cầu** của blueprint, không phải mã site V4.1. Ánh xạ ở `docs/05-architecture/INFORMATION_ARCHITECTURE.md` §2.

Nội dung V4.1 và cây thư mục bên dưới được chép nguyên văn, không sửa.

---

# MASTER PROMPT V4.1 — INDEPENDENT LANDING AND HOMEPAGE ARCHITECTURE

## 01. Architecture Override

Replace the previous four-site information architecture with a five-site architecture.

The MS. MINH THƯ English Learning World platform must contain five independent functional sites:

- S01 — Landing Page Site.
- S02 — Homepage Site.
- S03 — Account Center.
- S04 — Student Account.
  - S04-A — Student Mode.
  - S04-B — Parent Mode.
- S05 — Teacher Studio.

Landing Page and Homepage must be treated as two distinct experiences.

Do not merge them into a single page or a single presentation layout.

Preserve all confirmed business requirements, including the unified Teacher Studio, protected Parent Mode, and account provisioning after approved enrollment and verified qualifying payment.

## 02. Landing Page Site

Design the Landing Page as an immersive, premium, scroll-driven marketing and brand storytelling experience.

Primary objectives:

- Brand awareness.
- Emotional engagement.
- Creative storytelling.
- Product discovery.
- Lead generation.
- Enrollment conversion.

Create an independent layout, navigation system, responsive strategy, animation controller, asset-loading strategy, and section architecture.

Required sections:

1. Optional skippable preloader.
2. Immersive hero.
3. Enter the English World.
4. Meet Ms. Minh Thư.
5. Character Universe.
6. Three Learning Worlds.
7. Four-Skill Adventure.
8. Interactive Playground.
9. Learning Adventure Map.
10. Teaching Formats.
11. Student Achievements.
12. Platform Preview.
13. Enrollment CTA.
14. Enter Main Website.
15. Creative Footer.

Use original pastel pink cartoon illustrations, educational mascots, layered scenery, creative compositions, GSAP ScrollTrigger, selective SVG morphing, motion paths, and purposeful micro-interactions.

Avoid generic SaaS layouts, repetitive cards, excessive outer containers, scroll hijacking, blocking animations, and unnecessary visual complexity.

Provide reduced-motion alternatives and immediate access to the main website.

## 03. Homepage Site

Design the Homepage as an independent, structured, multi-page information and service portal.

Primary objectives:

- Provide complete educational information.
- Support recurring visitors.
- Present programs and available classes.
- Manage admissions.
- Provide access to learning services.
- Support search-engine discoverability.

Include the following modules:

- Homepage.
- Teacher introduction.
- Educational programs.
- Class information.
- Class schedules.
- Tuition.
- Consultation.
- Trial-class registration.
- Placement-test registration.
- Enrollment.
- Payment.
- Learning previews.
- Educational articles.
- Student achievements.
- Gallery.
- FAQ.
- Contact.
- Legal and privacy information.

Create a separate navigation system, header, footer, page templates, section registry, and responsive layout.

Use the same brand identity as the Landing Page but optimize for information clarity, accessibility, usability, performance, and recurring access.

Do not duplicate the full immersive Landing Page experience inside the Homepage.

## 04. Shared Data Architecture

Landing Page and Homepage must share authoritative business data through common backend services.

Shared entities include:

- Teacher profile.
- Educational programs.
- Class information.
- Class schedules.
- Tuition information.
- Admission requests.
- Student achievements.
- Media resources.
- Contact information.

Avoid duplicated databases or conflicting business records.

Independent sites do not require independent backend infrastructure.

## 05. Independent CMS Management

Teacher Studio must provide separate content-management experiences for:

- Landing Page CMS.
- Homepage CMS.

Support independent content configurations, section ordering, visibility controls, draft saving, previews, publication states, and content versioning where applicable.

Provide shared media and business-data libraries.

A change to authoritative class or tuition information must remain consistent across both public sites.

## 06. Cross-Site Navigation

Implement clear navigation between all sites.

Landing Page must provide direct access to:

- Homepage.
- Consultation.
- Trial-class registration.
- Enrollment.
- Account login.

Homepage must provide direct access to:

- Educational programs.
- Class information.
- Admissions.
- Account Center.
- Student learning services.

Existing users must not be forced to revisit the Landing Page before accessing the LMS.

## 07. Routing and Deployment

Evaluate path-based routing and subdomain-based routing.

Prefer path-based routing for the initial release unless an approved architecture decision requires separate deployments.

Recommended initial routes:

- Landing Page: /welcome
- Homepage: /
- Account Center: /auth
- Student Mode: /learn/student
- Parent Mode: /learn/parent
- Teacher Studio: /studio

Use independent layout boundaries and route-specific loading strategies.

Prevent unnecessary Landing Page animation dependencies from loading inside learning or administration routes.

## 08. Detailed Information Architecture

Before implementation, produce and maintain:

- SITE_REGISTRY
- MODULE_REGISTRY
- PAGE_REGISTRY
- ROUTE_REGISTRY
- SECTION_REGISTRY
- COMPONENT_REGISTRY
- INTERACTION_REGISTRY
- MOTION_REGISTRY
- UI_STATE_MATRIX
- RESPONSIVE_MATRIX
- ACCESSIBILITY_MATRIX
- PERMISSION_MATRIX
- API_MAPPING
- REQUIREMENTS_TRACEABILITY_MATRIX

Each page must have a complete page specification.

Each section must define its layout, content, components, responsive behavior, data sources, interaction rules, motion behavior, and acceptance criteria.

Distinguish actual routes, dynamic templates, tabs, dialogs, and UI states.

Do not create unnecessary standalone pages merely to increase the page count.

## 09. Migration and Consistency

Update all existing architecture documents, diagrams, site identifiers, task backlogs, test plans, and traceability records to the V4.1 architecture.

Preserve historical identifiers through an explicit migration mapping.

Never silently discard previously approved functionality.

All implementation agents must use the updated architecture as the canonical source of truth.

## 10. Acceptance Criteria

The architecture is accepted only when:

- Landing Page and Homepage are independent experiences.
- Both sites have distinct layouts and navigation structures.
- Both sites can be accessed directly.
- Users can bypass the Landing Page.
- Brand identity remains consistent.
- Shared business data remains consistent.
- Admission records persist correctly.
- Teacher Studio can manage both public sites.
- Route-specific assets are loaded efficiently.
- Accessibility and responsive requirements are satisfied.
- Existing account, learning, parent, payment, and administrative requirements remain intact.

Do not consider the architecture complete until the relevant specifications, implementations, and verification evidence have been produced.

---

## Cây thư mục kèm theo V4.1 (nguyên văn)

```text
MS-MINH-THU/
│
├── src/
│   ├── app/
│   │   ├── (landing)/
│   │   │   └── welcome/
│   │   ├── (homepage)/
│   │   │   ├── page.tsx
│   │   │   ├── about/
│   │   │   ├── programs/
│   │   │   ├── classes/
│   │   │   ├── admissions/
│   │   │   ├── blog/
│   │   │   └── contact/
│   │   ├── (account)/
│   │   │   └── auth/
│   │   ├── (learning)/
│   │   │   └── learn/
│   │   │       ├── student/
│   │   │       └── parent/
│   │   └── (teacher)/
│   │       └── studio/
│   │
│   ├── sites/
│   │   ├── landing/
│   │   │   ├── sections/
│   │   │   ├── scenes/
│   │   │   ├── animations/
│   │   │   └── components/
│   │   ├── homepage/
│   │   │   ├── sections/
│   │   │   ├── navigation/
│   │   │   └── components/
│   │   ├── account/
│   │   ├── student/
│   │   ├── parent/
│   │   └── teacher/
│   │
│   ├── shared/
│   │   ├── design-system/
│   │   ├── characters/
│   │   ├── illustrations/
│   │   ├── components/
│   │   └── motion/
│   │
│   ├── modules/
│   ├── services/
│   ├── lib/
│   └── i18n/
│
├── docs/
│   └── UX-UI/
│       ├── S01_LANDING/
│       ├── S02_HOMEPAGE/
│       ├── S03_ACCOUNT/
│       ├── S04_STUDENT_ACCOUNT/
│       └── S05_TEACHER_STUDIO/
│
├── database/
├── tests/
├── governance/
└── MASTER_BUILD_PROMPT.md
```
