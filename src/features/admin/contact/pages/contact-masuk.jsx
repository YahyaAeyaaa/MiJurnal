import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import SearchInput from "../../../../components/common/SearchInput";
import SelectField from "../../../../components/common/SelectField";
import Pagination from "../../../../components/Pagination";
import { contactMessagesData } from "../data/contactMessagesData";
import { sortOptions, statusOptions } from "../../../../helper/statusOption";

const ContactMasukPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const perPage = 5;
  
  // Data akan dari backend, untuk sekarang pakai data dummy (cuma sementara ya)
  const totalData = contactMessagesData.length;
  const totalPages = Math.ceil(totalData / perPage);
  const paginatedData = contactMessagesData.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const handleMessageClick = (messageId) => {
    // Navigate ke message detail (nanti diubah)
    navigate(`/admin/kontak/${messageId}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <BreadCrumbs manual={[{ label: "Kotak Masuk" }]} />

      <div className="bg-white rounded-[10px] p-7.5">
        {/* Search and Filter Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 w-full mb-6">
          <div className="w-full flex-1 md:w-auto">
            <SearchInput
              placeholder="Telusuri sesuatu..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              onClear={() => {
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="w-full"
            />
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <div className="flex-1 md:w-[180px]">
              <SelectField
                name="sort"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                options={sortOptions}
                placeholder="Urutkan"
                inputStyle="!mb-0"
                styleInput="h-[44px]"
              />
            </div>
            <div className="flex-1 md:w-[180px]">
              <SelectField
                name="status"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                options={statusOptions}
                placeholder="Filter Status"
                inputStyle="!mb-0"
                styleInput="h-[44px]"
              />
            </div>
          </div>
        </div>

        <hr className="border-[#D9D9D9]/80 mb-6" />

        {/* Message List */}
        <div className="flex flex-col gap-0">
          {paginatedData.map((message, index) => (
            <div
              key={message.id}
              onClick={() => handleMessageClick(message.id)}
              className={`p-4 cursor-pointer transition-colors ${
                index !== paginatedData.length - 1 ? "border-b border-[#EBF1F6]" : ""
              } ${
                message.isRead
                  ? "bg-white hover:bg-gray-50"
                  : "bg-blue-50/50 hover:bg-blue-50"
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Unread Dot */}
                {!message.isRead && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0" />
                )}
                {message.isRead && (
                  <div className="w-2 h-2 mt-3 flex-shrink-0" />
                )}

                {/* Avatar */}
                <div className="flex-shrink-0">
                  <img
                    src={message.avatar}
                    alt={message.senderName}
                    className="w-12 h-12 rounded-full object-cover"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(message.senderName)}&background=random`;
                    }}
                  />
                </div>

                {/* Message Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#000405] text-sm mb-1">
                        {message.senderName}
                      </h3>
                      <p className="text-xs text-[#8B8B8B] mb-2">
                        {message.senderEmail}
                      </p>
                      <p className="text-sm text-[#000405]/70 line-clamp-2">
                        {message.message}
                      </p>
                    </div>

                    {/* Timestamp */}
                    <div className="flex-shrink-0 text-right">
                      <p className="text-xs text-[#8B8B8B] whitespace-nowrap">
                        {message.timestamp || message.date}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 w-full mt-8">
          <p className="text-[13px] inter font-medium text-[#8B8B8B] text-center md:text-left">
            Menampilkan {(currentPage - 1) * perPage + 1}–
            {Math.min(currentPage * perPage, totalData)} dari {totalData} data
          </p>

          <div className="flex justify-center md:justify-end w-full md:w-auto">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactMasukPage;

