import { formatearFecha } from "../herpers/formatearfecha"
import useProyectos from "../hooks/useProyectos"

const Tarea = ({tarea}) => {

    const { handleModalEditarTarea, handleModalEliminarTarea } = useProyectos()

    const { nombre, descripcion, prioridad, fechaEntrega, estado, _id } = tarea
  return (
    <div className="border-b-gray-300 flex justify-between items-center p-5">
      <div>
        <p className="mb-1 text-xl">{nombre}</p>
        <p className="mb-1 text-sm text-gray-500 mt-2 uppercase">{descripcion}</p>
        <p className="mb-1 text-sm text-gray-600 mt-2">Fecha Entrega: {formatearFecha(fechaEntrega)}</p>
        <p className="mb-1 text-sm text-gray-600 mt-2">Prioridad: {prioridad}</p>
      </div>
      <div className="flex gap-2">
        <button
            className="bg-sky-600 px-4 py-3 text-white uppercase font-bold text-sm rounded-lg"
            onClick={() => handleModalEditarTarea(tarea)}
        >
            Editar
        </button>

        {estado ? (
            <button
                className="bg-green-600 px-4 py-3 text-white uppercase font-bold text-sm rounded-lg ml-2"
            >
                Completa
            </button>
        ) : (
            <button
                className="bg-yellow-600 px-4 py-3 text-white uppercase font-bold text-sm rounded-lg ml-2"
            >
                Incompleta
            </button>
        )}

        <button
            className="bg-red-600 px-4 py-3 text-white uppercase font-bold text-sm rounded-lg ml-2"
            onClick={() => handleModalEliminarTarea(tarea)}
        >
            Eliminar
        </button>

      </div>
    </div>
  )
}

export default Tarea
