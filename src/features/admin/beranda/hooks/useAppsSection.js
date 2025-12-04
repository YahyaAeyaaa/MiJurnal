import { useEffect, useState } from "react";
import { Toasts } from "../../../../utils/Toast";
import { useDeleteModal } from "../../../../store/useDeleteModal";
import { useAppsApi } from "../api/apiApps";

export const useAppsSection = (sectionId) => {
  const api = useAppsApi(sectionId);

  const [apps, setApps] = useState([]);
  const [recordMap, setRecordMap] = useState({});
  const [appOptions, setAppOptions] = useState([]);
  const [leadInText, setLeadInText] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);

  const { openDeleteModal, setLoading, closeDeleteModal } = useDeleteModal();

  useEffect(() => {
    fetchInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionId]);

  const fetchInitialData = async () => {
    try {
      console.log("Fetching applications list...");
      const listRes = await api.list();
      console.log("Applications list response:", listRes);
      
      if (!listRes?.data?.data) {
        console.error("Invalid response structure from applications list:", listRes);
        throw new Error("Invalid response structure from applications API");
      }
      
      setAppOptions(
        listRes.data.data.map((item) => ({
          label: item.name,
          value: item.id,
          fullData: {
            id: item.id,
            name: item.name,
            image: item.image ?? "/img/default.png",
            description: item.description,
            buttonText: item.button_text,
            buttonLink: item.button_link,
            textColor: item.text_color,
          }
        }))
      );

      console.log("Fetching apps section...");
      const sectionRes = await api.getSection();
      console.log("Apps section response:", sectionRes);
      
      if (!sectionRes?.data) {
        console.error("Invalid response structure from apps section:", sectionRes);
        throw new Error("Invalid response structure from apps section API");
      }

      const sectionData = sectionRes.data.data?.data || sectionRes.data.data || [];

      const uniqueApps = [];
      const mapping = {};
      const seen = new Set();

      // Process landing-apps data (for admin/managed apps)
      if (sectionData.length > 0) {
        const validRecords = sectionData.filter(record => record?.application);
        
        if (validRecords.length > 0) {
          setLeadInText(validRecords[0].lead_in_text || "");

          validRecords.forEach((record) => {
            const appId = record.application.id;

            if (!seen.has(appId)) {
              seen.add(appId);

              uniqueApps.push({
                id: appId,
                name: record.application.name,
                slug: record.application.slug,
                lead_in_text: record.application.lead_in_text || record.application.name,
                image: record.application.image ?? "/img/default.png",
                description: record.application.description,
                button_text: record.application.button_text,
                button_link: record.application.button_link,
                text_color: record.application.text_color,
                color_gradient_start: record.application.color_gradient_start,
                color_gradient_end: record.application.color_gradient_end,
                // Keep old format for backward compatibility
                buttonText: record.application.button_text,
                buttonLink: record.application.button_link,
                textColor: record.application.text_color,
              });

              mapping[appId] = record.id;
            }
          });
        }
      }

      // Fallback: Jika tidak ada data dari landing-apps atau semua application null,
      // gunakan data langsung dari applications API (hanya yang aktif)
      if (uniqueApps.length === 0 && listRes?.data?.data) {
        console.log("No valid landing-apps data, using applications directly (active only)");
        
        const activeApps = listRes.data.data.filter(app => app.is_active === true);
        
        if (activeApps.length > 0) {
          // Set lead_in_text dari aplikasi pertama atau default
          setLeadInText(activeApps[0].lead_in_text || activeApps[0].name || "Pilihan aplikasi serbaguna dalam satu platform MiJurnal");
          
          activeApps.forEach((app) => {
            uniqueApps.push({
              id: app.id,
              name: app.name,
              slug: app.slug,
              lead_in_text: app.lead_in_text || app.name,
              image: app.image ?? "/img/default.png",
              description: app.description,
              button_text: app.button_text,
              button_link: app.button_link,
              text_color: app.text_color,
              color_gradient_start: app.color_gradient_start,
              color_gradient_end: app.color_gradient_end,
              // Keep old format for backward compatibility
              buttonText: app.button_text,
              buttonLink: app.button_link,
              textColor: app.text_color,
            });
          });
        }
      }

      setApps(uniqueApps);
      setRecordMap(mapping);
      console.log("Successfully loaded apps:", uniqueApps);
    } catch (err) {
      console.error("Error fetching apps section data:", err);
      console.error("Error details:", {
        message: err.message,
        response: err.response,
        data: err.response?.data,
        status: err.response?.status,
        statusText: err.response?.statusText,
      });
      
      const errorMessage = err.response?.data?.meta?.message 
        || err.response?.data?.message 
        || err.message 
        || "Gagal memuat data apps section";
      
      Toasts("error", 3000, "Gagal memuat data apps section", errorMessage);
      
      // Set empty state on error
      setApps([]);
      setRecordMap({});
      setAppOptions([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddApp = () => {
    if (apps.length >= 3) {
      Toasts("warning", 2000, "Maksimal 3 aplikasi");
      return;
    }
    setIsModalOpen(true);
  };

  const handleConfirmAdd = (id) => {
    if (apps.length >= 3) {
      Toasts("warning", 2000, "Maksimal 3 aplikasi");
      return;
    }

    if (apps.some((a) => a.id === id)) {
      Toasts("warning", 2000, "Aplikasi sudah ditambahkan");
      return;
    }

    const chosen = appOptions.find((opt) => opt.value === id);

    setApps((prev) => [
      ...prev,
      chosen.fullData,
    ]);

    setIsModalOpen(false);
    Toasts("success", 1500, "Aplikasi ditambahkan (belum disimpan)");
  };

  const handleEdit = (item) => {
    setSelectedApp(item);
    setIsEditModalOpen(true);
  };

  const handleConfirmEdit = (newId) => {
    if (apps.some((a) => a.id === newId && a.id !== selectedApp.id)) {
      Toasts("warning", 2000, "Aplikasi sudah ada dalam list");
      return;
    }

    const chosen = appOptions.find((o) => o.value === newId);

    setApps((prev) =>
      prev.map((a) =>
        a.id === selectedApp.id
          ? chosen.fullData
          : a
      )
    );

    const oldRecordId = recordMap[selectedApp.id];
    if (oldRecordId) {
      setRecordMap((prev) => {
        const updated = { ...prev };
        delete updated[selectedApp.id];
        updated[newId] = oldRecordId;
        return updated;
      });
    }

    setIsEditModalOpen(false);
    Toasts("success", 1500, "Aplikasi diperbarui (belum disimpan)");
  };

  // hapus langsung
  const handleDelete = (item) => {
    openDeleteModal(item.name, async () => {
      setLoading(true);

      try {
        const recordId = recordMap[item.id];

        if (recordId) {
          await api.deleteRecord(recordId);

          setApps((prev) => prev.filter((a) => a.id !== item.id));

          setRecordMap((prev) => {
            const updated = { ...prev };
            delete updated[item.id];
            return updated;
          });

          Toasts("success", 1500, "Aplikasi berhasil dihapus");
        } else {
          setApps((prev) => prev.filter((a) => a.id !== item.id));
          Toasts("success", 1500, "Aplikasi dibatalkan");
        }

        closeDeleteModal();
      } catch {
        Toasts("error", 2000, "Gagal menghapus aplikasi");
      } finally {
        setLoading(false);
      }
    });
  };

  return {
    apps,
    recordMap,
    appOptions,
    leadInText,
    isLoading,
    isModalOpen,
    setIsModalOpen,
    isEditModalOpen,
    setIsEditModalOpen,
    selectedApp,
    handleAddApp,
    handleConfirmAdd,
    handleEdit,
    handleConfirmEdit,
    handleDelete,
  };
};