import { React, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import SearchInput from "../components/SearchInput";
import Footer from "../components/Footer";
import CustomCheckbox from "../components/StudyComponent/CustomCheckbox";
import AlertModal from "../components/AlertModal";
import axios from "axios";
import { getCookie } from "../components/Cookie";

const Study = () => {
  const studyId = useParams().studyId;
  console.log(studyId);
  const { register, handleSubmit } = useForm();
  const onValid = (data) => {
    console.log(data);
  };
  const [isChecked, setChecked] = useState(false);
  const handleCheckboxChange = (event) => {
    setChecked(event.target.checked);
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
    const pageToGo = `/study/${studyId}`;
    navigate(pageToGo);
  };

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}/app/studies/${studyId}/progress`)
      .then(function (response) {
        console.log(response);
        if (response.data.is_success) {
          const result = response.data.result;

          // averageRate를 반올림하여 최종 진행율을 얻습니다.
          const table = document.querySelector(".bg-white");
          console.log(result);
          for (const data of result) {
            const row = document.createElement("tr");
            row.classList.add("border-y", "border-black");

            const weekElement = document.createElement("td");
            weekElement.textContent = `${data.week}주차`;
            weekElement.classList.add(
              "px-6",
              "py-4",
              "whitespace-no-wrap",
              "border-r",
              "border-black"
            );

            const dateElement = document.createElement("td");
            dateElement.textContent = data.start_date;
            dateElement.classList.add(
              "px-6",
              "py-4",
              "whitespace-no-wrap",
              "border-r",
              "border-black"
            );

            const rateElement = document.createElement("td");
            const rateDiv = document.createElement("div");
            rateDiv.style.width = "100%"; // 프로그레스 바 전체 너비 설정
            rateDiv.style.backgroundColor = "#f3f3f3"; // 프로그레스 바 배경색 설정
            rateDiv.style.borderRadius = "5px"; // 프로그레스 바 모서리 둥글게 설정

            const rateInnerDiv = document.createElement("div");
            rateInnerDiv.style.width = data.participant_rate + "%";
            rateInnerDiv.style.height = "20px"; // 프로그레스 바 높이 설정
            rateInnerDiv.style.backgroundColor = "#4caf50"; // 프로그레스 바 채우는 색 설정
            rateInnerDiv.style.borderRadius = "5px"; // 프로그레스 바 모서리 둥글게 설정

            rateDiv.appendChild(rateInnerDiv);
            rateElement.appendChild(rateDiv);
            rateElement.classList.add(
              "px-6",
              "py-4",
              "whitespace-no-wrap",
              "border-r",
              "border-black"
            );

            const completedElement = document.createElement("td");
            completedElement.classList.add(
              "px-6",
              "py-4",
              "whitespace-no-wrap",
              "text-right",
              "text-sm",
              "leading-5",
              "font-medium"
            );

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = data.completed;

            checkbox.addEventListener("change", async (e) => {
              if (e.target.checked) {
                try {
                  const response = await axios.get(
                    `${process.env.REACT_APP_BASE_URL}/app/studies/${studyId}/completed?week=${data.week}`
                  );
                  console.log(response);
                  // 여기서 응답에 따른 추가 처리를 수행합니다.
                } catch (error) {
                  console.log(error);
                }
              }
            });

            completedElement.appendChild(checkbox);

            row.appendChild(weekElement);
            row.appendChild(dateElement);
            row.appendChild(rateElement);
            row.appendChild(completedElement);

            table.appendChild(row);
          }
        }
      })
      .catch(function (error) {
        console.log(error);
      });
  }, []);

  const [currentMember, setCurrentMember] = useState(null);
  const [maxMember, setMaxMember] = useState(null);
  const [studyStatus, setStudyStatus] = useState("");
  const [totalRate, setTotalRate] = useState(null);

  axios
    .get(`${process.env.REACT_APP_BASE_URL}/app/studies/${studyId}/details`)
    .then(function (response) {
      if (response.data.is_success) {
        const result = response.data.result;
        console.log(result);
        setCurrentMember(result.current_members);
        console.log(currentMember);
        setMaxMember(result.max_members);
        setStudyStatus(result.study_status);
        setTotalRate(result.total_progress_rate);
      }
    })
    .catch(function (error) {
      console.log(error);
    });

  const postNotice = (title, content) => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    for (let pair of formData.entries()) {
      console.log(pair[0] + ", " + pair[1]);
    }
    axios
      .post(
        `${process.env.REACT_APP_BASE_URL}/app/studies/${studyId}/postNotice`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${getCookie("userToken")}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then(function (response) {
        console.log(response);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  const checkAuthority = async () => {
    let isLeader = false;

    await axios
      .get(
        `${process.env.REACT_APP_BASE_URL}/app/studies/${studyId}/checkAuthority`
      )
      .then(function (response) {
        console.log(response);
        if (response.data.is_success) {
          console.log("성공");
          if (response.data.result.authority === "leader") {
            isLeader = true;
          }
        }
      })
      .catch(function (error) {
        console.log(error);
      });

    return isLeader;
  };

  const handleClick = async () => {
    const isLeader = await checkAuthority();
    console.log(isLeader);
    if (!isLeader) {
      alert("팀장 전용 기능입니다.");
      return;
    }
    const title = window.prompt("공지 제목을 입력하세요");
    const content = window.prompt("공지 내용을 입력하세요");

    if (title && content) {
      postNotice(title, content);
    } else {
      alert("공지 제목과 내용을 모두 입력해주세요.");
    }
  };

  const getNotices = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/app/studies/${studyId}/notice`
      );

      if (response.data.is_success) {
        const notices = response.data.result.notices;

        // 지정된 위치의 HTML 요소를 선택합니다.
        const containerElement = document.querySelector("#notice-board");

        // 항상 표시할 개수를 설정합니다.
        const displayCount = 3;
        const loopCount = Math.max(notices.length, displayCount);

        for (let i = 0; i < loopCount; i++) {
          const divElement = document.createElement("div");
          divElement.className = "flex border-b border-black";

          const div1Element = document.createElement("div");
          div1Element.className = "w-1/3 p-4 border-r-0";
          divElement.appendChild(div1Element);

          const div2Element = document.createElement("div");
          div2Element.className = "w-2/3 p-4";
          divElement.appendChild(div2Element);
          console.log("legnth: ", notices.length);
          console.log("i = ", i);
          // 공지사항이 있는 경우에만 내용을 추가합니다.
          if (i < notices.length) {
            // 날짜 데이터에서 년-월-일 부분만 추출합니다.
            const date = new Date(notices[i].createAt)
              .toISOString()
              .split("T")[0];
            div1Element.textContent = `${date} -`;
            div2Element.textContent = notices[i].title;
          }
          containerElement.appendChild(divElement);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getNotices();
  }, []); // 빈 배열을 두 번째 인자로 전달

  const participateInStudy = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/app/studies/${studyId}/participation`
      );

      if (response.data.is_success) {
        alert("참여가 완료되었습니다.");
      } else {
        alert("참여에 실패하였습니다. 잠시 후 다시 시도해주세요.");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="sm:px-20 md:px-56 mx-2 py-5">
      <SearchInput />
      <div className="font-bold my-10">자유롭게 스터디를 관리하세요!</div>
      <div className="font-bold grid justify-items-center mb-5">
        스터디 이름
      </div>
      <div class="flex flex-col">
        <div class="-my-2 overflow-x-auto">
          <div class="py-2 align-middle inline-block min-w-full">
            <div class="border border-black text-xs">
              <table class="min-w-full divide-y">
                <thead>
                  <tr>
                    <th class="text-center px-4 py-3 border-r border-black text-left text-xs leading-4 font-medium w-1/6">
                      주차
                    </th>
                    <th class="text-center px-4 py-3 border-r border-black text-left text-xs leading-4 font-medium w-1/4">
                      일시
                    </th>
                    <th class="text-center px-4 py-3 border-r border-black text-left text-xs leading-4 font-medium w-4/6">
                      참여율
                    </th>
                    <th class="text-center px-4 py-3 text-left text-xs leading-4 font-medium whitespace-no-wrap">
                      완료
                    </th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y text-center">
                  <tr class="border-y border-black"></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div className="flex my-10 font-bold text-center">
        <div className="w-1/3 text-3xl text">
          🔥{(totalRate || 0).toFixed(2)}%
        </div>
        <div className="w-1/3">
          <div className="text-xl">
            {studyStatus === "RECRUITING" ? "모집중" : "모집완료"}
          </div>
          {studyStatus === "RECRUITING" && (
            <div>
              <button
                className="border border-black rounded-lg py-1 px-3 mt-5 bg-mainColor shadow-xl"
                onClick={participateInStudy}
              >
                참여하기
              </button>
            </div>
          )}
        </div>
        <div className="w-1/3">
          <div className="text-3xl">👥</div>
          <div>
            {currentMember}/{maxMember}
          </div>
        </div>
      </div>
      <hr />
      <div className="mt-10 font-bold text-center">스터디 공지사항</div>
      <div
        className="flex flex-col my-20 border border-black font-bold"
        id="notice-board"
      ></div>
      <div className="flex font-bold mb-20">
        <button
          onClick={handleClick}
          className="w-1/2 grid justify-items-center"
        >
          <img src="Vector.png" width="32px" height="32px"></img>
          <div>공지하기</div>
        </button>
        <AlertModal
          isOpen={modalIsOpen}
          closeModal={closeModal}
          goToPage={goToPage}
          message="팀장 전용 기능입니다."
        />
        <button className="w-1/2 grid justify-items-center">
          <img src="Siren.png" width="32px" height="32px"></img>
          <div>신고하기</div>
        </button>
      </div>
      <Footer />
    </div>
  );
};

export default Study;
