import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faBoxOpen,
  faImages,
  faTags,
} from "@fortawesome/free-solid-svg-icons";

function Admin() {
  const { vartotojas } = useAuth();

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link to="/admin/prideti">
          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 cursor-pointer border border-gray-200">
            <h2 className="flex items-center gap-2 font-bold text-gray-800 mb-1">
              <FontAwesomeIcon icon={faPlus} className="text-purple-600" />
              Pridėti prekę
            </h2>
            <p className="text-sm text-gray-400">
              Sukurti naują prekę kataloge
            </p>
          </div>
        </Link>

        <Link to="/admin/prekes">
          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 cursor-pointer border border-gray-100">
            <h2 className="flex items-center gap-2 font-bold text-gray-800 mb-1">
              <FontAwesomeIcon icon={faBoxOpen} className="text-purple-600" />
              Valdyti prekes
            </h2>
            <p className="text-sm text-gray-400">Redaguoti ir trinti prekes</p>
          </div>
        </Link>

        {/* <Link to="/admin/zinutes">
                    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 cursor-pointer border border-gray-100">
                        <h2 className="font-bold text-gray-800 mb-1">Žinutės</h2>
                        <p className="text-sm text-gray-400">Peržiūrėti vartotojų žinutes</p>
                    </div>
                </Link> */}

        <Link to="/admin/galerija">
          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 cursor-pointer border border-gray-100">
            <h2 className="flex items-center gap-2 font-bold text-gray-800 mb-1">
              <FontAwesomeIcon icon={faImages} className="text-purple-600" />
              Galerija
            </h2>
            <p className="text-sm text-gray-400">
              Pridėti ir valdyti galerijos nuotraukas
            </p>
          </div>
        </Link>

        <Link to="/admin/kategorijos">
          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 cursor-pointer border border-gray-100">
            <h2 className="flex items-center gap-2 font-bold text-gray-800 mb-1">
              <FontAwesomeIcon icon={faTags} className="text-purple-600" />
              Valdyti kategorijas
            </h2>
            <p className="text-sm text-gray-400">
              Pridėti, redaguoti ir trinti kategorijas
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Admin;
