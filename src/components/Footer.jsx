import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleNewsletter = (e) => {
    e.preventDefault()

    if (!email.includes('@')) {
      setMessage('Ingresa un correo válido para suscribirte.')
      return
    }

    setMessage('Suscripción realizada correctamente.')
    setEmail('')
  }

  return (
    <footer id='footer' className='footer-section'>
      <div className='container'>
        <div className='row g-4'>
          <div className='col-md-4'>
            <h4 className='fw-bold'>Edu<span className='text-info'>Cloud</span></h4>
            <p>
              Academia virtual para cursos de programación y diseño.
            </p>
          </div>

          <div className='col-md-4'>
            <h5>Navegación</h5>
            <ul className='list-unstyled'>
              <li><a href='#hero'>Inicio</a></li>
              <li><a href='#courses'>Cursos</a></li>
              <li><a href='#faq'>FAQ</a></li>
            </ul>
          </div>

          <div className='col-md-4'>
            <h5>Newsletter</h5>
            <p>Recibe novedades sobre nuevos cursos.</p>

            <form onSubmit={handleNewsletter}>
              <div className='input-group'>
                <input
                  type='email'
                  className='form-control'
                  placeholder='tu correo'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button className='btn btn-info fw-bold' type='submit'>
                  Enviar
                </button>
              </div>
            </form>

            {message && <p className='mt-2 small text-info'>{message}</p>}
          </div>
        </div>

        <hr />

        <p className='text-center mb-0'>
          © {new Date().getFullYear()} EduCloud. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}