import { Link } from "react-router-dom";
import { gautiMiniUrl } from "./Nuotrauka";

const MAZAS_KIEKIS_RIBA = 5;

function PrekesKortele(props) {
  const { kaina, kiekis } = props.preke;

  const kiekioZenklas =
    kiekis > 0 && kiekis <= MAZAS_KIEKIS_RIBA
      ? `Liko tik ${kiekis} vnt.`
      : null;

  return (
    <Link to={`/preke/${props.preke.id}`} className="flex flex-col h-full">
      <div className="bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col h-full">
        <div className="h-70 shrink-0 overflow-hidden bg-gray-50">
          {props.preke.nuotrauka ? (
            <img
              src={gautiMiniUrl(props.preke.nuotrauka)}
              alt={props.preke.pavadinimas}
              className="w-full h-full object-center object-cover hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-gray-100 flex items-center justify-center">
              <span className="text-4xl"></span>
            </div>
          )}
        </div>

        <div className="p-3.5 flex flex-col flex-1 gap-1">
          <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2">
            {props.preke.pavadinimas}
          </h3>
          <p className="text-sm text-gray-500 mb-3">
            {props.preke.kategorija?.pavadinimas}
          </p>

          <div className="mt-auto flex items-end justify-between">
            <div>
              {props.preke.pasiekiama && kiekioZenklas && (
                <span className="text-sm text-red-700 font-medium">
                  {kiekioZenklas}
                </span>
              )}
            </div>
            <div>
              {props.preke.pasiekiama ? (
                <p className="text-md font-bold text-gray-900">
                  {Number(kaina).toFixed(2)}€
                </p>
              ) : (
                <span className="text-base text-red-700 font-bold">Nėra</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default PrekesKortele;
