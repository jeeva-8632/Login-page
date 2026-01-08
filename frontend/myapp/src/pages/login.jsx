// import { useState } from "react";
// import api from "../services/api.js";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const navigate=useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     console.log("Login pressed");

//     try {
//       const res = await api.post("/auth/login", {
//         email,
//         password,
//       });
//       console.log(res.data);

//       localStorage.setItem("token", res.data.token);
//       alert("Login successful");

//       navigate("/"); // redirect after login

//     } catch (err) {
//     console.log(err);
//     alert(err.response?.data?.msg || "Something went wrong");
//   }
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
//       <div className="card p-4 shadow-lg" style={{ width: "400px" }}>
//         <h3 className="text-center mb-3">Login</h3>

//         <form onSubmit={handleLogin}>
//           <div className="mb-3">
//             <label className="form-label">Email Address</label>
//             <input
//               type="email"
//               className="form-control"
//               placeholder="name@example.com"
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Password</label>
//             <input
//               type="password"
//               className="form-control"
//               placeholder="Enter password"
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>

//           <button className="btn btn-primary w-100" type="submit">
//             Login
//           </button>

//           <p className="text-center mt-3">
//             New user? <a href="/signup">Create an account</a>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Login;

import { useState } from "react";
import api from "../services/api.js";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      alert("Login successful");

      navigate("/dashboard"); // ✅ redirect to dashboard

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Something went wrong");
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ height: "100vh" }}
    >
      <div className="card p-4 shadow-lg" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">Login</h3>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary w-100" type="submit">
            Login
          </button>

          <p className="text-center mt-3">
            New user? <Link to="/signup">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
