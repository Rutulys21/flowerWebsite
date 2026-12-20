import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";
import { gautiMiniUrl } from "../components/Nuotrauka";

function AdminRedaguoti() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [kategorijos, setKategorijos] = useState([]);
  const [perziura, setPerziura] = useState(null);
  const [forma, setForma] = useState(null);
  const [siunciama, setSiunciama] = useState(false);
  const [nuotraukaSiunciama, setNuotraukaSiunciama] = useState(false);

  const [papildomosNuotraukos, setPapildomosNuotraukos] = useState([]);
  const [papildomaSiunciama, setPapildomaSiunciama] = useState(false);

  useEffect(() => {
    Promise.all([api.get(`/prekes/${id}`), api.get("/kategorijos")])
      .then(([prekeRes, kategorijaRes]) => {
        const p = prekeRes.data;
        const kk = kategorijaRes.data;

        setForma({
          pavadinimas: p.pavadinimas || "",
          kategorija: p.kategorija?.pavadinimas || "",
          kaina: p.kaina || "",
          kiekis: p.kiekis || "",
          pasiekiama: p.pasiekiama ?? true,
          aprasymas: p.aprasymas || "",
          nuotrauka: p.nuotrauka || null,
        });

        setPerziura(p.nuotrauka || null);
        setKategorijos(kk.map((k) => k.pavadinimas));
        setPapildomosNuotraukos(p.papildomosNuotraukos || []);
      })
      .catch(() => navigate("/admin/prekes"));
  }, [id, navigate]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    // setForma((prev) => ({
    //   ...prev,
    //   [name]: type === "checkbox" ? checked : value,
    // }));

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
      await api.put(`/prekes/${id}`, {
        ...forma,
        kategorija: { pavadinimas: forma.kategorija },
        kaina: parseFloat(forma.kaina),
        kiekis: parseInt(forma.kiekis, 10) || 0,
      });
      navigate("/admin/prekes");
    } catch (error) {
      alert(
        "Nepavyko išsaugoti: " +
          (error.response?.data?.message || error.message),
      );
    } finally {
      setSiunciama(false);
    }
  }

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

  async function handlePapildomaNuotrauka(e) {
    const failas = e.target.files[0];
    if (!failas) return;
    setPapildomaSiunciama(true);

    try {
      const formData = new FormData();
      formData.append("failas", failas);
      const res = await api.post("/nuotraukos/ikelti", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const nuotraukaRes = await api.post(`/prekes/${id}/nuotraukos`, {
        url: res.data.url,
      });

      setPapildomosNuotraukos((prev) => [...prev, nuotraukaRes.data]);
    } catch {
      alert("Nepavyko pridėti nuotraukos");
    } finally {
      setPapildomaSiunciama(false);
      e.target.value = "";
    }
  }

  async function istrintiPapildoma(nuotraukaId) {
    try {
      await api.delete(`/prekes/nuotraukos/${nuotraukaId}`);
      setPapildomosNuotraukos((prev) =>
        prev.filter((n) => n.id !== nuotraukaId),
      );
    } catch {
      alert("Nepavyko ištrinti nuotraukos");
    }
  }

  if (!forma)
    return <p className="text-center py-20 text-gray-400">Kraunama...</p>;

  return (
    <div className="max-w-lg mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Redaguoti: {forma.pavadinimas}
      </h1>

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
          <p className="text-sm text-gray-500 mb-2">Pagrindinė Nuotrauka</p>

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
              <span className="text-sm text-gray-400">
                Spausti įkelti nuotrauką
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

        <div className="border border-gray-200 rounded-lg p-4">
          <p className="text-sm text-gray-500 mb-3">
            Papildomos nuotraukos (karuselei prekės puslapyje)
          </p>

          {papildomosNuotraukos.length > 0 && (
            <div className="grid grid-cols-3 gap-2 mb-3">
              {papildomosNuotraukos.map((n) => (
                <div key={n.id} className="relative group">
                  <img
                    src={gautiMiniUrl(n.url)}
                    alt="Papildoma nuotrauka"
                    className="w-full h-20 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => istrintiPapildoma(n.id)}
                    className="absolute top-1 right-1 bg-black/60 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Ištrinti"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          <label className="flex items-center justify-center gap-2 h-12 border-2 border-dashed border-gray-200 rounded-lg cursor-pointer hover:border-gray-400 text-sm text-gray-400">
            {papildomaSiunciama ? "Keliama..." : "+ Pridėti nuotrauką"}
            <input
              type="file"
              accept="image/*"
              onChange={handlePapildomaNuotrauka}
              disabled={papildomaSiunciama}
              className="hidden"
            />
          </label>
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

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={siunciama || nuotraukaSiunciama}
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-sm py-3 px-2 rounded-lg font-medium"
          >
            {siunciama ? "Saugoma..." : "Išsaugoti"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/prekes")}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm py-3 px-2 rounded-lg font-medium"
          >
            Atšaukti
          </button>
        </div>
      </form>
    </div>
  );
}

export default AdminRedaguoti;
