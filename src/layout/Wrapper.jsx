import React from "react";
import NavBar from "./NavBar";
import SideBar from "./Sidebar";
import { Outlet } from "react-router-dom";
import { Box, Container } from "@mui/material";
// import { Children } from 'react'

const Wrapper = () => {
  return (
    <Container maxWidth="xxl">
     <Box sx={{width:"84%", height:"15%", background:"#5e5e5e"}}>
       <NavBar  />
     </Box>
      <Box sx={{display:"flex", flexDirection:"row",justifyContent:"space-between",width:"100%"}}>
        <Box sx={{width:"18%", height:"100vh"}}>
          <SideBar />
        </Box>
        <Box sx={{width:"82%", height:"100vh"}}>
          <Outlet />
        </Box>
      </Box>  
    </Container>
    // <div style={{ width: "100%" }}>
    //   <NavBar />
    //   <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
    //     <div>
    //       <SideBar />
    //     </div>
    //     <div
    //       style={{
    //         position: "absolute",
    //         backgroundColor: "#d0d0d0ff",
    //         top: "50px",
    //         left: "14%",
    //         width: "86%",
    //         height: "100vh",
    //         zIndex: "-2",
    //         color: "#000000ff",
    //         textAlign: "center",
    //         alignContent: "center",
    //       }}
    //     >
    //       <Outlet />
    //     </div>
    //   </div>
    // </div>
  );
};

export default Wrapper;
