import ScrollMotion from "./components/ScrollMotion";

const capabilities = [
  { number: "01", title: "AI & Automation", description: "Agentes, asistentes y automatizaciones que reducen tareas repetitivas y mejoran decisiones." },
  { number: "02", title: "Custom Software", description: "Aplicaciones y herramientas internas diseñadas alrededor de cómo funciona tu negocio." },
  { number: "03", title: "Systems Integration", description: "Conectamos datos, plataformas y equipos para que los procesos fluyan de punta a punta." },
];
const steps = [
  { number: "01", title: "Entender", description: "Mapeamos la operación, detectamos fricciones y definimos qué vale la pena resolver." },
  { number: "02", title: "Diseñar", description: "Priorizamos alcance, arquitectura y una solución viable. Sin complejidad innecesaria." },
  { number: "03", title: "Implementar", description: "Construimos, integramos y probamos en el contexto real de uso." },
  { number: "04", title: "Transferir", description: "Documentamos, medimos y dejamos capacidad instalada en tu equipo." },
];
function Brand({ footer = false }: { footer?: boolean }) {
  return <a className={footer ? "brand footer-brand" : "brand"} href="#inicio" aria-label="TAG STUDIO, inicio"><img src="/tag-studio-mark.svg" alt="" width={footer ? 28 : 38} height={footer ? 28 : 38}/><span>TAG<span className="brand-light"> STUDIO</span></span></a>;
}
export default function Home() {
  return <>
    <ScrollMotion />
    <header className="site-header"><Brand/><nav aria-label="Navegación principal"><a href="#que-hacemos">Qué hacemos</a><a href="#metodo">Método</a><a href="#contacto" className="nav-cta">Hablemos <span aria-hidden="true">↗</span></a></nav></header>
    <main>
      <section className="hero section-wrap" id="inicio" data-motion-hero><div className="hero-copy" data-motion-hero-copy><p className="eyebrow"><span className="status-dot"/> FORWARD DEPLOYED ENGINEERING <span className="eyebrow-sep">/</span> AI &amp; SOFTWARE</p><h1>La tecnología tiene que <span>resolver algo.</span></h1><p className="hero-lede">Diseñamos e implementamos software, inteligencia artificial y automatizaciones sobre problemas reales de negocio. Nos metemos en la operación, construimos con tu equipo y llevamos las soluciones a producción.</p><div className="hero-actions"><a className="button button-primary" href="#contacto">Contanos qué necesitás <span aria-hidden="true">↗</span></a><a className="text-link" href="#metodo">Conocé nuestro método <span aria-hidden="true">↓</span></a></div></div><div className="hero-art" data-motion-parallax aria-label="Símbolo de TAG STUDIO"><div className="art-grid" data-motion-grid/><img data-motion-mark src="/tag-studio-mark.svg" alt="Símbolo geométrico de TAG STUDIO" width="300" height="300"/><span className="art-label">OPEN TAG / CLOSE TAG</span><span className="art-index">TS—001</span></div><div className="hero-foot"><span>ARGENTINA</span><span>TRABAJAMOS SIN FRONTERAS <span aria-hidden="true">↗</span></span></div></section>
      <section className="intro section-wrap" id="que-hacemos" data-motion-section><div className="section-kicker">01 / QUÉ HACEMOS</div><div className="intro-content"><h2>Del problema al sistema funcionando.</h2><p>No llegamos con una herramienta buscando dónde encajarla. Primero entendemos el contexto, los procesos y las personas. Después elegimos la tecnología adecuada y la implementamos donde genera valor.</p></div><div className="capabilities">{capabilities.map(item => <article className="capability" data-motion-card key={item.number}><span className="cap-number">{item.number}</span><h3>{item.title}</h3><p>{item.description}</p><span className="cap-arrow" aria-hidden="true">↗</span></article>)}</div></section>
      <section className="method section-wrap" id="metodo" data-motion-section><div className="section-kicker">02 / CÓMO TRABAJAMOS</div><div className="method-heading"><h2>Adentro del problema.<br/><span>Hasta que funcione.</span></h2><p>Un enfoque de Forward Deployed Engineering: cerca de quienes hacen el trabajo, con responsabilidad sobre la implementación y foco en resultados observables.</p></div><div className="steps">{steps.map(step => <article data-motion-step key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div></section>
      <section className="manifesto section-wrap" data-motion-section><div className="section-kicker">03 / PRINCIPIO</div><p>Menos demos que impresionan.<br/><span>Más soluciones que trabajan.</span></p><div className="manifesto-note">AI-FIRST. HUMAN-CENTERED. BUILT FOR REAL OPERATIONS.</div></section>
      <section className="contact section-wrap" id="contacto" data-motion-section><div className="section-kicker">04 / CONTACTO</div><div className="contact-body"><h2>¿Qué está frenando<br/>tu operación?</h2><p>Contanos dónde hay fricción. Podemos empezar por una conversación y definir un primer paso concreto.</p><a className="button button-primary" href="mailto:diesaldano@gmail.com?subject=Hablemos%20de%20mi%20operaci%C3%B3n">Iniciar una conversación <span aria-hidden="true">↗</span></a></div></section>
    </main>
    <footer className="site-footer"><Brand footer/><span>FORWARD DEPLOYED ENGINEERING · AI · SOFTWARE</span><span>© {new Date().getFullYear()} TAG STUDIO</span></footer>
  </>;
}
