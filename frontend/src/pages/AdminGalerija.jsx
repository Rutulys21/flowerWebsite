import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";

function AdminGalerija() {
  const navigate = useNavigate();
  const [elementai, setElementai] = useState([]);
  const [kraunama, setKraunama] = useState(true);

  const [forma, setForma] = useState({
    pavadinimas: "",
    aprasymas: "",
    nuotraukosUrl: "",
  });

  const [perziura, setPerziura] = useState(null);
  const [nuotraukaSiunciama, setNuotraukaSiunciama] = useState(false);
  const [siunciama, setSiunciama] = useState(false);

  function fetchElementai() {
    api
      .get("/galerija/admin/all")
      .then((res) => setElementai(res.data))
      .catch((err) => console.error(err))
      .finally(() => setKraunama(false));
  }

  useEffect(() => {
    fetchElementai();
  }, []);

  async function handleNuotrauka(e) {
    const failas = e.target.files[0];
    if (!failas) return;

    setPerziura(URL.createObjectURL(failas));
    setNuotraukaSiunciama(true);

    try {
      const formData = new FormData();
      formData.append("failas", failas);
      const res = await api.post("/nuotraukos/ikelti", formData, {
        headers: { "Content-Type": "multipart/form-deta" },
      });

      setForma((prev) => ({ ...prev, nuotraukosUrl: res.data.url }));
    } catch {
      alert("Nepavyko įkelti nuotraukos");
      setPerziura(null);
    } finally {
      setNuotraukaSiunciama(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForma((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault(); // neleidžia refreshintis puslapiui

    if (!forma.pavadinimas || !forma.nuotraukosUrl) {
      alert("Įveskite tinkamą pavadinimą ir įkelkite nuotrauką");
      return;
    }
    setSiunciama(true);
    try {
      await api.post("galerija", forma);
      setForma({ pavadinimas: "", aprasymas: "", nuotraukosUrl: "" });
      setPerziura(null);
      fetchElementai(); //atnaujinti sąrašą
    } catch {
      alert("Nepavyko įkelti");
    } finally {
      setSiunciama(false);
    }
  }

  // Perjungti aktyvumą
  async function toggleActive(id, dabartinis) {
    try {
      await api.patch(`/galerija/${id}/active?active=${!dabartinis}`);
      setElementai((prev) =>
        prev.map((el) => (el.id === id ? { ...el, aktyvus: !dabartinis } : el)),
      );
    } catch {
      alert("Nepavyko pakeisti");
    }
  }

  async function istrinti(id) {
    if (!confirm("Ar tikrai norite ištrinti?")) return;
    try {
      await api.delete(`/galerija/${id}`);
      setElementai((prev) => prev.filter((el) => el.id !== id));
    } catch {
      alert("Nepavyko ištrinti");
    }
  }

  if (kraunama)
    return <p className="text-center py-20 text-gray-400">Kraunama...</p>;

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <button
        onClick={() => navigate("/admin")}
        className="text-sm font-medium text-gray-500 hover:text-purple-600 mb-6 flex items-center gap-2"
      >
        <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
        Atgal
      </button>

      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Galerijos valdymas
      </h1>

      {/* ── PRIDĖJIMO FORMA ── */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <h2 className="font-semibold text-gray-700 mb-4">Pridėti nuotrauką</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            name="pavadinimas"
            placeholder="Pavadinimas"
            value={forma.pavadinimas}
            onChange={handleChange}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-400"
          />

          <textarea
            name="aprasymas"
            placeholder="Aprašymas (neprivaloma)"
            value={forma.aprasymas}
            onChange={handleChange}
            rows={2}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-400"
          />

          {/* Nuotraukos įkėlimas */}
          <div className="border border-gray-200 rounded-lg p-4">
            <p className="text-sm text-gray-500 mb-2">Nuotrauka</p>
            {perziura ? (
              <div>
                <img
                  src={perziura}
                  alt="Peržiūra"
                  className="w-full h-48 object-cover rounded-lg mb-2"
                />
                <button
                  type="button"
                  onClick={() => {
                    setPerziura(null);
                    setForma((prev) => ({ ...prev, nuotraukosUrl: "" }));
                  }}
                  className="text-xs text-red-400 hover:text-red-600"
                >
                  Ištrinti nuotrauką
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-gray-200 rounded-lg cursor-pointer hover:border-purple-400">
                <span className="text-sm text-gray-400">
                  {nuotraukaSiunciama ? "Keliama..." : "Įkelti nuotrauką"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleNuotrauka}
                  className="hidden"
                />
              </label>
            )}
          </div>

          <button
            type="submit"
            disabled={siunciama || nuotraukaSiunciama}
            className="bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium disabled:opacity-50"
          >
            {siunciama ? "Saugoma..." : "+ Pridėti"}
          </button>
        </form>
      </div>

      {/* ── SĄRAŠAS ── */}
      {elementai.length === 0 ? (
        <p className="text-gray-400 text-center py-12">Galerija tuščia</p>
      ) : (
        <div className="flex flex-col gap-8">
          {elementai.map((el) => (
            <div
              key={el.id}
              className="border-b border-gray-200 pb-8 last:border-0"
            >
              <img
                src={el.nuotraukosUrl}
                alt={el.pavadinimas}
                className="w-full h-72 object-cover rounded-lg"
              />

              <div className="mt-4 flex justify-between items-start gap-6">
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {el.pavadinimas}
                  </h2>

                  {el.aprasymas && (
                    <p className="text-gray-500 mt-2">{el.aprasymas}</p>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => toggleActive(el.id, el.aktyvus)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    el.aktyvus
                      ? "bg-green-100 text-green-700 hover:bg-green-200"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {el.aktyvus ? "Aktyvus" : "Paslėptas"}
                </button>

                <button
                  onClick={() => istrinti(el.id)}
                  className="px-4 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 text-sm font-medium"
                >
                  Trinti
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminGalerija;
