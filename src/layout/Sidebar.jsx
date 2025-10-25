import React from "react";
import {LeafyGreenIcon} from "lucide-react"
import sidebarList from "../utils/sidebarList";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const SideBar = () => {
  const navigate = useNavigate()
   const handleLogout = () => {
    Cookies.remove("token");
    navigate("/");
  };
  return (
    <div
      style={{
        position: "fixed",
        top: "0",
        left: "0",
        backgroundColor: "#ffffffff", // solid dark
        height: "100vh",
        width: "14%",
        // padding: "20px 10px",
        borderRight: "1px solid #c6c6c6ff",
        // boxShadow: "2px 0 10px rgba(0,0,0,0.3)",
        zIndex: "1",
        color: "black",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Logo / Title */}
      <div
        style={{
          display:"flex",justifyContent:"center",alignItems:"center",
          textAlign: "center",
          borderBottom: "1px solid #c6c6c66a",
          height: "100px",
        }}
      >
        <div style={{}}>
          <LeafyGreenIcon color="#57c430ff" size={42} />
        </div>
        <div>
          <h2 style={{fontFamily: "'Roboto', sans-serif", fontSize:"18px",color:"#000000ff", textShadow:"0 4px 8px #ccff00ff"}}>LeafLET.dev</h2>
        </div>
      </div>

      {/* Menu Items */}
      <nav style={{ flexGrow: 1 }}>
        <ul style={{ listStyle: "none", padding: "0", margin: "0" }}>
          {sidebarList.map(
            (item) => (
              <li
                key={item.id}
                style={{
                  margin: "15px",
                  padding: "2px 14px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  transition: "all 0.3s",
                  fontSize: "12px",
                  fontWeight:"550",
                  fontFamily: "'Roboto', sans-serif",
                  // textAlign:"center"
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.border = "1px solid #777777") &&
                  (e.currentTarget.style.boxShadow = "0 2px 6px #777777")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.border = "none") &&
                  (e.currentTarget.style.boxShadow = "none")
                }
              >
                <p>{item.name}</p>
              </li>
            )
          )}
        </ul>
      </nav>

      {/* logout section */}

        <button
        style={{
          position: "fixed",
          width:"10%",
          left:"28px",
          bottom: "50px",
          backgroundColor: "#1e1e1e",
          color: "white",
          border: "none",
          borderRadius: "5px",
          padding: "9px 16px",
          cursor: "pointer",
          fontWeight: "500",
          fontFamily: "'Roboto', sans-serif",
          boxShadow: "0 2px 6px grey",
          transition: "ease",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.backgroundColor = "#ffffffff") &&
          (e.currentTarget.style.color = "black") &&
          (e.currentTarget.style.border = "1px solid grey")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.backgroundColor = "#1e1e1e") &&
          (e.currentTarget.style.color = "white") &&
          (e.currentTarget.style.border = "none")
        }
        onClick={handleLogout}
      >
        Logout
      </button>

      {/* Footer / Profile
    <div style={{ textAlign: "center", fontSize: "14px", opacity: 0.8 }}>
      © 2025 MyApp
    </div> */}
    </div>
  );
};

export default SideBar;
