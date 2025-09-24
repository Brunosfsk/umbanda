import { createBrowserRouter } from "react-router";
import Landing from "./Landing";
import App from "./App";
import Contact from "./pages/Contact";
import Calendar from "./pages/Calendar";
import About from "./pages/About";
import Guard from "./pages/Guard";
import Saints from "./pages/Saints";
import Gallery from "./pages/Gallery";
import Donations from "./pages/Donations";

const router = createBrowserRouter([
  {
    Component: App,
    children: [
      { index: true, Component: Landing, data: { some: 1 } },
      { path: "contact", Component: Contact },
      { path: "calendar", Component: Calendar },
      { path: "about", Component: About },
      { path: "guard", Component: Guard },
      { path: "gallery", Component: Gallery },
      { path: "saints", Component: Saints },
      { path: "donations", Component: Donations },
    ],
  },
]);

export default router;
