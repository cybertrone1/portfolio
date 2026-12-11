const PTag = ({text = "", size}) => {
    return ( 
        <p 
            className="text-[#6b7a8d] font-normal font-space"
            style={{fontSize: size}}
        >
            {text}
        </p>
     );
}
 
export default PTag;