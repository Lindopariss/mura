import { useEffect } from "react";
import { AteliersLanding, CatalogueLanding, NoireLanding } from "../templates/Landings.jsx";
import { useTemplate } from "../useTemplate.js";

export default function Home() {
  const { template } = useTemplate();

  useEffect(() => {
    document.title = "MURA — Opens 25 December 2026";
  }, []);

  if (template === "2") return <NoireLanding />;
  if (template === "3") return <AteliersLanding />;
  return <CatalogueLanding />;
}
