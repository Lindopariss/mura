import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Collection from "./pages/Collection.jsx";
import DirectoryPage from "./pages/Directory.jsx";
import Contact from "./pages/Contact.jsx";
import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import Imprint from "./pages/Imprint.jsx";
import Objects from "./pages/Objects.jsx";
import Representation from "./pages/Representation.jsx";
import Work from "./pages/Work.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="collection" element={<Collection />} />
          <Route path="directory" element={<DirectoryPage />} />
          <Route path="objects" element={<Objects />} />
          <Route path="works/:id" element={<Work />} />
          <Route path="collection/:id" element={<Work />} />
          <Route path="representation" element={<Representation />} />
          <Route path="contact" element={<Contact />} />
          <Route path="imprint" element={<Imprint />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
