# Netflix Clone

A modern Netflix clone built with React, Vite, and React Router DOM. This project replicates the core functionality and design of the popular streaming platform.

## ✨ Features

- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, Netflix-inspired interface with smooth animations
- **Video Player**: Custom video player with controls, progress bar, and fullscreen support
- **Interactive Navigation**: Smooth page transitions and hover effects
- **Search Functionality**: Integrated search bar in the navigation
- **Movie Cards**: Horizontal scrolling movie/show cards with hover effects
- **Authentication**: Login page with form validation
- **Multiple Pages**: Home, Login, and Player pages

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd netflix-clone
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Tech Stack

- **React 18** - Frontend library
- **Vite** - Build tool and development server
- **React Router DOM** - Client-side routing
- **CSS3** - Styling with modern features
- **JavaScript ES6+** - Modern JavaScript features

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar/           # Navigation bar component
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   ├── TitleCards/       # Movie/show cards component
│   │   ├── TitleCards.jsx
│   │   └── TitleCards.css
│   └── Footer/           # Footer component
│       ├── Footer.jsx
│       └── Footer.css
├── pages/
│   ├── Home/             # Home page
│   │   ├── Home.jsx
│   │   └── Home.css
│   ├── Login/            # Login page
│   │   ├── Login.jsx
│   │   └── Login.css
│   └── Player/           # Video player page
│       ├── Player.jsx
│       └── Player.css
├── assets/
│   ├── cards/            # Movie/show images
│   └── icons/            # UI icons
├── App.jsx               # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## 🎯 Key Features Explained

### Navigation Bar
- Dynamic background that changes on scroll
- Integrated search functionality
- Responsive design that adapts to different screen sizes
- Smooth hover effects and transitions

### Movie Cards
- Horizontal scrolling with mouse wheel support
- Hover effects with play button overlay
- Click to navigate to video player
- Responsive card sizing

### Video Player
- Custom video controls
- Progress bar with click-to-seek functionality
- Volume control
- Fullscreen support
- Auto-hide controls on mouse movement

### Login Page
- Form validation
- Netflix-style design
- Responsive layout
- Navigation integration

## 🎨 Styling

The project uses modern CSS features including:
- CSS Grid and Flexbox for layouts
- CSS Custom Properties (variables)
- Smooth transitions and animations
- Responsive design with media queries
- Modern CSS selectors and pseudo-elements

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1024px and above)
- Tablet (768px - 1023px)
- Mobile (480px - 767px)
- Small mobile (below 480px)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test your changes
5. Submit a pull request

## 📄 License

This project is for educational purposes only. Netflix is a trademark of Netflix, Inc.

## 🙏 Acknowledgments

- Netflix for the design inspiration
- React team for the amazing framework
- Vite team for the fast build tool