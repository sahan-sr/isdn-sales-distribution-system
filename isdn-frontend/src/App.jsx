import { useState } from "react";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import RetailerDashboard from "./pages/RetailerDashboard";
import { login } from "./services/api";

function App() {
  const [role, setRole] = useState(null);

  const handleLogin = async (email, password, setError) => {
    const data = await login(email, password);

    if (data.error) {
      setError(data.error);
    } else {
      setRole(data.role);
    }
  };

  if (!role) {
    return <Login onLogin={handleLogin} />;
  }

  if (role === "admin") return <AdminDashboard />;
  if (role === "retailer") return <RetailerDashboard />;

  return null;
}

export default App;
