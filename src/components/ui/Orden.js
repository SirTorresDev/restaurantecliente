import React, { useState, useContext } from "react";
import { FirebaseContext } from "../../firebase";

const Orden = ({ orden }) => {
  const { firebase } = useContext(FirebaseContext);
  const [tiempoEntrega, setTiempoEntrega] = useState(0);

  // Función para definir el tiempo de entrega
  const definirTiempoEntrega = (id) => {
    const tiempoEntregaFinal = Number.parseInt(tiempoEntrega, 10) || 0;
    if (tiempoEntregaFinal <= 0) {
      return;
    }
    try {
      firebase.db.collection("ordenes").doc(id).update({
        tiempoEntrega: tiempoEntregaFinal,
        completado: false,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const completarOrden = (id) => {
    try {
      firebase.db.collection("ordenes").doc(id).update({ completado: true });
    } catch (error) {
      console.error("Error al marcar la orden como completada:", error);
    }
  };

  return (
    <div className="sm:w-1/2 lg:w-1/3 px-2 mb-4">
      <div className="p-4 shadow-md bg-white h-full flex flex-col rounded">
        <h1 className="text-yellow-600 text-lg font-bold break-words"> {orden.id} </h1>
        <div className="mt-2 space-y-1 flex-1">
          {orden.orden.map((platillos) => (
            <p key={platillos.id} className="text-gray-600">
              {platillos.cantidad} {platillos.nombre}
            </p>
          ))}
        </div>

        <p className="text-gray-700 font-bold mt-3">
          Total a Pagar: {orden.totalPagar}€
        </p>

        {orden.tiempoEntrega === 0 && (
          <div className="mt-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Tiempo de Entrega
            </label>

            <input
              type="number"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline  "
              min="1"
              max="20"
              placeholder="20"
              value={tiempoEntrega}
              onChange={(e) => setTiempoEntrega(parseInt(e.target.value))}
            />

            <button
              onClick={() => definirTiempoEntrega(orden.id)}
              type="submit"
              className="bg-gray-800 hover:bg-gray-900 w-full mt-4 p-2 text-white uppercase font-bold"
            >
              Definir Tiempo
            </button>
          </div>
        )}

        {orden.tiempoEntrega > 0 && (
          <p className="text-gray-700 mt-4">
            Tiempo de Entrega:
            <span className="font-bold"> {orden.tiempoEntrega} Minutos</span>
          </p>
        )}

        {!orden.completado && orden.tiempoEntrega > 0 && (
          <button
            type="button"
            className="bg-blue-800 hover:bg-blue-700 w-full mt-4 p-2 text-white uppercase font-bold"
            onClick={() => completarOrden(orden.id)}
          >
            Marcar como lista
          </button>
        )}
      </div>
    </div>
  );
};

export default Orden;
