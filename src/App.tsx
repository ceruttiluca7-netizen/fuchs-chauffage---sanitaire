import React, { useEffect, useState, useRef } from 'react';
import { 
  Menu, X, Phone, CheckCircle, Droplet, Flame, Wrench, 
  Shield, Star, ChevronDown, ArrowRight, Clock, Banknote, Ruler,
  Quote, MapPin, Award, Check
} from 'lucide-react';

const useScrollReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Flame className={`w-8 h-8 ${scrolled ? 'text-brand-600' : 'text-brand-500'}`} />
          <span className={`font-heading font-bold text-xl tracking-tight ${scrolled ? 'text-navy-900' : 'text-white'}`}>
            Fuchs <span className={scrolled ? 'text-brand-600' : 'text-brand-400'}>Chauffage</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {['Services', 'Réalisations', 'Processus', 'Avis', 'FAQ'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className={`text-sm font-medium transition-colors hover:text-brand-500 ${scrolled ? 'text-navy-800' : 'text-white/90'}`}>
              {item}
            </a>
          ))}
          <a href="#contact" className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-2.5 rounded-lg font-medium transition-all transform hover:scale-105 shadow-lg shadow-brand-500/30 flex items-center gap-2">
            <Phone className="w-4 h-4" />
            Devis Gratuit
          </a>
        </div>

        <button className="md:hidden text-2xl" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className={scrolled ? 'text-navy-900' : 'text-white'} /> : <Menu className={scrolled ? 'text-navy-900' : 'text-white'} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-4 flex flex-col gap-4">
          {['Services', 'Réalisations', 'Processus', 'Avis', 'FAQ'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="text-navy-800 font-medium py-2 border-b border-gray-50">
              {item}
            </a>
          ))}
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="bg-brand-600 text-white px-4 py-3 rounded-lg font-medium text-center flex items-center justify-center gap-2 mt-2">
            <Phone className="w-4 h-4" />
            Demander un devis
          </a>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1920" 
          alt="Artisan chauffagiste au travail" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-navy-950/80 bg-gradient-to-r from-navy-950/95 to-navy-900/70"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6 backdrop-blur-sm">
            <MapPin className="w-4 h-4 text-brand-500" />
            Intervention rapide à Sélestat et environs
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white leading-tight mb-6">
            Votre confort thermique et sanitaire, <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">sans compromis.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
            Confiez l'installation et l'entretien de vos pompes à chaleur, chaudières et salles de bain à un artisan local reconnu pour sa rigueur et sa réactivité.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a href="#contact" className="btn-pulse bg-brand-600 hover:bg-brand-500 text-white px-8 py-4 rounded-xl font-medium text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-brand-600/30">
              Demander un devis gratuit
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#realisations" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-xl font-medium text-lg transition-all flex items-center justify-center backdrop-blur-sm">
              Voir nos réalisations
            </a>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-gray-400 border-t border-white/10 pt-6">
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="text-white font-medium">5.0/5</span>
              <span>(Avis vérifiés)</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-brand-500" />
              <span>Artisan de confiance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section className="py-8 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">
          Certifications & Engagements Qualité
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2 font-heading font-bold text-xl text-navy-800"><Award className="w-8 h-8 text-brand-600"/> RGE QualiPAC</div>
          <div className="flex items-center gap-2 font-heading font-bold text-xl text-navy-800"><Flame className="w-8 h-8 text-brand-600"/> Professionnel du Gaz</div>
          <div className="flex items-center gap-2 font-heading font-bold text-xl text-navy-800"><Shield className="w-8 h-8 text-brand-600"/> Garantie Décennale</div>
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  const benefits = [
    {
      icon: <Clock className="w-8 h-8 text-brand-600" />,
      title: "Réactivité & Ponctualité",
      desc: "Nous intervenons rapidement pour vos urgences et respectons toujours les délais annoncés."
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-brand-600" />,
      title: "Travail Soigné & Propre",
      desc: "Nous protégeons votre intérieur et laissons le chantier impeccable après notre passage."
    },
    {
      icon: <Banknote className="w-8 h-8 text-brand-600" />,
      title: "Devis Transparent",
      desc: "Des prix clairs, détaillés dès le départ. Aucune mauvaise surprise à la facturation."
    },
    {
      icon: <Shield className="w-8 h-8 text-brand-600" />,
      title: "Expertise Certifiée",
      desc: "Artisan qualifié pour manipuler les fluides et garantir la sécurité de vos installations."
    }
  ];

  return (
    <section className="py-24 bg-texture" id="avantages">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy-900 mb-4">Ce que vous obtenez en nous choisissant</h2>
          <p className="text-lg text-gray-600">Faire appel à Fuchs Chauffage & Sanitaire, c'est la garantie d'un service premium, de la première prise de contact jusqu'à la fin des travaux.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((b, i) => (
            <div key={i} className="reveal bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-brand-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-100 transition-colors">
                {b.icon}
              </div>
              <h3 className="text-xl font-heading font-bold text-navy-900 mb-3">{b.title}</h3>
              <p className="text-gray-600 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      title: "Création Salle de Bain Clé en Main",
      desc: "Rénovation complète d'une salle de bain vétuste. Pose de douche à l'italienne, meuble vasque sur mesure et carrelage grand format.",
      image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80&w=1000",
      stats: [
        { icon: <Clock className="w-5 h-5"/>, label: "Durée", value: "2 semaines" },
        { icon: <Ruler className="w-5 h-5"/>, label: "Surface", value: "8 m²" },
        { icon: <CheckCircle className="w-5 h-5"/>, label: "Finition", value: "Premium" }
      ]
    },
    {
      title: "Installation Pompe à Chaleur",
      desc: "Remplacement d'une ancienne chaudière fioul par une pompe à chaleur air/eau haute performance pour une maison de 120m².",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=1000",
      stats: [
        { icon: <Banknote className="w-5 h-5"/>, label: "Économies", value: "~40%/an" },
        { icon: <Clock className="w-5 h-5"/>, label: "Intervention", value: "3 jours" },
        { icon: <Award className="w-5 h-5"/>, label: "Aides", value: "MaPrimeRénov'" }
      ]
    }
  ];

  return (
    <section className="py-24 bg-navy-900 text-white overflow-hidden" id="realisations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Quelques exemples de projets réalisés</h2>
          <p className="text-lg text-gray-400">Découvrez la qualité de nos interventions à travers nos chantiers récents à Sélestat et ses environs.</p>
        </div>

        <div className="space-y-24">
          {projects.map((p, i) => (
            <div key={i} className={`reveal flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              <div className="w-full lg:w-1/2 overflow-hidden rounded-2xl shadow-2xl group">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full lg:w-1/2 space-y-6">
                <h3 className="text-2xl md:text-3xl font-heading font-bold">{p.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed">{p.desc}</p>
                
                <div className="grid grid-cols-3 gap-4 py-6 border-y border-white/10">
                  {p.stats.map((stat, j) => (
                    <div key={j} className="flex flex-col gap-2">
                      <div className="text-brand-500">{stat.icon}</div>
                      <div className="text-sm text-gray-400">{stat.label}</div>
                      <div className="font-semibold">{stat.value}</div>
                    </div>
                  ))}
                </div>
                
                <a href="#contact" className="inline-flex items-center gap-2 text-brand-400 font-medium hover:text-brand-300 transition-colors group">
                  Discuter de votre projet
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    {
      num: "01",
      title: "Contact & Devis Gratuit",
      desc: "Nous échangeons sur votre projet et nous déplaçons chez vous pour établir un devis précis, transparent et sans engagement."
    },
    {
      num: "02",
      title: "Intervention Soignée",
      desc: "Nos artisans qualifiés réalisent les travaux dans les délais convenus, en respectant votre intérieur et en laissant le chantier propre."
    },
    {
      num: "03",
      title: "Suivi & Entretien",
      desc: "Nous mettons en service votre installation, vous expliquons son fonctionnement et restons disponibles pour l'entretien annuel."
    }
  ];

  return (
    <section className="py-24 bg-white" id="processus">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 reveal">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy-900 mb-4">Comment ça se passe, étape par étape</h2>
          <p className="text-lg text-gray-600">Un processus simple et transparent pour vous garantir une tranquillité d'esprit totale.</p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-100 -z-10"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, i) => (
              <div key={i} className="reveal relative flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-white border-4 border-brand-50 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-brand-100/50">
                  <span className="text-3xl font-heading font-bold text-brand-600">{step.num}</span>
                </div>
                <h3 className="text-xl font-heading font-bold text-navy-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 text-center reveal">
          <a href="#contact" className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white px-8 py-4 rounded-xl font-medium transition-all transform hover:scale-105 shadow-lg">
            Démarrer votre projet
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Wrench className="w-8 h-8 text-brand-600" />,
      title: "Entretien & Dépannage",
      desc: "Intervention rapide pour vos pannes de chauffage et plomberie.",
      features: ["Recherche de fuite", "Désembouage réseaux", "Entretien chaudière gaz/PAC", "Dépannage urgent"],
      image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=600",
      recommended: false
    },
    {
      icon: <Flame className="w-8 h-8 text-white" />,
      title: "Installation Chauffage",
      desc: "Solutions performantes pour réduire vos factures énergétiques.",
      features: ["Pompe à chaleur Air/Eau", "Chaudière gaz condensation", "Plancher chauffant", "Accompagnement aides de l'État"],
      image: "https://images.unsplash.com/photo-1534398079543-7ae6d016b86a?auto=format&fit=crop&q=80&w=600",
      recommended: true
    },
    {
      icon: <Droplet className="w-8 h-8 text-brand-600" />,
      title: "Création Salle de Bain",
      desc: "Conception et réalisation de votre salle de bain clé en main.",
      features: ["Douche à l'italienne", "Pose de sanitaires", "Carrelage & faïence", "Adaptation PMR"],
      image: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=600",
      recommended: false
    }
  ];

  return (
    <section className="py-24 bg-gray-50" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy-900 mb-4">Nos Prestations</h2>
          <p className="text-lg text-gray-600">Une expertise complète pour tous vos besoins en chauffage et sanitaire.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {services.map((s, i) => (
            <div key={i} className={`reveal relative rounded-2xl overflow-hidden shadow-xl transition-transform duration-300 hover:-translate-y-2 ${s.recommended ? 'bg-navy-900 text-white lg:-translate-y-4 lg:hover:-translate-y-6 z-10 border-2 border-brand-500' : 'bg-white text-navy-900'}`}>
              {s.recommended && (
                <div className="absolute top-0 inset-x-0 bg-brand-600 text-white text-center py-1.5 text-sm font-bold uppercase tracking-wider">
                  Le plus demandé
                </div>
              )}
              <div className="h-48 overflow-hidden">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className={`p-8 ${s.recommended ? 'pt-10' : ''}`}>
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${s.recommended ? 'bg-brand-600' : 'bg-brand-50'}`}>
                  {s.icon}
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">{s.title}</h3>
                <p className={`mb-6 ${s.recommended ? 'text-gray-300' : 'text-gray-600'}`}>{s.desc}</p>
                
                <ul className="space-y-3 mb-8">
                  {s.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 shrink-0 ${s.recommended ? 'text-brand-400' : 'text-brand-600'}`} />
                      <span className={s.recommended ? 'text-gray-200' : 'text-gray-700'}>{f}</span>
                    </li>
                  ))}
                </ul>
                
                <a href="#contact" className={`block w-full text-center py-3 px-6 rounded-lg font-medium transition-colors ${s.recommended ? 'bg-brand-600 hover:bg-brand-500 text-white' : 'bg-brand-50 hover:bg-brand-100 text-brand-700'}`}>
                  Demander un devis
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Julie Martini",
      context: "Création Salle de Bain",
      text: "Je recommande vivement cette entreprise pour la réalisation de ma salle de bain. Tout s’est parfaitement bien passé du début à la fin, sans aucun souci. Travail sérieux, soigné et réalisé avec beaucoup de propreté. Une personne très agréable, professionnelle et digne de confiance. Je suis entièrement satisfaite du résultat !"
    },
    {
      name: "Stephane Stadler",
      context: "Travaux Salle de Bain",
      text: "Hello nous avons eu la chance de faire réaliser les travaux de notre salle de bain par fusch chauffage&sanitaire. Je recommande vivement cette entreprise, travail propre et soigné réalisé en temps et en heure pour un travail parfait."
    },
    {
      name: "Roger Rittimann",
      context: "Remplacement Chaudière",
      text: "Je recommande monsieur Fuchs il m'a remplacé la chaudière le travail est soigné et propre monsieur fuchw est très bien organisé toutes mes félicitations"
    },
    {
      name: "Anissa Joutamah",
      context: "Dépannage",
      text: "Personne très sérieuse. Il est intervenu suite à un soucis avec une autre entreprise et a vraiment pris le temps de trouver le problème. Ne s’en va pas sans être sur que le soucis est réglé. Prend le temps d’expliquer, agréable et très réactif je recommande ++"
    },
    {
      name: "Xavier Hurst",
      context: "Intervention",
      text: "Artisan de confiance et réactif. Au top, je recommande !"
    }
  ];

  return (
    <section className="py-24 bg-texture" id="avis">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <div className="flex justify-center mb-4">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy-900 mb-4">Ce que nos clients disent de nous</h2>
          <p className="text-lg text-gray-600">La satisfaction de nos clients est notre meilleure publicité. Note moyenne de 5.0/5 sur Google.</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {reviews.map((r, i) => (
            <div key={i} className="reveal break-inside-avoid bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-100" />
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-700 mb-6 relative z-10 leading-relaxed">"{r.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-navy-100 rounded-full flex items-center justify-center text-navy-800 font-bold font-heading">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-navy-900">{r.name}</div>
                  <div className="text-sm text-gray-500">{r.context}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "Intervenez-vous en cas d'urgence ?",
      a: "Oui, nous nous efforçons d'intervenir dans les plus brefs délais pour les pannes de chauffage et fuites importantes afin de ne pas vous laisser dans l'inconfort."
    },
    {
      q: "Vos devis sont-ils gratuits ?",
      a: "Absolument. Nous nous déplaçons gratuitement à Sélestat et dans les environs pour évaluer votre projet et vous fournir un devis détaillé et sans engagement."
    },
    {
      q: "Avez-vous les certifications nécessaires ?",
      a: "Oui, nous sommes un artisan qualifié et certifié (notamment pour la manipulation des fluides frigorigènes), ce qui garantit des installations aux normes et sécurisées."
    },
    {
      q: "Quel est le délai pour refaire une salle de bain ?",
      a: "En moyenne, la rénovation complète d'une salle de bain prend entre 2 et 3 semaines, selon la complexité du projet et les matériaux choisis. Nous vous donnons un planning précis avant le début des travaux."
    },
    {
      q: "Proposez-vous des contrats d'entretien ?",
      a: "Oui, nous proposons des contrats d'entretien annuels pour vos chaudières et pompes à chaleur afin de garantir leur longévité, optimiser leurs performances et prévenir les pannes."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy-900 mb-4">Questions Fréquentes</h2>
          <p className="text-lg text-gray-600">Vous avez des questions ? Voici les réponses aux interrogations les plus courantes.</p>
        </div>

        <div className="space-y-4 reveal">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-300">
              <button 
                className="w-full px-6 py-5 text-left flex justify-between items-center bg-white hover:bg-gray-50 focus:outline-none"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-heading font-semibold text-navy-900 text-lg pr-8">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-brand-600 shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-48 py-5 border-t border-gray-100' : 'max-h-0 py-0'}`}
              >
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-20 bg-brand-600 relative overflow-hidden" id="contact">
      <div className="absolute inset-0 opacity-10">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" fill="currentColor" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)" />
        </svg>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center reveal">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
          Prêt à concrétiser votre projet ou besoin d'un dépannage rapide ?
        </h2>
        <p className="text-brand-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Contactez-nous dès aujourd'hui pour obtenir un devis gratuit et détaillé. Intervention rapide sur Sélestat et ses environs.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <a href="tel:+33754806685" className="w-full sm:w-auto bg-white text-brand-600 px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-3 group">
            <Phone className="w-6 h-6 group-hover:animate-bounce" />
            Appeler le 07 54 80 66 85
          </a>
          <span className="text-brand-100 font-medium">ou</span>
          <a href="mailto:contact@fuchs-chauffage.fr" className="w-full sm:w-auto bg-brand-700 hover:bg-brand-800 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 border border-brand-500">
            Envoyer un email
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-navy-950 text-gray-400 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Flame className="w-8 h-8 text-brand-500" />
              <span className="font-heading font-bold text-xl tracking-tight text-white">
                Fuchs <span className="text-brand-500">Chauffage</span>
              </span>
            </div>
            <p className="mb-6 max-w-md">
              Votre artisan chauffagiste et sanitaire de confiance à Sélestat. Expertise, réactivité et travail soigné pour tous vos projets d'installation et de rénovation.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-colors cursor-pointer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold mb-6 uppercase tracking-wider text-sm">Liens Rapides</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="hover:text-brand-400 transition-colors">Nos Services</a></li>
              <li><a href="#realisations" className="hover:text-brand-400 transition-colors">Réalisations</a></li>
              <li><a href="#processus" className="hover:text-brand-400 transition-colors">Comment ça marche</a></li>
              <li><a href="#avis" className="hover:text-brand-400 transition-colors">Avis Clients</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold mb-6 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                <span>Sélestat et environs (67600)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-500 shrink-0" />
                <a href="tel:+33754806685" className="hover:text-white transition-colors">07 54 80 66 85</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-500 shrink-0 mt-1" />
                <div className="flex flex-col">
                  <span>Lun - Ven : 07h30 - 17h30</span>
                  <span className="text-gray-500 text-sm">Sam - Dim : Fermé</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Fuchs Chauffage & Sanitaire. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  useScrollReveal();

  return (
    <div className="font-sans text-navy-900 antialiased selection:bg-brand-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Benefits />
        <Portfolio />
        <Process />
        <Services />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      
      <div className="md:hidden fixed bottom-4 right-4 z-50">
        <a href="tel:+33754806685" className="w-14 h-14 bg-brand-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-brand-600/50 btn-pulse">
          <Phone className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}
