import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../services/api";

const AuthContext = createContext(null);

function persistSession(data, setToken, setUser) {
  localStorage.setItem("smartquiz_token", data.token);
  localStorage.setItem("smartquiz_user", JSON.stringify(data.user));
  setToken(data.token);
  setUser(data.user);
}

function clearSession(setToken, setUser) {
  localStorage.removeItem("smartquiz_token");
  localStorage.removeItem("smartquiz_user");
  setToken(null);
  setUser(null);
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("smartquiz_token"));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("smartquiz_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    let active = true;
    async function restoreSession() {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get("/auth/me");
        if (!active) return;
        localStorage.setItem("smartquiz_user", JSON.stringify(data.user));
        setUser(data.user);
      } catch {
        if (!active) return;
        clearSession(setToken, setUser);
      } finally {
        if (active) setLoading(false);
      }
    }
    restoreSession();
    return () => {
      active = false;
    };
  }, [token]);

  async function signInWithGoogle() {
    const [{ browserLocalPersistence, setPersistence, signInWithPopup }, { getFirebaseAuth }] = await Promise.all([
      import("firebase/auth"),
      import("../firebase/firebase")
    ]);
    const { firebaseAuth, googleProvider } = getFirebaseAuth();
    await setPersistence(firebaseAuth, browserLocalPersistence);
    const result = await signInWithPopup(firebaseAuth, googleProvider);
    const idToken = await result.user.getIdToken();
    const { data } = await api.post("/auth/google", { idToken });
    persistSession(data, setToken, setUser);
    return data.user;
  }

  async function logout() {
    try {
      const [{ signOut }, { getFirebaseAuth }] = await Promise.all([
        import("firebase/auth"),
        import("../firebase/firebase")
      ]);
      const { firebaseAuth } = getFirebaseAuth();
      await signOut(firebaseAuth);
    } finally {
      clearSession(setToken, setUser);
    }
  }

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      signInWithGoogle,
      logout,
      isAuthed: Boolean(token && user)
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
