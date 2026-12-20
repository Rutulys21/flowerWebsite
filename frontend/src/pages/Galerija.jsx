import { useState, useEffect } from "react";
import api from "../api/api";
import { useSeo } from "../hooks/useSeo";

function Galerija() {
  const [elementai, setElementai] = useState([]);
  const [kraunama, setKraunama] = useState(true);

  // gauname duomenis iš backendo api. get iš kur ir elementus (tusčias list at start) pripildome su data kurią gavome, setkraunama false kad nebutu bugs
  useEffect(() => {
    api
      .get("/galerija")
      .then((res) => setElementai(res.data))
      .catch((err) => console.error(err))
      .finally(() => setKraunama(false));
  }, []);

  if (kraunama) {
    return <p className="text-center py-20 text-gray-400">Kraunama...</p>;
  }

  //   if (elementai.length === 0) {
  //     return <p className="text-center py-20 text-gray-400">Galerija tuščia</p>;
  //   }

  useSeo({
    title: "Galerija",
    description:
      "Peržiūrėkite Gėlyno darbų galeriją - įkvėpimo šaltinis jūsų puokštėms ir gėlių kompozicijoms.",
    path: "/galerija",
  });

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Galerija</h1>

      <div className="flex flex-col gap-10">
        {elementai.map((el) => (
          <article
            key={el.id}
            className="bg-white rounded-lg border-gray-100 overflow-hidden"
          >
            <img
              src={el.nuotraukosUrl}
              alt={el.pavadinimas}
              className="w-full h-125 object-cover "
            />
          </article>
        ))}
      </div>
    </div>
  );
}

export default Galerija;
