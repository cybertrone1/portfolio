const ResuseableButton = ({text= "", icon = null, istype = true, iconPosition = false, width = "", href = "", cv}) => {

    return ( 
        <a href={href} download={cv} className={`min-w-fit max-sm:${width} justify-center h-9 rounded-3xl flex outline-none flex-row flex-nowrap gap-2 px-5 items-center ${istype ? "bg-[#4affc4]" : "border-[#243040] border bg-transparent" }`} 
        >
            {iconPosition && icon}
            <h2 className={`text-[14px] font-semibold font-space capitalize ${istype ? "text-black" : "text-[#e8eaed]"}  `}>{text}</h2>
            {!iconPosition && icon}
            
        </a>
     );
}
 
export default ResuseableButton;