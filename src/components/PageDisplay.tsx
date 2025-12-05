import type { ReactNode } from "react";
import About from "./About";
import Contact from "./Contact";
import Home from "./Home";
import News from "./News";

interface Props {
  currentPage: string;
}

export const pageMap: { [key: string]: ReactNode } = {
  about: <About />,
  contact: <Contact />,
  home: <Home />,
  news: <News />,
};

function PageDisplay({ currentPage }: Props) {
  return pageMap[currentPage];
}

export default PageDisplay;
