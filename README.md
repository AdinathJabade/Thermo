# Thermo — Temperature Converter

Thermo is a modern, responsive web app for converting temperatures between Celsius, Fahrenheit, and Kelvin. It features a clean landing page, instant conversion, history tracking, and accessibility support.

## Table of Contents
- [Features](#features)
- [Demo](#demo)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Usage](#usage)
- [Development](#development)
- [Accessibility](#accessibility)
- [Customization](#customization)
- [Contributing](#contributing)
- [License](#license)

---

## Features
- **Instant Conversion:** Convert between °C, °F, and K with a single click.
- **Mini Converter:** Quick conversion tool in the hero section for fast results.
- **Full Converter:** Advanced converter with swap, clear, and conversion history.
- **Conversion History:** Last 20 conversions are saved in your browser (localStorage).
- **Responsive Design:** Works on desktop and mobile devices.
- **Accessibility:** Keyboard navigation, ARIA live regions, and focus outlines.
- **Simple UI:** Minimal, easy-to-use interface.

---

## Demo
To preview locally, open `index.html` in your browser, or run a local server:

```powershell
cd d:\Tasks\level1_task3
```

---

## Project Structure
```
d:\Tasks\level1_task3
│
├── index.html      # Main landing page and app UI
├── style.css       # Responsive, modern styles
├── script.js       # Conversion logic and UI wiring
├── .gitignore      # Ignore files for Git
└── README.md       # Project documentation
```

---

## How It Works
1. **Mini Converter (Hero Section):**
   - Enter a value, select From/To units, click Convert.
   - Result appears instantly below the form.

2. **Full Converter:**
   - Enter a value, select units, use Convert/Swap/Clear buttons.
   - Conversion history is shown on the right; last 20 conversions are saved.
   - Swap switches From/To units and re-runs conversion.
   - Clear resets the input and result.
   - Clear History removes all saved conversions.

3. **Conversion Logic:**
   - Celsius to Fahrenheit: `F = C × 9/5 + 32`
   - Fahrenheit to Celsius: `C = (F - 32) × 5/9`
   - Celsius to Kelvin: `K = C + 273.15`
   - Kelvin to Celsius: `C = K - 273.15`
   - All results rounded to 2 decimal places.

---

## Usage
- Open `index.html` in your browser.
- Use the mini converter for quick conversions.
- Use the full converter for advanced features and history.
- History is stored in your browser and persists until cleared.

---

## Development
### Prerequisites
- Any modern browser (Chrome, Edge, Firefox, Safari)
- [Python](https://www.python.org/) (optional, for local server)



### Editing
- All code is in plain HTML, CSS, and JS files.
- No build tools or dependencies required.

### Version Control
- `.gitignore` included for common OS, editor, and build files.

---

## Accessibility
- All forms support Enter key for submission.
- Results use `aria-live="polite"` for screen readers.
- Focus outlines for keyboard navigation.
- Labels and ARIA attributes for all interactive elements.

---

## Customization
- To add more units (e.g., Rankine), update the select options and conversion logic in `script.js`.
- To change colors or fonts, edit `style.css`.
- To change the landing page copy, edit `index.html`.

---

## Contributing
Pull requests and suggestions are welcome! Please fork the repo and submit a PR.

---

## License
This project is open source and free to use.

## Screenshots

### Landing Page
![Landing Page](screenshots/landing.png)

### Mini Converter
![Mini Converter](screenshots/miniconverter.png)

### Full Converter
![Full Converter](screenshots/fullconverter.png)

