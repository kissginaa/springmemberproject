import { useActionState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deptApi } from "../api/axiosInstance";
import "./deptWrite.css";

type WriteState = { success: boolean; error: string | null };

export default function DeptWrite() {
  const navigate = useNavigate();

  const [state, formAction, isPending] = useActionState<WriteState, FormData>(
    async (_prev, formData) => {
      try {
        const data = {
          deptno: Number(formData.get("deptno")),
          dname: formData.get("dname") as string,
          loc: formData.get("loc") as string,
        };
        await deptApi.insert(data);
        navigate("/");
        return { success: true, error: null };
      } catch (err) {
        console.error(err);
        return { success: false, error: "등록 중 오류 발생" };
      }
    },
    { success: false, error: null }
  );

  return (
    <div className="write-container">
      <h2 className="write-title">부서 등록</h2>

      <form action={formAction}>
        <div className="form-group">
          <label>부서번호</label>
          <input
            name="deptno"
            type="number"
            className="form-control"
            required
            min={0}
            placeholder="부서번호를 입력하세요."
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label>부서명</label>
          <input
            name="dname"
            className="form-control"
            required
            placeholder="부서명을 입력하세요."
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label>지역</label>
          <input
            name="loc"
            className="form-control"
            required
            placeholder="지역을 입력하세요."
            autoComplete="off"
          />
        </div>

        {state.error && <p className="error-msg">{state.error}</p>}

        <div className="btn-area">
          <button type="submit" className="btn-write" disabled={isPending}>
            {isPending ? "등록 중..." : "등록하기"}
          </button>
          <Link to="/">
            <button type="button" className="btn-cancel">목록으로</button>
          </Link>
        </div>
      </form>
    </div>
  );
}
