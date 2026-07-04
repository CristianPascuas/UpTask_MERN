import { Link } from "react-router-dom"

const Header = () => {
  return (
    <header className="px-4 py-5 bg-white border border-gray-200 rounded-2xl shadow-sm">
        <div className="md:flex md:justify-between">
            <h2 className="text-4xl text-sky-600 font-black text-center">
                UpTask
            </h2>

            <input
                type="search"
                placeholder="Buscar Proyectos"
                className="rounded-2xl lg:w-96 block p-2 border border-gray-200  focus:border-sky-500 focus:outline-none"
            />
            
            <div className="flex items-center gap-4">
                <Link
                    to="/proyectos"
                    className="font-bold uppercase"
                >
                    Proyectos
                </Link>

                <button
                    type="button"
                    className="text-white text-sm bg-sky-600 p-3 rounded-md uppercase font-bold"
                >
                    Cerrar Sesion
                </button>

            </div>
        </div>
    </header>
  )
}

export default Header
