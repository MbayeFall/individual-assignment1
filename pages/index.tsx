// I import the navMenu components to be displayed in the homepage here
import NavMenu from "../components/NavMenu";

export default function Home() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      {/* Using the navMenu component in the next line */}
      <NavMenu />
      <h1>Welcome!</h1>
      <p>Use the navigation above to go to Counter or To-Do List pages.</p>
    </div>
  );
}

