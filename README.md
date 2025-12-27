#  Meal Recipes App

**Meal Recipes App** is a React-based web application that allows users to browse, search, and save their favorite meal recipes. The app uses an external API for meal data and provides a fully responsive and interactive user interface.

---

##  Project Description

This app lets users:

1. View all meal recipes categorized by categories.
2. Search for recipes by name.
3. See detailed information for each meal, including image, ingredients, instructions, category, and area.
4. Save favorite meals and view them in a separate favorites page.
5. Experience a responsive design for mobile, tablet, and desktop screens.
6. Enjoy a smooth and interactive user interface.

---

## Key Features

- **MainComponent**: Displays all categories and meals within a category.  
- **MealDetails**: Shows detailed information about a meal including ingredients and instructions.  
- **Favorites**: Displays all user’s favorite meals using LocalStorage.  
- **Search Functionality**: Search meals by name directly from the main page.  
- **Responsive Design**: Fully responsive using Tailwind CSS.  
- **LocalStorage**: Saves and manages favorites without requiring login.  

---

## Technologies Used

- **Front-End**:
  - React 18  
  - React Router DOM  
  - Tailwind CSS  
  -  ES6  

- **Storage**:
  - LocalStorage for saving favorite meals.

- **Helpers**:
  - Axios for HTTP requests.

---

## Project Structure

```
src/
│
├─ components/
│   ├─ Main-component.jsx      # Main page with categories and meals
│   ├─ MealDetails.jsx         # Meal details page
│   ├─ Favorites.jsx           # Favorites page
│   └─ NotFound.jsx            # 404 page
│
├─ services/
│   ├─ api.js                  # API functions: ListOfAllMealCategories, FilterByCategory,SearchByMealName, MealDetailsById
    ├─ CreateMeal.jsx # for creating a meal card in order to use it in  Favorites.jsx and Main-component.jsx 
│   └─ favoritesDealing.js     # Favorite management: ToggleFavourite, IsFavourite, ListOfAllFavourites
│
├─ assets/                     # Images and logos
│
├─ App.js                      # Main router
└─ App.css                     # Global styles
```

---

## Component Overview

### MainComponent
- Displays categories and meals for each category.
- Supports search by meal name.
- Responsive design for all screen sizes.
- Click on a meal to view detailed information.
- Add or remove meal from favorites directly from the page.

### MealDetails
- Displays all details of a meal:
  - Image  
  - Meal name  
  - Instructions  
  - Ingredients (up to 15)  
  - Category & Area
- Add or remove meal from favorites directly from the page.

### Favorites
- Shows all favorite meals saved in LocalStorage.
- on click open  MealDetails for that meal
- Option to remove meals from favorites.
- Responsive design.

---

[Click here to see the live demo](https://meal-recipes-omega.vercel.app/)

# Screenshots

## 📱 Mobile Design
<p align="center">
  <img src="./iPhone-13-PRO-localhost.png" width="200" style="margin:10px;" />
</p>

## 💻 Laptop Design
<p align="center">
  <img src="./Macbook-Air-localhost (1).png" width="400" style="margin:10px;" />
  <img src="./Macbook-Air-localhost (2).png" width="400" style="margin:10px;" />
  <img src="./Macbook-Air-localhost (3).png" width="400" style="margin:10px;" />
  <img src="./Macbook-Air-localhost (4).png" width="400" style="margin:10px;" />
</p>



