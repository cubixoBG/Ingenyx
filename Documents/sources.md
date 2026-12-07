# Sources fiables d'Ingenyx

> Dernière mise à jour : 2026-12-07 · Décision : [ADR 0005](ADR/0005-contenu-fondamentaux-et-veille.md)

Morgan a demandé d'utiliser **toutes les sources jugées fiables**. Cette liste est la liste blanche du script de génération ([ADR 0008](ADR/0008-generation-de-contenu-sur-le-vps.md)) : une carte ne peut citer qu'une source de cette liste. Elle s'enrichit au fil du projet.

## Critères pour ajouter une source

- Auteur ou éditeur identifiable et reconnu (université, labo, revue à comité de lecture, média scientifique sérieux, documentation officielle).
- Contenu daté, avec des références.
- Pas de contenu sponsorisé ou marketing présenté comme de l'information.
- Pour la veille : un flux RSS ou une API, pour que le script puisse le lire. **La disponibilité des flux est à vérifier en phase 5.**

## Fondamentaux (pour écrire les parcours)

| Thème | Sources |
|---|---|
| IA & machine learning | *Deep Learning* (Goodfellow, Bengio, Courville) · *Dive into Deep Learning* (d2l.ai) · notes du cours Stanford CS231n · cours du MIT OpenCourseWare · documentation PyTorch et scikit-learn |
| LLM | article « Attention Is All You Need » (Vaswani et al., 2017) · documentation et guides techniques des labos (Anthropic, OpenAI, Google DeepMind, Hugging Face) |
| Robotique | *Robotics: Modelling, Planning and Control* (Siciliano et al.) · *Modern Robotics* (Lynch & Park, version en ligne gratuite) · documentation ROS |
| Électronique | *The Art of Electronics* (Horowitz & Hill) · All About Circuits · documentations officielles Arduino et Raspberry Pi |
| Physique | *The Feynman Lectures on Physics* (version en ligne gratuite) · HyperPhysics (Georgia State University) · cours du MIT OpenCourseWare |
| Informatique | *Introduction to Algorithms* (Cormen et al.) · MIT OpenCourseWare · MDN Web Docs |
| Aéronautique | NASA Glenn Research Center, *Beginner's Guide to Aeronautics* · FAA, *Pilot's Handbook of Aeronautical Knowledge* · *Introduction to Flight* (Anderson) |
| Général | Khan Academy · Wikipédia **uniquement pour repérer** des références, jamais cité comme source finale |

## Veille (nouveautés)

| Domaine | Sources |
|---|---|
| Recherche (toutes) | arXiv : cs.AI, cs.LG, cs.CL, cs.RO, eess.SY, physics |
| IA | blogs de recherche d'Anthropic, OpenAI, Google DeepMind, Meta AI · blog Hugging Face · BAIR Blog (Berkeley) |
| Robotique | IEEE Spectrum (robotique) · The Robot Report |
| Électronique / matériel | IEEE Spectrum · Hackaday (projets, à filtrer) |
| Physique | Physics World · CERN (actualités) · NASA (actualités science) |
| Aéronautique | NASA Aeronautics (actualités) · ESA · ONERA · Aerospace America (AIAA) |
| Science en général | Quanta Magazine · MIT News · Nature News · CNRS Le journal |

## Règles d'usage

- Une carte de veille cite **l'article ou la publication d'origine**, pas un média qui en parle, quand c'est possible.
- Une prépublication arXiv est signalée comme « non relue par des pairs ».
- Une affirmation qui ne se retrouve pas dans la source citée : la carte est rejetée.
