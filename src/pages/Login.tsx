import { useNavigate } from "react-router";
import { useState } from "react";

const Login = () => {
    const navigate = useNavigate();
    // const location = useLocation();
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Xử lý logic đăng nhập tại đây
        if (username === "admin" && password === "123") {
            navigate("/dashboard", { state: { username } });
        }
        else {
            alert("Sai tên đăng nhập hoặc mật khẩu");
        }
    };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-200">
      <form
        action=""
        className="flex flex-col bg-white p-20 rounded-lg w-100 justify-center items-center gap-5 relative"
        onSubmit={handleSubmit}
      >
        <h1 onClick={() => navigate("/")} className="text-blue-500 cursor-pointer absolute top-5 left-8 hover:underline">
          Quay lại
        </h1>
        <h1 className="font-bold text-xl">Đăng nhập</h1>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col">
            <label htmlFor="username">Tên đăng nhập</label>
            <input
              id="username"
              type="text"
              placeholder="Username"
              className="border p-2"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="password">Mật khẩu</label>
            <input
              id="password"
              type="password"
              placeholder="Password"
              className="border p-2"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-600"
        >
          Đăng nhập
        </button>
      </form>
    </div>
  );
};

export default Login;
