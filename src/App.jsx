import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ConnectWallet from "./components/ConnectWallet";
import Dashboard from "./components/Dashboard";
import UploadProof from "./components/UploadProof";
import VerifierDashboard from "./components/VerifierDashboard";
import Leaderboard from "./components/Leaderboard";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<ConnectWallet />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload" element={<UploadProof />} />
          <Route path="/verifier" element={<VerifierDashboard />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
        </Routes>
      </div>
    </Router>
  );
}
export default App;
