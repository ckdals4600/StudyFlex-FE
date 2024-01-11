import { atom } from "recoil";

export const loginState = atom({
  key: "loginState",
  default: false,
});

export const EmailState = atom({
  key: "emailState",
  default: false,
});
