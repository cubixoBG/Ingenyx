import type { Theme } from '../../mobile/src/cards/schema.ts';

// Génération nocturne par une tâche planifiée Claude Code : voir Documents/ADR/0013.
export const CARTES_PAR_THEME = 3;
// Longueur du texte d'une carte à lire : assez pour raconter quelque chose, sans dépasser l'écran (ADR 0016).
export const CORPS_MIN = 250;
export const TEXTE_MAX = 600;
export const TEXTE_MAX_AVEC_SCHEMA = 450;

type ThemeFondamental = Exclude<Theme, 'nouvelles-techno'>;

// Parcours de départ (Documents/context.md §5) et sources autorisées (Documents/sources.md).
export const PARCOURS: Record<ThemeFondamental, { nom: string; progression: string; sources: string[] }> = {
  ia: {
    nom: 'IA & machine learning',
    progression: 'neurone artificiel → fonction de coût → descente de gradient → réseau de neurones → rétropropagation → transformers → LLM',
    sources: ['Goodfellow, Bengio, Courville, Deep Learning', 'Dive into Deep Learning (d2l.ai)', 'Stanford CS231n', 'MIT OpenCourseWare', 'Documentation PyTorch', 'Documentation scikit-learn', 'Vaswani et al., « Attention Is All You Need », 2017', 'Hugging Face'],
  },
  robotique: {
    nom: 'Robotique',
    progression: 'capteurs → actionneurs et moteurs → boucle ouverte / fermée → PID → cinématique → navigation',
    sources: ['Siciliano et al., Robotics: Modelling, Planning and Control', 'Lynch & Park, Modern Robotics', 'Documentation ROS'],
  },
  electronique: {
    nom: 'Électronique',
    progression: 'tension, courant, résistance → loi d\'Ohm → lois de Kirchhoff → condensateur → transistor → microcontrôleur',
    sources: ['Horowitz & Hill, The Art of Electronics', 'All About Circuits', 'Documentation Arduino', 'Documentation Raspberry Pi'],
  },
  physique: {
    nom: 'Physique',
    progression: 'grandeurs et unités → mécanique (forces, énergie) → ondes et signaux → électromagnétisme',
    sources: ['The Feynman Lectures on Physics', 'HyperPhysics (Georgia State University)', 'MIT OpenCourseWare', 'Khan Academy'],
  },
  informatique: {
    nom: 'Informatique',
    progression: 'binaire → algorithmes et complexité → structures de données → systèmes et réseaux',
    sources: ['Cormen et al., Introduction to Algorithms', 'MIT OpenCourseWare', 'MDN Web Docs', 'Khan Academy'],
  },
  aeronautique: {
    nom: 'Aéronautique',
    progression: 'les 4 forces en vol → portance → traînée → stabilité et commandes → moteurs → navigation',
    sources: ['NASA Glenn Research Center, Beginner\'s Guide to Aeronautics', 'FAA, Pilot\'s Handbook of Aeronautical Knowledge', 'Anderson, Introduction to Flight'],
  },
};

// Flux de veille vérifiés le 2026-12-07 (Documents/sources.md). DeepMind, CERN et ESA : pas de flux exploitable.
export const FLUX_VEILLE: { nom: string; url: string }[] = [
  { nom: 'arXiv cs.AI', url: 'https://rss.arxiv.org/rss/cs.AI' },
  { nom: 'arXiv cs.LG', url: 'https://rss.arxiv.org/rss/cs.LG' },
  { nom: 'arXiv cs.RO', url: 'https://rss.arxiv.org/rss/cs.RO' },
  { nom: 'arXiv eess.SY', url: 'https://rss.arxiv.org/rss/eess.SY' },
  { nom: 'Blog Hugging Face', url: 'https://huggingface.co/blog/feed.xml' },
  { nom: 'OpenAI News', url: 'https://openai.com/news/rss.xml' },
  { nom: 'BAIR Blog', url: 'https://bair.berkeley.edu/blog/feed.xml' },
  { nom: 'IEEE Spectrum', url: 'https://spectrum.ieee.org/feeds/feed.rss' },
  { nom: 'IEEE Spectrum Robotique', url: 'https://spectrum.ieee.org/feeds/topic/robotics.rss' },
  { nom: 'The Robot Report', url: 'https://www.therobotreport.com/feed/' },
  { nom: 'Hackaday', url: 'https://hackaday.com/blog/feed/' },
  { nom: 'Physics World', url: 'https://physicsworld.com/feed/' },
  { nom: 'NASA', url: 'https://www.nasa.gov/news-release/feed/' },
  { nom: 'NASA Aeronautics', url: 'https://www.nasa.gov/aeronautics/feed/' },
  { nom: 'Aerospace America (AIAA)', url: 'https://aerospaceamerica.aiaa.org/feed/' },
  { nom: 'ONERA', url: 'https://www.onera.fr/fr/rss.xml' },
  { nom: 'Quanta Magazine', url: 'https://api.quantamagazine.org/feed/' },
  { nom: 'MIT News', url: 'https://news.mit.edu/rss/feed' },
  { nom: 'Nature', url: 'https://www.nature.com/nature.rss' },
  { nom: 'CNRS Le journal', url: 'https://lejournal.cnrs.fr/rss' },
];
// arXiv publie des centaines d'articles par jour : on en garde quelques-uns par flux pour laisser de la place aux autres.
export const ARTICLES_PAR_FLUX = 5;
