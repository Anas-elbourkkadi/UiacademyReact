
import { FaRegCopyright } from "react-icons/fa";

const Footer = () => {
    return (
        <div className="h-75 bg-[#f0f0fc] mt-30 flex flex-col justify-center capitalize items-center gap-10  text-[#7c8292]">
            <div className="flex justify-center gap-5">
                <p className="hover:text-[#4f35c5] cursor-pointer">Contact Us </p>
                <span>|</span>
                <p className="hover:text-[#4f35c5] cursor-pointer">FAQ </p>
                <span>|</span>
                <p className="hover:text-[#4f35c5] cursor-pointer">Privacy Policy </p>
                <span>|</span>
                <p className="hover:text-[#4f35c5] cursor-pointer">Terms & Conditions </p>
                <span>|</span>
            </div>
            
            <div className="flex items-center  justify-center space-x-2 border-t-2 border-gray-300 pt-6  w-[95%]">
                <p>All rights reserved 2026</p>
                <FaRegCopyright size={10} />
            </div>

        </div>
    )
}

export default Footer;