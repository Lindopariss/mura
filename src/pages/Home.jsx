import { useEffect } from "react";
import { NoireLanding } from "../templates/Landings.jsx";

export default function Home() {
  useEffect(() => {
    document.title = "MURA — Opens 25 December 2026";
    document.documentElement.dataset.template = "2";
  }, []);

  return <NoireLanding />;
}
