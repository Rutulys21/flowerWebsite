import { useEffect } from "react";

const SVETAINES_PAVADINIMAS = "SAULIAUSGELES";
const BAZINIS_URL =
  import.meta.env.VITE_BASE_URL || "https://www.sauliausgeles.com";

export function useSeo({
  title,
  description,
  image,
  path = "",
  noIndex = false,
  jsonLd = null,
}) {
  useEffect(() => {
    const pilnasTitle = title
      ? `${title} | ${SVETAINES_PAVADINIMAS}`
      : SVETAINES_PAVADINIMAS;
    document.title = pilnasTitle;

    const canonicalUrl = `${BAZINIS_URL}${path}`;

    setMetaByName("description", description);
    setMetaByName("robots", noIndex ? "noindex, nofollow" : "index, follow");

    setMetaByProperty("og:title", pilnasTitle);
    setMetaByProperty("og:description", description);
    setMetaByProperty(
      "og:type",
      path.startsWith("/preke/") ? "product" : "website",
    );
    setMetaByProperty("og:site_name", SVETAINES_PAVADINIMAS);
    if (image) setMetaByProperty("og:image", image);

    setMetaByProperty("og:url", canonicalUrl);
    setCanonicalLink(canonicalUrl);

    setJsonLd(jsonLd);

    return () => setJsonLd(null);
  }, [
    title,
    description,
    image,
    path,
    noIndex,
    jsonLd ? JSON.stringify(jsonLd) : null,
  ]);
}

function setMetaByName(name, content) {
  if (content === undefined || content === null) return;
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setMetaByProperty(property, content) {
  if (content === undefined || content === null) return;
  let el = document.querySelector(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonicalLink(url) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", url);
}

function setJsonLd(data) {
  const esamas = document.getElementById("seo-jsonld");
  if (esamas) esamas.remove();

  if (!data) return;

  const script = document.createElement("script");
  script.id = "seo-jsonld";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}
