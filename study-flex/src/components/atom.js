import React from "react";
import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";

const { persistAtom } = recoilPersist();

export const EmailState = atom({
  key: "emailState",
  default: "",
  effects_UNSTABLE: [persistAtom],
});

export const studyIdState = atom({
  key: "studyIdState",
  default: null,
  effects_UNSTABLE: [persistAtom],
});

export const getBasicInfo = atom({
  key: "basicInfo",
  default: {},
  effects_UNSTABLE: [persistAtom],
});
