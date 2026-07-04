import { Fragment, useEffect, useState } from 'react'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react'
import useProyectos from "../hooks/useProyectos"
import { useParams } from 'react-router-dom'

const PRIORIDAD = ["Baja", "Media", "Alta"]

const ModalFormularioTarea = () => {

    const [id, setId] = useState("")
    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [fechaEntrega, setFechaEntrega] = useState("")
    const [prioridad, setPrioridad] = useState("")

    const params = useParams()

    const {modalFormularioTarea, handleModalFormularioTarea, mostrarAlerta, submitTarea, tarea} = useProyectos()

    useEffect(() => {
        if (tarea?._id) {
            setId(tarea._id)
            setNombre(tarea.nombre ?? "")
            setDescripcion(tarea.descripcion ?? "")
            setFechaEntrega(tarea.fechaEntrega ? tarea.fechaEntrega.split("T")[0] : "")
            setPrioridad(tarea.prioridad ?? "")
        } else {
            setId("")
            setNombre("")
            setDescripcion("")
            setFechaEntrega("")
            setPrioridad("")
        }
    }, [tarea])

    const handleSubmit = async e => {
        e.preventDefault()

        if ([nombre, descripcion, fechaEntrega, prioridad].includes("")) {
            mostrarAlerta({
                msg: "Todos los campos son obligatorios",
                error: true
            })
            return
        }

            await submitTarea({id, nombre, descripcion, fechaEntrega, prioridad, proyecto: params.id})

        setId("")
        setNombre("")
        setDescripcion("")
        setFechaEntrega("")
        setPrioridad("")
    }

    

    return (
        <Transition show={modalFormularioTarea} as={Fragment} appear>
            <Dialog as="div" className="relative z-10" onClose={handleModalFormularioTarea}>
                <TransitionChild
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <DialogBackdrop className="fixed inset-0 bg-gray-500/50 transition-opacity" />
                </TransitionChild>

                <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                        <TransitionChild
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                            enterTo="opacity-100 translate-y-0 sm:scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                            leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                        >
                            <DialogPanel className="relative transform overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6">
                                <div className="hidden sm:block absolute top-0 right-0 pt-4 pr-4">
                                    <button
                                        type="button"
                                        className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                        onClick={handleModalFormularioTarea}
                                    >
                                        <span className="sr-only">Cerrar</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </div>

                                <div className="sm:flex sm:items-start">
                                    <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                                        <DialogTitle as="h3" className="text-lg leading-6 font-bold text-gray-900">
                                            {id ? "Editar Tarea" : "Crear Tarea"}
                                        </DialogTitle>
                                        <form 
                                            onSubmit={handleSubmit}
                                            className='my-10'
                                        >
                                            <div className='mb-5'>
                                                <label
                                                    className='text-gray-700 uppercase font-bold text-sm'
                                                    htmlFor='nombre'
                                                >
                                                    Nombre de la Tarea
                                                </label>
                                                <input
                                                    id="nombre"
                                                    type="text"
                                                    placeholder='Nombre de la Tarea'
                                                    className="w-full p-2 border border-gray-300 rounded-md mt-2 placeholder-gray-400  focus:border-sky-500 focus:outline-none"
                                                    value={nombre}
                                                    onChange={e => setNombre(e.target.value)}
                                                />
                                            </div>
                                            <div className='mb-5'>
                                                <label
                                                    className='text-gray-700 uppercase font-bold text-sm'
                                                    htmlFor='descripcion'
                                                >
                                                    Descripción de la Tarea
                                                </label>
                                                <input
                                                    id="descripcion"
                                                    type="text"
                                                    placeholder='Descripción de la Tarea'
                                                    className="w-full p-2 border border-gray-300 rounded-md mt-2 placeholder-gray-400  focus:border-sky-500 focus:outline-none"
                                                    value={descripcion}
                                                    onChange={e => setDescripcion(e.target.value)}
                                                />
                                            </div>
                                            <div className='mb-5'>
                                                <label
                                                    className='text-gray-700 uppercase font-bold text-sm'
                                                    htmlFor='fechaEntrega'
                                                >
                                                    Fecha de Entrega
                                                </label>
                                                <input
                                                    id="fechaEntrega"
                                                    type="date"
                                                    className="w-full p-2 border border-gray-300 rounded-md mt-2 placeholder-gray-400  focus:border-sky-500 focus:outline-none"
                                                    value={fechaEntrega}
                                                    onChange={e => setFechaEntrega(e.target.value)}
                                                />
                                            </div>
                                            <div className='mb-5'>
                                                <label
                                                    className='text-gray-700 uppercase font-bold text-sm'
                                                    htmlFor='prioridad'
                                                >
                                                    Prioridad de la Tarea
                                                </label>
                                                <select
                                                    id="prioridad"
                                                    className="w-full p-2 border border-gray-300 rounded-md mt-2 placeholder-gray-400  focus:border-sky-500 focus:outline-none"
                                                    value={prioridad}
                                                    onChange={e => setPrioridad(e.target.value)}
                                                >
                                                    <option value="">-- Seleccionar --</option>
                                                    {PRIORIDAD.map(opcion => (
                                                        <option key={opcion} value={opcion}>{opcion}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <input
                                                type="submit"
                                                value={id ? "Guardar Cambios" : "Crear Tarea"}
                                                className="bg-sky-600 w-full p-3 uppercase font-bold text-white rounded cursor-pointer hover:bg-sky-700 transition-colors"
                                            />
                                        </form>
                                    </div>
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </Transition>
    )
}

export default ModalFormularioTarea