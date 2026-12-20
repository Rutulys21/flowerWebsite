import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";

function AdminPrideti() {
  const navigate = useNavigate();
  const [kategorijos, setKategorijos] = useState([]);
  const [forma, setForma] = useState({
    pavadinimas: "",
    kategorija: "",
    kaina: "",
    kiekis: "",
    pasiekiama: true,
    aprasymas: "",
    nuotrauka: null,
  });
  const [perziura, setPerziura] = useState(null);
  const [siunciama, setSiunciama] = useState(false);
  const [nuotraukaSiunciama, setNuotraukaSiunciama] = useState(false);

  useEffect(() => {
    api
      .get("/kategorijos")
      .then((res) => {
        const pavadinimas = res.data.map((k) => k.pavadinimas);
        setKategorijos(pavadinimas);
        if (pavadinimas.length > 0)
          setForma((prev) => ({ ...prev, kategorija: pavadinimas[0] }));
      })
      .catch((error) => console.error(error));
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
        headers: { "Content-Type": "multipart/form-data" },
      });

      setForma((prev) => ({ ...prev, nuotrauka: res.data.url }));
    } catch {
      alert("Nepavyko įkelti nuotraukos");
      setPerziura(null);
    } finally {
      setNuotraukaSiunciama(false);
    }
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForma((prev) => {
      const naujaForma = {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };

      if (name === "pasiekiama" && checked === false) {
        naujaForma.kiekis = 0;
      }

      return naujaForma;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!forma.pavadinimas || !forma.kaina) return;
    setSiunciama(true);
    try {
      await api.post("/prekes", {
        ...forma,
        kategorija: { pavadinimas: forma.kategorija },
        kaina: parseFloat(forma.kaina),
        kiekis: parseInt(forma.kiekis, 10) || 0,
      });
      navigate("/admin/prekes");
    } catch (err) {
      alert(
        "Nepavyko pridėti prekės: " +
          (err.response?.data?.message || err.message),
      );
    } finally {
      setSiunciama(false);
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

      <h1 className="text-2xl font-bold text-gray-800 mb-6">Pridėti prekę</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          name="pavadinimas"
          placeholder="Pavadinimas"
          value={forma.pavadinimas}
          onChange={handleChange}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-400"
        />

        <select
          name="kategorija"
          value={forma.kategorija}
          onChange={handleChange}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-400"
        >
          {kategorijos
            .filter((k) => k !== "Visos")
            .map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
        </select>

        <input
          name="kaina"
          type="number"
          placeholder="Kaina (€)"
          value={forma.kaina}
          onChange={handleChange}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-400"
        />

        <input
          name="kiekis"
          type="number"
          placeholder="Kiekis"
          value={forma.kiekis}
          onChange={handleChange}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-400"
        />

        <textarea
          name="aprasymas"
          placeholder="Aprašymas"
          value={forma.aprasymas}
          onChange={handleChange}
          rows={3}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-400"
        />

        <div className="border border-gray-200 rounded-lg p-4">
          <p className="text-sm text-gray-500 mb-2">Nuotrauka</p>

          {perziura ? (
            <div className="relative">
              <img
                src={perziura}
                alt="Peržiūra"
                className="w-full h-48 object-cover rounded-lg mb-2"
              />
              <button
                type="button"
                onClick={() => {
                  setPerziura(null);
                  setForma((prev) => ({ ...prev, nuotrauka: null }));
                }}
                className="text-xs text-red-400 hover:text-red-600"
              >
                Ištrinti nuotrauką
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-gray-200 rounded-lg cursor-pointer hover:border-purple-400">
              <span className="text-sm text-gray-400">Įkelti nuotrauką</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleNuotrauka}
                className="hidden"
              />
            </label>
          )}
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            name="pasiekiama"
            checked={forma.pasiekiama}
            onChange={handleChange}
          />
          Pasiekiama
        </label>

        <button
          type="submit"
          disabled={siunciama || nuotraukaSiunciama}
          className="bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium"
        >
          {siunciama ? "Saugoma..." : " + Pridėti"}
        </button>
      </form>
    </div>
  );
}

export default AdminPrideti;
