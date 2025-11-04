import { useState, useEffect } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import TodoDashboard from "./components/TodoDashboard";
import { getToken, getUser } from "./utils/auth";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState("login");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = getToken();
    const userData = getUser();
    if (token && userData) {
      setIsLoggedIn(true);
      setUser(userData);
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUser(null);
    setCurrentView("login");
  };

  if (!isLoggedIn) {
    return (
      <div
        className="min-vh-100 d-flex align-items-center justify-content-center"
        style={{ backgroundColor: "#f8f9fa" }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-5">
              {currentView === "login" ? (
                <Login
                  onLoginSuccess={handleLoginSuccess}
                  onSwitchToRegister={() => setCurrentView("register")}
                />
              ) : (
                <Register onSwitchToLogin={() => setCurrentView("login")} />
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <TodoDashboard user={user} onLogout={handleLogout} />;
}

export default App;
