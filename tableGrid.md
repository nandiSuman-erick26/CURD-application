<!-- // import React, { useEffect, useState } from "react";
// import { DataGrid } from "@mui/x-data-grid";
// import {
//   Avatar,
//   Box,
//   Button,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogContentText,
//   DialogTitle,
//   Fab,
//   IconButton,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
// } from "@mui/material";
// import EditIcon from "@mui/icons-material/Edit";
// import AddIcon from "@mui/icons-material/Add";
// import { useNavigate } from "react-router-dom";
// import API from "../../api/apiInstance";
// import { admin } from "../../api/apiEndPoint";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import DeleteIcon from "@mui/icons-material/Delete";
// import { red } from "@mui/material/colors";
// import { toast } from "sonner";
// import ViewProduct from "../../components/ViewProduct";
// const Products = () => {
//   const navigate = useNavigate();

//   const [open, setOpen] = useState(false);
//   const [deleteId, SetDeleteId] = useState(null);
//   const [tableData, setTableData] = useState([]);
//   const [productView, setProductView] = useState(false);
//   const [selectedProduct, setSelectedProduct] = useState(null);

  // const handleClickOpen = () => {
  //   setOpen(true);
  // };

  // const handleClose = () => {
  //   setOpen(false);
  // };

  // const columns = [
  //   { field: "id", headerName: "ID", width: 60 },
  //   {
  //     field: "image",
  //     headerName: "Image",
  //     width: 130,
  //     renderCell: (params) => {
  //       return (
  //         <Box>
  //           <Avatar
  //             src={params?.row?.image}
  //             alt={params?.row?.name}
  //             variant="square"
  //             sx={{ width: 80, height: 80, borderRadius: 2 }}
  //           />
  //         </Box>
  //       );
  //     },
  //   },
  //   { field: "name", headerName: "Product Name", width: 110 },
  //   { field: "description", headerName: "Description", width: 400 },
  //   {
  //     field: "catagory",
  //     headerName: "Catagory",
  //     width: 90,
  //     renderCell: (params) => {
  //       return (
  //         <Box>
  //           <span
  //             style={{
  //               backgroundColor:
  //                 params?.row?.category === "Veg"
  //                   ? "#d4edda"
  //                   : params?.row?.category === "Non-veg"
  //                   ? "#f8d7da"
  //                   : "#fff3cd",
  //               color:
  //                 params?.row?.category === "Veg"
  //                   ? "green"
  //                   : params?.row?.category === "Non-veg"
  //                   ? "red"
  //                   : "orange",
  //               padding: "2px 4px",
  //               borderRadius: "12px",
  //               fontWeight: 600,
  //               whiteSpace: "nowrap",
  //               // display: "inline-block",
  //               // minWidth: "80px",
  //               // maxHeight:"20px",
  //               textAlign: "center",
  //             }}
  //           >
  //             {params?.row?.category}
  //           </span>
  //         </Box>
  //       );
  //     },
  //   },
  //   {
  //     field: "status",
  //     headerName: "Status",
  //     width: 80,
  //     renderCell: (params) => {
  //       return (
  //         <Box>
  //           <span
  //             style={{
  //               backgroundColor:
  //                 params?.row?.status === "publish" ? "#d4e8edff" : "#b5f6d2ff",

  //               color:
  //                 params?.row?.status === "publish" ? "#2615aaff" : "#079e49ff",
  //               padding: "2px 4px",
  //               borderRadius: "12px",
  //               fontWeight: 400,
  //               whiteSpace: "nowrap",
  //               // display: "inline-block",
  //               // minWidth: "60px",
  //               textAlign: "center",
  //             }}
  //           >
  //             {params?.row?.status}
  //           </span>
  //         </Box>
  //       );
  //     },
  //   },
  //   {
  //     field: "Action",
  //     headerName: "Action",
  //     description: "This column has a value getter and is not sortable.",
  //     sortable: false,
  //     width: 130,
  //     renderCell: (params) => {
  //       return (
  //         <Box sx={{}}>
  //           <IconButton
  //             sx={{ color: "blue" }}
  //             onClick={handleView(params?.row)}
  //           >
  //             <VisibilityIcon />
  //           </IconButton>
  //           <IconButton
  //             sx={{ color: "green" }}
  //             onClick={() =>
  //               navigate(`/admin/products/edit/${params?.row?.id}`)
  //             }
  //           >
  //             <EditIcon />
  //           </IconButton>
  //           <IconButton
  //             sx={{ color: "red" }}
  //             onClick={() => {
  //               setOpen(true);
  //               SetDeleteId(params?.row?.id);
  //             }}
  //           >
  //             <DeleteIcon />
  //           </IconButton>
  //         </Box>
  //       );
  //     },
  //   },
  // ];

  // const rows = [
  //   { id: 1, lastName: "Snow", firstName: "Jon", age: 35 },
  //   { id: 2, lastName: "Lannister", firstName: "Cersei", age: 42 },
  //   { id: 3, lastName: "Lannister", firstName: "Jaime", age: 45 },
  //   { id: 4, lastName: "Stark", firstName: "Arya", age: 16 },
  //   { id: 5, lastName: "Targaryen", firstName: "Daenerys", age: null },
  //   { id: 6, lastName: "Melisandre", firstName: null, age: 150 },
  //   { id: 7, lastName: "Clifford", firstName: "Ferrara", age: 44 },
  //   { id: 8, lastName: "Frances", firstName: "Rossini", age: 36 },
  //   { id: 9, lastName: "Roxie", firstName: "Harvey", age: 65 },
  // ];

  // const paginationModel = { page: 0, pageSize: 5 };

  // useEffect(() => {
  //   const dataTable = async () => {
  //     try {
  //       const res = await API.get(admin.product);
  //       console.log(res);
  //       setTableData(res.data);
  //     } catch (error) {
  //       toast(error.message);
  //     }
  //   };
  //   dataTable();
  // }, []);

  // const handleDelete = async () => {
  //   if (deleteId) {
  //     try {
  //       await API.delete(`${admin.product}/${deleteId}`);
  //       toast("Deleted Successfully");
  //       const res = await API.get(admin.product);
        // console.log(res);
      //   setTableData(res.data);
      //   setOpen(false);
      // } catch (error) {
      //   console.log("error:", error);
      // }
    // }

    // console.log("deleted: ", deleteId);
  // };

  // const handleView = (product) => {
  //   setSelectedProduct(product);
  //   setProductView(true);
    // console.log("product view:", product);
  // };
  // console.log("product view:", selectedProduct);

  // console.log(tableData);

  // return (
  //   <>
  //     <TableContainer
      //   component={Paper}
      //   sx={{ maxWidth: 1000, margin: "auto", mt: 4 }}
      // >
      //   <Fab
      //     color="primary"
      //     aria-label="add"
      //     size="large"
      //     sx={{ position: "absolute", top: "85px", right: "50px" }}
      //     onClick={() => navigate("/admin/products/add")}
      //   >
        //   <AddIcon />
        // </Fab>
        {/* <DataGrid
          rows={tableData}
          columns={columns}
          initialState={{ pagination: { paginationModel } }}
          pageSizeOptions={[5, 10]}
          // checkboxSelection
          disableRowSelectionOnClick
          sx={{ border: 0 }}
        /> */}

        // <Table>
        //   <TableHead>
        //     <TableRow>
        //       <TableCell>Catagory</TableCell>
        //       <TableCell>Name</TableCell>
        //       <TableCell>Price</TableCell>
              {/* <TableCell sx={{textAlign:"center"}}>Description</TableCell> */}
          //     <TableCell>Image</TableCell>
          //     <TableCell>Action</TableCell>
          //   </TableRow>
          // </TableHead>
          // <TableBody>
            // {tableData.map((item) => (
              // <TableRow key={item.id}>
                // <TableCell>
                  // <span
                    // style={{
                      backgroundColor:
                        // item.category === "Veg"
                      //     ? "#d4edda"
                      //     : item.category === "Non-veg"
                      //     ? "#f8d7da"
                      //     : "#fff3cd",
                      // color:
                      //   item.category === "Veg"
                      //     ? "green"
                      //     : item.category === "Non-veg"
                      //     ? "red"
                      //     : "orange",
                      // padding: "6px 14px",
                      // borderRadius: "12px",
                      // fontWeight: 600,
                      // whiteSpace: "nowrap",
                      // display: "inline-block",
                      // minWidth: "60px",
                      // textAlign: "center",
                    // }}
                  // >
                //     {item.category}
                //   </span>
                // </TableCell>
                // <TableCell sx={{ fontWeight: 700 }}>{item.name}</TableCell>
                // <TableCell>
                //   <span>Rs.</span>
                //   {item.price}
                // </TableCell>
                {/* <TableCell>{item.description}</TableCell> */}
                // <TableCell>
                //   <Avatar
                //     src={item.image}
                //     alt={item.name}
                //     variant="square"
                //     sx={{ width: 80, height: 80, borderRadius: 2 }}
                //   />
                // </TableCell>
                // <TableCell>
                //   <Box sx={{}}>
                //     <IconButton
                //       sx={{ color: "blue" }}
                //       onClick={handleView(item)}
                //     >
                //       <VisibilityIcon />
                    // </IconButton>
                    // <IconButton
                    //   sx={{ color: "green" }}
                    //   onClick={() =>
                    //     navigate(`/admin/products/edit/${item.id}`)
                    //   }
                    // >
                    //   <EditIcon />
                    // </IconButton>
                    // <IconButton
                    //   sx={{ color: "red" }}
                    //   onClick={() => {
                    //     setOpen(true);
                    //     SetDeleteId(item.id);
      //                 }}
      //               >
      //                 <DeleteIcon />
      //               </IconButton>
      //             </Box>
      //           </TableCell>
      //         </TableRow>
      //       ))}
      //     </TableBody>
      //   </Table>
      // </TableContainer>
      {/* <Dialog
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
      </Dialog> */}
      {/* <ViewProduct
        view={productView}
        handleClose={() => {
          setProductView(false);
          selectedProduct(null);
        }}
        product={selectedProduct}
      /> */}
//     </>
//   );
// };

// export default Products; -->
