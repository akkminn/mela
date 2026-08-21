import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getDatabase, get, ref, remove, set } from "firebase/database"

import type { Recipe } from "@/types/recipe"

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

function toReadableError(err: unknown, fallback: string): Error {
  return new Error(err instanceof Error ? `${fallback}: ${err.message}` : fallback)
}

function requireUserId(userId: string): void {
  if (!userId) {
    throw new Error("A signed-in user is required to manage favourites.")
  }
}

function favouritesPath(userId: string, idMeal?: string): string {
  return idMeal
    ? `users/${userId}/favourites/${idMeal}`
    : `users/${userId}/favourites`
}

async function addFavourite(userId: string, recipe: Recipe): Promise<void> {
  requireUserId(userId)
  try {
    await set(ref(db, favouritesPath(userId, recipe.idMeal)), recipe)
  } catch (err) {
    throw toReadableError(err, `Failed to add favourite "${recipe.idMeal}"`)
  }
}

async function removeFavourite(userId: string, idMeal: string): Promise<void> {
  requireUserId(userId)
  try {
    await remove(ref(db, favouritesPath(userId, idMeal)))
  } catch (err) {
    throw toReadableError(err, `Failed to remove favourite "${idMeal}"`)
  }
}

async function getFavourites(userId: string): Promise<Recipe[]> {
  requireUserId(userId)
  try {
    const snapshot = await get(ref(db, favouritesPath(userId)))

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
