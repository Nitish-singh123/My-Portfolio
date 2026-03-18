# Personal E-Portfolio Website Specification

## Project Overview
- **Project Name**: Personal Portfolio
- **Type**: Single-page responsive website
- **Core Functionality**: A clean, modern personal portfolio showcasing skills, qualifications, and projects with easy customization
- **Target Users**: Professionals seeking to showcase their work

---

## UI/UX Specification

### Layout Structure

**Sections (in order):**
1. **Header/Navigation** - Sticky navbar with logo and nav links
2. **Hero** - Full viewport intro section with name and tagline
3. **About** - Profile image + bio
4. **Skills** - Skill cards with progress indicators
5. **Qualifications** - Timeline-style education history
6. **Projects** - Grid of project cards (optional section)
7. **Contact** - Contact form + social links
8. **Footer** - Copyright + quick links

**Responsive Breakpoints:**
- Mobile: < 768px (single column, hamburger menu)
- Tablet: 768px - 1024px (2 columns where applicable)
- Desktop: > 1024px (full layout)

### Visual Design

**Color Palette:**
- Light Mode:
  - Background: #FAFBFC (soft off-white)
  - Surface: #FFFFFF
  - Primary: #2D3748 (dark slate)
  - Accent: #6366F1 (indigo)
  - Accent Hover: #4F46E5
  - Text Primary: #1A202C
  - Text Secondary: #718096
  - Border: #E2E8F0

- Dark Mode:
  - Background: #0F172A (deep navy)
  - Surface: #1E293B
  - Primary: #F1F5F9
  - Accent: #818CF8 (lighter indigo)
  - Accent Hover: #A5B4FC
  - Text Primary: #F8FAFC
  - Text Secondary: #94A3B8
  - Border: #334155

**Typography:**
- Font Family: 'Outfit' (headings), 'Source Sans 3' (body)
- Hero Heading: 4rem (desktop), 2.5rem (mobile)
- Section Headings: 2.5rem (desktop), 1.75rem (mobile)
- Body Text: 1rem
- Small Text: 0.875rem

**Spacing System:**
- Section Padding: 100px vertical (desktop), 60px (mobile)
- Container Max Width: 1200px
- Card Padding: 24px
- Element Gap: 16px / 24px / 32px

**Visual Effects:**
- Card Shadow (light): 0 4px 20px rgba(0,0,0,0.08)
- Card Shadow (dark): 0 4px 20px rgba(0,0,0,0.3)
- Border Radius: 12px (cards), 8px (buttons), 50% (avatars)
- Transitions: all 0.3s ease

### Components

**Navigation:**
- Logo/Name on left
- Nav links: About, Skills, Qualifications, Projects, Contact
- Theme toggle button (sun/moon icon)
- Mobile: Hamburger menu with slide-in drawer
- Sticky on scroll with backdrop blur

**Hero Section:**
- Animated typing effect for tagline
- CTA button to scroll to contact
- Subtle gradient background with floating shapes

**About Section:**
- Circular profile image (placeholder with initials)
- Bio text (2-3 paragraphs)
- "Download CV" button

**Skills Section:**
- Grid of skill cards (3 columns desktop, 2 tablet, 1 mobile)
- Each card: Icon, skill name, progress bar with percentage
- Progress bar animates on scroll into view

**Qualifications Section:**
- Vertical timeline with connecting line
- Timeline items: School/Uni name, degree, year, description
- Alternating left/right on desktop, all left on mobile

**Projects Section (Optional):**
- 3-column grid of project cards
- Each card: Image placeholder, title, description, tech tags, links

**Contact Section:**
- Two columns: Form on left, info on right
- Form fields: Name, Email, Message (textarea)
- Submit button with loading state
- Social links: GitHub, LinkedIn, Twitter, Email

**Footer:**
- Simple centered design
- Copyright text + back to top button

### Animations

- **Scroll Reveal**: Sections fade in and slide up on scroll
- **Skill Bars**: Animate from 0 to target percentage
- **Hover Effects**: Cards lift slightly, buttons change color
- **Theme Toggle**: Smooth color transition
- **Nav Links**: Underline slide animation on hover

---

## Functionality Specification

### Core Features

1. **Smooth Scrolling**: Clicking nav links scrolls smoothly to section
2. **Sticky Navigation**: Navbar stays at top on scroll with blur effect
3. **Dark/Light Mode**: Toggle button switches theme, persists in localStorage
4. **Mobile Menu**: Hamburger opens/closes slide menu
5. **Scroll Animations**: Elements animate in as they enter viewport
6. **Form Handling**: Basic form validation, visual feedback on submit
7. **Responsive Design**: Adapts seamlessly across all screen sizes

### User Interactions
- Click nav link → smooth scroll to section
- Click theme toggle → switch light/dark mode
- Click hamburger → open/close mobile menu
- Hover card → lift animation
- Scroll → trigger reveal animations
- Submit form → show success message (simulated)

### Data Handling
- All content stored in JavaScript object for easy editing
- Theme preference stored in localStorage
- No backend required (form is demo only)

### Edge Cases
- Missing profile image → show initials placeholder
- Long skill names → truncate with ellipsis
- Empty form fields → show validation error
- Very small screens → stack all elements vertically

---

## Acceptance Criteria

1. ✅ Page loads without errors
2. ✅ All sections visible and properly styled
3. ✅ Navigation links scroll to correct sections
4. ✅ Theme toggle works and persists
5. ✅ Mobile menu opens and closes
6. ✅ Animations play on scroll
7. ✅ Form validates input
8. ✅ Responsive on mobile, tablet, desktop
9. ✅ Code is well-commented and editable
10. ✅ All placeholder content is clearly marked

---

## Content Structure (Editable)

```javascript
const portfolioData = {
  name: "Your Name",
  title: "Your Title/Tagline",
  bio: "Your biography text...",
  skills: [
    { name: "Skill Name", level: 85, icon: "icon-class" }
  ],
  qualifications: [
    { school: "School Name", degree: "Degree", year: "2020-2024", description: "..." }
  ],
  projects: [
    { title: "Project", description: "...", tags: ["tag1"], links: {} }
  ],
  social: {
    github: "url",
    linkedin: "url",
    email: "email"
  }
}
```