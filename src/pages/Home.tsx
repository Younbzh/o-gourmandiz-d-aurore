import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getSeason, type Season } from '../utils/season';
import { carteFetesVisible, galettesVisibles } from '../data/products';

const visualLinks = [
  {
    label: 'La carte',
    sub: 'Incontournables & créations de saison',
    photo: '/6392.jpg',
    to: '/carte',
  },
  {
    label: 'Événements',
    sub: 'Pièces montées · Pyramides · Biscuits',
    photo: '/6389.jpg',
    to: '/evenements',
  },
  {
    label: 'Commander',
    sub: 'Formulaire de commande sur mesure',
    photo: '/6417.jpg',
    to: '/commander',
  },
];

const seasonalCard: Partial<Record<Season, string>> = {
  summer: '/IMG-20260711-WA0004.jpg',
};

// Textes du bloc « carte du moment » — s'adaptent automatiquement à la saison
const seasonHero: Record<Season, { emoji: string; label: string; titleLine: string; desc: string }> = {
  spring: {
    emoji: '🌸',
    label: 'Printemps',
    titleLine: 'du printemps',
    desc: "Premières fraises, rhubarbe, fleurs comestibles, agrumes… Des douceurs fraîches qui célèbrent le retour des beaux jours.",
  },
  summer: {
    emoji: '☀️',
    label: 'Été',
    titleLine: "de l'été",
    desc: "Fraisiers, tartes aux fruits rouges, pavlovas, abricot-framboise… Des créations légères, gorgées de fruits de saison et de fleurs comestibles.",
  },
  autumn: {
    emoji: '🍂',
    label: 'Automne',
    titleLine: "de l'automne",
    desc: "Poires, pommes, caramel, spéculoos, fruits secs… Des tartes gourmandes et réconfortantes aux parfums de l'arrière-saison.",
  },
  winter: {
    emoji: '❄️',
    label: 'Hiver',
    titleLine: "de l'hiver",
    desc: "Chocolat, agrumes, marrons, fruits exotiques… Des créations festives et enveloppantes pour la saison froide et les fêtes.",
  },
};

export default function Home() {
  const navigate = useNavigate();
  const season = getSeason();
  const hero = seasonHero[season];
  // Le bouton suit la carte du moment : les Fêtes, puis les galettes dès le 28 décembre.
  const carteDuMoment = carteFetesVisible()
    ? { lien: '/carte?cat=fetes', texte: 'Je découvre la carte des Fêtes' }
    : galettesVisibles()
      ? { lien: '/carte?cat=galettes', texte: 'Je découvre les galettes' }
      : { lien: '/carte', texte: 'Je découvre la carte' };

  /*
    La photo d'accueil, mise en mouvement.

    Un seul plan, une poussée très lente sur la pyramide, aucune coupe. Un
    montage à plusieurs photos se lit immédiatement comme un diaporama ; c'est
    la coupe qui trahit, pas le fait que la source soit fixe.

    La source reste SA photo, et non un plan de banque : côte à côte, ses
    macarons turquoise battent n'importe quelles mains anonymes dans une
    cuisine quelconque. L'affiche de la vidéo est cette même photo, donc rien
    ne bouge pendant le chargement ni en mouvement réduit.

    Deux montages, un seul téléchargement : l'accueil fait toute la hauteur de
    l'écran, et sur un téléphone une vidéo 16/9 y perdrait les deux tiers de sa
    largeur. Le choix se fait ici parce que `<source media>` n'est pas appliqué
    sur une vidéo, et que deux <video> dont l'un est masqué se téléchargent
    tous les deux.
  */
  const [srcVideo, setSrcVideo] = useState('');
  useEffect(() => {
    const mq = window.matchMedia('(max-aspect-ratio: 1/1)');
    /*
      Rien sur téléphone, et c'est une contrainte de matière, pas un choix.

      La photo source fait 1080 de large ; un écran de téléphone en affiche
      environ 1170 physiques. Elle tombe donc presque au pixel près, et elle
      est nette. Mais un travelling suppose d'y découper une fenêtre plus
      petite — 560 de large ici —, que le téléphone étire ensuite deux fois.
      L'image perd sa netteté, et la fenêtre qui avance de 1,06 pixel par
      image saute visiblement entre 1 et 2.

      Le grand écran n'a pas ce problème : la fenêtre y est rendue à sa taille
      ou en dessous. L'animation lui reste réservée, et le téléphone garde la
      photo, qui vaut mieux.
    */
    const choisir = () => setSrcVideo(mq.matches ? '' : '/hero-pyramide-v2.mp4');
    choisir();
    mq.addEventListener('change', choisir);
    return () => mq.removeEventListener('change', choisir);
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative h-screen flex items-end overflow-hidden">
        <img
          src="/6386.jpg"
          alt="Pyramide de macarons Ô'Gourmandiz d'Aurore"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <video
          src={srcVideo || undefined}
          poster="/6386.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          className="video-hero absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A130C]/90 via-[#1A130C]/25 to-transparent" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 lg:px-8 pb-16 md:pb-28 w-full">
<h1 className="font-display text-[2.75rem] sm:text-6xl md:text-8xl lg:text-[7.5rem] font-bold text-white leading-[0.9] md:leading-[0.88] mb-8">
            Ô'Gourmandiz<br />
            <em>d'Aurore</em>
          </h1>
          <p className="text-white/55 text-base md:text-lg mb-10 max-w-sm leading-relaxed">
            Pâtisseries de saison,<br />entièrement sur commande.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => navigate(carteDuMoment.lien)}
              className="bg-white text-[#1A130C] px-8 py-4 rounded-full font-semibold hover:bg-[#F3EBE1] transition-colors"
            >
              {carteDuMoment.texte}
            </button>
            <button
              onClick={() => navigate('/commander')}
              className="border border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              Je commande
            </button>
          </div>
        </div>
      </section>

      {/* Carte de saison — mise en avant */}
      {seasonalCard[season] && (
        <section className="bg-[#1A130C] py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-5 lg:px-8 flex flex-col md:flex-row items-center gap-10 md:gap-16">
            <div className="w-full md:w-1/2 flex-shrink-0 order-1 md:order-2">
              <img
                src={seasonalCard[season]}
                alt={`La carte ${hero.titleLine}`}
                className="w-full aspect-square object-cover rounded-3xl shadow-2xl"
              />
            </div>
            <div className="flex-1 order-2 md:order-1 text-center md:text-left">
              <p className="label mb-4">La carte du moment · {hero.label} {hero.emoji}</p>
              <h2 className="font-display text-4xl md:text-6xl font-bold text-white italic mb-5 leading-[0.95]">
                Les saveurs<br />{hero.titleLine}
              </h2>
              <p className="text-white/50 leading-relaxed mb-8 max-w-md mx-auto md:mx-0">
                {hero.desc}
              </p>
              <button
                onClick={() => navigate('/carte')}
                className="bg-[#5BBFBF] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#4AAEAE] transition-colors"
              >
                Découvrir la carte {hero.titleLine}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 3 blocs visuels */}
      <section className="grid md:grid-cols-3">
        {visualLinks.map(({ label, sub, photo, to }) => (
          <button
            key={to}
            onClick={() => navigate(to)}
            className="relative overflow-hidden group text-left"
            style={{ aspectRatio: '4/5' }}
          >
            <img
              src={photo}
              alt={label}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[#1A130C]/45 group-hover:bg-[#1A130C]/60 transition-colors duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex items-end justify-between">
              <div>
                <p className="label mb-2">{sub}</p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white italic">{label}</h2>
              </div>
              <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white group-hover:bg-[#5BBFBF] group-hover:border-transparent transition-all duration-300 flex-shrink-0">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </button>
        ))}
      </section>

      {/* Mini about */}
      <section className="bg-[#FDFAF6] py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="relative">
            <img
              src="/7752.jpg"
              alt="Aurore, la pâtissière d'Ô Gourmandiz d'Aurore"
              className="w-full aspect-[4/5] object-cover object-[75%_center] rounded-2xl"
            />
            <div className="absolute -bottom-5 -right-5 bg-[#1A130C] text-white px-6 py-5 rounded-xl hidden md:block">
              <p className="label mb-1">Diplômée</p>
              <p className="font-display text-xl font-bold italic">CAP 2023</p>
            </div>
          </div>

          <div>
            <p className="label mb-6">Qui suis-je ?</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#1A130C] leading-tight mb-8">
              Rien ne me<br />
              <em>prédestinait</em><br />
              à ça.
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              J'ai d'abord été assistante vétérinaire, avant qu'on me mette le pied à l'étrier en 2022 et que je passe mon CAP en candidat libre en 2023.
            </p>
            <p className="text-gray-500 leading-relaxed mb-10">
              En octobre 2025, j'ai ouvert Ô Gourmandiz d'Aurore — pour créer quelque chose à mon image, et de nouveau sur le secteur.
            </p>
            <button
              onClick={() => navigate('/about')}
              className="inline-flex items-center gap-2 text-[#1A130C] font-semibold border-b-2 border-[#1A130C] pb-0.5 hover:text-[#5BBFBF] hover:border-[#5BBFBF] transition-colors"
            >
              En savoir plus <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Avis clients */}
      <section className="bg-[#1A130C] py-24">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-16">
            <p className="label mb-4">Témoignages</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white italic mb-5">
              Ce que disent mes clients
            </h2>
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2.5">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-[#E6D39A] text-[#E6D39A]" />
                ))}
              </div>
              <span className="text-white text-sm font-semibold">5 / 5</span>
              <span className="text-white/30 text-sm">·</span>
              <span className="text-white/60 text-sm">{siteConfig.reviews.count} avis Google</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {siteConfig.reviews.list.map((review, i) => (
              <div key={i} className="border border-white/10 rounded-2xl p-7 flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.stars }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-[#E6D39A] text-[#E6D39A]" />
                  ))}
                </div>
                <p className="text-white/60 leading-relaxed mb-5 italic text-sm flex-1">"{review.text}"</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="font-bold text-white text-sm">{review.name}</span>
                  <span className="text-[10px] text-white/25 uppercase tracking-wider">{review.occasion}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="https://www.google.com/search?q=Ô+Gourmandiz+d%27Aurore"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 text-white/70 hover:text-white hover:border-white/40 px-7 py-3 rounded-full text-sm font-semibold transition-colors"
            >
              <Star className="w-4 h-4 fill-[#E6D39A] text-[#E6D39A]" />
              Voir les {siteConfig.reviews.count} avis sur Google
            </a>
          </div>
        </div>
      </section>

      {/* CTA bas de page */}
      <section className="bg-[#FDFAF6] py-24 text-center">
        <div className="max-w-xl mx-auto px-5">
          <p className="label mb-5">Laboratoire privé · Sur commande</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#1A130C] italic mb-6">
            Une envie de gourmandise ?
          </h2>
          <p className="text-gray-400 mb-10 leading-relaxed">
            Remplissez le formulaire — je vous réponds rapidement pour confirmer votre création.
          </p>
          <button
            onClick={() => navigate('/commander')}
            className="bg-[#5BBFBF] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#4AAEAE] transition-colors"
          >
            Je passe commande
          </button>
        </div>
      </section>
    </>
  );
}
