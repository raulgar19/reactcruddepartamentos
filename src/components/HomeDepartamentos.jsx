import React, { Component } from "react";
import Global from "../Global";
import axios from "axios";
import loadingImage from "../assets/images/loading.jpg";
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";

export default class HomeDepartamentos extends Component {
  url = Global.apiDepartamentos;

  state = {
    departamentos: [],
    status: false,
  };

  loadDepartamentos = () => {
    var request = "api/departamentos";

    axios
      .get(this.url + request)
      .then((response) => {
        console.log("Leyendo departamentos...");
        this.setState({
          status: true,
          departamentos: response.data,
        });
      })
      .catch((error) => {
        console.error("Error cargando departamentos:", error);
      });
  };

  deletedepartamento = (idDepartamento, nombreDepartamento) => {
    Swal.fire({
      title: "¿Estás seguro?",
      text: `¿Deseas eliminar el departamento "${nombreDepartamento}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        var request = "api/departamentos/" + idDepartamento;

        axios.delete(this.url + request).then((response) => {
          console.log("Eliminado");
          Swal.fire({
            title: "¡Eliminado!",
            text: "El departamento ha sido eliminado correctamente.",
            icon: "success",
            timer: 2000,
            showConfirmButton: false,
          });
          this.loadDepartamentos();
        });
      }
    });
  };

  componentDidMount() {
    this.loadDepartamentos();
  }

  render() {
    if (this.state.status === false) {
      return (
        <div className="container text-center py-5">
          <img src={loadingImage} alt="Cargando..." />
        </div>
      );
    } else {
      return (
        <div className="container py-4">
          <h1 className="text-center mb-4">Gestión de Departamentos</h1>

          <div className="p-3 border rounded shadow-sm bg-white">
            <div className="table-responsive">
              <table className="table table-striped table-hover table-bordered align-middle mb-0">
                <thead className="table-dark">
                  <tr>
                    <th>Id</th>
                    <th>Nombre</th>
                    <th>Localidad</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {this.state.departamentos.map((departamento, index) => {
                    return (
                      <tr key={index}>
                        <td>{departamento.numero}</td>
                        <td>{departamento.nombre}</td>
                        <td>{departamento.localidad}</td>
                        <td>
                          <NavLink
                            className="btn btn-info"
                            to={
                              "/update/" +
                              departamento.numero +
                              "/" +
                              departamento.nombre +
                              "/" +
                              departamento.localidad
                            }
                          >
                            Update
                          </NavLink>
                          <button
                            className="btn btn-danger ms-2"
                            onClick={() => {
                              this.deletedepartamento(
                                departamento.numero,
                                departamento.nombre
                              );
                            }}
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }
  }
}
