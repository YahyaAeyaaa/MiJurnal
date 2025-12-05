import { useState, useCallback } from "react";
import { Toasts } from "../../../../../utils/Toast";

export function useSponsorForm() {
  const [form, setForm] = useState({
    description: "",
    images: [{ file: null, preview: null, isExisting: false }],
  });

  const [errors, setErrors] = useState({});

  const setFromApi = useCallback((data) => {
    if (!data) return;

    const newForm = {
      description: data.description || "",
      images:
        data.image && data.image.length > 0
          ? data.image.map((imgObj) => ({
              file: null,
              preview: imgObj.image,
              isExisting: true,
            }))
          : [{ file: null, preview: null, isExisting: false }],
    };

    setForm(newForm);
  }, []);

  const setDescription = (v) =>
    setForm((prev) => ({ ...prev, description: v }));

  const setImageFile = (i, e) => {
    let file;

    if (e?.target?.value instanceof File) {
      file = e.target.value;
    } else if (e?.target?.files?.[0]) {
      file = e.target.files[0];
    } else if (e instanceof File) {
      file = e;
    } else {
      return;
    }

    if (!file) return;

    const preview = URL.createObjectURL(file);

    setForm((prev) => {
      const copy = [...prev.images];
      copy[i] = { file, preview, isExisting: false };
      return { ...prev, images: copy };
    });
  };

  const addImage = () =>
    setForm((prev) => ({
      ...prev,
      images: [...prev.images, { file: null, preview: null, isExisting: false }],
    }));

  const removeImage = (i) =>
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, idx) => idx !== i),
    }));

  const validate = () => {
    const err = {};

    if (!form.description.trim()) err.description = "Deskripsi wajib";

    const hasAnyImage = form.images.some((img) => img.file || img.preview);
    if (!hasAnyImage) err.images = "Minimal 1 gambar";

    setErrors(err);

    if (Object.keys(err).length > 0) {
      if (err.description) Toasts("error", 3000, err.description);
      if (err.images) Toasts("error", 3000, err.images);
      return false;
    }

    return true;
  };

  const buildPayload = () => {
    const fd = new FormData();
    fd.append("description", form.description);

    form.images.forEach((img, index) => {
      if (img.file) {
        fd.append(`image[${index}]`, img.file);
      } else if (img.preview && img.isExisting) {
        fd.append(`image[${index}]`, img.preview);
      }
    });

    return fd;
  };

  return {
    form,
    errors,
    setDescription,
    setImageFile,
    addImage,
    removeImage,
    setFromApi,
    validate,
    buildPayload,
  };
}
