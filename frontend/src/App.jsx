import { Routes, Route } from "react-router-dom";
import Prisijungti from "./pages/Prisijungti";
import Navigacija from "./components/Navigacija";
import Footer from "./components/Footer";
import Katalogas from "./pages/Katalogas";
import AdminPrideti from "./pages/AdminPrideti";
import Admin from "./pages/Admin";
import AdminPrekes from "./pages/AdminPrekes";
import AdminRedaguoti from "./pages/AdminRedaguoti";
import AdminKategorijos from "./pages/AdminKategorijos";
import Galerija from "./pages/Galerija";
import AdminGalerija from "./pages/AdminGalerija";
import Preke from "./pages/Preke";
import ProtectedRoute from "./context/ProtectedRoute";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigacija />
      <Routes>
        <Route path="/" element={<Katalogas />} />
        <Route path="/prisijungti" element={<Prisijungti />} />
        <Route
          path="/admin/prideti"
          element={
            <ProtectedRoute adminOnly>
              <AdminPrideti />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/prekes"
          element={
            <ProtectedRoute adminOnly>
              <AdminPrekes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/redaguoti/:id"
          element={
            <ProtectedRoute adminOnly>
              <AdminRedaguoti />
            </ProtectedRoute>
          }
        />
        <Route path="/preke/:id" element={<Preke />} />
        {/* <Route path="/zinutes" element={<Zinutes />} /> */}
        {/* <Route path="/admin/zinutes" element={<AdminZinutes />} /> */}
        <Route
          path="/admin/kategorijos"
          element={
            <ProtectedRoute adminOnly>
              <AdminKategorijos />
            </ProtectedRoute>
          }
        />
        <Route path="/galerija" element={<Galerija />} />
        <Route
          path="/admin/galerija"
          element={
            <ProtectedRoute adminOnly>
              <AdminGalerija />
            </ProtectedRoute>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
