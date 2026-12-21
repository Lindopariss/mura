import { useEffect } from "react";
import Directory from "../components/Directory.jsx";

export default function DirectoryPage() {
  useEffect(() => {
    document.title = "Directory — mura";
  }, []);

  return (
    <section className="monograph-page">
      <p className="movement-index">Directory</p>
      <Directory />
    </section>
  );
}
