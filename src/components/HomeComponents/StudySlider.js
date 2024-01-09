import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

const StudySlider = ({ isNew }) => {
    const title = isNew ? "새로 등록된 스터디에요" : "현재 모집 중인 스터디에요"
    return (
        <div>
            <span className='font-bold'>{title}</span>
            <Swiper >
                <SwiperSlide>Slide 1</SwiperSlide>
                <SwiperSlide>Slide 2</SwiperSlide>
                <SwiperSlide>Slide 3</SwiperSlide>
            </Swiper>
        </div>
    );
};

export default StudySlider;