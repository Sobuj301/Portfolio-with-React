import { NavLink } from "react-router";

const Sidebar = ({ onClose }) => {
  const linkStyle = ({ isActive }) =>
    isActive
      ? "border-l-4 border-primary bg-base-300 px-3 py-2 rounded"
      : "px-3 py-2 hover:bg-base-300 rounded";

  return (
    <div className="p-5 space-y-4 w-64">

      {/* Close button (mobile only) */}
      <div className="flex justify-between items-center md:hidden">
        <h1 className="text-xl font-bold">Mr Green</h1>
        <button onClick={onClose} className="btn btn-sm">
          ✕
        </button>
      </div>

      {/* Desktop logo */}
      <h1 className="text-xl font-bold hidden md:block">
        Mr Green
      </h1>

      <nav className="flex flex-col gap-2">

        <NavLink to="/" onClick={onClose} className={linkStyle}>
          Home
        </NavLink>

        <NavLink to="/about" onClick={onClose} className={linkStyle}>
          About
        </NavLink>

        <NavLink to="/skills" onClick={onClose} className={linkStyle}>
          Skills
        </NavLink>

        <NavLink to="/projects" onClick={onClose} className={linkStyle}>
          Projects
        </NavLink>

        <NavLink to="/services" onClick={onClose} className={linkStyle}>
          Services
        </NavLink>

        <NavLink to="/contact" onClick={onClose} className={linkStyle}>
          Contact
        </NavLink>

      </nav>

      <div className="pt-5 border-t space-y-2">
        <a className="btn btn-sm w-full">Download CV</a>
        <a className="btn btn-outline btn-sm w-full">GitHub</a>
      </div>

    </div>
  );
};

export default Sidebar;