import Drawer from "@mui/material/Drawer";
import {
    Box,
    Typography,
    IconButton,
    Divider,
    Button,
    List,
    Tooltip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import PriceDetailsList from "./PriceDetailsList";
import { DRAWER_WIDTH } from "../../../constants/constants";

const OrderEstimationDrawer = ({ open, onClose, products, onAddToCartClick, onRemoveFromCartClick, placeOrderForSelectedItems }) => {
    const cartItems = useSelector(state => state.cartItems);
    const [totalAmount, setTotalAmount] = useState(0);

    useEffect(() => {
        const totalAmountTemp = cartItems.reduce((total, item) => {
            const product = products.find(p => p.productId === item.productId);
            return product ? total + product.price * item.count : total;
        }, 0);
        setTotalAmount(totalAmountTemp);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cartItems]);

    const updateCartHandler = (isAdd, productId, currentCount) => {
        const nextCount = currentCount + (isAdd ? 1 : -1);
        if (nextCount >= 0) {
            if (nextCount > 0) {
                onAddToCartClick(productId, nextCount);
            } else {
                onRemoveFromCartClick(productId);
            }
        }
    };

    return (
        <Drawer
            anchor="right"
            variant="persistent"
            open={open}
            onClose={onClose}
            ModalProps={{
                keepMounted: false,
            }}
            PaperProps={{
                sx: { width: `${DRAWER_WIDTH}px` },
            }}
        >
            <Box
                sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        p: 2,
                    }}
                >
                    <Typography variant="h6" fontWeight={600}>
                        Order Summary
                    </Typography>
                    <Tooltip title="Clear cart">
                        <IconButton size="small" onClick={onClose}>
                            <CloseIcon />
                        </IconButton>
                    </Tooltip>
                </Box>

                <Divider />

                <Box sx={{ flex: 1, overflowY: "auto", p: 2 }}>
                    {cartItems?.length === 0 ? (
                        <Typography variant="body2" color="text.secondary">
                            Your cart is empty.
                        </Typography>
                    ) : (
                        <List dense>
                            {cartItems?.map((item, index) => {
                                const product = products.find(product => product.productId === item.productId);
                                const currentCount = item.count ?? 1;
                                return <PriceDetailsList key={item.productId + index} currentCount={currentCount} product={product} updateCartHandler={updateCartHandler} setTotalAmount={setTotalAmount} />
                            })}
                        </List>
                    )}
                </Box>
                <Divider />
                {/* Footer: total + order button */}
                <Box sx={{ p: 2 }}>
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            mb: 1.5,
                        }}
                    >
                        <Typography variant="subtitle1" fontWeight={600}>
                            Total
                        </Typography>
                        <Typography variant="subtitle1" fontWeight={700}>
                            ₹{totalAmount.toLocaleString("en-IN")}
                        </Typography>
                    </Box>

                    <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        color="success"
                        // disabled={items.length === 0}
                        sx={{ textTransform: "none", borderRadius: 999 }}
                        onClick={() => {
                            console.log("cartItems ::", cartItems)
                            placeOrderForSelectedItems.mutate(cartItems);
                        }}
                    >
                        Place Order
                    </Button>
                </Box>
            </Box>
        </Drawer>
    );
};

export default OrderEstimationDrawer;
