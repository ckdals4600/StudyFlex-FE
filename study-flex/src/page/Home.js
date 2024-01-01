import React from 'react';
import { useForm } from "react-hook-form"
import { IoSearch } from "react-icons/io5";
import MainSlider from '../components/HomeComponents/MainSlider';
import Categories from '../components/HomeComponents/Categories';
import TeamRank from '../components/HomeComponents/TeamRank';
import StudySlider from '../components/HomeComponents/StudySlider';
import Footer from '../components/Footer';
// Import Swiper React components


const Home = () => {
    const { register, handleSubmit, reset, } = useForm()

    const onValid = (data) => {
        console.log(data)
    }
    return (
        <div className='sm:px-20 md:px-56 mx-2 py-5'>
            <form onSubmit={handleSubmit(onValid)} className='relative flex items-center'>
                <button className='absolute left-4'><IoSearch /></button>
                <input placeholder='어떤 스터디를 찾으시나요?'{...register("search")} className='border border-grayColor1 p-2 w-full rounded-full pl-10 focus:outline-mainColor' />
            </form>
            <div className='py-3'>
                <span>누구누구님</span>
                <MainSlider />
            </div>
            <div className='py-5'>
                <Categories />
            </div>
            <div className='py-7'>
                <TeamRank />
            </div>
            <div className='py-7'>
                <span className='font-bold'>이용후기</span>
                <div className='border p-10 text-center'>준비 중인 뷰 입니다</div>
            </div>
            <div className='py-7'>
                <StudySlider isNew={true} />
            </div>
            <div className='py-7'>
                <StudySlider isNew={false} />
            </div>

            <Footer />
        </div>
    );
};

export default Home;