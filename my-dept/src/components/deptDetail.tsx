import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { deptApi } from "../api/axiosInstance";
import type { Dept } from "../types/Dept";
import "./deptDetail.css";

const DeptDetail: React.FC = () => {
    const { deptno } = useParams<{ deptno: string }>();
    const navigate = useNavigate();
 const [dept, setDept] = useState<Dept | null>(null);

 useEffect(() => {
  if (deptno) {
    deptApi.getDetail(Number(deptno))
      .then((res) => setDept(res.data))
      .catch(console.error);
  }
}, [deptno]);

const handleUpdate = async () => {
    if(!dept) return;

    if(!dept.dname.trim()) {
return alert("부서명이 비어있습니다.");
    }
    await deptApi.update(Number(deptno), dept);
    alert("수정 완료");
    navigate("/");
};

const handleDelete = async () => {
    if(!window.confirm("정말로 삭제하시겠습니까?")) return;
    await deptApi.delete(Number(deptno));
    alert("삭제 완료");
    navigate("/");
};

if (!dept) return <div className="detail-page">Loading...</div>;

return (
    <div  className="detail-page">
<div className="detail-card">
    <h2>부서 상세 정보</h2>

    <div className="form-group">
        <label>부서번호</label>
        <input
            className="input-field"
            value={dept.deptno}
            disabled
        />
        </div>

    <div className="form-group">
        <label>부서명</label>
        <input
            className="input-field"
            value={dept.dname}
            onChange={(e) => setDept({ ...dept, dname: e.target.value })}
        />
        </div>

    <div className="form-group">
        <label>지역</label>
        <input
            className="input-field"
            value={dept.loc}
            onChange={(e) => setDept({ ...dept, loc: e.target.value })}
        />
        </div>

    <div className="btn-area">
        <button className="btn-write" onClick={handleUpdate}>수정 완료</button>
        <button className="btn-delete" onClick={handleDelete}>삭제하기</button>
        <button className="btn-cancel" onClick={() => navigate("/")}>목록으로</button>
        </div>
    </div>
    </div>
)
}

export default DeptDetail;
