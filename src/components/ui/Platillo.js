import React, { useContext } from "react";
import PropTypes from "prop-types";
import { FirebaseContext } from "../../firebase";

const Platillo = ({ platillo }) => {
  //context de firebase para modificar la bbdd
  const { firebase } = useContext(FirebaseContext);


  const { nombre, imagen, existencia, categoria, precio, descripcion } =
    platillo;


    //modficar la disponibilidad del platillo en la base de datos
    const cambiarDisponibilidad = async (id, nuevaExistencia) => {
      try { 
        await firebase.firestore().collection("productos").doc(id).update({
          existencia: nuevaExistencia
        });
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <div className="w-full px-3 mb-4">
      <div className="p-5 shadow-md bg-white">
        <div className="lg-flex">
          <div className="lg:w-5/12">
            <img
              src={imagen}
              alt={`Imagen platillo ${nombre}`}
              className="w-full h-40 object-cover object-center mb-4"
            />
            <div className="sm:flex sm:-mx-2">
              <label className="block mt-5 sm:w-1/2 sm:px-2 pl-2">
                <span className="block text-gray-800 mb-2">
                  Existencia: {""}
                </span>
                <select
                  className="bg-white shadow appearance-none border rounded w-full py-2 px-3 leading-tight focus:outline-none focus:shadow-outline"
                  value={existencia}
                  onChange={(event) => cambiarDisponibilidad(platillo.id, event.target.value)}
                >
                  <option value="disponible">Disponible</option>
                  <option value="agotado">Agotado</option>
                </select>
              </label>
            </div>
          </div>
          <div className="lg:w-7/12 xl:w-9/12 pl-5">
            <p className="font-bold text-2xl text-yellow-600 mb-4">{nombre}</p>
            <p className="text-gray-600 mb-4 ">
              Categoria: {""}
              <span className="text-gray-700 font-bold">
                {categoria?.toUpperCase()}
              </span>
            </p>
            <p className="text-gray-600 mb-4">{descripcion}</p>
            <p className="text-gray-600 mb-4 ">
              Precio: {""}
              <span className="text-gray-700 font-bold">€{precio}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

Platillo.propTypes = {
  platillo: PropTypes.shape({
    id: PropTypes.string.isRequired,
    nombre: PropTypes.string.isRequired,
    imagen: PropTypes.string,
    existencia: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
    categoria: PropTypes.string,
    precio: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    descripcion: PropTypes.string,
  }).isRequired,
};

export default Platillo;
