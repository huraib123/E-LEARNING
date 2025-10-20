import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

 

export default function SignUp() {
  
  const [data, setdata] = useState({
    email:"",
    password:"",
    fullname:"",
    phonenumber:null,
    role:""
  });

  const [error, setError] = useState("");

  

  const navigate = useNavigate();
  const handleChange=(e)=>{
    setdata({...data,[e.target.name]:e.target.value
    })
  }

  const handleSubmit = async(e) => {
    e.preventDefault();

    try{
        const response =await axios.post("http://localhost:8080/api/auth/signup", data)
        if(response.status===200||response.status===201){
            alert("sign up successfull!OTP Sent to your email")
            navigate("/otppage")
        }

    }
    catch(err){
         if (err.response && err.response.data) {
        setError(err.response.data.message || "SignUp failed.");
      } else {
        setError("Server error. Please try again.");
      }
    }
    

    // Reset fields
    setdata({
        email:"",
        password:"",
        fullname:"",
        phonenumber:null,
        role:""
    });

    
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-left">
          <h2 className="logo">📘 E-Learning</h2>
          <h1 className="signup-title">Sign Up</h1>
          <form onSubmit={handleSubmit} className="signup-form">
            <input
              type="text"
              name="fullname"
              placeholder="Enter your name"
              value={data.fullname}
              onChange={handleChange}
              required
            />
         
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={data.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={data.password}
              onChange={handleChange}
              required
            />
               <input
              type="text"
              name="role"
              placeholder="Role"
              value={data.role}
              onChange={handleChange}
              required
            />
            <button type="submit" className="signup-btn">
              Sign Up
            </button>
            <p className="login-text">
              Already have an account? <a href="/login">Log In</a>
            </p>
          </form>
        </div>

        <div className="signup-right">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
            alt="E-learning signup illustration"
            className="signup-img"
          />
        </div>
      </div>
    </div>
    // <div className="signup-container my-2">
    //   <div className="signup-card">
    //     <h2>Create New Account</h2>
    //     <form onSubmit={handleSubmit}>
          

    //       <label>email</label>
    //       <input
    //       name="email"
    //         type="text"
    //         placeholder="Enter your email"
    //         value={data.email}
    //         onChange={handlechange}
    //         required
    //       />

    //       <label>Password</label>
    //       <input
    //       name="password"
    //         type="password"
    //         placeholder="Create a password"
    //         value={data.password}
    //         onChange={handlechange}
    //         required
    //       />
    //       <label>Fullname</label>
    //       <input
    //       name="fullname"
    //         type="text"
    //         placeholder="Enter your fullname"
    //         value={data.fullname}
    //         onChange={handlechange}
    //         required
    //       />
    //       <label>phonenumber</label>
    //       <input
    //       name="phonenumber"
    //         type="text"
    //         placeholder="Enter your contact"
    //         value={data.phonenumber}
    //         onChange={handlechange}
    //         required
    //       />
    //       <label>Role</label>
    //       <input
    //       name="role"
    //         type="text"
    //         placeholder="Enter your role"
    //         value={data.role}
    //         onChange={handlechange}
    //         required
    //       />

    //       <button type="submit">Sign Up</button>
    //     </form>
    //     {/* <p>
    //       Already have an account?{" "}
    //       <span className="login-link" onClick={() => navigate("/login")}>
    //         Login here
    //       </span>
    //     </p> */}
    //   </div>
    // </div>
  );
}
