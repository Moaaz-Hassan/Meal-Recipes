import './App.css'
import MainComponent from "./components/Main-component"
import MealDetails from "./components/MealDetails"
import { createBrowserRouter } from 'react-router-dom'
import { RouterProvider } from 'react-router-dom'
import Favorites from './components/favorites'
import NotFound from './components/NotFound'

const Router = createBrowserRouter([
  {path : "", element :<MainComponent/>} ,
  {path : "/meal/:id" , element : <MealDetails/>},
  {path:"/favorites" , element : <Favorites/>} ,
  {path : "*" , element : <NotFound/>}
])

function App() {

  return (
    <>
      <div className='bg-slate-900'>
          <RouterProvider router={Router}></RouterProvider>
      </div>
      
    </>
  )
}

export default App
