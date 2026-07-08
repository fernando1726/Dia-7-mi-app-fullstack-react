import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [usuarios , setUsuarios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const[enviando, setEnviando] = useState(false)

  const cargarUsuarios = () => {
    console.log(' Pidiendo datos al backend...')

    setCargando(true)
    fetch('http://localhost:3001/api/usuarios')
      .then(res => {
        if(!res.ok) {
          throw new Error('Error en la peticion')
        }
        return res.json()
      })
      .then(data => {
        console.log('Datos recibidos: ', data)
        setUsuarios(data.data)
        setCargando(false)
      })
      .catch(err => {
        console.error('X Error:', err)
        setError(err.message)
        setCargando(false)
      })
  }
  
  // UseEffect con array vacio = se ejecuta UNA SOLA VEZ cuando el componente se monta
  useEffect(() => {
    cargarUsuarios()
  }, [])

  // Agregar usuario
  const agregarUsuario = (e) => {
    e.preventDefault()

    if (!nombre.trim() || !email.trim()) {
      alert('Por favor completa todos los campos')
      return
    }

    setEnviando(true)

    fetch('http://localhost:3001/api/usuarios', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({nombre, email})
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setNombre('')
          setEmail('')
          cargarUsuarios()
        } else {
          alert(`X ${data.error}`)
        }
      })
      .catch(err => {
        alert('X Error al agregar usuario');
        console.error(err);
      })
      .finally(() => {
        setEnviando(false)
      })
  }

  // Estado: Cargando
  if (cargando) {
    return (
      <div className='container text-center mt-5'>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="mt-3 text-muted">Cargando usuarios...</p>
      </div>
    )
  }

  //Estado: Error
  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          <strong>X Error:</strong>{error}
        </div>
      </div>
    )
  }

  //Estado: Sin Datos
  /*if (usuarios.length === 0) {
    return (
      <div className="container mt-5">
        <div className="alert alert-info text-center" role="alert">
          <h4>No hay usuarios disponibles</h4>
        </div>
      </div>
    )
  }*/

  //Estado: Datos Cargados
  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* HEADER */}
          <div className="text-center mb-4">
            <h1 className="display-4 fw-bold text-primary">Lista de Usuarios</h1>
            <p className="text-muted">
              <span className="badge bg-primary fs-6">{usuarios.length} usuarios</span> en total
            </p>
          </div>

          {/* FORMULARIO */}
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">+ Agregar nuevo usuario</h5>
            </div>
            <div className="card-body">
              <form onSubmit={agregarUsuario}>
                <div className='row g-3'>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Nombre</label>
                    <input 
                      type="text" 
                      className="form-control"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)} 
                      placeholder = "Ej. Juan Pérez"
                      disabled= {enviando}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Email</label>
                    <input 
                      type="email" 
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)} 
                      placeholder = "ejemplo@email.com"
                      disabled= {enviando}
                    />
                  </div>
                  <div className="col-12">
                    <button 
                      type="submit"
                      className="btn btn-success w-100"
                      disabled={enviando}
                    >
                      {
                        enviando ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            Agregando...
                          </>
                        ) : (
                          '+ Agregar Usuario'
                        )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* LISTA DE USUARIOS */}
          <div className="row g-3">
            {usuarios.map((usuario) => {
              return (
                <div key={usuario.id} className="col-12 card-transition">
                  <div className="card shadow-sm hover-card">
                    <div className="card-body d-flex align-items-center gap-3">
                      {/* Avatar con inicial*/}
                      <div className="avatar-circle bg-primary text-white flex-shrink-0">
                        {usuario.nombre.charAt(0).toUpperCase()}
                      </div>
                      {/* Contenido alineado a la izquierda */}
                      <div className="flex-grow-1 text-start">
                        <h5 className="card-title mb-1">{usuario.nombre}</h5>
                        <p className="card-text textmuted mb-0">
                          <i className="bi bi-envelope me-1"></i>
                          {usuario.email}
                        </p>
                      </div>
                      {/* Badge ID */}
                      <span className='bagde bg-light text-secondary rounded-pill flex-shrink-0'>
                        #{usuario.id}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
