import { useState } from "react";
import { useCookies } from "react-cookie";
import axios from "axios";
import { useRecoilState } from "recoil";
import { EmailState } from "./atom";

export default function ChangeEmail() {
  const [newEmail, setNewEmail] = useState("");
  const [cookies] = useCookies();
  const email = useRecoilState(EmailState);
  const handleEmailChange = (e) => {
    e.preventDefault();
    if (cookies.loginState) {
      axios
        .post(
          `${process.env.REACT_APP_BASE_URL}/app/member/changeEmail`,
          {
            newEmail: e.target[0].value,
          },
          {
            headers: {
              Authorization: `${cookies.userToken}`,
            },
          }
        )
        .then((res) => {
          if (res.data.is_success) {
            alert("이메일변경을 완료했습니다.");
          } else {
            alert("변경에 실패했습니다.");
          }
        })
        .catch((e) => console.log(e));
    } else {
      alert("로그인이 필요합니다.");
    }
  };
  return (
    <div className="flex flex-col">
      <div className="border-b-2 py-3 text-2xl font-bold">이메일 변경하기</div>
      <form
        onSubmit={handleEmailChange}
        className="py-5 flex sm:flex-row sm:gap-0 gap-3 flex-col"
      >
        <input
          type="email"
          placeholder="변경할 이메일을 입력해주세요"
          className="px-3 sm:w-3/4 w-full h-10 border-2 focus:outline-mainColor"
        />
        <input
          type="submit"
          value="변경하기"
          className="hover:cursor-pointer border-black border-2 h-10 w-full sm:w-1/4 bg-mainColor"
        />
      </form>
    </div>
  );
}
