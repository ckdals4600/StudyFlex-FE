import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const AnnounceDetail = () => {
    const { announceId, inquiryId } = useParams()

    const [data, setData] = useState()

    useEffect(() => {
        axios.get(`${process.env.REACT_APP_BASE_URL}/app/${announceId ? "notices" : "inquiries"}/${announceId || inquiryId}`)
            .then(res => {
                console.log(res)
                setData(res.data.result)
            })
            .catch(err => console.log(err))
    }, [])
    return (
        <div className='flex justify-center bg-white'>
            <div className='md:w-[768px] '>
                <div className='border-b pt-4 pb-2'>
                    <div className='font-bold  text-xl'>{data?.title}</div>
                    <div className='pl-2 text-gray-300'> {data?.createdAt.slice(0, 10)}</div>
                </div>

                <div className='py-2 '>{data?.content}</div>
            </div>
        </div>

    );
};

export default AnnounceDetail;