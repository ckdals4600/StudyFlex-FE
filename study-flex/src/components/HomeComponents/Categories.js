import React from 'react';
import { CiSquarePlus } from "react-icons/ci";
import { Link, useNavigate } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { loginState } from "../atom"
import { getCookie } from '../Cookie';

export const icons = [
    { id: 1, name: "독서" },
    { id: 2, name: "자격증" },
    { id: 3, name: "회화" },
    { id: 4, name: "음악" },
    { id: 5, name: "코딩" },
    { id: 6, name: "패션" },
    { id: 7, name: "토익" },
    { id: 8, name: "운동" },
    { id: 9, name: "외국어" },
    { id: 10, name: "전공" },
    { id: 11, name: "경제" },
    { id: 12, name: "시험기간" },
]
const Categories = () => {
    const navigate = useNavigate()
    const login = getCookie("loginState")

    const onClickMakeStudy = () => {
        if (login) {
            navigate("/makeStudy")
        } else {
            alert("로그인이 필요합니다!")
            navigate("/signin")
        }
    }
    return (
        <div>
            <div className='flex justify-between items-center'>
                <div>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-gray-200 cursor-pointer">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                    </svg>

                </div>
                <div className='flex-1 grid grid-cols-4 gap-3 justify-items-center'>
                    {icons.map((icon, i) =>
                        <div key={i} className='text-center py-2'>
                            <div className='text-center bg-gray-100 h-14 w-14 rounded-full flex justify-center items-center  '>
                                <img src={`imgs/homeCateLogos/${icon.id}.png`} className='rounded-full object-fill' />
                            </div>
                            <div className='font-bold text-xs sm:text-sm'>{icon.name}</div>
                        </div>
                    )}
                </div>
                <div>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 cursor-pointer">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>

                </div>
            </div>
            <div className='flex justify-around pt-8 font-bold '>
                <div className='flex items-center'>
                    <CiSquarePlus size={30} />카테고리 선택하기</div>
                <div onClick={onClickMakeStudy} className='flex items-center'>
                    <CiSquarePlus size={30} />스터디 만들기</div>
            </div>
        </div>


    );
};

export default Categories;