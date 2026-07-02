export default function Navbar({ onRegister }) {
  return (
    <nav className='navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow'>
      <div className='container'>
        <a className='navbar-brand fw-bold' href='#hero'>
          Edu<span className='text-info'>Cloud</span>
        </a>

        <button
          className='navbar-toggler'
          type='button'
          data-bs-toggle='collapse'
          data-bs-target='#navbarNav'
          aria-controls='navbarNav'
          aria-expanded='false'
          aria-label='Toggle navigation'
        >
          <span className='navbar-toggler-icon'></span>
        </button>

        <div className='collapse navbar-collapse' id='navbarNav'>
          <ul className='navbar-nav ms-auto align-items-lg-center'>
            <li className='nav-item'>
              <a className='nav-link' href='#hero'>Inicio</a>
            </li>

            <li className='nav-item dropdown'>
              <a
                className='nav-link dropdown-toggle'
                href='#courses'
                role='button'
                data-bs-toggle='dropdown'
                aria-expanded='false'
              >
                Cursos
              </a>
              <ul className='dropdown-menu'>
                <li><a className='dropdown-item' href='#courses'>Programación</a></li>
                <li><a className='dropdown-item' href='#instructors'>Instructores</a></li>
                <li><a className='dropdown-item' href='#faq'>Preguntas frecuentes</a></li>
              </ul>
            </li>

            <li className='nav-item'>
              <a className='nav-link' href='#footer'>Contacto</a>
            </li>

            <li className='nav-item ms-lg-3'>
              <button className='btn btn-info fw-bold' onClick={onRegister}>
                Registrarse
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}