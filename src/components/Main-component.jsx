import { useState, useEffect } from "react";
import { ListOfAllMealCategories  ,  FilterByCategory ,SearchByMealName } from "../services/api";
import { IsFavourite , ToggleFavourite , ListOfAllFavourites } from "../services/favoritesDealing";
import { NavLink } from "react-router-dom";
import "../App.css"
import imge from "../assets/hero-text-D7GcFHPi.svg"
import CreateMeal from "../services/CreateMeal";

export default function MainComponent() {
    const [categories, setCategories] = useState([]);
    const [SelectedCategory , cetSelectedCategory] = useState("") ;
    const [relatedMeals , setrelatedMeals] = useState([])
    
    const [favouriteIds, setFavouriteIds] = useState( ListOfAllFavourites());


    const [opencat , setopencat] = useState(false)

    useEffect(() => {
        async function fetchData() {
            const response = await ListOfAllMealCategories();
            setCategories(response);
            cetSelectedCategory(response[0].name) ;
        }
        fetchData();
    }, []);

    useEffect(()=>{
        async function fetchData() {
            const response = await FilterByCategory(SelectedCategory);
            setrelatedMeals(response) ;
        }

        fetchData()

    } , [SelectedCategory])

    return (
    <>
        
        <div className=" p-2 ">
            <div className="header bg-[url(./assets/hero-imagehc-Pq8jlsgq.jpg)] h-70 md:h-100 bg-no-repeat w-full bg-cover bg-center rounded-lg relative">
                <img src={imge} alt=""  className="w-1/2 md:w-1/4 absolute left-1/2 top-1/2 -translate-y-1/2"/>
            </div>
        </div>


        { relatedMeals ? 
        <div className="w-full flex justify-center gap-10 pt-10 flex-col md:flex-row p-2 ">

        <div className= {opencat ? "wh-fll md:w-80  overflow-hidden md:h-auto duration-500 " :
            "wh-fll md:w-80  overflow-hidden md:h-auto duration-500 h-11"
        }>
            <div className=" flex align-middle justify-between ">
                <h2 className="sup-heading-font pb-5">Categories</h2>
                <svg onClick={()=>setopencat(!opencat)} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-10 text-white cursor-pointer md:hidden" >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>

            </div>
            {categories.map(cat => (
                <div key={cat.name} onClick={()=> {
                    setopencat(!opencat) ;
                    cetSelectedCategory(cat.name)  ;
                    window.scrollTo({ top: 300, behavior: "smooth"});

                    
                
                }} className={SelectedCategory == cat.name ? 
                    "w-full mb-2 border-1 pt-1 pb-1 border-amber-100 rounded-md flex align-middle cursor-pointer hover:bg-amber-300 duration-300 bg-amber-300 overflow-hidden " :
                    "w-full mb-2 border-1 pt-1 pb-1 border-amber-100 rounded-md flex align-middle cursor-pointer hover:bg-amber-300 duration-300 overflow-hidden"
                }>
                    <img src={cat.img} alt="" className="w-16 -translate-x-2 " />
                    <h2 className="pl-1 xx-small-text-font">{cat.name}</h2>
                </div>
            ))}
        </div>

        
        <div className="w-fll md:w-150 lg:w-200 p-2 ">
            
            <div className=" flex gap-5">
            <input type="text" onInput={ async (x)=>{
                const value = x.target.value.trim();
                const data = await SearchByMealName(value) ;
                {data ? setrelatedMeals(data) : setrelatedMeals("Not found") }
                

            }} 
            className=" border-1 mb-5 pl-3 text-white  border-amber-100 rounded-lg w-full h-10" placeholder="Search recipe by meal name .. "/>


            <NavLink to={"/favorites"}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth={1.5}className={`size-10 text-amber-300 `}>
                <path strokeLinecap="round" strokeLinejoin="round"d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"/>
            </svg>
            </NavLink>
            </div>
            <div className="  grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 ">
            {relatedMeals != "Not found" ? relatedMeals.map(meal => (
                <CreateMeal meal={meal}  setFavouriteIds={setFavouriteIds} />
            )) :
            <div className=" mt-5 w-100 h-50" >
                <h2 className="small-text-font">Sorry we couldn't find this meal</h2>
            </div>
            }
            </div>
        </div >

        </div> : <div className="w-full flex justify-center h-400">
              <div className=" mt-40 w-20 h-20 border-5 border-blue-500 border-dashed rounded-full animate-spin"></div>
        </div> }
    
    </>);
}


// strMeal, strMealThumb , idMeal

