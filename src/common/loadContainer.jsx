const LoadContainer = ({children, isSwitch}) => {
    return ( 
        <div 
            className={`w-full h-screen flex justify-center items-center bg-[#0d1117] transition-all duration-700 ease-in-out
                ${
                    isSwitch 
                    ? 'opacity-0 scale-95'
                    : 'opacity-100 scale-100'
                }`
            }
        >
            {children}
        </div>
    );
}
 
export default LoadContainer;