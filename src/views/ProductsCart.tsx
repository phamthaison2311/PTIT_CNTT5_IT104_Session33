import React, { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function ProductsCart() {
  const products = useSelector((state: any) => state.product);

  // chỉ các item có quantity > 0
  const cartItems = useMemo(
    () => (products || []).filter((p: any) => p.quantity > 0),
    [products]
  );

  const [message, setMessage] = useState<string | null>(null);
  const showMsg = (text: string) => {
    setMessage(text);
    setTimeout(() => setMessage(null), 1500);
  };

  // Phát hiện 1 sản phẩm mới được thêm vào giỏ hàng
  const prevIdsRef = useRef<Set<number>>(new Set());
  const didInit = useRef(false);

  useEffect(() => {
    const currentIds = new Set(cartItems.map((it: any) => it.id));

    if (!didInit.current) {
      didInit.current = true;
      prevIdsRef.current = currentIds;
      return;
    }

    const prevIds = prevIdsRef.current;
    const addedIds = [...currentIds].filter((id) => !prevIds.has(id));

    if (addedIds.length === 1) {
      const addedItem = cartItems.find((it: any) => it.id === addedIds[0]);
      if (addedItem) {
        showMsg("Add to cart successfully");
      }
    }

    prevIdsRef.current = currentIds;
  }, [cartItems]);

  const total = cartItems.reduce(
    (sum: number, it: any) => sum + it.price * it.quantity,
    0
  );

 

  return (
    <div>
      <div
        style={{
          border: "1px solid #F2DEDE",
          borderRadius: "5px",
          width: "550px",
        }}
      >
        <h2
          style={{
            border: "1px solid #F2DEDE",
            background: "#F2DEDE",
            marginTop: 0,
            color: "#AF5E6A",
            padding: "20px",
          }}
        >
          Your Cart
        </h2>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left" }}>
              <th style={{ padding: "8px 16px", width: 60 }}>STT</th>
              <th style={{ padding: "8px 16px" }}>Name</th>
              <th style={{ padding: "8px 16px", width: 120 }}>Price</th>
              <th style={{ padding: "8px 16px", width: 120 }}>Quantity</th>
              <th style={{ padding: "8px 16px", width: 160 }}>Action</th>
            </tr>
          </thead>

          <tbody>
            {cartItems.map((item: any, idx: number) => (
              <tr key={item.id} style={{ borderTop: "1px solid #eee" }}>
                <td style={{ padding: "12px 16px" }}>{idx + 1}</td>
                <td style={{ padding: "12px 16px" }}>{item.name_product}</td>
                <td style={{ padding: "12px 16px" }}>{item.price} USD</td>
                <td style={{ padding: "12px 16px" }}>
                  <input
                    type="number"
                    min={0}
                    value={item.quantity}
                    style={{
                      width: 60,
                      height: 28,
                      border: "1px solid #ccc",
                      borderRadius: 4,
                      padding: "0 6px",
                      
                    }}
                  />
                </td>
                <td style={{ padding: "12px 16px", display: "flex" }}>
                  <button
                    style={{
                      marginRight: 8,
                      background: "#5BC0DE",
                      border: "none",
                      borderRadius: 4,
                      color: "white",
                    }}
                  >
                    Update
                  </button>
                  <button
                    style={{
                      background: "#D9534F",
                      border: "none",
                      borderRadius: 4,
                      color: "white",
                      padding: "6px 10px",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            <tr>
              <td colSpan={5} style={{ padding: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#666" }}>
                    There are <strong>{cartItems.length}</strong> items in your
                    shopping cart.
                  </span>
                  <span style={{ color: "red", fontWeight: "bold" }}>
                    {total} USD
                  </span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {message && (
        <div
          style={{
            marginTop: 16,
            borderRadius: 4,
            padding: "14px 16px",
            width: "520px",
            background: "#DFF0D8",
            color: "#3C763D",
            border: "1px solid #D6E9C6",
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}
