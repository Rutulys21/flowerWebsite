import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Prisijungti() {
  // const [rezimas, setRezimas] = useState("prisijungti"); // "prisijungti" | "registruotis"
  const [vardas, setVardas] = useState("");
  const [slaptazodis, setSlaptazodis] = useState("");
  const [klaida, setKlaida] = useState("");
  const [kraunama, setKraunama] = useState(false);
  const { prisijungti } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setKlaida("");
    if (!vardas.trim() || !slaptazodis.trim()) {
      setKlaida("Įveskite vardą ir slaptažodį");
      return;
    }
    setKraunama(true);
    try {
      const rezultatas = await prisijungti(vardas, slaptazodis);
      // if (rezimas === "registruotis") {
      //   rezultatas = await registruotis(vardas, slaptazodis);
      // } else {
      //   rezultatas = await prisijungti(vardas, slaptazodis);
      // }

      if (rezultatas.success) {
        // const role = rezultatas.role;
        navigate("/admin");
        // if (role === "ROLE_ADMIN" || role === "ADMIN") {
        //   navigate("/admin");
        // }
        // // else {
        // //   navigate("/");
        // // }
      } else {
        setKlaida(rezultatas.klaida);
      }
    } finally {
      setKraunama(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-96">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Prisijungimas Administratoriui
        </h1>

        {/* // Režimo pasirinkimas
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => {
              setRezimas("prisijungti");
              setKlaida("");
            }}
            className={`flex-1 py-2 rounded-lg text-sm font-medium ${rezimas === "prisijungti" ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-500"}`}
          >
            Prisijungti
          </button>
          <button
            onClick={() => {
              setRezimas("registruotis");
              setKlaida("");
            }}
            className={`flex-1 py-2 rounded-lg text-sm font-medium ${rezimas === "registruotis" ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-500"}`}
          >
            Registruotis
          </button>
        </div> */}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Vartotojo vardas..."
            value={vardas}
            onChange={(e) => setVardas(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-400"
          />
          <input
            type="password"
            placeholder="Slaptažodis..."
            value={slaptazodis}
            onChange={(e) => setSlaptazodis(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-400"
          />

          {klaida && <p className="text-red-400 text-sm">{klaida}</p>}

          <button
            type="submit"
            disabled={kraunama}
            className="bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium disabled:opacity-50"
          >
            {kraunama ? "Kraunama..." : "Prisijungti"}
            {/* {kraunama
              ? "Kraunama..."
              : rezimas === "registruotis"
                ? "Registruotis"
                : "Prisijungti"} */}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Prisijungti;
