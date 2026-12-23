export default function WhatsAppPage() {
  const whatsappUrl = "https://wa.me/34673055115?text=APROBADO";

  return (
    <main className="page whatsapp-page">
      <section className="section">
        <h1 className="title">
          El botón de debajo te lleva directo a mi WhatsApp.
          <br />
          Haz clic, dime “APROBADO” y te envío el video:
        </h1>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="button-primary button-light"
        >
          Mi Whatsapp
        </a>
      </section>
    </main>
  );
}
