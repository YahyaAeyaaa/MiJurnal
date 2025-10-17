import { createBrowserRouter } from "react-router-dom";
import Home from "../features/home/pages/Home";
import MainLayout from "../layout/MainLayout";
import JurnalMengajar from "../features/applications/pages/JurnalMengajar";
import JurnalSiswa from "../features/applications/pages/JurnalSiswa";
import News from "../features/news/pages/News";
import About from "../features/about/pages/About";
import ProtectedLayout from "../layout/ProtectedLayout";
import DashboardPage from "../features/admin/dashboard/DashboardPage";
import NewsPage from "../features/admin/news/NewsPage";
import ListAplikasi from "../features/applications/pages/ListAplikasi";
import NewsDetail from "../features/news/pages/NewsDetail";
import LoginPage from "../features/auth/pages/Login";
import ContactPage from "../features/contact/pages/ContactPage";
import BerandaPage from "../features/admin/beranda/pages/BerandaPage";
import ApplicationPage from "../features/admin/application/pages/ApplicationPage";
import HeroSectionPage from "../features/admin/beranda/pages/HeroSectionPage";
import TentangPage from "../features/admin/tentang/tentang-kami/page";
import TimDevPage from "../features/admin/tentang/timDev/page";
import SponsorPage from "../features/admin/tentang/sponsor/page";
import HistoryPage from "../features/admin/tentang/hostory/page";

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
            element: <ListAplikasi />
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
        path: "/berita/:slug",
        element: <NewsDetail />
      },
      {
        path: "tentang-kami",
        element: <About />
      },
      {
        path: "kontak",
        element: <ContactPage />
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
      {
        path: "beranda",
        element: <BerandaPage />
      },
      {
        path: "beranda/hero-section",
        element: <HeroSectionPage />,
      },
      {
        path: "aplikasi",
        element: <ApplicationPage />
      },
      {
        path: "tentang",
        element: <TentangPage />
      },
      {
        path: "tentang/tim-dev",
        element: <TimDevPage />
      },
      {
        path: "tentang/sponsor",
        element: <SponsorPage />
      },
      {
        path: "tentang/history",
        element: <HistoryPage />
      },
    ]
  },
  {
    path: "/login",
    element: <LoginPage />
  }
]);
