import { Link } from "react-router-dom";


const NavBare = () => {
    return (
        <div className="mx-[10vw] my-[2vh] capitalize bg-[#ffff] py-[3vh] shadow-2xl rounded-2xl flex items-center justify-center gap-[12vw] fixed top-0 right-0 left-0 z-50">

            <div className="flex items-center space-x-5">
                <div className="h-6.25 w-6.25 rounded-full bg-black"></div>
                <h1 className="text-start">acdamy<br /><span>Lionsgeek</span></h1>
            </div>

            <div className="space-x-10 border-2 border-[#e5e7eb] py-[2vh] px-[2vw] rounded-2xl">
                <Link to="/">home</Link>
                <Link to="/educational-content">Academic Sections</Link>
                <Link>Resources
                </Link>
            </div>
            <div>
                <button className="bg-[#4931af] text-white px-10 py-2 rounded-lg cursor-pointer">log in</button>
            </div>
        </div>
    )
}
export default NavBare;