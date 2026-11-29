# Subhrajeet Sikdar — React Portfolio

A modern, responsive personal portfolio built with React to showcase projects, technical interests, skills, professional journey, and social profiles. The interface features a clean dark aesthetic, animated elements, responsive navigation, and live public GitHub repository data.

## Features

- **Responsive design:** Layout adapts to desktop, tablet, and mobile screens.
- **Animated UI:** Motion effects powered by Framer Motion.
- **GitHub repository feed:** Fetches public repositories from the GitHub API and displays repository details, language, stars, forks, and links.
- **Fallback projects:** Featured projects are displayed if the GitHub API is unavailable or the request fails.
- **Portfolio sections:** Home, About, Skills, Projects, Journey, and Contact.
- **Social links:** Direct links to GitHub and LinkedIn.
- **Mobile navigation:** Collapsible navigation menu for smaller screens.
- **Iconography:** Lucide React icons.

## Built with

- React 18
- JavaScript
- CSS
- Framer Motion
- Lucide React
- GitHub REST API
- Create React App (`react-scripts`)

## Getting started

### Prerequisites

- Node.js (18 or newer recommended)
- npm
- Git (optional, for cloning)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/SubhrajeetSikdar/SubhrajeetSikdar.git
   ```
   Replace the repository URL above with the URL of this portfolio repository if its name differs.
2. Move into the project directory:
   ```bash
   cd React-PortFolio-main
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm start
   ```
5. Open `http://localhost:3000` in your browser.

## Production build

Create an optimized production build:

```bash
npm run build
```

The build output is generated in the `build/` directory.

## GitHub repository integration

The Projects section requests public repositories from the GitHub API:

```text
https://api.github.com/users/SubhrajeetSikdar/repos?sort=updated&per_page=6
```

The portfolio filters out forked repositories and displays up to six repositories, sorted by recent updates. If the request fails (for example, due to network issues or API rate limits), featured fallback projects are used instead.

## Portfolio sections

- **Home:** Introduction, calls to action, and social links.
- **About:** Overview of interests and approach to building solutions.
- **Skills:** AI/ML and data, development, security and cloud, and creative skills.
- **Projects:** Repository cards with descriptions, programming languages, stars, forks, and source links.
- **Journey:** Education, internship, professional experience, and ongoing learning.
- **Contact:** Links for connecting through social profiles and email.

## Personal profiles

- LinkedIn: https://www.linkedin.com/in/subhrajeet-sikdar/
- GitHub: https://github.com/SubhrajeetSikdar

## Customization

- Update portfolio content, skills, featured projects, and journey details in `src/components/Portfolio.jsx`.
- Update visual styles and responsive rules in `src/index.css`.
- Update the document title and metadata in `public/index.html`.
- Replace the placeholder email address (`hello@example.com`) in `src/components/Portfolio.jsx` with your preferred contact email.

## Project structure

```text
React-PortFolio-main/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── badge.jsx
│   │   │   ├── button.jsx
│   │   │   └── card.jsx
│   │   └── Portfolio.jsx
│   ├── App.jsx
│   ├── index.css
│   └── index.js
├── package.json
├── postcss.config.js
└── tailwind.config.js
```

## Deployment

This project can be deployed to platforms that support static React builds, such as GitHub Pages, Netlify, or Vercel.

1. Run `npm run build`.
2. Deploy the generated `build/` directory using your platform's deployment instructions.
3. Configure the hosting platform for a single-page React application as required.

## License

This project is licensed under the MIT License (as declared in `package.json`).

---

Built by **Subhrajeet Sikdar**.
