import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    curso: '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    document.title = 'EduCloud - Cursos Online'
  }, [])

  const openModal = () => {
    setShowModal(true)
    setError('')
    setSuccess('')
  }

  const closeModal = () => {
    setShowModal(false)
    setError('')
    setSuccess('')
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.nombre.trim()) {
      setError('Debes ingresar tu nombre.')
      return
    }

    if (!formData.email.includes('@')) {
      setError('Debes ingresar un correo válido.')
      return
    }

    if (!formData.curso) {
      setError('Debes seleccionar un curso.')
      return
    }

    setError('')
    setSuccess('Registro enviado correctamente.')
    setFormData({
      nombre: '',
      email: '',
      curso: '',
    })
  }

  return (
    <>
      <Navbar onRegister={openModal} />

      <main>
        <Hero onRegister={openModal} />
        <Features />
      </main>

      <Footer />

      {showModal && (
        <div className='custom-modal-backdrop'>
          <div className='custom-modal card shadow-lg'>
            <div className='card-header d-flex justify-content-between align-items-center'>
              <h5 className='mb-0'>Registro a EduCloud</h5>
              <button className='btn-close' onClick={closeModal}></button>
            </div>

            <div className='card-body'>
              <form onSubmit={handleSubmit}>
                <div className='mb-3'>
                  <label className='form-label'>Nombre</label>
                  <input
                    type='text'
                    name='nombre'
                    className='form-control'
                    value={formData.nombre}
                    onChange={handleChange}
                    placeholder='Ingresa tu nombre'
                  />
                </div>

                <div className='mb-3'>
                  <label className='form-label'>Correo</label>
                  <input
                    type='email'
                    name='email'
                    className='form-control'
                    value={formData.email}
                    onChange={handleChange}
                    placeholder='ejemplo@correo.com'
                  />
                </div>

                <div className='mb-3'>
                  <label className='form-label'>Curso de interés</label>
                  <select
                    name='curso'
                    className='form-select'
                    value={formData.curso}
                    onChange={handleChange}
                  >
                    <option value=''>Selecciona un curso</option>
                    <option value='React'>React desde cero</option>
                    <option value='Diseño UX/UI'>Diseño UX/UI</option>
                    <option value='JavaScript'>JavaScript moderno</option>
                  </select>
                </div>

                {error && <div className='alert alert-danger'>{error}</div>}
                {success && <div className='alert alert-success'>{success}</div>}

                <button type='submit' className='btn btn-primary w-100'>
                  Enviar registro
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
