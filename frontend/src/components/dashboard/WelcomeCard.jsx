import { FiPlus } from "react-icons/fi";

function WelcomeCard() {
  return (
    <div className="bg-white rounded-[32px] shadow-sm p-10 h-full">

      <p className="text-violet-500 font-semibold">
        Good Morning ☀️
      </p>

      <h1 className="heading text-5xl mt-3 text-gray-900">
        Gunashiyaa ♡
      </h1>

      <p className="text-gray-500 mt-5 max-w-lg leading-8">
        Capture your ideas, organize your projects and stay productive every day.
      </p>

      <button className="mt-8 bg-violet-600 text-white px-6 py-4 rounded-2xl flex items-center gap-3 hover:bg-violet-700 transition">

        <FiPlus />

        Create Note

      </button>

    </div>
  );
}

export default WelcomeCard;