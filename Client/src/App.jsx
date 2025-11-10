import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Kids from "./pages/Kids";
import Navbar from "./components/Nav/Navbar";
import Footer from "./components/footer/Footer";
import Women from "./pages/Women";
import Genz from "./pages/Genz";
import HomeMenu from "./pages/HomeMenu";
import BeautyPage from "./pages/Beauty";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <div className="min-h-screen">
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </div>
  );
}

function AppContent() {
  const location = useLocation();
  
  
   

const isNotFound = location.pathname !== "/" &&
                   !["/kids", "/men", "/women", "/home", "/beauty", "/genz", "/studio"].includes(location.pathname);
  return (
    <>
       <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/men" element={<Home />} />
        <Route path="/women" element={<Women />} />
        <Route path="/home" element={<HomeMenu />} />
        <Route path="/genz" element={<Genz />} /> 
        <Route path={location.pathname} element={<BeautyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
