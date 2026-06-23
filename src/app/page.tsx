import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  Target,
  Eye,
  Handshake,
  ClipboardCheck,
  Cpu,
  Truck,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Mail,
  FileText,
  ChevronDown,
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const lineas = [
  {
    icon: Handshake,
    title: 'Cooperación y Articulación',
    desc: 'Estimulamos la cooperación con el sector productivo, gremios, asociaciones y entes privados en programas de investigación, promoviendo la unidad nacional, la descentralización y la integración.',
  },
  {
    icon: ClipboardCheck,
    title: 'Consultoría, Interventoría y Proyectos',
    desc: 'Asesoramiento especializado a entidades públicas y privadas en formación, medio ambiente, estructuración de proyectos de inversión y ejecución de metas de los planes de desarrollo municipales o nacionales.',
  },
  {
    icon: Cpu,
    title: 'Transformación Digital y Tecnologías Avanzadas',
    desc: 'Soluciones basadas en tecnologías emergentes como Blockchain, Big Data, analítica de datos e infraestructuras telemáticas, además de estrategias de Gobierno Digital, arquitectura de software y servicios en la nube.',
  },
  {
    icon: Truck,
    title: 'Operación Logística',
    desc: 'Operador logístico integral para la gestión, aprovisionamiento de bienes y servicios, y organización de eventos académicos, congresos, seminarios, talleres y actividades culturales.',
  },
  {
    icon: GraduationCap,
    title: 'Gestión Documental y Educación Virtual',
    desc: 'Software y servicios para la digitalización, conservación y custodia de archivos bajo estrategias de «cero papel», y desarrollo de objetos virtuales de aprendizaje (OVA) y capacitación electrónica.',
  },
  {
    icon: HeartHandshake,
    title: 'Apoyo Social, Mitigación y Transporte',
    desc: 'Colaboración con el Estado en proyectos de paz, salud y servicios públicos, mitigación de efectos de sucesos catastróficos o epidemiológicos, y servicios de transporte de carga, mercancías y pasajeros.',
  },
]

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-navy-800/40 blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-gold-600/10 blur-3xl pointer-events-none" />

        <div className="section-container relative z-10 py-32 text-center">
          <div className="relative inline-flex items-center justify-center mb-6">
            <div className="absolute w-44 h-44 rounded-full bg-gold-500/20 blur-3xl" aria-hidden="true" />
            <Image
              src="/logo-mark.png"
              alt="Fundación CITEDCO"
              width={170}
              height={171}
              priority
              className="relative h-28 sm:h-32 w-auto drop-shadow-2xl"
            />
          </div>

          <span className="inline-block mb-6 text-xs font-semibold tracking-widest text-gold-500 uppercase border border-gold-500/40 rounded-full px-4 py-1.5">
            Innovación · Tecnología · I+D+i · Colombia
          </span>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Fundación
            <br />
            <span className="text-gold-500">CITEDCO</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Promovemos y estimulamos la ciencia, la innovación, la tecnología, la educación y el
            desarrollo para mejorar la competitividad y la productividad de Colombia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#sobre-nosotros" className="btn-secondary">
              Conocer más <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/estados-financieros" className="btn-outline border-white text-white hover:bg-white hover:text-navy-900">
              Ver estados financieros <FileText className="w-4 h-4" />
            </Link>
          </div>

          <a
            href="#sobre-nosotros"
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 hover:text-white transition-colors animate-bounce"
            aria-label="Scroll hacia abajo"
          >
            <ChevronDown className="w-6 h-6" />
          </a>
        </div>
      </section>

      {/* ── SOBRE NOSOTROS ── */}
      <section id="sobre-nosotros" className="py-20 bg-white">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block mb-3 text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Quiénes somos
            </span>
            <h2 className="section-title">Sobre Nosotros</h2>
            <div className="w-16 h-1 bg-gold-500 rounded-full mx-auto mb-6" />
            <p className="text-slate-600 leading-relaxed text-lg mb-4">
              La Fundación CITEDCO (FUNCITEDCO) es una entidad sin ánimo de lucro cuyo propósito es la
              promoción y el estímulo de la ciencia, la innovación, la tecnología, la educación y el
              desarrollo.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Implementamos planes, programas y proyectos que fomentan y generan conocimiento,
              articulando y mejorando la competitividad y la productividad de Colombia desde los
              campos institucional, científico, productivo, cultural, investigativo y tecnológico,
              con plena transparencia en la gestión de los recursos que nos son confiados.
            </p>
          </div>
        </div>
      </section>

      {/* ── OBJETO SOCIAL Y VISIÓN ── */}
      <section id="proposito" className="py-20 bg-slate-50">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="inline-block mb-3 text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Nuestra razón de ser
            </span>
            <h2 className="section-title">Objeto Social y Visión</h2>
            <div className="w-16 h-1 bg-gold-500 rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Objeto Social */}
            <div className="card border-t-4 border-t-navy-900">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-navy-900 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-gold-500" />
                </div>
                <h3 className="text-xl font-bold text-navy-900">Objeto Social</h3>
              </div>
              <p className="text-slate-600 leading-relaxed">
                La Fundación CITEDCO tiene como propósito fundamental la promoción y el estímulo de
                la ciencia, la innovación, la tecnología, la educación y el desarrollo. Para ejecutar
                su misión institucional, implementa planes, programas y proyectos que fomenten y
                generen conocimiento, buscando articular y mejorar la competitividad y la
                productividad de Colombia desde los campos de fortalecimiento institucional,
                científico, productivo, cultural, investigativo y tecnológico.
              </p>
            </div>

            {/* Visión */}
            <div className="card border-t-4 border-t-gold-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center">
                  <Eye className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-navy-900">Visión</h3>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Para el año 2032, la Fundación CITEDCO será reconocida a nivel nacional como un aliado
                estratégico e instrumental líder en transformación digital, gestión del conocimiento y
                ejecución de políticas tecnológicas públicas. Nos proyectamos como el principal motor
                de innovación para la optimización de procesos mediante tecnologías de vanguardia e
                infraestructuras telemáticas de alta velocidad, consolidando un modelo operativo
                sostenible que responda con agilidad a las metas de desarrollo, la descentralización y
                las necesidades estratégicas del Estado y la empresa privada.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── LÍNEAS DE ACCIÓN ── */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="inline-block mb-3 text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Lo que hacemos
            </span>
            <h2 className="section-title">Líneas de Acción</h2>
            <div className="w-16 h-1 bg-gold-500 rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {lineas.map((l) => (
              <div key={l.title} className="card hover:shadow-md transition-shadow text-center">
                <div className="w-12 h-12 bg-navy-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <l.icon className="w-6 h-6 text-navy-900" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">{l.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ESTADOS FINANCIEROS CTA ── */}
      <section className="py-20 bg-navy-900">
        <div className="section-container text-center">
          <FileText className="w-14 h-14 text-gold-500 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Transparencia Financiera
          </h2>
          <p className="text-slate-300 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
            Como entidad sin ánimo de lucro, ponemos a disposición del público nuestros estados
            financieros anuales, en cumplimiento de la normativa vigente de la DIAN.
          </p>
          <Link href="/estados-financieros" className="btn-secondary text-base px-8 py-4">
            Consultar estados financieros <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* ── CONTACTO ── */}
      <section id="contacto" className="py-20 bg-slate-50">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="inline-block mb-3 text-xs font-semibold tracking-widest text-gold-600 uppercase">
              Comunícate con nosotros
            </span>
            <h2 className="section-title">Contacto</h2>
            <div className="w-16 h-1 bg-gold-500 rounded-full mx-auto mb-4" />
            {/* TODO: Actualizar con información de contacto real */}
            <p className="section-subtitle mx-auto text-center">
              Estamos disponibles para resolver tus inquietudes sobre nuestra fundación y sus
              proyectos de innovación.
            </p>
          </div>

          <div className="max-w-md mx-auto card space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-navy-50 rounded-lg flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-navy-900" />
              </div>
              <div>
                <p className="text-slate-500 text-sm">Dirección</p>
                <p className="text-navy-900 font-semibold">Carrera 13 # 83-19, Bogotá, Colombia</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-navy-50 rounded-lg flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-navy-900" />
              </div>
              <div>
                <p className="text-slate-500 text-sm">Correo electrónico</p>
                <a
                  href="mailto:administrador@fundacioncitedco.com"
                  className="text-navy-900 font-semibold hover:text-gold-600 transition-colors"
                >
                  administrador@fundacioncitedco.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
