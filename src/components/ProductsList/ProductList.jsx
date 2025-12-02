import {
    Grid,
    Card,
    CardMedia,
    CardContent,
    CardActions,
    Typography,
    Button,
    Box,
    Modal,
} from "@mui/material";

import { useQuery } from "@tanstack/react-query";
import Spinner from "../Spinner/Spinner.jsx";
import { fetchProducts } from "../../api/index.js";
import { useEffect, useState } from "react";
import ProductDetail from "../ProductDetail/ProductDetail.jsx";

export default function ProductList() {
    const [showProductDetail, setShowProductDetail] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const {
        data: products,
        isLoading,
        // isError,
        // error,
    } = useQuery({
        queryKey: ["products"], // cache key
        queryFn: fetchProducts, // function we created
    });

    const onCardClick = (product) => {
        setSelectedProduct(product);
        setShowProductDetail(true);
    };

    const handleClose = () => {
        setShowProductDetail(false);
        setSelectedProduct(null);
    };


    useEffect(() => {
        if (showProductDetail) {
            console.log("selectedProduct", selectedProduct);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [showProductDetail]);

    if (isLoading) {
        return <Spinner />
    }
    return (
        <>
            <Modal open={showProductDetail} onClose={() => setSelectedProduct(false)}>
                <ProductDetail
                    open={showProductDetail}
                    product={selectedProduct}
                    onClose={handleClose}
                />

            </Modal>
            <Box sx={{ py: 4 }}>
                <Box
                    sx={{
                        mb: 3,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 2,
                    }}
                >
                    <Box>
                        <Typography variant="h5" fontWeight={600}>
                            Products
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Browse our latest items
                        </Typography>
                    </Box>
                </Box>

                {/* Product Grid */}
                <Grid container spacing={2} alignItems="stretch">
                    {products.map((product) => (
                        <Grid
                            item
                            key={product.id}
                            xs={12}
                            sm={6}
                            md={4}
                            lg={3}
                            sx={{ display: "flex" }}
                        >
                            <Card
                                sx={{
                                    flexGrow: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    borderRadius: 2,
                                    boxShadow: 2,
                                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                                    "&:hover": {
                                        transform: "translateY(-4px)",
                                        boxShadow: 4,
                                    },
                                    padding: "10px",
                                }}
                                onClick={() => onCardClick(product)}
                            >
                                <CardMedia
                                    component="img"
                                    image={`data:image/jpeg;base64,${product.image}`}
                                    alt={product.imageName}
                                    sx={{ height: 180, width: 230, objectFit: "contain" }}
                                />

                                <CardContent sx={{ flexGrow: 1 }}>
                                    {/* Product name */}
                                    <Typography
                                        variant="h6"
                                        sx={{
                                            display: "-webkit-box",
                                            WebkitLineClamp: 1,
                                            WebkitBoxOrient: "vertical",
                                            overflow: "hidden",
                                            width: "10rem",
                                        }}
                                    >
                                        {product.name}
                                    </Typography>

                                    {/* Price */}
                                    <Typography variant="h6" color="primary" sx={{ mt: 0.5 }}>
                                        ₹{product.price.toLocaleString("en-IN")}
                                    </Typography>

                                    {/* Stock row */}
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
                                    </Box>
                                </CardContent>


                                <CardActions sx={{ px: 2, pb: 2 }}>
                                    <Button
                                        fullWidth
                                        variant="contained"
                                        size="small"
                                        sx={{ textTransform: "none", borderRadius: 999 }}
                                    >
                                        Add to Cart
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </>
    );
}
