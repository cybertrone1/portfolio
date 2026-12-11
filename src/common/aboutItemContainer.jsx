import HTag from "./text/HeadingText";

const AboutItemContainer = ({heading = ""}) => {
    return (
        <section className="w-fit h-9 rounded-3xl flex px-5 items-center bg-[#20493a] ">
            <HTag 
                text={heading}
                colors="text-[#4affc4]"
                size={15}
            />
        </section>
     );
}
 
export default AboutItemContainer;