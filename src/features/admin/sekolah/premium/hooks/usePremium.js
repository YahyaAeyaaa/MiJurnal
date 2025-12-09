import { Toasts } from "../../../../../utils/Toast";

export default function usePremium() {
  const BASE_URL = "https://apidev-mijurnal.hummatech.com/api/premium-packages";

  const getPremiumById = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const json = await res.json();

      if (!res.ok) throw new Error(json?.meta?.message);

      return json.data;
    } catch (error) {
      console.error(error);
      Toasts("error", 3000, "Error", error.message);
      return null;
    }
  };

  return { getPremiumById };
}
