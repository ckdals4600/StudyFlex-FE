import axios from "axios";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { HashLoader } from "react-spinners";

export default function NaverLogin() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const code = searchParams.get("code");
  const [cookies, setCookie] = useCookies(["NaverToken"]);
  const navigate = useNavigate();
  const getToken = () => {
    axios
      .get(
        `${process.env.REACT_APP_BASE_URL}/app/member/naver/callback?code=${code}&state=null`
      )
      .then((res) => {
        if (res.data.is_success) {
          setCookie("naverToken", res.data.result.token.split(" ")[1]);
          navigate("/mypage");
        } else {
          alert("로그인에 실패했습니다.");
        }
      })
      .catch((e) => console.log(e));
  };
  useEffect(() => {
    console.log(code);
    getToken();
  }, []);
  return (
    <div className="px-10 py-10 h-screen">
      <div className="h-full flex justify-center items-center">
        <HashLoader color="#b4e42a" size="100px" />
      </div>
    </div>
  );
}
