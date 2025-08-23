import { useState } from "react";
import Header from "@/components/header";
import AdminPanel from "@/components/admin-panel";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check - in production, use proper authentication
    if (password === "admin123") {
      setIsAuthenticated(true);
    } else {
      alert("Invalid password");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-brand-bg">
        <Header />
        <div className="max-w-md mx-auto px-4 py-20">
          <div className="bg-brand-white rounded-xl p-8 shadow-lg">
            <h1 className="text-2xl font-semibold text-brand-black mb-6 text-center">
              Admin Login
            </h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-brand-grey mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-brand-border rounded-lg px-3 py-2 focus:border-brand-black transition-colors"
                  placeholder="Enter admin password"
                  data-testid="input-admin-password"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-brand-black text-brand-white py-2 rounded-lg hover:bg-gray-800 transition-colors font-medium"
                data-testid="button-admin-login"
              >
                Login
              </button>
            </form>
            <p className="text-xs text-brand-grey mt-4 text-center">
              Demo password: admin123
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg">
      <Header />
      <AdminPanel />
    </div>
  );
}
