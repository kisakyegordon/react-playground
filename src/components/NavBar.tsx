import { pageMap } from "./PageDisplay";

interface Props {
  currentPage: string;
  setCurrentPage: (tabName: string) => void;
}

function NavBar({ currentPage, setCurrentPage }: Props) {
  const tabs = ["home", "about", "contact", "news"];

  return (
    <>
      <div style={{ display: "flex", listStyle: "none" }}>
        {tabs.map((tab, index) => (
          <li
            style={{
              background: tab === currentPage ? "red" : "grey",
              padding: "10px",
            }}
            key={index}
            onClick={() => setCurrentPage(tab)}
          >
            {tab}
          </li>
        ))}
      </div>
    </>
  );
}

export default NavBar;
