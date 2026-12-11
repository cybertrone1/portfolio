import { useState } from "react";
import InputLayout from "../common/inputLayout";
import LayoutContainer from "../common/layoutContainer";
import Spacer from "../common/spacer";
import HTag from "../common/text/HeadingText";
import PTag from "../common/text/ParagraphText";
import { Phone, Mail, MapPin } from "lucide-react";

const ContactUs = () => {
    const contactDetails = [
        {icon: <Mail />, text: "hamzatabdulaleem123@gmail.com"},
        {icon: <Phone />, text: "+234 810 591 1327"},
        {icon: <MapPin />, text: "Ibadan, Nigeria"}
    ]
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    })

    const handleChange = (e) =>{
        setFormData({...formData, [e.target.name]: e.target.value})
    }

    return ( 
        <LayoutContainer id="contact">
            <Spacer height="80px" />
            <section className="w-full flex flex-row flex-wrap max-md:gap-9 lg:justify-between items-center">
                <div className="lg:w-1/3">
                    <HTag 
                        text="# Get In Touch"
                        colors="text-[#4affc4]"
                        size={15}
                    />
                    <Spacer 
                        height="12px"
                    />
                    <HTag 
                        text="Let's Work Together"
                        size={34}
                    />
                    <PTag 
                        text="Have a project in mind, a collaboration opportunity, or just want to say hello? I'd love to hear from you."
                        size={13}
                    />
                    <Spacer 
                        height="24px"
                    />
                    <div className="flex flex-col justify-baseline gap-4">
                        {contactDetails.map((list, index)=>(
                            <li 
                                key={index}
                                className="flex flex-row items-center gap-2.5 flex-nowrap "
                            >
                                {list.icon} 
                                <HTag 
                                    text={list.text}
                                /> 
                            </li>
                        ))}
                    </div>
                </div>
                <form 
                    className="lg:w-[60%] w-full flex flex-col gap-5"
                    action="https://formspree.io/f/xzegzodo"
                    method="POST"
                >
                    <div className="flex flex-row xl:flex-wrap max-sm:flex-col items-center gap-5">
                        <InputLayout 
                            type="text"
                            placeholder="Your Name"
                            name = "name"
                            onchange={handleChange}
                        /> 
                        <InputLayout 
                            type="text"
                            placeholder="Your Email"
                            name="email"
                            onchange={handleChange}
                        /> 
                    </div>
                    <textarea
                        placeholder="Your Message"
                        className="w-full grow h-52 p-4 outline-none bg-[#161c24] font-space border border-[#243040] rounded-2xl placeholder:text-[#6b7a8d] text-[15px] placeholder:text-[20px] text-[#e8eaed]"
                        name="message"
                        onChange={handleChange}
                    />
                    <button
                        type="submit"
                        className="min-full h-10 rounded-3xl outline-none px-5 bg-[#4affc4]"
                    >
                        <h2 className="text-[14px] font-semibold font-space capitalize text-black">Send Message</h2>
                    </button>
                </form>
            </section>
            <Spacer height="50px" />
        </LayoutContainer>
     );
}
 
export default ContactUs;