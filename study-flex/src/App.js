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
import Announce from "./page/Announce";
import Notfound from "./page/Notfound";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/*" element={<Notfound />} />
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
        <Route path="/announce" element={<Announce />} />
      </Routes>
    </div>
  );
}

export default App;
