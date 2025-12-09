import { Alert, Snackbar } from '@mui/material'
const SuccessModal = ({ open, handleClose }) => {
    return (
        <Snackbar open={open} autoHideDuration={5000} onClose={handleClose}
            anchorOrigin={{ vertical: "top", horizontal: "center" }}>
            <Alert
                onClose={handleClose}
                severity="success"
                variant="filled"
                sx={{ width: '100%' }}>{
                    "Your order placed successfully"
                }</Alert>
        </Snackbar>
    )
}

export default SuccessModal