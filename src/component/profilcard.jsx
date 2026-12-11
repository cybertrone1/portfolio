import ProfileSideText from "../common/text/profileSideText";
import { Code2 } from "lucide-react";
import HTag from "../common/text/HeadingText";
import hamzat_img from "../assets/hamzat_img2.jpg"

const ProfileCardLayout = () => {
    return ( 
        <section className="w-fit h-fit flex flex-row flex-nowrap items-start relative max-lg:mr-5">
            <div className="w-fit relative">
                <img 
                    src={hamzat_img} 
                    alt="hamzat" 
                    className="lg:h-[430.8px] max-sm:h-92 border border-[#4affc398] rounded-4xl z-10 max-lg:h-75 max-sm:w-full lg:w-[320px]"
                    loading="lazy"
                />
                <section className="w-full flex-col absolute bottom-5 flex items-center">
                    <div className="w-fit px-2 bg-[#243040] py-1 rounded-3xl flex flex-row flex-nowrap items-center gap-2">
                        <Code2 size={16} color="#4affc4" />
                        <HTag 
                            text="Frontend Developer"
                            size={12}
                        />
                    </div>
                </section>
            </div>
            <ProfileSideText />
        </section>
     );
}
 
export default ProfileCardLayout;