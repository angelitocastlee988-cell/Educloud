export default function Hero({ onRegister }) {
  return (
    <section id='hero' className='hero-section'>
      <div className='container'>
        <div className='row align-items-center hero-row'>
          <div className='col-lg-6'>
            <span className='badge bg-info text-dark mb-3'>
              Academia virtual
            </span>

            <h1 className='display-4 fw-bold'>
              Aprende programación y diseño con EduCloud
            </h1>

            <p className='lead text-light-emphasis mt-3'>
              Plataforma de cursos online para desarrollar habilidades digitales
              en programación, diseño web y tecnología.
            </p>

            <div className='d-flex gap-3 flex-wrap mt-4'>
              <button className='btn btn-info btn-lg fw-bold' onClick={onRegister}>
                Inscribirme ahora
              </button>

              <a href='#courses' className='btn btn-outline-light btn-lg'>
                Ver cursos
              </a>
            </div>
          </div>

          <div className='col-lg-6 mt-5 mt-lg-0'>
            <div className='hero-card card border-0 shadow-lg'>
              <div className='card-body p-4'>
                <h3 className='card-title'>Cursos destacados</h3>
                <p className='card-text'>
                  Accede a contenidos actualizados, instructores especializados
                  y aprendizaje flexible desde cualquier dispositivo.
                </p>

                <ul className='list-group list-group-flush'>
                  <li className='list-group-item'>React con proyectos reales</li>
                  <li className='list-group-item'>Diseño UX/UI aplicado</li>
                  <li className='list-group-item'>JavaScript moderno</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}