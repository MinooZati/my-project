import { Navbar, Banner, CourseTile } from "./components/CourseTile";
import JavaScriptImage from "./images/javascript.svg";
import ReactImage from "./images/react.svg";
import DataImage from "./images/data.svg";
import UXImage from "./images/ux.svg";
import "./App.css";

function App() {
  return (
    <main className="container catalog">
      <Navbar />
      <Banner />
      <section className="section courses">
        <div className="columns is-multiline">
          <CourseTile
            title="JavaScript Fundamentals"
            instructor="jamie@learnhub.dev"
            image={JavaScriptImage}
          />
          <CourseTile
            title="React Essentials"
            instructor="sara@learnhub.dev"
            image={ReactImage}
          />
          <CourseTile
            title="Data Visualization Basics"
            instructor="alex@learnhub.dev"
            image={DataImage}
          />
          <CourseTile
            title="UX Design Fundamentals"
            instructor="maya@learnhub.dev"
            image={UXImage}
          />
        </div>
      </section>
    </main>
  );
}

export default App;
