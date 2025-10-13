import type { ReactNode } from "react";
import { Outlet, Link } from "react-router-dom";
import logo from "../assets/react.svg";

interface MainLayoutProps {
  children?: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div>
      <nav className="bg-gray-800 text-white p-4 flex items-center justify-between">
        <Link to="/home" className="flex items-center">
          <img src={logo} alt="Logo" width={32} height={32} className="mr-2" />
        </Link>

        <div>
          <Link to="/ranking" className="mr-8">
            Ranking
          </Link>
          <Link to="/register" className="mr-8">
            Register
          </Link>
          <Link to="/home" className="mr-4">
            Home
          </Link>
        </div>
      </nav>

      <main className="p-4">{children ? children : <Outlet />}</main>
    </div>
  );
}
