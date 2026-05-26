import { useNavigate } from "react-router";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="h-screen flex flex-col justify-center items-center gap-10">
      <div>
        <h1 className="text-4xl font-bold">Trang chủ</h1>
      </div>
      <div className="flex gap-1">
        <button
          className="bg-btn-primary text-white px-4 py-2 rounded cursor-pointer"
          onClick={() => {
            navigate("/login");
          }}
        >
          Đăng nhập
        </button>
        <button
          className="bg-btn-primary text-white px-4 py-2 rounded cursor-pointer"
          onClick={() => {
            navigate("/dashboard");
          }}
        >
          Dashboard
        </button>
      </div>
    </div>
  );
};

export default Home;
