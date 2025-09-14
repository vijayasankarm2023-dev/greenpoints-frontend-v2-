import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-green-600 to-emerald-500 text-white p-4 flex justify-between items-center shadow-lg">
      <div className="flex items-center space-x-2">
        <Leaf className="w-6 h-6" />
        <h1 className="text-2xl font-extrabold">GreenBlocks</h1>
      </div>
     <div className="space-x-6 font-medium">
        <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
        <Link to="/dashboard" className="hover:text-yellow-300 transition">Dashboard</Link>
        <Link to="/upload" className="hover:text-yellow-300 transition">Upload Proof</Link>
        <Link to="/verifier" className="hover:text-yellow-300 transition">Verifier</Link>
        <Link to="/leaderboard" className="hover:text-yellow-300 transition">Leaderboard</Link>
    </div>
    </nav>
  );
}
export default Navbar;
