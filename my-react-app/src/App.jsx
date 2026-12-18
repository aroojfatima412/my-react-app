import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";

import LoginPage from "./pages/LoginPage";
import TeamPage from "./pages/TeamPage";

function App() {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <>
      <Header />

      {isLogin ? <TeamPage /> : <LoginPage onLogin={() => setIsLogin(true)} />}

      <Footer />
    </>
  );
}

export default App;
