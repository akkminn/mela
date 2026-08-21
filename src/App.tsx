import { Route, Routes } from "react-router"

import { Header } from "@/components/Header"
import { HomeView } from "@/pages/Home/HomeView"
import { FavouritesView } from "@/pages/Favourites/FavouritesView"
import { RecipeDetailView } from "@/pages/RecipeDetail/RecipeDetailView"
import { AuthView } from "@/pages/Auth/AuthView"
import { RequireAuth, RedirectIfAuthenticated } from "@/components/RequireAuth"

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/recipe/:id" element={<RecipeDetailView />} />
        <Route
          path="/auth"
          element={
            <RedirectIfAuthenticated>
              <AuthView />
            </RedirectIfAuthenticated>
          }
        />
        <Route
          path="/favourites"
          element={
            <RequireAuth>
              <FavouritesView />
            </RequireAuth>
          }
        />
      </Routes>
    </>
  )
}

export default App
