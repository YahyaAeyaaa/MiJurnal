import { useEffect, useState } from "react";
import useAboutSection from "../controller/useAboutSection";
import { fixUrl } from "../../../../../utils/fixUrl";


export const useAboutForm = () => {
  const { loading, aboutData, createAbout, updateAbout, sectionId } =
    useAboutSection();

  const [form, setForm] = useState({
    deskripsiHalaman1: "",
    gambarHalaman1: null, 
    deskripsiHalaman2: "",
    gambarHalaman2: null, 
    deskripsiPencapaian: "",
  });

  useEffect(() => {
    if (!aboutData) return;

    setForm({
      deskripsiHalaman1: aboutData.description_about_us || "",
      deskripsiHalaman2: aboutData.description_story_us || "",
      deskripsiPencapaian: aboutData.description_achievement || "",
      gambarHalaman1: aboutData.image_about_us || null,
      gambarHalaman2: aboutData.image_story_us || null,
    });
  }, [aboutData]);

  const handleChange = (name, valueOrEvent) => {

    if (valueOrEvent?.target?.value instanceof File) {
      setForm(prev => ({ 
        ...prev, 
        [name]: valueOrEvent.target.value 
      }));
      return;
    }

    if (valueOrEvent?.target?.files?.[0]) {
      setForm(prev => ({ 
        ...prev, 
        [name]: valueOrEvent.target.files[0] 
      }));
      return;
    }

    if (valueOrEvent?.target?.value !== undefined) {
      setForm(prev => ({
        ...prev,
        [name]: valueOrEvent.target.value
      }));
      return;
    }

    setForm(prev => ({ ...prev, [name]: valueOrEvent }));
  };

  // Submit
  const handleSubmit = async () => {
    if (!sectionId) return false;

    const payload = {
      description_about_us: form.deskripsiHalaman1,
      description_story_us: form.deskripsiHalaman2,
      description_achievement: form.deskripsiPencapaian,
      image_about_us: form.gambarHalaman1 instanceof File ? form.gambarHalaman1 : undefined,
      image_story_us: form.gambarHalaman2 instanceof File ? form.gambarHalaman2 : undefined,
    };

    const isUpdating = Boolean(aboutData?.id);

    const ok = isUpdating
      ? await updateAbout(aboutData.id, payload)
      : await createAbout(payload);

    return ok;
  };

  return {
    loading,
    form,
    handleChange,
    handleSubmit,
    aboutData,
    fixUrl
  };
};
