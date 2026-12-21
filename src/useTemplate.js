import { useSearchParams } from "react-router-dom";
import { readTemplate } from "./template.js";

export function useTemplate() {
  const [params, setParams] = useSearchParams();
  const template = readTemplate(params);

  function setTemplate(id) {
    const next = new URLSearchParams(params);
    next.set("template", id);
    setParams(next);
  }

  function to(path) {
    const url = new URL(path, "http://mura.local");
    url.searchParams.set("template", template);
    return `${url.pathname}${url.search}`;
  }

  return { template, setTemplate, to };
}
