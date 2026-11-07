import { HashRouter, Link, NavLink, Route, Routes } from 'react-router-dom';
import Logo from './components/Logo';
import ReadingSettings from './components/ReadingSettings';
import { SettingsProvider } from './settings';
import Home from './pages/Home';
import Colors from './pages/Colors';
import Typography from './pages/Typography';
import ColorBlindness from './pages/ColorBlindness';

const LINKS = [
  ['/', 'Home'],
  ['/colors', 'Colors'],
  ['/typography', 'Typography'],
  ['/color-blindness', 'Color blindness'],
] as const;

export default function App() {
  return (
    <SettingsProvider>
      <HashRouter>
        {/* A button, not a hash link, because the hash is used for routing. */}
        <button className="skip" onClick={() => document.getElementById('main')?.focus()}>
          Skip to main content
        </button>
        <nav className="nav" aria-label="Main">
          <div className="nav-in">
            <Link className="brand" to="/" aria-label="Clearity home">
              <Logo size={30} />
              <span>Clearity</span>
            </Link>
            {LINKS.map(([to, label]) => (
              <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? 'on' : '')}>
                {label}
              </NavLink>
            ))}
            <ReadingSettings />
          </div>
        </nav>
        <main id="main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/colors" element={<Colors />} />
            <Route path="/typography" element={<Typography />} />
            <Route path="/color-blindness" element={<ColorBlindness />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <footer className="site-foot">
          <Logo size={24} />
          Built with keyboard, screen reader and reduced-motion support.
        </footer>
      </HashRouter>
    </SettingsProvider>
  );
}
