import curso1 from '../assets/curso1.png'
import curso2 from '../assets/curso2.png'
import curso3 from '../assets/curso3.png'

import instructor1 from '../assets/instructor1.jpg'
import instructor2 from '../assets/instructor2.jpg'
import instructor3 from '../assets/instructor3.jpg'


const instructors = [
  {
    name: 'Camilo Navarro',
    area: 'Diseño UI/UX',
    img: instructor1,
    desc: 'Especialista en diseño de interfaces, y experiencias de usuario.',
  },
  {
    name: 'Felipe Jara',
    area: 'Desarrollo Frontend',
    img: instructor2,
    desc: 'Instructor enfocado en React, JavaScript moderno y construcción de sitios web responsivos con buenas prácticas.',
  },
  {
    name: 'Monseñor Calcin',
    area: 'Programación Web',
    img: instructor3,
    desc: 'Docente orientada a enseñar programación desde cero mediante proyectos prácticos y ejemplos aplicados.',
  },
]

export default function Features() {
  return (
    <>
      <section id='courses' className='section-padding'>
        <div className='container'>
          <div className='text-center mb-5'>
            <span className='badge bg-info text-dark'>Cursos</span>
            <h2 className='fw-bold mt-3'>Cursos disponibles</h2>
            <p className='text-light-emphasis'>
              Elige el curso que mas te acomode y comienza a mejorar tus habilidades digitales.
            </p>
          </div>

          <div id='courseCarousel' className='carousel slide' data-bs-ride='carousel'>
            <div className='carousel-indicators'>
              <button type='button' data-bs-target='#courseCarousel' data-bs-slide-to='0' className='active'></button>
              <button type='button' data-bs-target='#courseCarousel' data-bs-slide-to='1'></button>
              <button type='button' data-bs-target='#courseCarousel' data-bs-slide-to='2'></button>
            </div>

            <div className='carousel-inner rounded-4 shadow'>
              <div className='carousel-item active'>
                <img 
                    src={curso1}
                    className='d-block w-100 course-img'
                    alt='Curso de JavaScript moderno'
                />
                <div className='carousel-caption custom-caption'>
                  <h3>JavaScript moderno</h3>
                  <p>Domina lógica, eventos, arreglos, objetos y consumo de datos.</p>
                  <span className='badge bg-light text-primary'>Nivel inicial</span>
                </div>
              </div>

              <div className='carousel-item'>
                <img
                    src={curso2}
                    className='d-block w-100 course-img'
                    alt='Curso de Diseño UX/UI'
                />

                <div className='carousel-caption custom-caption'>
                  <h3>React desde cero</h3>
                  <p>Aprende a construir aplicaciones web modernas con React y sus conceptos fundamentales.</p>
                  <span className='badge bg-light text-success'>Nivel intermedio</span>
                </div>
              </div>

              <div className='carousel-item'>
                <img
                    src={curso3}
                    className='d-block w-100 course-img'
                    alt='Curso de React desde cero'

                />
                  <div className='carousel-caption custom-caption'>
                  <h3>Diseño UX/UI</h3>
                  <p>Diseña experiencias claras, atractivas y centradas en el usuario.</p>
                  <span className='badge bg-dark text-warning'>Nivel inicial</span>
                </div>
              </div>
            </div>

            <button className='carousel-control-prev' type='button' data-bs-target='#courseCarousel' data-bs-slide='prev'>
              <span className='carousel-control-prev-icon'></span>
            </button>

            <button className='carousel-control-next' type='button' data-bs-target='#courseCarousel' data-bs-slide='next'>
              <span className='carousel-control-next-icon'></span>
            </button>
          </div>
        </div>
      </section>

      <section id='instructors' className='section-padding bg-section'>
        <div className='container'>
          <div className='text-center mb-5'>
            <span className='badge bg-info text-dark'>Instructores</span>
            <h2 className='fw-bold mt-3'>Aprende con especialistas</h2>
          </div>

          <div className='row g-4'>
  {instructors.map((instructor) => (
    <div className='col-md-4' key={instructor.name}>
      <div className='card instructor-card h-100 border-0 shadow'>
        <img
          src={instructor.img}
          className='card-img-top instructor-img'
          alt={instructor.name}
        />

        <div className='card-body'>
          <h5 className='card-title'>{instructor.name}</h5>
          <p className='text-info fw-bold'>{instructor.area}</p>
          <p className='card-text'>{instructor.desc}</p>
        </div>
      </div>
    </div>
  ))}
</div>
        </div>
      </section>

      <section id='faq' className='section-padding'>
        <div className='container'>
          <div className='text-center mb-5'>
            <span className='badge bg-info text-dark'>FAQ</span>
            <h2 className='fw-bold mt-3'>Preguntas frecuentes</h2>
          </div>

          <div className='accordion' id='faqAccordion'>
            <div className='accordion-item'>
              <h2 className='accordion-header'>
                <button className='accordion-button' type='button' data-bs-toggle='collapse' data-bs-target='#faqOne'>
                  ¿Los cursos son online?
                </button>
              </h2>
              <div id='faqOne' className='accordion-collapse collapse show' data-bs-parent='#faqAccordion'>
                <div className='accordion-body'>
                  Sí, los cursos están pensados para realizarse desde cualquier dispositivo con conexión a internet.
                </div>
              </div>
            </div>

            <div className='accordion-item'>
              <h2 className='accordion-header'>
                <button className='accordion-button collapsed' type='button' data-bs-toggle='collapse' data-bs-target='#faqTwo'>
                  ¿Necesito experiencia previa?
                </button>
              </h2>
              <div id='faqTwo' className='accordion-collapse collapse' data-bs-parent='#faqAccordion'>
                <div className='accordion-body'>
                  No necesariamente. Hay cursos de nivel inicial para comenzar desde cero.
                </div>
              </div>
            </div>

            <div className='accordion-item'>
              <h2 className='accordion-header'>
                <button className='accordion-button collapsed' type='button' data-bs-toggle='collapse' data-bs-target='#faqThree'>
                  ¿Puedo registrarme desde la página?
                </button>
              </h2>
              <div id='faqThree' className='accordion-collapse collapse' data-bs-parent='#faqAccordion'>
                <div className='accordion-body'>
                  Sí, el botón de registro abre un formulario en modal con validaciones.
                </div>
              </div>
            </div>

            <div className='accordion-item'>
  <h2 className='accordion-header'>
    <button
      className='accordion-button collapsed'
      type='button'
      data-bs-toggle='collapse'
      data-bs-target='#faqFour'
    >
      ¿Sobre nuestros especialistas?
    </button>
  </h2>

  <div
    id='faqFour'
    className='accordion-collapse collapse'
    data-bs-parent='#faqAccordion'
  >
    <div className='accordion-body'>
        Nuestros especialistas no son unos vende humos, son profesionales con experiencia en el área, que han trabajado en proyectos importantes como el programa apolo de la NASA, y han sido reconocidos por su trabajo en la industria tecnológica. Ellos están comprometidos con la enseñanza y el aprendizaje de los estudiantes, y se aseguran de que cada curso esté diseñado para brindar una experiencia educativa de alta calidad.
    </div>
  </div>
</div>
          </div>
        </div>
      </section>
    </>
  )
}