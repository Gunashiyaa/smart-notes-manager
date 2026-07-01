function QuickActions() {
  return (
    <div className="bg-white rounded-[30px] p-8 shadow-sm">

      <h2 className="heading text-3xl">
        Quick Actions
      </h2>

      <div className="mt-8 flex gap-4 flex-wrap">

        <button className="bg-violet-500 text-white px-6 py-4 rounded-2xl hover:bg-violet-600 hover:-translate-y-1 transition-all">
          ➕ New Note
        </button>

        <button className="bg-pink-100 text-pink-700 px-6 py-4 rounded-2xl hover:-translate-y-1 transition-all">
          ⭐ Favorites
        </button>

        <button className="bg-blue-100 text-blue-700 px-6 py-4 rounded-2xl hover:-translate-y-1 transition-all">
          📂 Categories
        </button>

      </div>

    </div>
  );
}

export default QuickActions;