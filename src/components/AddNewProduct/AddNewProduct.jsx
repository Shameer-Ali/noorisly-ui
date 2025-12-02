import { useState } from "react";
import {
    Card,
    CardHeader,
    CardContent,
    TextField,
    FormControl,
    InputLabel,
    OutlinedInput,
    InputAdornment,
    Box,
    Button,
    Typography,
    FormHelperText,
} from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { MAX_FILE_SIZE } from "../../constants/constants";
import { addProductApi } from "../../api";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Default values for the form
const defaultValues = {
    productName: "",
    description: "",
    amount: "",
    stockAvailable: "",
};

// Zod schema for validation
const schema = z.object({
    productName: z
        .string()
        .min(3, "Product name must be at least 3 characters")
        .max(100, "Product name is too long"),
    description: z
        .string()
        .min(10, "Description must be at least 10 characters")
        .max(500, "Description is too long"),
    amount: z.coerce
        .number()
        .min(1, "Amount must be at least 1"),
    stockAvailable: z.coerce
        .number()
        .int("Stock must be an integer")
        .min(0, "Stock cannot be negative"),
});

const AddNewProduct = () => {
    const navigate = useNavigate();

    const [file, setFile] = useState(null);
    const [fileError, setFileError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues,
    });

    // React Query mutation
    const addProductMutation = useMutation({
        mutationFn: addProductApi,
        onSuccess: () => {
            reset();
            setFile(null);
            setFileError("");
            alert("Product added successfully");
        },
        onError: (error) => {
            console.error(error);
            alert(error?.message || "Failed to add product");
        },
    });

    const handleFileChange = (event) => {
        const selected = event.target.files?.[0];

        if (!selected) {
            setFile(null);
            setFileError("");
            return;
        }

        if (selected.size > MAX_FILE_SIZE) {
            setFile(null);
            setFileError("File size must be less than 2 MB");
        } else {
            setFile(selected);
            setFileError("");
        }
    };

    const onSubmit = (data) => {
        if (!file) {
            setFileError("Please upload a file (max 2 MB)");
            return;
        }

        const formData = new FormData();

        const product = {
            name: data.productName,
            description: data.description,
            price: data.amount,
            stockAvailable: data.stockAvailable,
        };

        formData.append(
            "product",
            new Blob([JSON.stringify(product)], { type: "application/json" })
        );
        formData.append("image", file);

        addProductMutation.mutate(formData);
    };

    return (
        <Card sx={{ maxWidth: 800, mx: "auto" }}>
            <CardHeader title="Add New Product Details" />
            <CardContent>
                <Box
                    component="form"
                    onSubmit={handleSubmit(onSubmit)}
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, 1fr)",
                        gap: 2,
                    }}
                >
                    {/* Product Name */}
                    <TextField
                        label="Product Name"
                        fullWidth
                        {...register("productName")}
                        error={!!errors.productName}
                        helperText={errors.productName?.message}
                    />

                    {/* Product Description */}
                    <TextField
                        label="Product Description"
                        multiline
                        rows={3}
                        fullWidth
                        {...register("description")}
                        error={!!errors.description}
                        helperText={errors.description?.message}
                    />

                    {/* Amount */}
                    <FormControl
                        fullWidth
                        error={!!errors.amount}
                    >
                        <InputLabel htmlFor="amount-input">Amount</InputLabel>
                        <OutlinedInput
                            id="amount-input"
                            startAdornment={
                                <InputAdornment position="start">₹</InputAdornment>
                            }
                            label="Amount"
                            {...register("amount")}
                        />
                        {errors.amount && (
                            <FormHelperText>{errors.amount.message}</FormHelperText>
                        )}
                    </FormControl>

                    {/* Stock Available */}
                    <TextField
                        label="Stock Available"
                        type="number"
                        fullWidth
                        {...register("stockAvailable")}
                        error={!!errors.stockAvailable}
                        helperText={errors.stockAvailable?.message}
                    />

                    {/* File Upload */}
                    <Box>
                        <Button variant="outlined" component="label">
                            Upload File (max 2 MB)
                            <input type="file" hidden onChange={handleFileChange} />
                        </Button>
                        <Box mt={1}>
                            {file && (
                                <Typography variant="body2">Selected: {file.name}</Typography>
                            )}
                            {fileError && (
                                <FormHelperText error>{fileError}</FormHelperText>
                            )}
                        </Box>
                    </Box>

                    {/* Submit / Back buttons */}
                    <Box
                        sx={{
                            gridColumn: "1 / -1",
                            textAlign: "right",
                            mt: 1,
                        }}
                    >
                        <Button
                            type="button"
                            variant="outlined"
                            onClick={() => navigate("/")}
                            sx={{ mr: 5 }}
                        >
                            Back
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={addProductMutation.isPending}
                        >
                            {addProductMutation.isPending ? "Saving..." : "Save Product"}
                        </Button>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
};

export default AddNewProduct;
