# Smart1003 Underwriter Assistant

An AI-powered agent assistant for mortgage underwriters to streamline the loan review process.

## 🚀 Live Demo

**Try it now:** [https://obmendoza.github.io/smart1003-underwriter/](https://obmendoza.github.io/smart1003-underwriter/)

## Project Structure

```
smart1003-underwriter/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # All application styles
├── js/
│   ├── data.js            # Application state and loan data
│   ├── utils.js           # Utility functions
│   ├── modals.js          # Modal and notification system
│   ├── app.js             # Main application logic and UI handlers
│   └── init.js            # Application initialization
└── README.md              # This file
```

## Refactoring Summary

This project has been refactored from a single 3783-line HTML file with inline styles and scripts into a properly organized structure:

### Before
- Single HTML file with ~700 lines of CSS and ~2275 lines of JavaScript embedded

### After
- Clean separation of concerns:
  - **HTML**: Clean semantic markup
  - **CSS**: External stylesheet for maintainability
  - **JavaScript**: Modularized into logical components

## JavaScript Modules

### data.js
Contains the application state and loan data structure including:
- Loan information
- Metrics (LTV, DTI, DSCR, reserves)
- Agent findings
- Activity log

### utils.js
Utility functions for:
- Activity log management
- Time formatting
- Agent simulation

### modals.js
Modal and notification system:
- Open/close modal dialogs
- Show toast notifications

### app.js
Main application logic:
- UI event handlers
- Navigation switching
- All render functions for different views
- Action handlers for buttons and interactions

### init.js
Application initialization:
- DOM ready handler
- Initial setup and rendering

## Running the Application

Simply open `index.html` in a modern web browser. No build process required.

## Features

- **Smart1003 Snapshot**: Overview of loan status and key metrics
- **Income Analysis**: Multi-source income verification
- **Asset Analysis**: Reserve calculation and verification
- **Document Management**: Automated needs list generation
- **Guideline Checking**: Real-time compliance verification
- **Predictive Conditions**: AI-generated underwriting conditions
- **Activity Logging**: Comprehensive audit trail

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- The application uses vanilla JavaScript (no framework dependencies)
- Styles use modern CSS features (Grid, Flexbox, CSS Variables)
- All data is currently mock data for demonstration purposes
