import { NavLink } from "react-router-dom"

export default function NotFound(){
    return<>
    <div className=" h-screen w-full relative  p-5">
        <div className=" self-start">
            <NavLink to={"/"}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-10 text-amber-50">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
            </NavLink>
        </div>

        <h2 className="sup-heading-font absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">Not Found Page</h2>

    </div>
    </>
}