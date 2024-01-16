import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SearchInput from '../components/SearchInput';
import { useForm } from 'react-hook-form';
import axios from 'axios';

const WriteAnnouncement = () => {
    const { studyNum } = useParams()
    const { register, handleSubmit, reset, formState: { errors } } = useForm()
    const navigate = useNavigate()
    console.log(studyNum)

    const onValid = (data) => {
        axios.post(`${process.env.REACT_APP_BASE_URL}/app/studies/${studyNum}/postNotice`, {
            title: data.title,
            content: data.content
        }).then(res => {
            console.log(res)
            alert("작성되었습니다")
            navigate(`/study/${studyNum}`)
        }).catch(err => console.log(err))
    }

    return (
        <div className='flex-1'>
            <div className='px-3'>
                <SearchInput />
            </div>

            <form onSubmit={handleSubmit(onValid)} className='border-t mt-6 p-5 px-7 sm:px-14  h-full bg-white'>
                <div className='flex justify-between items-center text-xl font-bold'>
                    <span className=''>공지사항 쓰기</span>
                    <button className='p-2 bg-mainColor rounded-full px-5'>완료</button>
                </div>
                <div className='flex flex-col py-10 h-full'>
                    <input placeholder='제목' {...register("title", { required: "제목을 적어주세요!" })} className='w-full border-b py-4 focus:outline-none placeholder:font-bold' />
                    <textarea placeholder='내용을 입력하세요' {...register("content", { required: "내용을 적어주세요!" })} className='bg-white w-full border-b placeholder:font-bold py-4 focus:outline-none h-2/3' />
                </div>
            </form>

        </div >
    );
};

export default WriteAnnouncement;