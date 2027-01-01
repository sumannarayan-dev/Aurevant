'use strict';

/* Aurevant Digital — Native Client-Side Translation Engine (EN default, FR, ES, IT) */
(() => {
  const STORAGE_KEY = 'aurevant-lang';

  // Dictionary format: "exact English trimmed text": [French, Spanish, Italian]
  const DICT = {
    "Digital Advisory": ["Conseil Numérique", "Asesoría Digital", "Consulenza Digitale"],
    "Home": ["Accueil", "Inicio", "Home"],
    "Services": ["Services", "Servicios", "Servizi"],
    "Industries": ["Secteurs", "Sectores", "Settori"],
    "Clients": ["Clients", "Clientes", "Clienti"],
    "Management Team": ["Équipe de Direction", "Equipo Directivo", "Team Direttivo"],
    "Contact Us": ["Contact", "Contacto", "Contatti"],
    "Aurevant Digital • Enterprise Advisory": ["Aurevant Digital • Conseil aux Entreprises", "Aurevant Digital • Asesoría Empresarial", "Aurevant Digital • Consulenza Aziendale"],
    "Clarity across": ["La clarté à travers", "Claridad en", "Chiarezza su"],
    "and digital experience.": ["et l'expérience numérique.", "y experiencia digital.", "ed esperienza digitale."],
    "security, systems,": ["la sécurité, les systèmes,", "seguridad, sistemas,", "sicurezza, sistemi,"],
    "Aurevant partners with ambitious organisations to fortify cybersecurity posture, architect resilient systems built to scale, and elevate every digital touchpoint into a measurable competitive advantage.": [
      "Aurevant accompagne les organisations ambitieuses pour renforcer leur cybersécurité, concevoir des systèmes résilients et évolutifs, et transformer chaque point de contact numérique en avantage concurrentiel mesurable.",
      "Aurevant acompaña a organizaciones ambiciosas para fortalecer su ciberseguridad, diseñar sistemas resilientes y escalables, y convertir cada punto de contacto digital en una ventaja competitiva medible.",
      "Aurevant affianca le organizzazioni ambiziose per rafforzare la cybersicurezza, progettare sistemi resilienti e scalabili e trasformare ogni punto di contatto digitale in un vantaggio competitivo misurabile."
    ],
    "Meet Our Leadership →": ["Découvrir Notre Direction →", "Conocer al Equipo Directivo →", "Scopri la Direzione →"],
    "Explore Capabilities": ["Explorer Nos Expertises", "Explorar Capacidades", "Esplora le Competenze"],
    "◆ Three Integrated Pillars": ["◆ Trois Piliers Intégrés", "◆ Tres Pilares Integrados", "◆ Tre Pilastri Integrati"],
    "Built for High-Trust Digital Enterprises": ["Conçu pour les Entreprises Numériques de Confiance", "Diseñado para Empresas Digitales de Alta Confianza", "Pensato per le Imprese Digitali ad Alta Fiducia"],
    "We align risk governance, core architecture, and human-centred experience under one disciplined advisory roof.": [
      "Nous alignons gouvernance des risques, architecture cœur et expérience centrée sur l'humain sous une même approche rigoureuse.",
      "Alineamos gobierno de riesgos, arquitectura central y experiencia centrada en las personas bajo una misma asesoría rigurosa.",
      "Allineiamo governance del rischio, architettura core ed esperienza centrata sulle persone sotto un'unica consulenza rigorosa."
    ],
    "Cybersecurity & Resilience": ["Cybersécurité & Résilience", "Ciberseguridad y Resiliencia", "Cybersicurezza e Resilienza"],
    "Protect": ["Protéger", "Proteger", "Proteggere"],
    "Enterprise System Design": ["Architecture des Systèmes", "Diseño de Sistemas Empresariales", "Progettazione di Sistemi"],
    "Architect": ["Concevoir", "Diseñar", "Progettare"],
    "Digital Experience & Audits": ["Expérience Numérique & Audits", "Experiencia Digital y Auditorías", "Esperienza Digitale e Audit"],
    "Elevate": ["Élever", "Elevar", "Elevare"],
    "What We Do": ["Notre Expertise", "Qué Hacemos", "Cosa Facciamo"],
    "Disciplined advisory engineered for": ["Un conseil rigoureux pensé pour des", "Asesoría disciplinada orientada a", "Consulenza rigorosa progettata per"],
    "real-world outcomes": ["résultats concrets", "resultados reales", "risultati concreti"],
    "Most digital programmes stumble in the gaps between security, architecture, and user experience. Aurevant unifies all three.": [
      "La plupart des programmes numériques échouent entre sécurité, architecture et expérience utilisateur. Aurevant unifie les trois.",
      "La mayoría de los programas digitales fallan en las brechas entre seguridad, arquitectura y experiencia de usuario. Aurevant unifica los tres.",
      "La maggior parte dei programmi digitali si blocca tra sicurezza, architettura ed esperienza utente. Aurevant li unifica tutti e tre."
    ],
    "01 / Protect": ["01 / Protéger", "01 / Proteger", "01 / Proteggere"],
    "Cybersecurity": ["Cybersécurité", "Ciberseguridad", "Cybersicurezza"],
    "Practical security architecture and governance that safeguards trust without slowing business velocity.": [
      "Une architecture et une gouvernance de sécurité pragmatiques qui protègent la confiance sans freiner la vélocité métier.",
      "Arquitectura y gobierno de seguridad prácticos que protegen la confianza sin frenar la velocidad del negocio.",
      "Architettura e governance della sicurezza pratiche, capaci di tutelare la fiducia senza rallentare il business."
    ],
    "Security posture & risk assessments": ["Évaluations de posture sécurité & risques", "Evaluaciones de postura y riesgos de seguridad", "Valutazioni della postura di sicurezza e rischi"],
    "Zero-trust & API security design": ["Conception Zero-Trust & sécurité API", "Diseño Zero-Trust y seguridad de API", "Progettazione Zero-Trust e sicurezza API"],
    "Compliance & resilience readiness": ["Préparation conformité & résilience", "Preparación en cumplimiento y resiliencia", "Conformità e prontezza alla resilienza"],
    "02 / Architect": ["02 / Concevoir", "02 / Diseñar", "02 / Progettare"],
    "System Design": ["Conception de Systèmes", "Diseño de Sistemas", "Progettazione di Sistemi"],
    "Scalable, maintainable platforms designed to handle growth, regulatory demands, and evolving technology.": [
      "Des plateformes évolutives et maintenables conçues pour absorber la croissance, les exigences réglementaires et l'évolution technologique.",
      "Plataformas escalables y mantenibles pensadas para el crecimiento, las exigencias regulatorias y la evolución tecnológica.",
      "Piattaforme scalabili e manutenibili progettate per sostenere crescita, requisiti normativi ed evoluzione tecnologica."
    ],
    "Enterprise & distributed architecture": ["Architecture d'entreprise & distribuée", "Arquitectura empresarial y distribuida", "Architettura aziendale e distribuita"],
    "Legacy-to-modern core migrations": ["Migrations cœur legacy vers moderne", "Migraciones de sistemas heredados a modernos", "Migrazioni da sistemi legacy a piattaforme moderne"],
    "High-availability API & data blueprints": ["Plans API & données haute disponibilité", "Planos de API y datos de alta disponibilidad", "Blueprint API e dati ad alta disponibilità"],
    "03 / Elevate": ["03 / Élever", "03 / Elevar", "03 / Elevare"],
    "Digital Experience": ["Expérience Numérique", "Experiencia Digital", "Esperienza Digitale"],
    "Accessible, fast, and compelling web and product journeys backed by structured diagnostic evidence.": [
      "Des parcours web et produits accessibles, rapides et engageants, appuyés sur des diagnostics structurés.",
      "Recorridos web y de producto accesibles, rápidos y atractivos respaldados por evidencia diagnóstica estructurada.",
      "Percorsi web e di prodotto accessibili, rapidi ed efficaci supportati da evidenze diagnostiche strutturate."
    ],
    "Website quality & accessibility audits": ["Audits qualité web & accessibilité", "Auditorías de calidad web y accesibilidad", "Audit di qualità web e accessibilità"],
    "Performance & UX friction remediation": ["Correction performance & frictions UX", "Remediación de rendimiento y fricción UX", "Ottimizzazione prestazioni e attriti UX"],
    "Executive-ready reporting & prioritisation": ["Rapports exécutifs & priorisation", "Informes ejecutivos y priorización", "Reportistica esecutiva e prioritizzazione"],
    "Relevance in the AI Era": ["Pertinence à l'Ère de l'IA", "Relevancia en la Era de la IA", "Rilevanza nell'Era dell'IA"],
    "Countering AI-driven cyberattacks with": ["Contrer les cyberattaques IA grâce à une", "Combatiendo ciberataques con IA mediante", "Contrastare i cyberattacchi IA con"],
    "governed AI": ["IA gouvernée", "IA gobernada", "IA governata"],
    "As AI accelerates phishing, deepfakes, and automated attacks, static defences fall behind. Aurevant blends AI into security operations with human oversight, balance, and governance — helping organisations stay ahead of emerging AI threats while protecting trust, ethics, and business continuity.": [
      "Alors que l'IA accélère le phishing, les deepfakes et les attaques automatisées, les défenses statiques sont dépassées. Aurevant intègre l'IA dans la sécurité avec supervision humaine, équilibre et gouvernance — pour anticiper les menaces IA tout en préservant confiance, éthique et continuité d'activité.",
      "Mientras la IA acelera el phishing, los deepfakes y los ataques automatizados, las defensas estáticas quedan atrás. Aurevant integra la IA en la seguridad con supervisión humana, equilibrio y gobierno — para anticipar amenazas emergentes protegiendo la confianza, la ética y la continuidad del negocio.",
      "Mentre l'IA accelera phishing, deepfake e attacchi automatizzati, le difese statiche restano indietro. Aurevant integra l'IA nella sicurezza con supervisione umana, equilibrio e governance — aiutando le organizzazioni a prevenire le minacce IA tutelando fiducia, etica e continuità operativa."
    ],
    "Explore Governed AI Defense →": ["Découvrir la Défense IA Gouvernée →", "Explorar Defensa con IA Gobernada →", "Scopri la Difesa IA Governata →"],
    "100+ Clients & Engagement Models": ["100+ Clients & Modèles d'Engagement", "100+ Clientes y Modelos de Colaboración", "100+ Clienti e Modelli di Collaborazione"],
    "Led by dedicated": ["Dirigé par des", "Dirigido por", "Guidato da"],
    "domain specialists": ["spécialistes dédiés", "especialistas dedicados", "specialisti dedicati"],
    "Each core pillar at Aurevant is anchored by deep practitioner leadership committed to precision, integrity, and measurable client impact.": [
      "Chaque pilier d'Aurevant est porté par un leadership praticien exigeant, engagé envers la précision, l'intégrité et l'impact mesurable.",
      "Cada pilar de Aurevant se apoya en un liderazgo práctico comprometido con la precisión, la integridad y el impacto medible.",
      "Ogni pilastro di Aurevant è guidato da una leadership operativa dedicata a precisione, integrità e impatto misurabile."
    ],
    "Leadership • Practice Head": ["Direction • Responsable de Pratique", "Dirección • Líder de Práctica", "Direzione • Responsabile di Pratica"],
    "Expert in Cybersecurity": ["Expert en Cybersécurité", "Experto en Ciberseguridad", "Esperto in Cybersicurezza"],
    "Leads security architecture, risk governance, and operational resilience programmes across complex enterprise environments.": [
      "Pilote l'architecture de sécurité, la gouvernance des risques et la résilience opérationnelle au sein d'environnements complexes.",
      "Lidera programas de arquitectura de seguridad, gobierno de riesgos y resiliencia operativa en entornos empresariales complejos.",
      "Guida programmi di architettura di sicurezza, governance del rischio e resilienza operativa in contesti aziendali complessi."
    ],
    "Expert in System Design": ["Expert en Conception de Systèmes", "Experto en Diseño de Sistemas", "Esperto in Progettazione di Sistemi"],
    "Specialises in scalable platform architecture, distributed systems, and robust end-to-end modernisation blueprints.": [
      "Spécialisé en architectures évolutives, systèmes distribués et schémas de modernisation robustes de bout en bout.",
      "Especializado en arquitecturas escalables, sistemas distribuidos y planos robustos de modernización integral.",
      "Specializzato in architetture scalabili, sistemi distribuiti e piani robusti di modernizzazione end-to-end."
    ],
    "Expert in Digital Experience": ["Expert en Expérience Numérique", "Experto en Experiencia Digital", "Esperto in Esperienza Digitale"],
    "Drives human-centred UX, web accessibility, performance excellence, and evidence-led digital quality initiatives.": [
      "Pilote l'UX centrée utilisateur, l'accessibilité web, la performance et la qualité numérique fondée sur des preuves.",
      "Impulsa UX centrada en las personas, accesibilidad web, rendimiento y calidad digital basada en evidencia.",
      "Guida iniziative di UX centrata sulle persone, accessibilità web, performance e qualità digitale basata su evidenze."
    ],
    "Too many businesses run security, systems, and digital journeys blindly. We earn trust through verifiable diagnostics first — and": [
      "Trop d'entreprises gèrent sécurité, systèmes et parcours numériques à l'aveugle. Nous gagnons la confiance par des diagnostics vérifiables — et",
      "Demasiadas empresas gestionan seguridad, sistemas y canales digitales a ciegas. Ganamos confianza con diagnósticos verificables — y",
      "Troppe imprese gestiscono sicurezza, sistemi e percorsi digitali alla cieca. Guadagniamo fiducia con diagnostiche verificabili — e"
    ],
    "to serious organisations exploring our services.": [
      "aux organisations sérieuses envisageant nos services.",
      "a organizaciones serias que evalúan nuestros servicios.",
      "alle organizzazioni serie che valutano i nostri servizi."
    ],
    "Why are our leaders listed as X, Y, and Z?": [
      "Pourquoi nos dirigeants apparaissent-ils sous X, Y et Z ?",
      "¿Por qué nuestros líderes figuran como X, Y y Z?",
      "Perché i nostri leader sono indicati come X, Y e Z?"
    ],
    "reveal our full leadership identities privately": [
      "révélons l'identité complète de notre direction en privé",
      "revelamos las identidades completas de forma privada",
      "riveliamo le identità complete in privato"
    ],
    "Why Trust Aurevant →": ["Pourquoi Faire Confiance →", "Por Qué Confiar en Aurevant →", "Perché Fidarsi di Aurevant →"],
    "Start a Conversation": ["Engager la Discussion", "Iniciar una Conversación", "Avvia una Conversazione"],
    "Want to know more about": ["En savoir plus sur", "¿Desea saber más sobre", "Vuoi saperne di più su"],
    "Reach out to discuss cybersecurity reviews, system architecture advisory, or digital experience diagnostics for your organisation.": [
      "Contactez-nous pour échanger sur un audit de cybersécurité, un conseil d'architecture ou un diagnostic d'expérience numérique.",
      "Contáctenos para conversar sobre revisiones de ciberseguridad, arquitectura de sistemas o diagnósticos de experiencia digital.",
      "Contattaci per discutere revisioni di cybersicurezza, consulenza architetturale o diagnostiche di esperienza digitale."
    ],
    "Copy Email Address": ["Copier l'E-mail", "Copiar Correo", "Copia E-mail"],
    "Advisory and diagnostics spanning Cybersecurity, System Design, and Digital Experience.": [
      "Conseil et diagnostics couvrant la Cybersécurité, la Conception de Systèmes et l'Expérience Numérique.",
      "Asesoría y diagnósticos en Ciberseguridad, Diseño de Sistemas y Experiencia Digital.",
      "Consulenza e diagnostiche in Cybersicurezza, Progettazione di Sistemi ed Esperienza Digitale."
    ],
    "Navigation": ["Navigation", "Navegación", "Navigazione"],
    "Contact": ["Contact", "Contacto", "Contatti"],
    "Send an Inquiry →": ["Envoyer une Demande →", "Enviar una Consulta →", "Invia una Richiesta →"],
    "Aurevant Digital. All rights reserved.": ["Aurevant Digital. Tous droits réservés.", "Aurevant Digital. Todos los derechos reservados.", "Aurevant Digital. Tutti i diritti riservati."],
    "Capabilities & Advisory": ["Expertises & Conseil", "Capacidades y Asesoría", "Competenze e Consulenza"],
    "Precision services built for": ["Des services de précision conçus pour une", "Servicios de precisión diseñados para una", "Servizi di precisione progettati per una"],
    "enduring digital trust": ["confiance numérique durable", "confianza digital duradera", "fiducia digitale duratura"],
    "From executive diagnostics to full-stack architectural direction, every engagement delivers clear evidence, prioritised actions, and boardroom-ready documentation.": [
      "Du diagnostic exécutif à l'orientation architecturale complète, chaque mission livre des preuves claires, des priorités et une documentation prête pour la direction.",
      "Desde diagnósticos ejecutivos hasta dirección arquitectónica integral, cada proyecto entrega evidencia clara, acciones priorizadas y documentación para el comité.",
      "Dalla diagnostica esecutiva alla direzione architetturale completa, ogni incarico offre evidenze chiare, priorità e documentazione pronta per il board."
    ],
    "Practice 01 / Led by X": ["Pratique 01 / Dirigée par X", "Práctica 01 / Dirigida por X", "Pratica 01 / Guidata da X"],
    "Reduce exposure and strengthen governance across digital products, enterprise infrastructure, and customer-facing channels.": [
      "Réduisez l'exposition et renforcez la gouvernance sur vos produits numériques, infrastructures et canaux clients.",
      "Reduzca la exposición y fortalezca el gobierno en productos digitales, infraestructura empresarial y canales de clientes.",
      "Riduci l'esposizione e rafforza la governance su prodotti digitali, infrastrutture e canali rivolti ai clienti."
    ],
    "Security architecture & threat reviews": ["Architecture de sécurité & revues de menaces", "Arquitectura de seguridad y revisión de amenazas", "Architettura di sicurezza e analisi minacce"],
    "API & application security blueprints": ["Plans de sécurité API & applicative", "Planos de seguridad API y aplicaciones", "Blueprint sicurezza API e applicazioni"],
    "Risk governance & control frameworks": ["Gouvernance des risques & cadres de contrôle", "Gobierno de riesgos y marcos de control", "Governance rischi e framework di controllo"],
    "Resilience & incident-readiness advisory": ["Conseil en résilience & préparation incidents", "Asesoría en resiliencia y respuesta a incidentes", "Consulenza resilienza e risposta incidenti"],
    "Executive security briefings & roadmaps": ["Briefings exécutifs & feuilles de route", "Informes ejecutivos y hojas de ruta", "Briefing esecutivi e roadmap di sicurezza"],
    "Practice 02 / Led by Y": ["Pratique 02 / Dirigée par Y", "Práctica 02 / Dirigida por Y", "Pratica 02 / Guidata da Y"],
    "Design dependable systems that remain clean, fast, and adaptable as your users, products, and regulatory obligations grow.": [
      "Concevez des systèmes fiables, propres, rapides et évolutifs au rythme de vos utilisateurs et obligations réglementaires.",
      "Diseñe sistemas confiables, limpios, rápidos y adaptables conforme crecen sus usuarios, productos y obligaciones regulatorias.",
      "Progetta sistemi affidabili, puliti, veloci e adattabili al crescere di utenti, prodotti e obblighi normativi."
    ],
    "Target-state enterprise architecture": ["Architecture d'entreprise cible", "Arquitectura empresarial objetivo", "Architettura aziendale target"],
    "Scalable distributed & cloud-native design": ["Conception distribuée & cloud-native évolutive", "Diseño distribuido y nativo en la nube", "Design distribuito e cloud-native scalabile"],
    "Legacy-to-open-platform modernisation": ["Modernisation legacy vers plateformes ouvertes", "Modernización de sistemas heredados", "Modernizzazione legacy verso piattaforme aperte"],
    "Integration & API contract standards": ["Standards d'intégration & contrats API", "Estándares de integración y contratos API", "Standard di integrazione e contratti API"],
    "Technical due diligence & design reviews": ["Due diligence technique & revues de design", "Due diligence técnica y revisiones de diseño", "Due diligence tecnica e design review"],
    "Practice 03 / Led by Z": ["Pratique 03 / Dirigée par Z", "Práctica 03 / Dirigida por Z", "Pratica 03 / Guidata da Z"],
    "Turn websites and digital platforms into cohesive, accessible, high-performing experiences measured by real evidence.": [
      "Transformez vos sites et plateformes en expériences cohérentes, accessibles et performantes mesurées par des preuves réelles.",
      "Convierta sitios web y plataformas en experiencias coherentes, accesibles y de alto rendimiento medidas con evidencia real.",
      "Trasforma siti web e piattaforme in esperienze coerenti, accessibili e performanti misurate su evidenze reali."
    ],
    "Aurevant Website Analyzer audit reports": ["Rapports d'audit Aurevant Website Analyzer", "Informes Aurevant Website Analyzer", "Report di audit Aurevant Website Analyzer"],
    "Accessibility & cross-browser quality reviews": ["Revues d'accessibilité & multi-navigateurs", "Revisiones de accesibilidad y navegadores", "Verifiche accessibilità e cross-browser"],
    "UX journey & conversion-friction diagnostics": ["Diagnostics parcours UX & frictions conversion", "Diagnóstico de recorrido UX y conversión", "Diagnostica percorsi UX e conversione"],
    "Performance & technical SEO hygiene": ["Performance & hygiène SEO technique", "Rendimiento e higiene SEO técnica", "Performance e igiene SEO tecnica"],
    "Prioritised remediation plans for dev teams": ["Plans de remédiation priorisés pour équipes dev", "Planes de remediación priorizados para dev", "Piani di remediation prioritizzati per dev"],
    "Built for the AI Threat Landscape": ["Conçu face aux Menaces de l'IA", "Diseñado para el Panorama de Amenazas IA", "Creato per lo Scenario di Minacce IA"],
    "When attackers automate with AI, defence demands": ["Quand les attaquants s'automatisent par l'IA, la défense exige une", "Cuando los atacantes automatizan con IA, la defensa exige", "Quando gli attaccanti usano l'IA, la difesa richiede"],
    "The rise of generative and autonomous AI has multiplied the speed, realism, and volume of cyberattacks — from hyper-targeted social engineering and deepfakes to adaptive API probing. Aurevant helps organisations stay resilient by deploying": [
      "L'essor de l'IA générative et autonome a multiplié la vitesse, le réalisme et le volume des cyberattaques — de l'ingénierie sociale ciblée et des deepfakes au sondage adaptatif d'API. Aurevant renforce votre résilience en déployant une",
      "El auge de la IA generativa y autónoma ha multiplicado la velocidad, el realismo y el volumen de los ciberataques — desde ingeniería social y deepfakes hasta sondeo adaptativo de API. Aurevant ayuda a mantener la resiliencia desplegando",
      "L'ascesa dell'IA generativa e autonoma ha moltiplicato velocità, realismo e volume dei cyberattacchi — da phishing mirato e deepfake a scansioni adattive delle API. Aurevant rafforza la resilienza impiegando"
    ],
    "to detect, anticipate, and neutralise AI-amplified threats without sacrificing human accountability.": [
      "pour détecter, anticiper et neutraliser les menaces amplifiées par l'IA sans sacrifier la responsabilité humaine.",
      "para detectar, anticipar y neutralizar amenazas amplificadas por la IA sin sacrificar la responsabilidad humana.",
      "per rilevare, anticipare e neutralizzare le minacce amplificate dall'IA senza rinunciare alla responsabilità umana."
    ],
    "AI with balance, transparency, and governance": ["IA avec équilibre, transparence et gouvernance", "IA con equilibrio, transparencia y gobierno", "IA con equilibrio, trasparenza e governance"],
    "01 / Anticipate": ["01 / Anticiper", "01 / Anticipar", "01 / Anticipare"],
    "Adaptive Threat Modelling": ["Modélisation Adaptative des Menaces", "Modelado Adaptativo de Amenazas", "Modellazione Adattiva delle Minacce"],
    "Continuously map how AI-assisted attackers target APIs, identity flows, and customer channels before incidents escalate.": [
      "Cartographiez en continu la manière dont les attaquants assistés par IA ciblent vos API, identités et canaux clients.",
      "Mapee continuamente cómo atacantes asistidos por IA apuntan a sus API, identidades y canales antes de que escalen los incidentes.",
      "Mappa continuamente come attaccanti assistiti da IA colpiscono API, identità e canali prima che gli incidenti si aggravino."
    ],
    "02 / Govern": ["02 / Gouverner", "02 / Gobernar", "02 / Governare"],
    "Human-in-the-Loop Controls": ["Contrôles Humains dans la Boucle", "Controles con Supervisión Humana", "Controlli Human-in-the-Loop"],
    "Pair AI-accelerated triage with auditable guardrails, bias checks, and clear executive accountability over every automated action.": [
      "Associez le triage accéléré par IA à des garde-fous auditables, des contrôles de biais et une responsabilité dirigeante claire.",
      "Combine triaje acelerado por IA con límites auditables, controles de sesgo y clara responsabilidad ejecutiva en cada acción.",
      "Abbina triage accelerato dall'IA a guardrail verificabili, controlli sui bias e chiara responsabilità esecutiva."
    ],
    "03 / Sustain": ["03 / Pérenniser", "03 / Sostener", "03 / Sostenere"],
    "Resilience Without Paralysis": ["Résilience Sans Paralysie", "Resiliencia Sin Parálisis", "Resilienza Senza Paralisi"],
    "Embed proportionate AI security practices that protect business growth, customer trust, and societal stability together.": [
      "Intégrez des pratiques de sécurité IA proportionnées qui protègent croissance, confiance client et stabilité sociétale.",
      "Incorpore prácticas de seguridad IA proporcionales que protejan crecimiento, confianza del cliente y estabilidad social.",
      "Integra pratiche di sicurezza IA proporzionate a tutela di crescita, fiducia dei clienti e stabilità sociale."
    ],
    "How We Work": ["Notre Méthode", "Cómo Trabajamos", "Come Lavoriamo"],
    "A clear, evidence-led": ["Un rythme d'engagement", "Un ritmo de trabajo claro", "Un ritmo operativo chiaro"],
    "engagement rhythm": ["clair et factuel", "basado en evidencia", "basato su evidenze"],
    "Every engagement follows a disciplined three-phase sequence so stakeholders see progress, trade-offs, and priorities without ambiguity.": [
      "Chaque mission suit une séquence disciplinée en trois phases pour offrir visibilité, arbitrages et priorités sans ambiguïté.",
      "Cada proyecto sigue una secuencia de tres fases para mostrar avances, decisiones y prioridades sin ambigüedad.",
      "Ogni incarico segue una sequenza disciplinata in tre fasi per garantire chiarezza su progressi e priorità."
    ],
    "Phase 01": ["Phase 01", "Fase 01", "Fase 01"],
    "Diagnose": ["Diagnostiquer", "Diagnosticar", "Diagnosticare"],
    "Establish an objective baseline across security posture, architectural bottlenecks, and user-facing web quality — separating verified findings from assumptions.": [
      "Établir une base objective sur la sécurité, les goulots architecturaux et la qualité web — en séparant faits vérifiés et hypothèses.",
      "Establecer una base objetiva en seguridad, cuellos de botella arquitectónicos y calidad web — separando hechos de supuestos.",
      "Stabilire una baseline oggettiva su sicurezza, colli di bottiglia architetturali e qualità web — separando evidenze e ipotesi."
    ],
    "Phase 02": ["Phase 02", "Fase 02", "Fase 02"],
    "Translate diagnostics into sequenced, right-sized blueprints and governance guardrails tailored to your team, budget, and risk appetite.": [
      "Traduire les diagnostics en plans proportionnés et garde-fous de gouvernance adaptés à vos équipes, budgets et risques.",
      "Traducir diagnósticos en planos secuenciados y controles de gobierno adaptados a su equipo, presupuesto y apetito de riesgo.",
      "Tradurre le diagnostiche in blueprint sequenziali e guardrail di governance su misura per team, budget e profilo di rischio."
    ],
    "Phase 03": ["Phase 03", "Fase 03", "Fase 03"],
    "Support execution reviews, track resolved vs. open items across repeat checks, and deliver crisp executive reporting for leadership alignment.": [
      "Accompagner l'exécution, suivre les points résolus vs ouverts et livrer des rapports exécutifs clairs pour aligner la direction.",
      "Acompañar revisiones de ejecución, rastrear hallazgos resueltos vs abiertos y entregar informes ejecutivos claros.",
      "Supportare le revisioni esecutive, tracciare i punti risolti e consegnare report sintetici per il management."
    ],
    "Featured Diagnostic": ["Diagnostic Phare", "Diagnóstico Destacado", "Diagnostica in Evidenza"],
    "Reports": ["— Rapports", "— Informes", "— Report"],
    "Website Analyzer": ["Website Analyzer", "Website Analyzer", "Website Analyzer"],
    "Our structured quality-audit service delivers both an executive brief and a comprehensive full report covering technical hygiene, accessibility indicators, broken links, and cross-browser snapshots — designed in Aurevant’s signature report format.": [
      "Notre service d'audit structuré fournit une synthèse exécutive et un rapport complet couvrant hygiène technique, accessibilité, liens brisés et captures multi-navigateurs — au format signature Aurevant.",
      "Nuestro servicio de auditoría ofrece un resumen ejecutivo y un informe completo de higiene técnica, accesibilidad, enlaces rotos y capturas en navegadores — con el formato distintivo de Aurevant.",
      "Il nostro servizio di audit offre una sintesi esecutiva e un report completo su igiene tecnica, accessibilità, link interrotti e snapshot cross-browser — nel formato esclusivo Aurevant."
    ],
    "Request a Sample Audit": ["Demander un Audit Exemple", "Solicitar Auditoría de Muestra", "Richiedi un Audit di Esempio"],
    "Sectors We Serve": ["Secteurs Accompagnés", "Sectores que Atendemos", "Settori Serviti"],
    "Advisory shaped for": ["Un conseil adapté aux", "Asesoría diseñada para", "Consulenza pensata per"],
    "high-trust industries": ["secteurs à haute confiance", "industrias de alta confianza", "settori ad alta fiducia"],
    "Where security failures, fragile architecture, or poor digital journeys carry real human and commercial cost, Aurevant brings unified rigour across Cybersecurity, System Design, and Digital Experience.": [
      "Là où les failles de sécurité, l'architecture fragile ou une mauvaise expérience numérique ont un coût humain et commercial réel, Aurevant apporte une rigueur unifiée.",
      "Donde las fallas de seguridad, la arquitectura frágil o una pobre experiencia digital implican un costo humano y comercial real, Aurevant aporta rigor unificado.",
      "Dove vulnerabilità, architetture fragili o scarsa esperienza digitale hanno un reale impatto umano e commerciale, Aurevant offre rigore unificato."
    ],
    "Banking & Financial Services": ["Banque & Services Financiers", "Banca y Servicios Financieros", "Banca e Servizi Finanziari"],
    "Digital banking platforms, payments resilience, API security posture, core modernisation, and customer-trust journeys across regulated financial institutions and fintechs.": [
      "Plateformes bancaires numériques, résilience des paiements, sécurité API, modernisation cœur et parcours de confiance pour banques et fintechs.",
      "Banca digital, resiliencia de pagos, seguridad de API, modernización central y experiencias de confianza para bancos y fintech.",
      "Piattaforme di digital banking, resilienza pagamenti, sicurezza API, modernizzazione core e fiducia cliente per banche e fintech."
    ],
    "Education & Higher Learning": ["Éducation & Enseignement Supérieur", "Educación y Educación Superior", "Istruzione e Alta Formazione"],
    "Universities, schools, and EdTech platforms — strengthening admissions portals, WCAG accessibility quality, student-data protection, and scalable learning architectures.": [
      "Universités, écoles et plateformes EdTech — portails d'admission, accessibilité WCAG, protection des données étudiantes et architectures évolutives.",
      "Universidades, colegios y plataformas EdTech — portales de admisión, accesibilidad WCAG, protección de datos estudiantiles y plataformas escalables.",
      "Università, scuole e piattaforme EdTech — portali ammissioni, accessibilità WCAG, protezione dati studenti e architetture scalabili."
    ],
    "Pharmaceuticals & Life Sciences": ["Pharmacie & Sciences de la Vie", "Farmacéutica y Ciencias de la Vida", "Farmaceutica e Scienze della Vita"],
    "Safeguarding R&D and clinical data integrity, architecting resilient enterprise platforms, and elevating HCP, patient, and corporate digital portals with verifiable quality.": [
      "Protection de l'intégrité des données R&D et cliniques, plateformes résilientes et portails professionnels, patients et corporate de qualité vérifiable.",
      "Protección de datos clínicos y de I+D, plataformas resilientes y portales digitales para profesionales, pacientes y corporativos con calidad verificable.",
      "Tutela dell'integrità dei dati R&D e clinici, piattaforme resilienti e portali HCP, pazienti e corporate di qualità verificabile."
    ],
    "Healthcare & Hospitals": ["Santé & Hôpitaux", "Salud y Hospitales", "Sanità e Ospedali"],
    "Inclusive, accessible patient portals, sensitive-record protection, and dependable clinical system integrations designed for zero-friction care delivery.": [
      "Portails patients inclusifs et accessibles, protection des dossiers sensibles et intégrations cliniques fiables pour des soins fluides.",
      "Portales de pacientes accesibles, protección de datos sensibles e integraciones clínicas confiables para una atención sin fricciones.",
      "Portali pazienti accessibili, protezione dei dati sensibili e integrazioni cliniche affidabili per cure senza attriti."
    ],
    "Energy, Mobility & Logistics": ["Énergie, Mobilité & Logistique", "Energía, Movilidad y Logística", "Energia, Mobilità e Logistica"],
    "Modernising fleet, fuel, and supply-chain platforms with high-availability distributed architecture, partner portal usability, and resilient operational security.": [
      "Modernisation des plateformes flottes, énergie et supply-chain avec architecture distribuée haute disponibilité et sécurité opérationnelle.",
      "Modernización de plataformas de flotas, energía y logística con arquitectura distribuida y seguridad operativa resiliente.",
      "Modernizzazione di piattaforme flotte, energia e supply-chain con architettura distribuita e sicurezza operativa resiliente."
    ],
    "Retail & E-Commerce": ["Commerce & E-Commerce", "Retail y Comercio Electrónico", "Retail ed E-Commerce"],
    "Eliminating checkout and navigation friction, protecting payment touchpoints, improving mobile accessibility, and scaling platforms smoothly for peak demand.": [
      "Suppression des frictions tunnel d'achat, protection des paiements, accessibilité mobile et montée en charge fluide.",
      "Eliminación de fricciones en compra y navegación, protección de pagos, accesibilidad móvil y escalabilidad en picos de demanda.",
      "Eliminazione attriti in checkout e navigazione, protezione pagamenti, accessibilità mobile e scalabilità nei picchi di traffico."
    ],
    "Technology & SaaS": ["Technologie & SaaS", "Tecnología y SaaS", "Tecnologia e SaaS"],
    "Architecture design reviews, multi-tenant API security blueprints, product reliability, and systematic web-quality diagnostics for scaling software companies.": [
      "Revues d'architecture, sécurité API multi-locataire, fiabilité produit et diagnostics qualité pour éditeurs SaaS en croissance.",
      "Revisiones de arquitectura, seguridad API multi-tenant, confiabilidad y diagnósticos sistemáticos para empresas SaaS.",
      "Design review architetturali, sicurezza API multi-tenant, affidabilità prodotto e diagnostiche qualità per aziende SaaS."
    ],
    "Manufacturing & Industrial": ["Industrie & Fabrication", "Manufactura e Industria", "Manifattura e Industria"],
    "Bridging legacy ERP systems with modern APIs, securing connected operations, and refreshing B2B distributor and corporate web experiences.": [
      "Connexion des ERP historiques aux API modernes, sécurisation des opérations et modernisation des portails B2B et corporate.",
      "Integración de ERP heredados con API modernas, seguridad operativa y renovación de portales B2B y corporativos.",
      "Collegamento ERP legacy con API moderne, sicurezza operativa e rinnovo dei portali B2B e corporate."
    ],
    "Public Sector & Non-Profits": ["Secteur Public & Associations", "Sector Público y ONG", "Settore Pubblico e Non-Profit"],
    "Inclusive citizen portals built for universal accessibility, accountable digital governance, and reliable information architecture under strict budgets.": [
      "Portails citoyens inclusifs conçus pour l'accessibilité universelle, une gouvernance responsable et une architecture fiable à budget maîtrisé.",
      "Portales ciudadanos inclusivos con accesibilidad universal, gobierno digital responsable y arquitectura confiable con presupuestos estrictos.",
      "Portali cittadini inclusivi progettati per accessibilità universale, governance responsabile e architettura affidabile."
    ],
    "Cross-Sector Perspective": ["Perspective Multi-Sectorielle", "Perspectiva Multisectorial", "Prospettiva Multisettoriale"],
    "Operating in a sector not": ["Votre secteur ne figure pas", "¿Opera en un sector no", "Operi in un settore non"],
    "listed above": ["ci-dessus", "incluido arriba", "elencato sopra"],
    "Our core disciplines — security, resilient systems, and digital experience — transfer cleanly wherever trust, scale, and quality matter. Reach out to start a confidential conversation.": [
      "Nos disciplines — sécurité, systèmes résilients et expérience numérique — s'appliquent partout où confiance et qualité comptent.",
      "Nuestras disciplinas — seguridad, sistemas resilientes y experiencia digital — se aplican donde la confianza y la calidad importan.",
      "Le nostre discipline — sicurezza, sistemi resilienti ed esperienza digitale — si adattano ovunque contino fiducia e qualità."
    ],
    "Discuss Your Sector": ["Parler de Votre Secteur", "Consultar su Sector", "Parla del Tuo Settore"],
    "Global Track Record": ["Références Internationales", "Trayectoria Global", "Esperienza Globale"],
    "100+ happy clients across": ["100+ clients satisfaits sur", "100+ clientes satisfechos en", "100+ clienti soddisfatti in"],
    "four continents": ["quatre continents", "cuatro continentes", "quattro continenti"],
    "Organisations turn to Aurevant when clarity matters more than noise — from fast diagnostic snapshots to multi-quarter transformation partnerships across security, systems, and digital experience.": [
      "Les organisations font appel à Aurevant lorsque la clarté prime — du diagnostic rapide aux partenariats de transformation pluritrimestriels.",
      "Las organizaciones eligen a Aurevant cuando la claridad importa más que el ruido — desde diagnósticos rápidos hasta alianzas de transformación.",
      "Le organizzazioni scelgono Aurevant quando la chiarezza conta più del rumore — da diagnostiche rapide a partnership di trasformazione."
    ],
    "Happy Clients": ["Clients Satisfaits", "Clientes Satisfechos", "Clienti Soddisfatti"],
    "Continents Served": ["Continents Desservis", "Continentes Atendidos", "Continenti Serviti"],
    "Core Disciplines": ["Disciplines Clés", "Disciplinas Principales", "Discipline Principali"],
    "Engagement Tiers": ["Niveaux d'Engagement", "Niveles de Colaboración", "Livelli di Collaborazione"],
    "Client Perspectives": ["Retours Clients", "Perspectivas de Clientes", "Prospettive dei Clienti"],
    "What executive leaders": ["Ce que les dirigeants", "Lo que los líderes", "Ciò che i leader"],
    "value most": ["apprécient le plus", "más valoran", "apprezzano di più"],
    "Feedback shared by client stakeholders across regulated banking, higher education, pharmaceuticals, and global enterprise platforms.": [
      "Retours partagés par nos interlocuteurs dans la banque réglementée, l'enseignement supérieur, la pharmacie et l'entreprise.",
      "Comentarios de clientes en banca regulada, educación superior, industria farmacéutica y plataformas empresariales.",
      "Feedback condivisi da clienti in ambito bancario regolamentato, università, farmaceutico e grandi imprese."
    ],
    "Aurevant uncovered API and governance gaps our vendors had missed for over a year. Their evidence was calm, objective, and immediately actionable for our engineering board.": [
      "Aurevant a révélé des failles API et de gouvernance que nos prestataires n'avaient pas détectées depuis plus d'un an. Leurs preuves étaient claires, objectives et immédiatement exploitables.",
      "Aurevant descubrió brechas de API y gobierno que nuestros proveedores no detectaron en más de un año. Su evidencia fue objetiva y accionable de inmediato.",
      "Aurevant ha individuato lacune API e di governance ignorate dai fornitori per oltre un anno. Evidenze chiare, oggettive e subito operative."
    ],
    "Chief Information Officer": ["Directeur des Systèmes d'Information", "Director de Información (CIO)", "Chief Information Officer"],
    "Banking & Payments Institution": ["Institution Bancaire & Paiements", "Institución Bancaria y de Pagos", "Istituto Bancario e Pagamenti"],
    "We thought our student portal only needed a visual refresh. Aurevant pinpointed accessibility barriers, broken journeys, and structural risks — and sequenced every fix cleanly.": [
      "Nous pensions que notre portail étudiant n'avait besoin que d'une refonte visuelle. Aurevant a identifié des obstacles d'accessibilité, parcours brisés et risques structurels — et tout priorisé clairement.",
      "Creíamos que nuestro portal estudiantil solo necesitaba un rediseño visual. Aurevant detectó barreras de accesibilidad, rutas rotas y riesgos estructurales — y ordenó cada solución.",
      "Pensavamo che il portale studenti richiedesse solo un restyling grafico. Aurevant ha individuato barriere di accessibilità, percorsi interrotti e rischi strutturali, ordinando ogni intervento."
    ],
    "Director of Digital Transformation": ["Directeur de la Transformation Digitale", "Director de Transformación Digital", "Direttore Trasformazione Digitale"],
    "Higher Education Group": ["Groupe d'Enseignement Supérieur", "Grupo de Educación Superior", "Gruppo di Alta Formazione"],
    "Rarely do you meet a team fluent in cybersecurity, system architecture, and user experience at the same time. Their discretion and clarity gave leadership complete confidence.": [
      "On rencontre rarement une équipe maîtrisant à la fois cybersécurité, architecture système et expérience utilisateur. Leur discrétion et leur clarté ont rassuré toute la direction.",
      "Rara vez se encuentra un equipo que domine ciberseguridad, arquitectura y experiencia de usuario a la vez. Su discreción y claridad dieron total confianza al comité.",
      "È raro incontrare un team competente insieme in cybersicurezza, architettura ed esperienza utente. Discrezione e chiarezza hanno dato piena fiducia alla direzione."
    ],
    "Head of Digital Operations": ["Responsable des Opérations Digitales", "Responsable de Operaciones Digitales", "Responsabile Operazioni Digitali"],
    "Pharmaceutical Enterprise": ["Entreprise Pharmaceutique", "Empresa Farmacéutica", "Azienda Farmaceutica"],
    "Verified customer references can be organised directly on request for serious prospective engagements.": [
      "Des références clients vérifiées peuvent être organisées directement sur demande pour tout projet sérieux.",
      "Se pueden organizar referencias de clientes verificadas bajo solicitud para evaluaciones serias.",
      "Referenze clienti verificate possono essere organizzate direttamente su richiesta per incarichi concreti."
    ],
    "Customer References:": ["Références Clients :", "Referencias de Clientes:", "Referenze Clienti:"],
    "Request References →": ["Demander des Références →", "Solicitar Referencias →", "Richiedi Referenze →"],
    "Engagement Models": ["Modèles d'Engagement", "Modelos de Colaboración", "Modelli di Collaborazione"],
    "A four-tiered model built around": ["Un modèle à quatre niveaux adapté à", "Un modelo de cuatro niveles adaptado a", "Un modello a quattro livelli su misura per"],
    "your maturity": ["votre maturité", "su madurez", "la tua maturità"],
    "Start with a sharp, bounded diagnostic — or engage our specialists as an ongoing strategic partner across security, architecture, and experience.": [
      "Démarrez par un diagnostic ciblé — ou engagez nos spécialistes comme partenaire stratégique continu en sécurité, architecture et expérience.",
      "Comience con un diagnóstico preciso — o involucre a nuestros especialistas como socio estratégico continuo.",
      "Inizia con una diagnostica mirata — oppure coinvolgi i nostri specialisti come partner strategico continuativo."
    ],
    "Tier 01": ["Niveau 01", "Nivel 01", "Livello 01"],
    "Start Here": ["Point de Départ", "Inicio Rápido", "Punto di Partenza"],
    "Rapid Diagnostic": ["Diagnostic Rapide", "Diagnóstico Rápido", "Diagnostica Rapida"],
    "A fast, independent baseline that surfaces high-priority blind spots before you commit budget or engineering time.": [
      "Une base indépendante rapide révélant les angles morts prioritaires avant d'engager budget ou temps technique.",
      "Una base independiente y rápida que revela puntos ciegos prioritarios antes de comprometer presupuesto.",
      "Una baseline rapida e indipendente per far emergere criticità prioritarie prima di investire budget o risorse."
    ],
    "Aurevant Website Analyzer executive brief & full PDF": ["Synthèse exécutive & rapport PDF Website Analyzer", "Resumen ejecutivo y PDF completo Website Analyzer", "Sintesi esecutiva e PDF completo Website Analyzer"],
    "Initial security, architecture & UX risk triage": ["Triage initial des risques sécurité, architecture & UX", "Triaje inicial de riesgos de seguridad, arquitectura y UX", "Triage iniziale rischi sicurezza, architettura e UX"],
    "Prioritised top findings with clear severity": ["Constats majeurs priorisés par gravité", "Principales hallazgos priorizados por severidad", "Principali evidenze prioritarizzate per gravità"],
    "First-time reviews & leadership visibility": ["Premières revues & visibilité dirigeante", "Primeras revisiones y visibilidad ejecutiva", "Prime verifiche e visibilità esecutiva"],
    "Best for:": ["Idéal pour :", "Ideal para:", "Ideale per:"],
    "Tier 02": ["Niveau 02", "Nivel 02", "Livello 02"],
    "Focused Sprint": ["Sprint Ciblé", "Sprint Enfocado", "Sprint Mirato"],
    "Advisory Sprint": ["Sprint de Conseil", "Sprint de Asesoría", "Sprint di Consulenza"],
    "A structured deep-dive delivering target-state blueprints, remediation sequences, and boardroom-ready decision materials.": [
      "Une analyse approfondie livrant des plans cibles, séquences de remédiation et supports prêts pour le comité.",
      "Un análisis profundo que entrega planos objetivo, planes de remediación y documentos ejecutivos.",
      "Un'analisi strutturata che consegna blueprint target, sequenze di remediation e materiali per il board."
    ],
    "Cybersecurity & governed-AI readiness review": ["Revue cybersécurité & maturité IA gouvernée", "Revisión de ciberseguridad e IA gobernada", "Revisione cybersicurezza e prontezza IA governata"],
    "System design & modernisation architecture plan": ["Plan d'architecture & modernisation système", "Plan de diseño y modernización de sistemas", "Piano di architettura e modernizzazione sistemi"],
    "Component-level UX & accessibility roadmap": ["Feuille de route UX & accessibilité par composant", "Hoja de ruta UX y accesibilidad por componente", "Roadmap UX e accessibilità a livello di componente"],
    "Launching, migrating, or auditing key platforms": ["Lancement, migration ou audit de plateformes clés", "Lanzamiento, migración o auditoría de plataformas", "Lancio, migrazione o audit di piattaforme chiave"],
    "Tier 03": ["Niveau 03", "Nivel 03", "Livello 03"],
    "Most Chosen": ["Plus Choisi", "Más Elegido", "Più Scelto"],
    "Embedded Partner": ["Partenaire Intégré", "Socio Integrado", "Partner Integrato"],
    "Hands-on advisory alongside your internal engineering, risk, and product teams to guide execution and verify every fix.": [
      "Accompagnement concret auprès de vos équipes ingénierie, risque et produit pour guider l'exécution et vérifier chaque correctif.",
      "Asesoría práctica junto a sus equipos de ingeniería, riesgos y producto para guiar la ejecución y verificar correcciones.",
      "Consulenza operativa accanto ai team di ingegneria, rischio e prodotto per guidare l'esecuzione e verificare ogni fix."
    ],
    "Architecture & security design-gate reviews": ["Revues de design-gate architecture & sécurité", "Revisiones de arquitectura y seguridad en gates", "Design-gate review di architettura e sicurezza"],
    "Repeat diagnostic comparisons (fixed vs. open)": ["Comparaisons répétées (corrigé vs ouvert)", "Comparaciones repetidas (resuelto vs abierto)", "Confronti diagnostici ripetuti (risolto vs aperto)"],
    "Executive checkpoints & vendor oversight": ["Points exécutifs & supervision prestataires", "Controles ejecutivos y supervisión de proveedores", "Checkpoint esecutivi e supervisione fornitori"],
    "Active transformations & multi-team delivery": ["Transformations actives & équipes multiples", "Transformaciones activas y múltiples equipos", "Trasformazioni attive e team multipli"],
    "Tier 04": ["Niveau 04", "Nivel 04", "Livello 04"],
    "Executive": ["Exécutif", "Ejecutivo", "Esecutivo"],
    "Strategic Retainer": ["Accompagnement Stratégique", "Retainer Estratégico", "Retainer Strategico"],
    "Continuous, confidential access to X, Y, and Z for board-level stewardship, governed-AI oversight, and long-term resilience.": [
      "Accès continu et confidentiel à X, Y et Z pour le pilotage conseil, la gouvernance IA et la résilience durable.",
      "Acceso continuo y confidencial a X, Y y Z para dirección ejecutiva, supervisión IA y resiliencia a largo plazo.",
      "Accesso continuo e riservato a X, Y e Z per governance esecutiva, supervisione IA e resilienza a lungo termine."
    ],
    "Dedicated cross-pillar advisory council (X, Y & Z)": ["Conseil dédié transversal (X, Y & Z)", "Consejo asesor transversal dedicado (X, Y y Z)", "Comitato consulenziale dedicato (X, Y e Z)"],
    "Proactive AI-era threat & posture governance": ["Gouvernance proactive des menaces ère IA", "Gobierno proactivo de amenazas en la era IA", "Governance proattiva minacce dell'era IA"],
    "Priority response for critical architectural decisions": ["Réponse prioritaire pour décisions critiques", "Respuesta prioritaria en decisiones críticas", "Risposta prioritaria per decisioni architetturali critiche"],
    "Regulated enterprises & multi-quarter programmes": ["Entreprises réglementées & programmes pluritrimestriels", "Empresas reguladas y programas extensos", "Imprese regolamentate e programmi pluriennali"],
    "Confidential Engagement": ["Engagement Confidentiel", "Colaboración Confidencial", "Incarico Riservato"],
    "Explore the right": ["Choisissez le bon", "Explore el nivel", "Esplora il livello"],
    "for your organisation": ["pour votre organisation", "para su organización", "per la tua organizzazione"],
    "tier": ["niveau", "adecuado", "giusto"],
    "Tell us where your priorities sit today — and we will recommend the lightest, highest-impact starting tier and arrange relevant customer references on request.": [
      "Partagez vos priorités actuelles — nous vous recommanderons le niveau de départ le plus pertinent et organiserons des références sur demande.",
      "Cuéntenos sus prioridades — recomendaremos el nivel inicial de mayor impacto y coordinaremos referencias bajo solicitud.",
      "Raccontaci le tue priorità — ti consiglieremo il livello iniziale più efficace e organizzeremo referenze su richiesta."
    ],
    "Schedule an Inquiry": ["Planifier un Échange", "Programar una Consulta", "Prenota un Confronto"],
    "Leadership & Expertise": ["Direction & Expertise", "Liderazgo y Experiencia", "Leadership ed Esperienza"],
    "The": ["L'", "El", "Il"],
    "Aurevant brings together specialist leadership across the three pillars essential to modern digital resilience: Cybersecurity, System Design, and Digital Experience.": [
      "Aurevant réunit une direction experte sur les trois piliers essentiels de la résilience numérique : Cybersécurité, Conception de Systèmes et Expérience Numérique.",
      "Aurevant reúne liderazgo especializado en los tres pilares esenciales de la resiliencia digital: Ciberseguridad, Diseño de Sistemas y Experiencia Digital.",
      "Aurevant riunisce una leadership specialistica sui tre pilastri della resilienza digitale: Cybersicurezza, Progettazione di Sistemi ed Esperienza Digitale."
    ],
    "Full identities and credentials for": ["L'identité complète et les références de", "Las identidades y credenciales completas de", "Identità e credenziali complete di"],
    "are shared directly with serious organisations genuinely evaluating an engagement.": [
      "sont partagées directement avec les organisations sérieuses envisageant une collaboration.",
      "se comparten directamente con organizaciones serias que evalúan un proyecto.",
      "vengono condivise direttamente con le organizzazioni serie che valutano un incarico."
    ],
    "Confidential Introductions:": ["Présentations Confidentielles :", "Presentaciones Confidenciales:", "Presentazioni Riservate:"],
    "X, Y, and Z": ["X, Y et Z", "X, Y y Z", "X, Y e Z"],
    "Management Team • Partner": ["Équipe de Direction • Associé", "Equipo Directivo • Socio", "Team Direttivo • Partner"],
    "Spearheads Aurevant’s cybersecurity, risk governance, and operational resilience practice—guiding organisations to protect critical assets, APIs, and customer trust with practical, balanced controls.": [
      "Dirige la pratique cybersécurité, gouvernance des risques et résilience opérationnelle — protégeant actifs critiques, API et confiance client par des contrôles équilibrés.",
      "Dirige la práctica de ciberseguridad, gobierno de riesgos y resiliencia — ayudando a proteger activos críticos, API y confianza mediante controles equilibrados.",
      "Guida la pratica di cybersicurezza, governance del rischio e resilienza — aiutando a proteggere asset critici, API e fiducia dei clienti."
    ],
    "Security architecture & risk governance": ["Architecture sécurité & gouvernance des risques", "Arquitectura de seguridad y gobierno de riesgos", "Architettura sicurezza e governance rischi"],
    "Application & API security posture": ["Posture de sécurité applicative & API", "Postura de seguridad aplicativa y API", "Sicurezza applicativa e API"],
    "Operational resilience & readiness": ["Résilience opérationnelle & préparation", "Resiliencia operativa y preparación", "Resilienza operativa e prontezza"],
    "Control frameworks & executive advisory": ["Cadres de contrôle & conseil exécutif", "Marcos de control y asesoría ejecutiva", "Framework di controllo e consulenza esecutiva"],
    "Protect & Govern": ["Protéger & Gouverner", "Proteger y Gobernar", "Proteggere e Governare"],
    "Focus Pillar:": ["Pilier Clé :", "Pilar Clave:", "Pilastro Chiave:"],
    "Leads enterprise architecture and scalable system design—transforming complex business requirements into reliable, modular, and future-ready technical blueprints built for long-term clarity.": [
      "Pilote l'architecture d'entreprise et la conception évolutive — transformant des besoins complexes en plans techniques fiables, modulaires et durables.",
      "Lidera arquitectura empresarial y diseño escalable — transformando requisitos complejos en planos técnicos confiables, modulares y duraderos.",
      "Guida architettura aziendale e progettazione scalabile — trasformando requisiti complessi in blueprint tecnici affidabili e modulari."
    ],
    "Enterprise & distributed systems": ["Systèmes d'entreprise & distribués", "Sistemas empresariales y distribuidos", "Sistemi aziendali e distribuiti"],
    "Cloud-native & API-first architecture": ["Architecture cloud-native & API-first", "Arquitectura cloud-native y API-first", "Architettura cloud-native e API-first"],
    "Core platform modernisation strategies": ["Stratégies de modernisation de plateformes", "Estrategias de modernización de plataformas", "Strategie di modernizzazione piattaforme"],
    "Scalability, reliability & design reviews": ["Évolutivité, fiabilité & revues de design", "Escalabilidad, fiabilidad y revisiones de diseño", "Scalabilità, affidabilità e design review"],
    "Architect & Scale": ["Concevoir & Passer à l'Échelle", "Diseñar y Escalar", "Progettare e Scalare"],
    "Directs Aurevant’s digital experience, accessibility, and web-quality advisory—ensuring every user journey is intuitive, fast, inclusive, and grounded in measurable diagnostic insight.": [
      "Dirige le conseil en expérience numérique, accessibilité et qualité web — garantissant des parcours intuitifs, rapides, inclusifs et mesurés.",
      "Dirige asesoría en experiencia digital, accesibilidad y calidad web — garantizando recorridos intuitivos, rápidos, inclusivos y medibles.",
      "Guida la consulenza su esperienza digitale, accessibilità e qualità web — garantendo percorsi intuitivi, veloci, inclusivi e misurabili."
    ],
    "UX strategy & digital journey design": ["Stratégie UX & parcours numériques", "Estrategia UX y recorridos digitales", "Strategia UX e percorsi digitali"],
    "Web accessibility & quality standards": ["Accessibilité web & standards qualité", "Accesibilidad web y estándares de calidad", "Accessibilità web e standard qualità"],
    "Performance & usability diagnostics": ["Diagnostics performance & ergonomie", "Diagnósticos de rendimiento y usabilidad", "Diagnostica performance e usabilità"],
    "Executive audit & experience reporting": ["Audit exécutif & reporting d'expérience", "Auditoría ejecutiva e informes de experiencia", "Audit esecutivo e report di esperienza"],
    "Elevate & Engage": ["Élever & Engager", "Elevar y Conectar", "Elevare e Coinvolgere"],
    "Why Trust Discreet Leadership": ["Pourquoi Faire Confiance à une Direction Discrète", "Por Qué Confiar en un Liderazgo Discreto", "Perché Fidarsi di una Leadership Riservata"],
    "When so much in business runs": ["Quand tant de décisions se prennent", "Cuando tanto en los negocios ocurre", "Quando tanto nel business avviene"],
    ", evidence earns trust — not publicity.": [", la preuve inspire confiance — pas la publicité.", ", la evidencia genera confianza — no la publicidad.", ", le evidenze creano fiducia — non la pubblicità."],
    "blindly": ["à l'aveugle", "a ciegas", "alla cieca"],
    "Most organisations spend heavily on tools, agencies, and platforms without clear visibility into where security exposures, architectural fragility, or silent UX losses actually hide. At Aurevant, we let our diagnostics and judgement speak first — and reserve full leadership introductions for serious prospective partners.": [
      "La plupart des organisations investissent lourdement sans voir clairement où se cachent failles de sécurité, fragilités architecturales ou pertes UX silencieuses. Chez Aurevant, nos diagnostics parlent d'abord — les présentations complètes sont réservées aux partenaires sérieux.",
      "La mayoría de las organizaciones invierten mucho sin ver claramente dónde se ocultan fallas de seguridad, fragilidad arquitectónica o pérdidas de UX. En Aurevant, el diagnóstico habla primero — las presentaciones formales se reservan a clientes serios.",
      "Molte organizzazioni investono molto senza vedere dove si nascondano rischi di sicurezza, fragilità architetturali o perdite UX. In Aurevant parlano prima le diagnostiche — le presentazioni complete sono riservate a partner seri."
    ],
    "01 / The Blind Spot": ["01 / L'Angle Mort", "01 / El Punto Ciego", "01 / Il Punto Cieco"],
    "Hidden Risk Costs More Than Audits": ["Le Risque Caché Coûte Plus Cher qu'un Audit", "El Riesgo Oculto Cuesta Más que Auditar", "Il Rischio Nascosto Costa Più di un Audit"],
    "Teams routinely ship features, renew vendors, and run campaigns on assumptions. Independent eyes across security, systems, and experience expose costly blind spots early.": [
      "Les équipes livrent et renouvellent souvent sur des hypothèses. Un regard indépendant révèle tôt les angles morts coûteux.",
      "Los equipos lanzan y renuevan basándose en supuestos. Una mirada independiente detecta puntos ciegos costosos a tiempo.",
      "I team rilasciano e rinnovano spesso su ipotesi. Un occhio indipendente rivela presto punti ciechi costosi."
    ],
    "02 / Proof Before Names": ["02 / La Preuve Avant le Nom", "02 / Evidencia Antes que Nombres", "02 / Prove Prima dei Nomi"],
    "Judge the Rigour Directly": ["Jugez la Rigueur Directement", "Juzgue el Rigor Directamente", "Giudica il Rigore Direttamente"],
    "Every finding we deliver is structured, reproducible, and verifiable — whether it is a security gap, system bottleneck, or broken user journey. You never have to take claims on faith.": [
      "Chaque constat livré est structuré, reproductible et vérifiable. Vous n'avez jamais à croire une promesse sur parole.",
      "Cada hallazgo es estructurado, reproducible y verificable. Nunca tendrá que aceptar afirmaciones sin prueba.",
      "Ogni evidenza è strutturata, riproducibile e verificabile. Non dovrai mai fidarti alla cieca."
    ],
    "03 / Private by Design": ["03 / Discret par Choix", "03 / Privacidad por Diseño", "03 / Riservati per Scelta"],
    "Identities Shared With Serious Inquiries": ["Identités Partagées pour Demandes Sérieuses", "Identidades Compartidas con Interés Serio", "Identità Condivise per Richieste Serie"],
    "We intentionally avoid public fanfare. Full names, credentials, and track records for": [
      "Nous évitons volontairement l'effet d'annonce. Noms complets, références et parcours de",
      "Evitamos intencionalmente el ruido público. Nombres completos, credenciales y trayectoria de",
      "Evitiamo volutamente la pubblicità. Nomi completi, credenziali ed esperienza di"
    ],
    "are revealed privately to organisations genuinely seeking our services.": [
      "sont révélés en privé aux organisations recherchant réellement nos services.",
      "se revelan en privado a organizaciones que realmente buscan nuestros servicios.",
      "sono rivelati in privato alle organizzazioni realmente interessate ai nostri servizi."
    ],
    "Request a Confidential Introduction →": ["Demander une Présentation Confidentielle →", "Solicitar Presentación Confidencial →", "Richiedi Presentazione Riservata →"],
    "Our Operating Ethos": ["Notre Éthique", "Nuestra Filosofía", "Il Nostro Approccio"],
    "Why our three disciplines work": ["Pourquoi nos trois disciplines fonctionnent", "Por qué nuestras tres disciplinas funcionan", "Perché le nostre tre discipline funzionano"],
    "better together": ["mieux ensemble", "mejor juntas", "meglio insieme"],
    "Security without usability gets bypassed. Architecture without governance accumulates risk. Experience without resilient foundations breaks under scale.": [
      "Une sécurité sans ergonomie est contournée. Une architecture sans gouvernance accumule les risques. Une expérience sans fondation solide cède sous la charge.",
      "La seguridad sin usabilidad se evita. La arquitectura sin gobierno acumula riesgo. La experiencia sin bases sólidas se rompe al escalar.",
      "La sicurezza senza usabilità viene aggirata. L'architettura senza governance accumula rischi. L'esperienza senza basi solide cede sotto carico."
    ],
    "Principle 01": ["Principe 01", "Principio 01", "Principio 01"],
    "Balance & Governance": ["Équilibre & Gouvernance", "Equilibrio y Gobierno", "Equilibrio e Governance"],
    "We apply technology and security controls with proportionality—protecting business, customer, and societal trust.": [
      "Nous appliquons la technologie et les contrôles avec proportionnalité — protégeant entreprise, clients et confiance sociétale.",
      "Aplicamos tecnología y controles con proporcionalidad — protegiendo el negocio, a los clientes y la confianza social.",
      "Applichiamo tecnologia e controlli con proporzionalità — proteggendo business, clienti e fiducia sociale."
    ],
    "Principle 02": ["Principe 02", "Principio 02", "Principio 02"],
    "Architectural Clarity": ["Clarté Architecturale", "Claridad Arquitectónica", "Chiarezza Architetturale"],
    "We favour clean, documented, maintainable designs that empower internal teams long after the engagement concludes.": [
      "Nous privilégions des conceptions propres, documentées et maintenables qui rendent vos équipes autonomes durablement.",
      "Priorizamos diseños limpios, documentados y mantenibles que empoderan a sus equipos internos a largo plazo.",
      "Privilegiamo design puliti, documentati e manutenibili che rafforzano i team interni anche dopo il progetto."
    ],
    "Principle 03": ["Principe 03", "Principio 03", "Principio 03"],
    "Evidence Over Opinion": ["Les Preuves Avant l'Opinion", "Evidencia Sobre Opinión", "Evidenze Prima delle Opinioni"],
    "Every recommendation is anchored in transparent findings, explicit scope, and clear verification criteria.": [
      "Chaque recommandation repose sur des constats transparents, un périmètre explicite et des critères de vérification clairs.",
      "Cada recomendación se sustenta en hallazgos transparentes, alcance explícito y criterios claros de verificación.",
      "Ogni raccomandazione poggia su riscontri trasparenti, perimetro chiaro e criteri oggettivi di verifica."
    ],
    "Get In Touch": ["Nous Contacter", "Contáctenos", "Contattaci"],
    "Want to know more": ["En savoir plus", "¿Desea saber más", "Vuoi saperne di più"],
    "about us": ["sur nous", "sobre nosotros", "su di noi"],
    "Connect directly with our leadership team to learn more about Aurevant, request our capabilities brief, or explore an advisory conversation.": [
      "Échangez directement avec notre direction pour en savoir plus sur Aurevant, demander notre brochure ou explorer un accompagnement.",
      "Conéctese directamente con nuestro equipo directivo para conocer más sobre Aurevant o iniciar una conversación de asesoría.",
      "Entra in contatto diretto con la nostra direzione per conoscere Aurevant o avviare un confronto consulenziale."
    ],
    "Connect With Aurevant": ["Contacter Aurevant", "Conectar con Aurevant", "Contatta Aurevant"],
    "Let’s start a": ["Engageons une", "Iniciemos una", "Avviamo una"],
    "conversation": ["conversation", "conversación", "conversazione"],
    "Want to know more about us, explore a cybersecurity or system design review, or request an Aurevant Website Analyzer report? Reach out directly by email.": [
      "Vous souhaitez en savoir plus, envisager une revue cybersécurité ou architecture, ou demander un rapport Website Analyzer ? Écrivez-nous directement.",
      "¿Desea conocernos mejor, explorar una revisión de ciberseguridad o arquitectura, o solicitar un informe Website Analyzer? Escríbanos directamente.",
      "Vuoi conoscerci meglio, valutare una revisione di cybersicurezza o architettura, o richiedere un report Website Analyzer? Scrivici direttamente."
    ],
    "Direct Inquiries": ["Demandes Directes", "Consultas Directas", "Richieste Dirette"],
    "Write to our team": ["Écrire à notre équipe", "Escriba a nuestro equipo", "Scrivi al nostro team"],
    "For general inquiries, advisory discussions, partnership opportunities, or to learn more about our management team:": [
      "Pour toute demande générale, conseil, partenariat ou pour en savoir plus sur notre équipe de direction :",
      "Para consultas generales, asesoría, alianzas o para conocer más sobre nuestro equipo directivo:",
      "Per richieste generali, consulenze, partnership o per conoscere meglio il nostro team direttivo:"
    ],
    "Open Email Client": ["Ouvrir la Messagerie", "Abrir Cliente de Correo", "Apri Client E-mail"],
    "Copy Email": ["Copier l'E-mail", "Copiar Correo", "Copia E-mail"],
    "Direct Routing": ["Orientation Directe", "Enrutamiento Directo", "Indirizzamento Diretto"],
    "Which specialist can help?": ["Quel spécialiste peut vous aider ?", "¿Qué especialista puede ayudarle?", "Quale specialista può aiutarti?"],
    "Posture reviews, API security, risk & resilience": ["Revues de posture, sécurité API, risques & résilience", "Postura, seguridad de API, riesgo y resiliencia", "Postura, sicurezza API, rischi e resilienza"],
    "X — Cybersecurity:": ["X — Cybersécurité :", "X — Ciberseguridad:", "X — Cybersicurezza:"],
    "Architecture blueprints, migrations & scalability": ["Plans d'architecture, migrations & évolutivité", "Planos de arquitectura, migraciones y escalabilidad", "Blueprint architetturali, migrazioni e scalabilità"],
    "Y — System Design:": ["Y — Conception de Systèmes :", "Y — Diseño de Sistemas:", "Y — Progettazione di Sistemi:"],
    "Website audits, accessibility & UX quality": ["Audits web, accessibilité & qualité UX", "Auditorías web, accesibilidad y calidad UX", "Audit web, accessibilità e qualità UX"],
    "Z — Digital Experience:": ["Z — Expérience Numérique :", "Z — Experiencia Digital:", "Z — Esperienza Digitale:"],
    "Quick Message": ["Message Rapide", "Mensaje Rápido", "Messaggio Rapido"],
    "Send an inquiry": ["Envoyer une demande", "Enviar una consulta", "Invia una richiesta"],
    "Your Name": ["Votre Nom", "Su Nombre", "Il Tuo Nome"],
    "Your Email": ["Votre E-mail", "Su Correo", "La Tua E-mail"],
    "Area of Interest": ["Domaine d'Intérêt", "Área de Interés", "Area di Interesse"],
    "General Inquiry / About Us": ["Demande Générale / À Propos", "Consulta General / Sobre Nosotros", "Richiesta Generale / Chi Siamo"],
    "Cybersecurity — Practice Lead X": ["Cybersécurité — Responsable X", "Ciberseguridad — Líder X", "Cybersicurezza — Responsabile X"],
    "System Design — Practice Lead Y": ["Conception de Systèmes — Responsable Y", "Diseño de Sistemas — Líder Y", "Progettazione di Sistemi — Responsabile Y"],
    "Digital Experience — Practice Lead Z": ["Expérience Numérique — Responsable Z", "Experiencia Digital — Líder Z", "Esperienza Digitale — Responsabile Z"],
    "Website Analyzer Audit Report": ["Rapport d'Audit Website Analyzer", "Informe Website Analyzer", "Report di Audit Website Analyzer"],
    "How can we help?": ["Comment pouvons-nous vous aider ?", "¿Cómo podemos ayudarle?", "Come possiamo aiutarti?"],
    "Compose Email to Aurevant →": ["Rédiger un E-mail à Aurevant →", "Redactar Correo para Aurevant →", "Scrivi E-mail ad Aurevant →"],
    "Submitting opens your default email app pre-filled with your message to": [
      "L'envoi ouvre votre messagerie par défaut préremplie avec votre message à",
      "Al enviar se abrirá su cliente de correo prellenado con su mensaje para",
      "L'invio apre il client e-mail precompilato con il messaggio destinato a"
    ],
    // Validation messages
    "Maturity & Value": ["Maturité & Valeur", "Madurez y Valor", "Maturità e Valore"],
    "Progression Architecture": ["Architecture de Progression", "Arquitectura de Progresión", "Architettura di Progressione"],
    "◆ Closed-Loop Delivery Architecture": ["◆ Architecture de Livraison en Boucle Fermée", "◆ Arquitectura de Entrega en Bucle Cerrado", "◆ Architettura di Delivery a Ciclo Chiuso"],
    "Client Speak": ["Paroles de Clients", "Voz de los Clientes", "La Voce dei Clienti"],
    "Candid feedback from": ["Retours authentiques de", "Opiniones sinceras de", "Feedback autentici di"],
    "executive leaders": ["dirigeants exécutifs", "líderes ejecutivos", "leader esecutivi"],
    "Post-engagement perspectives across regulated banking, higher education, pharmaceuticals, retail, and industrial enterprises — anonymised to honour client confidentiality.": [
      "Témoignages post-mission dans la banque réglementée, l'enseignement supérieur, la pharmacie, le commerce et l'industrie — anonymisés par respect de confidentialité.",
      "Perspectivas tras cada proyecto en banca regulada, educación superior, farmacéutica, retail e industria — anonimizadas para proteger la confidencialidad.",
      "Prospettive post-incarico in banca regolamentata, università, farmaceutica, retail e industria — rese anonime per tutelare la riservatezza."
    ],
    "Average Rating": ["Note Moyenne", "Calificación Promedio", "Valutazione Media"],
    "Identities are withheld publicly; direct customer references are arranged on request.": [
      "Les identités restent privées publiquement ; des références directes sont organisées sur demande.",
      "Las identidades no se publican; las referencias directas se coordinan bajo solicitud.",
      "Le identità restano riservate pubblicamente; le referenze dirette sono organizzate su richiesta."
    ],
    "NDA-Protected Reviews": ["Avis Protégés par NDA", "Reseñas Protegidas por NDA", "Recensioni Protette da NDA"],
    "Tier 03 • Security": ["Niveau 03 • Sécurité", "Nivel 03 • Seguridad", "Livello 03 • Sicurezza"],
    "“Our vendors had signed off on our payment APIs twice. Aurevant’s review caught three authorisation gaps and a brittle fallback path in the first week. No drama, no fear-mongering — just crisp evidence our engineers actually respected.”": [
      "« Nos prestataires avaient validé nos API de paiement deux fois. La revue d'Aurevant a détecté trois failles d'autorisation et un mécanisme de repli fragile dès la première semaine. Sans dramatisation — des preuves claires respectées par nos ingénieurs. »",
      "« Nuestros proveedores habían aprobado nuestras API de pago dos veces. La revisión de Aurevant detectó tres brechas de autorización y una ruta de respaldo frágil en la primera semana. Sin exageraciones, solo evidencia clara. »",
      "« I nostri fornitori avevano approvato le API di pagamento due volte. La revisione di Aurevant ha trovato tre lacune di autorizzazione e un fallback fragile nella prima settimana. Nessun allarmismo, solo prove chiare. »"
    ],
    "Outcome: API risk items closed in 4 weeks": ["Résultat : risques API clos en 4 semaines", "Resultado: riesgos API cerrados en 4 semanas", "Risultato: rischi API chiusi in 4 settimane"],
    "Payments & Retail Banking • Southeast Asia": ["Paiements & Banque de Détail • Asie du Sud-Est", "Pagos y Banca Minorista • Sudeste Asiático", "Pagamenti e Retail Banking • Sud-Est Asiatico"],
    "Tier 02 • Digital Exp.": ["Niveau 02 • Exp. Num.", "Nivel 02 • Exp. Digital", "Livello 02 • Exp. Digitale"],
    "“To be honest, some findings were uncomfortable for our incumbent web agency, and scoping took one extra call than planned. Worth it — we fixed 40+ accessibility issues and cut drop-offs on our student admissions portal before peak intake.”": [
      "« Franchement, certains constats étaient inconfortables pour notre agence web et le cadrage a nécessité un appel supplémentaire. Cela en valait la peine : 40+ problèmes d'accessibilité corrigés et moins d'abandons sur notre portail d'admission. »",
      "« Siendo honestos, algunos hallazgos incomodaron a nuestra agencia web y el alcance requirió una llamada extra. Valió la pena: corregimos más de 40 problemas de accesibilidad antes del pico de admisiones. »",
      "« A dire il vero, alcuni rilievi sono stati scomodi per la nostra web agency e la definizione ha richiesto una chiamata in più. Ne è valsa la pena: oltre 40 problemi di accessibilità risolti prima delle iscrizioni. »"
    ],
    "Outcome: Admissions accessibility overhaul": ["Résultat : refonte accessibilité admissions", "Resultado: mejora de accesibilidad en admisiones", "Risultato: adeguamento accessibilità ammissioni"],
    "Higher Education Group • Europe": ["Groupe d'Enseignement Supérieur • Europe", "Grupo de Educación Superior • Europa", "Gruppo Universitario • Europa"],
    "Tier 04 • Retainer": ["Niveau 04 • Stratégique", "Nivel 04 • Retainer", "Livello 04 • Retainer"],
    "“Having security, system architecture, and UX under one discreet advisory group saved us months of finger-pointing between three separate firms. Quiet, sharp, and straight to the point during board reviews.”": [
      "« Réunir sécurité, architecture système et UX au sein d'un seul cabinet discret nous a évité des mois de renvois de responsabilité entre trois prestataires. Sobre, précis et efficace devant le conseil. »",
      "« Tener seguridad, arquitectura y UX bajo un solo grupo asesor discreto nos ahorró meses de culpas entre tres proveedores. Claro, preciso y directo en las revisiones de directorio. »",
      "« Avere sicurezza, architettura e UX sotto un unico gruppo discreto ci ha risparmiato mesi di rimpalli tra tre società diverse. Precisi ed essenziali davanti al consiglio. »"
    ],
    "Outcome: Multi-quarter board governance": ["Résultat : gouvernance conseil pluritrimestrielle", "Resultado: gobierno ejecutivo continuo", "Risultato: governance board continuativa"],
    "Pharmaceutical Enterprise • North America": ["Entreprise Pharmaceutique • Amérique du Nord", "Empresa Farmacéutica • Norteamérica", "Azienda Farmaceutica • Nord America"],
    "Tier 01 • Diagnostic": ["Niveau 01 • Diagnostic", "Nivel 01 • Diagnóstico", "Livello 01 • Diagnostica"],
    "“We started with the Website Analyzer brief mostly out of curiosity. It flagged broken promo links and mobile layout glitches our QA missed ahead of a seasonal launch. Probably the fastest return on any advisory fee we spent this year.”": [
      "« Nous avons commencé par la synthèse Website Analyzer par curiosité. Elle a détecté des liens promo brisés et défauts mobiles manqués par notre QA avant un lancement clé. Notre meilleur retour sur investissement conseil de l'année. »",
      "« Empezamos con el informe Website Analyzer por curiosidad. Detectó enlaces promocionales rotos y fallos móviles que QA no vio antes del lanzamiento. Probablemente el retorno más rápido del año. »",
      "« Siamo partiti dal brief Website Analyzer per curiosità. Ha rilevato link promozionali rotti ed errori mobile sfuggiti al QA prima del lancio. Probabilmente il ritorno più rapido dell'anno. »"
    ],
    "Outcome: Pre-launch checkout & link fixes": ["Résultat : correctifs tunnel & liens pré-lancement", "Resultado: correcciones de checkout y enlaces", "Risultato: correzioni checkout e link pre-lancio"],
    "Chief Technology Officer": ["Directeur Technique (CTO)", "Director de Tecnología (CTO)", "Chief Technology Officer"],
    "Multi-Brand E-Commerce • Middle East": ["E-Commerce Multi-Marques • Moyen-Orient", "E-Commerce Multimarcas • Medio Oriente", "E-Commerce Multimarchio • Medio Oriente"],
    "Tier 02 • AI Security": ["Niveau 02 • Sécurité IA", "Nivel 02 • Seguridad IA", "Livello 02 • Sicurezza IA"],
    "“Instead of telling us to ban AI tools outright, they built proportionate guardrails so our fraud and triage teams could move faster without exposing customer data. Very grounded, practical thinking.”": [
      "« Au lieu d'interdire l'IA, ils ont posé des garde-fous proportionnés permettant à nos équipes fraude d'avancer vite sans exposer les données clients. Une approche très pragmatique. »",
      "« En lugar de prohibir la IA, crearon controles proporcionales para que nuestros equipos de fraude avanzaran sin exponer datos. Un enfoque muy práctico y realista. »",
      "« Invece di vietare l'IA, hanno definito guardrail proporzionati per accelerare i team antifrode senza esporre i dati dei clienti. Un approccio molto concreto. »"
    ],
    "Outcome: Governed-AI control playbook": ["Résultat : guide de contrôle IA gouvernée", "Resultado: guía de controles IA gobernada", "Risultato: playbook di controllo IA governata"],
    "Head of Information Security": ["Responsable Sécurité de l'Information", "Responsable de Seguridad de la Información", "Responsabile Sicurezza Informatica"],
    "Regional Financial Institution • UK": ["Institution Financière Régionale • Royaume-Uni", "Institución Financiera Regional • Reino Unido", "Istituto Finanziario Regionale • Regno Unito"],
    "Tier 03 • System Design": ["Niveau 03 • Systèmes", "Nivel 03 • Sistemas", "Livello 03 • Sistemi"],
    "“Our legacy ERP integration felt unfixable. Their blueprint broke it into manageable phases our internal devs could actually ship. Only minor wish: more frequent written summaries early on, which they immediately added.”": [
      "« L'intégration de notre ERP historique semblait impossible. Leur plan l'a découpée en phases livrables par nos développeurs. Seul souhait : des synthèses écrites plus fréquentes au début, ajoutées aussitôt. »",
      "« La integración de nuestro ERP parecía imposible. Su diseño la dividió en fases manejables para nuestro equipo. Único detalle: más resúmenes escritos al inicio, y los agregaron de inmediato. »",
      "« L'integrazione del nostro ERP sembrava irrisolvibile. Il loro piano l'ha divisa in fasi gestibili dal nostro team. Unica nota: più sintesi scritte iniziali, subito introdotte. »"
    ],
    "Outcome: Phased API modernisation plan": ["Résultat : plan de modernisation API par phases", "Resultado: plan gradual de modernización API", "Risultato: piano di modernizzazione API a fasi"],
    "VP, Enterprise Platforms": ["VP Plateformes d'Entreprise", "VP de Plataformas Empresariales", "VP Piattaforme Aziendali"],
    "Industrial Manufacturing • APAC": ["Industrie Manufacturière • APAC", "Manufactura Industrial • APAC", "Manifattura Industriale • APAC"],
    "Start with a sharp, bounded diagnostic — or climb seamlessly into ongoing strategic stewardship across Cybersecurity (X), System Design (Y), and Digital Experience (Z).": [
      "Démarrez par un diagnostic ciblé — ou évoluez naturellement vers un pilotage stratégique continu couvrant Cybersécurité (X), Conception de Systèmes (Y) et Expérience Numérique (Z).",
      "Comience con un diagnóstico preciso — o avance hacia una dirección estratégica continua en Ciberseguridad (X), Diseño de Sistemas (Y) y Experiencia Digital (Z).",
      "Inizia con una diagnostica mirata — oppure passa a una guida strategica continua su Cybersicurezza (X), Progettazione di Sistemi (Y) ed Esperienza Digitale (Z)."
    ],
    "Hands-on architecture, security, and repeat-scan verification alongside your delivery teams.": [
      "Revue d'architecture, sécurité et vérifications répétées aux côtés de vos équipes de livraison.",
      "Revisión de arquitectura, seguridad y escaneos repetidos junto a sus equipos de entrega.",
      "Revisioni architetturali, sicurezza e verifiche diagnostiche ripetute accanto ai tuoi team di delivery."
    ],
    "Fast, independent baseline identifying high-priority blind spots before major spend.": [
      "Base indépendante rapide révélant les angles morts prioritaires avant tout investissement majeur.",
      "Base independiente y rápida que identifica puntos ciegos antes de grandes inversiones.",
      "Baseline rapida e indipendente per individuare criticità prioritarie prima di grandi investimenti."
    ],
    "Focused deep-dive delivering blueprints, remediation sequences, and board materials.": [
      "Analyse approfondie livrant plans cibles, priorités de remédiation et supports exécutifs.",
      "Análisis profundo que entrega planos objetivo, secuencia de remediación y documentación ejecutiva.",
      "Analisi approfondita con blueprint target, sequenze di remediation e materiali per il board."
    ],
    "Continuous confidential access to X, Y, and Z for board-level stewardship and governed AI.": [
      "Accès continu et confidentiel à X, Y et Z pour le pilotage conseil et l'IA gouvernée.",
      "Acceso continuo y confidencial a X, Y y Z para dirección ejecutiva e IA gobernada.",
      "Accesso continuo e riservato a X, Y e Z per governance esecutiva e IA governata."
    ],
    "Click any bar or tab above to inspect scope mix ↓": [
      "Cliquez sur une barre ou un onglet pour voir la répartition ↓",
      "Haga clic en una barra o pestaña para ver el alcance ↓",
      "Clicca una barra o scheda per vedere il mix ↓"
    ],
    "Swipe diagram →": ["Glisser le schéma →", "Deslizar diagrama →", "Scorri il diagramma →"],
    "Tier 01 — Rapid Diagnostic:": ["Niveau 01 — Diagnostic Rapide :", "Nivel 01 — Diagnóstico Rápido:", "Livello 01 — Diagnostica Rapida:"],
    "Tier 02 — Advisory Sprint:": ["Niveau 02 — Sprint de Conseil :", "Nivel 02 — Sprint de Asesoría:", "Livello 02 — Sprint di Consulenza:"],
    "Tier 03 — Embedded Partner:": ["Niveau 03 — Partenaire Intégré :", "Nivel 03 — Socio Integrado:", "Livello 03 — Partner Integrato:"],
    "Tier 04 — Strategic Retainer:": ["Niveau 04 — Accompagnement Stratégique :", "Nivel 04 — Retainer Estratégico:", "Livello 04 — Retainer Strategico:"],
    "Cybersecurity (X)": ["Cybersécurité (X)", "Ciberseguridad (X)", "Cybersicurezza (X)"],
    "System Design (Y)": ["Systèmes (Y)", "Sistemas (Y)", "Sistemi (Y)"],
    "Digital Exp. (Z)": ["Exp. Num. (Z)", "Exp. Digital (Z)", "Exp. Digitale (Z)"],
    "Please enter your full name.": ["Veuillez saisir votre nom complet.", "Por favor ingrese su nombre completo.", "Inserisci il tuo nome completo."],
    "Please enter at least 2 characters.": ["Veuillez saisir au moins 2 caractères.", "Por favor ingrese al menos 2 caracteres.", "Inserisci almeno 2 caratteri."],
    "Please enter your email address.": ["Veuillez saisir votre adresse e-mail.", "Por favor ingrese su correo electrónico.", "Inserisci il tuo indirizzo e-mail."],
    "Please enter a valid email address (e.g., name@company.com).": ["Veuillez saisir une adresse e-mail valide (ex. nom@entreprise.com).", "Ingrese un correo válido (ej. nombre@empresa.com).", "Inserisci un indirizzo e-mail valido (es. nome@azienda.it)."],
    "Please share a brief note about your inquiry.": ["Veuillez ajouter une brève note concernant votre demande.", "Incluya una breve nota sobre su consulta.", "Aggiungi una breve nota sulla tua richiesta."],
    "Please include a short sentence so we can route your inquiry.": ["Veuillez rédiger une courte phrase afin d'orienter votre demande.", "Incluya una frase breve para dirigir su consulta.", "Inserisci una breve frase per indirizzare la richiesta."],
    "Please review the highlighted field below before submitting.": ["Veuillez vérifier le champ surligné ci-dessous avant d'envoyer.", "Revise el campo resaltado antes de enviar.", "Controlla il campo evidenziato prima di inviare."],
    "Ready — opening your email client with your pre-filled inquiry.": ["Prêt — ouverture de votre messagerie avec votre message prérempli.", "Listo — abriendo su correo con la consulta prellenada.", "Pronto — apertura del client e-mail con la richiesta precompilata."]
  };

  const PLACEHOLDERS = {
    "Jane Doe": ["Camille Laurent", "Elena García", "Giulia Rossi"],
    "you@company.com": ["vous@entreprise.com", "usted@empresa.com", "tu@azienda.it"],
    "Share a brief note about your goals or questions…": [
      "Décrivez brièvement vos objectifs ou questions…",
      "Comparta una breve nota sobre sus objetivos o preguntas…",
      "Condividi una breve nota sui tuoi obiettivi o domande…"
    ]
  };

  const IDX = { fr: 0, es: 1, it: 2 };
  const textNodeMap = new WeakMap();

  function collectTextNodes() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const tag = node.parentElement && node.parentElement.tagName;
        if (!tag || ['SCRIPT', 'STYLE', 'SVG', 'PATH', 'RECT', 'CIRCLE'].includes(tag)) return NodeFilter.FILTER_REJECT;
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    let current;
    while ((current = walker.nextNode())) {
      if (!textNodeMap.has(current)) {
        textNodeMap.set(current, current.nodeValue);
      }
      nodes.push(current);
    }
    return nodes;
  }

  function applyLang(lang) {
    const chosen = IDX[lang] !== undefined ? lang : 'en';
    document.documentElement.lang = chosen;

    const nodes = collectTextNodes();
    nodes.forEach((node) => {
      const orig = textNodeMap.get(node);
      if (chosen === 'en') {
        node.nodeValue = orig;
        return;
      }
      const trimmed = orig.replace(/\s+/g, ' ').trim();
      const entry = DICT[trimmed];
      if (entry) {
        const lead = orig.match(/^\s*/)[0];
        const trail = orig.match(/\s*$/)[0];
        node.nodeValue = lead + entry[IDX[chosen]] + trail;
      }
    });

    // Placeholders
    document.querySelectorAll('[placeholder]').forEach((el) => {
      if (!el.dataset.origPlaceholder) el.dataset.origPlaceholder = el.placeholder;
      const origP = el.dataset.origPlaceholder;
      if (chosen === 'en') {
        el.placeholder = origP;
      } else if (PLACEHOLDERS[origP]) {
        el.placeholder = PLACEHOLDERS[origP][IDX[chosen]];
      }
    });

    // Translate any active validation banner/errors dynamically
    document.querySelectorAll('.field-error, #form-alert').forEach((el) => {
      const txt = el.textContent.trim();
      if (chosen !== 'en' && DICT[txt]) el.textContent = DICT[txt][IDX[chosen]];
    });

    const select = document.getElementById('lang-select');
    if (select && select.value !== chosen) select.value = chosen;

    try {
      localStorage.setItem(STORAGE_KEY, chosen);
    } catch {
      // Ignore storage restrictions
    }
  }

  // Expose helper for dynamic validation/toast strings
  window.aurevantT = (enText) => {
    const lang = document.documentElement.lang || 'en';
    if (lang === 'en' || IDX[lang] === undefined) return enText;
    return (DICT[enText] && DICT[enText][IDX[lang]]) || enText;
  };

  function init() {
    let saved = 'en';
    try {
      saved = localStorage.getItem(STORAGE_KEY) || 'en';
    } catch {
      saved = 'en';
    }

    const select = document.getElementById('lang-select');
    if (select) {
      select.value = IDX[saved] !== undefined ? saved : 'en';
      select.addEventListener('change', (e) => applyLang(e.target.value));
    }

    if (saved !== 'en' && IDX[saved] !== undefined) {
      applyLang(saved);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
