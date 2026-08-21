import { Route, Routes } from "react-router"

import { Header } from "@/components/Header"
import { HomeView } from "@/pages/Home/HomeView"
import { FavouritesView } from "@/pages/Favourites/FavouritesView"
import { RecipeDetailView } from "@/pages/RecipeDetail/RecipeDetailView"

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/favourites" element={<FavouritesView />} />
        <Route path="/recipe/:id" element={<RecipeDetailView />} />
      </Routes>
    </>
  )
}

export default App
