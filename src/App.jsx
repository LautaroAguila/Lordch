//import NavbarCustom from "./components/Basic/Navbar/Navbar";
import NavbarCustom from "./components/Premium/Navbar/Navbar";
import HomeCarousel from "./components/Basic/Home/HomeCarousel";
import HomeBackground from "./components/Basic/Home/HomeBackground";
import TestimonialsSection from "./components/Basic/Trust/TestimonialsSection";
import BrandsSection from "./components/Basic/Trust/BrandsSection";
import ProductsCatalog from "./components/Premium/Offer/Products";
import ServicesList from "./components/Basic/Offer/ServicesList";
import AboutUsSection from "./components/Basic/AboutUs/AboutUsSection";
import ContactSection from "./components/Basic/Contact/ContactSection";
import ContactSectionDark from "./components/Basic/Contact/ContactSectionDark";
import AdminRegisterForm from "./components/Premium/AdminRegisterForm";


function App() {

  const modoDesarrollador = true;

  return (
    <>
      <NavbarCustom />
      

      {/*{modoDesarrollador && <AdminRegisterForm visible={true} />}
        
      <HomeCarousel/>*/}
      <HomeBackground/>
      {/* <BrandsSection/> */}
      <TestimonialsSection/>
      
      <ProductsCatalog/> 
      <ServicesList/>
      
      <AboutUsSection/>

      {/* <ContactSection/> */}
      <ContactSectionDark/>
    </>
  );
}


export default App
