// Ayuda para coordinación y rectoría (/colegio/ayuda).
// Preguntas frecuentes del directivo en español colombiano, hablándole de usted, con
// accesos directos a las secciones del colegio y reutilizando el acordeón de ayuda.css.
import './ayuda.css';
import { Boton, Encabezado, Panel } from './base';
import { useTitulo } from './comun';
import { Icono, type NombreIcono } from './Icono';

interface PreguntaColegio {
  id: string;
  pregunta: string;
  respuesta: string;
  ruta?: string;
  etiqueta?: string;
  icono?: NombreIcono;
}

const PREGUNTAS: PreguntaColegio[] = [
  {
    id: 'invitar-docente',
    pregunta: '¿Cómo invito a un docente y le asigno un grupo?',
    respuesta:
      'Entre a Docentes, escriba el nombre y el correo del docente en «Invitar docente» y envíe la invitación. El docente recibe un enlace válido por 14 días para crear su contraseña; una vez la acepte, ya aparece disponible para crearle un grupo o asignarle uno existente. Si el enlace venció, puede reenviarlo desde la lista de invitaciones en esa misma pantalla.',
    ruta: '/colegio/docentes',
    etiqueta: 'Ir a Docentes',
    icono: 'grupos',
  },
  {
    id: 'sin-cifras',
    pregunta: '¿Por qué un grupo todavía no muestra cifras en Avance?',
    respuesta:
      'Por protección de datos de menores (Ley 1581), la plataforma solo muestra cifras agregadas de un grupo cuando tiene al menos 5 niños con autorización firmada. Mientras no llegue a ese mínimo, el grupo aparece en el tablero sin totales y nunca se muestran nombres de niños ni comparaciones entre docentes.',
    ruta: '/colegio/avance',
    etiqueta: 'Ver Avance',
    icono: 'uso',
  },
  {
    id: 'revisar-planeacion',
    pregunta: '¿Cómo reviso una planeación entregada o pido ajustes?',
    respuesta:
      'Cuando un docente toca «Entregar» en su planeación, llega a la sección Planeaciones en el formato del colegio. Ábrala para leerla completa o bajarla en Word; al final puede marcarla como revisada o escribir un comentario y tocar «Pedir ajustes» para que el docente vea exactamente qué modificar.',
    ruta: '/colegio/planeaciones',
    etiqueta: 'Ir a Planeaciones',
    icono: 'planear',
  },
  {
    id: 'avisos-hoy',
    pregunta: '¿Qué significa cada aviso de «Para atender hoy»?',
    respuesta:
      'Los avisos del inicio le muestran en orden lo que conviene mirar primero: planeaciones entregadas por revisar, invitaciones de docentes vencidas o sin aceptar, grupos sin práctica registrada en los últimos 7 días, grupos con menos de 5 autorizaciones firmadas y grupos que todavía no tienen temas en su plan. Cada tarjeta lleva directo a la sección correspondiente.',
    ruta: '/colegio',
    etiqueta: 'Volver al inicio',
    icono: 'inicio',
  },
  {
    id: 'cierre-ano',
    pregunta: '¿Qué pasa con el avance de los niños al cerrar el año escolar?',
    respuesta:
      'El avance de los niños nunca se borra. Cuando llegue el cierre del año escolar, los grupos del año se archivarán ordenadamente para empezar el nuevo año en limpio, conservando los datos históricos disponibles para consulta e informes cuando los necesite.',
    ruta: '/colegio/avance',
    etiqueta: 'Consultar Avance',
    icono: 'uso',
  },
];

export function AyudaColegio() {
  useTitulo('Ayuda');
  return (
    <>
      <Encabezado
        titulo="Ayuda"
        meta="Respuestas rápidas para coordinación y rectoría"
        ilustracion="ayuda"
      />
      <Panel titulo="Preguntas frecuentes" filas>
        <div className="ayuda-faq">
          {PREGUNTAS.map((item) => (
            <details key={item.id} className="ayuda-faq__item">
              <summary className="ayuda-faq__pregunta">
                <span>{item.pregunta}</span>
                <span className="ayuda-faq__flecha" aria-hidden="true">
                  <Icono nombre="siguiente" tam={18} />
                </span>
              </summary>
              <div className="ayuda-faq__cuerpo">
                <p className="sec">{item.respuesta}</p>
                {item.ruta && item.etiqueta && (
                  <Boton variante="secundario" icono={item.icono} ruta={item.ruta}>
                    {item.etiqueta}
                  </Boton>
                )}
              </div>
            </details>
          ))}
        </div>
      </Panel>
    </>
  );
}
