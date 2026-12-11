import HTag from "./text/HeadingText";

const Highlighter = ({icon = null, text = ""}) => {
    return ( 
        <section className="bg-[#1a3d30] w-fit py-1.5 px-3.5 flex flex-nowrap items-center rounded-3xl gap-1.5">
            {icon}
            <HTag 
                text={text}
                colors="text-[#4affc4]"
                size={16}
            />
        </section>
     );
}
 
export default Highlighter;