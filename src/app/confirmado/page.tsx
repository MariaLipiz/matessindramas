import BuyBlock from "@/components/BuyBlock";

export default function ConfirmadoPage() {
  return (
    <main className="page">
      <section className="section flow">
        <h1 className="title">
          Un mensaje importante
        </h1>
        <p className="subtitle">
          Que se esfumará si no actuas en los próximos 15 minutos.
        </p>
        <p>
        He preparado algo. Una guía que, si aplicas paso por paso tal y como te cuento (en la guía, no aquí), hará que seas capaz de abordar problemas
        que antes te parecían imposibles y demostraciones que antes te sonaban a chino.
        </p>
        <p>
        Palabrita del niño jesus.
        </p>

      </section>

      <section className="section flow mt-6">


        <BuyBlock />

        <hr />

        <h2 className="heading">
          Preguntas frecuentes
        </h2>

        <div className="space-y-8">
          <div className="flow">
            <h3 className="subheading">
              ¿Cómo es la guía? ¿Qué contiene?
            </h3>
            <p>
              Consiste en un texto leible y sin mucha floritura matemática en la que te explico de forma sencilla como abordar
              el estudio independientemente del nivel en el que estés para no perder ni un minuto estudiando cosas innecesarias y que puedas llegar a sacar
              cualquier ejercicio que te pongan delante.
            </p>
          </div>

          <div className="flow">
            <h3 className="subheading">
              ¿Es válido para estudiar {"{X}"} asignatura? / ¿Vale para mi caso?
            </h3>
            <p>
              Sustituye «X» por lo que quieras: «álgebra», «geometría diferencial»,
              «topología», «estudio de la cobaya naranja fosforito» o la asignatura o tema que te esté volviendo loco ahora mismo.
            </p>
            <p>
              Este curso es válido para ti si eres consciente de que el éxito en toda la carrera dependerá de tu capacidad para identificar patrones, inventar argumentos en el momento
              y salir del paso.
            </p>
            <p>
              Si eres consciente de eso, el curso es para ti. Si me vas a venir
              con que tu quieres empollartelo todo desde el principio y que lo que a ti te importa es ser super mega correcto matemáticamente, poner
              muchos simbolitos raros porque así está todo mas formal y sacar las
              demostraciones haciendo primero un doble salto mortal y luego un triple tirabuzon con pirueta, ni yo, ni esta guía ni nadie puede ayudarte.
            </p>
          </div>

          <div className="flow">
            <h3 className="subheading">
              ¿Cuál es su precio?
            </h3>
            <p>El precio es de 20 €, precio final vivas donde vivas.</p>
          </div>

          <div className="flow">
            <h3 className="subheading">
              ¿Cuándo podré acceder al contenido?
            </h3>
            <p>
              Justo después de comprarlo te daré acceso yo misma a la guía.
            </p>
          </div>

          <div className="flow">
            <h3 className="subheading">
              ¿Cómo se accederá a la guía?
            </h3>
            <p>
              Entrarás a una plataforma que te dire cuando la compres con el correo electrónico con el que te hayas suscrito.
            </p>
          </div>


        </div>

        <hr />

        <h2 className="heading">
        Como estudiar matemáticas en cualquier curso de la carrera sin volverte loco por el camino
        </h2>

        <p className="subtitle">
        Una guía en la que destripo como aprendí a bajarme cualquier demostración/ejercicio sin aprenderme 83774820 teoremas y proposiciones inutiles.
        </p>

        <ul className="list">
          <li>Precio: 20 €, impuestos incluidos.</li>
          <li>
            <span className="highlight font-semibold">
              Oferta válida únicamente durante los próximos 15 minutos.
            </span>{" "}
            <span className="highlight font-semibold">
              Pasado ese tiempo no será posible adquirir esta guía.
            </span>
          </li>
        </ul>

        <BuyBlock />

        <hr />

        <h2 className="heading">
          ¿Qué más contiene la guía?
        </h2>

        <ol className="list">
          <li>
            <span className="highlight font-semibold">
              Cómo aprendi a bajarme cualquier demostración que se me pusiese por delante
            </span>
          </li>
          <li>
            <span className="highlight font-semibold">
              La absolutamente mejor técnica de estudio (que llevo probando con mis alumnos durante 10 años con muchisimo éxito) que, en realidad,
              de técnica de estudio tiene poco
            </span>
          </li>
          <li>
            <span className="highlight font-semibold">
              Cómo DEJAR de perder tiempo mientras tratas de averiguar por donde empezar un ejercicio (y como saber por donde empezarlo)
            </span>
          </li>
        </ol>

        <p>
          Solo eso compensa por un gran margen el precio de la guía, pero es más larga, así que encontrarás mucho más, incluyendo…
        </p>

        <ul className="list">
          <li>
            3 cosas que casi seguro estás haciendo en los examenes y empujan a tu profesor a suspenderte
          </li>
          <li>
            Una sencilla práctica con la que hasta un mono con deficit de atención puede aprender matemáticas más rapidamete que cualquiera
          </li>
          <li>
            Cómo plantear con éxito (casi) cualquier problema usando solo lo que te enseñaron en el instituto.
          </li>
          <li>
            Una forma garantizada de rascar puntos en cualquier examen (si, en cualquiera, esto es válido para todas las asignaturas)
          </li>
          <li>
            Mi mayor error y mi gran acierto mientras estudiaba la carrera.
          </li>
          <li>
            La pregunta con la que identifico rápidamente a los estudiantes que no dominan una asignatura aunque ellos crean que si lo hacen, y como conocerla
            hará que dejes de estar atascado en muchos puntos del temario que estés estudiando
          </li>
          <li>Y mucho, mucho, pero que mucho más. 20 €.</li>
        </ul>

        <hr />

        <BuyBlock />
      </section>
    </main>
  );
}
