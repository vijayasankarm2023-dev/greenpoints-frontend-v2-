import { useNavigate } from "react-router-dom";
import { Wallet, Leaf } from "lucide-react";

function ConnectWallet() {
  const navigate = useNavigate();

  const handleConnect = () => {
    alert("Wallet Connected! (Demo)");
    navigate("/dashboard");
  };

  return (
    <div
      className="flex flex-col items-center justify-center h-screen bg-cover bg-center relative overflow-hidden"
      style={{
        backgroundImage: "url('https://media.istockphoto.com/id/1440503559/photo/forest-sunlight.jpg?s=612x612&w=0&k=20&c=pZNoNH_Dto-e9igcEPf3mcYeAauCfp3S7kyGnBQdsUw=')"
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-green-900 bg-opacity-50"></div>

      {/* Floating Leaves */}
      <Leaf className="absolute top-10 left-5 w-6 h-6 text-green-300 animate-bounce-slow opacity-70" />
      <Leaf className="absolute top-1/4 right-10 w-5 h-5 text-green-200 animate-bounce-slower opacity-60" />
      <Leaf className="absolute bottom-20 left-1/3 w-7 h-7 text-green-400 animate-bounce-slow opacity-50" />
      <Leaf className="absolute bottom-10 right-1/4 w-6 h-6 text-green-300 animate-bounce-slower opacity-60" />

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
          Welcome to GreenPoints
        </h1>
        <p className="text-lg text-green-100 mb-8 max-w-lg mx-auto drop-shadow-md">
          Record and verify eco-friendly actions. Earn GreenPoints and unlock Eco-Tier badges.
        </p>

        <button
          onClick={handleConnect}
          className="flex items-center gap-2 px-8 py-4 bg-green-600 text-white rounded-2xl shadow-xl hover:bg-green-700 transition transform hover:scale-105"
        >
          <Wallet className="w-6 h-6" />
          Connect Wallet (Demo)
        </button>
      </div>

      {/* Tailwind Animation Classes */}
      <style>
        {`
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }
          .animate-bounce-slow {
            animation: bounce-slow 6s infinite ease-in-out;
          }
          @keyframes bounce-slower {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          .animate-bounce-slower {
            animation: bounce-slower 8s infinite ease-in-out;
          }
        `}
      </style>
    </div>
  );
}

export default ConnectWallet;
