import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { fetchOrderDetailByOrderNumber } from '../../api';

const OrderDetails = () => {

    const [searchParams] = useSearchParams();
    const orderNumber = searchParams.get("orderNumber");

    const {
        data: order,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ['orderDetailsByOrderNumber', orderNumber], // depends on param
        queryFn: () => fetchOrderDetailByOrderNumber(orderNumber),
        enabled: !!orderNumber, // only run when orderNumber exists
    });

    if (isLoading) return <div>Loading order details...</div>;
    if (isError) return <div>Error: {error.message}</div>;

    return (
        <div>
            Order Number: {orderNumber} <br />
            <pre>{JSON.stringify(order, null, 2)}</pre>
        </div>
    );
};

export default OrderDetails;
