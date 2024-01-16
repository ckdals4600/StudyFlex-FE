import Recruiting from "../components/littleBtn/Recruiting";
import Full from "../components/littleBtn/Full";
import { useNavigate } from "react-router-dom";

export default function GetMyStudy({ myStudy }) {
  const navigate = useNavigate();
  console.log(myStudy);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
      {myStudy.map((d, index) => {
        return (
          <div
            key={index}
            className=" cursor-pointer  border rounded-lg m-4 mt-8 "
            onClick={() => {
              navigate(`/study/${d.studyId}`);
            }}
          >
            <img
              src={d.thumbnailUrl}
              className=" text-center w-full h-56 object-cover rounded-t-lg"
            />
            <div className="flex justify-between items-center px-7 sm:px-2">

              <div className="font-bold">{d.name}</div>
              {d.status === "RECRUITING" ? (
                <div className="flex sm:items-center flex-col sm:flex-row gap-5 p-2">
                  <Recruiting />

                </div>
              ) : (
                <div className="flex sm:items-center flex-col sm:flex-row  gap-5 p-2">
                  <Full />

                </div>
              )}</div>
          </div>
        );
      })}
    </div>
  );
}

{
  /* <SwiperSlide className=' bg-white rounded-lg  relative' key={i}>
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
                        ) */
}
