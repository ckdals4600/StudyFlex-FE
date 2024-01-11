import React from 'react';
import { useForm } from "react-hook-form"
import MainSlider from '../components/HomeComponents/MainSlider';
import Categories from '../components/HomeComponents/Categories';
import TeamRank from '../components/HomeComponents/TeamRank';
import StudySlider from '../components/HomeComponents/StudySlider';
import Footer from '../components/Footer';
import SearchInput from '../components/SearchInput';
import { useRecoilValue } from 'recoil';
import { loginState } from '../components/atom';
import { getCookie } from '../components/Cookie';
// Import Swiper React components


const Home = () => {
    const { register, handleSubmit, reset, } = useForm()
    const token = getCookie("userToken")
    console.log(token)

    const onValid = (data) => {
        console.log(data)
    }
    return (
        <div className='sm:px-10 mx-2 py-5 md:flex md:justify-center'>
            <div className=' md:w-[768px] '>
                <SearchInput />
                <div className='py-3'>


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
        </div>

    );
};

export default Home;