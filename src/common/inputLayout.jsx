const InputLayout = ({type = "", placeholder = "", name = "", onchange}) => {
    return ( 
        <input 
            type={type} 
            placeholder={placeholder}
            required={true}
            name={name}
            onChange={onchange}
            className="max-sm:w-full w-80 h-11 grow p-4 outline-none bg-[#161c24] font-space border border-[#243040] rounded-2xl placeholder:text-[#6b7a8d] text-[20px] text-[#e8eaed]"
        />
     );
}
 
export default InputLayout;