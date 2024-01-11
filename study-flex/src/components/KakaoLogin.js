import axios from "axios";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";

export default function KakaoLogin() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const code = searchParams.get("code");
  const [cookies, setCookie] = useCookies(["kakaoToken"]);
  const navigate = useNavigate();
  const getToken = () => {
    axios
      .get(
        `${process.env.REACT_APP_BASE_URL}/app/member/kakao/callback?code=${code}`
      )
      .then((res) => {
        if (res.data.is_success) {
          setCookie("kakaoToken", res.data.result.token.split(" ")[1]);
          navigate("/mypage");
        }
      })
      .catch((e) => console.log(e));
  };
  useEffect(() => {
    getToken();
  }, []);
  return <div>loading</div>;
}
