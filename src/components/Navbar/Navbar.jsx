import { useLocation } from "react-router";
import ThemeToggle from "../ThemeToggle";

const Navbar = ({ onMenuClick }) => {
  const { pathname } = useLocation();

  const routeTitles = {
    "/": "Home",
    "/about": "About Me",
    "/skills": "Skills",
    "/projects": "Projects",
    "/services": "Services",
    "/contact": "Contact",
  };

  const title = routeTitles[pathname] || "Page";

  return (
    <div className="h-full px-6 flex items-center justify-between">

      {/* mobile menu button */}
      <button
        className="btn btn-sm md:hidden"
        onClick={onMenuClick}
      >
        ☰
      </button>

      <h2 className="text-lg font-semibold">{title}</h2>

      <div className="flex items-center gap-3">
        <ThemeToggle />

        <button className="btn btn-primary btn-sm">
          Hire Me
        </button>
      </div>

    </div>
  );
};

export default Navbar;