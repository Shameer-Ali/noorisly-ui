import { PRODUCT_API_BASE_URL, ORDER_API_BASE_URL } from "../constants/constants";

export const fetchProducts = async () => {
  const res = await fetch(PRODUCT_API_BASE_URL + "products",
    {
      method: 'GET',
      // headers: {
      //   'Authorization': 'Basic ' + btoa(`${"tester"}:${"injimarappa"}`),
      //   'Content-Type': 'application/json'
      // },
      // credentials: "include"`
    }
  );
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
};


export const fetchOrderDetailByOrderNumber = async (orderNumber) => {
  const res = await fetch(ORDER_API_BASE_URL + `order-details?orderNumber=${orderNumber}`,
    {
      method: 'GET',
      // headers: {
      //   'Authorization': 'Basic ' + btoa(`${"tester"}:${"injimarappa"}`),
      //   'Content-Type': 'application/json'
      // },
      // credentials: "include"
    }
  );
  if (!res.ok) {
    throw new Error("Failed to fetch order");
  }

  return res.json();
};

export const fetchProductsByIds = async (orderIds) => {
  const res = await fetch(PRODUCT_API_BASE_URL + `productsByIds`,
    {
      method: 'POST',
      body: JSON.stringify(Array.isArray(orderIds) ? orderIds : [orderIds]),
      headers: {
        // 'Authorization': 'Basic ' + btoa(`${"tester"}:${"injimarappa"}`),
        'Content-Type': 'application/json'
      },
      // credentials: "include"
    }
  );
  if (!res.ok) {
    throw new Error("Failed fetch products by Ids");
  }
  return res.json();
}

export const addProductApi = async (formData) => {
  const res = await fetch(PRODUCT_API_BASE_URL + 'products', {
    method: 'POST',
    body: formData,
    // headers: {
    //   'Authorization': 'Basic ' + btoa(`${"tester"}:${"injimarappa"}`),
    //   'Content-Type': 'application/json'
    // },
    // credentials: "include"
  });

  if (!res.ok) {
    const errorText = await res.text().catch(() => '');
    throw new Error(errorText || 'Failed to add product');
  }

  return res.json();
};

export const placeOrder = async (data) => {
  const payload = {
    "customerName": "sadhiya",
    "customerEmail": "sadhiya@gmail.com",
    "phoneNumber": "7896567545",
    "orderItems": data
  }
  const res = await fetch(ORDER_API_BASE_URL + "placeorder", {
    method: "POST",
    body: JSON.stringify(payload),
    headers: {
      // 'Authorization': 'Basic ' + btoa(`${"tester"}:${"injimarappa"}`),
      'Content-Type': 'application/json'
    },
    // credentials: "include"
  });
  if (!res.ok) {
    const errorText = await res.text().catch(() => '');
    throw new Error(errorText || 'Failed to place order');
  }

  return res?.json();
}