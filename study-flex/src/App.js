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
import WriteAnnouncement from "./page/WriteAnnouncement";
import Register from "./page/Register";
import Certify from "./page/Certify";
import Announce from "./page/Announce";
import Notfound from "./page/Notfound";
import KakaoLogin from "./components/KakaoLogin";
import NaverLogin from "./components/NaverLogin";
import ChangeInfo from "./page/ChangeInfo";
import ServiceTerms from "./page/ServiceTerms";
import MyStudy from "./page/MyStudy";
import AnnounceDetail from "./page/AnnounceDetail";

function App() {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/*" element={<Notfound />} />
        <Route path="/serviceInfo" element={<ServiceInfo />} />

        <Route path="/makeStudy" element={<MakeStudy />} />
        <Route path="/signin" element={<Login />} />
        <Route path="/mypage" element={<MyPage />} />
        <Route path="/:studyNum/announce" element={<Announce />} />
        <Route
          path="/:studyNum/writeAnnouncement"
          element={<WriteAnnouncement />}
        />

        <Route path="/study/:studyId" element={<Study />} />

        <Route path="/report" element={<Report />} />
        <Route path="/ready" element={<Ready />} />
        <Route path="/inquiry" element={<Inquiry />} />
        <Route path="/inquiry/detail/:inquiryId" element={<AnnounceDetail />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register/certify" element={<Certify />} />
        <Route path="/announce" element={<Announce />} />

        <Route path="/app/naver/callback/*" element={<NaverLogin />} />

        <Route path="/:studyNum/announce" element={<Announce />} />
        <Route
          path="/:studyNum/writeAnnouncement"
          element={<WriteAnnouncement />}
        />
        <Route path="/announce/detail/:announceId" element={<AnnounceDetail />} />
        <Route path="/app/member/kakao/callback/*" element={<KakaoLogin />} />
        <Route path="/changeinfo" element={<ChangeInfo />} />
        <Route path="/serviceterms" element={<ServiceTerms />} />
        <Route path="/mystudy" element={<MyStudy />} />
      </Routes>
    </div>
  );
}

export default App;
