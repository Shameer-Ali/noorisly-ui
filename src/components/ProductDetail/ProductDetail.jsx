// src/components/ProductDetail/ProductDetail.jsx
import {
  Box,
  Typography,
  Button,
  Modal,
  Grid,
  Divider,
} from "@mui/material";
import ZoomImage from "../../utils/ZoomImage";

export default function ProductDetail({ open, product, onClose }) {
  if (!product) return null; // important safety check

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          bgcolor: "background.paper",
          boxShadow: 24,
          borderRadius: 2,
          p: 3,
          width: { xs: "100%", sm: 780 },   // ⬅ wider to fit zoom box + details
          maxWidth: "90vw",                 // ⬅ don't exceed viewport
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <Grid container spacing={2} alignItems="flex-start">
          {/* Image + zoom */}
          <Grid item xs={12} sm={6}>
            <ZoomImage
              src={`data:image/jpeg;base64,${product.image}`}
              alt={product.imageName}
            />
          </Grid>

          {/* Details */}
          <Grid item xs={12} sm={6}>
            <Typography variant="h6" fontWeight={600}>
              {product.name}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              {product.description}
            </Typography>

            <Typography variant="h6" color="primary" sx={{ mt: 2 }}>
              ₹{product.price.toLocaleString("en-IN")}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
              <Typography variant="body2" color="text.secondary">
                Stock Available:
              </Typography>
              <Typography
                variant="body2"
                color="primary"
                sx={{ ml: 0.5, fontWeight: 500 }}
              >
                ({product.stockAvailable})
              </Typography>
              {!product.stockAvailable && <Typography
                variant="caption"
                color="warning"
                sx={{ ml: 0.5, fontWeight: 500 }}
              >
                (out of stock)
              </Typography>}
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />

        <Box display="flex" justifyContent="flex-end" gap={1}>
          <Button onClick={onClose}>Close</Button>
          <Button variant="contained" disabled={!product.stockAvailable}>Add to Cart</Button>
        </Box>
      </Box>
    </Modal>
  );
}
