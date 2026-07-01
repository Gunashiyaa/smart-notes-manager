function RecentNotes() {
  return (
    <div className="bg-white rounded-[30px] p-8 shadow-sm">

      <h2 className="heading text-3xl">
        Recent Notes
      </h2>

      <div className="mt-8 grid lg:grid-cols-3 gap-6">

        <div className="bg-violet-50 rounded-[28px] p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all">

          <h3 className="font-semibold text-lg">
            📚 Learn React
          </h3>

          <p className="mt-3 text-gray-500">
            Complete Context API and React Router.
          </p>

          <div className="mt-6 flex justify-between">

            <span className="bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-sm">
              Programming
            </span>

            <span className="text-gray-400">
              Today
            </span>

          </div>

        </div>

        <div className="bg-pink-50 rounded-[28px] p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all">

          <h3 className="font-semibold text-lg">
            💼 Internship
          </h3>

          <p className="mt-3 text-gray-500">
            Finish HCL documentation and UI.
          </p>

          <div className="mt-6 flex justify-between">

            <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm">
              Work
            </span>

            <span className="text-gray-400">
              Tomorrow
            </span>

          </div>

        </div>

        <div className="bg-blue-50 rounded-[28px] p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all">

          <h3 className="font-semibold text-lg">
            🏋 Gym
          </h3>

          <p className="mt-3 text-gray-500">
            Workout at 6 PM.
          </p>

          <div className="mt-6 flex justify-between">

            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
              Personal
            </span>

            <span className="text-gray-400">
              Today
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default RecentNotes;