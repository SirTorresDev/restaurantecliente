import React, { useEffect, useState, useContext } from "react";
import { FirebaseContext } from "../../firebase";
import Orden from "../ui/Orden";

const Ordenes = () => {
  const { firebase } = useContext(FirebaseContext);

  const [ordenes, setOrdenes] = useState([]);

  useEffect(() => {
    const unsubscribe = firebase.db
      .collection("ordenes")
      .onSnapshot(manejarSnapshot);

    return () => unsubscribe();
  }, [firebase]);

  function manejarSnapshot(snapshot) {
    const ordenes = snapshot.docs.map((doc) => {
      return {
        id: doc.id,
        ...doc.data(),
      };
    });
    const ordenesPendientes = ordenes.filter((orden) => orden.completado !== true);
    setOrdenes(ordenesPendientes);
  }


  return (
    <div>
      <h1>Ordenes</h1>
      <div className="sm:flex sm:flex-wrap -mx-3">
        {ordenes.map((orden) => (
          <Orden key={orden.id} orden={orden} />
        ))}
      </div>
    </div>
  );
};

export default Ordenes;
