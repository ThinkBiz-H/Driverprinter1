import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes } from "react-router-dom";

import { RootLayout } from "@/components/site/root-layout";
import { NotFoundPage } from "@/pages/not-found";
import Index from "@/pages/index";
import PrintersPage from "@/pages/printers.index";
import PrinterDetail from "@/pages/printers.printerId";
import BrandsPage from "@/pages/brands.index";
import BrandPage from "@/pages/brands.brandSlug";
import DownloadPage from "@/pages/download";
import FaqPage from "@/pages/faq";
import SupportPage from "@/pages/support";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<Index />} />
          <Route path="/printers" element={<PrintersPage />} />
          <Route path="/printers/:printerId" element={<PrinterDetail />} />
          <Route path="/brands" element={<BrandsPage />} />
          <Route path="/brands/:brandSlug" element={<BrandPage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </QueryClientProvider>
  );
}
