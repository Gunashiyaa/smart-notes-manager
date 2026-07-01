import { FiBell, FiMoon, FiSearch } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";
import { format } from "date-fns";

function Navbar() {
  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) greeting = "Good Morning";
  else if (hour < 17) greeting = "Good Afternoon";
  else if (hour >= 21) greeting = "Good Night";

  const today = format(new Date(), "EEEE, dd MMMM yyyy");

  return (
    <div className="bg-white rounded-3xl shadow-sm px-8 py-6 flex justify-between items-center">

      <div>
        <h1 className="heading text-4xl text-gray-800 font-bold">
          {greeting}, Gunashiyaa ♡
        </h1>

        <p className="text-gray-500 mt-2">
          Let's make today productive and beautiful ✨
        </p>

        <p className="text-sm text-violet-500 mt-3 font-medium">
          {today}
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="flex items-center bg-gray-100 rounded-full px-4 py-3 w-80">

          <FiSearch className="text-gray-500" />

          <input
            type="text"
            placeholder="Search your thoughts..."
            className="bg-transparent outline-none ml-3 w-full"
          />

        </div>

        <button className="bg-gray-100 p-3 rounded-full hover:bg-violet-100 transition">
          <FiBell size={20} />
        </button>

        <button className="bg-gray-100 p-3 rounded-full hover:bg-violet-100 transition">
          <FiMoon size={20} />
        </button>

        <FaUserCircle className="text-4xl text-violet-500" />

      </div>

    </div>
  );
}

export default Navbar;