export default function SelectUni({ setUni, setIsSearch, uni }) {
  return (
    <>
      <div className="bg-slate-100 rounded-sm w-7/12 h-2/3 py-5 px-3">
        <div className="text-3xl font-bold pb-5 border-b-2">
          학교찾기: {uni}
        </div>
        <div className="overflow-y-scroll">
          <div
            className="border-b-2 p-5 hover:bg-subColor"
            onClick={(e) => {
              setUni(e.target.innerText);
            }}
          >
            한국외국어대학교
          </div>
        </div>
        <div className="flex justify-center items-center gap-5 mt-8">
          <div
            className="border-2 border-black px-20 py-2 cursor-pointer"
            onClick={() => {
              setUni("");
              setIsSearch(false);
            }}
          >
            취소
          </div>
          <div
            className="border-2 border-black px-20 py-2 cursor-pointer bg-mainColor"
            onClick={() => setIsSearch(false)}
          >
            확인
          </div>
        </div>
      </div>
    </>
  );
}
