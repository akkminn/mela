import { Route, Routes } from "react-router"

import { Header } from "@/components/Header"
import { HomeView } from "@/pages/Home/HomeView"
import { FavouritesView } from "@/pages/Favourites/FavouritesView"

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/favourites" element={<FavouritesView />} />
      </Routes>
    </>
  )
}

export default App
