import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function ListProduct() {
  const products = useSelector((state) => state.product);
  const dispatch = useDispatch();

  const [message, setMessage] = useState<string | null>(null);

  const handleAdd = (item: any) => {
    const nextQty = Math.min(item.remaining_quantity, (item.quantity || 0) + 1);
    if (nextQty === item.quantity) {
      // hết hàng hoặc đã chạm trần
      setMessage("Out of stock");
      setTimeout(() => setMessage(null), 1500);
      return;
    }
    dispatch({
      type: "updateQuantity",
      payload: { id: item.id, quantity: nextQty },
    });
    setMessage("Add to cart successfully");
    setTimeout(() => setMessage(null), 1500);
  };

  return (
    <>
      <div
        style={{ border: "1px solid blue", borderRadius: "5px", width: "550px" }}
      >
        <h2
          style={{
            border: "1px solid blue",
            background: "blue",
            marginTop: "0px",
            color: "white",
            padding: "20px",
          }}
        >
          List Product
        </h2>

        <ul>
          {products && products.length > 0 ? (
            products.map((item: any, index: number) => (
              <li key={index} style={{ display: "flex", gap: "20px" }}>
                <img
                  src={item.image}
                  alt={item.name_product}
                  style={{ width: "100px", height: "100px" }}
                />
                <div style={{ width: "290px" }}>
                  <p style={{ margin: "0px", fontWeight: "bold" }}>
                    {item.name_product}
                  </p>
                  <p>{item.content}</p>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "30px",
                  }}
                >
                  <input
                    type="number"
                    min={0}
                    value={item.quantity}
                    style={{ width: "55px", height: "20px" }}
                    onChange={(e) => {
                      const value = Math.max(0, Number(e.target.value));
                      // chặn vượt tồn kho
                      const clamped = Math.min(value, item.remaining_quantity);
                      dispatch({
                        type: "updateQuantity",
                        payload: {
                          id: item.id,
                          quantity: clamped,
                        },
                      });
                    }}
                  />
                  <button
                    style={{
                      width: "65px",
                      height: "35px",
                      background: "#FF6633",
                      border: "none",
                      borderRadius: "5px",
                      color: "white",
                      cursor: "pointer",
                    }}
                    onClick={() => handleAdd(item)}
                  >
                    {item.price} USD
                  </button>
                </div>
              </li>
            ))
          ) : (
            <li>No products available</li>
          )}
        </ul>
      </div>
    </>
  );
}
