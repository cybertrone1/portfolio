import LayoutContainer from "../common/layoutContainer";
import ListComponent from "../common/ListComponent";
import Spacer from "../common/spacer";
import HTag from "../common/text/HeadingText";
import PTag from "../common/text/ParagraphText";
import { BsPhone, BsLaptop, BsLightning } from "react-icons/bs";

const Skills = () => {
    const mySkills = [
        {
            icon: <BsLaptop />, heading: "Frontend Development", paragraph: "Building responsive and performant web applications using modern technologies.", 
            tools: ["JavaScript", "TypeScript", "React.js", "React.ts", "Tailwind", "Bootstrap"]
        },
        {
            icon: <BsPhone />, heading: "Mobile Development", paragraph: "Creating native and cross-platform mobile applications with React and Vue frameworks.", 
            tools: ["React.ts", "Vue.js", "TypeScript", "JavaScript", "Responsive Design"]
        },
        {
            icon: <BsLightning />, heading: "React Specialist", paragraph: "Expert in building scalable, efficient React applications with best practices and clean architecture.", 
            tools: ["React.js", "React.ts", "State Management", "Component Design", "Performance"]
        }
    ]
    return ( 
        <LayoutContainer id="skills" className="border-b border-[#243040]">
            <Spacer
                height="80px"
            />
            <HTag
                text="# Skills & Services" 
                colors="text-[#4affc4]"
                size={15}
            />
            <Spacer 
                height="12px"
            />
            <HTag 
                text="What I Do Best"
                size={34}
            />
            <PTag 
                text="Clear services for teams, businesses, and personal projects."
                size={13}
            />
            <Spacer 
                height="40px"
            />
            <div className="w-full flex max-sm:flex-col max-sm:gap-6 sm:flex-row sm:items-center sm:gap-5 sm:flex-wrap xl:justify-evenly">
                {mySkills.map((list, index)=>(
                    <ListComponent key={index}>
                        <div className="w-11 h-11 flex items-center justify-center bg-[#1a3d30] rounded-2xl">
                            {list.icon}
                        </div>
                        
                        <Spacer 
                            height="15px"
                        />
                        <HTag 
                            text={list.heading}
                            size={15}
                        />
                        <Spacer />
                        <PTag 
                            text={list.paragraph}
                            size={12}
                        />
                        <Spacer 
                            height="30px"
                        />
                        <div className="flex flex-row items-center justify-baseline flex-wrap gap-2.5">
                            {list.tools.map((items, index)=>(
                                <div key={index} className="w-fit h-fit py-1.5 px-2.5 max-sm:grow text-center bg-[#161c24] border border-[#243040] rounded-2xl ">
                                    <PTag 
                                        text={items}
                                        size={14}
                                    />
                                </div>
                            ))}
                        </div>
                        
                    </ListComponent>
                ))}
                
            </div>
            <Spacer 
                height="50px"
            />
        </LayoutContainer>
     );
}
 
export default Skills;