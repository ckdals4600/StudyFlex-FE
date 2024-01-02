import { React, useState } from "react";
import { useForm } from "react-hook-form";
import { IoSearch } from "react-icons/io5";
import Footer from "../components/Footer";

const Study = () => {
  const { register, handleSubmit } = useForm();
  const onValid = (data) => {
    console.log(data);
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
      <div>자유롭게 스터디를 관리하세요!</div>
      <div>스터디 이름</div>
      <div class="flex flex-col">
        <div class="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div class="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
            <div class="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
              <table class="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th class="px-6 py-3 bg-gray-50 text-left text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">
                      주차
                    </th>
                    <th class="px-6 py-3 bg-gray-50 text-left text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">
                      일시
                    </th>
                    <th class="px-6 py-3 bg-gray-50 text-left text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">
                      참여율
                    </th>
                    <th class="px-6 py-3 bg-gray-50 text-left text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">
                      완료
                    </th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr>
                    <td class="px-6 py-4 whitespace-no-wrap">1주차</td>
                    <td class="px-6 py-4 whitespace-no-wrap">2024-01-02</td>
                    <td class="px-6 py-4 whitespace-no-wrap">
                      <div class="w-full h-4 bg-gray-300 rounded">
                        <div class="h-4 bg-green-500 text-xs leading-none py-1 text-center text-white rounded w-4/4"></div>
                      </div>
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap text-right text-sm leading-5 font-medium">
                      <input type="checkbox" />
                    </td>
                  </tr>
                  <tr>
                    <td class="px-6 py-4 whitespace-no-wrap">2주차</td>
                    <td class="px-6 py-4 whitespace-no-wrap">2024-01-02</td>
                    <td class="px-6 py-4 whitespace-no-wrap">
                      <div class="w-full h-4 bg-gray-300 rounded">
                        <div class="h-4 bg-green-500 text-xs leading-none py-1 text-center text-white rounded w-3/4"></div>
                      </div>
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap text-right text-sm leading-5 font-medium">
                      <input type="checkbox" />
                    </td>
                  </tr>
                  <tr>
                    <td class="px-6 py-4 whitespace-no-wrap">3주차</td>
                    <td class="px-6 py-4 whitespace-no-wrap">2024-01-02</td>
                    <td class="px-6 py-4 whitespace-no-wrap">
                      <div class="w-full h-4 bg-gray-300 rounded">
                        <div class="h-4 bg-green-500 text-xs leading-none py-1 text-center text-white rounded w-2/4"></div>
                      </div>
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap text-right text-sm leading-5 font-medium">
                      <input type="checkbox" />
                    </td>
                  </tr>
                  <tr>
                    <td class="px-6 py-4 whitespace-no-wrap">4주차</td>
                    <td class="px-6 py-4 whitespace-no-wrap">2024-01-02</td>
                    <td class="px-6 py-4 whitespace-no-wrap">
                      <div class="w-full h-4 bg-gray-300 rounded">
                        <div class="h-4 bg-green-500 text-xs leading-none py-1 text-center text-white rounded w-1/4"></div>
                      </div>
                    </td>
                    <td class="px-6 py-4 whitespace-no-wrap text-right text-sm leading-5 font-medium">
                      <input type="checkbox" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div className="flex">
        <div className="w-1/3">🔥40%</div>
        <div className="w-1/3">
          <div>모집중</div>
          <div>
            <button>참여하기</button>
          </div>
        </div>
        <div className="w-1/3">
          <div>👥</div>
          <div>(4/5)명</div>
        </div>
      </div>
      <hr />
      <div>스터디 공지사항</div>
      <div>
        <table class="table-auto divide-y-0">
          <tbody>
            <tr>
              <td class="border px-4 py-2 border-r-0">2024.1.2</td>
              <td class="border px-4 py-2">블라블라</td>
            </tr>
            <tr>
              <td class="border px-4 py-2 border-r-0">2024.1.2</td>
              <td class="border px-4 py-2">블라블라2</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="flex">
        <div>
          <img src="Vector.png"></img>
          <div>공지하기</div>
        </div>
        <div>
          <div>
            <img src="Siren.png"></img>
            <div>신고하기</div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Study;
