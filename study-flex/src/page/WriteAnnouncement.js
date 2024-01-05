import React from 'react';
import { useParams } from 'react-router-dom';
import SearchInput from '../components/SearchInput';
import { useForm } from 'react-hook-form';

const WriteAnnouncement = () => {
    const { studyNum } = useParams()
    const { register, handleSubmit, reset } = useForm()
    console.log(studyNum)
    return (
        <div className='flex-1'>
            <div className='px-3'>
                <SearchInput />
            </div>

            <form className='border-t mt-6 p-5 px-7 sm:px-14  h-full'>
                <div className='flex justify-between items-center text-xl font-bold'>
                    <span className=''>공지사항 쓰기</span>
                    <button className='p-2 bg-mainColor rounded-full px-5'>완료</button>
                </div>
                <div className='flex flex-col py-10 h-full'>
                    <input placeholder='제목' {...register("title")} className='w-full border-b py-4 focus:outline-none placeholder:font-bold' />
                    <textarea placeholder='내용을 입력하세요' {...register("content")} className='w-full border-b placeholder:font-bold py-4 focus:outline-none h-2/3' />
                </div>
            </form>

        </div >
    );
};

export default WriteAnnouncement;