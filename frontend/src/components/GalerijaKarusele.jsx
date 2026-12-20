import { useEffect, useState } from "react";
import api from "../api/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

function GalerijaKarusele() {
  const [elementai, setElementai] = useState([]);
  const [dabartinis, setDabartinis] = useState(0);
  const [kraunama, setKraunama] = useState(true);

  useEffect(() => {
    api
      .get("/galerija")
      .then((res) => setElementai(res.data))
      .catch((err) => console.error(err))
      .finally(() => setKraunama(false));
  }, []);

  function ankstesnis() {
    setDabartinis((prev) => (prev === 0 ? elementai.length - 1 : prev - 1));
  }

  function kitas() {
    setDabartinis((prev) => (prev === elementai.length - 1 ? 0 : prev + 1));
  }

  function formatuotiData(data) {
    return new Date(data).toLocaleDateString("lt-LT", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  const el = elementai[dabartinis];

  if (kraunama || !el) return null;

  return (
    <div className="relative w-full">
      {/* ── NUOTRAUKA ── */}
      <div className="relative sm:h-120 overflow-hidden">
        <img
          src={el.nuotraukosUrl}
          alt={el.pavadinimas}
          className="w-full h-120 object-cover object-center"
        />

        {/* Gradientas — tamsina apačią, kad baltas tekstas matytųsi */}
        <div className="absolute inset-0 bg-linear-to-t from-black/65 to-transparent" />

        {/* ── TEKSTAS ANT NUOTRAUKOS ── */}
        <div className="absolute bottom-0 left-0 right-0 px-8 py-6 text-white">
          <p className="text-xs text-white/60 mb-1 uppercase tracking-wide">
            {formatuotiData(el.sukurtaData)}
          </p>
          <h2 className="text-2xl font-bold leading-tight">{el.pavadinimas}</h2>
          {el.aprasymas && (
            <p className="text-sm text-white/75 mt-1 max-w-xl">
              {el.aprasymas}
            </p>
          )}
        </div>

        {/* ── RODYKLĖS ── */}
        {elementai.length > 1 && (
          <>
            <button
              onClick={ankstesnis}
              className="absolute left-0 top-0 h-full w-96 flex items-center justify-start pl-6 group"
            >
              <div className="absolute inset-0 bg-linear-to-r from-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <span className="relative text-white text-3xl opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:-translate-x-1">
                <FontAwesomeIcon icon={faChevronLeft} />
              </span>
            </button>

            <button
              onClick={kitas}
              className="absolute right-0 top-0 h-full w-96 flex items-center justify-end pr-6 group"
            >
              <div className="absolute inset-0 bg-linear-to-l from-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <span className="relative text-white text-3xl opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                <FontAwesomeIcon icon={faChevronRight} />
              </span>
            </button>
          </>
        )}
      </div>

      {/* ── TAŠKELIAI (navigacija) ── */}
      <div className="flex justify-center gap-2 py-3 bg-white">
        {elementai.map((_, i) => (
          <button
            key={i}
            onClick={() => setDabartinis(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === dabartinis ? "bg-purple-600 w-4" : "bg-gray-300"
            }`}
            aria-label={`Eiti į ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default GalerijaKarusele;
