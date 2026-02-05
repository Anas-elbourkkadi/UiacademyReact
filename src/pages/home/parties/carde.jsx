import { FaCode } from "react-icons/fa";
import DataCards from "../../../constent/json/data.json";
import { Link } from "react-router-dom";


const Cards = () => {
    return (
        <div className="mx-10 mt-10 capitalize grid grid-cols-3 gap-6">
            {DataCards.filter((_, i) => i < 4).map((e, i) =>

                <Link>
                    <div key={e.i} className="cardParent flex flex-col items-center space-y-3 bg-[#ffffff] border-2 border-gray-400 py-5 pt-10 px-5 rounded-lg relative ">
                        <div className="cradeSquare w-25 h-25 bg-[#edeaf7] border-2 border-gray-300 rounded-2xl shadow shadow-gray-400 flex justify-center items-center absolute top-3">
                            <div className="flex items-center justify-center bg-white w-[90%] rounded-2xl h-[90%]">
                                <FaCode size={30} color="#4e96ff" />
                            </div>
                        </div>
                        <div className="cardcontentv bg-[#fafafd] flex justify-center flex-col items-center gap-5 py-10 rounded-2xl px-3 mt-10">
                            <p className="bg-[#edf5ff] text-[#4e96ff] px-3 py-1 rounded-full w-fit">{e.category}</p>
                            <p className="font-black">{e.title}</p>
                            <p className="text-center text-sm text-[#98a6ba]">{e.description}</p>
                        </div>
                    </div>
                </Link>
            )}
        </div>
    )
}
export default Cards;