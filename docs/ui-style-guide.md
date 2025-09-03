This is UI design rules for our Next.js project. You must follow these conventions.

1. File & Component Structure
	•	Use app router (/app) if available.
	•	Place reusable components in /components.
	•	Define global layouts in /app/layout.tsx.
	•	Prefer server components by default; add "use client" only if state/hooks are required.

2. Tailwind CSS Conventions
	•	Colors: Use Tailwind tokens (primary, secondary, neutral).
	•	Spacing: Multiples of 2 (p-2, p-4, p-6).
	•	Rounding: Prefer rounded-xl or rounded-2xl.
	•	Shadows: shadow-sm, shadow-md, shadow-lg.
	•	Typography Scale:
	•	text-xl font-bold → Headlines
	•	text-lg font-semibold → Section titles
	•	text-base → Body text
	•	text-sm text-muted-foreground → Captions

Use shadcn/ui for buttons, inputs, dialogs, etc.

3. Responsive Layout Rules
	•	Use max-w-screen-xl mx-auto px-4 for centered content.
	•	Prefer grid or flex layouts.
	•	Use gap-* instead of margins between children.
	•	Breakpoints:
	•	sm: → mobile-first
	•	md: → tablet
	•	lg: → desktop
	•	xl: → wide screen

4. Animations & Transitions
	•	Use Framer Motion for section/page animations.
	•	Default: fade-in + slight slide-up.
	•	Hover: subtle scale or shadow change.
	•	Keep duration short (0.2s – 0.4s).
	•	Use Tailwind transitions (transition-colors duration-200).

5. Accessibility
	•	Always use semantic HTML (<button>, <nav>, <header>).
	•	Provide aria- attributes for interactive components.
	•	Ensure dark mode support (dark: utilities).
	•	Maintain high contrast ratios.

6. Common UI Patterns
	•	Navbar: sticky, backdrop-blur, bg-white/70 dark:bg-neutral-900/70.
	•	Cards: rounded-2xl shadow-md bg-white dark:bg-neutral-900 p-4.
	•	Buttons: use shadcn/ui <Button>.
	•	Forms: inputs with labels, focus:ring-2 focus:ring-primary.
	•	Sections: py-16 max-w-screen-xl mx-auto.