import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import Alerta from "../components/Alerta"
  // import axios from "axios"
import clienteAxios from "../config/clienteAxios"
const ConfirmarCuenta = () => {

  const [alerta, setAlerta] = useState({})

  const [cuentaConfirmada, setCuentaConfirmada] = useState(false)

  const params = useParams()

  const { id } = params
  
  // Evita que el efecto se ejecute dos veces en desarrollo (React StrictMode)
  // usando un marcador global por token. En un reload real, este marcador se reinicia.
  if (!globalThis.__confirmarCuentaRuns) {
    globalThis.__confirmarCuentaRuns = new Set()
  }

  useEffect(() => {
    // Si ya ejecutamos esta confirmación para este id en esta sesión, no repetir
    if (globalThis.__confirmarCuentaRuns.has(id)) return
    globalThis.__confirmarCuentaRuns.add(id)

    const confirmarCuenta = async () => {
      try {
        const url = `/usuarios/confirmar/${id}`
        const { data } = await clienteAxios.get(url)
        setAlerta({
          msg: data.msg,
          error: false
        })

        setCuentaConfirmada(true)
      } catch (error) {
        setAlerta(prev => {
          // Si ya teníamos un mensaje de éxito, no sobreescribir con error
          if (prev && prev.msg && prev.error === false) return prev
          return {
            msg: error?.response?.data?.msg || "Error al confirmar la cuenta",
            error: true
          }
        })
      }
    }
    confirmarCuenta()
  }, [id])
  const { msg } = alerta

  return (
    <>
      <h1 className="text-sky-600 font-black text-6xl capitalize">
        Confirma tu <span className="text-slate-700">Cuenta</span>
      </h1>
      <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">
        {msg && <Alerta alerta={alerta} />}

        {cuentaConfirmada && (
          <Link
            className="block text-center my-5 text-slate-500 uppercase text-sm"
            to="/"
          >
            Iniciar Sesión
          </Link>
        )}
      </div>
    </>
  )
}

export default ConfirmarCuenta
