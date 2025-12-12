import {
    Grid,
    Typography,
    Box,
    Alert,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Spinner from "../Spinner/Spinner.jsx";
import { fetchProducts, placeOrder } from "../../api/index.js";
import ProductCard from "./ProductCard.jsx";
import { useDispatch, useSelector } from "react-redux";
import { useCallback, useEffect, useState } from "react";
import { addCartItem, clearCartItems, removeCartItem } from "../../redux/slices.jsx/CartItemsSlice.jsx";
import OrderEstimationDrawer from "./Drawer/OrderEstimationDrawer.jsx";
import { DRAWER_WIDTH } from "../../constants/constants.js";
import SuccessModal from "./SuccessModal.jsx";

export default function ProductList() {
    const queryClient = useQueryClient();
    const cartItems = useSelector(state => state.cartItems);
    const [openDrawer, setOpenDrawer] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [orderNumber, setOrderNumber] = useState('');
    useEffect(() => {
        if (cartItems?.length > 0 && !openDrawer) {
            setOpenDrawer(true);
        }
        if (!(cartItems?.length > 0)) {
            setOpenDrawer(false);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cartItems]);

    const dispatch = useDispatch();

    const {
        data: products,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["products"],
        queryFn: fetchProducts,
    });

    useEffect(() => {
        console.log("cart items", cartItems);
    }, [cartItems]);

    const onAddToCartClick = useCallback((productId, count) => {
        dispatch(addCartItem({ productId: productId, count: count }));
    }, [dispatch]);

    const onRemoveFromCartClick = useCallback((productId) => {
        dispatch(removeCartItem(productId));
    }, [dispatch])

    const onClose = () => {
        dispatch(clearCartItems());
    };

    useEffect(() => {
        if (showSuccessModal) {
            setTimeout(() => {
                setOrderNumber('');
                setShowSuccessModal(false);
            }, 2000)
        }
    }, [showSuccessModal]);

    const placeOrderForSelectedItems = useMutation({
        mutationFn: placeOrder,
        onSuccess: (response) => {
            setOrderNumber(response?.orderNumber);
            setShowSuccessModal(true);
            dispatch(clearCartItems())
            queryClient.invalidateQueries({ queryKey: ["products"] });
        },
        onError: (error) => {
            console.error(error);
            alert(error?.message || "Failed to add product");
        },
    });

    if (isLoading) {
        return <Spinner />;
    }
    if (isError) {
        return <Alert color="error">Something went wrong !!! {error}</Alert>;
    }

    const handleClose = () => {
        setOrderNumber('')
        setShowSuccessModal(false);
    }

    return (
        <>
            <SuccessModal open={showSuccessModal} handleClose={handleClose} orderNumber={orderNumber} />
            <Box sx={{ display: "flex" }}>
                {/* MAIN CONTENT */}
                <Box
                    component="main"
                    sx={(theme) => ({
                        flexGrow: 1,
                        py: 4,
                        pr: openDrawer ? `${DRAWER_WIDTH}px` : 0,
                        transition: theme.transitions.create(["padding"], {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.leavingScreen,
                        }),
                    })}
                >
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
                            <ProductCard
                                key={product.productId}
                                product={product}
                                onAddToCartClick={onAddToCartClick}
                                onRemoveFromCartClick={onRemoveFromCartClick}
                            />
                        ))}
                    </Grid>
                </Box>

                {/* DRAWER ON THE RIGHT */}
                <OrderEstimationDrawer
                    open={openDrawer}
                    products={products}
                    onAddToCartClick={onAddToCartClick}
                    onRemoveFromCartClick={onRemoveFromCartClick}
                    onClose={onClose}
                    placeOrderForSelectedItems={placeOrderForSelectedItems}
                />
            </Box>
        </>
    );
}
