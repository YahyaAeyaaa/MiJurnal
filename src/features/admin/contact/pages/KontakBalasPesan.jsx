import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Undo, Trash2, Send, Type, Bold, Link2, Smile, Image as ImageIcon, ArrowRight } from "lucide-react";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import Button from "../../../../components/common/Button";
import { contactMessagesData } from "../data/contactMessagesData";
import { getOriginalMessageDetail, existingReplies, currentUser } from "../data/kontakBalasPesanData";

const KontakBalasPesanPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [replyText, setReplyText] = useState("");

  // Find original message by id
  const originalMessage = contactMessagesData.find((item) => item.id === parseInt(id));

  if (!originalMessage) {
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
  const originalMessageDetail = getOriginalMessageDetail(originalMessage);

  const handleSend = () => {
    if (!replyText.trim()) return;
    
    // Logic send reply nanti dari backend
    console.log("Sending reply:", replyText);
    // Navigate back after send
    navigate(`/admin/kontak/${id}`);
  };

  const handleDiscard = () => {
    setReplyText("");
  };

  const handleDelete = (replyId) => {
    // Logic delete reply nanti dari backend
    console.log("Delete reply:", replyId);
  };

  const handleBack = () => {
    navigate(`/admin/kontak/${id}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <BreadCrumbs 
        manual={[
          { label: "Kotak Masuk", path: "/admin/kontak/masuk" },
          { label: "Detail Pesan", path: `/admin/kontak/${id}` },
          { label: "Balas Pesan" }
        ]} 
      />

      {/* Message Thread */}
      <div className="flex flex-col gap-4">
        {/* Original Message */}
        <div className="bg-white rounded-[10px] p-6 md:p-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-4 flex-1">
              <div className="flex-shrink-0">
                <img
                  src={originalMessageDetail.avatar}
                  alt={originalMessageDetail.senderName}
                  className="w-16 h-16 rounded-full object-cover"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(originalMessageDetail.senderName)}&background=random`;
                  }}
                />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-[#000405] text-base mb-1">
                  {originalMessageDetail.senderName}
                </h3>
                <p className="text-sm text-[#8B8B8B]">
                  {originalMessageDetail.senderEmail}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 flex-shrink-0">
              <div className="text-right">
                <p className="text-sm text-[#8B8B8B]">
                  {originalMessageDetail.sentDate}
                </p>
                <p className="text-xs text-[#8B8B8B]">
                  ({originalMessageDetail.daysAgo})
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
                  onClick={() => handleDelete(originalMessageDetail.id)}
                  className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                  title="Hapus"
                >
                  <Trash2 size={20} className="text-[#8B8B8B] hover:text-red-500" />
                </button>
              </div>
            </div>
          </div>

          <h2 className="font-bold text-[#000405] text-lg md:text-xl mb-4">
            {originalMessageDetail.subject}
          </h2>

          <div className="text-[#000405] text-sm md:text-base leading-relaxed whitespace-pre-wrap">
            {originalMessageDetail.fullMessage}
          </div>
        </div>

        {/* Existing Replies */}
        {existingReplies.map((reply) => (
          <div key={reply.id} className="bg-white rounded-[10px] p-6 md:p-8 ml-8 md:ml-12">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="flex-shrink-0">
                  <img
                    src={reply.avatar}
                    alt={reply.senderName}
                    className="w-16 h-16 rounded-full object-cover"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(reply.senderName)}&background=random`;
                    }}
                  />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-[#000405] text-base mb-1">
                    {reply.senderName}
                  </h3>
                  <p className="text-sm text-[#8B8B8B]">
                    {reply.senderEmail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 flex-shrink-0">
                <div className="text-right">
                  <p className="text-sm text-[#8B8B8B]">
                    {reply.sentDate}
                  </p>
                  <p className="text-xs text-[#8B8B8B]">
                    ({reply.daysAgo})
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
                    onClick={() => handleDelete(reply.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                    title="Hapus"
                  >
                    <Trash2 size={20} className="text-[#8B8B8B] hover:text-red-500" />
                  </button>
                </div>
              </div>
            </div>

            <div className="text-[#000405] text-sm md:text-base leading-relaxed whitespace-pre-wrap">
              {reply.message}
            </div>
          </div>
        ))}
      </div>

      {/* Reply Composer */}
      <div className="bg-white rounded-[10px] p-6 md:p-8">
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 rounded-full object-cover"
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=random`;
              }}
            />
          </div>

          <div className="flex-1">
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Ketikkan balasan Anda."
              rows={6}
              className="w-full border border-[#EBF1F6] rounded-[10px] px-4 py-3 text-sm text-black placeholder:text-[#8B8B8B]/70 placeholder:font-light focus:outline-none focus:ring-2 focus:ring-primary-orange/10 focus:border-primary-orange resize-y"
            />
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              onClick={handleSend}
              className="bg-[#AA494E] text-white text-[13px] font-bold rounded-lg hover:bg-[#B21E1E] flex items-center gap-2"
              rightIcon={<ArrowRight size={16} />}
            >
              Kirim Pesan
            </Button>

            {/* Formatting Icons */}
            <div className="flex items-center gap-2 ml-4">
              <button
                type="button"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Font"
              >
                <Type size={18} className="text-[#8B8B8B]" />
              </button>
              <button
                type="button"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Bold"
              >
                <Bold size={18} className="text-[#8B8B8B]" />
              </button>
              <button
                type="button"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Link"
              >
                <Link2 size={18} className="text-[#8B8B8B]" />
              </button>
              <button
                type="button"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Emoji"
              >
                <Smile size={18} className="text-[#8B8B8B]" />
              </button>
              <button
                type="button"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Image"
              >
                <ImageIcon size={18} className="text-[#8B8B8B]" />
              </button>
            </div>
          </div>

          <button
            onClick={handleDiscard}
            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
            title="Hapus Draft"
          >
            <Trash2 size={18} className="text-[#8B8B8B] hover:text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default KontakBalasPesanPage;

