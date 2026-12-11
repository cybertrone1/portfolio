const DivContainer = ({children, className = ""}) => {
    return ( 
        <section className={`w-full flex bg-[#0d1117] ${className}`}>
            {children}
        </section>
     );
}
 
export default DivContainer;