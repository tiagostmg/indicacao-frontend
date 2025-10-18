import { Outlet, Link } from "react-router-dom";
import { type ReactNode } from "react";
import { useDarkMode } from "../hooks/useDarkMode";

const LogoIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="-11.5 -10.23174 23 20.46348"
    width="32"
    height="32"
  >
    <title>React Logo</title>
    <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
    <g stroke="#61dafb" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

const SunIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="5"></circle>
    <line x1="12" y1="1" x2="12" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="23"></line>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
    <line x1="1" y1="12" x2="3" y2="12"></line>
    <line x1="21" y1="12" x2="23" y2="12"></line>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
  </svg>
);

const MoonIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
);

interface MainLayoutProps {
  children?: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  // 2. Chame o hook aqui para obter o tema e a função de troca
  const [theme, toggleTheme] = useDarkMode();

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <nav className="bg-gray-800 dark:bg-gray-950 text-white p-4 flex items-center justify-between shadow-md">
        <Link to="/home" className="flex items-center">
          <LogoIcon />
          <span className="font-bold text-lg hidden sm:block ml-3">
            Meu App
          </span>
        </Link>

        <div className="flex items-center space-x-6">
          <Link to="/ranking" className="hover:text-gray-300 transition-colors">
            Ranking
          </Link>
          <Link
            to="/register"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl transition-colors font-semibold"
          >
            Entrar
          </Link>

          {/* 3. A lógica do botão continua a mesma */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-700 transition-colors cursor-pointer"
            title="Alterar tema"
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </nav>

      <main className="p-4">{children ? children : <Outlet />}</main>
    </div>
  );
}
