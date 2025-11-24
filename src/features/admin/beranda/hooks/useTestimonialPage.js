import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useTestimonialSection from "../controller/useTestimonialSection";

export default function useTestimonialSectionPage() {
  const navigate = useNavigate();
  const {
    testimonials,
    leadInText,
    setLeadInText,
    updateLeadInText,
    deleteTestimonial,
    loading,
  } = useTestimonialSection();

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [testimonialToDelete, setTestimonialToDelete] = useState(null);

  const handleSave = async () => {
    await updateLeadInText(leadInText);
    setLeadInText("");
    navigate("/admin/beranda");
  };

  const handleAddTestimonial = () => {
    navigate("/admin/beranda/testimonial-add");
  };

  const handleDeleteClick = (testimonial) => {
    setTestimonialToDelete(testimonial);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteTestimonial = async () => {
    const id = typeof testimonialToDelete === "object"
      ? testimonialToDelete.id
      : testimonialToDelete;

    if (!id) return;

    await deleteTestimonial(id);
    setIsDeleteModalOpen(false);
    setTestimonialToDelete(null);
  };

  const handleView = (item) => {
    const id = typeof item === "string" ? item : item.id;
    if (!id) return;
    navigate(`/admin/beranda/testimonial-detail/${id}`);
  };

  const handleEditTestimonial = (item) => {
    const id = typeof item === "string" ? item : item.id;
    navigate(`/admin/beranda/testimonial-edit/${id}`);
  };

  return {
    testimonials,
    leadInText,
    setLeadInText,
    loading,
    isDeleteModalOpen,
    handleSave,
    handleAddTestimonial,
    handleDeleteClick,
    confirmDeleteTestimonial,
    handleView,
    handleEditTestimonial,
    setIsDeleteModalOpen,
  };
}
