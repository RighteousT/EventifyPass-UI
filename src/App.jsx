import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import EventDetailsPage from "./pages/EventDetailsPage";
import PurchasePage from "./pages/PurchasePage";
import ConfirmationPage from "./pages/ConfirmationPage";
import Layout from "./components/Layout";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/event/:id" element={<EventDetailsPage />} />
        <Route path="/purchase/:id" element={<PurchasePage />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />
      </Routes>
    </Layout>
  );
}
