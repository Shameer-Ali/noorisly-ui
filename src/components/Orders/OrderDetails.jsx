import { useQuery } from '@tanstack/react-query';
import {
    Box,
    Paper,
    Typography,
    Chip,
    Divider,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useSearchParams } from 'react-router-dom';
import { fetchOrderDetailByOrderNumber, fetchProductsByIds } from '../../api';
import { useMemo } from 'react';
import Spinner from '../Spinner/Spinner';

const OrderDetails = () => {
    const [searchParams] = useSearchParams();
    const orderNumber = searchParams.get("orderNumber");

    const {
        data: order,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ['orderDetailsByOrderNumber', orderNumber],
        queryFn: () => fetchOrderDetailByOrderNumber(orderNumber),
        enabled: !!orderNumber,
    });

    const productIds = order?.orderItems?.map(item => item.productId) ?? [];
    const {
        data: products = [],
        isLoading: isProductsLoading,
        isError: isProductsError,
        error: productsError,
    } = useQuery({
        queryKey: ["productsByIds", productIds],
        queryFn: () => fetchProductsByIds(productIds),
        enabled: productIds.length > 0
    })

    const rows = useMemo(() => {
        if (!order) return [];

        return order.orderItems.map((item, index) => {
            const product = products.find(p => p.productId === item.productId);

            return {
                id: index + 1,
                productId: item.productId,
                count: item.count,
                productName: product?.name,
                image: product?.image
            };
        });
    }, [order, products]);


    if (isLoading || isProductsLoading) {
        return <div><Spinner /> Loading order details...</div>;
    }

    if (isError || productIds?.length > 0 && isProductsError) {
        return (
            <div>
                Error: {error?.message || productsError?.message}
            </div>
        );
    }

    if (!order) {
        return <Typography>No order found.</Typography>;
    }

    const formatDate = (iso) => {
        try {
            return new Date(iso).toLocaleString();
        } catch {
            return iso;
        }
    };

    const columns = [
        { field: "id", headerName: "S.No", flex: 1, height: 100 },
        { field: "productId", headerName: "Product ID", flex: 1, height: 100 },
        { field: "productName", headerName: "Product Name", flex: 2, height: 100 },
        { field: "count", headerName: "Quantity", flex: 1, height: 100 },
        {
            field: "image",
            headerName: "Image",
            flex: 1,
            sortable: false,
            height: 100,
            renderCell: (params) =>
                params.value ? (
                    <img
                        src={`data:image/jpeg;base64,${params.value}`}
                        alt="product"
                        style={{ width: 100, height: 100, objectFit: "cover" }}
                    />
                ) : "—",
        },
    ];


    console.log("products", products)
    return (
        <Paper sx={{ p: 3, mt: 2 }}>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" flexWrap="wrap">
                <Box>
                    <Typography variant="h6" fontWeight="600">
                        Order #{order.orderNumber}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Order ID: {order.orderId}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Placed on: {formatDate(order.orderedTime)}
                    </Typography>
                </Box>

                <Box textAlign="right">
                    <Chip
                        label={order.status}
                        color={order.status === "PENDING" ? "warning" : "success"}
                        variant="filled"
                        sx={{ fontWeight: 600 }}
                    />
                    <Typography variant="h6" mt={1}>
                        ₹ {order.totalAmount}
                    </Typography>
                </Box>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle1" fontWeight={600}>
                Customer Information
            </Typography>

            <Typography variant="body2">Name: {order.customerName}</Typography>
            <Typography variant="body2">Email: {order.customerEmail}</Typography>
            <Typography variant="body2">Phone: {order.phoneNumber}</Typography>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
                Order Items
            </Typography>

            <Box sx={{ maxHeight: 500, width: "100%" }}>
                <DataGrid
                    rows={rows}
                    columns={columns}
                    pageSize={5}
                    disableRowSelectionOnClick
                    rowHeight={100}
                    sx={{
                        border: '1px solid #e0e0e0',

                        // Header row (top border + bottom border)
                        '& .MuiDataGrid-columnHeaders': {
                            borderBottom: '1px solid #e0e0e0',
                            borderTop: '1px solid #e0e0e0',
                        },

                        // Each column header cell
                        '& .MuiDataGrid-columnHeader': {
                            borderRight: '1px solid #e0e0e0',
                        },

                        // Body cells
                        '& .MuiDataGrid-cell': {
                            borderRight: '1px solid #e0e0e0',
                            borderBottom: '1px solid #e0e0e0',
                        },

                        // Remove last cell's right border (optional)
                        '& .MuiDataGrid-columnHeader:last-of-type, & .MuiDataGrid-cell:last-of-type': {
                            borderRight: 'none',
                        },
                    }}
                />
            </Box>
        </Paper>

    );
};

export default OrderDetails;