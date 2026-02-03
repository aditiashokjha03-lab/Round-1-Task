# Legal Work Platform – Hero Section

A responsive hero section built with **Next.js** and **Tailwind CSS**, showcasing floating feature cards and a message notification. This project demonstrates how to combine absolute positioning, responsive layouts, and background effects for a polished UI.

---

## 🚀 Steps We Followed

### 1. Project Setup
- Initialized a Next.js project (`npx create-next-app@latest`).
- Installed **Tailwind CSS** and configured `tailwind.config.js`.
- Added `lucide-react` for icons.

### 2. Hero Section Layout
- Created a `<section>` with `flex` layout:
  - **Left side**: Heading and subtext.
  - **Right side**: Floating cards container.
- Made the section `relative` so background blobs and absolute cards could be positioned inside.

### 3. Typography & Font Styling
- Used Tailwind utilities (`text-4xl`, `font-bold`, `font-medium`).
- Highlighted specific words with `<span>` and custom colors (`text-[#6F72A8]`, `text-[#2E43FF]`).
- Ensured mobile text styles matched desktop by applying consistent `font-medium` and color classes.

### 4. Floating Cards
- Built a reusable `FloatingCard` component.
- Positioned cards with **absolute** values (`top-[...] left-[...]`) inside a `relative` container.
- Added rotations (`rotate-[...]`) for a “chaotic but organized” look.
- Applied depth with `shadow-xl` and layering with `z-10`, `z-20`, `z-30`.

### 5. Message Card
- Added a special `FloatingCard` with `variant="message"`.
- Positioned near the bottom‑right (`absolute top-[280px] left-[150px]`).
- Styled sender name bold (`text-sm font-medium`) and message lighter (`text-xs text-gray-500`).

### 6. Responsive Design
- **Desktop**: Floating cards scattered with rotations.
- **Mobile**: Simplified stacked layout (`block md:hidden space-y-4`).
- Ensured consistent font styles across both views.

### 7. Background Blobs
- Added blurred pastel shapes for depth:
  ```html
  <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-300 rounded-full blur-[120px] opacity-70 z-0"></div>
  <div className="absolute top-48 -right-32 w-96 h-96 bg-purple-300 rounded-full blur-[120px] opacity-70 z-0"></div>
