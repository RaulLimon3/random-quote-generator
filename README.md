# 📑 Random Quote Generator

A responsive web app that displays random quotes and their authors using the Positive API. This project is currently built with Vanilla JavaScript and Vite. A React version is planned as a future improvement.

---

## 🚀 Live Demo

🔗  [JavaScript Version](https://random-quote-generator-js-chi.vercel.app)

---

## 📸 Screenshots

### Mobile

![Mobile](./screenshots/mobile-design.png)

### Responsive Design

![Responsive Design](./screenshots/responsive-design.png)

---

## Project Overview

Random Quote Generator fetches a quote and its author from the Positive API and displays them in a simple, responsive interface. Users can select **New quote** to load another one.

This project is part of my frontend learning journey. I built the current version with Vanilla JavaScript and plan to create a React version later.

---

## ✨ Features

- Fetches a random quote and the authors list from the Positive API.
- Matches each quote with its author using the author's ID.
- Loads a new quote when the user selects the button.
- Displays a loading skeleton while data is being fetched.
- Shows a fallback message if a request fails.
- Responsive layout for different screen sizes.
- Includes accessible HTML semantics and live announcements for quote updates.

---

## 🛠️ Tech Stack

### Vanilla

- HTML
- CSS
- JavaScript (ES modules and `async`/`await`)
- [Vite](https://vite.dev/)
- [Lucide](https://lucide.dev/)
- [Positive API](https://www.positive-api.online/)

---

## 📁 Project Structure

```
random-quote-generator/
├── screenshots/
│   ├── mobile-design.png
│   └── responsive-design.png
├── vanilla/
│   ├── public/
│   │   ├── android-chrome-192x192.png
│   │   ├── android-chrome-512x512.png
│   │   ├── apple-touch-icon.png
│   │   ├── favicon-16x16.png
│   │   ├── favicon-32x32.png
│   │   ├── favicon.ico
│   │   └── site.webmanifest
│   ├── src/
│   │   ├── assets/
│   │   │   └── fonts/
│   │   ├── css/
│   │   │   ├── fonts.css
│   │   │   ├── normalize.css
│   │   │   └── resets.css
│   │   ├── js/
│   │   │   └── icon.js
│   │   ├── main.js
│   │   └── style.css
│   ├── index.html
│   ├── package.json
│   └── .gitignore
├── .gitignore
└── README.md
```

---

## 🎯 Learning Objectives

### JavaScript

- Make API requests using fetch.
- Work with asynchronous code using async/await and Promise.all.
- Handle unsuccessful HTTP responses and request errors.
- Match related data from separate API endpoints.
- Update the DOM with data received from an API.
- Display loading and error states.

---

## 🔮 Future Improvements

- Build a React version of the project.
- Add animations to quote changes
- Use Tailwind CSS to style the React version.

---

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm

### Vanilla JavaScript

1. Clone the repository:

```bash
   git clone https://github.com/RaulLimon3/random-quote-generator.git
```

2. Navigate to the Vanilla project:

```bash
   cd random-quote-generator/vanilla
```

3. Install dependencies:

```bash
   npm install
```

4. Start the development server:

```bash
   npm run dev
```
---

## 👨‍💻 Author

Developed by **Raúl Limón**  
Frontend Developer focused on building scalable and maintainable web applications while continuously improving JavaScript and frontend architecture skills.

- GitHub: [RaulLimon3](https://github.com/RaulLimon3)  
- LinkedIn: [Raúl Limón](https://www.linkedin.com/in/raul-limon-garcia/)