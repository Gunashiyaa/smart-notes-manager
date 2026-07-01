import {
  FiFileText,
  FiStar,
  FiFolder,
  FiCalendar,
} from "react-icons/fi";

const stats = [
  {
    title: "Notes",
    value: "24",
    icon: <FiFileText />,
    color: "bg-violet-100",
  },
  {
    title: "Important",
    value: "8",
    icon: <FiStar />,
    color: "bg-pink-100",
  },
  {
    title: "Categories",
    value: "5",
    icon: <FiFolder />,
    color: "bg-blue-100",
  },
  {
    title: "Due Today",
    value: "2",
    icon: <FiCalendar />,
    color: "bg-green-100",
  },
];

function StatsCards() {
  return (
    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

      {stats.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-[28px] p-7 shadow-sm hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
        >

          <div
            className={`w-16 h-16 rounded-3xl flex items-center justify-center text-3xl ${card.color}`}
          >
            {card.icon}
          </div>

          <h3 className="text-gray-500 mt-6">
            {card.title}
          </h3>

          <p className="text-5xl font-bold mt-3 text-gray-800">
            {card.value}
          </p>

        </div>
      ))}

    </div>
  );
}

export default StatsCards;