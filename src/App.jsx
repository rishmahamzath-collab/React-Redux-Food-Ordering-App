import { Navigate, Route, Routes } from "react-router-dom";
import Header from "./Components/Header";
import Home from "./Pages/Home";
import Cart from "./Pages/Cart";
import Orders from "./Pages/Orders";

export default function App() {
  return (
    <div className="min-h-screen bg-[#fffdf9]">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer className="mt-16 border-t border-orange-100 bg-white px-4 py-7 text-center text-sm text-stone-500">
        Made with care at Crave · Demo food ordering application
      </footer>
    </div>
  );
}
