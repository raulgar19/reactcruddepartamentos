import React from "react";
import { Link } from "react-router-dom";

export default function MenuDepartamentos() {
  return (
    // 1. Añadimos bg-dark y data-bs-theme="dark" para el tema oscuro
    <nav className="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
      {/* 2. Cambiamos container-fluid por container para centrarlo */}
      <div className="container">
        <Link className="navbar-brand" to="/">
          Gestión Dept.
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">
                Inicio
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/create">
                Crear Departamento
              </Link>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="/"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Empleados
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="/">
                    Ver Empleados
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="/">
                    Añadir Empleado
                  </a>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <a className="dropdown-item" href="/">
                    Algo más
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
