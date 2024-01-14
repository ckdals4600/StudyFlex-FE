import React, { useEffect, useState } from 'react';
import { cls } from '../Header';
import tw from "tailwind-styled-components";
import axios from "axios";
import { getCookie } from '../Cookie';
import { Link } from 'react-router-dom';
import { icons } from './Categories';


const Wrap = tw.div`
flex flex-col items-center h-full justify-center
`
const TeamRank = () => {
    const token = getCookie("userToken")
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        axios.get(`${process.env.REACT_APP_BASE_URL}/app/studies/ranking`, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
            .then(res => {
                console.log("팀랭크", res)
                const result = res.data?.result ? res.data?.result : []
                if (result.length !== 3) {
                    const temp = {
                        rank: "",
                        teamName: "진행중인 스터디가 없습니다",
                        progressRate: "",
                        members: "",
                        category: ""
                    };
                    // 함수형 업데이트 패턴을 사용하여 이전 상태를 업데이트
                    setData(prev => [...prev, ...Array(3 - result.length).fill(temp)]);
                } else {
                    setData(result);
                }
                setLoading(true)

                //setData(result)
            })
            .catch(err => console.log(err))
    }, [])
    return (
        <div>
            <span className='font-bold flex items-center'><img src='imgs/Crown.png' className='mr-2' />Team Rank</span>
            {loading ? <div className='grid grid-cols-3 shadow-md border h-40'>
                {data?.map((item, i) => item.rank !== "" ?
                    <Link to={`/study/${item.studyId}`} key={i} className={cls(' p-2 w-full ', item.rank !== 3 ? "border-r" : "")}>
                        <div className='font-bold border-b'>
                            <div>{item.rank}st</div>
                            <div className='text-center'>-{item.teamName}-</div>
                        </div>
                        <div className='flex justify-between items-end py-3 sm:text-lg text-sm'>
                            <Wrap>
                                🔥<span>{item.progressRate}%</span>
                            </Wrap>
                            <Wrap>
                                <img src="imgs/rankLogos/people.png" />
                                <span>{item.members}명</span>
                            </Wrap>
                            <Wrap>
                                <img src={`imgs/homeCateLogos/${icons.find(icon => icon.name === item.category)?.id}.png`} />
                                <span>{item.category}</span>
                            </Wrap>
                        </div>
                    </Link> :
                    <div key={i} className='flex justify-center items-center border-r '>
                        진행중인 스터디가 없습니다.
                    </div>

                )}
            </div> : <div className='h-40 flex justify-center items-center border'>
                <span className="loading loading-dots loading-md"></span>

            </div>}


        </div>
    );
};

export default TeamRank;