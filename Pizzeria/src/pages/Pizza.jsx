import { useState, useEffect } from "react";

function Pizza() {
  const [pizza, setPizza] = useState([]);

  useEffect(() => {
    //llamada a API
    try {
      const obtenerPizza = async () => {
        const res = await fetch("http://127.0.0.1:5001/api/pizzas/p001");

        const data = await res.json();
        setPizza(data);
      };
      obtenerPizza();
    } catch (error) {
      alert("Error al cargar la informacion");
    }
  }, []);

 function ingredientes(ingredientes = []) {
  return ingredientes.map((ingrediente, index) => (
    <li key={index}>{ingrediente}</li>
  ));
}
    
 
  return(
    <div className="container my-5">
      <div className="card mx-auto shadow-sm" style={{ maxWidth: "700px" }}>
        <img
          src={pizza.img}
          alt={pizza.name}
          className="card-img-top"
          style={{ height: "300px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h1 className="card-title text-capitalize">Pizza {pizza.name}</h1>
          <p className="card-text">{pizza.desc}</p>
          <h5>Ingredientes:</h5>
          <ul className="list-group list-group-flush">
            {ingredientes(pizza.ingredients)}
          </ul>
          <button className="btn btn-dark mt-4 w-100">
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  );
}

export default Pizza
