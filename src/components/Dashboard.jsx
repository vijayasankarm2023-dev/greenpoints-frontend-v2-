import { Award, Star } from "lucide-react";

function Dashboard() {
  return (
    <div className="p-8 min-h-screen bg-gradient-to-r from-green-100 to-emerald-200">
      <h2 className="text-3xl font-extrabold text-green-800 mb-6 flex items-center gap-2">
        🌿 User Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Points & Badges Card */}
        <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transform transition">
          <p className="text-xl font-semibold text-green-700 flex items-center gap-2">
            <Star className="w-5 h-5" /> GreenPoints: <span className="text-2xl">120</span>
          </p>
          <p className="mt-3 text-lg flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-500" /> Badges: 🌱 Eco Starter, 🌳 Tree Guardian
          </p>
        </div>

        {/* Recent Actions Card */}
        <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transform transition flex flex-col items-center">
          <img
            src="https://undraw.co/api/illustrations/ecology?style=flat"
            alt="Eco"
            className="w-48 h-48 mb-4"
          />
          <h3 className="text-lg font-semibold text-gray-700">Recent Actions</h3>
          <p className="text-gray-500 text-center">Your recent eco-actions will appear here.</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
