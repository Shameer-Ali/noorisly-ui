import {
    AppBar,
    Toolbar,
    Box,
    Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Layout = ({ children }) => {
    const navigate = useNavigate();
    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
            {/* Header */}
            <AppBar
                position="static"
                elevation={1}
                sx={{ bgcolor: "primary.main" }}
            >
                <Toolbar>
                    <img src="../../public/noorisly_gold.png" title="Noorisly" style={{ height: "80px", width: "50px", }} />
                    <img src="../../public/noorisly_text_white.png" title="Noorisly" style={{ height: "100px", width: "100px", }} />
                    <Button size="small" color="success" variant="contained" onClick={() => {
                        navigate("/addnewproduct")
                    }}>Add New Product</Button>
                </Toolbar>
            </AppBar>

            {/* Page Content */}
            <Box
                sx={{
                    py: 3,
                    px: 5,
                    backgroundColor: "#ffecef",
                    minHeight: "calc(100vh - 100px)"
                }}
            >
                {children}
            </Box>
        </Box>
    );
};

export default Layout;
