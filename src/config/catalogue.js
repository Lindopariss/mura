/**
 * Catalogue figures. Edit prices here if they change.
 * These retail prices were confirmed on 15 December 2026.
 * Medium and year stay empty until they are confirmed.
 * Do not fill them with a guess.
 */
export const works = [
  {
    id: "intombi-i",
    title: "Intombi I",
    handle: "intombi-i",
    widthCm: 70,
    heightCm: 100,
    medium: "",
    year: "",
    statement:
      "The origin piece of MURA. Intombi I is offered as a framed fine-art print, made to order, in the format 70 × 100 cm. Each print is accompanied by a printed certificate card.",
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
];

export function getWork(id) {
  return works.find((work) => work.id === id) ?? null;
}

const pending = "To be confirmed";

export function mediumLabel(work) {
  return work.medium ? work.medium : pending;
}

export function yearLabel(work) {
  return work.year ? work.year : pending;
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
