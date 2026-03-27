# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
bash
```
SE_ASSIGNMENT_MAIN/
├── frontend/ # Frontend (React + Vite + TypeScript)
│ ├── public/ # Chứa assets tĩnh (vite.svg)
| | └── vite.svg
│ ├── src/
│ │ ├── assets/ # Tài nguyên (Fonts, Images)
│ │ │ ├── fonts/
│ │ │ └── images
│ │ ├── components/ # Các thành phần UI nhỏ lẻ
│ │ │ ├── admin/ # ADMIN SPECIFIC (Program Wizard)
│ │ │ │ ├── ProgramForm.tsx # The inputs for creating a program
│ │ │ │ └── StepWizard.tsx # The "Title > Basic Info > Lesson" progress bar
│ │ │ ├── common/
│ │ │ │ ├── Avatar.tsx # User profile picture (Circle)
│ │ │ │ ├── Badge.tsx # Status pills (Green "Completed", Red "Not Booked")
│ │ │ │ ├── Button.tsx # Blue action buttons
│ │ │ │ ├── Calendar.tsx # Grid view for Schedules (Tutor/Student)
│ │ │ │ ├── Checkbox.tsx # For forms
│ │ │ │ ├── Input.tsx # Standard text input
│ │ │ │ ├── Modal.tsx # The "Action" Overlay Popup
│ │ │ │ ├── Pagination.tsx # For long lists of students/programs
│ │ │ │ ├── SearchBar.tsx # Used in Library and Admin panels
│ │ │ │ ├── Table.tsx # CRITICAL: Used in Office & Admin Dashboards
│ │ │ │ ├── Tabs.tsx # CRITICAL: Switching "Details | Schedule | History"
│ │ | | └── StarRating.tsx # (NEW) Interactive stars (Click to rate 1-5)
│ │ │ ├── course/ # Các component đặc thù khóa học (Card, Grid)
│ │ │ │ ├── CourseCard.tsx # Standard course display
│ │ │ │ ├── LibraryCard.tsx # Colorful rectangular cards (Library)
│ │ │ │ ├── CurriculumList.tsx # Accordion list of lessons
│ │ │ │ └── VideoPlayer.tsx
│ │ │ ├── dashboard/ # DASHBOARD WIDGETS
│ │ │ │ ├── WelcomeBanner.tsx # "Welcome Back" illustration
│ │ │ │ ├── StatCard.tsx # Simple stats (optional)
│ │ │ │ └── ProgressRow.tsx # "Software Engineering... 80%" row
│ │ │ ├── layout/ # Các phần của khung trang (Header, Footer, Sidebar)
│ │ │ │ ├── Footer.module.css
│ │ │ │ ├── Footer.tsx
│ │ │ │ ├── Header.module.css
│ │ │ | ├── Header.tsx
│ │ │ | ├── Sidebar.module.css
│ │ │ | └── Sidebar.tsx
│ │ │ └── student/ #SessionFeedbackModal.tsx
│ │ │ └── SessionFeedbackModal.tsx
│ │ ├── layouts/ # Các khung bố cục trang chính (Wrappers)
│ │ │ ├── AuthLayout.tsx # Split screen for Login
│ │ │ ├── MainLayout.tsx # For Student/Tutor (Header + Footer)
│ │ │ └── AdminLayout.tsx # For Admin/Offices (Sidebar focused)
│ │ ├── pages/ # Các màn hình chính (Routing)
│ │ │ ├── auth/ # AUTHENTICATION
│ │ │ │ ├── Login.tsx
│ │ │ │ ├── Register.tsx
│ │ │ │ └── ForgotPassword.tsx
│ │ │ ├── public/ # PUBLIC PAGES
│ │ │ │ ├── Home.tsx
│ │ │ │ ├── About.tsx
│ │ │ │ ├── CourseList.tsx
│ │ │ │ └── NotFound.tsx
│ │ │ ├── student/ # STUDENT ROLE
│ │ │ │ ├── CourseDetail.tsx# Tabs for Schedule/Details
│ │ │ │ ├── Dashboard.tsx
│ │ │ │ ├── Library.tsx # Grid of LibraryCards
│ │ │ │ ├── MyCourses.tsx
│ │ │ │ └── Profile.tsx # Info forms + Registered Programs table
│ │ │ ├── tutor/ # TUTOR ROLE
│ │ │ │ ├── ClassDetail.tsx # Manage specific class (Lessons/Syllabus)
│ │ │ │ ├── Dashboard.tsx
│ │ │ │ ├── Library.tsx # (Reuses Student Library components)
│ │ │ │ └── MyCourse.tsx # Includes SensitiveInfo section
│ │ │ ├── admin/ # ADMIN ROLE (Program Management)
│ │ │ │ ├── ProgramList.tsx # List all programs with "View" button
│ │ │ │ └── ProgramCreate.tsx # The Multi-step Wizard page
│ │ │ ├── academic-affairs/ # OFFICE OF ACADEMIC AFFAIRS
│ │ │ │ └── Dashboard.tsx # Tabs: Courses | Rooms | Tutors
│ │ │ ├── student-affairs/ # OFFICE OF STUDENT AFFAIRS
│ │ │ │ └── Dashboard.tsx # Tabs: Student | Tutor (Feedback lists)
│ │ │ └── department/ # ACADEMIC DEPARTMENTS (Dashboard.tsx)
│ │ │ └── Dashboard.tsx # Table: Average Student Performance
│ │ ├── services/ # Gọi API
│ │ │ ├── authService.ts
│ │ │ ├── evaluationService.ts
│ │ │ ├── programService.ts # For Admin to create/edit programs
│ │ │ └── userService.ts # For Profile/Student data
│ │ ├── styles/ # CSS Modules & Global styles
│ │ │ ├── forms.css
│ │ │ ├── layout.css
│ │ │ └── vars.css # Define Blue/Gray colors here
│ │ ├── types/ # TypeScript interfaces
│ │ │ ├── common.ts
│ │ │ ├── evaluation.ts
│ │ │ ├── program.ts
│ │ │ └── user.ts
│ │ ├── utils/ # Các hàm tiện ích
│ │ │ ├── navigation.ts
│ │ │ └── routes.ts
│ │ ├── App.css
│ │ ├── App.tsx # Config Routing chính
│ │ ├── index.css
│ │ └── main.tsx # Entry point (Render React)
│ ├── .gitinore
│ ├── eslint.config.js # Cấu hình Linting
│ ├── index.html
│ ├── package-lock.json
│ ├── package.json # Quản lý dependencies
│ ├── tsconfig.app.json
│ ├── tsconfig.json
│ ├── tsconfig.node.json
│ └── vite.config.ts # Cấu hình Vite
│
├── backend/ # Backend (Java)
│ ├── business_layer/ # Logic nghiệp vụ (Services)
│ │ └── StudentServices.java # Xử lý logic sinh viên
│ └── HCMUT_SSO/ # Logic xác thực (Authentication)
│ └── Login.java # Xử lý đăng nhập
│
└── README.md
```
