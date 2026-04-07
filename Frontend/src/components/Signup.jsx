import { useState } from "react";

export default function Signup() {
       
   const [formData, setFormData] = useState({
        username: "",
       email: "",
       password: "",
     });
     const handleInput=(e)=>{
       setFormData((prev)=>({
           ...prev,
          [e.target.name] : e.target.value,
        }));
      }
  
       console.log(formData);
      const handleSubmit=(e)=>{
          e.preventDefault();
          
      }
      
  return(
    <div>
       <a href="/" className="absolute top-4 left-4 text-gray-500 hover:text-gray-700">
        &larr; Back to Home
      </a>
       <form  onSubmit={handleSubmit} className="flex items-center justify-center h-screen">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-1/2 h-120 border p-6 flex flex-col items-center justify-center">

        <h1 className="text-3xl text-center ">Signup</h1>

        <label className="label">Username</label>
        <input type="text" className="input" placeholder="Username" name="username" value={formData.username} onChange={(e)=>handleInput(e)} required/>

        <label className="label">Email</label>
        <input type="email" className="input" placeholder="Email" name="email" value={formData.email} onChange={(e)=>handleInput(e)} required/>

        <label className="label">Password</label>
        <input type="password" className="input" placeholder="Password" name="password" value={formData.password} onChange={(e)=>handleInput(e)} required/>

        <button type="submit" className="btn btn-neutral mt-4 ">Signup</button>

        <a href="/login" className="text-sm mt-2 text-blue-500 hover:underline">
          Already have an account? <span className="text-green-300">Login</span>
        </a>
      </fieldset>
        </form>
    </div>
  )
}
