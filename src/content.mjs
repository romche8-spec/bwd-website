// All site copy, French first. Every string has an English twin: scripts/check.mjs fails if one is missing.
const t = (fr, en) => ({ fr, en });

export * from './guides.mjs';
export * from './lacongolaise.mjs';

export const WA = '243802782884';
export const PHONE = '+243 802 782 884';
export const SITE = 'https://berlinwalldigital.com';

export const social = [
  ['Facebook', 'https://www.facebook.com/profile.php?id=61596713241312'],
  ['Instagram', 'https://www.instagram.com/berlinwalldigital/'],
  ['TikTok', 'https://www.tiktok.com/@berlinwalldigital'],
  ['YouTube', 'https://www.youtube.com/@berlinwalldigital'],
];

export const ui = {
  skip: t('Aller au contenu', 'Skip to content'),
  navServices: t('Services', 'Services'),
  navMethod: t('Méthode', 'How it works'),
  navWork: t('Réalisations', 'Work'),
  navFaq: t('Questions', 'Questions'),
  menu: t('Menu', 'Menu'),
  brief: t('Décrire mon projet', 'Describe my project'),
  whatsapp: t('Écrire sur WhatsApp', 'Message us on WhatsApp'),
  waHello: t('Bonjour Berlin Wall Digital, je souhaite parler d’un projet.', 'Hello Berlin Wall Digital, I would like to discuss a project.'),
  home: t('Accueil', 'Home'),
  privacy: t('Confidentialité', 'Privacy'),
  rights: t('Tous droits réservés.', 'All rights reserved.'),
  slogan: t('Brise les limites. Bâtis ta richesse.', 'Break barriers. Build wealth.'),
  country: t('République démocratique du Congo', 'Democratic Republic of the Congo'),
  otherLang: t('English', 'Français'),
  follow: t('Suivre BWD', 'Follow BWD'),
  contact: t('Contact', 'Contact'),
  guides: t('Guides', 'Guides'),
  city: t('Kinshasa, République démocratique du Congo', 'Kinshasa, Democratic Republic of the Congo'),
};

export const home = {
  title: t('Berlin Wall Digital | Sites web, applications et IA à Kinshasa', 'Berlin Wall Digital | Websites, apps and AI in Kinshasa'),
  desc: t('Agence digitale à Kinshasa : sites web, applications, automatisation et IA, réseaux sociaux, vidéo et formations. Voyez une démonstration avant de décider.', 'Digital agency in Kinshasa: websites, applications, automation and AI, social media, video and training. See a demonstration before you decide.'),
  h1: t('Voyez votre projet avant de décider.', 'See your project before you decide.'),
  lead: t('Agence digitale basée à Kinshasa, Berlin Wall Digital conçoit des sites web, des applications et des automatisations pour les entreprises et les institutions. Vous commencez par une démonstration ou une consultation, puis vous recevez une proposition écrite adaptée à votre budget.', 'Based in Kinshasa, Berlin Wall Digital builds websites, applications and automations for businesses and institutions. You start with a demonstration or a consultation, then receive a written proposal that fits your budget.'),
  heroAlt: t('Deux professionnels en costume bleu devant un écran numérique montrant l’Afrique', 'Two professionals in blue suits in front of a digital screen showing Africa'),
  servicesTitle: t('Quel est votre projet ?', 'What do you want to build?'),
  methodTitle: t('Quatre étapes, sans surprise', 'Four steps, no surprises'),
  steps: [
    [t('Vous décrivez votre besoin', 'You describe what you need'), t('Trois questions rapides ici, ou un message sur WhatsApp.', 'Three quick questions here, or a WhatsApp message.')],
    [t('Vous voyez une démonstration', 'You see a demonstration'), t('Nous vous montrons ce qui est possible, ou nous en parlons lors d’une consultation. Aucun devis avant cette étape.', 'We show you what is possible, or talk it through in a consultation. No quote comes before this step.')],
    [t('Vous recevez une proposition écrite', 'You receive a written proposal'), t('Le périmètre, le calendrier et le prix sont fixés noir sur blanc. Vous décidez.', 'Scope, schedule and price are set down in writing. You decide.')],
    [t('Nous construisons avec vous', 'We build it with you'), t('Nous développons, testons et corrigeons avec vous, puis nous accompagnons le lancement.', 'We develop, test and refine with you, then support the launch.')],
  ],
  workTitle: t('Des sites que vous pouvez visiter', 'Sites you can visit'),
  work: [
    { name: 'ETS LIPN', url: 'https://etslipn.com/', img: 'ets-lipn.webp',
      text: t('Entreprise de transport, d’approvisionnement et d’agro-business basée à Kalemie. Le site présente ses expertises et mène le visiteur vers une demande de devis.', 'A transport, supply and agribusiness company based in Kalemie. The site presents its expertise and leads visitors to a quote request.'),
      alt: t('Page d’accueil du site ETS LIPN, avec camions et conteneurs au bord d’un lac', 'ETS LIPN home page, with trucks and containers beside a lake') },
    { name: 'La Congolaise', url: 'https://www.lacongolaise.com/', page: 'congolaise', img: 'la-congolaise.webp',
      text: t('Société multisectorielle présente à Kinshasa et Kolwezi. La nouvelle version présente ses six pôles, en français et en anglais, et chacun ouvre une conversation WhatsApp avec l’entreprise.', 'A multi-sector company in Kinshasa and Kolwezi. The new version presents its six divisions in French and English, and each one opens a WhatsApp conversation with the company.'),
      alt: t('Nouvelle page d’accueil de La Congolaise, avec une photo de sa présentation au Business Leaders Forum', 'New La Congolaise home page, with a photo of its presentation at the Business Leaders Forum') },
  ],
  visit: t('Visiter le site', 'Visit the site'),
  visitNew: t('Voir la nouvelle version', 'See the new version'),
  visitCurrent: t('Site actuel', 'Current site'),
  forTitle: t('Pour qui travaillons-nous ?', 'Who do we work with?'),
  sectors: [
    [t('PME et entreprises', 'Small and established businesses'), t('Être trouvé en ligne, recevoir des demandes et suivre ses clients.', 'Get found online, receive enquiries and keep track of customers.')],
    [t('Écoles et universités', 'Schools and universities'), t('Présenter les filières, informer les parents et former les équipes au numérique.', 'Present courses, inform parents and train staff in digital skills.')],
    [t('ONG et organisations internationales', 'NGOs and international organisations'), t('Rendre compte des projets en français et en anglais.', 'Report on projects in French and English.')],
    [t('Administrations et institutions', 'Public bodies and institutions'), t('Expliquer les démarches et simplifier l’accès aux services.', 'Explain procedures and make services easier to reach.')],
    [t('Centres de formation', 'Training centres'), t('Publier le catalogue et gérer les inscriptions.', 'Publish the catalogue and manage registrations.')],
  ],
  faqTitle: t('Avant de nous écrire', 'Before you write to us'),
  faq: [
    [t('Combien coûte un projet ?', 'How much does a project cost?'), t('Chaque prix dépend du périmètre. Après la démonstration ou la consultation, vous recevez une proposition écrite avec un montant précis. Indiquez votre budget dans le formulaire : nous adapterons la solution.', 'Every price depends on scope. After the demonstration or consultation you receive a written proposal with an exact amount. Tell us your budget in the form and we will shape the solution to it.')],
    [t('Combien de temps faut-il ?', 'How long does it take?'), t('Le calendrier est fixé dans la proposition. Si vous avez une date importante, précisez-la dès le premier message.', 'The schedule is set in the proposal. If you have an important date, mention it in your first message.')],
    [t('J’ai déjà un site. Pouvez-vous l’améliorer ?', 'I already have a website. Can you improve it?'), t('Oui. Envoyez-nous son adresse : nous regardons ce qui peut être conservé et ce qui doit être refait.', 'Yes. Send us its address and we will look at what can be kept and what needs rebuilding.')],
    [t('Travaillez-vous en dehors de Kinshasa ?', 'Do you work outside Kinshasa?'), t('Oui. Nous sommes basés à Kinshasa et les échanges peuvent se faire à distance, en français ou en anglais.', 'Yes. We are based in Kinshasa and can work with you remotely, in French or English.')],
    [t('Que deviennent mes informations ?', 'What happens to my information?'), t('Elles servent uniquement à répondre à votre demande. Le site n’utilise ni cookie publicitaire ni outil de suivi.', 'They are used only to answer your request. This site uses no advertising cookies and no tracking tools.')],
  ],
};

export const services = [
  { id: 'website', slug: t('sites-web', 'websites'), name: t('Sites web', 'Websites'),
    short: t('Un site rapide sur mobile, clair et sûr, qui transforme les visites en demandes.', 'A fast, clear and secure site that turns visits into enquiries.'),
    desc: t('Création de sites web à Kinshasa par Berlin Wall Digital : rapides sur mobile, bilingues si besoin, reliés à WhatsApp. Démonstration avant tout devis.', 'Website design in Kinshasa by Berlin Wall Digital: fast on mobile, bilingual if needed, linked to WhatsApp. A demonstration before any quote.'),
    h1: t('Un site web qui vous amène des demandes', 'A website that brings you enquiries'),
    lead: t('Vos clients vous cherchent d’abord sur leur téléphone. Nous créons des sites légers, faciles à comprendre et conçus pour mener à un appel, un message ou une commande.', 'Your customers look you up on their phone first. We build light, easy-to-understand sites designed to lead to a call, a message or an order.'),
    get: [
      [t('Pensé pour le mobile', 'Made for mobile'), t('Des pages légères qui s’ouvrent vite, même avec une connexion lente.', 'Light pages that open quickly, even on a slow connection.')],
      [t('Visible sur Google', 'Visible on Google'), t('Une structure, des titres et des descriptions préparés pour la recherche.', 'Structure, titles and descriptions prepared for search.')],
      [t('Sécurité soignée', 'Careful security'), t('Connexion chiffrée, protections du navigateur et formulaires filtrés contre le spam.', 'Encrypted connection, browser protections and spam-filtered forms.')],
      [t('Contact en un geste', 'Contact in one tap'), t('WhatsApp, téléphone et formulaire toujours à portée de main.', 'WhatsApp, phone and form always within reach.')],
    ],
    faq: [[t('Qui écrit les textes ?', 'Who writes the text?'), t('Vous pouvez fournir vos textes et photos, ou nous demander de les préparer. La proposition précise qui fait quoi.', 'You can supply your text and photos, or ask us to prepare them. The proposal says who does what.')],
      [t('Le site peut-il être bilingue ?', 'Can the site be bilingual?'), t('Oui, en français et en anglais, comme celui-ci.', 'Yes, in French and English, like this one.')]] },
  { id: 'app', slug: t('applications', 'applications'), name: t('Applications et plateformes', 'Apps and platforms'),
    short: t('Un outil sur mesure pour remplacer les cahiers, les fichiers Excel et les messages perdus.', 'A purpose-built tool to replace notebooks, spreadsheets and lost messages.'),
    desc: t('Applications web sur mesure à Kinshasa : clients, dossiers, stocks et inscriptions réunis dans un seul outil. Berlin Wall Digital, en français et en anglais.', 'Custom web applications in Kinshasa: customers, files, stock and registrations in a single tool. Berlin Wall Digital, in French and English.'),
    h1: t('Une application faite pour votre façon de travailler', 'An application made for the way you work'),
    lead: t('Quand les fichiers se multiplient et que personne n’a la même version, il est temps d’avoir un seul outil. Nous le concevons à partir de vos tâches réelles.', 'When files multiply and nobody has the same version, it is time for a single tool. We design it around your real tasks.'),
    get: [
      [t('Un espace par rôle', 'A space for each role'), t('Chacun voit ce dont il a besoin, et seulement cela.', 'People see what they need, and only that.')],
      [t('Des données réunies', 'Data in one place'), t('Clients, dossiers, stocks ou inscriptions au même endroit.', 'Customers, files, stock or registrations in the same place.')],
      [t('Des tableaux de bord', 'Dashboards'), t('Vos chiffres se lisent sans refaire de calcul.', 'Read your numbers without redoing the maths.')],
      [t('Une construction par modules', 'Built in modules'), t('Commencez par l’essentiel, ajoutez le reste ensuite.', 'Start with the essentials and add the rest later.')],
    ],
    faq: [[t('Faut-il un cahier des charges ?', 'Do I need a specification?'), t('Non. Décrivez votre problème avec vos mots : nous rédigeons le périmètre avec vous.', 'No. Describe the problem in your own words and we will write the scope with you.')],
      [t('Fonctionne-t-elle sur téléphone ?', 'Does it work on a phone?'), t('Nos applications web s’utilisent dans le navigateur, sur téléphone comme sur ordinateur.', 'Our web applications run in the browser, on phones and computers alike.')]] },
  { id: 'automation', slug: t('automatisation-ia', 'automation-ai'), name: t('Automatisation et IA', 'Automation and AI'),
    short: t('Confiez les tâches répétitives à un système et gardez votre temps pour vos clients.', 'Hand repetitive work to a system and keep your time for customers.'),
    desc: t('Automatisation et assistants IA pour entreprises et institutions à Kinshasa : réponses, relances, rapports et saisie, avec un contrôle humain.', 'Automation and AI assistants for businesses and institutions in Kinshasa: replies, follow-ups, reports and data entry, with human control.'),
    h1: t('Moins de tâches répétitives, plus de temps pour vos clients', 'Less repetitive work, more time for customers'),
    lead: t('Réponses aux questions courantes, relances, rapports, saisie : nous repérons ce qui vous prend du temps et nous automatisons ce qui peut l’être, avec un contrôle humain là où il compte.', 'Common questions, follow-ups, reports, data entry: we find what takes your time and automate what can be automated, with human control where it matters.'),
    get: [
      [t('Un point de départ clair', 'A clear starting point'), t('Nous choisissons avec vous la tâche qui mérite d’être automatisée en premier.', 'Together we choose the task most worth automating first.')],
      [t('Des outils connectés', 'Connected tools'), t('E-mail, formulaires, tableurs et applications échangent leurs informations.', 'Email, forms, spreadsheets and apps share their information.')],
      [t('Des assistants encadrés', 'Supervised assistants'), t('L’IA prépare, vos équipes valident les réponses sensibles.', 'AI drafts, and your team approves sensitive answers.')],
      [t('Une prise en main accompagnée', 'Help getting started'), t('Vos équipes apprennent à utiliser et à surveiller le système.', 'Your team learns to use and supervise the system.')],
    ],
    faq: [[t('Mes données sont-elles protégées ?', 'Is my data protected?'), t('Nous définissons avant de commencer quelles données l’outil peut utiliser et qui y a accès.', 'Before starting, we agree which data the tool may use and who has access.')],
      [t('Faut-il changer tous nos outils ?', 'Do we have to change all our tools?'), t('Non. Nous partons de ceux que vous utilisez déjà quand ils le permettent.', 'No. We start from the ones you already use wherever they allow it.')]] },
  { id: 'marketing', slug: t('reseaux-sociaux-publicite', 'social-media-advertising'), name: t('Réseaux sociaux et publicité', 'Social media and advertising'),
    short: t('Une présence régulière et des campagnes suivies, avec un rapport que vous comprenez.', 'A steady presence and monitored campaigns, with a report you can understand.'),
    desc: t('Gestion des réseaux sociaux et publicité en ligne à Kinshasa : calendrier de contenus, campagnes suivies et rapport clair. Berlin Wall Digital.', 'Social media management and online advertising in Kinshasa: content calendar, monitored campaigns and a clear report. Berlin Wall Digital.'),
    h1: t('Une présence régulière, des campagnes suivies', 'A steady presence, campaigns you can follow'),
    lead: t('Publier de temps en temps ne suffit pas. Nous préparons vos contenus, gérons vos publicités et vous montrons ce qu’elles rapportent en messages et en demandes.', 'Posting now and then is not enough. We prepare your content, manage your ads and show you what they bring in messages and enquiries.'),
    get: [
      [t('Un calendrier de contenus', 'A content calendar'), t('Vous savez ce qui sera publié et vous validez avant.', 'You know what will be published and approve it first.')],
      [t('Une identité cohérente', 'A consistent identity'), t('Les mêmes couleurs, le même ton, sur chaque réseau.', 'The same colours and the same tone on every network.')],
      [t('Un budget publicitaire séparé', 'A separate ad budget'), t('Le montant versé aux plateformes reste distinct de nos honoraires.', 'What you pay the platforms stays separate from our fees.')],
      [t('Un rapport lisible', 'A readable report'), t('Ce qui a fonctionné, ce qui n’a pas marché et la suite proposée.', 'What worked, what did not and what we suggest next.')],
    ],
    faq: [[t('Sur quels réseaux ?', 'Which networks?'), t('Ceux que vos clients utilisent. Nous en choisissons peu et nous les suivons bien.', 'The ones your customers use. We pick a few and look after them well.')],
      [t('Garantissez-vous un nombre de clients ?', 'Do you guarantee a number of customers?'), t('Non. Nous fixons des objectifs avec vous et nous mesurons les résultats réels.', 'No. We set goals with you and measure actual results.')]] },
  { id: 'video', slug: t('video', 'video'), name: t('Vidéo', 'Video'),
    short: t('Des vidéos courtes pour présenter, expliquer ou former, du script au montage.', 'Short videos to present, explain or train, from script to final edit.'),
    desc: t('Production de vidéos d’entreprise à Kinshasa : script, tournage ou avatar IA, voix, montage et sous-titres. Berlin Wall Digital, en français et en anglais.', 'Business video production in Kinshasa: script, filming or AI avatar, voice, editing and subtitles. Berlin Wall Digital, in French and English.'),
    h1: t('Expliquez votre activité en une vidéo', 'Explain your business in one video'),
    lead: t('Une vidéo bien écrite fait gagner du temps à vos clients. Nous nous occupons du script, de l’image, de la voix et du montage, avec ou sans tournage.', 'A well-written video saves your customers time. We handle the script, visuals, voice and editing, with or without filming.'),
    get: [
      [t('Un script validé d’abord', 'A script approved first'), t('Rien n’est produit avant votre accord sur le texte.', 'Nothing is produced until you agree on the text.')],
      [t('Tournage ou avatar IA', 'Filming or AI avatar'), t('Nous choisissons la formule qui convient à votre message et à votre budget.', 'We choose the format that suits your message and budget.')],
      [t('Des formats prêts à publier', 'Formats ready to publish'), t('Vertical pour les réseaux, horizontal pour le site ou une présentation.', 'Vertical for social media, horizontal for your site or a presentation.')],
      [t('Des sous-titres', 'Subtitles'), t('Votre message passe aussi quand le son est coupé.', 'Your message gets through with the sound off.')],
    ],
    faq: [[t('Dois-je apparaître à l’écran ?', 'Do I have to appear on screen?'), t('Non. Une voix, un avatar IA ou des images de votre activité peuvent suffire.', 'No. A voice, an AI avatar or footage of your business can be enough.')],
      [t('Puis-je demander des corrections ?', 'Can I ask for changes?'), t('Oui. Le nombre de révisions est écrit dans la proposition.', 'Yes. The number of revisions is written in the proposal.')]] },
  { id: 'training', slug: t('formations', 'training'), name: t('Formations IA et données', 'AI and data training'),
    short: t('Des ateliers pratiques en français pour équipes, enseignants et étudiants.', 'Practical workshops for teams, teachers and students.'),
    desc: t('Formations pratiques en IA et en données à Kinshasa pour équipes, enseignants et étudiants. Programme adapté au niveau du groupe. Berlin Wall Digital.', 'Practical AI and data training in Kinshasa for teams, teachers and students. Programme matched to the group’s level. Berlin Wall Digital.'),
    h1: t('Apprenez l’IA et les données par la pratique', 'Learn AI and data by doing'),
    lead: t('Vos équipes apprennent sur des exemples proches de leur travail et repartent avec des méthodes qu’elles peuvent appliquer le lendemain.', 'Your team learns on examples close to their own work and leaves with methods they can apply the next day.'),
    get: [
      [t('Un programme adapté', 'A tailored programme'), t('Le contenu part du niveau et du métier des participants.', 'Content starts from the level and jobs of participants.')],
      [t('Des exercices concrets', 'Hands-on exercises'), t('On manipule les outils pendant la séance.', 'People use the tools during the session.')],
      [t('Des supports à garder', 'Materials to keep'), t('Chaque participant repart avec les documents de la formation.', 'Every participant leaves with the course documents.')],
      [t('Un usage responsable', 'Responsible use'), t('Vérifier les réponses de l’IA et protéger les données fait partie du programme.', 'Checking AI answers and protecting data are part of the programme.')],
    ],
    faq: [[t('Faut-il un niveau technique ?', 'Is technical experience needed?'), t('Non pour les ateliers d’initiation. Nous vérifions le niveau du groupe avant de fixer le programme.', 'Not for introductory workshops. We check the group’s level before setting the programme.')],
      [t('Où se déroule la formation ?', 'Where does the training take place?'), t('Le lieu et le format sont convenus avec vous avant la proposition.', 'We agree the venue and format with you before the proposal.')]] },
];

export const service = {
  getTitle: t('Ce que vous obtenez', 'What you get'),
  faqTitle: t('Questions fréquentes', 'Common questions'),
  others: t('Nos autres services', 'Our other services'),
};

export const form = {
  title: t('Décrivez votre projet', 'Describe your project'),
  intro: t('Trois étapes courtes. À la fin, WhatsApp s’ouvre avec votre message déjà rédigé.', 'Three short steps. At the end, WhatsApp opens with your message already written.'),
  direct: t('Vous préférez parler directement ?', 'Prefer to talk directly?'),
  stepOf: t('Étape {n} sur 3', 'Step {n} of 3'),
  q1: t('De quoi avez-vous besoin ?', 'What do you need?'),
  other: t('Autre ou je ne sais pas encore', 'Something else, or not sure yet'),
  q2: t('Quel est votre cadre ?', 'What are you working with?'),
  budget: t('Budget estimatif', 'Estimated budget'),
  budgets: [t('À discuter', 'To discuss'), t('Moins de 500 $', 'Under $500'), t('500 à 1 500 $', '$500 to $1,500'), t('1 500 à 5 000 $', '$1,500 to $5,000'), t('Plus de 5 000 $', 'Over $5,000')],
  when: t('Quand voulez-vous commencer ?', 'When would you like to start?'),
  whens: [t('Dès que possible', 'As soon as possible'), t('Dans les 3 mois', 'Within 3 months'), t('Je me renseigne', 'I am exploring')],
  details: t('Votre projet en quelques mots (facultatif)', 'Your project in a few words (optional)'),
  detailsHint: t('Exemple : je vends des matériaux et je veux recevoir des commandes en ligne.', 'Example: I sell building materials and want to take orders online.'),
  q3: t('Comment vous joindre ?', 'How can we reach you?'),
  name: t('Votre nom', 'Your name'),
  org: t('Entreprise ou organisation (facultatif)', 'Company or organisation (optional)'),
  phone: t('Téléphone ou WhatsApp', 'Phone or WhatsApp'),
  email: t('E-mail (facultatif)', 'Email (optional)'),
  consent: t('En envoyant, vous transmettez ces informations à BWD pour traiter votre demande.', 'By sending, you share these details with BWD so we can handle your request.'),
  more: t('En savoir plus', 'Learn more'),
  next: t('Continuer', 'Continue'),
  back: t('Retour', 'Back'),
  send: t('Envoyer sur WhatsApp', 'Send on WhatsApp'),
  errService: t('Choisissez un service pour continuer.', 'Choose a service to continue.'),
  errName: t('Indiquez votre nom.', 'Enter your name.'),
  errPhone: t('Indiquez un numéro complet, par exemple +243 800 000 000.', 'Enter a full number, for example +243 800 000 000.'),
  errEmail: t('Vérifiez l’adresse e-mail, par exemple nom@entreprise.com.', 'Check the email address, for example name@company.com.'),
  doneTitle: t('Appuyez sur Envoyer dans WhatsApp', 'Press Send in WhatsApp'),
  doneText: t('Votre message est prêt. Si WhatsApp ne s’est pas ouvert, utilisez le bouton ci-dessous ou copiez le texte.', 'Your message is ready. If WhatsApp did not open, use the button below or copy the text.'),
  doneSaved: t('Nous avons aussi reçu une copie de votre demande.', 'We have also received a copy of your request.'),
  open: t('Ouvrir WhatsApp', 'Open WhatsApp'),
  copy: t('Copier le message', 'Copy the message'),
  copied: t('Message copié', 'Message copied'),
  edit: t('Modifier ma demande', 'Edit my request'),
  msgHello: t('Bonjour Berlin Wall Digital, je souhaite discuter d’un projet.', 'Hello Berlin Wall Digital, I would like to discuss a project.'),
  msg: { service: t('Besoin', 'Need'), budget: t('Budget', 'Budget'), when: t('Démarrage', 'Start'), details: t('Projet', 'Project'), name: t('Nom', 'Name'), organization: t('Organisation', 'Organisation'), phone: t('Téléphone', 'Phone'), email: t('E-mail', 'Email') },
};

export const privacy = {
  slug: t('confidentialite', 'privacy'),
  title: t('Confidentialité', 'Privacy'),
  desc: t('Comment Berlin Wall Digital utilise les informations envoyées depuis ce site.', 'How Berlin Wall Digital uses information sent from this site.'),
  body: [
    [t('Ce que vous nous envoyez', 'What you send us'), t('Le formulaire demande votre nom, votre numéro et votre besoin. L’organisation, l’e-mail et la description sont facultatifs. N’y indiquez ni mot de passe ni information bancaire.', 'The form asks for your name, number and need. Organisation, email and description are optional. Do not include passwords or bank details.')],
    [t('Où vont ces informations', 'Where it goes'), t('Le formulaire prépare un message que vous envoyez vous-même par WhatsApp. Une copie peut être enregistrée par Netlify, l’hébergeur de ce site, pour que votre demande ne se perde pas.', 'The form prepares a message that you send yourself on WhatsApp. A copy may be stored by Netlify, which hosts this site, so your request is not lost.')],
    [t('Pourquoi nous les utilisons', 'Why we use it'), t('Uniquement pour répondre à votre demande et préparer une proposition. Nous ne vendons pas vos informations.', 'Only to answer your request and prepare a proposal. We do not sell your information.')],
    [t('Cookies et suivi', 'Cookies and tracking'), t('Ce site n’utilise ni cookie publicitaire ni outil de suivi. Les liens vers WhatsApp et les réseaux sociaux mènent à des services qui ont leurs propres règles.', 'This site uses no advertising cookies and no tracking tools. Links to WhatsApp and social networks lead to services with their own rules.')],
    [t('Consulter ou supprimer vos informations', 'See or delete your information'), t('Écrivez-nous sur WhatsApp au +243 802 782 884 et indiquez le numéro utilisé dans votre demande.', 'Message us on WhatsApp at +243 802 782 884 and mention the number used in your request.')],
  ],
};

export const thanks = { title: t('Demande reçue', 'Request received'), text: t('Merci. Votre demande est arrivée chez Berlin Wall Digital. Pour aller plus vite, écrivez-nous aussi sur WhatsApp.', 'Thank you. Your request has reached Berlin Wall Digital. To move faster, message us on WhatsApp too.') };
export const missing = { title: t('Cette page n’existe pas', 'This page does not exist'), text: t('L’adresse a peut-être changé. Retournez à l’accueil ou écrivez-nous.', 'The address may have changed. Go back to the home page or message us.') };
