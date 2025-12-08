import { useEffect, useState } from 'react'
import { Box, Button, Card, CardActions, CardContent, CardMedia, Grid, Modal, Typography } from '@mui/material';
import ProductDetail from '../ProductDetail/ProductDetail';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { useDispatch, useSelector } from 'react-redux';
import { addCartItem } from '../../redux/slices.jsx/CartItemsSlice';

const ProductCard = ({ product, onAddToCartClick }) => {
    const [showProductDetail, setShowProductDetail] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const dispatch = useDispatch();
    const cartItem = useSelector(state => state.cartItems.find(item => item.id === product.id));

    useEffect(() => {
        console.log("testing re-render", product.id);
    })
    const onCardClick = (e, product) => {
        if (!e.target.type === "button") {
            setSelectedProduct(product);
            setShowProductDetail(true);
        }
    };

    const handleClose = () => {
        setShowProductDetail(false);
        setSelectedProduct(null);
    };

    return (
        <>
            <Modal open={showProductDetail} onClose={() => setSelectedProduct(false)}>
                <ProductDetail
                    open={showProductDetail}
                    product={selectedProduct}
                    onClose={handleClose}
                />
            </Modal>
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
                    onClick={(e) => onCardClick(e, product)}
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
                                {product.stockAvailable}
                            </Typography>
                            {!product.stockAvailable && <Typography
                                variant="caption"
                                color="warning"
                                sx={{ ml: 0.5, fontWeight: 500 }}
                            >
                                (Out of stock)
                            </Typography>}
                        </Box>
                    </CardContent>

                    <CardActions sx={{ px: 2, pb: 2 }}>
                        <Button
                            color="primary"
                            aria-label="add to shopping cart"
                            fullWidth
                            variant="contained"
                            size="small"
                            disabled={!product.stockAvailable || !!cartItem}
                            onClick={() => {
                                onAddToCartClick(product);
                                dispatch(addCartItem({ id: product.id, count: 1 }));
                            }}
                            sx={{ fontSize: 12, textTransform: 'none' }}
                        >
                            <AddShoppingCartIcon sx={{ fontSize: 16 }} />
                            Add to Cart
                        </Button>
                    </CardActions>
                </Card>
            </Grid>
        </>
    )
}

export default ProductCard