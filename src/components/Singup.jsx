// import React, { useState } from "react";
// import { Button, Checkbox, Label, TextInput } from "flowbite-react";
// import { NavLink, useNavigate } from "react-router-dom";
// import axios from "axios";
// import globe from '../assets/pictures/3D Mesh Grid.png'

// const Singup = () => {
//   const [name, setName] = useState();
//   const [email, setEmail] = useState();
//   const [password, setPassword] = useState();
//   const navigate  = useNavigate()
  
  
//   //sending data from frontend to backend to save (post)
//   const handleSubmit = (e) => {
//     e.preventDefault()
//     axios.post('http://localhost:3001/register',{name, email, password})
//     .then(result =>{console.log(result)
//       navigate('/login')
//     })
//     .catch(err => console.log(err)
//     )
//   }
//   return (
//     <div className="flex">
//       <form onSubmit={handleSubmit} className="flex  flex-col gap-4 mx-auto w-[27%] h-auto border-[3.5px] border-[#1A56DB] rounded-2xl p-3 m-8 mr-36">
//         <h1 className="text-center text-[#1A56DB] text-2xl font-semibold">
//           Register
//         </h1>
//         <div>
//           <div className="mb-2 block">
//             <Label htmlFor="username" className="text-[#1A56DB]">
//               Your Name
//             </Label>
//           </div>
//           <TextInput
//             id="username"
//             type="text"
//             placeholder="Enter Your Name"
//             required
//             onChange={(e) => setName(e.target.value)}
//             name="name"
//             onFocus={(e) => e.target.style.backgroundColor = '#EDEDFF'} //to fill color inside name field
//             onBlur={(e) => e.target.style.backgroundColor = '#F9FAFB'} //to fill color inside name field

//           />
//         </div>
//         <div>
//           <div className="mb-2 block">
//             <Label htmlFor="email1" className="text-[#1A56DB]">
//               Your email
//             </Label>
//           </div>
//           <TextInput
//             id="email1"
//             type="email"
//             placeholder="user@gmail.com"
//             required
//             onChange={(e) => setEmail(e.target.value)}
//             name="email"
//             onFocus={(e) => e.target.style.backgroundColor = '#EDEDFF'} //to fill color inside name field
//             onBlur={(e) => e.target.style.backgroundColor = '#F9FAFB'} //to fill color inside name field
//           />
//         </div>
//         <div>
//           <div className="mb-2 block">
//             <Label htmlFor="password1" className="text-[#1A56DB]">
//               Your password
//             </Label>
//           </div>
//           <TextInput id="password1" name="password" type="password" required onChange={(e) =>setPassword(e.target.value)}
//             onFocus={(e) => e.target.style.backgroundColor = '#EDEDFF'} //to fill color inside name field
//             onBlur={(e) => e.target.style.backgroundColor = '#F9FAFB'} //to fill color inside name field
//             />
//         </div>
//         <div className="flex items-center gap-2">
//           <Checkbox id="remember" />
//           <Label htmlFor="remember" className="text-[#1A56DB]">
//             Remember me
//           </Label>
//         </div>
//         <Button type="submit" className="cursor-pointer ">
//           Create a new account
//         </Button>
//         <p className="text-[#dd1c1a]">Already Have an Account </p>
//         <NavLink to={"/login"}>
//           <Button type="submit" className="w-full cursor-pointer">
//             Log in
//           </Button>
//         </NavLink>
//       </form>
//       <div className="globe-container w-[30%] h-auto">
//             <img src={globe} alt="" className="w-[50%] mt-40 animate-ping ml-14 " />
//       </div>
//     </div>
//   );
// };

// export default Singup;

import React, { useState } from "react";
import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2"; // ✅ import SweetAlert2
import globe from "../assets/pictures/3D Mesh Grid.png";

const Singup = () => {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const navigate = useNavigate();

  // Sending data from frontend to backend (POST request)
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:3001/register", { name, email, password })
      .then((result) => {
        console.log(result);
        // ✅ Show success alert first
        Swal.fire({
          title: "Registered Successfully!",
          text: "You can now log in to your account.",
          icon: "success",
          confirmButtonColor: "#1A56DB",
          confirmButtonText: "Go to Login",
        }).then(() => {
          // ✅ Navigate after clicking OK
          navigate("/login");
        });
      })
      .catch((err) => {
        console.log(err);
        // ❌ Optional: show error message
        Swal.fire({
          title: "Registration Failed!",
          text: "Something went wrong. Please try again.",
          icon: "error",
          confirmButtonColor: "#d33",
        });
      });
  };

  return (
    <div className="flex">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 mx-auto w-[27%] h-auto border-[3.5px] border-[#133c93] rounded-2xl p-3 m-8 mr-36 bg-blue-200"
      >
        <h1 className="text-center text-[#133c93] text-2xl font-semibold">
          Register
        </h1>

        <div>
          <div className="mb-2 block">
            <Label htmlFor="username" className="text-[#133c93]">
              Your Name
            </Label>
          </div>
          <TextInput
            id="username"
            type="text"
            placeholder="Enter Your Name"
            required
            onChange={(e) => setName(e.target.value)}
            name="name"
            onFocus={(e) =>
              (e.target.style.backgroundColor = "#EDEDFF")
            }
            onBlur={(e) => (e.target.style.backgroundColor = "#F9FAFB")}
          />
        </div>

        <div>
          <div className="mb-2 block">
            <Label htmlFor="email1" className="text-[#133c93]">
              Your email
            </Label>
          </div>
          <TextInput
            id="email1"
            type="email"
            placeholder="user@gmail.com"
            required
            onChange={(e) => setEmail(e.target.value)}
            name="email"
            onFocus={(e) =>
              (e.target.style.backgroundColor = "#EDEDFF")
            }
            onBlur={(e) => (e.target.style.backgroundColor = "#F9FAFB")}
          />
        </div>

        <div>
          <div className="mb-2 block">
            <Label htmlFor="password1" className="text-[#133c93]]">
              Your password
            </Label>
          </div>
          <TextInput
            id="password1"
            name="password"
            type="password"
            required
            onChange={(e) => setPassword(e.target.value)}
            onFocus={(e) =>
              (e.target.style.backgroundColor = "#EDEDFF")
            }
            onBlur={(e) => (e.target.style.backgroundColor = "#F9FAFB")}
          />
        </div>

        <div className="flex items-center gap-2">
          <Checkbox id="remember" />
          <Label htmlFor="remember" className="text-[#133c93]">
            Remember me
          </Label>
        </div>

        <Button type="submit" className="cursor-pointer">
          Create a new account
        </Button>

        <p className="text-[#dd1c1a]">Already Have an Account</p>
        <NavLink to={"/login"}>
          <Button type="button" className="w-full cursor-pointer">
            Log in
          </Button>
        </NavLink>
      </form>

      <div className="globe-container w-[30%] h-auto">
        <img
          src={globe}
          alt=""
          className="w-[50%] mt-40 animate-ping ml-14"
        />
      </div>
    </div>
  );
};

export default Singup;
