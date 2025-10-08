import { Header } from "./Header";
import Detalle from "./Detalle"
import FeaturedProducts from "./Featured";
import Footer from "./Footer";
import {Routes, Route } from "react-router-dom";
import ContactForm from "./Contact";
import LocationInfo from "./Ubicacion";
import {ProductGrid} from "./Productos"
import {Toaster} from "sonner"
export default function App() {
  return (<>
  <Toaster position="top-right" className="z-100" />
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Detalle />
              <FeaturedProducts />
            </>
          }
        />
        <Route path="/Contact" element={<ContactForm />} />
        <Route path="/Ubicacion" element={<LocationInfo />} />
        <Route path="/catalogo" element={<ProductGrid />} />
        <Route path="/catalogo/:category" element={<ProductGrid />} />
      </Routes>

      <Footer />
       </>
  );
}