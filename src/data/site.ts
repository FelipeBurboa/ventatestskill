import type {
  AiPlan,
  CountStat,
  Feature,
  Industry,
  NavLink,
  Plan,
  Step,
  Testimonial,
  ValueProp,
} from '../types'

export const navLinks: NavLink[] = [
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#clientes', label: 'Nuestros clientes' },
  { href: '#faq', label: 'Preguntas frecuentes' },
  { href: '#contacto', label: 'Contactar' },
]

export const heroStats: CountStat[] = [
  { count: 2000, suffix: '+', display: '2000+', label: 'Horas agendadas por agentes' },
  { count: 500, suffix: '+', display: '500+', label: 'Millones en pagos' },
  { count: 20, suffix: '%', display: '20%', label: 'Aumento de agendamiento' },
]

export const marqueeRows: [string[], string[]] = [
  ['Serviruta', 'Clínica Isamit', 'Estética Espoz', 'Spa Serenidad', 'VetCare', 'BeautyLab', 'FitZone', 'KineSalud', 'YogaFlow', 'NailStudio'],
  ['Pilates Pro', 'DentalPlus', 'CrossBox', 'PetShop Lía', 'Academia Sol', 'Terapia Viva', 'HairRoom', 'Inmobi360', 'Coach Lab', 'Bienestar+'],
]

export const steps: Step[] = [
  { icon: 'chat', title: 'Chatea', text: 'Conecta con tus clientes por WhatsApp.' },
  { icon: 'cal', title: 'Agenda', text: 'Confirma tus citas automáticamente.' },
  { icon: 'repeat', title: 'Suscribe', text: 'Automatiza servicios recurrentes.' },
  { icon: 'card', title: 'Cobra', text: 'Recibe pagos con POS o link de pago.' },
]

export const valueProps: ValueProp[] = [
  { icon: 'trend', title: 'Vende más', text: 'Convierte cada conversación en una venta.' },
  { icon: 'clock', title: 'Ahorra tiempo', text: 'Deja que Ventaplay gestione tu agenda y cobros.' },
  { icon: 'coins', title: 'Reduce costos', text: 'Un solo sistema y POS con tasa más baja.' },
]

export const features: Feature[] = [
  {
    icon: 'chat',
    title: 'Comunicación',
    intro: 'El proceso de registro es simple y rápido. Solo necesitas completar el formulario con tus datos básicos y verificar tu correo electrónico.',
    points: [
      'Bandeja multiagente para WhatsApp',
      'Plantillas oficiales de WhatsApp',
      'Historial compartido entre vendedores',
      'Bot inteligente para atención 24/7',
    ],
    benefit: 'Convierte conversaciones en oportunidades con un click.',
  },
  {
    icon: 'calcheck',
    title: 'Agendas y reservas',
    intro: 'Calendario online para agendar citas y servicios, con recordatorios automáticos por WhatsApp, sincronizado al chat.',
    points: [
      'Reservas online 24/7',
      'Recordatorios automáticos por WhatsApp',
      'Gestión de calendario de profesionales',
      'Confirmaciones automáticas',
      'Reducción de no-shows hasta 70%',
    ],
    benefit: 'Tus clientes pueden reservar fácil, y nunca más olvidarás sus citas.',
  },
  {
    icon: 'board',
    title: 'CRM y oportunidades',
    intro: 'Gestión de contactos y pipeline de ventas integrado. Ventaplay crea fichas automáticamente desde el primer mensaje de WhatsApp.',
    points: [
      'Base de datos automática desde WhatsApp',
      'Kanban de oportunidades de venta',
      'Historial completo de interacciones',
      'Segmentación inteligente de clientes',
      'Seguimiento automático de leads',
    ],
    benefit: 'No pierdes seguimiento, cada contacto se convierte en oportunidad.',
  },
  {
    icon: 'crown',
    title: 'Membresías y fidelización',
    intro: 'Gestiona suscripciones, paquetes de servicios y programas de fidelización para mantener clientes por más tiempo.',
    points: [
      'Gestión de membresías y suscripciones',
      'Paquetes de servicios prepagados',
      'Programas de fidelización',
      'Renovaciones automáticas',
      'Descuentos para clientes frecuentes',
    ],
    benefit: 'Crea membresías que hacen que tus clientes se queden contigo por más tiempo.',
  },
  {
    icon: 'pos',
    title: 'Cobros y puntos de venta',
    intro: 'Integración con pagos en línea y caja. Cobra fácil tras cada cita con links de pago y control completo de ventas.',
    points: [
      'Links de pago desde el chat',
      'Control de caja integrado',
      'Medios de pago locales',
      'Boletas y facturación electrónica',
    ],
    benefit: 'Cobra fácil, todo queda registrado sin conciliaciones manuales.',
  },
]

export const industries: Industry[] = [
  { icon: 'heart', title: 'Centros de bienestar', text: 'Agenda pacientes, cobra y envía recordatorios por WhatsApp.', tags: 'Kinesiólogos, fisioterapeutas, terapias alternativas.' },
  { icon: 'scissors', title: 'Salones de belleza y Spas', text: 'Gestiona reservas, vende paquetes y cobra fácil desde el celular.', tags: 'Peluquerías, centros de estética, cuidado de uñas.' },
  { icon: 'dumbbell', title: 'Gimnasios y centros deportivos', text: 'Administra clases y membresías. Mantén a tus clientes activos con recordatorios.', tags: 'Centros de crossfit, yoga, pilates.' },
  { icon: 'paw', title: 'Veterinarias', text: 'Agenda consultas y recuerda vacunas o controles de mascotas.', tags: 'Clínicas veterinarias, pet shops con grooming.' },
  { icon: 'cap', title: 'Educación y cursos', text: 'Organiza clases y envía recordatorios de sesiones individuales o grupales.', tags: 'Academias de música e idiomas, coaching, tutorías.' },
  { icon: 'case', title: 'Servicios profesionales', text: 'Agenda reuniones y mantén tus servicios y clientes organizados.', tags: 'Consultorías, inmobiliarias, servicios a domicilio, terapia.' },
]

// First 3 are real; the rest are PLACEHOLDERS — replace with real testimonials before launch.
export const testimonials: Testimonial[] = [
  { quote: '“Antes anotaba los pedidos en papel y perdía mensajes. Ahora los clientes escriben por WhatsApp y el sistema agenda, cobra y avisa. Ventaplay me ordenó el negocio.”', result: 'Más orden, menos llamadas perdidas', resultIcon: 'trend', initials: 'ÁP', name: 'Ángel Peruga', role: 'CEO, Serviruta' },
  { quote: '“Ventaplay nos ha permitido atender 3x más consultas de WhatsApp y aumentar un 20% nuestras reservas mensuales. Antes perdíamos muchos pacientes por no responder a tiempo.”', result: '+20% reservas mensuales', resultIcon: 'trend', initials: 'DP', name: 'Dra. Paula Unda Isamit', role: 'Gerenta General, Clínica Estética Isamit' },
  { quote: '“Lo que más me gusta es que mis clientas pueden agendar desde WhatsApp y el sistema les recuerda automáticamente. Hemos reducido las ausencias a casi cero.”', result: 'Superó expectativas', resultIcon: 'checkc', initials: 'CE', name: 'César Espoz', role: 'Gerente General, Clínica Estética Espoz' },
  { quote: '“Mis clientas reservan solas por WhatsApp y llegan a la hora. Menos pega para mí.”', result: 'Agenda llena sin esfuerzo', resultIcon: 'checkc', initials: 'MJ', name: 'María José Tapia', role: 'Dueña, Studio Belleza MJ' },
  { quote: '“Los recordatorios de vacunas y controles por WhatsApp nos cambiaron la operación. Los tutores ya no se olvidan y las agendas se llenan solas.”', result: '+35% controles al día', resultIcon: 'trend', initials: 'RV', name: 'Rodrigo Valdés', role: 'Médico Veterinario, VetCare' },
  { quote: '“Cobramos las membresías con link de pago y se renuevan solas. Cero morosidad.”', result: 'Cobros automáticos', resultIcon: 'card', initials: 'FA', name: 'Fernanda Aguilar', role: 'Gerenta, CrossBox Ñuñoa' },
  { quote: '“Tengo la agenda, la ficha del paciente y la boleta en un solo lugar. Atiendo el doble de pacientes sin sumar a nadie al equipo, y el flujo por WhatsApp es súper natural.”', result: '2x pacientes atendidos', resultIcon: 'trend', initials: 'IM', name: 'Ignacio Morales', role: 'Kinesiólogo, KineSalud' },
]

export const outcomeStats: CountStat[] = [
  { count: 40, suffix: '%', display: '40%', label: 'Más ventas' },
  { count: 70, suffix: '%', display: '70%', label: 'Menos ausencias' },
  { count: null, suffix: '', display: '+10h', label: 'Ahorro de tiempo cada semana' },
]

export const plans: Plan[] = [
  {
    name: 'Play', price: '$13.000', per: '/mes · o $130.000 anual + IVA', save: 'Ahorra $26.000',
    popular: false, cta: 'Contratar', ctaVariant: 'outline',
    features: ['1 Profesional', 'Agenda online ilimitada', 'Recordatorios vía email', 'Club de Fidelización', 'Soporte Bots'],
  },
  {
    name: 'Play Base', price: '$30.000', per: '/mes · o $300.000 anual + IVA', save: 'Ahorra $60.000',
    popular: false, cta: 'Contratar', ctaVariant: 'outline',
    features: ['Hasta 2 Profesionales', 'Landing page de reservas 24/7', 'Recordatorios vía mail', 'Club de Fidelización', 'Soporte Bots'],
  },
  {
    name: 'Play Emprende', price: '$50.000', per: '/mes · o $500.000 anual + IVA', save: 'Ahorra $100.000',
    popular: true, cta: 'Contratar', ctaVariant: 'dark',
    features: ['Hasta 10 Profesionales', 'Landing page de reservas 24/7', 'Agenda online ilimitada', 'Recordatorios y envío masivo por WhatsApp', '3 funnels de ventas', '15 planes de membresía', 'Multiagente (10 agentes)', 'Soporte ticket'],
  },
  {
    name: 'Play Empresa', price: '$198.000', per: '/mes · o $1.980.000 anual + IVA', save: 'Ahorra $396.000',
    popular: false, cta: 'Contratar', ctaVariant: 'outline',
    features: ['Hasta 50 profesionales', 'Landing page de reservas 24/7', 'Agenda online ilimitada', 'Club de Fidelización', 'Recordatorios y envío masivo por WhatsApp', 'Multisucursal (máx. 3)', 'Funnels ilimitados', 'Membresías ilimitadas', 'Agentes ilimitados', 'Soporte personalizado'],
  },
]

const aiDesc = 'Automatiza ventas y gestión desde las conversaciones. Agenda citas, califica prospectos, envía recordatorios y captura leads automáticamente. Integra WhatsApp, CRM y email para vender sin sumar equipo.'

export const aiPlans: AiPlan[] = [
  { name: 'IA Impulsa', price: '$349.000', annual: '/mes · o $3.490.000 anual + IVA · ahorra $878.000', desc: aiDesc, points: ['Reunión técnica y capacitación de usuarios', 'Costo activación $200.000 + IVA', '3.000 conversaciones al mes'] },
  { name: 'PlayEmprende + IA Impulsa', price: '$199.000', annual: '/mes · o $1.999.000 anual + IVA · ahorra $398.000', desc: aiDesc, points: ['Sin costo de activación', '1.000 conversaciones al mes'] },
  { name: 'PlayEmpresa + IA Impulsa', price: '$349.000', annual: '/mes · o $3.489.998 anual + IVA · ahorra $878.000', desc: 'Automatiza ventas y gestión desde las conversaciones. Agenda citas, califica prospectos y captura leads automáticamente. Integra WhatsApp, CRM y email para vender sin sumar equipo.', points: ['Sin costo de activación', '3.000 conversaciones al mes'] },
]
