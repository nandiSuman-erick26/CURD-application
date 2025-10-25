import { Card, CardContent, TextField } from "@mui/material";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardActions from "@mui/material/CardActions";
import React, { useEffect, useState } from "react";
import { blueGrey } from "@mui/material/colors";
import Box from "@mui/material/Box";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import API from "../api/apiInstance";
import { users } from "../api/apiEndPoint";
import Cookies from "js-cookie";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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

  const exsistingEmail = userList.find((u) => u.email === formData.email);
  console.log("ExistEmail", exsistingEmail);

  const exisistinPassword = userList.find(
    (u) => u.password === formData.password
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    let newError = {};
    if (!formData.email) {
      // setError("email is required");
      newError.email = "A vailid Email is required";
    }
    if (!formData.password) {
      // setError("Password is required");
      newError.password = "Password is required.";
    }
    setError(newError);
    return Object.keys(newError).length === 0;
  };
  console.log("E", error);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      if (exsistingEmail) {
        console.log("submitted", exsistingEmail);
        if (exisistinPassword) {
          toast("Login Succesfull!");
          const token = Math.random().toString(36).substring(2, 12);
          console.log("TOKEN", token);
          Cookies.set("token", token, {
            expires: 1,
          });
          setFormData({
            email: "",
            password: "",
          });
          navigate("/admin/products");
        } else {
          toast("Please Check your Password!");
        }
      } else {
        toast("Please Singup first.");
      }
      // console.log("data", formData);
    }
  };
  return (
    <>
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
              Login
            </Typography>
            <form
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginBottom: "10px",
              }}
              onSubmit={handleSubmit}
            >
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
                type="password"
                label="Password"
                variant="outlined"
                name="password"
                onChange={handleChange}
                helperText={error.password}
                error={error.password}
              />
              <Button type="submit" variant="contained">
                Login
              </Button>
            </form>
            <Typography
              gutterBottom
              variant="p"
              component="div"
              textAlign="center"
            >
              Didn't SignUp yet?
              <span
                style={{
                  color: "#3b82f6",
                  textDecoration: "none",
                  cursor: "pointer",
                }}
                onClick={() => navigate("/signUp")}
              >
                <a>SignUp</a>
              </span>
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </>
  );
};

export default Login;
