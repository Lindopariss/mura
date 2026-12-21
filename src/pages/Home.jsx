import { useEffect } from "react";
import { NoireLanding } from "../templates/Landings.jsx";

export default function Home() {
  useEffect(() => {
    document.title = "MURA";
    document.documentElement.dataset.template = "2";
  }, []);

  return <NoireLanding />;
}
