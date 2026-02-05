
import { GoArrowRight } from "react-icons/go";
import LandingScreen from "../../../assets/landing-screen.1dad399c56b4ea15.png";
import Cursor from "../../../assets/landing-cursor.40c274fa288f40d8.webp";

import keyBord from "../../../assets/landing-keyboard.5075d47958201714.webp";
const HearoSection = () => {
    return (
        <>
            <div className="mt-60 bg-[#f4f1ff] mb-30 py-5  h-94 relative">
                <div className="flex justify-between ">
                    <div className="h-45 w-45 bg-[#e4827f] rounded-lg ms-10 mt-8 ">

                    </div>
                    <div className="h-32 w-32 bg-[#4f35c5] rounded-lg me-20"></div>
                </div>

                <div className="flex justify-center w-full absolute top-24 ">
                    <div className="bg-white w-[85%] shadow-2xl relative p-6 rounded-xl  overflow-y-hidden py-10 ">
                        <div className="space-y-2 mb-24">
                            <h2 className="text-[#334155] text-3xl font-bold">Learn the Technologies of the Future</h2>
                            <p className="text-[#192133] w-[55%] text-base">Anytime, anywhere; take the initiative to develop innovative technological solutions for the world!</p>
                            <button className="bg-[#4f35c5] text-white py-3 px-6 flex items-center text-xl gap-2 rounded-lg">start <GoArrowRight/></button>
                        </div>
                        <div className="h-27 w-39.5 bg-[#639bff] rounded-xl absolute `-bottom-5` left-[45%]"></div>
                    </div>
                    
                        <img className="w-120 h-100 absolute top-40 right-30 " src={LandingScreen} alt="screen" loading="lazy" />
                        <img src={Cursor} className="absolute w-25 top-70 right-110 animate-bounce"  alt="curser" loading="lazy" />
                        <img src={keyBord} className="absolute  w-110 h-20 top-125 right-40" alt="keybord" loading="lazy" />
                    
                </div>
            </div>
        </>
    )
}
export default HearoSection;