export function IsFavourite(id) {
  const Favourites = JSON.parse(localStorage.getItem("Favourites")) || [];
  return Favourites.includes(id);
}

export function ListOfAllFavourites(id){
    const Favourites = JSON.parse(localStorage.getItem("Favourites")) || [];
    return Favourites;

}

export function ToggleFavourite(id){
    let Favourites = JSON.parse(localStorage.getItem("Favourites")) || [];
    if(Favourites.includes(id)){
        Favourites = Favourites.filter(meal=> meal != id) ;
    }
    else{
        Favourites.push(id) ;
    }

    localStorage.setItem("Favourites" , JSON.stringify(Favourites)) ;
    return Favourites;
}