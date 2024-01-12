import React from 'react';
import { useForm } from 'react-hook-form';
import { IoSearch } from "react-icons/io5";

const SearchInput = () => {
    const { register, handleSubmit, reset, } = useForm()

    const onValid = (data) => {
        alert("준비중인 기능입니다!")
        console.log(data)
    }
    return (
        <form onSubmit={handleSubmit(onValid)} className='relative flex items-center'>
            <button className='absolute left-4'><IoSearch /></button>
            <input placeholder='어떤 스터디를 찾으시나요?'{...register("search")} className='border border-grayColor1 p-2 w-full rounded-full pl-10 focus:outline-mainColor' />
        </form>
    );
};

export default SearchInput;