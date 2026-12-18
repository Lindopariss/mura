export const TEMPLATES = [
  { id: "1", mark: "I", name: "Obsidian" },
  { id: "2", mark: "II", name: "Swiss Kunsthalle" },
  { id: "3", mark: "III", name: "Monolith" },
];

export function readTemplate(params) {
  const value = params.get("template");
  return value === "2" || value === "3" ? value : "1";
}
