import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ListTableForm = ({ apiUrl, listName }) => {
  const [data, setData] = useState({ list: [], totalPages: 0, page: 0 });
  const navigate = useNavigate()
  useEffect(() => {
    const fetchData = async () => {
      const result = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/${apiUrl}`
      );
      console.log(result)
      setData({ ...result.data.result, list: result.data.result[listName] });
    };

    fetchData();
  }, [apiUrl, listName]);

  const handleClick = async (id) => {
    const result = await axios.get(
      `${process.env.REACT_APP_BASE_URL}/${apiUrl}/${id}`
    );
    navigate(`detail/${id}`)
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
          {data.list.map((item, index) => (
            <tr key={index} className="border-b border-black h-14">
              <td className="p-2 pl-5" onClick={() => handleClick(item.id)}>
                {item.title}
              </td>
              <td className="p-2 pl-16">{item.views}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListTableForm;
