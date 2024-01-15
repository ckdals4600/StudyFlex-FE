import SearchInput from "../components/SearchInput";
import GetMyStudy from "../components/GetMyStudy";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { getCookie } from "../components/Cookie";

export default function MyStudy() {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();
  const token = getCookie("userToken");
  const [myStudy, setMyStudy] = useState([]);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}/app/myPage/myStudy`, {
        headers: {
          Authorization: `${token}`,
        },
      })
      .then((res) => {
        console.log(res)
        setCount(res.data.result.count);
        if (res.data.is_success) {
          setMyStudy(res.data.result.myStudyList);
        } else {
          alert("데이터를 받아오는데 실패했습니다.");
          navigate("/signin");
        }
      })
      .catch((e) => {
        console.log(e);
        alert("토큰 만료, 다시 로그인 해주시기 바랍니다.");
      });
  }, []);
  return (
    <div className="sm:px-20 md:px-56 mx-2 py-5">
      <SearchInput />
      <div>
        <div className="sm:text-3xl text-xl font-bold mt-10 pb-5 border-b-2">
          나의 스터디
        </div>

        <div>
          {count === 0 ? (
            <div className="flex flex-col justify-center items-center">
              <div className="text-center sm:text-2xl text-xl mt-5 sm:w-1/2">
                내스터디가 존재하지 않습니다.
              </div>
              <div
                className="mt-5 sm:w-1/2 border-black border-2 text-center py-2 bg-mainColor rounded-lg shadow-xl hover:cursor-pointer"
                onClick={() => {
                  navigate("/");
                }}
              >
                스터디 신청하러 가기
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
              {myStudy.map(study => <GetMyStudy key={study.id} myStudy={study} />)
              }
            </div>

          )}
        </div>
      </div>
    </div>
  );
}
