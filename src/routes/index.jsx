import { createBrowserRouter } from "react-router-dom";
import Home from "../features/home/pages/Home";
import MainLayout from "../layout/MainLayout";
import JurnalMengajar from "../features/applications/pages/JurnalMengajar";
import JurnalSiswa from "../features/applications/pages/JurnalSiswa";
import News from "../features/news/pages/News";
import About from "../features/about/pages/About";
import Contact from "../features/contact/pages/Contact";
import ProtectedLayout from "../layout/ProtectedLayout";
import DashboardPage from "../features/admin/dashboard/DashboardPage";
import NewsPage from "../features/admin/news/NewsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "aplikasi", 
        children: [
          {
            index: true, 
            element: <Home />
          },
          {
            path: "jurnal-mengajar",
            element: <JurnalMengajar />
          },
          {
            path: "jurnal-siswa",
            element: <JurnalSiswa />
          },
          {
            path: "jurnal-kehadiran",
            element: <JurnalSiswa />
          }
        ]
      },
      {
        path: "berita",
        element: <News />
      },
      {
        path: "tentang-kami",
        element: <About />
      },
      {
        path: "kontak",
        element: <Contact />
      }
    ]
  },
  {
    path: "/admin",
    element: <ProtectedLayout />,
    children: [
      {
        path: 'dashboard',
        element: <DashboardPage />
      },
      {
        path: "berita",
        element: <NewsPage />
      },
    ]
  }
]);
