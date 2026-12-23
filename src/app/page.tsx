import MatesNewsletterForm from "@/components/newsletter/MatesNewsletterForm";

export default function Home() {
  return (
    <main className="page landing">
      <h1 className="title">
        ¿La carrera de <span className="highlight">mates</span> te trae por la calle de la amargura?
      </h1>

      <section className="landing-intro">
        <p>
          Tus apuntes son un cacao y suenan a chino.
        </p>

        <p>
          Definición. Proposición. Teorema. Corolario… Y así, en bucle.
        </p>
        <p>
          Mecanizar ejercicios es misión imposible. Dos ejercicios iguales se razonan de maneras distintas.
        </p>
        <p>
          El profesor viene a clase a hacer de todo menos explicar y todo se da por sabido. -Esto ya se vio el año pasado-.
        </p>
        <p>
          Ves que entiendes toda la teoría y aun así, cuanto tienes un ejercicio delante, no sabes ni por donde pillarlo.
        </p>
        <p>
          Los exámenes son una ida de olla y aparecen cosas que ni has visto ni nadie sabe de donde han salido.
        </p>
        <p>
          De la nada, te piden inventarte cosas y sacarte resultados de la manga que no sabías ni que existían.
        </p>
        <p>
          Echas horas y horas en la biblioteca o en casa estudiando porque ves que sino, no te da.
        </p>
        <p>
          No tienes tiempo para ti y ves que no llegas a todo. La carga de trabajo es descomunal.
        </p>
        <p>
          Y no encuentras libro ni video de Youtube que te salve.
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
