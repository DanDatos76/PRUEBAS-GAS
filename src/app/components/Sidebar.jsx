import React from 'react'
import Link from 'next/link';
import { FaTachometerAlt, FaRoute, FaBox, FaMapMarkerAlt, FaBell, FaSignOutAlt } from "react-icons/fa";
import '../styles/Dashboard.css';




function Sidebar() {
  return (
    <aside className="sidebar">
            <img src="/assets/logo.png" alt="Logo" className="logo" />
            <nav className="menu">
              <a href="./dashboard" className="menu-item active"><FaTachometerAlt /> Dashboard</a>
              <a href="./rutas" className="menu-item active"  ><FaRoute /> Rutas</a>
              <a href="./productos" className="menu-item active"><FaBox /> Productos</a>
              <a href="camiones"   className="menu-item active"><FaMapMarkerAlt /> Ubicaciones</a>
            </nav>
            <Link href="./" style={{ textDecoration: 'none', width: '100%' }}>
            <button className="logout"><FaSignOutAlt /> Cerrar Sesión</button>
            </Link>

          </aside>)
}

export default Sidebar