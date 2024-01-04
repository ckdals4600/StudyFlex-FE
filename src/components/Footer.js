import React from "react";
import { cls } from "./Header";
import LogoIcon from "../assets/icons/study_flex_logo.svg";

const texts = ["이용약관", "개인정보처리방침", "운영정책", "고객 문의"];
const Footer = () => {
  return (
    <div className="text-center space-y-4">
      <div className="font-bold text-xl flex justify-center items-center">
        <img src={LogoIcon} className="md:w-52" />
      </div>
      <div>
        {texts.map((text, i) => (
          <span className={cls("px-5", i === 3 ? "" : "border-r border-black")}>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Footer;
