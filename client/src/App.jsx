import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./layout/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminRoute from "./components/AdminRoute.jsx";
import HomePage from "./pages/HomePage.jsx";
import BrowsePage from "./pages/BrowsePage.jsx";
import PostBookPage from "./pages/PostBookPage.jsx";
import BookDetailPage from "./pages/BookDetailPage.jsx";
import MyShelfPage from "./pages/MyShelfPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/browse" element={<BrowsePage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route
          path="/post-book"
          element={
            <ProtectedRoute>
              <PostBookPage />
            </ProtectedRoute>
          }
        />
        <Route path="/book/:id" element={<BookDetailPage />} />
        <Route
          path="/my-shelf"
          element={
            <ProtectedRoute>
              <MyShelfPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPage />
            </AdminRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
