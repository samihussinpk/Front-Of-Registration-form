import React, { useState } from "react";
import { Button, Checkbox, Label, TextInput,} from "flowbite-react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import Toast from "sweetalert2"; // ✅ import SweetAlert2


const Login = () => {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const navigate = useNavigate()

  const handleSubmit = (e) =>{
    e.preventDefault()
    axios.post('http://localhost:3001/login',{email,password})
    .then(result =>{console.log(result);
      if(result.data === "correct password"){
        Toast.fire({
            icon: "success",
            text:"Home page",
            title: "Signed in successfully"
          }).then((result) =>{
            console.log(result);
            navigate('/home')
          })
      }
      else{
        Toast.fire({
            icon: "error",
            title: "Incorrect Password",
            confirmButtonColor: "#d33"
          })
      }
    })
    .catch(err => console.log(err))
  }
  return (
    <div>
      <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-4 mx-auto w-[30%] h-auto border-[3.5px] border-[#b04115] bg-[#fddccf] rounded-2xl p-3 m-16">
        <h1 className="text-center text-2xl font-semibold text-[#822e0d]">Log In</h1>
        <div>
          <div className="mb-2 block">
            <Label htmlFor="email1" className="text-[#b04115] text-[1.2rem]">Email</Label>
          </div>
          <TextInput
            id="email1"
            type="email"
            placeholder="user@gmail.com"
            required
            name="email"
            onChange={(e) => setEmail(e.target.value)}
            onFocus={(e) => e.target.style.backgroundColor = '#EDEDFF'} //to fill color inside name field
            onBlur={(e) => e.target.style.backgroundColor = '#F9FAFB'} //to fill color inside name field
          />
        </div>
        <div>
          <div className="mb-2 block">
            <Label htmlFor="password1" className="text-[#b04115] text-[1.2rem]">Password</Label>
          </div>
          <TextInput id="password1" type="password" required name="password" onChange={(e) => setPassword(e.target.value)}
            onFocus={(e) => e.target.style.backgroundColor = '#EDEDFF'} //to fill color inside name field
            onBlur={(e) => e.target.style.backgroundColor = '#F9FAFB'} //to fill color inside name field
          />
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="remember" />
          <Label htmlFor="remember" className="text-[#b04115]">Remember me</Label>
        </div>
        <Button type="submit" className="cursor-pointer bg-[#b04115] hover:bg-[#822e0d]">
          Log in
        </Button>
        <p className="text-[#1b3ab6]">Don't have an account</p>
        <NavLink to={"/"}>
          <Button type="submit" className="w-full cursor-pointer bg-[#b04115] hover:bg-[#822e0d]">
            Create a new account
          </Button>
        </NavLink>
      </form>
    </div>
  );
};

export default Login;
