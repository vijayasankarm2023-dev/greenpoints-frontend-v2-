import { CheckCircle, XCircle, User } from "lucide-react";

function VerifierDashboard() {
  const pendingActions = [
    { name: "Vijay", action: "Tree Planting", status: "Pending" },
    { name: "Ananya", action: "Recycling Drive", status: "Pending" },
  ];

  return (
    <div className="p-8 min-h-screen bg-gradient-to-r from-green-100 to-emerald-200">
      <h2 className="text-3xl font-extrabold text-green-800 mb-6 flex items-center gap-2">
        🔍 Verifier Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pendingActions.map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transform transition">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-5 h-5 text-green-600" /> <strong>{item.name}</strong>
            </div>
            <p className="text-gray-700 mb-2"><strong>Action:</strong> {item.action}</p>
            <p className="text-yellow-600 font-semibold mb-4">{item.status}</p>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700">
                <CheckCircle className="w-5 h-5" /> Approve
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700">
                <XCircle className="w-5 h-5" /> Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default VerifierDashboard;
