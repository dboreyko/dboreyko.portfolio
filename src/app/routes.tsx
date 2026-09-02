import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Work } from "./pages/Work";
import { Resume } from "./pages/Resume";
import { Contact } from "./pages/Contact";
import { CaseStudy } from "./pages/CaseStudy";

export const router = createBrowserRouter([{ path: "/", Component: Layout, children: [
  { index: true, Component: Home },
  { path: "work", Component: Work },
  { path: "resume", Component: Resume },
  { path: "contact", Component: Contact },
  { path: "project/:projectId", Component: CaseStudy },
]}]);
