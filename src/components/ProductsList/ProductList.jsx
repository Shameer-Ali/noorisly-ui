import {
    Container,
    Grid,
    Card,
    CardMedia,
    CardContent,
    CardActions,
    Typography,
    Button,
    Box,
} from "@mui/material";

import { useQuery } from "@tanstack/react-query";
import Spinner from "../Spinner/Spinner.jsx";
import { fetchProducts } from "../../api/index.js";

export default function ProductList() {
    const {
        data: products,
        isLoading,
        // isError,
        // error,
    } = useQuery({
        queryKey: ["products"], // cache key
        queryFn: fetchProducts, // function we created
    });
    if (isLoading) {
        return <Spinner />
    }
    return (
        <Box sx={{ py: 4 }}>
            {/* Page Header */}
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
                        >
                            <CardMedia
                                component="img"
                                image={`data:image/jpeg;base64,${product.image}`}
                                alt={product.imageName}
                                sx={{ height: 180, width: 230, objectFit: "contain" }}
                            />

                            <CardContent sx={{ flexGrow: 1 }}>

                                <Typography
                                    variant="h6"
                                    sx={{
                                        display: "-webkit-box",
                                        WebkitLineClamp: 1,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden", 
                                        width: "10rem"
                                    }}
                                >
                                    {product.name}
                                </Typography>

                                <Typography
                                    variant="caption"
                                    sx={{
                                        display: "-webkit-box",
                                        WebkitLineClamp: 1,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden",
                                        width: "10rem"
                                    }}
                                >
                                    {product.description}
                                </Typography>

                                <Typography variant="h6" color="primary">
                                    ₹{product.price.toLocaleString("en-IN")}
                                </Typography>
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
    );
}
