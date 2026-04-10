import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-base-200 mt-20">

      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">

        {/* 🧑 Brand */}
        <div>
          <h2 className="text-xl font-bold">Mr Green</h2>
          <p className="mt-2 text-sm opacity-70">
            Frontend Developer specializing in React & Tailwind CSS.
          </p>
        </div>

        {/* 🔗 Quick Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">

            <li><Link to="/">Home</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>

          </ul>
        </div>

        {/* 📩 Contact / Social */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>

          <ul className="space-y-2 text-sm">
            <li>Email: your@email.com</li>
            <li>
              <a href="#" className="link link-hover">GitHub</a>
            </li>
            <li>
              <a href="#" className="link link-hover">LinkedIn</a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-sm py-4 border-t">
        © {new Date().getFullYear()} Mr Green. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;