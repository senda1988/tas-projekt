
import './App.css';

function App() {
  return (
    <div className="website">

      {/* MENU DE NAVIGATION */}
      <header className="header">

        <div className="top-bar">
          <a href="#contact">Kontakt aufnehmen</a>
          <span>+49 162 4685883</span>
        </div>

        <nav className="navbar">

          <a href="#accueil" className="logo">
            <img src="/logo_sat_vector.svg" alt="SAT Buchhaltungsbüro" />
          </a>

          <ul className="nav-links">
            <li>
              <a href="#accueil">Startseite</a>
            </li>

            <li className="dropdown">
              <a href="#leistungen">
                Leistungen <span>⌄</span>
              </a>

              <ul className="dropdown-menu">
                <li><a href="#finanzbuchhaltung">Finanzbuchhaltung</a></li>
                <li><a href="#lohn">Lohnbuchhaltung</a></li>
                <li><a href="#controlling">Controlling & Personalcontrolling</a></li>
                <li><a href="#reporting">Digitales Reporting & Business Intelligence</a></li>
              </ul>
            </li>

            <li>
              <a href="#zielgruppe">Für wen wir arbeiten</a>
            </li>

            <li>
              <a href="#ueber">Über SAT</a>
            </li>

            <li>
              <a href="#contact">Kontakt</a>
            </li>
          </ul>

          <a href="#contact" className="contact-button">
            Kontakt aufnehmen
          </a>

        </nav>
      </header>


      {/* ERSTE SECTION - ACCUEIL */}
      <section className="hero" id="accueil">

        <div className="hero-content">

          <p className="hero-label">SAT BUCHHALTUNGSBÜRO</p>

          <h1>
            Digitale Buchhaltung.
            <br />
            Persönliche Betreuung
          </h1>

          <p className="hero-subtitle">
            Finanzbuchhaltung . Lohnbuchhaltung . Controlling
          </p>

          <a href="#contact" className="hero-button">
            Termin vereinbaren
          </a>

        </div>

      </section>

      {/* DEUXIEME SECTION - PRESENTATION SAT */}
      <section className="about-section" id="ueber">

        {/* IMAGE */}
        <div className="about-image">
          <img
            src="/section1-bild.jpg"
            alt="SAT Buchhaltungsbüro"
          />
        </div>

        {/* TEXTE */}
        <div className="about-content">

          <span className="section-label">
            SAT BUCHHALTUNGSBÜRO
          </span>

          <h2>
            Mehr Überblick.
            <br />
            Für Ihre Zukunft.
          </h2>

          <div className="title-line"></div>

          <p className="about-intro">
            Finanzbuchhaltung, Lohnbuchhaltung und Controlling –
            digital, zuverlässig und persönlich.
          </p>

          <p className="about-description">
            Ich unterstütze kleine Unternehmen und soziale
            Einrichtungen in Regensburg und Umgebung mit
            strukturierten Buchhaltungsprozessen und
            betriebswirtschaftlichen Auswertungen.
            Damit Sie Ihre Zahlen nicht nur kennen,
            sondern auch für fundierte Entscheidungen nutzen können.
          </p>

          <div className="about-buttons">

            <a href="#leistungen" className="about-primary-button">
              Leistungen entdecken
            </a>

            <a href="#contact" className="about-secondary-button">
              Kontakt aufnehmen
            </a>

          </div>

        </div>

      </section>


      {/* TROISIEME SECTION - LEISTUNGEN */}
      <section className="services-section" id="leistungen">

        <div className="services-header">
          <span className="services-label">LEISTUNGEN</span>
          <h2>Leistungen</h2>
          <div className="services-line"></div>
        </div>

        <div className="services-container">

          {/* CARTE 1 */}
          <div className="service-card" id="finanzbuchhaltung">

            <div className="service-image">
              <img
                src="/finanzbuchhaltung-homepage.jpg"
                alt="Finanzbuchhaltung und Lohnbuchhaltung"
              />
            </div>

            <div className="service-content">
              <h3>Finanzbuchhaltung & Lohnbuchhaltung</h3>

              <h4>
                Mehr Struktur und Zeit für Ihr Kerngeschäft.
              </h4>

              <p>
                Zuverlässige Unterstützung bei laufenden
                Buchhaltungsaufgaben und der Lohn- und
                Gehaltsabrechnung – digital organisiert und
                auf Ihre betrieblichen Anforderungen abgestimmt.
              </p>

              <a href="#finanzbuchhaltung" className="service-link">
                Mehr Erfahren <span>→</span>
              </a>
            </div>

          </div>


          {/* CARTE 2 */}
          <div className="service-card" id="controlling">

            <div className="service-image">
              <img
                src="/controlling-homepage.jpg"
                alt="Controlling und Personalcontrolling"
              />
            </div>

            <div className="service-content">
              <h3>Controlling & Personalcontrolling</h3>

              <h4>
                Mehr Transparenz über Kosten, Budgets und Personalkosten.
              </h4>

              <p>
                Kostenanalysen, Budgetplanung, Forecasts und
                betriebswirtschaftliche Auswertungen helfen Ihnen,
                Entwicklungen frühzeitig zu erkennen und
                fundierte Entscheidungen zu treffen.
              </p>

              <a href="#controlling" className="service-link">
                Mehr Erfahren <span>→</span>
              </a>
            </div>

          </div>

        </div>

      </section>



      <section className="warum-sat" id="warum">
        <div className="warum-sat-container">

          <div className="warum-sat-texte">
            <h2>Warum SAT?</h2>

            <p className="warum-sat-slogan">
              Buchhaltung liefert Zahlen. Controlling hilft, sie zuverstehen.
            </p>

            <div className="warum-sat-description">
              Was SAT Buchhaltungsbüro auszeichnet:

              <ul>
                <li>
                  Betriebswirtschaftliches Verständnis: Fachwissen mit Schwerpunkt Rechnungswesen und Controlling.
                </li>
                <li>
                  Praktische Erfahrung: Berufserfahrung in Kostenstellenanalysen, Budgetplanung, Forecasts und Personalcontrolling.
                </li>
                <li>
                  Digitale Prozesse: Moderne Softwarelösungen und strukturierte Zusammenarbeit.
                </li>
                <li>
                  Persönliche Betreuung: Individuelle Lösungen und direkte Kommunikation.
                </li>
              </ul>
            </div>

            <a href="#zusammenarbeit" className="warum-sat-button">
              Weiterlesen
            </a>
          </div>

          <div className="warum-sat-bild">
            <img src="/controlling-homepage.jpg" alt="Buchhaltung und Controlling" />
          </div>

        </div>
      </section>





    </div>
  );
}

export default App;
