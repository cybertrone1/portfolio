import DivContainer from "../common/divContainer";
import About from "../layouts/About";
import ContactUs from "../layouts/contact";
import Home from "../layouts/Home";
import Projects from "../layouts/projects";
import Skills from "../layouts/skills";

const LandingPage = () => {
    return ( 
        <DivContainer className="h-auto flex-col">
            <Home />
            <About />
            <Skills />
            <Projects />
            <ContactUs />
        </DivContainer>
     );
}
 
export default LandingPage;