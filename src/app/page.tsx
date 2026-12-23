import MatesNewsletterForm from "@/components/newsletter/MatesNewsletterForm";

export default function Home() {
  return (
    <main className="page landing">
      <h1 className="title">
        ¿Estás atascado en la <span className="highlight">carrera de mates</span>?
      </h1>

      <section className="landing-intro">
        <p>
          Tus apuntes son un cacao y suenan a chino. Definición. Proposición. Teorema. Corolario… Y así, en bucle.
        </p>
        <p>
          Entiendes toda la teoría, pero cuando tienes un ejercicio delante no sabes ni por donde empezar.
        </p>
        <p>
          Mecanizar ejercicios y memorizar demostraciones es misión imposible.
        </p>
        <p>
          El profesor viene a clase a todo menos a explicar y todo se da por sabido. Los exámenes son una locura y aparecen cosas que no has visto.
        </p>
      
        <p>
          Echas horas y horas estudiando y aun así, ves que no llegas a todo. La carga de trabajo es descomunal y no encuentras libro, IA ni video de Youtube que te salve.
        </p>
      </section>

      <section className="section flow landing-cta">
        <p>
          Por eso, te traigo <span className="font-semibold">una estrategia muy simple que podrás aplicar hoy mismo</span> para ser capaz de entender el temario y poder hacer demostraciones sin necesidad de memorizarselas.
        </p>
        <p>
          ¿Que hay que hacer para conseguirla?
        </p>

        <p>
          Dejas <span className="font-semibold">aquí abajo</span> tu correo.
        </p>

        <MatesNewsletterForm />

        
      </section>
    </main>
  );
}
