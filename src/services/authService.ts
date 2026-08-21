import { FirebaseError } from "firebase/app"
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth"

import { auth } from "@/services/firebaseService"

function toReadableAuthError(err: unknown): Error {
  if (err instanceof FirebaseError) {
    switch (err.code) {
      case "auth/email-already-in-use":
        return new Error("An account with this email already exists.")
      case "auth/invalid-email":
        return new Error("Enter a valid email address.")
      case "auth/weak-password":
        return new Error("Password must be at least 6 characters.")
      case "auth/user-not-found":
      case "auth/wrong-password":
      case "auth/invalid-credential":
        return new Error("Incorrect email or password.")
      case "auth/too-many-requests":
        return new Error("Too many attempts. Please try again later.")
      default:
        return new Error(err.message)
    }
  }

  return err instanceof Error ? err : new Error("Something went wrong with authentication.")
}

async function registerUser(email: string, password: string): Promise<User> {
  try {
    const credential = await createUserWithEmailAndPassword(auth, email, password)
    return credential.user
  } catch (err) {
    throw toReadableAuthError(err)
  }
}

async function loginUser(email: string, password: string): Promise<User> {
  try {
    const credential = await signInWithEmailAndPassword(auth, email, password)
    return credential.user
  } catch (err) {
    throw toReadableAuthError(err)
  }
}

async function logoutUser(): Promise<void> {
  try {
    await signOut(auth)
  } catch (err) {
    throw toReadableAuthError(err)
  }
}

function subscribeToAuthChanges(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback)
}

export { registerUser, loginUser, logoutUser, subscribeToAuthChanges }
