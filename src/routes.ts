
import {
  index,
  route,
} from "@react-router/dev/routes";

export default [
  index("./pages/HomePage.jsx"),
  route("products", "./pages/ProductsPage.jsx"),
  route("about", "./pages/AboutPage.jsx"),
  route("projects", "./pages/ProjectsPage.jsx"),
  route("contact", "./pages/ContactPage.jsx"),
    route("*", "./pages/NotFoundPage.jsx"),
];
