import { NavLink } from "react-router-dom";

export default function SideBarItem({ to, icon: Icon, label, isSidebarOpen }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `relative group flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200
        ${isSidebarOpen ? "justify-start" : "justify-center"}
        ${isActive ? "bg-[#FFEAEB]" : "hover:bg-[#FFEAEB]"}`
      }
    >
      {({ isActive }) => (
        <>
            {isActive && (
                <span
                    className={`absolute top-0 h-full rounded-r-lg bg-gradient-to-b from-primary-orange to-primary-red
                    ${isSidebarOpen ? "-left-5 w-[5px]" : "-left-2 w-[3px]"}`}
                ></span>
            )}

            <Icon
                className={`w-4.5 h-4.5 transition-colors duration-200 ${
                isActive
                    ? "text-[#D93C1D]" 
                    : "text-[#5E5E5E] group-hover:text-[#D93C1D]"
                }`}
            />

            {isSidebarOpen && (
                <span
                    className={`nunito-sans text-[13px] font-medium transition-all duration-200 ${
                    isActive
                        ? "bg-gradient-to-r from-primary-orange to-primary-red bg-clip-text text-transparent font-semibold"
                        : "text-[#5E5E5E] group-hover:bg-gradient-to-r group-hover:from-primary-orange group-hover:to-primary-red group-hover:bg-clip-text group-hover:text-transparent"
                    }`}
                >
                    {label}
                </span>
            )}
        </>
      )}
    </NavLink>
  );
}
