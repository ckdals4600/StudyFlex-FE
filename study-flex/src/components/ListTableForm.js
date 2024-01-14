import { useEffect, useState } from "react";
import axios from "axios";

const ListTableForm = ({ apiUrl }) => {
  const [data, setData] = useState({ noticeList: [], totalPages: 0, page: 0 });

  useEffect(() => {
    const fetchData = async () => {
      const result = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/${apiUrl}`
      );
      setData(result.data.result);
    };

    fetchData();
  }, []);

  const handleClick = async (id) => {
    const result = await axios.get(
      `${process.env.REACT_APP_BASE_URL}/${apiUrl}/${id}`
    );
    alert(result.data.result.content);
  };

  return (
    <div className="border border-black my-10">
      <table className="w-full border-collapse space-y-2">
        <thead>
          <tr className="border-b border-black h-14">
            <th className="p-2">제목</th>
            <th className="p-2">조회수</th>
          </tr>
        </thead>
        <tbody>
          {data.noticeList.map((item, index) => (
            <tr key={index} className="border-b border-black h-14">
              <td className="p-2" onClick={() => handleClick(item.id)}>
                {item.title}
              </td>
              <td className="p-2">{item.views}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListTableForm;
