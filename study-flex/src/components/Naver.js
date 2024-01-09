import axios from "axios";
import { useEffect, useState } from "react";
import { HashLoader } from "react-spinners";
import { useLocation, useNavigate } from "react-router-dom";

export default function NaverLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const code = searchParams.get("code");

  const getToken = () => {
    axios
      .get(
        `/oauth2.0/token?grant_type=authorization_code&client_id=${process.env.REACT_APP_NAVER_CLIENT_ID}&client_secret=${process.env.REACT_APP_NAVER_Client_SECRET}&code=${code}`
      )
      .then((res) => {
        if (res.data.access_token) {
          localStorage.setItem("userToken", res.data.access_token);
          navigate("/mypage");
        }
      })
      .catch((e) => console.log(e));
  };

  useEffect(() => {
    getToken();
  }, []);

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <HashLoader color="#B4E42A" />
    </div>
  );
}
