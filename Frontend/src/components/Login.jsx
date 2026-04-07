import { useState } from "react";

export function Login() {
   
   const [formData, setFormData] = useState({
     email: "",
     password: "",
   });
   const handleInput=(e)=>{
     setFormData((prev)=>({
         ...prev,
        [e.target.name] : e.target.value,
      }));
     }

      const handleSubmit=(e)=>{
          e.preventDefault();
          console.log("Form submitted:");
      }

  return (
    <div className="flex items-center justify-center h-screen">
      <a href="/" className="absolute top-4 left-4 text-gray-500 hover:text-gray-700">
        &larr; Back to Home
      </a>
      <form onSubmit={handleSubmit} className="fieldset bg-base-200 border-base-300 rounded-box w-1/2 h-1/2 border p-6 flex flex-col items-center justify-center">
        <h1 className="text-3xl text-center ">Login</h1>

        <label className="label mt-4" >Email</label>
        <input type="email" className="input" placeholder="Email" name="email" value={formData.email} onChange={(e)=>handleInput(e)} required/>

        <label className="label">Password</label>
        <input type="password" className="input" placeholder="Password" name="password" value={formData.password} onChange={(e)=>handleInput(e)} required/>

        <button type="submit" className="btn btn-neutral mt-4">Login</button>
        <a href="/signup" className="text-sm mt-2 text-blue-500 hover:underline">
          Don't have an account? <span className="text-green-300">Signup</span>
        </a>
      </form>
    </div>
  );
}
