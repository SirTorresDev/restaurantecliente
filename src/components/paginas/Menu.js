import React, {useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { FirebaseContext } from "../../firebase";
import Platillo from "../../components/ui/Platillo";


const Menu = () => {

   const { firebase } = useContext(FirebaseContext);
   const [platillos, setPlatillos] = useState([]);

   //consultar la base de datos al cargar
   useEffect(() => {
      const obtenerPlatillos =  () => {
         firebase.firestore().collection("productos").onSnapshot(manejarSnapshot);
      }
      obtenerPlatillos();
   }, [firebase]);

   function manejarSnapshot(snapshot) {
      const platillos = snapshot.docs.map((doc) => {
         return {
            id: doc.id,
            ...doc.data()
         }
      });
      //alamacenar los platillos en el state
      setPlatillos(platillos);
   }

  return (
     <>
     
     <h1 className="text-3xl font-light mb-4">Menu</h1>
        <Link to="/nuevo-platillo" className="bg-blue-800 hover:bg-blue-700 inline-block mb-5 p-2 text-white uppercase font-bold">Agregar Platillo</Link>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
           {platillos.map(platillo => (
              <Platillo key={platillo.id} platillo={platillo} />
           ))}
        </div>
     
     </>
  );
};

export default Menu;

