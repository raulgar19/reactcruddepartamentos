import React, { Component } from "react";
import Global from "../Global";
import { Navigate } from "react-router-dom";
import axios from "axios";

export default class UpdateDepartamento extends Component {
  url = Global.apiDepartamentos;
  cajaId = React.createRef();
  cajaNombre = React.createRef();
  cajaLocalidad = React.createRef();

  state = {
    status: false,
  };

  updateDepartamento = (event) => {
    event.preventDefault();
    var request = "api/departamentos";
    var departamento = {
      numero: parseInt(this.cajaId.current.value),
      nombre: this.cajaNombre.current.value,
      localidad: this.cajaLocalidad.current.value,
    };

    axios.put(this.url + request, departamento).then((response) => {
      console.log("Modificado");
      this.setState({
        status: true,
      });
    });
  };

  render() {
    return (
      <div className="container py-4">
        {this.state.status === true && <Navigate to="/" />}

        <div className="row">
          <div className="col-12 col-md-8 col-lg-6 mx-auto">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4 p-md-5">
                <h1 className="h3 text-center mb-4">Update Departamento</h1>

                <form>
                  <div className="mb-3">
                    <label className="form-label">Id</label>
                    <input
                      className="form-control"
                      type="text"
                      ref={this.cajaId}
                      defaultValue={this.props.id}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Nombre</label>
                    <input
                      className="form-control"
                      type="text"
                      ref={this.cajaNombre}
                      defaultValue={this.props.nombre}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Localidad</label>
                    <input
                      className="form-control"
                      type="text"
                      ref={this.cajaLocalidad}
                      defaultValue={this.props.localidad}
                    />
                  </div>

                  <div className="d-grid mt-4">
                    <button
                      className="btn btn-success btn-lg"
                      onClick={this.updateDepartamento}
                    >
                      Update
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
