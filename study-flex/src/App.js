import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./page/Home";
import Login from "./page/Login";
import ServiceInfo from "./page/ServiceInfo";
import MakeStudy from "./page/MakeStudy";
import Study from "./page/Study";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/serviceInfo" element={<ServiceInfo />} />
        <Route path="/makeStudy" element={<MakeStudy />} />
        <Route path="/signin" element={<Login />} />
        <Route path="/Study" element={<Study />} />
      </Routes>
    </div>
  );
}

export default App;
