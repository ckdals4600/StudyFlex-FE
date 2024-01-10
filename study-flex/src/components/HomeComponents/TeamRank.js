import React, { useEffect } from 'react';
import { cls } from '../Header';
import tw from "tailwind-styled-components";
import axios from "axios";
const ranks = [
    {
        rank: 1,
        title: "코딩코딩공부",
        progress: "75",
        membersNum: "10",
        category: "코딩"
    },
    {
        rank: 2,
        title: "코딩코딩공부",
        progress: "75",
        membersNum: "10",
        category: "코딩"
    },
    {
        rank: 3,
        title: "코딩코딩공부",
        progress: "75",
        membersNum: "10",
        category: "코딩"
    },
]

const Wrap = tw.div`
flex flex-col items-center h-full
`
const TeamRank = () => {
    useEffect(() => {
        axios.get(`${process.env.REACT_APP_BASE_URL}/app/ranking`, {
            headers: {
                Authorization: `Bearer ${"dkjfsljdfkls"}`,
            }
        })
            .then(res => {
                console.log(res)

            })
            .catch(err => console.log(err))
    }, [])
    return (
        <div>
            <span className='font-bold'>Team Rank</span>
            <div className='flex shadow-md'>
                {ranks.map((item, i) =>
                    <div key={i} className={cls('border p-2 w-full ', item.rank !== 1 ? "border-l-0" : "")}>
                        <div className='font-bold border-b'>
                            <div>{item.rank}st</div>
                            <div className='text-center'>-{item.title}-</div>
                        </div>
                        <div className='flex justify-between py-3 text-lg'>
                            <Wrap>
                                🔥<span>{item.progress}%</span>
                            </Wrap>
                            <Wrap>
                                <img src="imgs/rankLogos/people.png" />
                                <span>{item.membersNum}명</span>
                            </Wrap>
                            <Wrap>
                                🔥<span>{item.category}</span>
                            </Wrap>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TeamRank;