# ClinicManager Design Guidelines

## Design Approach

**Selected Approach:** Design System-Based (Material Design + Healthcare UI Patterns)

**Justification:** Medical management systems require:
- Maximum clarity for critical medical data
- Consistent, learnable patterns for daily use
- Professional trust-building aesthetics
- Efficient data-dense interfaces

**Key Design Principles:**
1. Clarity over decoration - every element serves a functional purpose
2. Medical-grade professionalism in visual treatment
3. Scannable layouts for quick information access
4. Calm, focused color palette that reduces cognitive load

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 210 100% 45% (Medical Blue - trust, professionalism)
- Success: 145 65% 42% (Clinical Green - health, positive status)
- Warning: 35 95% 55% (Alert Orange - stock warnings)
- Danger: 0 75% 50% (Critical Red - urgent alerts)
- Neutral Gray Scale: 220 15% 95% (backgrounds), 220 10% 25% (text)

**Dark Mode:**
- Primary: 210 85% 60%
- Success: 145 55% 52%
- Warning: 35 90% 65%
- Danger: 0 70% 60%
- Backgrounds: 220 20% 12% (main), 220 18% 18% (cards)
- Text: 220 15% 95%

**Functional Colors:**
- Info: 200 95% 50% (exam results, notifications)
- Accent (minimal use): 280 60% 55% (admin features only)

### B. Typography

**Font Families:**
- Primary: 'Inter' (Google Fonts) - exceptional readability for medical data
- Monospace: 'JetBrains Mono' - medication codes, patient IDs

**Scale:**
- Headings: text-3xl (dashboard titles), text-2xl (module headers), text-xl (card headers)
- Body: text-base (standard content), text-sm (secondary info, table data)
- Small: text-xs (metadata, timestamps, status badges)

**Weights:**
- Semibold (600): Primary headings, important metrics
- Medium (500): Subheadings, table headers
- Regular (400): Body text, form labels

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Tight: p-2, gap-2 (table cells, badges)
- Standard: p-4, gap-4 (cards, form fields)
- Comfortable: p-6, gap-6 (sections, modals)
- Generous: p-8, gap-8 (page margins, major sections)

**Grid System:**
- Dashboard stats: 4-column grid (grid-cols-4) on desktop, 2-col on tablet, 1-col mobile
- Data tables: Full-width with horizontal scroll on mobile
- Forms: 2-column layout (grid-cols-2) for efficiency, single column mobile

**Container Widths:**
- Main content: max-w-7xl mx-auto
- Modals/Forms: max-w-2xl
- Data-heavy views: max-w-full with px-4 for edge padding

### D. Component Library

**Navigation:**
- Persistent sidebar (240px width) with role-based menu items
- Compact top bar with user info, notifications, quick actions
- Breadcrumb navigation for deep page hierarchies

**Dashboard Cards:**
- Stat cards: Large numbers (text-3xl font-semibold), descriptive labels below
- Color-coded by category (green=patients, blue=consultations, orange=exams, red=alerts)
- Shadow-sm on hover for subtle interactivity
- Include small trend indicators (↑ +12% this week)

**Data Tables:**
- Alternating row backgrounds for scannability
- Fixed header on scroll
- Action buttons (eye icon=view, pencil=edit, trash=delete) aligned right
- Status badges: rounded-full px-3 py-1 text-xs
- Pagination controls at bottom

**Forms:**
- Clear field labels (text-sm font-medium mb-1)
- Input styling: border rounded-md px-3 py-2, focus:ring-2 ring-primary
- Required field indicators (red asterisk)
- Inline validation messages (text-sm text-red-600)
- Submit buttons: Full width on mobile, auto-width desktop

**Patient Cards:**
- Avatar/initials on left (48px circle)
- Name (text-lg font-semibold), ID number (text-sm text-gray-500)
- Quick stats row: Age, Blood Type, Last Visit
- Primary action button on right

**Appointment Scheduler:**
- Calendar grid view with time slots
- Color-coded by doctor or appointment type
- Drag-drop capability indicators
- Today's appointments highlighted sidebar

**Medication Inventory:**
- List view with stock level bars
- Red highlight for items ≤ alert threshold
- Quick reorder button
- Expiration date warnings (yellow=<30 days, red=<7 days)

**Consultation Records:**
- Timeline view with date markers
- Expandable entries showing notes, prescriptions
- Doctor avatar + name + specialty
- Attached files section (lab results, images)

### E. Interactions & States

**Buttons:**
- Primary: Solid color fill, white text, shadow-sm
- Secondary: Outline style with transparent background
- Destructive: Red background for delete actions
- Disabled: Reduced opacity (opacity-50), no pointer events

**Loading States:**
- Skeleton screens for table loading
- Spinner overlays for form submissions
- Progress bars for data imports

**Feedback:**
- Toast notifications (top-right corner)
- Success: Green with checkmark icon
- Error: Red with X icon  
- Duration: 4 seconds auto-dismiss

**Hover States:**
- Table rows: Subtle background change (bg-gray-50 dark:bg-gray-800)
- Cards: Lift effect (transform scale-105, shadow-md)
- Buttons: Slight darkening of background color

### F. Medical-Specific Features

**Patient Search:**
- Global search bar in top navigation
- Search by: Name, ID, Phone, Email
- Instant results dropdown with recent patients

**Role-Based UI:**
- Admin: Full access, user management visible
- Doctor: Consultation focus, prescription tools prominent
- Receptionist: Appointment scheduling primary, limited medical data

**Critical Alerts:**
- Medication conflicts: Red banner with warning icon
- Allergy warnings: Persistent badge on patient records
- Overdue appointments: Yellow notification dot

### G. Images

**Dashboard Hero (Optional):**
- Small banner image (h-32) showing modern clinic setting
- Subtle overlay gradient to ensure text readability
- Position: Top of dashboard above stats cards

**Patient Profile Headers:**
- Placeholder medical icons for sections (stethoscope, pills, calendar)
- Use Heroicons medical set via CDN
- Size: w-6 h-6 in section headers

**Empty States:**
- Illustrative SVGs for empty lists (no patients, no appointments)
- Calming blue/green color scheme
- Include helpful action button below

**Icon Library:** Heroicons (via CDN) - consistent medical and UI icons

## Accessibility & Dark Mode

- Maintain 4.5:1 contrast ratio minimum for all text
- Dark mode: Consistent across all views including modals and dropdowns
- Form inputs: Visible borders in both modes
- Focus indicators: 2px ring in primary color
- Screen reader labels on all interactive elements

This design creates a professional, efficient medical management interface that prioritizes clarity, trust, and usability for daily clinical workflows.