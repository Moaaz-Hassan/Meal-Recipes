import { NavLink } from "react-router-dom";
import { ToggleFavourite , IsFavourite} from "./favoritesDealing";
export default function CreateMeal({meal , setFavouriteIds }){
    return <>
        <NavLink to={`/meal/${meal.idMeal}`} key={meal.idMeal} className="p-5 bg-gray-800 rounded-md cursor-pointer">
                    <img src={meal.strMealThumb} alt="" className="rounded-md pb-3 " />
                    <div className="flex justify-between align-middle">
                        <h2 className="xx-small-text-font">{meal.strMeal}</h2>
                        <svg onClick={(x)=> {
                            x.preventDefault();
                            x.stopPropagation() ;

                            const updated = ToggleFavourite(meal.idMeal);
                            setFavouriteIds(updated);
                        }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth={1.5}className={`size-6 shrink-0 ${IsFavourite(meal.idMeal) ? "text-amber-300" : "text-gray-300"}`}>
                            <path strokeLinecap="round" strokeLinejoin="round"d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"/>
                        </svg>
   
                    </div>
        </NavLink>
    </>
}