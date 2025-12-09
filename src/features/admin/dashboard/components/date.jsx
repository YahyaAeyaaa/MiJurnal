import React, { useState } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';

export default function FilterPeriode({ onFilterChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [startDate, setStartDate] = useState('01 Desember 2025');
  const [endDate, setEndDate] = useState('31 Desember 2025');
  const [startDateValue, setStartDateValue] = useState('2025-12-01');
  const [endDateValue, setEndDateValue] = useState('2025-12-31');

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white rounded-lg px-4 py-3 flex items-center justify-between min-w-[334px]"
      >
        <div className="flex items-center gap-3">
          <div className=" rounded-lg p-2 bg-[#C6E3F6] ">
            <Calendar className="w-5 h-5 text-[#2D9CDB]  " />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-gray-800">Filter Periode</p>
            <p className="text-xs text-gray-600">
              {startDate} - {endDate}
            </p>
          </div>
        </div>
        <div className='w-[25px] h-[25px] bg-[#C6E3F6]/20 rounded-full flex items-center justify-center'>
        <ChevronDown 
          className={`w-5 h-5 text-[#2D9CDB]  transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
        </div>
      </button>

      {/* Dropdown content */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-lg p-4 border border-gray-200 z-50 min-w-[320px]">
          <p className="text-sm text-gray-600 mb-3">Pilih Periode:</p>
          
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-500 block mb-1">Tanggal Mulai</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2D9CDB]"
                value={startDateValue}
                onChange={(e) => {
                  const dateValue = e.target.value;
                  setStartDateValue(dateValue);
                  const date = new Date(dateValue);
                  setStartDate(date.toLocaleDateString('id-ID', { 
                    day: '2-digit', 
                    month: 'long', 
                    year: 'numeric' 
                  }));
                }}
              />
            </div>
            
            <div>
              <label className="text-xs text-gray-500 block mb-1">Tanggal Selesai</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2D9CDB]"
                value={endDateValue}
                onChange={(e) => {
                  const dateValue = e.target.value;
                  setEndDateValue(dateValue);
                  const date = new Date(dateValue);
                  setEndDate(date.toLocaleDateString('id-ID', { 
                    day: '2-digit', 
                    month: 'long', 
                    year: 'numeric' 
                  }));
                }}
              />
            </div>

            <button
              onClick={() => {
                setIsOpen(false);
                if (onFilterChange) {
                  onFilterChange({
                    date_from: startDateValue,
                    date_to: endDateValue
                  });
                }
              }}
              className="w-full bg-[#2D9CDB] text-white py-2 rounded-lg text-sm font-semibold hover:bg-[#2589C8] transition-colors"
            >
              Terapkan Filter
            </button>
          </div>
        </div>
      )}
    </div>
  );
}