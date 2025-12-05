import type { ReactNode } from "react";
import About from "./components/About";

const pageMap: { [key: string]: ReactNode } = {
    about: <About />,
    contact: <Contact />,
    home: <Home />,
    news: <News />,
  };