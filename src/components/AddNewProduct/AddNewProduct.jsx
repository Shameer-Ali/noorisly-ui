import { useState } from 'react';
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
} from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { MAX_FILE_SIZE } from '../../constants/constants';
import { addProductApi } from '../../api';
import { useNavigate } from 'react-router-dom';

const AddNewProduct = () => {
    const navigate = useNavigate();
    const [formValues, setFormValues] = useState({
        productName: '',
        description: '',
        amount: '',
    });

    const [file, setFile] = useState(null);
    const [fileError, setFileError] = useState('');

    // React Query mutation
    const addProductMutation = useMutation({
        mutationFn: addProductApi,
        onSuccess: () => {
            // Reset form on success
            setFormValues({
                productName: '',
                description: '',
                amount: '',
            });
            setFile(null);
            setFileError('');
            alert('Product added successfully');
        },
        onError: (error) => {
            console.error(error);
            alert(error.message || 'Failed to add product');
        },
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormValues((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFileChange = (event) => {
        const selected = event.target.files?.[0];

        if (!selected) {
            setFile(null);
            setFileError('');
            return;
        }

        if (selected.size > MAX_FILE_SIZE) {
            setFile(null);
            setFileError('File size must be less than 2 MB');
        } else {
            setFile(selected);
            setFileError('');
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!file) {
            setFileError('Please upload a file (max 2 MB)');
            return;
        }

        const formData = new FormData();
        const product = {
            'name': formValues.productName,
            'description': formValues.description,
            'price': formValues.amount
        }
        formData.append('product', new Blob([JSON.stringify(product)], { type: 'application/json' }));

        formData.append('image', file);

        addProductMutation.mutate(formData);
    };

    return (
        <Card sx={{ maxWidth: 800, mx: 'auto' }}>
            <CardHeader title="Add New Product Details" />
            <CardContent>
                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)', // always 2 columns
                        gap: 2,
                    }}
                >
                    {/* Product Name */}
                    <TextField
                        name="productName"
                        label="Product Name"
                        value={formValues.productName}
                        onChange={handleChange}
                        fullWidth
                        required
                    />

                    {/* Product Description */}
                    <TextField
                        name="description"
                        label="Product Description"
                        value={formValues.description}
                        onChange={handleChange}
                        multiline
                        rows={3}
                        fullWidth
                    />

                    {/* Amount */}
                    <FormControl fullWidth>
                        <InputLabel htmlFor="amount-input">Amount</InputLabel>
                        <OutlinedInput
                            id="amount-input"
                            name="amount"
                            value={formValues.amount}
                            onChange={handleChange}
                            startAdornment={
                                <InputAdornment position="start">$</InputAdornment>
                            }
                            label="Amount"
                        />
                    </FormControl>

                    {/* File Upload (max 2 MB) */}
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

                    {/* Submit button spanning both columns */}
                    <Box sx={{ gridColumn: '1 / -1', textAlign: 'right', mt: 1 }}>
                        <Button type='button' variant="outlined" onClick={() => navigate("/")} sx={{mr: 5}}>Back</Button>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={addProductMutation.isPending}
                        >
                            {addProductMutation.isPending ? 'Saving...' : 'Save Product'}
                        </Button>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
};

export default AddNewProduct;
