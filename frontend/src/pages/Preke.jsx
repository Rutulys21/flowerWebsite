import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";
import PrekesKarusele from "../components/PrekesKarusele";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faArrowDown,
  faArrowUp,
} from "@fortawesome/free-solid-svg-icons";
import { useSeo } from "../hooks/useSeo";

function Preke() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [preke, setPreke] = useState(null);
  const [kraunama, setKraunama] = useState(true);
  const [praplesta, setPraplesta] = useState(false);

  const MAZAS_KIEKIS_RIBA = 5;

  useEffect(() => {
    setKraunama(true);
    setPraplesta(false);
    api
      .get(`/prekes/${id}`)
      .then((res) => setPreke(res.data))
      .catch(() => setPreke(null))
      .finally(() => setKraunama(false));
  }, [id]);

  useSeo({
    title: preke?.pavadinimas,
    description: preke
      ? `${preke.pavadinimas} - ${Number(preke.kaina).toFixed(2)}€. ${preke.aprasymas ? preke.aprasymas.slice(0, 140) : `Įsigykite ${preke.kategorija?.pavadinimas?.toLowerCase() || "gėlę"} internetu.`}`
      : "Kraunama prekės informacija...",
    image: preke?.nuotrauka,
    path: `/preke/${id}}`,
    jsonLd: preke
      ? {
          "@context": "https://schema.org",
          "@type": "Product",
          name: preke.pavadinimas,
          description: preke.aprasymas || undefined,
          image: preke.nuotrauka ? [preke.nuotrauka] : undefined,
          category: preke.kategorija?.pavadinimas,
          offers: {
            "@type": "Offer",
            priceCurrency: "EUR",
            price: Number(preke.kaina).toFixed(2),
            availability: preke.pasiekiama
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          },
        }
      : null,
  });

  if (kraunama)
    return <p className="text-center py-20 text-gray-400">Kraunama...</p>;

  if (!preke)
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        <p className="text-gray-400 mb-4">Prekė nerasta</p>
        <button
          onClick={() => navigate("/")}
          className="block mx-auto mt-4 text-purple-600 hover:underline"
        >
          Grįžti į katalogą
        </button>
      </div>
    );

  // Sudedame visas nuotraukas į vieną masyvą — pagrindinė visada pirma
  const visosNuotraukos = [
    preke.nuotrauka,
    // ... yra spread operator, be jo būtų 0 indeksas -> pagrindine, o kitos nuotraukos masyve, dabar viską surikiuoja į vieną masyva gražiai ir taisyklingai
    ...preke.papildomosNuotraukos.map((n) => n.url),
    // filter ignoruoja null (jeigu nebutu extra foto -> apsaugo nuo crash)
  ].filter(Boolean);

  const isparduota = !preke.pasiekiama;
  const trukstaMazai =
    preke.pasiekiama && preke.kiekis > 0 && preke.kiekis <= MAZAS_KIEKIS_RIBA;
  const ilgasAprasymas = (preke.aprasymas?.length ?? 0) > 320;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <button
        onClick={() => navigate("/")}
        className="text-sm font-medium text-gray-600 hover:text-gray-900 mb-6 flex items-center gap-1"
      >
        <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
        Atgal
      </button>

      <div className="grid lg:grid-cols-5 gap-10">
        {/* Nuotraukos — desktope lieka matomos slenkant */}
        <div className="lg:col-span-3 lg:sticky lg:top-8 lg:self-start">
          <PrekesKarusele
            nuotraukos={visosNuotraukos}
            pavadinimas={preke.pavadinimas}
          />
        </div>

        {/* Informacija */}
        <div className="bg-white rounded-2xl shadow-sm p-5 lg:col-span-2 flex flex-col gap-4 lg:self-start">
          <div className="flex items-center gap-3 justify-between ">
            <span className="text-3xl font-bold text-gray-900 leading-tight">
              {preke.pavadinimas}
            </span>
            {preke.kategorija?.pavadinimas && (
              <span className="text-medium font-semibold text-gray-800 leading-tight">
                {preke.kategorija.pavadinimas}
              </span>
            )}
          </div>

          <div className="bg-gray-100 rounded-2xl p-5 flex items-center justify-between gap-4">
            {isparduota ? (
              <p className="text-2xl font-bold text-red-700">Šiuo metu nėra</p>
            ) : (
              <p className="text-gray-900">
                <span className="text-3xl font-bold">
                  {Number(preke.kaina).toFixed(2)}€
                </span>
                <span className="text-sm text-gray-400 font-medium">
                  {" "}
                  / vnt
                </span>
              </p>
            )}

            {trukstaMazai && (
              <span className="shrink-0 text-medium font-medium text-red-700 px-2.5 py-1.5 rounded-full">
                Liko tik {preke.kiekis} vnt.
              </span>
            )}
          </div>

          {preke.aprasymas && (
            <div className="pt-1">
              <h2 className="text-xs font-semibold text-gray-900 uppercase tracking-wider pb-2 border-b border-gray-400 mb-3">
                Augalo aprašymas
              </h2>
              <p
                className={`text-gray-900 leading-relaxed whitespace-pre-line ${
                  ilgasAprasymas && !praplesta ? "line-clamp-6" : ""
                }`}
              >
                {preke.aprasymas}
              </p>
              {ilgasAprasymas && (
                <button
                  type="button"
                  onClick={() => setPraplesta((v) => !v)}
                  className="mt-2 text-sm font-medium text-purple-600 hover:text-purple-700"
                >
                  {praplesta ? "Rodyti mažiau " : "Skaityti daugiau "}
                  <FontAwesomeIcon
                    icon={praplesta ? faArrowUp : faArrowDown}
                    className="text-xs"
                  />
                </button>
              )}
            </div>
          )}

          <p className="text-xs text-gray-400 leading-relaxed pt-3 border-t border-gray-400">
            Prekių nuotraukos skirtos iliustracijai — realaus augalo atspalvis,
            dydis ar žydėjimo intensyvumas gali šiek tiek skirtis. Aprašyme
            pateikiama bendra informacija apie augalą, todėl individualūs
            egzemplioriai gali nežymiai varijuoti. Prekės likutis nurodomas
            pagal paskutinį atnaujinimą ir retkarčiais gali nesutapti su realiu
            kiekiu.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Preke;
