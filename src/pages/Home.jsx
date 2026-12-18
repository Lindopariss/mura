import { useEffect } from "react";
import { MonolithLanding, ObsidianLanding, SwissLanding } from "../templates/Landings.jsx";
import { useTemplate } from "../useTemplate.js";

export default function Home() {
  const { template } = useTemplate();

  useEffect(() => {
    document.title = "MURA — Opens 25 December 2026";
  }, []);

  if (template === "2") return <SwissLanding />;
  if (template === "3") return <MonolithLanding />;
  return <ObsidianLanding />;
}
