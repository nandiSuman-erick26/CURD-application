import {
  Box,
  Fab,
  Grid,
  MenuItem,
  Skeleton,
  TextField,
  Typography,
} from "@mui/material";
import Paper from "@mui/material/Paper";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import FormHelperText from "@mui/material/FormHelperText"; // Add import
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import API from "../../api/apiInstance";
import { admin } from "../../api/apiEndPoint";
import ListIcon from "@mui/icons-material/List";
import { useNavigate, useParams } from "react-router-dom";

const category = [
  {
    value: "vegun",
    label: "Vegun",
  },
  {
    value: "Veg",
    label: "Veg",
  },
  {
    value: "Non-veg",
    label: "Non-Veg",
  },
];

const AddProduct = () => {
  const { id } = useParams();
  console.log(id);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image: "",
    status: "",
  });
  // setFormData({
  //    name: "Suman",
  //   price: "",
  //   description: "",
  //   category: "",
  //   image: "",
  //   status: "",
  // })
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const productById = async () => {
      setLoading(true);
      try {
        const res = await API.get(`${admin.product}/${id}`);
        console.log(res);
        setFormData(res?.data);
        // setProductList(res.data);
      } catch (error) {
        toast(error.message);
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      productById();
    }
  }, [id]);
  // console.log(productList);

  const validate = () => {
    let newError = {};
    if (!formData.name) {
      newError.name = "Product Name is Required!";
    } else if (!/^[A-Za-z\s]+$/.test(formData.name.trim())) {
      newError.name = "Product Name must contain only alphabetic characters!";
    }
    if (!formData.description) {
      newError.description = "Please! Provide a Description for the product!";
    }
    if (!formData.price) {
      newError.price = "Enter a Price for the product!";
    } else if (
      isNaN(parseFloat(formData.price)) ||
      parseFloat(formData.price) <= 0
    ) {
      newError.price = "Price must be a valid positive number!";
    }
    if (!formData.category) {
      newError.category = "Category is Required!";
    }
    if (!formData.status) {
      newError.status = "Please select Publish or Draft!";
    }
    setError(newError);
    return Object.keys(newError).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError((prev) => ({ ...prev, [name]: "" }));
  };
  const handleImageUploads = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
    };
  };
  console.log(formData);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Data:-", formData);
      if (id) {
        try {
          API.put(`${admin.product}/${id}`, formData);
          toast("Product added Successfully!");
          // console.log(productList);
          navigate("/admin/products");
          setFormData({
            name: "",
            price: "",
            description: "",
            category: "",
            image: "",
            status: "",
          });
        } catch (error) {
          toast(error.message);
        }
      } else {
        try {
          API.post(admin.product, formData);
          toast("Product added Successfully!");
          // console.log(productList);
          navigate("/admin/products");
          setFormData({
            name: "",
            price: "",
            description: "",
            category: "",
            image: "",
            status: "",
          });
        } catch (error) {
          toast(error.message);
        }
      }
    }
  };
  if (loading)
    return (
      <Box>
        <Skeleton variant="text" sx={{ fontSize: "1rem" }} />

        {/* For other variants, adjust the size with `width` and `height` */}
        <Skeleton variant="circular" width={40} height={40} />
        <Skeleton variant="rectangular" width={210} height={60} />
        <Skeleton variant="rounded" width={210} height={60} />
      </Box>
    );
  return (
    <Box>
      <Typography
        gutterBottom
        variant="p"
        component="div"
        textAlign="center"
        fontSize={28}
        fontWeight={800}
        color="#0465f6ff"
      >
        {id ? "Edit" : "Add"} Products
      </Typography>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          marginBottom: "10px",
        }}
        onSubmit={handleSubmit}
      >
        <TextField
          id="outlined-basic"
          label="Product Name"
          name="name"
          variant="outlined"
          value={formData.name}
          onChange={handleChange}
          helperText={error.name}
          error={!!error.name}
        />
        <Box>
          <Grid container spacing={2}>
            <Grid size={8}>
              <TextField
                fullWidth
                id="outlined-multiline-static"
                label="Description"
                name="description"
                multiline
                rows={4}
                value={formData.description}
                onChange={handleChange}
                helperText={error.description}
                error={!!error.description}
              />
            </Grid>
            <Grid size={4}>
              <TextField
                id="outlined-basic"
                label="Price"
                name="price"
                variant="outlined"
                prefix=" &#8377"
                value={formData.price}
                onChange={handleChange}
                helperText={error.price}
                error={!!error.price}
              />
            </Grid>
          </Grid>
        </Box>
        <TextField
          select
          label="Select a Category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          helperText={error.category || "Choose a Category"}
          error={!!error.category}
        >
          {category.map((item) => (
            <MenuItem key={item.value} value={item.value}>
              {item.label}
            </MenuItem>
          ))}
        </TextField>
        {/* <Paper>
          <Box sx={{ display: "flex" }}>
            <img
              style={{
                height: "130px",
                width: "130px",
                background: "#9b9b9bff",
                margin: "3px 6px",
              }}
              alt="IMAGE.jpg"
            />
            <Box sx={{ border: "none" }}>
              <Typography
                variant="h4"
                textAlign="center"
                fontSize={28}
                fontWeight={800}
              >
                This is a product image and description section, what is the
                product about and all the other details.
              </Typography>
            </Box>
          </Box>
        </Paper> */}
        <Box
          sx={{
            border: "2px dashed #ccc",
            height: 200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
          onClick={() => document.getElementById("uploadImage").click()}
        >
          {formData.image ? (
            <img
              src={formData.image}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          ) : (
            <Typography color="textSecondary">Click to Upload Image</Typography>
          )}
          <input
            id="uploadImage"
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageUploads}
          />
        </Box>
        <FormControl error={!!error.status}>
          <FormLabel id="demo-row-radio-buttons-group-label">
            What do you want to do with the previous details, PUBLISH or DRAFT?
          </FormLabel>
          <RadioGroup
            row
            aria-labelledby="demo-row-radio-buttons-group-label"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <FormControlLabel
              value="publish"
              control={<Radio />}
              label="Publish"
            />
            <FormControlLabel value="draft" control={<Radio />} label="Draft" />
          </RadioGroup>
          {error.status && <FormHelperText>{error.status}</FormHelperText>}
        </FormControl>
        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            color="success"
            endIcon={<TaskAltRoundedIcon />}
            type="submit"
          >
            {id ? "Update" : "Submit"}
          </Button>
          {!id && (
            <Button
              variant="outlined"
              startIcon={<RestartAltIcon />}
              onClick={() => {
                setFormData({
                  name: "",
                  price: "",
                  description: "",
                  category: "",
                  image: "",
                  status: "",
                });
                setError({});
              }}
            >
              Reset
            </Button>
          )}
        </Stack>
      </form>
      <Fab
        color="primary"
        aria-label="add"
        size=""
        sx={{ position: "absolute", bottom: "80px", right: "50px" }}
        onClick={() => navigate("/admin/products")}
      >
        <ListIcon />
      </Fab>
    </Box>
  );
};

export default AddProduct;
