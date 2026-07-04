import { useState } from "react"
import useProyectos from "../hooks/useProyectos"
import Alerta from "./Alerta"

const FormularioColaborador = () => {

  const [email, setEmail] = useState("")

  const { mostrarAlerta, alerta, submitColaborador } = useProyectos()

  const handleSubmit = e => {
    e.preventDefault()

    if (email === "") {
      mostrarAlerta({
        msg: "El email es obligatorio",
        error: true
      })
      return
    }
    submitColaborador(email)
  }

  const { msg } = alerta

  return (
    <form
      className="bg-white py-10 px-5 md:w-1/2 rounded-lg shadow"
      onSubmit={handleSubmit}
    >
      {msg && <Alerta alerta={alerta} />}
      <div className="mb-5">
        <label
          className='text-gray-700 uppercase font-bold text-sm'
          htmlFor='email'
      >
          Email del colaborador
        </label>
        <input
            id="email"
            type="email"
            placeholder='Email del Usuario'
            className="w-full p-2 border border-gray-300 rounded-md mt-2 placeholder-gray-400  focus:border-sky-500 focus:outline-none"
            value={email}
            onChange={e => setEmail(e.target.value)}
        />
      </div>
      <input
        type="submit"
        value="Buscar Colaborador"
        className="bg-sky-600 w-full p-3 uppercase font-bold text-white rounded cursor-pointer hover:bg-sky-700 transition-colors"
      />
    </form>
  )
}

export default FormularioColaborador
