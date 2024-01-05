import React from 'react';
import { CiSquarePlus } from "react-icons/ci";
import { Link } from 'react-router-dom';


const Categories = () => {
    return (
        <div>
            <div className='flex justify-between items-center'>
                <div>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-gray-200 cursor-pointer">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                    </svg>

                </div>
                <div className='flex-1 grid grid-cols-4 gap-3 justify-items-center'>
                    {Array(12).fill(0).map((icon, i) => <div key={i} className='text-center'>
                        <div className='bg-gray-200 rounded-full w-20 h-20'></div>
                        <div>{i}</div>
                    </div>
                    )}
                </div>
                <div>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 cursor-pointer">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>

                </div>
            </div>
            <div className='flex justify-around pt-6 font-bold'>
                <div className='flex items-center'>
                    <CiSquarePlus size={30} />카테고리 선택하기</div>
                <Link to="/makeStudy" className='flex items-center'>
                    <CiSquarePlus size={30} />스터디 만들기</Link>
            </div>
        </div>


    );
};

export default Categories;