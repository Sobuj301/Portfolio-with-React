import { createBrowserRouter } from "react-router";
import Home from "../page/Home"
import About from "../page/About";
import Skills from "../page/Skills";
import Projects from "../page/Projects";
import Contact from "../page/Contact";
import Services from "../page/Services";
import MainLayout from "../layout/MainLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "skills", element: <Skills /> },
      { path: "projects", element: <Projects /> },
      { path: "services", element: <Services /> },
      { path: "contact", element: <Contact /> },
    ],
  },
]);

export default router;