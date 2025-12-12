import PropTypes from "prop-types";
import { Alert, Snackbar } from "@mui/material";
import { Link } from "react-router-dom";

const SuccessModal = ({ open, handleClose, orderNumber }) => {
    const onClose = (event, reason) => {
        if (reason === "clickaway") return;
        handleClose?.(event, reason);
    };

    return (
        <Snackbar
            open={open}
            autoHideDuration={8000}
            onClose={onClose}
            anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
            <Alert
                onClose={onClose}
                severity="success"
                variant="filled"
                sx={{ width: "100%" }}
            >
                Your order was placed successfully. Click the order id{" "}
                <Link
                    to={{
                        pathname: "/order-details",
                        search: `?orderNumber=${orderNumber}`,
                    }}
                >
                    {orderNumber}
                </Link>
                to see the order
                details.
            </Alert>
        </Snackbar>
    );
};

SuccessModal.propTypes = {
    open: PropTypes.bool.isRequired,
    handleClose: PropTypes.func.isRequired,
    orderNumber: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
        .isRequired,
};

export default SuccessModal;
