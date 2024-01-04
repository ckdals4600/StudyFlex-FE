import React, { useState } from "react";
import { LuUser2 } from "react-icons/lu";
import LogoIcon from "../assets/icons/study_flex_logo.svg";

export function cls(...classnames) {
  return classnames.join(" ");
}
const menuBarTexts = [
  "내 관심 카테고리 설정",
  "이용후기",
  "공지사항",
  "문의사항",
  "서비스 정보",
  "Q&A",
  "자주 묻는 질문",
  "신고하기",
];
const Header = () => {
  const [menuClick, setMenuClick] = useState(false);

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

      <div className="flex items-center">
        <span className="font-bold text-xl">
          <img src={LogoIcon} />
        </span>
        <div className="hidden md:inline-block space-x-3 px-2">
          {menuBarTexts.map((text) => (
            <span className="cursor-pointer">{text}</span>
          ))}
        </div>
      </div>
      <div>
        <LuUser2 size={20} />
      </div>
      {menuClick ? (
        <div className=" absolute  ease-in-out z-10">
          <div
            className="h-screen w-screen fixed top-0 "
            onClick={() => setMenuClick(false)}
          />
          <div className="shadow-lg menu bg-white w-80 fixed top-0 left-0 h-screen border-r">
            {menuBarTexts.map((text) => (
              <li>
                <a className="flex justify-between">
                  {text}
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      class="w-6 h-6"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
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
    </div>
  );
};

export default Header;
