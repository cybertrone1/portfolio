import { Space, MoveDownIcon, Dot } from "lucide-react";
import LayoutContainer from "../common/layoutContainer";
import HTag from "../common/text/HeadingText";
import Spacer from "../common/spacer";
import PTag from "../common/text/ParagraphText";
import ListComponent from "../common/ListComponent";
import ResuseableButton from "../common/button";
import AboutItemContainer from "../common/aboutItemContainer";
import hamzatAbdulaleemCV from "../assets/hamzatAbdulaleemCV.pdf";

const About = () => {
    const myApproach = [
        {heading: "Understand", paragraph: "Start with the user and the problem."},
        {heading: "Build", paragraph: "Keep interfaces responsive and maintainable."},
        {heading: "Refine", paragraph: "Improve details through feedback and testing."}
    ]

    const myFocus = [
        {text: "React"},
        {text: "UI Design"},
        {text: "Bootstrap"},
        {text: "Tailwind CSS"}
    ]
    return ( 
        <LayoutContainer id="about_us" className="border-b border-[#243040]">
            <Spacer
                height="80px"
            />
            <HTag
                text="# About Me" 
                colors="text-[#4affc4]"
                size={15}
            />
            <Spacer 
                height="12px"
            />
            <HTag 
                text="Turning Ideas"
                size={34}
            />
            <HTag 
                text="Into Digital Reality"
                size={34}
            />
            <PTag 
                text="Developer mindset, designer eye."
                size={13}
            />
            <Spacer 
                height="40px"
            />
            <div className="w-full flex max-sm:flex-col max-sm:gap-6 sm:flex-row sm:items-center sm:gap-5 sm:flex-wrap xl:justify-evenly ">
                <ListComponent>
                    <HTag 
                        text="Turning ideas into digital experiences."
                        size={15}
                    />
                    <Spacer 
                        height="20px"
                    />
                    <PTag 
                        text="I'm Hamzat Abdulaleem, a frontend developer and creative designer who enjoys building accessible, responsive interfaces and creating clear visual stories."
                        size={13}
                    />
                    <Spacer />
                    <PTag 
                        text="I've contributed to company projects and collaborative work. Where work is confidential, I respect those boundaries and focus on the skills and process behind my contribution."
                        size={13}
                    />
                    <Spacer 
                        height="20px"
                    />
                    <ResuseableButton 
                        text="Download CV"
                        icon={<MoveDownIcon size={13} color="black" />}
                        iconPosition={true}
                        href={hamzatAbdulaleemCV.pdf}
                        width="w-full"
                        cv="hamzatAbdulaleemCV.pdf"
                    />
                </ListComponent>

                <ListComponent>
                    <HTag 
                        text="My approach"
                        size={15}
                    />

                    <Spacer 
                        height="20px"
                    />
                    <div className="flex flex-col justify-baseline gap-3.5">
                        {myApproach.map((list, index)=>(
                            <div 
                                key={index}
                                className="w-fit flex flex-row flex-nowrap items-center"
                            >
                                <Dot size={42} color="#4affc4" className="-ml-5" />
                                <div>
                                    <HTag 
                                        text={list.heading}
                                        size={14}
                                    />
                                    <PTag 
                                        text={list.paragraph}
                                        size={12}
                                    />
                                </div>
                                
                            </div>
                        ))}
                    </div>
                    
                </ListComponent>

                <ListComponent bgColor={true} >
                    <PTag 
                        text="Currently focused on"
                        size={15}
                    />
                    <Spacer />
                    <div className="w-full flex flex-row flex-wrap items-center gap-3">
                        {myFocus.map((list, index)=>(
                            <AboutItemContainer key={index} heading={list.text} />
                        ))}
                    </div>
                    <Spacer 
                        height="35px"
                    />
                    <HTag 
                        text="Clean Code."
                        size={25}
                    />
                    <HTag 
                        text="Beautiful Design."
                        size={25}
                    />
                    <HTag 
                        text="Better Experiences."
                        size={25}
                        colors="text-[#4affc4]"
                    />
                </ListComponent>
            </div>
            <Spacer 
                height="50px"
            />
        </LayoutContainer>
     );
}
 
export default About;