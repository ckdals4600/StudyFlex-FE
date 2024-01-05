import { React, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import SearchInput from "../components/SearchInput";
import Footer from "../components/Footer";
import CustomCheckbox from "../components/StudyComponent/CustomCheckbox";
import AlertModal from "../components/AlertModal";

const Study = () => {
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
    const pageToGo = "/study";
    navigate(pageToGo);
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
                  <tr class="border-y border-black">
                    <td class="px-6 py-4 whitespace-no-wrap border-r border-black">
                      1주차
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap border-r border-black">
                      23.12.04
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap border-r border-black">
                      <div class="w-full h-4 border border-black  rounded-3xl">
                        <div class="h-3.5 bg-gradient-to-r from-white to-mainColor leading-none py-1 text-center text-white rounded-3xl w-4/4"></div>
                      </div>
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap text-right text-sm leading-5 font-medium">
                      <CustomCheckbox />
                    </td>
                  </tr>
                  <tr class="border-y border-black">
                    <td class="px-6 py-4 whitespace-no-wrap border-r border-black">
                      2주차
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap border-r border-black">
                      24.1.3
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap border-r border-black">
                      <div class="w-full h-4 border border-black  rounded-3xl">
                        <div class="h-3.5 bg-gradient-to-r from-white to-mainColor leading-none py-1 text-center text-white rounded-3xl w-3/4"></div>
                      </div>
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap text-right text-sm leading-5 font-medium">
                      <CustomCheckbox />
                    </td>
                  </tr>
                  <tr class="border-y border-black">
                    <td class="px-6 py-4 whitespace-no-wrap border-r border-black">
                      3주차
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap border-r border-black">
                      24.1.10
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap border-r border-black">
                      <div class="w-full h-4 border border-black  rounded-3xl">
                        <div class="h-3.5 bg-gradient-to-r from-white to-mainColor leading-none py-1 text-center text-white rounded-3xl w-3/4"></div>
                      </div>
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap text-right text-sm leading-5 font-medium ">
                      <CustomCheckbox />
                    </td>
                  </tr>
                  <tr class="border-y border-black">
                    <td class="px-6 py-4 whitespace-no-wrap border-r border-black">
                      4주차
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap border-r border-black">
                      24.1.7
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap border-r border-black">
                      <div class="w-full h-4 border border-black  rounded-3xl">
                        <div class="h-3.5 bg-gradient-to-r from-white to-mainColor leading-none py-1 text-center text-white rounded-3xl w-0"></div>
                      </div>
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap text-right text-sm leading-5 font-medium">
                      <CustomCheckbox />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div className="flex my-10 font-bold text-center">
        <div className="w-1/3 text-3xl text">🔥40%</div>
        <div className="w-1/3">
          <div className="text-xl">모집중</div>
          <div>
            <button className="border border-black rounded-lg py-1 px-3 mt-5 bg-mainColor shadow-xl">
              참여하기
            </button>
          </div>
        </div>
        <div className="w-1/3">
          <div className="text-3xl">👥</div>
          <div>(4/5)명</div>
        </div>
      </div>
      <hr />
      <div className="mt-10 font-bold text-center">스터디 공지사항</div>
      <div className="flex flex-col my-20 border border-black font-bold">
        <div className="flex border-b border-black">
          <div className="w-1/3 p-4 border-r-0">23.11.15 -</div>
          <div className="w-2/3 p-4">“다음주 스터디 필수 준비물 !”</div>
        </div>
        <div className="flex border-b border-black">
          <div className="w-1/3 p-4 border-r-0">23.11.21 -</div>
          <div className="w-2/3 p-4">11월 마지막 주 스터디 과제 정리...</div>
        </div>
        <div className="flex">
          <div className="w-1/3 p-4 border-r-0">23.09.11 -</div>
          <div className="w-1/2 p-4">“앞으로 잘 해봐요~!”</div>
        </div>
      </div>
      <div className="flex font-bold mb-20">
        <button onClick={openModal} className="w-1/2 grid justify-items-center">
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
