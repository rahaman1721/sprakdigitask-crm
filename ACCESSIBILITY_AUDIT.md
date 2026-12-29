# SprakDigiTask Workforce Portal — Accessibility & Session UX Audit

- **Role Boundary Clarity:** Navigation menus scope visibly to `Employee`, `Team Lead`, or `HR Admin` capabilities without misleading disabled admin controls.
- **Directory Search:** Auto-complete staff directory filtering supports keyboard arrow navigation (`aria-activedescendant`) and clear screen-reader result counts.
- **Session Timeout Alerts:** Inactive terminal timeout warnings announce clearly via ARIA `role="alertdialog"` before terminating session state.
