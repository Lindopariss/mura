export const TEMPLATES = [
  { id: "1", mark: "I", name: "Catalogue" },
  { id: "2", mark: "II", name: "Noiré" },
  { id: "3", mark: "III", name: "Ateliers" },
];

export function readTemplate(params) {
  const value = params.get("template");
  return value === "2" || value === "3" ? value : "1";
}
