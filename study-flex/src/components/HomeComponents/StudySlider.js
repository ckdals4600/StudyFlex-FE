import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import "./style.css"
import { getCookie } from '../Cookie';
import { Link } from 'react-router-dom';

const result = [
    {
        "studyId": 1,
        "studyName": "파이썬 마스터",
        "thumbnailUrl":
            "https://example.com/images/study-python-thumbnail.jpg",
        "studyStatus": "모집중",
        "maxMembers": 5,
        "currentMembers": 3
    },
    {
        "studyId": 2,
        "studyName": "자바 프로그래밍",
        "thumbnailUrl":
            "https://example.com/images/study-java-thumbnail.jpg",
        "studyStatus": "모집중",
        "maxMembers": 4,
        "currentMembers": 2
    },]
const StudySlider = ({ isNew }) => {
    const title = isNew ? "새로 등록된 스터디에요" : "현재 모집 중인 스터디에요"
    const url = isNew ? "/app/studies/latest" : "/app/studies/open"

    const token = getCookie("userToken");

    const [data, setData] = useState()

    useEffect(() => {
        axios.get(`${process.env.REACT_APP_BASE_URL}${url}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }).then(res => {
            console.log("스터디즈", res)
            setData(res.data.result)

        }).catch(err => console.log(err))
    }, [])
    return (
        <div className=' relative w-full'>
            <span className='font-bold'>{title}</span>
            <Swiper
                slidesPerView={3}
                effect={'coverflow'}
                grabCursor={true}
                centeredSlides={true}
                coverflowEffect={{
                    rotate: 50,
                    depth: 100,
                    modifier: 1,
                    slideShadows: false,
                }}
                modules={[EffectCoverflow]}
                className='my-4'
            > {
                    data === undefined ?
                        <SwiperSlide>
                            진행 중인 스터디가 없습니다.
                        </SwiperSlide>
                        : data?.map((item, i) =>
                            <SwiperSlide className=' bg-white rounded-lg  relative' key={i}>
                                <Link to={`/study/${item.studyId}`} className='absolute top-0 space-y-4 w-full'>
                                    <img src={item.thumbnailUrl} className='rounded-t-lg h-28 w-full object-cover border-b' />
                                    <div className='sm:flex items-end justify-between px-1'>
                                        <div className='flex flex-col font-bold'>
                                            <span>{item.studyName}</span>
                                            <span><span className='hidden xs:inline-block'>참여 인원: </span>({item.currentMembers}/{item.maxMembers}) 명</span>
                                        </div>
                                        <button className='btn btn-xs bg-mainColor hover:bg-mainColor text-xs h-auto ' >{item.studyStatus}</button>
                                    </div>
                                </Link>
                            </SwiperSlide>
                        )

                }
            </Swiper>
        </div>
    );
};

export default StudySlider;