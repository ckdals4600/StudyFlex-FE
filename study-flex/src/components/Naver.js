import axios from "axios";
import { useEffect, useState } from "react";
import naver from "../assets/icons/btnG_아이콘사각.png";

import { HashLoader } from "react-spinners";
import { useLocation, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";

export default function NaverLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const code = searchParams.get("code");

  const getAccessToken = () => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}/app/naver/login`)
      .then((res) => (window.location.href = res.data.naverUrl))
      .catch((e) => console.log(e));
  };

  return (
    <>
      <img
        onClick={getAccessToken}
        src={naver}
        alt="네이버 로그인"
        className="md:w-12 w-10 rounded-full"
      />
    </>
  );
}
