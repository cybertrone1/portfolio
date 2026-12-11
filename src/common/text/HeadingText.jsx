const HTag = ({text = "", size, colors = ""}) => {
    return ( 
        <h1 
            className={`font-bold font-space
                    ${colors
                        ? colors
                        : `text-[#e8eaed]`
                    }
                `}
            style={{fontSize: size}}
        >
            {text}
        </h1>
     );
}
 
export default HTag;