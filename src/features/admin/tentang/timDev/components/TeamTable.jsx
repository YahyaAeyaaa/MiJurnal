import { Trash2 } from 'lucide-react';
import InputField from "../../../../../components/common/InputField";

const TeamTable = ({ teamMembers, onDeleteMember, onUpdateMember }) => {
    return (
        <div>
            {/* Table Header */}
            <div className="bg-[#AA494E] text-white rounded-t-lg">
                <div className="grid grid-cols-12 gap-4 p-4">
                    <div className="col-span-3 font-medium">Foto</div>
                    <div className="col-span-7 font-medium">Jabatan / Tugas</div>
                    <div className="col-span-2 font-medium text-center">Aksi</div>
                </div>
            </div>

            {/* Team Members */}
            <div className="border border-gray-200 rounded-b-lg overflow-hidden">
                {teamMembers.map((member, index) => (
                    <div key={member.id} className="grid grid-cols-12 gap-4 p-4 border-b border-gray-100 last:border-b-0">
                        {/* Foto */}
                        <div className="col-span-3">
                            <div className="relative w-16 h-16 mx-auto">
                                <div className="w-16 h-16 rounded-full bg-gray-200 border-2 border-gray-300 flex items-center justify-center overflow-hidden">
                                    {member.foto ? (
                                        <img 
                                            src={member.foto} 
                                            alt="Profile" 
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="text-gray-400 text-xs text-center">
                                            Foto
                                        </div>
                                    )}
                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    onChange={(e) => onUpdateMember(member.id, 'foto', e.target.files[0])}
                                />
                                {member.foto && (
                                    <button
                                        type="button"
                                        className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600"
                                        onClick={() => onUpdateMember(member.id, 'foto', null)}
                                    >
                                        ×
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Jabatan */}
                        <div className="col-span-7 mt-4">
                            <InputField
                                name={`jabatan-${member.id}`}
                                value={member.jabatan}
                                onChange={(e) => onUpdateMember(member.id, 'jabatan', e.target.value)}
                                placeholder="Masukkan jabatan/tugas"
                                className="mb-0"
                            />
                        </div>

                        {/* Aksi */}
                        <div className="col-span-2 flex justify-center">
                            <button
                                type="button"
                                className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-full transition"
                                onClick={() => onDeleteMember(member.id)}
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TeamTable;
