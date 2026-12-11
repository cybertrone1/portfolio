import ResuseableButton from "../common/button";
import Highlighter from "../common/highlighter";
import LayoutContainer from "../common/layoutContainer";
import HTag from "../common/text/HeadingText";
import PTag from "../common/text/ParagraphText";
import { MoveRight, ChevronDownCircle } from "lucide-react"
import { Dot } from "lucide-react";
import ProfileCardLayout from "../component/profilcard";
import Spacer from "../common/spacer";
import { Link as ScrollLink } from "react-scroll";

const Home = () => {
    const profileSideItems = [
        {heading: "3+", paragraph: "Years Experience"},
        {heading: "5+", paragraph: "Projects Done"},
        {heading: "100%", paragraph: "Commitment"}
    ]
    return ( 
        <LayoutContainer id="hero" className="mt-20 max-lg:mt-10 border-b border-[#243040]">
            <div className="w-80 h-80 absolute top-0 right-0 md:right-[30vw] z-0 rounded-full bg-[radial-gradient(circle,#4affc388_0%,transparent_70%)] blur-[80px]"></div>

            <section className="w-full flex sm:flex-row flex-col items-center gap-3 sm:flex-wrap sm:justify-between z-1000">
                
                {/* profile intro */}
                <div className="w-full lg:w-[40%] sm:w-[50%]">
                    <div className="w-fit h-fit flex flex-row flex-nowrap items-center gap-0">
                        <Dot color="#4affc4" size={50} className="-mx-3"/>
                        <Highlighter
                            text="Open opportunity"
                        />
                    </div>
                    <PTag 
                        text="Hi, i'm"
                    />
                    <HTag
                        text="Hamzat"
                        size={34} 
                    />
                    <HTag
                        text="Abdulaleem."
                        colors="text-[#4affc4]"
                        size={34} 
                    />
                    <Spacer />
                    <div className="max-sm:hidden">
                        <PTag 
                            text="I'm a Front-End and Mobile Developer who's passionate about building modern, scalable, and user-focused digital experiences. I specialize in developing responsive website and cross-platform mobile applications using modern technologies such as React, TypeScript, and React-Native. I combine technical problem-solving skill with a strong understanding of user experience to create intuitive, functional, and high-performing solutions to turn ideas into meaningful digital products."
                        />
                        <Spacer />
                        <div className="flex flex-row flex-wrap items-center gap-3">
                            <ResuseableButton 
                                text="View My Work"
                                icon={<MoveRight size={16} />}
                                href="https://github.com/cybertrone1"
                            />
                            <ResuseableButton 
                                text="Contact Me"
                                istype={false}
                                href="https://www.linkedin.com/in/hamzat-abdulaleem-1159042b4/"
                            />
                        </div>
                    </div>
                </div>

                {/* profile and side panel */}
                <div className="flex flex-col lg:flex-row lg:flex-nowrap gap-10 items-center">
                    <ProfileCardLayout />
                    <div className="flex max-lg:hidden lg:flex-col  flex-wrap gap-3">
                        {profileSideItems.map((list, index) => (
                            <div
                                key={index}
                                className="lg:w-40 h-25 pl-5 flex flex-col items-start justify-center rounded-2xl border border-[#243040] bg-[#161c24]"
                            >
                                <HTag 
                                    text={list.heading}
                                    size={25}
                                    colors="text-[#4affc4]"
                                />
                                <PTag 
                                    text={list.paragraph}
                                    size={13}
                                />
                            </div>
                        ))}
                    </div> 
                </div>
                <div className="sm:hidden">
                    <PTag 
                        text="I'm a Front-End and Mobile Developer who's passionate about building modern, scalable, and user-focused digital experiences. I specialize in developing responsive website and cross-platform mobile applications using modern technologies such as React, TypeScript, and React-Native. I combine technical problem-solving skill with a strong understanding of user experience to create intuitive, functional, and high-performing solutions to turn ideas into meaningful digital products."
                    />
                    <Spacer />
                    <div className="flex flex-row flex-wrap items-center gap-3">
                        <ResuseableButton 
                            text="View My Work"
                            width="w-full"
                            icon={<MoveRight size={16} />}
                            href="https://github.com/cybertrone1"
                        />
                        <ResuseableButton 
                            text="Contact Me"
                            width="w-full"
                            istype={false}
                            href="https://www.linkedin.com/in/hamzat-abdulaleem-1159042b4/"
                        />
                    </div>
                </div>
                
                <div className="flex flex-col sm:grid-rows-1 sm:flex-row max-sm:items-center sm:justify-center w-full lg:hidden max-md:mt-2.5 flex-wrap gap-3">
                    {profileSideItems.map((list, index) => (
                        <div
                            key={index}
                            className="h-25 w-full sm:w-40 pl-5 flex flex-col items-start justify-center rounded-2xl border border-[#243040] bg-[#161c24]"
                        >
                            <HTag 
                                text={list.heading}
                                size={25}
                                colors="text-[#4affc4]"
                            />
                            <PTag 
                                text={list.paragraph}
                                size={13}
                            />
                        </div>
                    ))}
                </div> 
            </section>
            <Spacer height="40px" />
            <ScrollLink
                duration={600} 
                smooth={true} 
                to="contact"
                className="w-full flex items-center cursor-pointer flex-col mb-5"
            >
                <PTag 
                    text="Scroll down"
                    size={9}
                />
                <ChevronDownCircle size={25} color="#243040" className="cursor-pointer" />
            </ScrollLink>
        </LayoutContainer>
     );
}
 
export default Home;