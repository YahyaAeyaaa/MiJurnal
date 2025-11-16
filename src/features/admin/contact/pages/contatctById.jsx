import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Undo, Trash2 } from "lucide-react";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import Button from "../../../../components/common/Button";
import { contactMessagesData } from "../data/contactMessagesData";
import { getOriginalMessageDetail } from "../data/kontakBalasPesanData";

const ContactByIdPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find message by id (nanti diubah ini sementara aja yaa)
  const message = contactMessagesData.find((item) => item.id === parseInt(id));

  if (!message) {
    return (
      <div className="flex flex-col gap-6">
        <BreadCrumbs manual={[{ label: "Detail Pesan" }]} />
        <div className="p-8 text-center text-gray-500 bg-white rounded-[10px]">
          Pesan tidak ditemukan.
        </div>
      </div>
    );
  }

  // Get message detail with additional data
  const messageDetail = getOriginalMessageDetail(message);

  const handleReply = () => {
    navigate(`/admin/kontak/${id}/balas`);
  };

  const handleDelete = () => {
    // Logic delete nanti dari backend
    console.log("Delete message:", id);
    // Navigate back after delete
    navigate("/admin/kontak/masuk");
  };

  const handleBack = () => {
    navigate("/admin/kontak/masuk");
  };

  return (
    <div className="flex flex-col gap-6">
      <BreadCrumbs 
        manual={[
          { label: "Kotak Masuk", path: "/admin/kontak/masuk" },
          { label: "Detail Pesan" }
        ]} 
      />

      <div className="bg-white rounded-[10px] p-6 md:p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start gap-4 flex-1">
            <div className="flex-shrink-0">
              <img
                src={messageDetail.avatar}
                alt={messageDetail.senderName}
                className="w-16 h-16 rounded-full object-cover"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(messageDetail.senderName)}&background=random`;
                }}
              />
            </div>

            
            <div className="flex-1">
              <h3 className="font-semibold text-[#000405] text-base mb-1">
                {messageDetail.senderName}
              </h3>
              <p className="text-sm text-[#8B8B8B]">
                {messageDetail.senderEmail}
              </p>
            </div>
          </div>

          
          <div className="flex items-start gap-4 flex-shrink-0">
            <div className="text-right">
              <p className="text-sm text-[#8B8B8B]">
                {messageDetail.sentDate}
              </p>
              <p className="text-xs text-[#8B8B8B]">
                ({messageDetail.daysAgo})
              </p>
            </div>      

            <div className="flex items-center gap-2">
              <button
                onClick={handleBack}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Kembali"
              >
                <Undo size={20} className="text-[#8B8B8B]" />
              </button>
              <button
                onClick={handleDelete}
                className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                title="Hapus"
              >
                <Trash2 size={20} className="text-[#8B8B8B] hover:text-red-500" />
              </button>
            </div>
          </div>
        </div>

       
        <h2 className="font-bold text-[#000405] text-lg md:text-xl mb-4">
          {messageDetail.subject}
        </h2>

        
        <div className="text-[#000405] text-sm md:text-base leading-relaxed whitespace-pre-wrap">
          {messageDetail.fullMessage}
        </div>
      </div>

     
      <div className="flex justify-start">
        <Button
          onClick={handleReply}
          className="bg-white border border-gray-300 text-[#000405] text-[13px] font-bold rounded-lg hover:bg-gray-50 flex items-center gap-2"
          leftIcon={<Undo size={16} />}
        >
          Balas Pesan
        </Button>
      </div>
    </div>
  );
};

export default ContactByIdPage;

