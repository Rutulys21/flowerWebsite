import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { gautiMiniUrl } from "../components/Nuotrauka";

function AdminPrekes() {
  const navigate = useNavigate();
  const [prekes, setPrekes] = useState([]);
  const [kraunama, setKraunama] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchPrekes = async () => {
    try {
      const res = await api.get("/prekes");
      setPrekes(res.data);
    } finally {
      setKraunama(false);
    }
  };

  useEffect(() => {
    fetchPrekes();
  }, []);

  const normalizeText = (text = "") => {
    return text
      .toLowerCase()
      .replace(/ą/g, "a")
      .replace(/č/g, "c")
      .replace(/ę/g, "e")
      .replace(/ė/g, "e")
      .replace(/į/g, "i")
      .replace(/š/g, "s")
      .replace(/ų/g, "u")
      .replace(/ū/g, "u")
      .replace(/ž/g, "z");
  };

  const filteredProducts = prekes.filter((product) => {
    const matchesSearch = normalizeText(product.pavadinimas).includes(
      normalizeText(searchTerm),
    );

    return matchesSearch;
  });

  async function istrinti(id) {
    try {
      await api.delete(`/prekes/${id}`);
      setPrekes((prev) => prev.filter((p) => p.id !== id));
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

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Prekių valdymas</h1>
        <Link
          to="/admin/prideti"
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-md font-medium"
        >
          + Pridėti
        </Link>
      </div>

      <div>
        <input
          type="text"
          placeholder="Ieškoti..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm mb-4 focus:outline-none focus:border-gray-400"
        />
      </div>

      {prekes.length === 0 ? (
        <p className="text-gray-400 text-center py-12">Prekių nėra</p>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredProducts.map((preke) => (
            <div
              key={preke.id}
              className="bg-white rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-4 shadow-sm border border-gray-100"
            >
              <img
                src={gautiMiniUrl(preke.nuotrauka)}
                alt={preke.pavadinimas}
                className="w-20 h-20 object-cover shrink-0"
              ></img>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 truncate">
                  {preke.pavadinimas}
                </p>
                <p className="text-sm text-gray-400 truncate">
                  {" "}
                  {preke.kategorija?.pavadinimas} ·{" "}
                  {Number(preke.kaina).toFixed(2)}€ · Kiekis: {preke.kiekis}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                <span
                  className={`text-sm px-2 py-1 rounded-full whitespace-nowrap ${preke.pasiekiama ? "text-green-500" : "text-red-500"}`}
                >
                  {preke.pasiekiama ? "Pasiekiama" : "Nepasiekiama"}
                </span>
                <Link
                  to={`/admin/redaguoti/${preke.id}`}
                  className="text-sm px-3 py-1 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                >
                  Redaguoti
                </Link>
                <button
                  onClick={() => istrinti(preke.id)}
                  className="text-sm text-red-400 hover:text-red-600 px-3 py-1 rounded-lg hover:bg-red-50"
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

export default AdminPrekes;
