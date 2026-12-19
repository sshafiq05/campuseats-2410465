import { useEffect, useState } from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

import { auth } from "../firebase.js";
import { AuthContext } from "./auth-context.js";

import { ensureUserProfile, subscribeToProfile } from "../services/users.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Listen to authentication and Firestore profile
  useEffect(() => {
    let stopProfile = () => {};

    const stopAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      stopProfile();
      stopProfile = () => {};

      setUser(firebaseUser);
      setProfile(null);

      if (!firebaseUser) {
        setLoading(false);
        return;
      }

      // Wait for Firestore profile
      setLoading(true);

      try {
        await ensureUserProfile(firebaseUser);
      } catch (err) {
        console.error("Profile creation error:", err);
      }

      stopProfile = subscribeToProfile(
        firebaseUser.uid,
        (p) => {
          setProfile(p);
          setLoading(false);
        },
        (err) => {
          console.error("Profile subscription error:", err);
          setLoading(false);
        },
      );
    });

    return () => {
      stopAuth();
      stopProfile();
    };
  }, []);

  // Register new account
  async function register(name, email, password) {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    await updateProfile(credential.user, {
      displayName: name,
    });

    await ensureUserProfile(credential.user, name);
  }

  // Login with email and password
  async function login(email, password) {
    return await signInWithEmailAndPassword(auth, email, password);
  }

  // Login with Google
  async function loginWithGoogle() {
    return await signInWithPopup(auth, new GoogleAuthProvider());
  }

  // Logout
  async function logout() {
    return await signOut(auth);
  }

  const role = profile?.role ?? null;

  const value = {
    user,
    profile,
    role,
    loading,
    register,
    login,
    loginWithGoogle,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
