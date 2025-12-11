import { Box, Button, ButtonGroup, ListItem, ListItemText, Typography } from '@mui/material';

const PriceDetailsList = ({ currentCount, product, updateCartHandler }) => {
    return (
        <ListItem
            key={product.productId}
            sx={{ px: 0, py: 0.75, alignItems: "flex-start" }}
        >
            <ListItemText
                disableTypography
                primary={
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <Typography variant="body1" component="span">
                            {product?.name} x {currentCount}
                        </Typography>

                        <ButtonGroup size="small">
                            <Button disabled={currentCount < 1} onClick={() => updateCartHandler(false, product.productId, currentCount)}>
                                -
                            </Button>
                            <Button>{currentCount}</Button>
                            <Button disabled={currentCount >= product.stockAvailable} onClick={() => updateCartHandler(true, product.productId, currentCount)}>
                                +
                            </Button>
                        </ButtonGroup>
                    </Box>
                }
                secondary={
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <Typography
                            variant="body2"
                            component="span"
                            color="text.secondary"
                        >
                            ₹{product?.price?.toLocaleString("en-IN")} each
                        </Typography>

                        <Typography
                            variant="body2"
                            component="span"
                            color="text.secondary"
                        >
                            ₹{(product?.price * currentCount).toLocaleString("en-IN")} total
                        </Typography>
                    </Box>
                }
            />
        </ListItem>
    );
}

export default PriceDetailsList