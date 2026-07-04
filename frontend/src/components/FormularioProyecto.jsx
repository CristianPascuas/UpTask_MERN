import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import useProyectos from "../hooks/useProyectos"
import Alerta from "./Alerta"

const FormularioProyecto = () => {

    const [id, setId] = useState(null)
    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [fechaEntrega, setFechaEntrega] = useState("")
    const [cliente, setCliente] = useState("")

    const params = useParams()
    const { mostrarAlerta, alerta, submitProyecto, proyecto } = useProyectos()

    useEffect(() => {
        if (params.id) {
            setId(params.id)
            setNombre(proyecto?.nombre ?? "")
            setDescripcion(proyecto?.descripcion ?? "")
            setFechaEntrega(proyecto?.fechaEntrega ? proyecto.fechaEntrega.split("T")[0] : "")
            setCliente(proyecto?.cliente ?? "")
            return
        }

        setId(null)
        setNombre("")
        setDescripcion("")
        setFechaEntrega("")
        setCliente("")
    }, [params.id, proyecto])

    const handleSubmit = async e => {
        e.preventDefault()

        if ([nombre, descripcion, fechaEntrega, cliente].includes("")) {
            mostrarAlerta({
                msg: "Todos los campos son obligatorios",
                error: true
            })
            return
        }

        //pasar datos al provider
        await submitProyecto({ id, nombre, descripcion, fechaEntrega, cliente })

        setId(null)
        setNombre("")
        setDescripcion("")
        setFechaEntrega("")
        setCliente("")

    }

    const { msg } = alerta

  return (
    <form
        onSubmit={handleSubmit} 
        className="bg-white py-10 px-5 md:w-1/2 rounded-lg shadow"
    >
        {msg && <Alerta alerta={alerta} />}
        <div className="mb-5">
            <label className="text-gray-700 uppercase font-bold text-sm"
                htmlFor="nombre"
            >Nombre Proyectos
            </label>
            <input
                id="nombre"
                type="text"
                className=" border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md  border-gray-200 focus:border-sky-500 focus:outline-none"
                placeholder="Nombre del Proyecto"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
            >
            </input>
        </div>
        <div className="mb-5">
            <label className="text-gray-700 uppercase font-bold text-sm"
                htmlFor="descripcion"
            >Descripcion 
            </label>
            <textarea
                id="descripcion"
                type="text"
                className=" border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md  border-gray-200 focus:border-sky-500 focus:outline-none"
                placeholder=""
                value={descripcion}
                onChange={e => setDescripcion(e.target.value)}
            >
            </textarea>
        </div>
        <div className="mb-5">
            <label className="text-gray-700 uppercase font-bold text-sm"
                htmlFor="fechaEntrega"
            >Fecha de Entrega
            </label>
            <input
                id="fechaEntrega"
                type="date"
                className=" border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md  border-gray-200 focus:border-sky-500 focus:outline-none"
                placeholder=""
                value={fechaEntrega}
                onChange={e => setFechaEntrega(e.target.value)}
            >
            </input>
        </div>
        <div className="mb-5">
            <label className="text-gray-700 uppercase font-bold text-sm"
                htmlFor="cliente"
            >Nombre del Cliente
            </label>
            <input
                id="cliente"
                type="text"
                className=" border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md  border-gray-200 focus:border-sky-500 focus:outline-none"
                placeholder=""
                value={cliente}
                onChange={e => setCliente(e.target.value)}
            >
            </input>
        </div>

        <input
            type="submit"
            value={id ? "Actualizar Proyecto" : "Crear Proyecto"}
            className="bg-sky-600 w-full p-3 uppercase font-bold text-white rounded cursor-pointer hover:bg-sky-500 transition-colors"
        />

    </form>
  )
}

export default FormularioProyecto
