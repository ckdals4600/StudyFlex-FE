import { React, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import SearchInput from "../components/SearchInput";
import { useNavigate } from "react-router-dom";
import AlertModal from "../components/AlertModal";

const MakeStudy = () => {
  const token =
    "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJnZ3NvbmcwMzI4QG5hdmVyLmNvbSIsImF1dGgiOiJST0xFX1VTRVIiLCJleHAiOjE3MDQ4OTQ5OTR9.TE1GRniqbAl5AjEvLZUX8BIknhPhPB9JNN2UfpGjZlvuWpYB63d5iDaO0utR1DCpRDls_J-D2S8fGIkNV_A77g";

  const { register, handleSubmit } = useForm();
  const onValid = (data) => {
    console.log(data);
  };

  const [mainImg, setMainImg] = useState(null);
  const [tempImgURL, setTempImgURL] = useState("");
  const [tempImgFile, setTempImgFile] = useState(null);

  const setPreviewing = (event) => {
    var file = event.target.files[0];
    var reader = new FileReader();

    reader.onload = function (event) {
      setTempImgURL(event.target.result);
    };

    reader.readAsDataURL(file);
    setTempImgFile(file);
  };

  const confirmImg = () => {
    //console.log("confirmImg called");
  };

  useEffect(() => {
    // tempImgFile이 업데이트되면 mainImg를 설정
    if (tempImgURL) {
      setMainImg(tempImgURL);
    }
  }, [tempImgURL]);

  const [studyName, setStudyName] = useState("");
  const [duplicationCheckResult, setDuplicationCheckResult] = useState(null);

  const checkDuplication = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/app/studies/checkName`,
        {
          params: {
            study_name: studyName,
          },
        }
      );

      const data = response.data;
      console.dir(data);

      if (data.code === 1000) {
        setDuplicationCheckResult("사용 가능합니다.");
        console.log("성공", studyName);
      } else if (data.code === 7001) {
        console.log("중복");
        setDuplicationCheckResult("중복된 이름입니다.");
      } else {
        setDuplicationCheckResult("오류가 발생하였습니다.");
      }
    } catch (error) {
      console.error("API 요청 중 에러 발생:", error);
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

  const [selectedCategory, setSelectedCategory] = useState(null);
  const handleCategoryClick = (id) => {
    setCategories(
      categories.map((category) =>
        category.id === id
          ? { ...category, selected: true }
          : { ...category, selected: false }
      )
    );
  };

  useEffect(() => {
    const selected = categories.find((category) => category.selected);
    setSelectedCategory(selected ? selected.id : null);
  }, [categories]);

  const [weekCount, setWeekCount] = useState(1);
  const increaseWeek = () => setWeekCount(weekCount + 1);
  const decreaseWeek = () => {
    if (weekCount > 1) {
      setWeekCount(weekCount - 1);
    }
  };

  const uuid = require("uuid");

  const submitStudy = async () => {
    if (!selectedCategory) {
      alert("카테고리를 선택해주세요.");
      return false;
    }

    //const token = localStorage.getItem("userToken");
    console.log(token);

    console.log(mainImg);
    console.log(selectedCategory);

    const studyData = {
      studyId: uuid.v4(),
      thumbnailUrl: mainImg, // "thumbnail_url" 대신 "thumbnailUrl" 사용
      memberId: "ggsong0328@naver.com",
      studyName: studyName, // "study_name" 대신 "studyName" 사용
      maxMembers: participantCount, // "max_members" 대신 "maxMembers" 사용
      categoryName: categories.find((category) => category.selected).name, // "category_name" 대신 "categoryName" 사용
      targetWeek: weekCount, // "target_week" 대신 "targetWeek" 사용
    };
    console.log(studyData.studyId);

    /*var json = JSON.stringify({
      member_id: "김이안",
      study_name: studyName,
      max_members: participantCount,
      category_name: categories.find((category) => category.selected).name,
      target_week: weekCount,
    });

    //const formData = new FormData();
    //const blob = new Blob([json], { type: "application/json" });
    //formData.append("thumbnail_url", mainImg);
    //formData.append("body", blob);
    //formData.append("member_id", "김이안");
    //formData.append("study_name", studyName);
    //formData.append("max_members", participantCount);
    /*formData.append(
      "category_name",
      categories.find((category) => category.selected).name
    );*/
    //formData.append("target_week", weekCount);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/app/studies`,
        studyData,
        {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        console.log("성공");
      } else {
        console.log("실패");
      }

      // FormData 내용을 콘솔에 출력
      /*for (let pair of formData.entries()) {
        console.log(pair[0] + ", " + typeof pair[1]);
      }*/

      return true;
    } catch (error) {
      console.error("오류 발생: ", error);
      console.log(studyData);
      return false;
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
      <SearchInput />
      <div className="text-xl font-bold my-10">스터디를 생성하세요 !</div>
      <div className="font-bold mb-5">1. 스터디 대표사진 등록</div>
      <div className="flex items-center mb-10">
        <img
          alt="대표사진"
          src={tempImgURL || "defaultImg.png"}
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
          onClick={async () => {
            if ((await submitStudy()) === true) {
              openModal();
            }
          }}
          className="border border-black rounded-2xl py-2 px-10 text-xl bg-mainColor"
        >
          스터디 등록하기
        </button>
        <AlertModal
          isOpen={modalIsOpen}
          closeModal={closeModal}
          goToPage={goToPage}
          message="완료되었습니다."
        />
      </div>
    </div>
  );
};

export default MakeStudy;
