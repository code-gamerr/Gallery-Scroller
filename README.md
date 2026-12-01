# Gallery Scroller

An accessible, responsive image gallery with smooth horizontal scrolling. Built with vanilla JavaScript, featuring full keyboard navigation, lazy loading, and motion preference support.

![Gallery Scroller Demo](https://img.shields.io/badge/status-live-brightgreen)
[![CI](https://github.com/code-gamerr/Gallery-Scroller/actions/workflows/ci.yml/badge.svg)](https://github.com/code-gamerr/Gallery-Scroller/actions/workflows/ci.yml)
[![Deploy](https://github.com/code-gamerr/Gallery-Scroller/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/code-gamerr/Gallery-Scroller/actions/workflows/deploy-pages.yml)

## ✨ Features

- **Accessible**: Full keyboard navigation (arrow keys, Home, End), ARIA labels, focus indicators
- **Responsive**: Mobile-first design that adapts from phones to desktops
- **Lazy Loading**: Images load on-demand using Intersection Observer API
- **Motion-Aware**: Respects `prefers-reduced-motion` for users with motion sensitivities
- **Smooth Scrolling**: Mouse wheel and trackpad support with smooth animations
- **Modern Stack**: Vite for blazing-fast builds, Vitest for comprehensive testing

## 🚀 Live Demo

- **Vercel**: [https://gallery-scroller.vercel.app](https://gallery-scroller.vercel.app)
- **GitHub Pages**: [https://code-gamerr.github.io/Gallery-Scroller/](https://code-gamerr.github.io/Gallery-Scroller/)

## 🛠️ Tech Stack

- **Framework**: Vanilla JavaScript (ES6+)
- **Build Tool**: Vite 6
- **Testing**: Vitest with happy-dom
- **Styling**: CSS3 with custom properties
- **Deployment**: Vercel + GitHub Pages

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/code-gamerr/Gallery-Scroller.git
cd Gallery-Scroller

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🏃 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server at `http://localhost:5173` |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate test coverage report |
| `npm run lint` | Lint code with ESLint |
| `npm run lint:fix` | Fix linting issues automatically |

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `←` / `→` | Scroll left/right through images |
| `Home` | Jump to first image |
| `End` | Jump to last image |
| `Tab` | Navigate between buttons and gallery |

## ♿ Accessibility Features

- **Semantic HTML**: Proper use of `<main>`, headings, and ARIA roles
- **Keyboard Navigation**: Full keyboard control without mouse dependency
- **Screen Reader Support**: Descriptive labels and alt text for all images
- **Focus Management**: Visible focus indicators for all interactive elements
- **Reduced Motion**: Respects user's motion preferences (`prefers-reduced-motion`)
- **Contrast**: High contrast colors for better visibility
- **Touch Targets**: Large, easy-to-click buttons on mobile devices

## 🧪 Testing

The project includes comprehensive tests for:

- Scroll functionality (left, right, home, end)
- Keyboard navigation handling
- Button state management
- Lazy loading behavior
- Accessibility features
- Edge cases and error handling

Run tests with:

```bash
npm test
```

View coverage report:

```bash
npm run test:coverage
```

## 📱 Responsive Design

The gallery adapts to different screen sizes:

- **Desktop** (> 768px): 3-column grid layout
- **Tablet** (481-768px): 2-column grid layout
- **Mobile** (≤ 480px): Single column layout

## 🌐 Deployment

### Vercel

The main deployment is on Vercel. Any push to `main` branch triggers automatic deployment.

### GitHub Pages

GitHub Pages deployment is configured with the correct base path (`/Gallery-Scroller/`).

**Setup Instructions:**

1. Go to Repository Settings → Pages
2. Under "Build and deployment", set:
   - **Source**: GitHub Actions
3. Push to `main` branch to trigger deployment

The site will be live at: `https://code-gamerr.github.io/Gallery-Scroller/`

## 🖼️ Image Credits

The sample images in this project are placeholder images. If you use this project:

- Replace with your own images, or
- Use properly licensed images with attribution

For free-to-use images, consider:
- [Unsplash](https://unsplash.com) (Free license)
- [Pexels](https://pexels.com) (Free license)
- [Pixabay](https://pixabay.com) (Free license)

## 🔒 Security

- **Dependency Auditing**: Automated vulnerability scanning on every CI run
- **Gitleaks**: Secret detection to prevent credential leaks
- **Semgrep**: Static analysis for security issues
- **No High/Critical Vulnerabilities**: Production dependencies are kept secure

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Arnav Singh** ([@code-gamerr](https://github.com/code-gamerr))

## 🙏 Acknowledgments

- Icons: Inline SVG (no external dependencies)
- Inspiration: Modern web gallery patterns
- Testing: Vitest and happy-dom teams

## 📊 Project Status

- ✅ Fully accessible with keyboard navigation
- ✅ Responsive design for all devices
- ✅ Lazy loading implemented
- ✅ Comprehensive test coverage
- ✅ CI/CD pipeline with security checks
- ✅ Deployed on Vercel and GitHub Pages

---

Made with ❤️ by [Arnav Singh](https://github.com/code-gamerr)
