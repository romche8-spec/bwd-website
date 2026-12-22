// About page and guides, French first. Re-exported by content.mjs, so scripts/check.mjs covers the translations.
// A guide answers a question buyers really ask. State only what BWD can stand behind: no prices, client counts or guarantees.
const t = (fr, en) => ({ fr, en });

export const about = {
  slug: t('a-propos', 'about'),
  name: t('À propos', 'About'),
  title: t('À propos de Berlin Wall Digital, agence digitale à Kinshasa', 'About Berlin Wall Digital, a digital agency in Kinshasa'),
  desc: t('Berlin Wall Digital (BWD) est une agence digitale basée à Kinshasa, en RDC. Services, clients, langues, façon de travailler et contact.', 'Berlin Wall Digital (BWD) is a digital agency based in Kinshasa, DR Congo. Services, clients, languages, way of working and contact.'),
  h1: t('Une agence digitale basée à Kinshasa', 'A digital agency based in Kinshasa'),
  lead: t('Berlin Wall Digital (BWD) conçoit des sites web, des applications et des automatisations, gère des réseaux sociaux, produit des vidéos et forme des équipes à l’IA et aux données. Nous travaillons en français et en anglais.', 'Berlin Wall Digital (BWD) builds websites, applications and automations, manages social media, produces videos and trains teams in AI and data. We work in French and English.'),
  factsTitle: t('BWD en bref', 'BWD at a glance'),
  facts: [
    [t('Nom', 'Name'), t('Berlin Wall Digital, ou BWD', 'Berlin Wall Digital, or BWD')],
    [t('Ville', 'City'), t('Kinshasa, République démocratique du Congo', 'Kinshasa, Democratic Republic of the Congo')],
    [t('Zone de travail', 'Where we work'), t('Kinshasa, et à distance pour les autres villes et pays', 'Kinshasa, and remotely for other cities and countries')],
    [t('Langues', 'Languages'), t('Français et anglais', 'French and English')],
    [t('Clients', 'Clients'), t('PME et entreprises, écoles et universités, ONG et organisations internationales, institutions publiques, centres de formation', 'Small and established businesses, schools and universities, NGOs and international organisations, public institutions, training centres')],
    [t('WhatsApp et téléphone', 'WhatsApp and phone'), t('+243 802 782 884', '+243 802 782 884')],
  ],
  howTitle: t('Notre façon de travailler', 'How we work'),
  how: [
    t('Chaque projet commence par une démonstration ou une consultation. Vous voyez ce qui est possible avant de recevoir un prix.', 'Every project starts with a demonstration or a consultation. You see what is possible before you receive a price.'),
    t('Vous recevez ensuite une proposition écrite qui fixe le périmètre, le calendrier et le montant. Rien n’est lancé sans votre accord.', 'You then receive a written proposal that sets the scope, the schedule and the amount. Nothing starts without your agreement.'),
    t('Nous ne promettons ni un nombre de clients ni une première place sur Google. Nous fixons des objectifs avec vous et nous mesurons les résultats réels.', 'We promise neither a number of customers nor first place on Google. We set goals with you and measure actual results.'),
  ],
};

export const guidesUi = {
  title: t('Guides pour bien choisir', 'Guides to help you choose'),
  service: t('Le service lié à ce guide', 'The service behind this guide'),
  more: t('Autres guides', 'Other guides'),
  updated: t('Mis à jour le', 'Updated on'),
};

export const guides = [
  { id: 'guide-price', service: 'website', date: '2026-12-22',
    slug: t('guides/prix-site-web-kinshasa', 'guides/website-cost-kinshasa'),
    name: t('De quoi dépend le prix d’un site web à Kinshasa ?', 'What decides the price of a website in Kinshasa?'),
    title: t('Prix d’un site web à Kinshasa : ce qui le fait varier', 'Website cost in Kinshasa: what makes it change'),
    desc: t('Nombre de pages, textes, paiement, langues, entretien : ce qui fait monter ou baisser le prix d’un site web à Kinshasa, et comment comparer deux devis.', 'Pages, copy, payments, languages, upkeep: what raises or lowers the price of a website in Kinshasa, and how to compare two quotes.'),
    lead: t('Le prix d’un site dépend surtout de ce qu’il doit faire, de qui prépare les textes et les photos, et de l’entretien après le lancement. Le nombre de pages compte moins qu’on ne le pense.', 'The price of a website depends mostly on what it has to do, who prepares the text and photos, and the upkeep after launch. The number of pages matters less than people think.'),
    body: [
      [t('Ce qui fait monter le prix', 'What raises the price'), [
        t('Une fonction à construire : paiement en ligne, espace client, réservation, catalogue avec stock.', 'Something to build: online payment, a customer area, bookings, a catalogue with stock.'),
        t('Des contenus à créer : rédaction, photos, vidéo, traduction.', 'Content to create: writing, photos, video, translation.'),
        t('Un lien avec un autre outil, comme un logiciel de gestion ou une base de clients.', 'A connection to another tool, such as management software or a customer database.'),
        t('Un délai très court.', 'A very short deadline.'),
      ]],
      [t('Ce qui le fait baisser', 'What lowers it'), [
        t('Des textes, un logo et des photos déjà prêts.', 'Text, a logo and photos that are ready.'),
        t('Une première version limitée à l’essentiel, puis des ajouts quand le site rapporte des demandes.', 'A first version limited to the essentials, with additions once the site brings enquiries.'),
        t('Une seule personne chez vous qui valide, au lieu de plusieurs avis successifs.', 'One person on your side who approves, instead of several rounds of opinions.'),
      ]],
      [t('Les frais qui reviennent chaque année', 'Costs that come back every year'), [
        t('Le nom de domaine, qui se renouvelle.', 'The domain name, which has to be renewed.'),
        t('L’hébergement et, si besoin, les adresses e-mail professionnelles.', 'Hosting and, if needed, professional email addresses.'),
        t('L’entretien : mises à jour, sauvegardes, corrections et nouveaux contenus.', 'Upkeep: updates, backups, fixes and new content.'),
      ]],
      [t('Comment comparer deux devis', 'How to compare two quotes'), [
        t('Vérifiez que les deux couvrent les mêmes pages, les mêmes langues et les mêmes fonctions.', 'Check that both cover the same pages, languages and functions.'),
        t('Additionnez la création et les frais annuels sur trois ans.', 'Add up the build and the yearly costs over three years.'),
        t('Demandez qui fournit les textes et combien de corrections sont incluses.', 'Ask who supplies the text and how many rounds of changes are included.'),
        t('Demandez au nom de qui sont enregistrés le domaine et l’hébergement. La bonne réponse est : au vôtre.', 'Ask in whose name the domain and hosting are registered. The right answer is yours.'),
      ]],
      [t('Et chez BWD ?', 'And at BWD?'), t('Nous ne publions pas de tarif, car deux sites de même taille peuvent demander un travail très différent. Après une démonstration ou une consultation, vous recevez une proposition écrite avec un montant précis.', 'We do not publish a price list, because two sites of the same size can need very different work. After a demonstration or a consultation, you receive a written proposal with an exact amount.')],
    ] },
  { id: 'guide-agency', service: 'website', date: '2026-12-22',
    slug: t('guides/choisir-agence-web-kinshasa', 'guides/choose-web-agency-kinshasa'),
    name: t('Comment choisir une agence web à Kinshasa ?', 'How do you choose a web agency in Kinshasa?'),
    title: t('Choisir une agence web à Kinshasa : 7 vérifications', 'Choosing a web agency in Kinshasa: 7 checks'),
    desc: t('Sept vérifications simples avant de signer avec une agence web à Kinshasa : références, propriété du domaine, mobile, devis écrit, entretien et acompte.', 'Seven simple checks before you sign with a web agency in Kinshasa: references, domain ownership, mobile, written quote, upkeep and deposit.'),
    lead: t('Demandez à voir des sites en ligne, exigez un devis écrit et assurez-vous que le nom de domaine sera à votre nom. Ces trois points évitent la plupart des mauvaises surprises.', 'Ask to see live sites, insist on a written quote and make sure the domain name will be in your name. Those three points prevent most bad surprises.'),
    body: [
      [t('Avant de signer, vérifiez sept points', 'Check seven points before you sign'), [
        t('Des sites en ligne. Ouvrez-les vous-même sur votre téléphone, avec votre connexion habituelle.', 'Live sites. Open them yourself on your phone, on your usual connection.'),
        t('La propriété. Le domaine, l’hébergement et les contenus doivent rester à vous si vous changez de prestataire.', 'Ownership. The domain, the hosting and the content must stay yours if you change provider.'),
        t('Un devis écrit. Il précise les pages, les langues, le calendrier, les corrections incluses et le montant.', 'A written quote. It states the pages, languages, schedule, rounds of changes included and amount.'),
        t('Le contact. Un visiteur doit pouvoir vous écrire sur WhatsApp ou vous appeler sans chercher.', 'Contact. A visitor should be able to message you on WhatsApp or call you without searching.'),
        t('La sécurité. Demandez comment sont gérés les accès, les sauvegardes et les mises à jour.', 'Security. Ask how access, backups and updates are handled.'),
        t('L’après-lancement. Qui corrige une panne, sous quel délai et à quel prix ?', 'After launch. Who fixes a fault, how fast and at what price?'),
        t('Le paiement. Liez chaque versement à une étape que vous pouvez voir.', 'Payment. Tie each instalment to a step you can see.'),
      ]],
      [t('Les signes qui doivent vous alerter', 'Warning signs'), [
        t('On vous promet la première place sur Google. Personne ne peut la garantir.', 'You are promised first place on Google. Nobody can guarantee it.'),
        t('On refuse de vous donner les accès de votre propre site.', 'You are refused the access details for your own site.'),
        t('On vous donne un prix sans vous avoir posé de questions sur votre activité.', 'You are given a price before anyone asks about your business.'),
      ]],
      [t('Agence, indépendant ou équipe interne ?', 'Agency, freelancer or in-house team?'), t('Un indépendant convient souvent à un petit site bien défini. Une agence est utile quand le projet mêle plusieurs métiers, comme le design, le développement, les textes et la vidéo. Une équipe interne se justifie quand le site change chaque semaine.', 'A freelancer often suits a small, well-defined site. An agency helps when the project mixes several trades, such as design, development, writing and video. An in-house team makes sense when the site changes every week.')],
      [t('Appliquez cette liste à BWD aussi', 'Apply this list to BWD too'), t('Visitez les sites présentés sur notre page d’accueil, puis posez-nous ces sept questions. Vous voyez une démonstration ou vous avez une consultation avant de recevoir une proposition écrite.', 'Visit the sites shown on our home page, then ask us these seven questions. You see a demonstration or have a consultation before you receive a written proposal.')],
    ] },
  { id: 'guide-facebook', service: 'marketing', date: '2026-12-22',
    slug: t('guides/site-web-facebook-ou-whatsapp', 'guides/website-facebook-or-whatsapp'),
    name: t('Site web, page Facebook ou WhatsApp Business : par où commencer ?', 'Website, Facebook page or WhatsApp Business: where to start?'),
    title: t('Site web, Facebook ou WhatsApp Business : que choisir ?', 'Website, Facebook or WhatsApp Business: which one?'),
    desc: t('Faut-il un site web si vous avez déjà une page Facebook et WhatsApp ? À quoi sert chaque outil et dans quel ordre les mettre en place pour une PME en RDC.', 'Do you need a website if you already have a Facebook page and WhatsApp? What each tool is for, and the order to set them up for a small business in DR Congo.'),
    lead: t('Commencez par WhatsApp Business pour répondre, puis Facebook pour vous faire connaître. Ajoutez un site quand des clients vous cherchent sur Google, comparent des prestataires ou demandent des informations sérieuses avant de payer.', 'Start with WhatsApp Business to answer people, then Facebook to become known. Add a website when customers look for you on Google, compare suppliers or want solid information before they pay.'),
    body: [
      [t('Ce que chaque outil fait bien', 'What each tool does well'), [
        t('WhatsApp Business : répondre vite, montrer un petit catalogue et garder le contact avec un client.', 'WhatsApp Business: answer quickly, show a small catalogue and stay in touch with a customer.'),
        t('Facebook et Instagram : se faire découvrir, montrer la vie de l’entreprise et diffuser de la publicité.', 'Facebook and Instagram: get discovered, show the life of the business and run advertising.'),
        t('Une fiche d’établissement Google : apparaître dans la recherche et sur Maps, avec des avis.', 'A Google Business Profile: appear in Search and on Maps, with reviews.'),
        t('Un site web : expliquer votre offre en détail, être trouvé sur Google et donner une adresse officielle à votre entreprise.', 'A website: explain your offer in detail, be found on Google and give your business an official address online.'),
      ]],
      [t('Quand un site devient nécessaire', 'When a website becomes necessary'), [
        t('Vous répondez aux mêmes questions tous les jours.', 'You answer the same questions every day.'),
        t('Vous visez des entreprises, des ONG ou des institutions, qui vérifient un fournisseur avant de le contacter.', 'You target companies, NGOs or institutions, which check a supplier before making contact.'),
        t('Vous dépendez d’une seule page que vous pourriez perdre.', 'You depend on a single page that you could lose.'),
        t('Vous payez de la publicité sans page claire où envoyer les visiteurs.', 'You pay for advertising with no clear page to send visitors to.'),
      ]],
      [t('Dans quel ordre avancer', 'The order to follow'), t('Mettez d’abord le même nom, le même numéro et la même description partout. Créez ensuite votre fiche Google, puis un site simple qui mène à WhatsApp. Lancez la publicité en dernier, quand un visiteur trouve facilement ce qu’il cherche.', 'First, use the same name, number and description everywhere. Then create your Google profile, followed by a simple website that leads to WhatsApp. Start advertising last, once a visitor can easily find what they need.')],
      [t('Une erreur fréquente', 'A common mistake'), t('Ouvrir des comptes sur cinq réseaux et n’en suivre aucun. Mieux vaut un seul canal où vous répondez chaque jour.', 'Opening accounts on five networks and looking after none. One channel where you answer every day is worth more.')],
    ] },
];
