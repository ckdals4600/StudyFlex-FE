import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./page/Home";
import Login from "./page/Login";
import ServiceInfo from "./page/ServiceInfo";
import MakeStudy from "./page/MakeStudy";
import Study from "./page/Study";
import MyPage from "./page/MyPage";
import Report from "./page/Report";
import Ready from "./page/Ready";
import Inquiry from "./page/Inquiry";
import Register from "./page/Register";
import Certify from "./page/Certify";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/serviceInfo" element={<ServiceInfo />} />
        <Route path="/makeStudy" element={<MakeStudy />} />
        <Route path="/signin" element={<Login />} />
        <Route path="/study" element={<Study />} />
        <Route path="/mypage" element={<MyPage />} />
        <Route path="/report" element={<Report />} />
        <Route path="/ready" element={<Ready />} />
        <Route path="/inquiry" element={<Inquiry />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register/certify" element={<Certify />} />
      </Routes>
    </div>
  );
}

export default App;
