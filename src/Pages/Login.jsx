import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { PostLogin } from "../Service";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  console.log(username, password);

  const handleSignIn = async () => {
    try {
      const data = await PostLogin({ username, password });
      localStorage.setItem("token", data.data.token);
      console.log(data);
      toast.success("Login succesfully");
      navigate("/");
      setInterval(() => window.location.reload(), [1500])
    } catch (err) {
      toast.error('Username or password is wrong');
    }
  };

  return (
    <div className="wrapper flex items-center flex-col w-full !mx-auto">
      <h1 className='text-4xl font-["Cormorant_Garamond"]'>Login</h1>
      <div className="w-full md:w-[480px]">
        <div className="bg-white p-6 w-full">
          <div>
            <div className="pt-4">
              <div className="w-full">
                <label htmlFor="username" className="uppercase text-sm">
                  Username
                </label>
                <div className="w-full h-11 px-5 mt-1 border border-[#0000001A] flex items-center">
                  <input
                    onChange={(e) => setUsername(e.target.value)}
                    type="text"
                    name="username"
                    className="outline-none text-sm w-full md:text-base"
                    placeholder="Username"
                  />
                </div>
              </div>
            </div>
            <div className="pt-4">
              <div className="w-full">
                <label htmlFor="password" className="uppercase text-sm">
                  Password
                </label>
                <div className="w-full h-11 px-5 mt-1 border border-[#0000001A] flex items-center">
                  <input
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    name="password"
                    className="outline-none text-sm w-full md:text-base"
                    placeholder="Password"
                  />
                </div>
              </div>
            </div>
            <button
              onClick={handleSignIn}
              className="uppercase mt-4 text-sm bg-black hover:bg-white text-white hover:text-black w-full h-11 flex items-center justify-center rounded-md hover:border border-black duration-200 cursor-pointer"
            >
              Sign in
            </button>
            <div>
              <div className="mt-5 pt-3 border-t border-[#0000003A] w-full text-center flex flex-col text-2xl">
                <span className="font-[Cormorant_Garamond]">
                  Don't have an account?
                </span>
              </div>
              <Link to="/register">
                <button className="uppercase mt-4 text-sm bg-black hover:bg-white text-white hover:text-black w-full h-11 flex items-center justify-center rounded-md hover:border border-black duration-200 cursor-pointer">
                  Create new account
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
