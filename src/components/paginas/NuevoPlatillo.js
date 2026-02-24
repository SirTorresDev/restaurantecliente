import React, {useContext, useState} from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FirebaseContext } from "../../firebase";
import { useNavigate } from "react-router-dom";


const NuevoPlatillo = () => {

  //state para las imagenes
  const [subiendo, setSubiendo] = useState(false);
  const [progreso, setProgreso] = useState(0);
  const [urlImagen, setUrlImagen] = useState("");

  //Context con las operaciones de firebase
  const { firebase } = useContext(FirebaseContext);

  // Hook para redireccionar
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      nombre: "",
      precio: "",
      categoria: "",
      imagen: "",
      descripcion: "",

    },
    validationSchema: Yup.object({
      nombre: Yup.string().min(3, "El nombre del platillo debe tener al menos 3 caracteres").required("El nombre del platillo es obligatorio"),
      precio: Yup.number().min(1, "Debes agregar un número").required("El precio del platillo es obligatorio"),
      categoria: Yup.string().required("La categoria es obligatoria"),
      descripcion: Yup.string().min(20, "La descripcion debe tener al menos 20 caracteres").required("La descripcion es obligatoria"),
    }),
    onSubmit: async (values) => {
      try {
        const { imagen, ...restoValores } = values;
        let imagenUrl = urlImagen;

        if (imagen && !urlImagen) {
          // Iniciar la subida
          handleUploadStart();
          
          const nombreArchivo = `${Date.now()}-${imagen.name}`;
          const referenciaArchivo = firebase.storage().ref("platillos").child(nombreArchivo);
          
          // Tarea de subida con seguimiento de progreso
          const uploadTask = referenciaArchivo.put(imagen);

          // Monitorear progreso
          uploadTask.on(
            'state_changed',
            (snapshot) => {
              const porcentaje = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
              handleProgress(porcentaje);
            },
            (error) => {
              handleUploadError(error);
            },
            async () => {
              // Al completar, obtener URL
              imagenUrl = await uploadTask.snapshot.ref.getDownloadURL();
              handleUploadSuccess(imagenUrl);
            }
          );

          // Esperar a que termine la subida
          await uploadTask;
          imagenUrl = await uploadTask.snapshot.ref.getDownloadURL();
        }

        await firebase.firestore().collection("productos").add({
          ...restoValores,
          imagen: imagenUrl,
          existencia: true,
        });

        navigate('/menu');
      } catch (error) {
        setSubiendo(false);
      }
    },
  });

  const handleUploadStart = () => {
    setProgreso(0);
    setSubiendo(true);
  };
  const handleUploadError = (error) => {
    setSubiendo(false);
  };
  const handleUploadSuccess = (imagenUrl) => {
    setProgreso(100);
    setSubiendo(false);
    setUrlImagen(imagenUrl);
  };
  const handleProgress = (progresoActual) => {
    setProgreso(progresoActual);
  };

  return (
    <>
      <h1 className="text-3xl font-light mb-4">Agregar Platillo</h1>

      <div className="flex justify-center mt-10">
        <div className="w-full max-w-3xl">
          <form onSubmit={formik.handleSubmit}>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="nombre"
              >
                Nombre
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                placeholder="Nombre del platillo"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                value={formik.values.nombre}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.nombre && formik.errors.nombre ? (
              <div className="my-2 bg-red-100 border-l-4 border-red-500 text-red-700 p-4">
                <p className="font-bold">Error</p>
                <p>{formik.errors.nombre}</p>
              </div>
            ) : null}

            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="precio"
              >
                Precio
              </label>
              <input
                type="text"
                id="precio"
                name="precio"
                placeholder="20€"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                value={formik.values.precio}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.precio && formik.errors.precio ? (
              <div className="my-2 bg-red-100 border-l-4 border-red-500 text-red-700 p-4">
                <p className="font-bold">Error</p>
                <p>{formik.errors.precio}</p>
              </div>
            ) : null}

            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="categoria"
              >
                Categoria              </label>
              <select
                id="categoria"
                name="categoria"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                value={formik.values.categoria}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="">-- Seleccione --</option>
                <option value="desayuno">-- Desayuno --</option>
                <option value="comida">-- Comida --</option>
                <option value="cena">-- Cena --</option>
                <option value="bebida">-- Bebida --</option>
                <option value="postre">-- Postre --</option>
                <option value="ensalada">-- Ensalada --</option>

              </select>
            </div>
            {formik.touched.categoria && formik.errors.categoria ? (
              <div className="my-2 bg-red-100 border-l-4 border-red-500 text-red-700 p-4">
                <p className="font-bold">Error</p>
                <p>{formik.errors.categoria}</p>
              </div>
            ) : null}

             <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="imagen"
              >
                Imagen
              </label>
              <input
                type="file"
                id="imagen"
                name="imagen"
                accept="image/jpeg,image/png,image/webp"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                onChange={(event) => formik.setFieldValue("imagen", event.currentTarget.files[0])}
              />

              {subiendo && (
                <div className="mt-4">
                  <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between">
                      <div>
                        <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
                          Subiendo imagen...
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-semibold inline-block text-blue-600">
                          {Math.round(progreso)}%
                        </span>
                      </div>
                    </div>
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
                      <div 
                        style={{ width: `${progreso}%` }}
                        className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500 transition-all duration-300"
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              {urlImagen && (
                <div className="mt-4">
                  <p className="text-green-600 font-bold mb-2">✓ Imagen cargada correctamente</p>
                  <img 
                    src={urlImagen} 
                    alt="Vista previa" 
                    className="h-32 w-32 object-cover rounded border-2 border-green-500"
                  />
                </div>
              )}
            </div>

            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="nombre"
              >
                Descripcion
              </label>
              <textarea
                type="text"
                id="descripcion"
                name="descripcion"
                placeholder="Descripción del Platillo"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-400"
                value={formik.values.descripcion}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            {formik.touched.descripcion && formik.errors.descripcion ? (
              <div className="my-2 bg-red-100 border-l-4 border-red-500 text-red-700 p-4">
                <p className="font-bold">Error</p>
                <p>{formik.errors.descripcion}</p>
              </div>
            ) : null}

            <input
              type="submit"
              value={subiendo ? "Subiendo imagen..." : "Agregar Platillo"}
              disabled={subiendo}
              className={`w-full inline-block mt-5 p-2 text-white uppercase font-bold ${
                subiendo 
                  ? "bg-gray-400 cursor-not-allowed" 
                  : "bg-gray-800 hover:bg-gray-700 cursor-pointer"
              }`}
            />

          </form>
        </div>
      </div>
    </>
  );
};

export default NuevoPlatillo;
