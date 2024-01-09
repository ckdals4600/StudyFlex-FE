import { useEffect } from "react";
import axios from "axios";

export default function GetCode() {
  const params = new URLSearchParams(window.location.search);
  const AUTH_CODE = params.get("code");
  useEffect(() => {
    axios
      .post("https://kauth.kakao.com/oauth/token", {
        headers: {
          "Content-type": "application/x-www-form-urlencoded;charset=utf-8",
        },
        grant_type: "authorization_code",
        clident_id: `a6e75ba812b0214d4f01fdaec0af6ac1`,
        redirect_uri: `http://localhost:8080/app/member/kakao/callback`,
        code: `${AUTH_CODE}`,
      })
      .then((res) => console.log(res))
      .catch((e) => console.log(e));
  }, []);

  return (
    <>
      <div>Loading...</div>
    </>
  );
}
