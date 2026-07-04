import { Fragment } from 'react'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react'
import useProyectos from "../hooks/useProyectos"

const ModalEliminarTarea = () => {

	const { modalEliminarTarea, handleModalEliminarTarea, tarea, eliminarTarea } = useProyectos()

	return (
		<Transition show={modalEliminarTarea} as={Fragment} appear>
			<Dialog as="div" className="relative z-10" onClose={handleModalEliminarTarea}>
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
										onClick={handleModalEliminarTarea}
									>
										<span className="sr-only">Cerrar</span>
										<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
											<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
										</svg>
									</button>
								</div>

								<div className="sm:flex sm:items-start">
									<div className="mx-auto shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-red-800">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                                        </svg>
                                    </div>
                                    <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
										<DialogTitle as="h3" className="text-lg leading-6 font-bold text-gray-900">
											Eliminar Tarea
										</DialogTitle>
										<p className="mt-2 text-sm text-gray-600">
											¿Deseas eliminar la tarea {tarea?.nombre ? `"${tarea.nombre}"` : ''}?
										</p>
										<div className="mt-6 flex justify-end gap-3">
											<button
												type="button"
												className="bg-red-600 p-3 uppercase font-bold text-white rounded hover:bg-red-700 transition-colors"
												onClick={eliminarTarea}
											>
												Eliminar
											</button>
											<button
												type="button"
												className="bg-gray-200 p-3 uppercase font-bold text-gray-700 rounded hover:bg-gray-300 transition-colors"
												onClick={handleModalEliminarTarea}
											>
												Cancelar
											</button>
										</div>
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

export default ModalEliminarTarea
