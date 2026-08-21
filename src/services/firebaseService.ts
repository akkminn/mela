import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getDatabase, get, ref, remove, set } from "firebase/database"

import type { Recipe } from "@/services/mealDbService"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
const db = getDatabase(app)
const auth = getAuth(app)

const FAVOURITES_PATH = "favourites"

function toReadableError(err: unknown, fallback: string): Error {
  return new Error(err instanceof Error ? `${fallback}: ${err.message}` : fallback)
}

async function addFavourite(recipe: Recipe): Promise<void> {
  try {
    await set(ref(db, `${FAVOURITES_PATH}/${recipe.idMeal}`), recipe)
  } catch (err) {
    throw toReadableError(err, `Failed to add favourite "${recipe.idMeal}"`)
  }
}

async function removeFavourite(idMeal: string): Promise<void> {
  try {
    await remove(ref(db, `${FAVOURITES_PATH}/${idMeal}`))
  } catch (err) {
    throw toReadableError(err, `Failed to remove favourite "${idMeal}"`)
  }
}

async function getFavourites(): Promise<Recipe[]> {
  try {
    const snapshot = await get(ref(db, FAVOURITES_PATH))

    if (!snapshot.exists()) {
      return []
    }

    const value = snapshot.val() as Record<string, Recipe>
    return Object.values(value)
  } catch (err) {
    throw toReadableError(err, "Failed to load favourites")
  }
}

export { db, auth, addFavourite, removeFavourite, getFavourites }
