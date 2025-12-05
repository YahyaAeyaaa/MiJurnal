import { getImageUrl } from "../../../utils/image";

/**
 * Transform data aplikasi dari API ke format yang dibutuhkan AppSection
 * 
 * API Response:
 * - name: "jurnal-mengajar"
 * - lead_in_text: "jurnal-mengajar"  
 * - description: "ini adalah aplikasi jurnal untuk keuangan"
 * - image: null atau URL
 * - button_text: "Selengkapnya"
 * - button_link: null atau URL
 * - text_color: "#1088A3"
 * - slug: "jurnal-mengajar"
 * 
 * AppSection Props:
 * - title: "Jurnal Mengajar"
 * - description: "..."
 * - buttonText: "Lihat Detail"
 * - buttonColor: "#E45E14"
 * - image: "/images/phone/phone1.png"
 * - linkRoute: "/aplikasi/jurnal-mengajar"
 */
export const mapApplicationToAppSection = (app, index) => {
  // Format nama jadi Title Case (jurnal-mengajar -> Jurnal Mengajar)
  const formatTitle = (name) => {
    if (!name) return "";
    return name
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return {
    id: app.id,
    title: formatTitle(app.name) || formatTitle(app.lead_in_text),
    description: app.description || "",
    buttonText: app.button_text || "Lihat Detail",
    buttonColor: app.text_color || "#E45E14",
    image: app.image ? getImageUrl(app.image) : `/images/phone/phone${(index % 2) + 1}.png`,
    // Selalu gunakan route internal berbasis slug.
    // `button_link` dari API sengaja diabaikan di frontend.
    linkRoute: app?.slug ? `/aplikasi/${app.slug}` : "/aplikasi",
    color_gradient_start: app.color_gradient_start,
    color_gradient_end: app.color_gradient_end,
  };
};

/**
 * Transform array aplikasi dari API
 */
export const mapApplications = (applications = []) => {
  return applications.map((app, index) => mapApplicationToAppSection(app, index));
};

