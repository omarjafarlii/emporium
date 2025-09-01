import React, { useState } from 'react'
import { Link } from 'react-router'
import { PostRegister } from '../Service'

const Register = () => {

  

  const [name, setName] = useState("")
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [gender, setGender] = useState("")
  const [password, setPassword] = useState("")
  const [repeatPassword, setRepeatPassword] = useState("")

  const handleSignUp = async() => {
    const data = await PostRegister({name, username, email, phone, gender, password, repeatPassword})
  }

  return (
    <div className="wrapper flex items-center flex-col w-full !mx-auto">
      <h1 className='text-4xl font-["Cormorant_Garamond"]'>Signup</h1>
      <div className="w-full md:w-[540px]">
        <div className="bg-white p-6 w-full">
          <div>
            <div className="pt-4">
              <div className="w-full">
                <label htmlFor="name" className="uppercase text-sm">
                  Name
                </label>
                <div className="w-full h-11 px-5 mt-1 border border-[#0000001A] flex items-center">
                  <input
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    name="name"
                    className="outline-none text-sm w-full md:text-base"
                    placeholder="Name"
                  />
                </div>
              </div>
            </div>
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
                <label htmlFor="email" className="uppercase text-sm">
                  Email
                </label>
                <div className="w-full h-11 px-5 mt-1 border border-[#0000001A] flex items-center">
                  <input
                    onChange={(e) => setEmail(e.target.value)}
                    type="text"
                    name="email"
                    className="outline-none text-sm w-full md:text-base"
                    placeholder="Email"
                  />
                </div>
              </div>
            </div>
            <div className="pt-4">
              <div className="w-full">
                <label htmlFor="phone" className="uppercase text-sm">
                  Mobile Number
                </label>
                <div className="w-full h-11 px-5 mt-1 border border-[#0000001A] flex items-center">
                  <input
                    onChange={(e) => setPhone(e.target.value)}
                    type="text"
                    name="phone"
                    className="outline-none text-sm w-full md:text-base"
                    placeholder="Mobile Number"
                  />
                </div>
              </div>
            </div>
            <div className="pt-4">
              <div className="w-full">
                <label htmlFor="gender" className="uppercase text-sm">
                  Gender
                </label>
                <div className="w-full px-5 mt-1 border border-[#0000001A] flex items-center">
                  <select onChange={(e) => setGender(e.target.value)} name="gender" id="gender" className='w-full h-11 cursor-pointer focus:outline-0'>
                    <option value="">Select Gender</option>
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="GAY">Gay</option>
                    <option value="TRANS">Trans</option>
                    <option value="OTHER">Other</option>
                  </select>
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
            <div className="pt-4">
              <div className="w-full">
                <label htmlFor="repeatpassword" className="uppercase text-sm">
                  Password
                </label>
                <div className="w-full h-11 px-5 mt-1 border border-[#0000001A] flex items-center">
                  <input
                    onChange={(e) => setRepeatPassword(e.target.value)}
                    type="password"
                    name="repeatpassword"
                    className="outline-none text-sm w-full md:text-base"
                    placeholder="Repeat Password"
                  />
                </div>
              </div>
            </div>
            <button
              onClick={handleSignUp}
              className="uppercase mt-4 text-sm bg-black hover:bg-white text-white hover:text-black w-full h-11 flex items-center justify-center rounded-md hover:border border-black duration-200 cursor-pointer"
            >
              Register
            </button>
            <div>
              <div className="mt-5 pt-3 border-t border-[#0000003A] w-full text-center flex flex-col text-xl">
                <span className="font-[Cormorant_Garamond] py-5 !text-left">
                  Already have an account?
                </span>
              </div>
              <Link to="/login">
                <button className="uppercase mt-4 text-sm bg-black hover:bg-white text-white hover:text-black w-full h-11 flex items-center justify-center rounded-md hover:border border-black duration-200 cursor-pointer">
                  Sign in
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register