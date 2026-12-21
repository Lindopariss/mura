/**
 * Catalogue figures. Edit prices here if they change.
 * Intombi I retail prices were confirmed on 15 December 2026.
 * uGogo I remains a preview plate until title and valuation are confirmed.
 */
export const works = [
  {
    id: "intombi-i",
    lot: "001",
    title: "Intombi I",
    handle: "intombi-i",
    image: "/artworks/intombi-i.jpg",
    medium: "Oil on canvas",
    widthCm: 70,
    heightCm: 100,
    year: "2026",
    categories: ["Originals", "Limited Editions"],
    pending: false,
    statement:
      "The origin piece of mura. Intombi I is offered as a framed fine-art print, made to order, in the format 70 × 100 cm. Each print is accompanied by a printed archival certificate of authenticity.",
    certificate: "Printed archival certificate of authenticity",
    frames: [
      {
        id: "aluminium",
        label: "Aluminium",
        eur: 1450,
        zar: 27403,
        variantId: "68670507548781",
      },
      {
        id: "wood",
        label: "Wood",
        eur: 1250,
        zar: 23623,
        variantId: "68670507581549",
      },
    ],
  },
  {
    id: "ugogo-i",
    lot: "002",
    title: "uGogo I (eThekwini)",
    handle: "",
    image: "/artworks/ugogo.jpg",
    medium: "",
    widthCm: null,
    heightCm: null,
    year: "",
    categories: ["Originals"],
    pending: true,
    pendingNote:
      "Inaugural Archive Preview. The final daylight plate, medium, dimensions, and valuation are forthcoming.",
    statement: "Title & valuation pending — preview plate",
    certificate: "",
    frames: [],
  },
  {
    id: "muralist-commissions-2026",
    lot: "003",
    title: "Forthcoming 2026 Muralist Commissions",
    handle: "",
    image: "",
    medium: "",
    widthCm: null,
    heightCm: null,
    year: "2026",
    categories: ["Originals", "Exhibitions"],
    pending: true,
    pendingNote: "Archive entries forthcoming. The artists will be named with the works.",
    statement: "Forthcoming entries in the living archive.",
    certificate: "",
    frames: [],
  },
];

export function getWork(id) {
  return works.find((work) => work.id === id) ?? null;
}

export function formatEur(amount) {
  return `€${Number(amount).toLocaleString("en-GB")}`;
}

export function formatZar(amount) {
  return `R${Number(amount).toLocaleString("en-GB")}`;
}

export function formatPrice(frame) {
  return `${formatEur(frame.eur)} / ${formatZar(frame.zar)}`;
}

export function dimensionLabel(work) {
  if (!work.widthCm || !work.heightCm) return "";
  return `${work.widthCm} × ${work.heightCm} cm`;
}
