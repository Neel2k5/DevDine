import { useState } from "react";
import { useNavigate } from "react-router-dom";
const LoginPage = () => {
  const navigate = useNavigate();
  const [staffId, setStaffId] = useState("");
  const [staffPwd, setStaffPwd] = useState("");

  async function handleLogin() {
    setStaffId((p) => p.trim());
    setStaffPwd((p) => p.trim());
    //make api call
    const postPayload = {
      staff_id: staffId,
      staff_password: staffPwd,
    };
    const backendURI = `${import.meta.env.VITE_BACKEND_URI}/user/login`;
    try {
      const response = await fetch(backendURI, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(postPayload),
      });

      if (!response.ok) {
        const err = await response.json();
        alert("login failed:" + err);
        console.error("Login failed:", err);
        return;
      }
      alert("login sucess");
      navigate("/admin");
    } catch (error) {
      alert("Network error");
      console.error("Network error:", error);
    }
  }

  return (
    <div className="flex cursor-default h-screen bg-neutral-400 w-screen justify-center items-center">
      <div className="h-fit w-90 rounded-md bg-white shadow-2xl">
        <div className="text-md sm:text-xl font-edu flex justify-end p-5 pb-0 text-amber-600 font-semibold">
          DevDine
        </div>
        <div className="text-xl mb-8 sm:text-3xl  flex justify-end pt-0 p-5 font-bold italic">
          Staff Login
        </div>
        <input
          onChange={(e) => {
            setStaffId(e.target.value);
          }}
          value={staffId}
          placeholder="enter staff id..."
          className="bg-neutral-300 rounded-t-sm mb-2 p-2 mx-5 w-80 outline-amber-500"
        ></input>
        <input
          type="password"
          onChange={(e) => {
            setStaffPwd(e.target.value);
          }}
          value={staffPwd}
          placeholder="enter password..."
          className="rounded-b-sm bg-neutral-300  p-2 mx-5 w-80 outline-amber-500"
        ></input>
        <button
          onClick={handleLogin}
          className="rounded-md p-2 py-3 text-2xl mt-9 mb-6 mx-5 w-80 bg-amber-500 hover:bg-amber-600 font-bold text-white"
        >
          LOGIN
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
