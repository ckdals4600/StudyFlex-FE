import React, { useState } from "react";
import { LuUser2 } from "react-icons/lu";
import logo from "../assets/icons/study_flex_logo.svg";
import { Link, useNavigate } from "react-router-dom";
import AlertModal from "./AlertModal";
import { getCookie } from "./Cookie";

export function cls(...classnames) {
  return classnames.join(" ");
}
const menuBarTexts = [
  { text: "이용후기", link: "준비중" },
  { text: "공지사항", link: "announce" },
  { text: "문의사항", link: "inquiry" },
  { text: "서비스 정보", link: "serviceInfo" },
  { text: "Q&A", link: "준비중" },
  { text: "자주 묻는 질문", link: "준비중" },
  { text: "신고하기", link: "준비중" }

];
const Header = () => {
  const [menuClick, setMenuClick] = useState(false);
  const navigate = useNavigate()
  const login = getCookie("loginState")

  const onClickBtn = (link) => {
    if (link === "준비중") {
      setMenuClick(false)
      document.getElementById('my_modal_3').showModal()
    } else navigate(`/${link}`)
  }



  return (
    <div className="flex justify-between items-center p-2 py-5">
      <div
        className="inline-block md:hidden "
        onClick={() => setMenuClick((prev) => !prev)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </div>

      <div className="flex items-center ">
        <Link to="/" className="font-bold text-xl">
          <img src={logo} />
        </Link>
        <div className="hidden md:inline-block  px-5">
          {menuBarTexts.map((text, i) => (
            <div key={i} onClick={() => onClickBtn(text.link)} className="btn  btn-ghost">{text.text}</div>
          ))}
        </div>
      </div>
      <Link to={login ? "/mypage" : "/signin"}>
        <LuUser2 size={20} />
      </Link>
      {menuClick ? (
        <div className=" absolute  ease-in-out z-10">
          <div
            className="h-screen w-screen fixed top-0 "
            onClick={() => setMenuClick(false)}
          />
          <div className="shadow-lg menu bg-white w-80 fixed top-0 left-0 h-screen border-r">
            {menuBarTexts.map((text, i) => (
              <li key={i} onClick={() => onClickBtn(text.link)}>
                <a className="flex justify-between">
                  {text.text}
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      class="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m8.25 4.5 7.5 7.5-7.5 7.5"
                      />
                    </svg>
                  </span>
                </a>
              </li>
            ))}
          </div>
        </div>
      ) : null}
      <dialog id="my_modal_3" class="modal">
        <div class="modal-box bg-white">
          <form method="dialog">
            <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 focus:border-none ">✕</button>
          </form>
          <h3 class="font-bold text-lg">준비 중</h3>
          <p class="py-4">개발 중인 기능입니다. 잠시만 기다려주세요!</p>
        </div>
      </dialog>
    </div>
  );
};

export default Header;
