import React, { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Fab,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Container,
  Typography,
  TextField,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";
import API from "../../api/apiInstance";
import { admin } from "../../api/apiEndPoint";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import { red } from "@mui/material/colors";
import { toast } from "sonner";
import ViewProduct from "../../components/ViewProduct";
const Products = () => {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [deleteId, SetDeleteId] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [productView, setProductView] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  // const [search, setSearch] = useState("");
  const [filterList, setFilterList] = useState([]);

  useEffect(() => {
    const dataTable = async () => {
      try {
        const res = await API.get(admin.product);
        console.log(res);
        setTableData(res?.data);
        setFilterList(res?.data);
      } catch (error) {
        toast(error.message);
      }
    };
    dataTable();
  }, []);

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await API.delete(`${admin.product}/${deleteId}`);
        toast("Deleted Successfully");
        const res = await API.get(admin.product);
        // console.log(res);
        setTableData(res.data);
        setOpen(false);
      } catch (error) {
        console.log("error:", error);
      }
    }

    // console.log("deleted: ", deleteId);
  };

  const handleView = (product) => {
    setSelectedProduct(product);
    setProductView(true);
    // console.log("product view:", product);
  };
  // console.log("productSelected view:", selectedProduct);

  // console.log(tableData);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    if (value.trim() === "") {
      setFilterList(tableData);
    } else {
      const filterData = tableData?.filter((prod) =>
        prod.name.toLowerCase().includes(value)
      );
      setFilterList(filterData);
    }
    // console.log(e.target.value)
  };
  console.log(filterList);
  return (
    <>
      <Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography>Product List</Typography>

          <Button variant="contained" onClick={() => navigate("/admin/products/add")}>
            Add
          </Button>
        </Box>
        <Box>
          <TextField
            placeholder="Enter product name"
            sx={{}}
            onChange={handleSearch}
          />
        </Box>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Catagory</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Price</TableCell>
              {/* <TableCell sx={{textAlign:"center"}}>Description</TableCell> */}
              <TableCell>Image</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filterList?.length > 0 ? (
              filterList?.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <span
                      style={{
                        backgroundColor:
                          item.category === "Veg"
                            ? "#d4edda"
                            : item.category === "Non-veg"
                            ? "#f8d7da"
                            : "#fff3cd",
                        color:
                          item.category === "Veg"
                            ? "green"
                            : item.category === "Non-veg"
                            ? "red"
                            : "orange",
                        padding: "6px 14px",
                        borderRadius: "12px",
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                        display: "inline-block",
                        minWidth: "60px",
                        textAlign: "center",
                      }}
                    >
                      {item.category}
                    </span>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>{item.name}</TableCell>
                  <TableCell>
                    <span>Rs.</span>
                    {item.price}
                  </TableCell>
                  {/* <TableCell>{item.description}</TableCell> */}
                  <TableCell>
                    <Avatar
                      src={item.image}
                      alt={item.name}
                      variant="square"
                      sx={{ width: 80, height: 80, borderRadius: 2 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{}}>
                      <IconButton
                        sx={{ color: "blue" }}
                        onClick={() => handleView(item)}
                      >
                        <VisibilityIcon />
                      </IconButton>
                      <IconButton
                        sx={{ color: "green" }}
                        onClick={() =>
                          navigate(`/admin/products/edit/${item.id}`)
                        }
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        sx={{ color: "red" }}
                        onClick={() => {
                          setOpen(true);
                          SetDeleteId(item.id);
                        }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No Matching product found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <Dialog
          open={open}
          onClose={() => {
            setOpen(false);
            SetDeleteId(null);
          }}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogTitle id="alert-dialog-title">
            {"Use Google's location service?"}
          </DialogTitle>
          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              Let Google help apps determine location. This means sending
              anonymous location data to Google, even when no apps are running.
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => {
                setOpen(false);
                SetDeleteId(null);
              }}
            >
              Disagree
            </Button>
            <Button
              variant="contained"
              sx={{ color: red }}
              onClick={handleDelete}
              autoFocus
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>
        <ViewProduct
          view={productView}
          handleClose={() => {
            setProductView(false);
            selectedProduct(null);
          }}
          product={selectedProduct}
        />
      </Box>
    </>
  );
};

export default Products;
