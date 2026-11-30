import Header from "./Header";
import Fortune from "./Fortune";
import Footer from "./Footer";
import Hero from "./Hero";

import ProjectCard from "./ProjectCard.jsx";
import projects from "./projects.js";

function App() {
  return (
    <div className="container">
      <Header />
      <Hero /> Airplane Window
      <p>My birthday is November 24, 1985.</p>
      <p>This will be my main project and portfolio for this course </p>
      <Fortune />
      <ProjectCard project={projects[0]} />
      <ProjectCard project={projects[1]} />
      <Footer />
    </div>
  );
}

export default App;
