import React from 'react';

export default function PopularAppsList({ 
  data, 
  title = "List Aplikasi Terpopuler" 
}) {
  return (
    <div className="bg-white rounded-lg p-6 ">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      </div>
      
      <div className="space-y-3 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
        {data && data.length > 0 ? (
          data.map((item, index) => (
            <div 
              key={index}
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="relative flex-shrink-0">
                <img 
                  src={item.image || item.icon || '/images/phone/phone1.png'} 
                  alt={`${item.name}`} 
                  className="w-12 h-12 rounded-full object-cover"
                  onError={(e) => {
                    e.target.src = '/images/phone/phone1.png';
                  }}
                />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-800 mb-1">
                  {item.name}
                </h4>
                <p className="text-xs text-red-500">
                  {item.subtitle || `${item.users} Pengguna Aplikasi`}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500 text-sm">
            Tidak ada data
          </div>
        )}
      </div>
    </div>
  );
}