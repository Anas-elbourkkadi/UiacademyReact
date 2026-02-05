import { GoArrowRight } from "react-icons/go";
import { Link } from "react-router-dom";



const NewCourses = () => {
    return (
        <div className="mt-80 mx-[10vw] flex justify-between capitalize">
            <h1 className="text-2xl font-black ">Latest Courses</h1>

            <Link>
                <p className="text-[#4f35c5] flex items-center  gap-2">Show More <GoArrowRight /></p>
            </Link>
        </div>
    )
}
export default NewCourses;