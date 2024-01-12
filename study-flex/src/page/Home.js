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
import { getCookie, setCookie } from '../components/Cookie';
import axios from 'axios';
// Import Swiper React components


axios.interceptors.request.use(
    function (config) {
        //const token = localStorage.getItem("token");
        const token = getCookie("userToken");
        config.headers["Content-Type"] = "application/json";
        config.headers["Authorization"] = `Bearer ${token}`;
        //setIsLogin(true);
        return config;
    },
    function (error) {
        console.log(error)
        return Promise.reject(error);
    }
);

axios.interceptors.response.use(
    function (config) {
        return config
    },
    function (err) {
        if (err.response?.status === 401) {
            console.log(err)
            setCookie("loginState", false)
        }


        return Promise.reject(err)
    }

)

const Home = () => {
    const { register, handleSubmit, reset } = useForm()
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