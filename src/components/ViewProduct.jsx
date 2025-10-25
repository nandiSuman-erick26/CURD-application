import { Close } from "@mui/icons-material";
import {
  Card,
  CardMedia,
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
  Box,
  IconButton,
} from "@mui/material";
// import { Box } from "lucide-react";
import React from "react";

// const ViewProduct = (props) => {
const ViewProduct = ({ view, handleClose, product }) => {
  console.log("Props product view:", product);

  return (
    <Dialog open={view} onClose={handleClose} maxWidth="sm" fullWidth>
      {/* ViewProduct : {product?.id}
      <img src={product?.image} /> */}
      <DialogTitle
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography>Product View</Typography>
        <IconButton onClick={handleClose}>
          <Close />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Card>
            <CardMedia
              component="img"
              image={product?.image}
              alt={product?.name}
              sx={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </Card>
          <Box>
            <Typography variant="h6">
              {product?.name}{" "}
              <span
                style={{
                  backgroundColor:
                    product?.category === "Veg"
                      ? "#d4edda"
                      : product?.category === "Non-veg"
                      ? "#f8d7da"
                      : "#fff3cd",
                  color:
                    product?.category === "Veg"
                      ? "green"
                      : product?.category === "Non-veg"
                      ? "red"
                      : "orange",
                  padding: "2px 4px",
                  borderRadius: "4px",
                  fontWeight: 400,
                  whiteSpace: "nowrap",
                  // display: "inline-block",
                  // minWidth: "60px",
                  textAlign: "center",
                }}
              >
                {product?.category}
              </span>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {product?.description}
            </Typography>
            <Typography sx={{ marginTop: 1 }}>
              <strong>Price :</strong>₹{product?.price}
            </Typography>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ViewProduct;
