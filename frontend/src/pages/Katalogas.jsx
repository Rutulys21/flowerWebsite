import { useState, useEffect, useRef } from "react";
import api from "../api/api";
import PrekesKortele from "../components/PrekesKortele";
import ZemelapisWidget from "../widget/ZemelapisWidget";
import GalerijaKarusele from "../components/GalerijaKarusele";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter } from "@fortawesome/free-solid-svg-icons";
import { useSeo } from "../hooks/useSeo";

const PUSLAIPIO_DYDIS = 24;

const Katalogas = () => {
  const [prekes, setPrekes] = useState([]);
  const [kategorijos, setKategorijos] = useState(["Visos"]);
  const [selectedCategory, setSelectedCategory] = useState("Visos");
  const [kainosFilter, setKainosFilter] = useState("Visos");
  const [kiekioFilter, setKiekioFilter] = useState("Visi");
  const [searchTerm, setSearchTerm] = useState("");
  const [puslapis, setPuslapis] = useState(1);
  const [kraunama, setKraunama] = useState(true);
  const [klaida, setKlaida] = useState("");
  const [atnaujinta, setAtnaujinta] = useState("");
  const [filtrasAtidarytas, setFiltrasAtidarytas] = useState(false);

  const filtroRef = useRef(null);
  const katalogasRef = useRef(null);

  useEffect(() => {
    function pazymetiIsoreje(e) {
      if (filtroRef.current && !filtroRef.current.contains(e.target)) {
        setFiltrasAtidarytas(false);
      }
    }
    document.addEventListener("mousedown", pazymetiIsoreje);
    return () => document.removeEventListener("mousedown", pazymetiIsoreje);
  }, []);

  useEffect(() => {
    async function fetchData() {
      try {
        const [prekesRes, kategorijosRes, atnaujintaRes] = await Promise.all([
          api.get("/prekes"),
          api.get("/kategorijos"),
          api.get("/prekes/atnaujinta"),
        ]);
        setPrekes(prekesRes.data);

        const pavadinimai = [
          "Visos",
          ...kategorijosRes.data
            .map((k) => k.pavadinimas)
            .sort((a, b) => a.localeCompare(b, "lt-LT")),
        ];

        setKategorijos(pavadinimai);
        setAtnaujinta(new Date(atnaujintaRes.data).toLocaleDateString("lt-LT"));
      } catch {
        setKlaida("Nepavyko įkelti duomenų");
      } finally {
        setKraunama(false);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    setPuslapis(1);
  }, [searchTerm, selectedCategory, kainosFilter, kiekioFilter]);

  useEffect(() => {
    katalogasRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [puslapis]);

  function keistiPuslapį(naujas) {
    setPuslapis(naujas);
  }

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
    const matchesCategory =
      selectedCategory === "Visos" ||
      product.kategorija?.pavadinimas === selectedCategory;

    const matchesSearch =
      normalizeText(product.pavadinimas).includes(normalizeText(searchTerm)) ||
      (product.aprasymas &&
        normalizeText(product.aprasymas).includes(normalizeText(searchTerm)));

    const matchesKaina = (() => {
      const kaina = product.kaina ?? 0;
      switch (kainosFilter) {
        case "Iki 5€":
          return kaina < 5;
        case "5€ – 10€":
          return kaina >= 5 && kaina <= 10;
        case "10€ – 25€":
          return kaina >= 10 && kaina <= 25;
        case "25€ – 50€":
          return kaina > 25 && kaina <= 50;
        case "Virš 50€":
          return kaina > 50;
        default:
          return true;
      }
    })();
    const matchesKiekis = (() => {
      switch (kiekioFilter) {
        case "Yra sandėlyje":
          return (product.kiekis ?? 0) > 0;
        case "Nėra sandėlyje":
          return (product.kiekis ?? 0) === 0;
        default:
          return true; // "Visi"
      }
    })();

    return matchesCategory && matchesSearch && matchesKaina && matchesKiekis;
  });

  const surikiuotosPrekes = [...filteredProducts].sort(
    (a, b) => ((a.kiekis ?? 0) === 0 ? 1 : 0) - ((b.kiekis ?? 0) === 0 ? 1 : 0),
  );

  const puslapiuKiekis = Math.ceil(surikiuotosPrekes.length / PUSLAIPIO_DYDIS);
  const rodomosPrekes = surikiuotosPrekes.slice(
    (puslapis - 1) * PUSLAIPIO_DYDIS,
    puslapis * PUSLAIPIO_DYDIS,
  );

  useSeo({
    title: "Gėlių katalogas",
    description:
      "Gėlynas - platus gėlių ir augalų pasirinkimas internetu. Peržiūrėkite katalogą, palyginkite kainas ir raskite tinkamiausią gėlę bet kuriai progai.",
    path: "/",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Gėlynas",
      url: import.meta.env.VITE_BASE_URL,
    },
  });

  if (kraunama)
    return <p className="text-center py-20 text-gray-400">Kraunama...</p>;
  if (klaida) return <p className="text-center py-20 text-red-400">{klaida}</p>;

  return (
    <div>
      {/* ── GALERIJOS KARUSELĖ */}
      <GalerijaKarusele />

      {/* ── GĖLIŲ KATALOGAS ── */}
      <div ref={katalogasRef} className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Gėlių katalogas
        </h1>

        <div className=" flex items-center gap-3 mb-3" ref={filtroRef}>
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setFiltrasAtidarytas((f) => !f)}
              aria-label="Filtrai"
              className={`flex items-center justify-center w-10 h-10 rounded-lg border transition-colors ${filtrasAtidarytas ? "border-purple-600 bg-purple-50 text-purple-600" : "border-gray-200 text-gray-500 hover:border-gray-300"}`}
            >
              <FontAwesomeIcon icon={faFilter} />
            </button>

            {filtrasAtidarytas && (
              <div className="absolute left-0 top-full mt-2 w-72 bg-white border border-gray-200 shadow-lg p-4 z-20">
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Kategorija
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {kategorijos.map((k) => (
                      <label
                        key={k}
                        className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="kategorija-filtras"
                          checked={selectedCategory === k}
                          onChange={() => setSelectedCategory(k)}
                          className="accent-purple-600"
                        />
                        {k}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="border-t border-gray-100 my-3" />

                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Kaina
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {[
                      "Visos",
                      "Iki 5€",
                      "5€ – 10€",
                      "10€ – 25€",
                      "25€ – 50€",
                      "Virš 50€",
                    ].map((k) => (
                      <label
                        key={k}
                        className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="kainos-filtras"
                          checked={kainosFilter === k}
                          onChange={() => setKainosFilter(k)}
                          className="accent-purple-600"
                        />
                        {k === "Visos" ? "Visos kainos" : k}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="border-t border-gray-100 my-3" />

                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Prieinamumas
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {["Visi", "Yra sandėlyje", "Nėra sandėlyje"].map((k) => (
                      <label
                        key={k}
                        className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="kiekio-filtras"
                          checked={kiekioFilter === k}
                          onChange={() => setKiekioFilter(k)}
                          className="accent-purple-600"
                        />
                        {k}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <input
            type="text"
            placeholder="Ieškoti..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-gray-400"
          />
        </div>

        {/* <div className="flex flex-col sm:flex-row gap-6 mb-3">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-500 bg-white focus:outline-none focus:border-gray-600"
          >
            {kategorijos.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>

          <select
            value={kainosFilter}
            onChange={(e) => setKainosFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-500 bg-white focus:outline-none focus:border-gray-600"
          >
            {["Kaina", "Iki 10€", "10€ – 25€", "25€ – 50€", "Virš 50€"].map(
              (k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ),
            )}
          </select>

          <select
            value={kiekioFilter}
            onChange={(e) => setKiekioFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-500 bg-white focus:outline-none focus:border-gray-600"
          >
            {["Yra sandėlyje", "Nėra sandėlyje"].map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div> */}

        {puslapiuKiekis > 1 && (
          <div className="flex justify-center items-center gap-4 mb-4 mt-4">
            <button
              onClick={() => keistiPuslapį(puslapis - 1)}
              disabled={puslapis === 1}
              className="px-4 py-2 text-sm rounded-lg border border-gray-200 text-gray-500 hover:border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Atgal
            </button>
            <span className="text-sm text-gray-400">
              {puslapis} / {puslapiuKiekis}
            </span>
            <button
              onClick={() => keistiPuslapį(puslapis + 1)}
              disabled={puslapis === puslapiuKiekis}
              className="px-4 py-2 text-sm rounded-lg border border-gray-200 text-gray-500 hover:border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Kitas
            </button>
          </div>
        )}

        {rodomosPrekes.length === 0 ? (
          <p className="text-gray-400 text-center py-12"> Prekių nerasta</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 min-h-150 content-start items-stretch ">
            {rodomosPrekes.map((preke) => (
              <PrekesKortele key={preke.id} preke={preke}></PrekesKortele>
            ))}
          </div>
        )}

        {puslapiuKiekis > 1 && (
          <div className="flex justify-center items-center gap-4 mt-4">
            <button
              onClick={() => keistiPuslapį(puslapis - 1)}
              disabled={puslapis === 1}
              className="px-4 py-2 text-sm rounded-lg border border-gray-200 text-gray-500 hover:border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Atgal
            </button>
            <span className="text-sm text-gray-400">
              {puslapis} / {puslapiuKiekis}
            </span>
            <button
              onClick={() => keistiPuslapį(puslapis + 1)}
              disabled={puslapis === puslapiuKiekis}
              className="px-4 py-2 text-sm rounded-lg border border-gray-200 text-gray-500 hover:border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Kitas
            </button>
          </div>
        )}

        <p className="text-xs text-gray-400 text-center mt-8">
          Katalogas paskutinį kartą atnaujintas: {atnaujinta}. Informacija gali
          būti pasenusi.
        </p>
      </div>

      {/* ── KONTAKTAI ── */}
      <section
        id="kontaktai"
        className="bg-white border-t border-gray-100 mt-8"
      >
        <div className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Kontaktai</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-1">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                Telefonas
              </p>
              <a className="text-gray-900">(8-603) 74391</a>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                El. paštas
              </p>
              <a
                href="mailto:mazeikasaulius73@gmail.com"
                className="text-gray-900 hover:text-purple-600 font-medium"
              >
                mazeikasaulius73@gmail.com
              </a>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                Adresas
              </p>
              <p className="text-gray-900 font-medium">
                Vilties g. 15, Raseiniai, 60178
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                Facebook
              </p>
              <a
                href="https://www.facebook.com/profile.php?id=100067969796653"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-900 hover:text-purple-600 font-medium"
              >
                @Sauliaus_Gėlės
              </a>
            </div>
          </div>

          <div className="mt-8 border border-yellow-300 bg-yellow-50 rounded-lg p-5">
            <h3 className="text-lg font-bold text-gray-950 mb-2">
              Svarbi informacija
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Atvykti apžiūrėti ar įsigyti gėlių galima
              <strong> tik iš anksto susisiekus telefonu</strong> ir gavus
              patvirtinimą, kad galime Jus priimti. Tai padeda užtikrinti, kad
              būsime vietoje ir galėsime skirti Jums reikiamą dėmesį.
            </p>
          </div>

          <ZemelapisWidget />
        </div>
      </section>
    </div>
  );
};

export default Katalogas;
