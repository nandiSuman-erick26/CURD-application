import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Card, CardContent, TextField } from "@mui/material";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { toast } from "sonner";
import axios from "axios";
import API from "../api/apiInstance";
import { users } from "../api/apiEndPoint";

const SignUp = () => {
  // const [userName, setUserName] = useState(""); //Email-Id for login.
  // const [name, setName] = useState(""); //Valid Name for the Registree.
  // const [phoneNumber, setPhoneNumber] = useState(""); //Valid Phone Number for the Registree.
  // const [password, setPassword] = useState(""); // Password (encrypted using CryptoJS package).
  // const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const [registrationData, setRegistrationData] = useState({
    name: "",
    phoneNo: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState({});
  const [userList, setuserList] = useState([]);

  useEffect(() => {
    const userList = async () => {
      try {
        const res = await API.get(users);
        // console.log(res);
        setuserList(res.data);
      } catch (error) {
        toast(error.message);
      }
    };
    userList();
  }, []);
  console.log(userList);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegistrationData((prev) => ({ ...prev, [name]: value }));
    setError((prev) => ({ ...prev, [name]: "" }));
  };
  const registrationValidiation = () => {
    let newError = {};
    //name: Only Alphabates
    if (!registrationData.name.match(/^[A-Za-z\s]+$/)) {
      newError.name = "Name should be Alphabetical";
    }
    // Email : Email Formmat with @ and ".domain"
    if (!registrationData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newError.email = "Enter a valid Email";
    }
    //phone Number must be 10 digits.
    if (!registrationData.phoneNo.match(/^\d{10}$/)) {
      newError.phoneNo = "Phone Number should be 10 digits";
    }
    // Password: min 8 chars, at least 1 number and 1 letter (example norm)
    if (
      !registrationData.password.match(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/)
    ) {
      newError.password =
        "Password must be at least 8 characters and contain letters and numbers.";
    }
    if (registrationData.confirmPassword !== registrationData.password) {
      newError.confirmPassword =
        "Password does not match. Please Try again later.";
    }
    setError(newError);
    return Object.keys(newError).length === 0;
  };
  console.log(error);
 const exsistingEmail = userList.find((u)=>u.email === registrationData.email)
 console.log("ExistEmail",exsistingEmail);
 
  const handleSignUp = (e) => {
    e.preventDefault();
    if (registrationValidiation()) {
      console.log("data", registrationData);
      try {
        if (!exsistingEmail) {
          API.post(users, registrationData);
          toast("SignUp done! Please Login.");
          console.log(userList)
          setRegistrationData({
            name: "",
            phoneNo: "",
            email: "",
            password: "",
            confirmPassword: "",
          });
          navigate("/login");
        } else {
          toast("Already Register! Please Login.");
        }
      } catch (error) {
        toast.error(error.message);
      }
    }
  };
  return (
    <>
      {" "}
      <Box
        component="section"
        sx={{
          background: "#9da2bc91",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          m: "0",
        }}
      >
        <Card sx={{ width: 400, p: 3, boxShadow: "2px 4px 8px #8a8a8aff" }}>
          <CardContent>
            <Typography
              gutterBottom
              variant="p"
              component="div"
              textAlign="center"
              fontSize={30}
              fontWeight={800}
              color="#000000ff"
            >
              SignUp
            </Typography>
            <form
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginBottom: "10px",
              }}
              onSubmit={handleSignUp}
            >
              <TextField
                id="outlined-basic"
                type="text"
                label="Name"
                variant="outlined"
                name="name"
                onChange={handleChange}
                helperText={error.name}
                error={error.name}
              />
              <TextField
                id="outlined-basic"
                type="email"
                label="Email"
                variant="outlined"
                name="email"
                onChange={handleChange}
                helperText={error.email}
                error={error.email}
              />
              <TextField
                id="outlined-basic"
                type="number"
                label="Phone Number"
                variant="outlined"
                name="phoneNo"
                onChange={handleChange}
                helperText={error.phoneNo}
                error={error.phoneNo}
              />
              <TextField
                id="outlined-basic"
                type="password"
                label="Password"
                variant="outlined"
                name="password"
                onChange={handleChange}
                helperText={error.password}
                error={error.password}
              />
              <TextField
                id="outlined-basic"
                type="text"
                label="Confirm Password"
                variant="outlined"
                name="confirmPassword"
                onChange={handleChange}
                helperText={error.confirmPassword}
                error={error.confirmPassword}
              />
              <Button type="submit" variant="contained">
                SignUp
              </Button>
            </form>
            <Typography
              gutterBottom
              variant="p"
              component="div"
              textAlign="center"
            >
              Already SignUp?
              <span
                style={{
                  color: "#3b82f6",
                  textDecoration: "none",
                  cursor: "pointer",
                }}
                onClick={() => navigate("/login")}
              >
                <a>Login</a>
              </span>
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </>
  );
};

export default SignUp;
