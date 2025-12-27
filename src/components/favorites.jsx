import {ListOfAllFavourites,IsFavourite,ToggleFavourite} from "../services/favoritesDealing";

import { MealDetailsById } from "../services/api";
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import CreateMeal from "../services/CreateMeal";

export default function Favorites() {

  const [data, setData] = useState(null);
  const [favouriteIds, setFavouriteIds] = useState(
    ListOfAllFavourites()
  );



  useEffect(() => {
    async function fetchMeals() {
      
      if (favouriteIds.length === 0) {
        setData([]);
        
        return;
      }

      const result = await Promise.all(
        favouriteIds.map(id => MealDetailsById(id))
      );

      setData(result);
      
    }

    fetchMeals();
  }, [favouriteIds]);



  return <> { data !== null ?
    
    <div className="w-full p-3 min-h-screen">
      <div className=" flex justify-between">
        <h1 className="sup-heading-font relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-1 after:bg-amber-300 mt-5 mb-3"> Your favourite meals</h1>
        <NavLink to={"/"}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-10 text-amber-50">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
        </NavLink>

      </div>

      {data.length === 0 ? (
        <p className="text-gray-400 mt-10">No favourite meals yet</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-5">
          {data.map(meal => (
            <CreateMeal meal={meal}  setFavouriteIds={setFavouriteIds} />
          ))}
        </div>
      )}
    </div>
   :    <div className="w-screen h-screen required:">
  <div className=" w-20 h-20 border-4 border-blue-500 border-dashed rounded-full animate-spin absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 "></div>
  </div>}</>;
}

