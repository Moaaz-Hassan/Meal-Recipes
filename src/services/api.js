import axios from "axios";

export async function ListOfAllMealCategories(){
    const url =  "https://www.themealdb.com/api/json/v1/1/categories.php" ;
    let {data:categories} = await axios.get(url) ;

    categories = categories.categories.map(cat => ({
        name: cat.strCategory,
        img: cat.strCategoryThumb,
    }));
    
    return categories ;  
}

export  async function MealDetailsById(id){
    const url =  `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}` ;

    let {data:meals} = await axios.get(url) ;
    return meals.meals[0];
} 


export async function SearchByMealName(name){
    const url =  `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}` ;

    let {data} = await axios.get(url) ;
    return data.meals ;

}

export async function FilterByCategory(cat){
    const url =  `https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}` ;

    let {data} = await axios.get(url) ;
    return data.meals ;
}


