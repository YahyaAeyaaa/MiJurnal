import { useState, useEffect } from "react";
import useHighlight from "../controller/useHighlight";

export const useHighlightForm = () => {
  const { highlight, points, loading, submitHighlight, deletePoint } = useHighlight();

  const [highlightForm, setHighlightForm] = useState({
    judul_section: "",
    deskripsi: "",
    rows: Array.from({ length: 4 }, () => ({
      id: null,
      text: "",
      image: null,
      preview: null,
    })),
  });


  // MAP HEADER
  useEffect(() => {
    if (highlight) {
      setHighlightForm((prev) => ({
        ...prev,
        judul_section: highlight.title || "",
        deskripsi: highlight.description || "",
      }));
    }
  }, [highlight]);


  // MAP POINTS
  useEffect(() => {
    if (!points) return;

    const mapped = points.map((p) => ({
      id: p.id,
      text: p.point_title || "",
      preview: p.icon || null,
      image: null,
    }));

    while (mapped.length < 4) {
      mapped.push({
        id: null,
        text: "",
        image: null,
        preview: null,
      });
    }

    setHighlightForm((prev) => ({ ...prev, rows: mapped }));
  }, [points]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setHighlightForm((prev) => ({ ...prev, [name]: value }));
  };

  const updateRow = (index, newRow) => {
    setHighlightForm((prev) => {
      const copy = [...prev.rows];
      copy[index] = newRow;
      return { ...prev, rows: copy };
    });
  };

  const updateRowArray = (newRows) => {
    setHighlightForm((prev) => ({ ...prev, rows: newRows }));
  };


  const handleSubmit = async () => {
    return await submitHighlight(highlightForm);
  };

  return {
    highlightForm,
    handleChange,
    updateRow,
    updateRowArray,
    handleSubmit,
    deletePoint,
    loading,
  };
};
