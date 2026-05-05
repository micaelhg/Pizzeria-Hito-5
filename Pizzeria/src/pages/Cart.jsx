import { useState } from "react";
import { pizzaCart } from "../utils/pizzas";
import { valorCL } from "../utils/valorCL";

function Cart() {
  const [cart, setCart] = useState(pizzaCart);

  const disminuirCount = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, count: item.count - 1 } : item
        )
        .filter((item) => item.count > 0)
    );
  };

  const incrementarCount = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      )
    );
  };

  function calculaTotal() {
    return cart.reduce((acc, item) => acc + item.price * item.count, 0);
  }

  return (
    <div className="container m-4">
      <div className="card shadow p-4">
        <h2 className="mb-4">Detalle del pedido</h2>

        {cart.map((item) => (
          <div
            key={item.id}
            className="d-flex justify-content-between align-items-center border-bottom py-3"
          >
            <div className="d-flex align-items-center gap-3">
              <img
                src={item.img}
                alt={item.name}
                className="rounded"
                style={{ width: "70px", height: "70px", objectFit: "cover" }}
              />
              <div>
                <h3 className="h6 mb-1 text-capitalize">{item.name}</h3>
                <p className="mb-0">${valorCL(item.price)}</p>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className="btn btn-outline-danger btn-sm"
                onClick={() => disminuirCount(item.id)}
              >
                -
              </button>
              <p className="mb-0">{item.count}</p>
              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                onClick={() => incrementarCount(item.id)}
              >
                +
              </button>
            </div>
          </div>
        ))}

        <div className="d-flex justify-content-between align-items-center mt-4">
          <h2 className="h4 mb-0">Total: ${valorCL(calculaTotal())}</h2>
          <button type="button" className="btn btn-dark">
            Pagar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
