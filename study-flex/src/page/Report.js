import { React, useState } from "react";
import { useForm } from "react-hook-form";
import { IoSearch } from "react-icons/io5";
import checkedImg from "../assets/icons/checked.png";
import uncheckedImg from "../assets/icons/unchecked.png";
import upArrow from "../assets/icons/upArrow.png";
import downArrow from "../assets/icons/downArrow.png";

const Report = () => {
  const { register, handleSubmit } = useForm();
  const onValid = (data) => {
    console.log(data);
  };

  const [selectedReason, setSelectedReason] = useState("");
  const [showDescription, setShowDescription] = useState({});

  const handleReasonChange = (e) => {
    setSelectedReason(e.target.value);
    setShowDescription({ [e.target.value]: true });
  };

  const handleToggleDescription = (e, reasonValue) => {
    setShowDescription((prevState) => ({
      ...prevState,
      [reasonValue]: !prevState[reasonValue],
    }));
  };

  const reasons = [
    {
      value: "spam",
      title: "스팸홍보/도배글입니다.",
      description: [
        "사행성 오락이나 도박을 홍보하거나 권장하는 내용 등의 부적절한 스팸 홍보 행위",
        "동일하거나 유사한 내용 반복 게시",
      ],
    },
    {
      value: "inappropriate",
      title: "음란물입니다.",
      description: ["세부 사항"],
    },
    {
      value: "illegal",
      title: "불법정보를 포함하고 있습니다.",
      description: ["세부 사항"],
    },
    {
      value: "noxious",
      title: "청소년에게 유해한 내용입니다.",
      description: ["세부 사항"],
    },
    {
      value: "abuse",
      title: "욕설/생명경시/혐오/차별적 표현입니다.",
      description: ["세부 사항"],
    },
    {
      value: "privacy",
      title: "개인정보 노출 게시물입니다.",
      description: ["세부 사항"],
    },
    {
      value: "badExpression",
      title: "불쾌한 표현이 있습니다",
      description: ["세부 사항"],
    },
    {
      value: "etc",
      title: "기타",
      description: ["세부 사항"],
    },
  ];
  return (
    <div className="sm:px-20 md:px-56 mx-2 py-5">
      <form
        onSubmit={handleSubmit(onValid)}
        className="relative flex items-center"
      >
        <button className="absolute left-4">
          <IoSearch />
        </button>
        <input
          placeholder="어떤 스터디를 찾으시나요?"
          {...register("search")}
          className="border border-grayColor1 p-2 w-full rounded-full pl-10 focus:outline-mainColor"
        />
      </form>
      <div className="text-3xl font-bold text-center my-10">신고하기</div>
      <div className="py-14 px-5 mb-10 border border-black flex font-semibold">
        <div className="mr-4">신고 대상자 : </div>
        <input
          type="text"
          className="border border-black flex-grow font-medium"
          placeholder="신고 대상자의 이름을 입력해주세요."
        ></input>
      </div>
      <div className="font-bold mb-5">사유선택</div>
      <div className="py-2 flex flex-col divide-y divide-black border border-black py-0">
        {reasons.map((reason, index) => (
          <div key={index} className="p-2">
            <div className="flex justify-between mx-3">
              <div className="flex my-3">
                <input
                  type="radio"
                  id={`reason-${index}`}
                  name="report-reason"
                  value={reason.value}
                  onChange={handleReasonChange}
                  className="hidden"
                />
                <label htmlFor={`reason-${index}`}>
                  {selectedReason === reason.value ? (
                    <img
                      src={checkedImg}
                      alt="checked"
                      className="inline-block w-5 h-5 mr-2"
                    />
                  ) : (
                    <img
                      src={uncheckedImg}
                      alt="unchecked"
                      className="inline-block w-5 h-5 mr-2"
                    />
                  )}
                  <span className="ml-5 pt-3">{reason.title}</span>
                </label>
              </div>
              <div className="mt-5">
                <span
                  onClick={(e) => handleToggleDescription(e, reason.value)}
                  style={{ cursor: "pointer" }}
                >
                  {showDescription[reason.value] ? (
                    <img src={upArrow} alt="upArrow " />
                  ) : (
                    <img src={downArrow} alt="downArrow" />
                  )}
                </span>
              </div>
            </div>
            {showDescription[reason.value] && (
              <ul className="text-sm mb-2 ml-20 mr-10 text-xs text-grayColor1 list-disc">
                {reason.description.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <div className="my-10 mx-5">
        <ul className="text-grayColor1 list-disc text-xs">
          <li>아래 사유는 추가 정보 입력이 필요합니다.</li>
          <li>사유를 클릭하여 안내에 따라 별도의 접수를 진행해주세요.</li>
        </ul>
      </div>
      <div className="grid justify-items-center text-xl">
        <button className="border border-black rounded-xl px-20 py-3 bg-mainColor shadow-xl font-medium">
          신고 접수
        </button>
      </div>
    </div>
  );
};

export default Report;
