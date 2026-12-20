export function gautiMiniUrl(pilnasUrl) {
  if (!pilnasUrl) return pilnasUrl;

  const paskutinisTaskas = pilnasUrl.lastIndexOf(".");
  if (paskutinisTaskas === -1) return pilnasUrl;

  return (
    pilnasUrl.slice(0, paskutinisTaskas) +
    "_thumb" +
    pilnasUrl.slice(paskutinisTaskas)
  );
}
