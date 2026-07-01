import { FiArrowRight } from "react-icons/fi";

function WelcomeBanner() {
  return (
    <div className="mt-8 rounded-[32px] bg-gradient-to-r from-violet-500 via-purple-500 to-pink-400 p-10 text-white shadow-xl">

      <p className="text-lg opacity-90">
        Welcome back 🌸
      </p>

      <h1 className="heading text-5xl mt-3 font-bold">
        Let's create something beautiful today.
      </h1>

      <p className="mt-5 text-lg max-w-2xl opacity-90">
        Capture ideas, organize your thoughts, and keep everything
        in one peaceful place.
      </p>

      <button className="mt-8 bg-white text-violet-600 px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 hover:scale-105 transition">

        Create Note

        <FiArrowRight />

      </button>

    </div>
  );
}

export default WelcomeBanner;