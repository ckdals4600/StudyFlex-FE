import Recruiting from "../components/littleBtn/Recruiting";
import Full from "../components/littleBtn/Full";
import { useNavigate } from "react-router-dom";

export default function GetMyStudy({ myStudy }) {
  const navigate = useNavigate();

  return (
    <>
      {/*myStudy.map((d, index) => {*/}

      <div
        key={1}
        className="hover:bg-[#e5e7eb] cursor-pointer px-2 py-3 flex flex-col gap-5 items-center sm:flex-row"
        onClick={() => {
          navigate(`/study/${/*studyId*/ 1}`);
        }}
      >
        <div className="w-48 text-center py-20 border-black border-2 rounded-lg">{`스터디 사진`}</div>
        {/*<img src=`${myStudy.thumnailUrl}` />*/}
        {myStudy /*.isParticipation*/ ? (
          <div className="flex sm:items-center flex-col sm:flex-row gap-5">
            <Recruiting />
            <div>{`스터디 이름`}</div>
          </div>
        ) : (
          <div className="flex sm:items-center flex-col sm:flex-row  gap-5">
            <Full />
            <div>{`스터디 이름`}</div>
          </div>
        )}
      </div>
    </>
  );
}
