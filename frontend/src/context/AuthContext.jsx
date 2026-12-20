import { createContext, useContext, useState } from "react";
import api from "../api/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [vartotojas, setVartotojas] = useState(() => {
    const issaugota = localStorage.getItem("vartotojas");
    return issaugota ? JSON.parse(issaugota) : null;
  });

  async function prisijungti(vardas, slaptazodis) {
    try {
      const result = await api.post("/auth/login", {
        username: vardas,
        password: slaptazodis,
      });

      const { token, role } = result.data;
      const naujas = { vardas, role };

      localStorage.setItem("token", token);
      localStorage.setItem("vartotojas", JSON.stringify(naujas));
      setVartotojas(naujas);
      return { success: true, role };
    } catch (err) {
      const message =
        err.response?.data?.message || "Neteisingi prisijungimo duomenys";
      return { success: false, klaida: message };
    }
  }

  // async function registruotis(vardas, slaptazodis) {
  //   try {
  //     const result = await api.post("auth/register", {
  //       username: vardas,
  //       password: slaptazodis,
  //     });
  //     const { token, role } = result.data;
  //     const naujas = { vardas, role };
  //     localStorage.setItem("token", token);
  //     localStorage.setItem("vartotojas", JSON.stringify(naujas));
  //     setVartotojas(naujas);
  //     return { success: true, role };
  //   } catch (err) {
  //     const msg = err.response?.data?.message || "Registracija nepavyko";
  //     return { success: false, klaida: msg };
  //   }
  // }

  function atsijungti() {
    localStorage.removeItem("token");
    localStorage.removeItem("vartotojas");
    setVartotojas(null);
  }

  const isAdmin =
    vartotojas?.role === "ROLE_ADMIN" || vartotojas?.role === "ADMIN";
  const isPrisijunges = vartotojas !== null;

  return (
    <AuthContext.Provider
      value={{
        vartotojas,
        isAdmin,
        isPrisijunges,
        prisijungti,
        // registruotis,
        atsijungti,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
