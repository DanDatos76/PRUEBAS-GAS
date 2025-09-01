// Productos.jsx CORREGIDO

import React from "react";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import "../styles/Productos.css"; // 👈 Asegúrate de tener estilos para esta tabla
import "../styles/Rutas.css"; // 

// Importa los componentes de layout compartidos
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const productos = [
  { id: 1, nombre: "Producto 1", precio: "$100", stock: "50", categoria: "Categoria A" },
  { id: 2, nombre: "Producto 2", precio: "$200", stock: "20", categoria: "Categoria B" },
  { id: 3, nombre: "Producto 3", precio: "$150", stock: "30", categoria: "Categoria C" },
  { id: 4, nombre: "Producto 4", precio: "$80", stock: "10", categoria: "Categoria A" },
];

export default function Productos() {
  return (
    // --- INICIO DE LA CORRECCIÓN: Se usa la misma estructura que Rutas.jsx ---
    <div className="layout">
      
      {/* Sidebar */}
      <div className="sidebar">
        <Sidebar />
      </div>

      {/* Contenido principal */}
      <div className="main">
        <Header />
        
        {/* Contenedor del contenido específico de la página */}
        <div className="container">

          {/* Encabezado de la página de productos */}
          <div className="header">
            <h2 className="title">Productos</h2>
            <p className="desc">
              Aquí puedes ver y gestionar todos los productos disponibles en tu inventario.
            </p>
            <button className="addButton">Agregar Producto</button>
          </div>

          {/* Tabla de Productos */}
          {/* Se cambió de `table-container` a `table` para coincidir con la clase de Rutas.css si es necesario */}
          <div className="table"> 
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Categoría</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((prod) => (
                  <tr key={prod.id}>
                    <td>{prod.id}</td>
                    <td>{prod.nombre}</td>
                    <td>{prod.precio}</td>
                    <td>{prod.stock}</td>
                    <td>{prod.categoria}</td>
                    <td className="actions-cell"> {/* Añadida una clase para estilizar los iconos */}
                      <FaEye className="icon" />
                      <FaEdit className="icon" />
                      <FaTrash className="icon" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
    // --- FIN DE LA CORRECCIÓN ---
  );
}