import {
  FiHome,
  FiFileText,
  FiStar,
  FiFolder,
  FiTrash2,
  FiSettings,
} from "react-icons/fi";

function Sidebar() {
  const menuItems = [
    { icon: <FiHome />, label: "Dashboard", active: true },
    { icon: <FiFileText />, label: "My Notes" },
    { icon: <FiStar />, label: "Favorites" },
    { icon: <FiFolder />, label: "Categories" },
    { icon: <FiTrash2 />, label: "Trash" },
    { icon: <FiSettings />, label: "Settings" },
  ];

  return (
    <aside className="w-72 h-screen bg-[#F8F5FF] border-r border-gray-200 flex flex-col justify-between p-6">

      {/* Logo */}
      <div>
        <div className="mb-10">
          <h1 className="heading text-3xl font-bold text-violet-600">
            🌸 Smart Notes
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Capture ideas. Stay inspired.
          </p>
        </div>

        {/* Menu */}
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 ${
                item.active
                  ? "bg-violet-500 text-white shadow-md"
                  : "text-gray-600 hover:bg-violet-100"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* User Card */}
      <div className="bg-white rounded-3xl shadow-sm p-4">
        <h3 className="font-semibold text-gray-800">
          Gunashiyaa
        </h3>

        <p className="text-sm text-gray-500">
          Software Developer
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;