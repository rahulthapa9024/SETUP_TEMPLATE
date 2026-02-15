import { UserButton, useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const { isLoaded, isSignedIn, user } = useUser();
  const navigate = useNavigate();

  // 1. Better Loading State
  if (!isLoaded) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      {/* 2. Added a Card Container */}
      <div className="p-10 bg-white shadow-xl rounded-2xl text-center border border-gray-100">
        {isSignedIn ? (
          <div className="flex flex-col items-center gap-4">
            <UserButton afterSignOutUrl="/" />
            <h1 className="text-2xl font-bold text-gray-800">
              Welcome back, {user.firstName || "User"}!
            </h1>
            <p className="text-gray-600 mb-2">You are successfully logged in.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
             PLEASE LOGIN 
            </h1>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => navigate("/signup")}
                className="px-6 py-3 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition font-semibold"
              >
                Log In
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}