const ListComponent = ({children, display, bgColor = false, height = "h-85"}) => {
    return ( 
        <section className={`w-full py-8 px-5 ${display} ${height} sm:w-90 grow rounded-4xl border border-[#243040] ${bgColor ? "bg-[#1a3d30]" : "bg-[#161c24]"}`}>
            {children}
        </section>
     );
}
 
export default ListComponent;