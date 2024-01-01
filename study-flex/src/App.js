import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./page/Home";
import ServiceInfo from "./page/ServiceInfo";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/serviceInfo" element={<ServiceInfo />} />
      </Routes>
    </div>
  );
}

export default App;
