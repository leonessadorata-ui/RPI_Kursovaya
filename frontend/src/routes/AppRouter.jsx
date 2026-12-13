import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import MenuPage from "../pages/MenuPage";
import ProfilePage from "../pages/ProfilePage";
import ProductPage from "../pages/ProductPage";
import LocationPage from "../pages/LocationPage";
import NotFound from "../pages/NotFound";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/menu/:productId" element={<ProductPage />} />
      <Route path="/locations/:addressId" element={<LocationPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}