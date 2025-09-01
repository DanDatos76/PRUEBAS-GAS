// src/pages/Clientes.jsx

import React from "react";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import "../styles/Clentes.css";
import "../styles/Rutas.css";

// Importa los componentes compartidos
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const clientes = [
  { zona: "Zona 1", codigo: "5368347u", nombre: "María Camila Díaz", direccion: "María Camila Díaz", estado: true },
  { zona: "Zona 1", codigo: "5368347u", nombre: "María Camila Díaz", direccion: "María Camila Díaz", estado: true },
  { zona: "Zona 1", codigo: "5368347u", nombre: "María Camila Díaz", direccion: "María Camila Díaz", estado: true },
  { zona: "Zona 1", codigo: "5368347u", nombre: "María Camila Díaz", direccion: "María Camila Díaz", estado: true },
  { zona: "Zona 1", codigo: "5368347u", nombre: "María Camila Díaz", direccion: "María Camila Díaz", estado: true },
  { zona: "Zona 1", codigo: "5368347u", nombre: "María Camila Díaz", direccion: "María Camila Díaz", estado: true },
  { zona: "Zona 1", codigo: "5368347u", nombre: "María Camila Díaz", direccion: "María Camila Díaz", estado: true },
  { zona: "Zona 1", codigo: "5368347u", nombre: "María Camila Díaz", direccion: "María Camila Díaz", estado: true },
  { zona: "Zona 1", codigo: "5368347u", nombre: "María Camila Díaz", direccion: "María Camila Díaz", estado: true },
  { zona: "Zona 11", codigo: "5368347u", nombre: "María Camila Díaz", direccion: "María Camila Díaz", estado: true },
];

export default function Clientes() {
  return (
    <div className="layout">
      {/* Sidebar */}
      <div className="sidebar">
        <Sidebar />
      </div>

      {/* Main */}
      <div className="main">
        <Header />

        {/* Contenido */}
        <div className="container">
          {/* Encabezado */}
          <div className="header">
            <h2 className="title">👥 Clientes</h2>
            <p className="desc">
              Lorem Ipsum has been the industry's standard dummy text ever since
              the 1500s, when an ...
            </p>
            <div className="actions">
              <button className="filter">Filtrar por zona</button>
              <button className="addButton">Agregar Cliente</button>
            </div>
          </div>

          {/* Tabla */}
          <div className="table">
            <table className="clientes-table">
              <thead>
                <tr>
                  <th>Zonas</th>
                  <th>Código</th>
                  <th>Nombre de Cliente</th>
                  <th>Dirección</th>
                  <th>x10</th>
                  <th>x15</th>
                  <th>x30</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {clientes.map((c, i) => (
                  <tr key={i}>
                    <td>{c.zona}</td>
                    <td>{c.codigo}</td>
                    <td>{c.nombre}</td>
                    <td>{c.direccion}</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                    <td>
                      <label className="switch">
                        <input type="checkbox" defaultChecked={c.estado} />
                        <span className="slider"></span>
                      </label>
                    </td>
                    <td className="acciones">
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
  );
}
