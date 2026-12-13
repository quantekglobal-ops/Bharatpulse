# CLAUDE.md – React.js + TypeScript + Material UI Frontend Development Guidelines

## 1. Project Overview

Develop and maintain a professional, scalable, responsive React.js frontend application using:

- React.js
- TypeScript
- JavaScript ES6+
- Material UI (MUI)
- MUI Icons
- React Router DOM
- Redux Toolkit (when global state management is required)
- React Query / TanStack Query (when server-state management is required)
- Axios for API integration
- React Hook Form (for form handling, when required)

Follow reusable component architecture, clean coding standards, responsive UI design, and maintainable project structure.

## 2. Technology Standards

- Use React functional components.
- Use React Hooks.
- Use TypeScript for all new components and modules.
- Use Material UI components instead of writing custom HTML elements when an equivalent MUI component exists.
- Use MUI `sx` prop or styled API for component-specific styling.
- Use MUI ThemeProvider for global theme configuration.
- Avoid unnecessary third-party UI libraries.
- Follow the installed MUI version and its official API.
- Use proper TypeScript interfaces and types.
- Avoid `any` wherever possible.

## 3. Reusable Component Architecture

Create reusable components for commonly used UI elements.

All reusable components must be created inside:

src/components/common/

Recommended components:

- AppTypography
- AppButton
- AppTextField
- AppSelect
- AppAutocomplete
- AppCheckbox
- AppRadio
- AppSwitch
- AppDatePicker
- AppDialog
- AppSnackbar
- AppAlert
- AppCard
- AppTable
- AppPagination
- AppLoader
- AppBreadcrumbs
- AppTabs
- AppTooltip
- AppIconButton
- AppChip
- AppAvatar
- AppDivider
- AppDrawer

### Reusable Component Rules

1. Do not repeatedly implement the same UI component in multiple pages.
2. Check whether a reusable component already exists before creating a new one.
3. Reuse existing components wherever possible.
4. Components must support configurable props.
5. Define proper TypeScript interfaces for component props.
6. Provide sensible default values.
7. Support custom styles through the `sx` prop where appropriate.
8. Avoid hardcoded colors, font sizes, and dimensions.
9. Keep reusable components independent of business logic.
10. Do not introduce breaking changes to existing reusable components without checking their usage.

## 4. MUI Typography and Font Standards

### Font Family

- Use Roboto as the primary application font.
- Use Arial and sans-serif as fallback fonts.
- Import Roboto font weights 400, 500, 600 and 700.
- Apply fonts globally using MUI ThemeProvider and CssBaseline.

### Typography Configuration

- Maintain all typography definitions in `src/theme/theme.ts`.
- Do not create separate typography configurations inside individual components.
- Follow the standard MUI typography variants:

| Variant | Font Size | Font Weight |
|---|---:|---:|
| h1 | 32px | 700 |
| h2 | 28px | 700 |
| h3 | 24px | 600 |
| h4 | 20px | 600 |
| h5 | 18px | 600 |
| h6 | 16px | 600 |
| subtitle1 | 16px | 500 |
| subtitle2 | 14px | 500 |
| body1 | 16px | 400 |
| body2 | 14px | 400 |
| button | 14px | 500 |
| caption | 12px | 400 |
| overline | 12px | 600 |

### Component Development Rules

- Always use MUI Typography for text rendering, through the reusable `AppTypography` component.
- Use appropriate typography variants based on content hierarchy:
  - Page heading: h4 or h5.
  - Section heading: h6.
  - Card heading: subtitle1.
  - Normal content: body1.
  - Supporting content: body2.
  - Small labels: caption.
- Avoid unnecessary HTML h1, h2, h3 and p tags.
- Use semantic HTML through the component prop when required.
- Do not hardcode font sizes, font families or font weights in individual components.
- Use theme typography settings consistently.
- Use responsive typography for mobile, tablet and desktop screens.
- Do not override global typography settings without a valid requirement.

Example:

```tsx
<AppTypography variant="h5" component="h1">
  Dashboard
</AppTypography>

<AppTypography variant="body2" color="text.secondary">
  Dashboard description
</AppTypography>
```

### MUI Component Standards

- Use MUI Button for buttons.
- Use MUI TextField for form fields.
- Use MUI FormControl and FormLabel for form controls.
- Use MUI Table for tabular data.
- Use MUI Dialog for modal windows.
- Use MUI Card for card layouts.
- Use MUI Stack, Box and Grid for layouts.

### Important Rule

Every newly created or modified frontend page and component must follow the centralized MUI theme and typography
standards. Do not introduce independent font styles or inconsistent typography.

## 5. MUI Button Standards

Use reusable `AppButton`.

Support:

- variant: contained, outlined, text
- color: primary, secondary, success, error, warning, info
- size: small, medium, large
- disabled
- loading
- startIcon
- endIcon
- fullWidth
- onClick

Button labels should be meaningful.

Examples:

- Save
- Update
- Delete
- Cancel
- Submit
- Search
- Reset
- Add New

Use confirmation dialogs before destructive operations.

## 6. MUI Form Standards

Use reusable form components:

- AppTextField
- AppSelect
- AppAutocomplete
- AppCheckbox
- AppRadio
- AppSwitch
- AppDatePicker

Form guidelines:

1. Every input must have a meaningful label.
2. Display validation messages clearly.
3. Use required field indicators.
4. Validate user input before API submission.
5. Prevent duplicate form submissions.
6. Show loading indicators during API operations.
7. Display API errors using Snackbar or Alert.
8. Reset forms appropriately after successful submissions.
9. Use proper input types.
10. Maintain consistent spacing between fields.

## 7. MUI Theme Configuration

Create a centralized theme file:

src/theme/theme.ts

Configure:

- Primary color
- Secondary color
- Success color
- Error color
- Warning color
- Info color
- Typography
- Font family
- Font weights
- Button styles
- TextField styles
- Card styles
- Border radius
- Background colors
- Responsive breakpoints

Use ThemeProvider at the application root.

Do not hardcode application-wide theme values inside individual pages.

Support light and dark themes if required by the project.

## 8. Layout and Responsive Design

Use Material UI layout components:

- Box
- Container
- Grid
- Stack
- Paper
- Card
- AppBar
- Toolbar
- Drawer

Responsive design must support:

- Desktop
- Laptop
- Tablet
- Mobile

Guidelines:

1. Use MUI breakpoints.
2. Avoid fixed widths where possible.
3. Use responsive Grid layouts.
4. Use appropriate mobile navigation.
5. Ensure forms fit mobile screens.
6. Tables should support horizontal scrolling or responsive alternatives.
7. Maintain consistent margins and padding.
8. Avoid horizontal overflow.
9. Use responsive typography where appropriate.

## 9. MUI Data Grid and Table

Use MUI DataGrid for advanced data listing when appropriate.

Required features depending on the page:

- Pagination
- Sorting
- Filtering
- Search
- Row selection
- Column visibility
- Loading state
- Empty state
- Row actions
- Edit and Delete actions

For simple tables, use MUI Table.

Do not create separate table implementations when an existing reusable AppTable supports the requirement.

## 10. Dialog and Notification Standards

Use reusable AppDialog for:

- Add
- Edit
- Delete confirmation
- View details
- Other popup forms

Use AppSnackbar or AppAlert for:

- Success messages
- Error messages
- Warning messages
- Information messages

Examples:

- Record added successfully.
- Record updated successfully.
- Record deleted successfully.
- Something went wrong. Please try again.

Do not use browser alert(), confirm(), or prompt().

## 11. API Integration Standards

Use a centralized API service structure.

Recommended:

src/services/
- apiClient.ts
- authService.ts
- userService.ts

Guidelines:

1. Use Axios for API requests.
2. Configure a centralized Axios instance.
3. Configure the API base URL through environment variables.
4. Handle HTTP errors centrally.
5. Add authentication headers through interceptors where appropriate.
6. Handle token expiration and unauthorized responses.
7. Avoid duplicate API calls.
8. Do not call APIs directly inside reusable UI components.
9. Keep API integration separate from presentation logic.
10. Use loading, success, empty, and error states.
11. Cancel or ignore obsolete requests where appropriate.
12. Never expose API secrets or private credentials in frontend code.

## 12. React Coding Standards

- Use functional components.
- Use proper Hooks.
- Avoid unnecessary useEffect.
- Use useMemo and useCallback only when beneficial.
- Avoid unnecessary component re-renders.
- Use React.lazy and Suspense for route-level code splitting where appropriate.
- Use proper component keys when rendering lists.
- Avoid duplicate logic.
- Keep components small and focused.
- Separate business logic from presentation logic.
- Use custom hooks for reusable logic.
- Use meaningful variable and function names.

## 13. State Management

Use:

- useState for local component state.
- useReducer for complex local state transitions.
- Redux Toolkit for shared application state.
- TanStack Query for server-state management when applicable.

Avoid storing unnecessary duplicate API data in multiple state management systems.

## 14. Folder Structure

Follow the existing project architecture. For new projects, use the following structure:

src/
- assets/
- components/
  - common/
  - layout/
- pages/
- layouts/
- routes/
- services/
- hooks/
- store/
- features/
- interfaces/
- types/
- utils/
- constants/
- theme/
- App.tsx
- main.tsx

Do not unnecessarily change existing folder structures.

## 15. Code Quality and Performance

- Follow SOLID principles where applicable.
- Follow DRY principles.
- Avoid duplicate components.
- Avoid unnecessary dependencies.
- Use TypeScript strict typing.
- Use lazy loading where appropriate.
- Optimize large lists.
- Use appropriate React keys.
- Avoid unnecessary API calls.
- Avoid memory leaks.
- Keep imports organized.
- Remove unused imports and variables.
- Maintain readable and properly formatted code.

## 16. Accessibility Standards

Follow WCAG accessibility guidelines.

- Use proper labels for inputs.
- Support keyboard navigation.
- Provide meaningful tooltips.
- Use accessible dialog titles.
- Maintain sufficient color contrast.
- Add appropriate ARIA attributes when needed.
- Do not rely only on color to communicate status.
- Ensure interactive elements have accessible names.

## 17. Development Rules for Claude AI

Whenever implementing a new feature or modifying existing frontend code:

1. First inspect the existing project structure.
2. Understand the existing components and coding patterns.
3. Identify reusable components before creating new ones.
4. Reuse existing MUI components.
5. Do not duplicate existing functionality.
6. Follow the existing theme and color configuration.
7. Create reusable components if functionality is shared across pages.
8. Use TypeScript for new files.
9. Maintain existing functionality.
10. Do not remove existing features unless explicitly requested.
11. Avoid unnecessary file modifications.
12. Do not introduce new dependencies without justification.
13. Implement proper loading and error handling.
14. Ensure responsive design.
15. Check imports and TypeScript errors after modifications.
16. Run the available lint, build, and test commands when appropriate.
17. Fix errors introduced by your changes.
18. Provide a summary of modified files and implemented functionality.

## 18. Important Rules

- Always prefer reusable MUI components.
- Always follow centralized theme configuration.
- Always maintain consistent UI/UX.
- Always follow responsive design.
- Always use TypeScript interfaces.
- Never duplicate existing components.
- Never hardcode repeated styles.
- Never use browser alert or confirm.
- Never expose sensitive API credentials.
- Never modify unrelated functionality.
- Never upgrade dependencies without approval.
- Always maintain backward compatibility.

## 19. Expected Development Approach

For every new feature:

Step 1: Analyze existing code.

Step 2: Identify reusable components.

Step 3: Identify required API integrations.

Step 4: Implement reusable UI components.

Step 5: Implement page-level functionality.

Step 6: Apply MUI theme and responsive styles.

Step 7: Implement validations and error handling.

Step 8: Verify functionality and build.

Step 9: Provide a summary of completed changes.

**Primary Objective:** Build a professional, scalable, responsive, reusable, and maintainable React.js frontend using Material UI with consistent design standards and clean TypeScript code.