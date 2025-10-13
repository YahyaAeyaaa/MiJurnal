import { createBrowserRouter } from "react-router-dom";
import Home from "../features/home/pages/Home";
import MainLayout from "../layout/MainLayout";
import JurnalMengajar from "../features/applications/pages/JurnalMengajar";
import JurnalSiswa from "../features/applications/pages/JurnalSiswa";
import News from "../features/news/pages/News";
import About from "../features/about/pages/About";
// import Contact from "../features/contact/pages/Contact";
import ListAplikasi from "../features/applications/pages/ListAplikasi";
import NewsDetail from "../features/news/pages/NewsDetail";
import LoginPage from "../features/auth/pages/Login";
import ContactPage from "../features/contact/pages/ContactPage";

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
    path: "/login",
    element: <LoginPage />
  }
]);
