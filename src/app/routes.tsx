import { createBrowserRouter, replace } from "react-router";
import { Layout } from "./components/Layout";
import { CaseStudy } from "./pages/CaseStudy";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { Resume } from "./pages/Resume";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "work", loader: () => replace("/#work") },
      { path: "resume", Component: Resume },
      { path: "contact", Component: Contact },
      { path: "project/:projectId", Component: CaseStudy },
    ],
  },
]);
