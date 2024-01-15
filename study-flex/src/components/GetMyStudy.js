import Recruiting from "../components/littleBtn/Recruiting";
import Full from "../components/littleBtn/Full";
import { useNavigate } from "react-router-dom";

export default function GetMyStudy({ myStudy }) {
  const navigate = useNavigate();
  console.log(myStudy)
  return (
    <>
      {/*myStudy.map((d, index) => {*/}

      <div
        key={myStudy.id}
        className=" cursor-pointer  border rounded-lg m-4 "
        onClick={() => {
          navigate(`/study/${myStudy.studyId}`);
        }}
      >
        <img src={myStudy.thumbnailUrl} className=" text-center w-full h-56 object-cover rounded-t-lg" />
        {/*<img src=`${myStudy.thumnailUrl}` />*/}
        {myStudy /*.isParticipation*/ ? (
          <div className="flex sm:items-center flex-col sm:flex-row gap-5 p-2">
            <Recruiting />
            <div className="font-bold">{myStudy.name}</div>
          </div>
        ) : (
          <div className="flex sm:items-center flex-col sm:flex-row  gap-5 p-2">
            <Full />
            <div className="font-bold">{myStudy.name}</div>
          </div>
        )}
      </div>
    </>
  );
}


{/* <SwiperSlide className=' bg-white rounded-lg  relative' key={i}>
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
                        ) */}