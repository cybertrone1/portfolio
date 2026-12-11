import ResuseableButton from "../common/button";
import DivContainer from "../common/divContainer";
import HTag from "../common/text/HeadingText";
import { MoveRight } from "lucide-react"
import { Link as ScrollLink } from "react-scroll";
import { useState, useEffect } from "react";

const NavBar = () => {
    const [value, setValue] = useState("hero");
    const [isScrolled, setIsScrolled] = useState(false);

    const links = [
        {href: "hero", name: "Home"},
        {href: "about_us", name: "About"},
        {href: "skills", name: "Skils"},
        {href: "project", name: "Projects"},
        {href: "contact", name: "Contact"}
    ]

    const handleClick = (e) =>{
        setValue(e);
    }

    //sliding animation
    useEffect(()=>{
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        }

    }, []);
    return ( 
        <DivContainer>
            <div 
                className={
                    `w-full h-15 lg:fixed lg:top-0 px-7 flex flex-row flex-nowrap items-center justify-between border-b-[0.5px] border-[#243040] z-1000 ${isScrolled ? "lg:bg-[#0d1117]" : "bg-transparent"}`
                }
            >
                <div className="w-fit flex flex-row flex-nowrap items-center gap-2">
                    <h1 className="text-[#4affc4] font-space text-3xl font-extrabold">H.</h1>
                    <HTag 
                        text="amzat"
                        size={12}
                    />
                </div>
                
                <ol className="w-fit flex flex-row flex-nowrap items-center gap-8 max-lg:hidden ">
                    {links.map((link, index)=>(
                        <ScrollLink 
                            key={index} 
                            duration={500} 
                            smooth={true} 
                            to={link.href} 
                            onClick={()=> handleClick(link.href)}
                            className={`font-normal font-space text-[14px] pb-0.5 w-fit cursor-pointer transition-all ease-in-out duration-750 ${value === link.href ? "border-[#4affc4] border-b text-[#4affc4] font-medium" : "border-none text-[#6b7a8d]"}`}
                        >
                            {link.name}
                        </ScrollLink>
                    ))}
                </ol>

                <ResuseableButton 
                    text="let's talk"
                    icon={<MoveRight size={13} color="black" />}
                    href="https://www.linkedin.com/in/hamzat-abdulaleem-1159042b4/"
                />
            </div>
        </DivContainer>
     );
}
 
export default NavBar;