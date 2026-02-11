// // import React from 'react'
// import React, { useState } from "react";



// export default function Login() {
// const [name, setName]=useState('')
// const [password, setPassword]=useState('')
// const [message, setMessage] = useState("");


//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Name:", name);
//     console.log("Password:", password);

//     if (name === "admin" && password === "1234") {
//       setMessage("Login Successful ✅");
//     } else {
//       setMessage("Wrong Credentials ❌");
//     }
    
//   };

//   return (
//     <div>
//          <form onSubmit={handleSubmit}>
//       <label>
//         Name:
//         <input type="text" 
//         value={name}
//           onChange={(e) => setName(e.target.value)}/>
//       </label> <br />
//       <label>
//         Password:
//         <input type="text"
//         value={password}
//           onChange={(e) => setPassword(e.target.value)} />
//       </label>

//       <button type="submit">Submit</button>
//     </form>
//         {message ? <p>{message}</p> : null}

//     </div> 
//   )
// }
