import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";

function AdminKategorijos() {
  const navigate = useNavigate();
  const [kategorijos, setKategorijos] = useState([]);
  const [nauja, setNauja] = useState("");
  const [redaguojama, setRedaguojama] = useState(null);
  const [redaguojamasTekstas, setRedaguojamasTekstas] = useState("");

  useEffect(() => {
    fetchKategorijos();
  }, []);

  async function fetchKategorijos() {
    const res = await api.get("/kategorijos");
    setKategorijos(res.data); //[{id, pavadinimas}, ...]
  }

  async function handlePrideti() {
    if (!nauja.trim()) return;
    try {
      await api.post("/kategorijos", { pavadinimas: nauja.trim() });
      setNauja("");
      fetchKategorijos();
    } catch {
      alert("Nepavyko pridėti");
    }
  }

  function pradetiRedaguoti(kategorija) {
    setRedaguojama(kategorija);
    setRedaguojamasTekstas(kategorija.pavadinimas);
  }

  async function issaugotiRedagavima(id) {
    if (!redaguojamasTekstas.trim()) return;
    try {
      await api.put(`/kategorijos/${id}`, {
        pavadinimas: redaguojamasTekstas.trim(),
      });
      setRedaguojama(null);
      setRedaguojamasTekstas("");
      fetchKategorijos();
    } catch {
      alert("Nepavyko išsaugoti");
    }
  }

  async function istrinti(id) {
    try {
      await api.delete(`/kategorijos/${id}`);
      fetchKategorijos();
    } catch {
      alert("Nepavyko ištrinti");
    }
  }

  return (
    <div className="max-w-lg mx-auto px-6 py-8">
      <button
        onClick={() => navigate("/admin")}
        className="text-sm font-medium text-gray-500 hover:text-purple-600 mb-6 flex items-center gap-2"
      >
        <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
        Atgal
      </button>

      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Kategorijų valdymas
      </h1>

      <div className="bg-white rounded-xl shadow-sm border-gray-100 p-4 mb-6">
        <p className="text-sm font-medium text-gray-600 mb-3">
          Pridėti kategoriją
        </p>
        <div className="flex gap-5">
          <input
            value={nauja}
            onChange={(e) => setNauja(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handlePrideti()}
            placeholder="Naujos kategorijos pavadinimas..."
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm font-sm focus:outline-none focus:border-purple-400"
          ></input>
          <button
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
            onClick={handlePrideti}
          >
            + Pridėti
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {kategorijos.map((k) => (
          <div
            key={k.id}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex justify-between items-center"
          >
            {redaguojama?.id === k.id ? (
              <div className="flex gap-2 flex-1 mr-3">
                <input
                  value={redaguojamasTekstas}
                  onChange={(e) => setRedaguojamasTekstas(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && issaugotiRedagavima(k.id)
                  }
                  autoFocus
                  className="flex-1 border border-purple-400 rounded-lg px-3 py-1 text-sm focus:outline-none"
                ></input>
                <button
                  onClick={() => issaugotiRedagavima(k.id)}
                  className="bg-purple-600 text-white px-3 py-1 rounded-lg text-sm"
                >
                  Išsaugoti
                </button>
                <button
                  onClick={() => {
                    setRedaguojama(null);
                    setRedaguojamasTekstas("");
                  }}
                  className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-sm"
                >
                  Atšaukti
                </button>
              </div>
            ) : (
              <span className="text-sm text-gray-800">{k.pavadinimas}</span>
            )}

            {/* Mygtukai – tik ne "Visos" */}
            {k.pavadinimas !== "Visos" && redaguojama?.id !== k.id && (
              <div className="flex gap-2">
                <button
                  onClick={() => pradetiRedaguoti(k)}
                  className="text-sm text-blue-400 hover:text-blue-600 px-3 py-1 rounded-lg hover:bg-blue-50"
                >
                  Redaguoti
                </button>
                <button
                  onClick={() => istrinti(k.id)}
                  className="text-sm text-red-400 hover:text-red-600 px-3 py-1 rounded-lg hover:bg-red-50"
                >
                  Ištrinti
                </button>
              </div>
            )}

            {/* "Visos" negali būti keičiama */}
            {k.pavadinimas === "Visos" && (
              <span className="text-xs text-gray-400">Numatyta</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminKategorijos;
