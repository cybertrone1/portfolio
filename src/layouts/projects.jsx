import LayoutContainer from "../common/layoutContainer";
import ListComponent from "../common/ListComponent";
import Spacer from "../common/spacer";
import HTag from "../common/text/HeadingText";
import PTag from "../common/text/ParagraphText";
import { Dot, ShieldCheckIcon } from "lucide-react";

const Projects = () => {
    const projects = [
        {title: "AGROSUCCOUR (MVP GINGER)", discription: "Developed and maintained responsive, user-friendly web interfaces, integrated third-party services, participated in code reviews, and performed testing and debugging to ensure reliable application performance.", duration: "11/2025 - 5/2026",
            tools: ["JavaScript", "TypeScript", "React.js", "React.ts", "Tailwind", "Bootstrap", "Remote"]
        },
        {title: "IOD LEARNING", discription: "Trained 30+ aspiring developers in front-end web development, teaching HTML, CSS, JavaScript, and React.js through practical, project-based lessons while mentoring learners in coding challenges and component-based development.", duration: "3/2024 - 11/2026",
            tools: ["Code Instructor", "Seasonal"]
        },
        {title: "WAVEBUDGET (MVP GINGER)", discription: "Developed and maintained responsive, user-friendly web interfaces, integrated third-party services, participated in code reviews, and performed testing and debugging to ensure reliable application performance.", duration: "11/2025 - 5/2026",
            tools: ["JavaScript", "TypeScript", "React.js", "React.ts", "Tailwind", "Bootstrap", "Remote"]
        },
        {title: "EBL FINANCE", discription: "Developed and maintained responsive web interfaces, integrated third-party APIs, and collaborated with team members to enhance website performance, usability, and user experience through testing, troubleshooting, and code reviews.", duration: "8/2024 - 7/2025",
            tools: ["JavaScript", "TypeScript", "React.js", "React.ts", "Tailwind", "Bootstrap", "Remote"]
        },
        {title: "CODETRIK", discription: "Developed and maintained responsive websites, integrated third-party APIs, and collaborated with teams to enhance website performance, user experience, and overall functionality through testing and debugging.", duration: "7/2023 - 12/2023",
            tools: ["JavaScript", "TypeScript", "React.js", "React.ts", "Tailwind", "Bootstrap", "Remote"]
        }
    ]
    return ( 
        <LayoutContainer id="project" className="border-b border-[#243040]">
            <Spacer 
                height="80px"
            />
            <HTag 
                text="# Featured Projects"
                colors="text-[#4affc4]"
                size={15}
            />
            <Spacer 
                height="12px"
            />
            <HTag 
                text="Selected Work"
                size={34}
            />
            <PTag 
                text="Concept pieces and practice projects."
                size={13}
            />
            <Spacer 
                height="40px"
            />
            <div className="w-full flex max-sm:flex-col max-sm:gap-6 sm:flex-row sm:items-center sm:gap-5 sm:flex-wrap xl:justify-evenly">
                {projects.map((list, index)=> (
                    <ListComponent key={index} height="h-auto">
                        <div className="w-fit flex flex-row flex-nowrap items-center gap-3 px-4 py-2 bg-[#1a3d30] rounded-4xl">
                            <ShieldCheckIcon size={15} color="#e8eaed" />
                            <HTag
                                text="Confidential"
                                size={12}
                            />
                        </div>
                        <Spacer height="10px" />
                        <HTag 
                            text={list.title}
                            size={20}
                            colors="text-[#4affc4]"
                        />
                        <PTag 
                            text={list.duration}
                            size={12}
                        />
                        <Spacer height="10px" />
                        <PTag 
                            text={list.discription}
                            size={14}
                        />
                        <Spacer height="10px" />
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
 
export default Projects;