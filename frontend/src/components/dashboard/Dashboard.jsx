import WelcomeCard from "./WelcomeCard";
import StatsCards from "./StatsCards";
import CalendarCard from "./CalendarCard";
import NotesSection from "./NotesSection";
import CategoryCard from "./CategoryCard";
import ActivityCard from "./ActivityCard";

function Dashboard() {
  return (
    <div className="mt-8">

      {/* Row 1 */}
      <div className="grid grid-cols-12 gap-6">

        <div className="col-span-8">
          <WelcomeCard />
        </div>

        <div className="col-span-4">
          <CalendarCard />
        </div>

      </div>

      {/* Row 2 */}

      <div className="mt-6">
        <StatsCards />
      </div>

      {/* Row 3 */}

      <div className="grid grid-cols-12 gap-6 mt-6">

        <div className="col-span-8">
          <NotesSection />
        </div>

        <div className="col-span-4 space-y-6">

          <CategoryCard />

          <ActivityCard />

        </div>

      </div>

    </div>
  );
}

export default Dashboard;