import { Star, Award, Trophy } from "lucide-react";

function Leaderboard() {
  const users = [
    { name: "Vijay", points: 250, badges: ["🌱 Eco Starter", "🌳 Tree Guardian"] },
    { name: "Ananya", points: 220, badges: ["🌱 Eco Starter"] },
    { name: "Rohit", points: 200, badges: ["🌱 Eco Starter"] },
    { name: "Sanya", points: 180, badges: ["🌱 Eco Starter"] },
  ];

  return (
    <div className="p-8 min-h-screen bg-gradient-to-r from-green-100 to-emerald-200">
      <h2 className="text-3xl font-extrabold text-green-800 mb-6 flex items-center gap-2">
        <Star className="w-6 h-6 text-yellow-500" /> Leaderboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {users.map((user, index) => (
          <div
            key={index}
            className={`bg-white p-6 rounded-xl shadow-lg hover:scale-105 transform transition ${
              index === 0 ? "border-4 border-yellow-400" : ""
            }`}
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-bold text-green-700">{user.name}</h3>
              <span className="text-gray-500 font-semibold">#{index + 1}</span>
            </div>
            <p className="text-gray-700 flex items-center gap-1">
              <Award className="w-5 h-5 text-yellow-500" /> Points: {user.points}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {user.badges.map((badge, i) => (
                <span
                  key={i}
                  className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Leaderboard;
