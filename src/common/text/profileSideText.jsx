import HTag from "./HeadingText";
import PTag from "./ParagraphText";

const ProfileSideText = ({t1 = "Code", t2 = "Design", t3 = "Create"}) => {
    return ( 
        <section className="max-lg:hidden w-fit h-fit flex flex-row flex-nowrap items-center rotate-90 absolute -right-19 top-27">
            <PTag
                text={t1}
                size={15}
            />
            <HTag
                text={t2}
                size={15}
                colors="text-[#4affc4]"
            />
            <PTag
                text={t3}
                size={15}
            />
        </section>
     );
}
 
export default ProfileSideText;