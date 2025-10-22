import React, { Component } from "react";
import Global from "../Global";
import { Navigate } from "react-router-dom";
import axios from "axios";

export default class CreateDepartamento extends Component {
  url = Global.apiDepartamentos;
  cajaNumero = React.createRef();
  cajaNombre = React.createRef();
  cajaLocalidad = React.createRef();

  state = {
    status: false,
  };

  insertDepartamento = (event) => {
    event.preventDefault();
    var request = "api/departamentos";
    var departamento = {
      numero: parseInt(this.cajaNumero.current.value),
      nombre: this.cajaNombre.current.value,
      localidad: this.cajaLocalidad.current.value,
    };

    axios.post(this.url + request, departamento).then((response) => {
      console.log("Departamento creado...");
      this.setState({
        status: true,
      });
    });
  };

  render() {
    return (
      // 1. Contenedor principal con padding vertical
      <div className="container py-4">
        {this.state.status === true && <Navigate to="/" />}

        {/* 2. Centramos el contenido y limitamos el ancho */}
        <div className="row">
          <div className="col-12 col-md-8 col-lg-6 mx-auto">
            {/* 3. Usamos un 'card' para envolver el formulario */}
            <div className="card shadow-sm border-0">
              <div className="card-body p-4 p-md-5">
                <h1 className="h3 text-center mb-4">Crear Departamento</h1>

                {/* 4. Usamos onSubmit en el form, no onClick en el botón */}
                <form onSubmit={this.insertDepartamento}>
                  {/* 5. Agrupamos label/input con 'mb-3' y 'htmlFor/id' */}
                  <div className="mb-3">
                    <label htmlFor="idNum" className="form-label">
                      Id departamento
                    </label>
                    <input
                      className="form-control"
                      type="number" // 6. Tipo de input correcto
                      ref={this.cajaNumero}
                      id="idNum"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="idNombre" className="form-label">
                      Nombre
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      ref={this.cajaNombre}
                      id="idNombre"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="idLoc" className="form-label">
                      Localidad
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      ref={this.cajaLocalidad}
                      id="idLoc"
                      required
                    />
                  </div>

                  <div className="d-grid mt-4">
                    <button className="btn btn-primary btn-lg" type="submit">
                      Crear departamento
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
