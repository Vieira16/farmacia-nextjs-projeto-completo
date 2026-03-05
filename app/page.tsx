"use client"

import {FaUser,FaEnvelope,FaLock,FaIdCard} from "react-icons/fa"

export default function Login(){

return(

<div className="flex h-screen">

<div className="w-1/2 flex flex-col items-center justify-center text-center">

<h1 className="text-5xl font-bold mb-6">Welcome Back!</h1>

<p className="text-lg mb-10 w-80">
Enter your personal details to use all features
</p>

<button className="border border-white px-10 py-3 rounded-lg">
Sign in
</button>

</div>

<div className="w-1/2 flex items-center justify-center">

<div className="w-[420px]">

<h2 className="text-3xl font-semibold mb-6">
Create your account
</h2>

<div className="flex items-center border border-white rounded-lg px-4 py-3 mb-4">
<FaUser className="mr-3"/>
<input className="bg-transparent outline-none w-full" placeholder="Username"/>
</div>

<div className="flex items-center border border-white rounded-lg px-4 py-3 mb-4">
<FaIdCard className="mr-3"/>
<input className="bg-transparent outline-none w-full" placeholder="CPF"/>
</div>

<div className="flex items-center border border-white rounded-lg px-4 py-3 mb-4">
<FaEnvelope className="mr-3"/>
<input className="bg-transparent outline-none w-full" placeholder="Email"/>
</div>

<div className="flex items-center border border-white rounded-lg px-4 py-3 mb-4">
<FaLock className="mr-3"/>
<input type="password" className="bg-transparent outline-none w-full" placeholder="Password"/>
</div>

<button className="w-full bg-blue-600 py-3 rounded-lg">
Create my account
</button>

</div>
</div>

</div>

)
}