import DivContainer from "../common/divContainer";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { CopyrightIcon } from "lucide-react";
import PTag from "../common/text/ParagraphText";

const Footer = () => {
    return ( 
        <DivContainer className="border-t h-28 flex-row max-lg:flex-col max-lg:gap-3.5 max-lg:h-38 flex-wrap items-center justify-between max-lg:justify-center px-5 border-[#243040]">

            <div className="w-fit flex flex-col gap-1 justify-center max-lg:items-center">
                <h1 className="text-[#e8eaed] font-medium font-space text-[14px]"><span className="text-[#4affc4] font-space text-3xl font-extrabold">H.</span>amzat</h1>
                <PTag 
                    text="Frontend Developer & Creative Designer"
                    size={14}
                />
            </div>

            <div className="flex flex-row flex-nowrap gap-3 items-center">
                <a href="https://github.com/cybertrone1"><FaGithub size={14} color="#6b7a8d" /></a>
                <a href="https://x.com/HAbdulaleem101"><FaTwitter size={14} color="#6b7a8d" /></a>
                <a href="https://www.linkedin.com/in/hamzat-abdulaleem-1159042b4/"><FaLinkedin size={14} color="#6b7a8d"/></a>  
            </div>

            <div className="flex flex-row flex-nowrap gap-1 items-center">
                <CopyrightIcon size={14} color="#6b7a8d" />
                <PTag
                    text="2025 Hamzat Abdulaleem. All rights reserved."
                    size={14}
                />
            </div>

        </DivContainer>
     );
}
 
export default Footer;