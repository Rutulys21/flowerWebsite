import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

// nuotraukos = masyvas URL'ų (pirma visada pagrindinė)
function PrekesKarusele({ nuotraukos, pavadinimas }) {
  const [dabartinis, setDabartinis] = useState(0);

  function ankstesnis() {
    setDabartinis((prev) => (prev === 0 ? nuotraukos.length - 1 : prev - 1));
  }

  function kitas() {
    setDabartinis((prev) => (prev === nuotraukos.length - 1 ? 0 : prev + 1));
  }

  if (!nuotraukos || nuotraukos.length === 0) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center border border-gray-200">
        <p className="text-gray-400 mb-4">Prekės nuotraukos nėra</p>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      <div className="relative h-80 sm:h-96 overflow-hidden rounded-2xl bg-gray-100">
        <img
          src={nuotraukos[dabartinis]}
          alt={pavadinimas}
          className="w-full h-full object-center object-scale-down"
        />

        {nuotraukos.length > 1 && (
          <>
            <button
              onClick={ankstesnis}
              className="absolute left-0 top-0 h-full w-24 flex items-center justify-start pl-3 group"
              aria-label="Ankstesnė nuotrauka"
            >
              <div className="absolute inset-0 bg-linear-to-r from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative text-white text-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:-translate-x-1">
                <FontAwesomeIcon icon={faChevronLeft} />
              </span>
            </button>

            <button
              onClick={kitas}
              className="absolute right-0 top-0 h-full w-24 flex items-center justify-end pr-3 group"
              aria-label="Kita nuotrauka"
            >
              <div className="absolute inset-0 bg-linear-to-l from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative text-white text-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                <FontAwesomeIcon icon={faChevronRight} />
              </span>
            </button>
          </>
        )}
      </div>

      {nuotraukos.length > 1 && (
        <div className="flex justify-center gap-2 py-3">
          {nuotraukos.map((_, i) => (
            <button
              key={i}
              onClick={() => setDabartinis(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === dabartinis ? "bg-gray-800 w-4" : "bg-gray-300"
              }`}
              aria-label={`Eiti į nuotrauką ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default PrekesKarusele;
