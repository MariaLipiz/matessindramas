import MatesNewsletterForm from "@/components/newsletter/MatesNewsletterForm";

export default function Home() {
  return (
    <main className="page landing">
      <h1 className="title">
        ¿La <span className="highlight">carrera de mates</span> te trae por la calle de la amargura?
      </h1>

      <section className="landing-intro">
        <p>
          Tus apuntes te suenan a chino.
        </p>

        <p>
          Definición. Proposición. Teorema. Corolario… Y así, en bucle.
        </p>
        <p>
          Mecanizar ejercicios es misión imposible.
        </p>
        <p>
          El profesor viene a clase a todo menos a explicar y todo se da por sabido.
        </p>
        <p>
          Entiendes toda la teoría, pero cuando tienes un ejercicio delante no sabes ni por donde empezar.
        </p>
        <p>
          Los exámenes son una ida de olla y aparecen cosas que no has visto.
        </p>
        <p>
          De la nada, te piden inventarte cosas y sacarte resultados de la manga que no sabías ni que existían.
        </p>
        <p>
          Echas horas y horas estudiando porque ves que sino, no te da.
        </p>
        <p>
          No tienes tiempo y ves que no llegas a todo. La carga de trabajo es descomunal y no encuentras libro, IA ni video de Youtube que te salve.
        </p>
      </section>

      <section className="section flow landing-cta">
        <p>
          Por eso, te traigo <span className="font-semibold">una estrategia muy simple que podrás aplicar hoy mismo</span> para hacer tu estudio más eficiente, y ya de paso, que todo deje de sonar a chino.
        </p>
        <p>
          ¿Que hay que hacer para conseguirla?
        </p>

        <p>
          Dejas <span className="font-semibold">aquí abajo</span> tu correo.
        </p>

        <MatesNewsletterForm />

        <h2 className="heading">
          Si te apuntas, también recibirás...
        </h2>

        <ul className="list">
          <li>Un <span className="font-semibold">consejo cada día</span> para aprobar más y hacer tu vida universitaria un poquito más llevadera</li>
          <li>Acceso a <span className="font-semibold">productos exclusivos</span> para estudiantes de matemáticas</li>
          <li>Una dosis de humor y motivación diaria</li>
        </ul>

        <p>
          <span className="font-semibold">Día que estás fuera, consejo que te pierdes.</span>
        </p>
        <MatesNewsletterForm />
      </section>
    </main>
  );
}
