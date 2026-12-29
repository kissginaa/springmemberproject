import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { deptApi } from "../api/axiosInstance";
import type { Dept } from "../types/Dept";
import "./deptList.css";

const DeptList: React.FC = () => {
  const [list, setList] = useState<Dept[]>([]);

  useEffect(() => {
    deptApi.getList().then((res) => setList(res.data)).catch(console.error);
  }, []);

  return (
<div className="list-container">
    <h2 className="list-title">부서 목록</h2>
    <table className="board-table">
        <thead>
        <tr>
<th style={{ width: "20%" }}>부서번호</th>
<th style={{ width: "40%" }}>부서명</th>
<th style={{ width: "40%" }}>지역</th>
        </tr>
        </thead>
        <tbody>
        {list.length > 0 ? (
            list.map((dept) => (
              <tr key={dept.deptno}>
<td>{dept.deptno}</td>
<td style={{textAlign: "left"}}>
  <Link className="title-link" to={`/dept/${dept.deptno}`}>
    {dept.dname}
  </Link>
</td>
<td>{dept.loc}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3} style={{ textAlign: "center" }}>
                등록된 부서가 없습니다.
              </td>
            </tr>
          )}
        </tbody>
        </table>

        <div className="btn-area">
            <Link to="/dept/write">
                <button className="btn-write">부서 등록</button>
            </Link>
        </div>
</div>
  )
}

export default DeptList;
