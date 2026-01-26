

// import React from "react";
// import logo from "../../assets/logo.png"; // Make sure logo.png is inside src/assets/

// function Header() {
//   const menuItems = ["Home", "Services", "About", "SignUp", "Login"];

//   return (
//     <header
//       style={{
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         padding: "15px 30px",
//         backgroundColor: "#44329E", // Project header color
//         color: "white",
//         boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
//         borderRadius: "15px",
//         margin: "2px"
//       }}
//     >
//       {/* Logo + Name on the left */}
//       <div style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
//         <img
//           src={logo}
//           alt="CalmSpace Logo"
//           style={{ width: "40px", height: "40px", marginRight: "10px" }}
//         />
//         <span style={{ fontSize: "24px", fontWeight: "bold" }}>CalmSpace</span>
//       </div>

//       {/* Menu on the right */}
//       <nav>
//         <ul
//           style={{
//             display: "flex",
//             listStyle: "none",
//             margin: 0,
//             padding: 0,
//             gap: "20px",
//           }}
//         >
//           {menuItems.map((item) => (
//             <li key={item}>
//               <button
//                 style={{
//                   background: "none",
//                   border: "none",
//                   color: "white",
//                   cursor: "pointer",
//                   fontSize: "16px",
//                   fontWeight: "500",
//                   padding: "8px 12px",
//                   borderRadius: "5px",
//                   transition: "0.3s",
//                 }}
//                 onMouseEnter={(e) =>
//                   (e.target.style.background = "rgba(255,255,255,0.2)")
//                 }
//                 onMouseLeave={(e) => (e.target.style.background = "none")}
//                 onClick={() => alert(`${item} clicked`)}
//               >
//                 {item}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </nav>
//     </header>
//   );
// }

// export default Header;


import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

function Header() {
  const navigate = useNavigate();
  const menuItems = ["Home", "Services", "About", "SignUp", "Login"];

  const handleNavigation = (item) => {
    if (item === "Home") navigate("/");
    if (item === "SignUp") navigate("/register");
    if (item === "Login") navigate("/login");
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: "#44329E",
        color: "white",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
        borderRadius: "15px",
        margin: "2px",
      }}
    >
      {/* Logo */}
      <div
        style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        <img
          src={logo}
          alt="CalmSpace Logo"
          style={{ width: "40px", height: "40px", marginRight: "10px" }}
        />
        <span style={{ fontSize: "24px", fontWeight: "bold" }}>
          CalmSpace
        </span>
      </div>

      {/* Menu */}
      <nav>
        <ul
          style={{
            display: "flex",
            listStyle: "none",
            margin: 0,
            padding: 0,
            gap: "20px",
          }}
        >
          {menuItems.map((item) => (
            <li key={item}>
              <button
                style={{
                  background: "none",
                  border: "none",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "500",
                  padding: "8px 12px",
                  borderRadius: "5px",
                  transition: "0.3s",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.background = "rgba(255,255,255,0.2)")
                }
                onMouseLeave={(e) =>
                  (e.target.style.background = "none")
                }
                onClick={() => handleNavigation(item)}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
