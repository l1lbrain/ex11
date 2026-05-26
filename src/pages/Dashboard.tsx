import { useLocation, useNavigate } from "react-router";

interface LocationState {
  username: string;
}

const DashBoard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState;
  const username = state?.username;

  return (
    <div className="h-screen ">
      {username ? (
        <div className="h-full flex flex-col items-center justify-center gap-10">
          <h1 className="text-4xl font-bold">Xin chào {username}!</h1>
          <button
            className="bg-btn-primary text-white px-4 py-2 rounded cursor-pointer"
            onClick={() => navigate("/")}
          >
            Trang chủ
          </button>
        </div>
      ) : (
        <div className="h-full flex flex-col items-center justify-center gap-10">
          <h1 className="text-4xl font-bold">Bạn chưa đăng nhập!</h1>
          <button
            className="bg-btn-primary text-white px-4 py-2 rounded cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Đăng nhập
          </button>
        </div>
      )}
    </div>
  );
};

export default DashBoard;
