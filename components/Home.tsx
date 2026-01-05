import "../src/styles.css"
import { IoLockClosedOutline } from "react-icons/io5";
import { FaFemale, FaMale, FaRegUser } from "react-icons/fa";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";
export function Home() {
  const[active,setActive]=useState(false);
  return (
    <>
      <div className="flex flex-row justify-between mt-3 w-3xl items-center h-xl mx-auto " >
        <div className="flex flex-col ">
          <h2 className="text-2xl font-weight-700 mt-3">Messages</h2>
            <span className='text-[14px]'>@mock user</span>
        </div>
          <div className='gap-4 flex  mt-3'>
              <button onClick={()=>setActive(!active)}className="rounded-md px-6 py-4 fuchia text-white">Chat Now</button>
                <button className="rounded-md px-6 py-4 bg-black text-white"><IoLockClosedOutline/>Claim Profile</button>
                <button className="rounded-md px-6 py-4 bg-black text-white"><IoLockClosedOutline/>Video Chat</button>
          </div>
      </div>
      <section>
        <div className="w-3xl mx-auto flex items-center flex-start flex-row  gap-3 ">
            <FaRegUser text-2xl/>
            <div className="fuchia rounded-md py-2 px-2 text-white">
                <p>3097</p>
            </div>
            <h2>Online Users</h2>
        </div>
        <p className="ml-[300px]">3097 people online right now. Click "Chat Now" to start chatting!</p>
    </section>
    {
      active ?(

      <div className="w-1/3 flex flex-col justify-content-center modal items-center items-center">
        <h1  className="text-2xl">Start Chat</h1>
        <p className="text-gray-400">Use filters to find your ideal chat partner.</p>
        <span>Gender</span>
        <div className="w-[400px] flex justify-around  h-[20px]">
          <div className="w-1/4 flex genders items-center border  border-2 jsutify-center  px-4 py-8  rounded-lg "><FaMale/></div>
          <div className="w-1/4 flex genders items-center border  border-2 justify-center  px-4 py-8  rounded-lg "><FaFemale/></div>
          <div className="w-1/4 flex genders items-center border  border-2 justify-center  px-4 py-8  rounded-lg "><FaRegUser/></div>
        </div>
        <div className="gap-4 flex-start mt-19 flex">
           <p className="text-gray-400">Intersests:</p>
           <div className="px-2 rounded-lg items py-2 items bg-black text-white inline-block">Music</div>
           <div className="px-2 rounded-lg items py-2 items  bg-black text-white inline-block">Travel</div>
           <div className="px-2 rounded-lg items py-2  items bg-black text-white inline-block">Movie</div>
        </div>
        <button className="fuchia w-full rounded-xl flex justify-center items-center text-white gap-2 py-4  mt-9"><FaSearch/>Online Arkadas Bul</button>
      </div>
      ):null
    }
    </>
  )
}
