const LayoutContainer = ({children, className = "", id = ""}) => {
    return ( 
        <section id={id} className={`bg-transparent w-full px-5 ${className}`}>
            {children}
        </section>
     );
}
 
export default LayoutContainer;