import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { UIProvider } from "@/context/ui-context";
import { Shell } from "@/components/layout/shell";
import { AdminShell } from "@/components/admin/admin-shell";
import { HomePage } from "@/pages/HomePage";
import { CollectionsPage } from "@/pages/CollectionsPage";
import { ProductsPage } from "@/pages/ProductsPage";
import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { WholesalePage } from "@/pages/WholesalePage";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { EnquiryPage } from "@/pages/EnquiryPage";
import { WishlistPage } from "@/pages/WishlistPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import AdminDashboardPage from "@/pages/admin/AdminDashboardPage";
import AdminProductsPage from "@/pages/admin/AdminProductsPage";
import AdminCategoriesPage from "@/pages/admin/AdminCategoriesPage";
import AdminEnquiriesPage from "@/pages/admin/AdminEnquiriesPage";
import AdminContentPage from "@/pages/admin/AdminContentPage";
import AdminPhotosPage from "@/pages/admin/AdminPhotosPage";
import AdminSettingsPage from "@/pages/admin/AdminSettingsPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <UIProvider>
      <ScrollToTop />
      <Shell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/wholesale" element={<WholesalePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/enquiry" element={<EnquiryPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/admin" element={<AdminShell><AdminDashboardPage /></AdminShell>} />
          <Route path="/admin/products" element={<AdminShell><AdminProductsPage /></AdminShell>} />
          <Route path="/admin/categories" element={<AdminShell><AdminCategoriesPage /></AdminShell>} />
          <Route path="/admin/enquiries" element={<AdminShell><AdminEnquiriesPage /></AdminShell>} />
          <Route path="/admin/content" element={<AdminShell><AdminContentPage /></AdminShell>} />
          <Route path="/admin/photos" element={<AdminShell><AdminPhotosPage /></AdminShell>} />
          <Route path="/admin/settings" element={<AdminShell><AdminSettingsPage /></AdminShell>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Shell>
    </UIProvider>
  );
}
