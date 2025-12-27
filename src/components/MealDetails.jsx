import { useParams  } from "react-router-dom"
import { useEffect  , useState} from "react"
import {MealDetailsById} from "../services/api"
import logo from "../assets/logo-light-04uvjbWY.svg"
import { NavLink } from "react-router-dom"
import { ToggleFavourite , IsFavourite} from "../services/favoritesDealing"

export default function MealDetails (){

    const {id} = useParams() ;
    const [Details , setDetails] = useState(null) ;
    const [Favourite,setFavourite] = useState("") ;

    useEffect(()=>{
        async function fetchData (){
            
            const response = await MealDetailsById(id) ;
            setDetails(response) ;
            console.log(response)
        }

        fetchData()

    } , [])

    return <>
        <div className="w-screen min-h-screen">
            {Details ? 
            <div className=" p-5 md:p-10 ">
                <div className=" flex align-middle justify-between">
                    <NavLink to={"/"}><img src={logo} alt="" className="w-30 md:w-40" /></NavLink>
                    <NavLink to={"/"}><div className="bg-white w-fit p-1 rounded-md">

                        <h2 className=" text-black font-medium text-lg "> Back to categories</h2></div></NavLink>
                </div>
                <div className="mt-10 flex flex-col items-center justify-center w-full">
                    <img src={Details.strMealThumb}  alt=""  className=" w-1/2 md:w-1/4 rounded-lg"/>
                    <div className="w-1/2 md:w-1/4 flex justify-between align-middle pt-5">
                        <h2 className="sup-heading-font"> {Details.strMeal}</h2>
                        <svg onClick={(x)=> {
                            const updated = ToggleFavourite(Details.idMeal);
                                setFavourite(updated);
                                }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth={1.5} className={`size-8 ${IsFavourite(Details.idMeal) ? "text-amber-300" : "text-gray-300"}`}>
                                <path strokeLinecap="round" strokeLinejoin="round"d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"/>
                        </svg>
                    </div>
                    <div className="w-[60%] md:w-1/4 mt-3 flex gap-3">
                        <h2 className="bg-gray-500 xx-small-text-font w-fit p-1 rounded-md">Category: <span>{Details.strCategory}</span></h2>
                        <h2  className="bg-gray-500 xx-small-text-font w-fit p-1 rounded-md" >Area: <span>{Details.strArea}</span></h2>
                    </div>
                    <div className="w-[80%] mt-5   ">
                        <h2 className="sup-heading-font relative   inline-block after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-1 after:bg-amber-300">Instructions</h2>
                        <p className="mt-2 small-text-font">{Details.strInstructions}</p>
                    </div>
                    <div className="w-[80%] mt-5">
                        <h2 className="sup-heading-font relative   inline-block after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-1 after:bg-amber-300 mt-5 mb-3">Ingredientes</h2>

                        <ul>
                            {Array.from({ length: 15 }).map((_, i) => (
                                <p className="xx-small-text-font">{Details[`strIngredient${i+1}`] ? `${i+1} - ${Details[`strIngredient${i+1}`]} ` : ""}</p>
                            ))}
                        </ul>
                    </div>
                </div>


            </div>





            :<div className=" flex justify-center ">
              <div className=" mt-40 w-20 h-20 border-5 border-blue-500 border-dashed rounded-full animate-spin"></div>
        </div>}
        </div>
    </>
}





