import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import Dashboard from "./components/dashboard/Dashboard";

function App() {
  return (
    <div className="flex min-h-screen bg-[#FFFDFB]">
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-8">

        {/* Top Navigation */}
        <Navbar />

        {/* Dashboard */}
        <Dashboard />

      </main>

    </div>
  );
}

export default App;