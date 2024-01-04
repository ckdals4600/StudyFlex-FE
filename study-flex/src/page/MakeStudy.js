import { React, useState } from "react";
import { useForm } from "react-hook-form";
import { IoSearch } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import CompleteModal from "../components/CompleteModal";

const MakeStudy = () => {
  const { register, handleSubmit } = useForm();
  const onValid = (data) => {
    console.log(data);
  };

  const [mainImg, setMainImg] = useState("");
  const [tempImg, setTempImg] = useState("");
  const setPreviewing = (event) => {
    var reader = new FileReader();
    reader.onload = function (event) {
      setTempImg(event.target.result);
    };
    reader.readAsDataURL(event.target.files[0]);
  };

  const confirmImg = () => {
    setMainImg(tempImg);
  };

  const [studyName, setStudyName] = useState("");
  const [duplicationCheckResult, setDuplicationCheckResult] = useState(null);

  const checkDuplication = async () => {
    const response = await fetch(
      `/app/studies/checkName?study_name=${studyName}`
    );

    if (response.status === 200) {
      setDuplicationCheckResult("사용 가능합니다.");
      console.log("성공", studyName);
    } else if (response.status === 201) {
      console.log("중복");
      setDuplicationCheckResult("중복된 이름입니다.");
    } else {
      setDuplicationCheckResult("오류가 발생하였습니다.");
    }
  };

  const [participantCount, setParticipantCount] = useState(0);
  const increaseParticipant = () => setParticipantCount(participantCount + 1);
  const decreaseParticipant = () => {
    if (participantCount > 0) {
      setParticipantCount(participantCount - 1);
    }
  };

  const [categories, setCategories] = useState([
    { id: 1, name: "독서", selected: false },
    { id: 2, name: "자격증", selected: false },
    { id: 3, name: "회화", selected: false },
    { id: 4, name: "토익", selected: false },
    { id: 5, name: "패션", selected: false },
    { id: 6, name: "운동", selected: false },
    { id: 7, name: "음악", selected: false },
    { id: 8, name: "코딩", selected: false },
    { id: 9, name: "경제", selected: false },
    { id: 10, name: "외국어", selected: false },
    { id: 11, name: "시험기간", selected: false },
    { id: 12, name: "전공", selected: false },
  ]);
  const handleCategoryClick = (id) => {
    setCategories(
      categories.map((category) =>
        category.id === id
          ? { ...category, selected: true }
          : { ...category, selected: false }
      )
    );
  };

  const [weekCount, setWeekCount] = useState(1);
  const increaseWeek = () => setWeekCount(weekCount + 1);
  const decreaseWeek = () => {
    if (weekCount > 1) {
      setWeekCount(weekCount - 1);
    }
  };

  const submitStudy = async () => {
    const formData = new FormData();
    formData.append("thumbnail", mainImg);
    formData.append("memberId", null);
    formData.append("studyName", studyName);
    formData.append("participantCount", participantCount);
    formData.append(
      "categoryName",
      categories.find((category) => category.selected).name
    );
    formData.append("targetWeek", weekCount);

    const response = await fetch("/app/studies", {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      console.log("성공");
    } else {
      console.log("실패");
      for (let pair of formData.entries()) {
        console.log(pair[0] + ", " + pair[1]);
      }
    }
  };

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const navigate = useNavigate();

  function openModal() {
    setModalIsOpen(true);
  }

  function closeModal() {
    setModalIsOpen(false);
  }

  const goToPage = () => {
    const pageToGo = "/study";
    navigate(pageToGo);
  };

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
      <div className="text-xl font-bold my-10">스터디를 생성하세요 !</div>
      <div className="font-bold mb-5">1. 스터디 대표사진 등록</div>
      <div className="flex items-center mb-10">
        <img
          alt="대표사진"
          src={tempImg || "defaultImg.png"}
          className="w-52 h-32 object-cover ml-2"
        />
        <label
          className="text-sm border border-black p-1.5 mt-20 min-w-24 h-8 grid justify-items-center"
          htmlFor="image"
        >
          불러오기
        </label>
        <input
          type="file"
          id="image"
          accept="image/*"
          className="hidden" // 숨기기
          onChange={setPreviewing}
        />
        <button
          className="text-sm border border-black p-1.5 ml-2 mt-20 min-w-24 h-8 grid justify-items-center"
          onClick={confirmImg}
        >
          완료
        </button>
      </div>
      <div className="font-bold mb-5">2. 스터디 명</div>
      <div className="border border-gray-300 flex items-center justify-between">
        <input
          type="text"
          placeholder=""
          value={studyName}
          onChange={(e) => setStudyName(e.target.value)}
          className="text-sm p-2 flex-grow"
        />
        <button onClick={checkDuplication} className="text-sm p-2 bg-mainColor">
          중복 확인
        </button>
      </div>
      {duplicationCheckResult && (
        <div
          className={
            duplicationCheckResult === "중복된 이름입니다."
              ? "text-red-500 ml-2"
              : "text-black/50 ml-2"
          }
        >
          {duplicationCheckResult}
        </div>
      )}
      <div className="mt-10 font-bold mb-5">3. 모집 인원</div>
      <div className="flex items-center font-bold grid grid-cols-3 divide-x border border-gray-300 text-3xl max-w-72">
        <button onClick={decreaseParticipant} className=" p-2">
          -
        </button>
        <h1 className="grid justify-items-center p-2">{participantCount}</h1>
        <button onClick={increaseParticipant} className="p-2">
          +
        </button>
      </div>
      <div className="mt-10 font-bold mb-5">
        4. 카테고리 선택하기(1개만 선택 가능)
      </div>
      <div className="grid grid-cols-3 gap-4 mb-5 grid justify-items-center font-semibold">
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            className={`flex justify-center items-center p-2 border border-black rounded-3xl m-2 cursor-pointer w-full ${
              category.selected ? "bg-mainColor" : ""
            }`}
          >
            {category.name}
          </div>
        ))}
      </div>
      <div className="mt-10 font-bold mb-5">5. 목표 주차 선택</div>
      <div className="flex items-center font-bold grid grid-cols-3 divide-x border border-gray-300 text-3xl max-w-72">
        <button onClick={decreaseWeek} className="p-2 mr-2">
          -
        </button>
        <h1 className="grid justify-items-center p-2">{weekCount}</h1>
        <button onClick={increaseWeek} className="p-2 ml-2">
          +
        </button>
      </div>
      <div className="mt-16 font-bold mb-5 grid justify-items-center">
        <button
          onClick={() => {
            submitStudy();
            openModal();
          }}
          className="border border-black rounded-2xl py-2 px-10 text-xl bg-mainColor"
        >
          스터디 등록하기
        </button>
        <CompleteModal
          isOpen={modalIsOpen}
          closeModal={closeModal}
          goToPage={goToPage}
        />
      </div>
    </div>
  );
};

export default MakeStudy;
