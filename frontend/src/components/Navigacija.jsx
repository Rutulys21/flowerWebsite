import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSeedling, faImages } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

function Navigacija() {
  //   const { vartotojas, isAdmin, isPrisijunges, atsijungti } = useAuth();
  const { isAdmin, atsijungti } = useAuth();
  const navigate = useNavigate();
  const [atidarytas, setAtidarytas] = useState(false);

  function handleAtsijungti() {
    atsijungti();
    setAtidarytas(false);
    navigate("/");
  }

  return (
    <nav className="bg-white shadow-sm px-4 sm:px-8 py-4 relative">
      <div className="flex justify-between items-center">
        <Link
          to="/"
          onClick={() => setAtidarytas(false)}
          className="text-lg sm:text-xl font-bold text-purple-600 truncate mr-3"
        >
          <FontAwesomeIcon icon={faSeedling} className="text-purple-600" />
          Gėlių katalogas
        </Link>

        {/*Desktop*/}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <Link
            to="/galerija"
            className="text-sm text-gray-900 hover:text-purple-600 px-3 py-1 rounded-lg hover:bg-gray-100 transition"
          >
            <FontAwesomeIcon icon={faImages} />
            Galerija
          </Link>

          {isAdmin && (
            <>
              <Link
                to="/admin"
                className="text-sm bg-gray-100 text-purple-500 px-3 py-1 rounded-lg hover:text-purple-600"
              >
                Admin įrankiai
              </Link>

              <button
                onClick={handleAtsijungti}
                className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg text-gray-600 hover:cursor-pointer"
              >
                Atsijungti
              </button>
            </>
          )}
        </div>

        {/* {isPrisijunges ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-black">
              Sveiki, {vartotojas.vardas}!
            </span>
            <button
              onClick={handleAtsijungti}
              className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg text-gray-600 hover:cursor-pointer"
            >
              Atsijungti
            </button>
          </div>
        ) : (
          <Link
            to="/prisijungti"
            className="text-sm bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-lg"
          >
            Prisijungti
          </Link>
        )} */}

        {/* {isPrisijunges && !isAdmin && (
                    <Link
                        to="/zinutes"
                        className="text-sm bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-lg"
                    >
                        Žinutės
                    </Link>   
                )} */}

        {/*Mobile*/}
        <button
          onClick={() => setAtidarytas((v) => !v)}
          aria-label="Meniu"
          aria-expanded={atidarytas}
          className="sm:hidden shrink-0 w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100"
        >
          <FontAwesomeIcon
            icon={atidarytas ? faXmark : faBars}
            className="text-lg"
          ></FontAwesomeIcon>
        </button>
      </div>

      {/* Mobile - atsiskleidžiantis meniu */}
      {atidarytas && (
        <div className="sm:hidden mt-3 pt-3 border-t border-gray-100 flex flex-col gap-1">
          <Link
            to="/galerija"
            onClick={() => setAtidarytas(false)}
            className="text-sm text-gray-600 hover:text-purple-600 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            Galerija
          </Link>

          {isAdmin && (
            <>
              <Link
                to="/admin"
                onClick={() => setAtidarytas(false)}
                className="text-sm bg-gray-100 text-purple-500 px-3 py-2 rounded-lg hover:text-purple-600"
              >
                Admin įrankiai
              </Link>

              <button
                onClick={handleAtsijungti}
                className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg text-gray-600 text-left"
              >
                Atsijungti
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navigacija;
