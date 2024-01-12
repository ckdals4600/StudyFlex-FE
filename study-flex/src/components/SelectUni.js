export default function SelectUni({ setUni, setIsSearch, uni }) {
  return (
    <>
      <div className="bg-slate-100 rounded-sm sm:w-7/12 w-9/12 h-2/3 py-5 px-3">
        <div className="sm:text-3xl text-xl font-bold pb-5 border-b-2">
          나의학교: {uni}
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
            className="border-2 border-black sm:px-20 sm:py-2 px-8 py-2 cursor-pointer"
            onClick={() => {
              setUni("");
              setIsSearch(false);
            }}
          >
            취소
          </div>
          <div
            className="border-2 border-black sm:px-20 sm:py-2 px-8 py-2 cursor-pointer bg-mainColor"
            onClick={() => setIsSearch(false)}
          >
            확인
          </div>
        </div>
      </div>
    </>
  );
}
