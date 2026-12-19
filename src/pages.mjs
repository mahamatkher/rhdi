import { icon } from './icons.mjs';

export const CONFIG = {
  // true : bandeau « Site en préparation » + pages masquées aux moteurs de recherche.
  // Passer à false seulement après l'accord écrit de RHDI (voir A-VALIDER.md).
  preview: true,
  // Adresse finale sans barre oblique, ex. 'https://www.exemple.org' (active canonical, hreflang et sitemap).
  url: 'https://mahamatkher.github.io/rhdi',
  email: 'rhdi.ong@gmail.com',
  phones: ['+235 66 20 04 44', '+235 99 40 38 99'],
};

const AREAS = [
  { id: 'jeunes', alt: { fr: 'Salle de classe vide avec des bancs en bois et un tableau noir.', en: 'Empty classroom with wooden benches and a blackboard.' }, icon: 'users', fr: ['Autonomisation des jeunes', 'Renforcer les compétences, l’initiative et l’employabilité des jeunes — domaine prioritaire.', 'Source : Tadamon Academy'], en: ['Youth empowerment', 'Strengthening young people’s skills, initiative and employability — priority area.', 'Source: Tadamon Academy'] },
  { id: 'sante', alt: { fr: 'Personnes vues de dos devant un dépôt pharmaceutique.', en: 'People seen from behind outside a pharmacy.' }, icon: 'health', fr: ['Santé', 'Promotion de la santé communautaire, de la prévention et de l’hygiène.', 'Source : profil Tadamon'], en: ['Health', 'Promoting community health, prevention and hygiene.', 'Source: Tadamon profile'] },
  { id: 'eau', alt: { fr: 'Silhouettes de deux personnes tournant les manivelles d’un puits.', en: 'Silhouettes of two people turning the handles of a well.' }, icon: 'water', fr: ['Eau, hygiène et assainissement', 'Accès à l’eau, assainissement et bonnes pratiques d’hygiène (EHA).', 'Source : profil Tadamon'], en: ['Water, sanitation and hygiene', 'Access to water, sanitation and good hygiene practices (WASH).', 'Source: Tadamon profile'] },
  { id: 'agriculture', alt: { fr: 'Parcelles de radis blancs irriguées au Tchad.', en: 'Irrigated plots of white radish in Chad.' }, icon: 'sprout', fr: ['Agriculture et développement rural', 'Horticulture, activités agricoles et génération de revenus en milieu rural.', 'Source : profil Tadamon'], en: ['Agriculture and rural development', 'Horticulture, farming activities and income generation in rural areas.', 'Source: Tadamon profile'] },
  { id: 'climat', alt: { fr: 'Vallée d’acacias au pied de falaises de grès.', en: 'Valley of acacia trees below sandstone cliffs.' }, icon: 'climate', fr: ['Changement climatique', 'Renforcer la résilience des communautés face aux effets du climat.', 'Source : profil Tadamon'], en: ['Climate change', 'Strengthening communities’ resilience to the effects of climate change.', 'Source: Tadamon profile'] },
];

// Photos d'illustration (pas des activités de RHDI) : auteur, licence et lien affichés sur la page « Crédits photos ».
const CREDITS = [
  { img: 'jeunes', title: 'Classroom', by: 'ssilberman', lic: 'CC BY 2.0', page: 'https://www.flickr.com/photos/26016052@N00/28169311106' },
  { img: 'sante', title: 'Pharmacie Yasmine', by: 'VOA / André Kodmadjingar', lic: 'PD', page: 'https://commons.wikimedia.org/wiki/File:Pharmacie_Yasmine.jpg' },
  { img: 'eau', title: 'Peter Nicholls (132)', by: 'Pump Aid', lic: 'CC BY 2.0', page: 'https://www.flickr.com/photos/35332977@N07/8533146243' },
  { img: 'agriculture', title: 'Radis blanc (Tchad) 4', by: 'Abdeldjelil Souleyman', lic: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Radis_blanc_(_Tchad)4.jpg' },
  { img: 'climat', title: 'Acacia Trees', by: 'D-Stanley', lic: 'CC BY 2.0', page: 'https://www.flickr.com/photos/79721788@N00/24227057806' },
  { img: 'projet', title: 'Champs maraîchage au Lac Mbawane', by: 'SOWDIGITAL', lic: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Champs_mara%C3%AEchage_au_Lac_Mbawane.jpg', where: ['Sénégal', 'Senegal'] },
  { img: 'b-desert', title: 'Shifting Saharan Sands', by: 'David Stanley', lic: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Shifting_Saharan_Sands_(24430380421).jpg' },
];
const LICENSES = { 'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/', 'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/' };

// Image AVIF avec repli WebP ; tag = mention affichée sur la photo
export const pic = ({ base }, name, alt, [w, h], { tag = '', eager = false, small = '' } = {}) => {
  const set = (ext) => small ? `${base}assets/${small}.${ext} 600w, ${base}assets/${name}.${ext} ${w}w` : `${base}assets/${name}.${ext}`;
  const sizes = small ? ' sizes="(max-width:767px) 100vw, 67vw"' : '';
  return `<span class="pic"><picture><source srcset="${set('avif')}"${sizes} type="image/avif"><img src="${base}assets/${name}.webp"${small ? ` srcset="${set('webp')}"${sizes}` : ''} width="${w}" height="${h}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>${tag ? `<span class="tag">${tag}</span>` : ''}</span>`;
};
const ILLUS = { fr: 'Photo d’illustration', en: 'Illustrative photo' };
const btn = (href, label, cls = '') => `<a class="btn ${cls}" href="${href}">${label}</a>`;
const areaCards = (c, home) => `<div class="cards five">${AREAS.map((a) => `<article class="card"${home ? '' : ` id="${a.id}"`}>${pic(c, a.id, a.alt[c.lang], [600, 400], { tag: ILLUS[c.lang] })}<div class="body"><p class="kind">${icon(a.icon)}${a[c.lang][2]}</p><h3>${a[c.lang][0]}</h3><p>${a[c.lang][1]}</p>${home ? `<a class="go" href="${c.href('areas')}#${a.id}">${c.t('En savoir plus', 'Learn more')}<span class="sr"> : ${a[c.lang][0]}</span></a>` : ''}</div></article>`).join('')}</div>`;
const projectPic = (c) => pic(c, 'projet', c.t('Jardin maraîcher verdoyant, une personne penchée au travail au loin.', 'Green market garden with a person bent over at work in the distance.'), [600, 400], { tag: ILLUS[c.lang] });
const campaign = ({ t }) => ({
  title: t('Hygiène et développement agricole pour les filles', 'Hygiene and agricultural development for girls'),
  place: t('Lycée Josephine Bakita, Tchad', 'Josephine Bakita High School, Chad'),
  badges: `<div class="badges"><span class="badge amber">${t('Collecte hors ligne', 'Offline fundraising')}</span><span class="badge">${t('Campagne Tadamon', 'Tadamon campaign')}</span></div>`,
});
const empty = (title, text, extra = '', attrs = '') => `<div class="empty"${attrs}>${icon('info')}<h2>${title}</h2><p>${text}</p>${extra}</div>`;
const aboutText = ({ t }) => t(
  'Résilience Humanitaire et Développement Intégré (RHDI) est une organisation communautaire à but non lucratif de portée nationale. Elle figure parmi les organisations de la société civile tchadienne référencées par l’initiative Tadamon, qui identifie l’autonomisation des jeunes comme son domaine prioritaire.',
  'Résilience Humanitaire et Développement Intégré (RHDI — Humanitarian Resilience and Integrated Development) is a community-based non-profit organization with national scope. It is among the Chadian civil-society organizations listed by the Tadamon initiative, which identifies youth empowerment as its priority area.');
const band = ({ t }) => `
<section class="band"><div class="wrap">
  <div><p class="eyebrow">${t('Participation institutionnelle', 'Institutional participation')}</p>
  <h2>${t('Participant à la Tadamon Crowdfunding Academy — novembre 2023 à janvier 2024', 'Participant in the Tadamon Crowdfunding Academy — November 2023 to January 2024')}</h2>
  <p>${t('RHDI figure parmi les 24 organisations de la société civile tchadienne sélectionnées pour ce programme d’accompagnement au financement participatif.', 'RHDI is among the 24 Chadian civil-society organizations selected for this crowdfunding support programme.')}</p></div>
  <div class="aside"><b>${t('À noter', 'Please note')}</b><p>${t('Cette participation ne constitue pas une accréditation de l’ONU, de la BID ou du gouvernement.', 'This participation does not constitute accreditation by the UN, the IsDB or the government.')}</p></div>
</div></section>`;
const coords = ({ t, tel }) => `<ul class="coords">
  <li>${icon('mail')}<div><small>${t('E-mail', 'Email')}</small><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></div></li>
  ${CONFIG.phones.map((n) => `<li>${icon('phone')}<div><small>${t('Téléphone', 'Phone')}</small><a href="${tel(n)}">${n}</a></div></li>`).join('')}
  <li>${icon('pin')}<div><small>${t('Siège', 'Head office')}</small><b>${t('Adresse en cours de confirmation', 'Address being confirmed')}</b></div></li>
</ul>`;

function home(c) {
  const { t, href } = c, p = campaign(c);
  return `
<section class="panel">
  ${pic(c, 'hero', t('Deux personnes se serrent la main dans une cour ensoleillée ; l’une porte un gilet beige et tient un dossier rouge.', 'Two people shake hands in a sunny courtyard; one wears a beige vest and holds a red folder.'), [1000, 652], { eager: true, small: 'hero-s', tag: t('Image retouchée — lieu, date et activité à confirmer', 'Retouched image — place, date and activity to be confirmed') })}
  <div><p class="over">${t('Organisation de la société civile, Tchad', 'Civil-society organization, Chad')}</p>
  <h1>${t('Résilience humanitaire et développement intégré au Tchad', 'Humanitarian resilience and integrated development in Chad')}</h1>
  <p>${t('RHDI s’engage pour l’autonomisation des jeunes, la santé, l’eau et l’hygiène, l’agriculture et le climat.', 'RHDI is committed to youth empowerment, health, water and hygiene, agriculture and climate.')}</p>
  ${btn(href('areas'), t('Découvrir nos domaines', 'Explore our areas of work'), 'white')}</div>
</section>

<section class="grey"><div class="wrap">
  <div class="title"><h2 class="h2">${t('Nos cinq domaines d’activité', 'Our five areas of activity')}</h2></div>
  ${areaCards(c, true)}
</div></section>

<section><div class="wrap"><div class="title" style="margin-bottom:0">
  <h2 class="h2">${t('Une organisation tchadienne au service des communautés', 'A Chadian organization serving communities')}</h2>
  <p class="lead">${aboutText(c)}</p>
  ${btn(href('about'), t('En savoir plus sur RHDI', 'Learn more about RHDI'))}
</div></div></section>

<section class="grey"><div class="wrap">
  <div class="title"><h2 class="h2">${t('Projet à la une', 'Featured project')}</h2></div>
  <article class="wide">
    ${projectPic(c)}
    <div class="body">${p.badges}<h3>${p.title}</h3><p class="place">${icon('pin')}${p.place}</p>
    <p>${t('Assiduité scolaire, hygiène menstruelle et formation agricole génératrice de revenus pour les filles.', 'School attendance, menstrual hygiene and income-generating agricultural training for girls.')}</p>
    <p class="small">${t('Description de campagne — statut actuel à confirmer.', 'Campaign description — current status to be confirmed.')}</p>
    ${btn(href('projects'), t('Voir le projet', 'View the project'))}</div>
  </article>
</div></section>
${band(c)}
<section class="panel end">
  ${pic(c, 'b-desert', t('Dunes et plateaux rocheux du Sahara.', 'Dunes and rocky plateaus of the Sahara.'), [1024, 353], { tag: ILLUS[c.lang] })}
  <div><h2 class="h2">${t('Agissons ensemble', 'Let’s act together')}</h2>
  <p>${t('Bénévolat, partenariat ou soutien : rejoignez RHDI.', 'Volunteering, partnership or support: join RHDI.')}</p>
  ${btn(href('join'), t('Nous rejoindre', 'Get involved'), 'white')}${btn(href('contact'), t('Nous contacter', 'Contact us'), 'white')}</div>
</section>`;
}

const about = (c) => {
  const { t } = c;
  const pending = t(
    ['Statut juridique et enregistrement', 'Historique et date de création', 'Direction et gouvernance', 'Mission, vision et valeurs', 'Adresse du siège'],
    ['Legal status and registration', 'History and founding date', 'Leadership and governance', 'Mission, vision and values', 'Head office address']);
  return `
<section class="first"><div class="wrap narrow">
  <p class="lead">${t('Elle figure parmi les organisations de la société civile tchadienne référencées par l’initiative Tadamon, qui identifie l’autonomisation des jeunes comme son domaine prioritaire.', 'It is among the Chadian civil-society organizations listed by the Tadamon initiative, which identifies youth empowerment as its priority area.')}</p>
  <div class="note"><h2>${icon('info')}${t('Informations en cours de confirmation avec RHDI', 'Information being confirmed with RHDI')}</h2>
  <ul>${pending.map((x) => `<li>${x}</li>`).join('')}</ul></div>
</div></section>${band(c)}`;
};

const areas = (c) => { const { t } = c; return `<section class="first"><div class="wrap"><h2 class="sr">${t('Liste des domaines', 'List of areas')}</h2>${areaCards(c)}
${empty(t('Programmes par domaine', 'Programmes by area'), t('Les programmes, lieux et dates liés à chaque domaine seront publiés après validation des documents par RHDI.', 'Programmes, locations and dates for each area will be published once RHDI has validated the documents.'))}</div></section>`; };

const projects = (c) => {
  const { t } = c, p = campaign(c);
  const filters = [['all', 'Tous', 'All'], ['active', 'En cours', 'Active'], ['planned', 'Prévus', 'Planned'], ['completed', 'Terminés', 'Completed'], ['archived', 'Archivés', 'Archived']];
  const goals = t(
    ['Améliorer l’assiduité scolaire des filles', 'Fournir des fournitures scolaires', 'Distribuer des kits d’hygiène menstruelle', 'Calendriers menstruels confidentiels', 'Former à l’horticulture et à l’agriculture', 'Initier aux techniques commerciales'],
    ['Improve girls’ school attendance', 'Provide school supplies', 'Distribute menstrual hygiene kits', 'Confidential menstrual calendars', 'Train in horticulture and agriculture', 'Introduce business techniques']);
  // data-status : active | planned | completed | archived ; « unconfirmed » n'apparaît que dans « Tous »
  return `
<section class="first"><div class="wrap narrow">
  <div class="filters" role="group" aria-label="${t('Filtrer par statut', 'Filter by status')}" hidden>${filters.map(([v, fr, en], i) => `<button type="button" value="${v}" aria-pressed="${!i}">${t(fr, en)}</button>`).join('')}</div>
  <article class="detail" data-status="unconfirmed">
    ${p.badges}<h2 class="h2">${p.title}</h2><p class="place">${icon('pin')}${p.place}</p>
    <p class="lead">${t('Une campagne pour améliorer l’assiduité scolaire des filles en associant hygiène menstruelle, fournitures scolaires et formation aux activités agricoles génératrices de revenus.', 'A campaign to improve girls’ school attendance by combining menstrual hygiene, school supplies and training in income-generating agricultural activities.')}</p>
    <h3>${t('Objectifs', 'Objectives')}</h3>
    <ul class="checks">${goals.map((x) => `<li>${icon('check')}<span>${x}</span></li>`).join('')}</ul>
    <div class="team"><b>${t('Équipe projet', 'Project team')}</b><span>${t('1 chef de projet', '1 project manager')}</span><span>${t('1 resp. administratif et financier', '1 administrative and financial manager')}</span><span>${t('2 animateurs', '2 facilitators')}</span></div>
    <p class="small info">${icon('info')}<span>${t('Description de campagne — ne constitue pas un bilan d’impact. Statut actuel à confirmer.', 'Campaign description — not an impact report. Current status to be confirmed.')}</span></p>
  </article>
  ${empty(t('Projets terminés', 'Completed projects'), t('Les projets terminés seront ajoutés avec leurs rapports de fin de projet et la confirmation des partenaires.', 'Completed projects will be added with their final reports and confirmation from partners.'), '', ' data-status="completed"')}
  <div role="status">${empty(t('Aucun projet publié avec ce statut', 'No published project with this status'), t('Un projet apparaît ici dès que son statut est confirmé par RHDI.', 'A project appears here once RHDI has confirmed its status.'), '', ' id="no-project" hidden')}</div>
</div></section>`;
};

const partners = (c) => `${band(c)}<section><div class="wrap">${empty(c.t('Partenaires institutionnels et financiers', 'Institutional and funding partners'), c.t('Les partenaires seront affichés uniquement sur la base d’accords signés, de conventions ou de confirmations écrites.', 'Partners will be shown only on the basis of signed agreements, memoranda or written confirmation.'), btn(c.href('contact') + '?objet=partenariat', c.t('Proposer un partenariat', 'Propose a partnership'), 'line'))}</div></section>`;

const publications = ({ t }) => `<section class="grey"><div class="wrap cards">${[
  ['file', t('Rapports annuels d’activité', 'Annual activity reports'), t('Bilans annuels publiés après approbation par RHDI.', 'Yearly reviews published once approved by RHDI.')],
  ['file', t('Rapports de projet', 'Project reports'), t('Objectifs, activités et résultats vérifiables par projet.', 'Objectives, activities and verifiable results for each project.')],
  ['link', t('Communiqués et annonces', 'Press releases and announcements'), t('Actualités, appels à partenariat et annonces officielles.', 'News, calls for partnership and official announcements.'), ' id="actualites"'],
].map(([i, h, p, id = '']) => `<article class="card"${id}><div class="body"><p class="kind">${icon(i)}${t('Documents', 'Documents')}</p><h2>${h}</h2><p>${p}</p><span class="badge">${t('Publication après validation', 'Published after validation')}</span></div></article>`).join('')}</div></section>`;

const join = ({ t, href }) => `<section class="join"><div class="wrap">
  <div class="title"><h2 class="h2">${t('Agissons ensemble pour des communautés résilientes', 'Acting together for resilient communities')}</h2></div>
  <div class="cards">${[
    ['users', 'benevolat', t('Bénévolat', 'Volunteering'), t('Mettez vos compétences au service des communautés aux côtés de nos équipes.', 'Put your skills at the service of communities alongside our teams.'), t('Proposer mon aide', 'Offer my help')],
    ['link', 'partenariat', t('Partenariat', 'Partnership'), t('Organisations, institutions, entreprises : construisons des projets communs.', 'Organizations, institutions, companies: let’s build joint projects.'), t('Discuter d’un partenariat', 'Discuss a partnership')],
    ['heart', 'soutien', t('Soutenir un projet', 'Support a project'), t('Le soutien financier sera ouvert uniquement via un processus sécurisé et autorisé.', 'Financial support will open only through a secure, authorized process.'), t('Être informé·e', 'Keep me informed')],
  ].map(([i, o, h, p, b]) => `<article class="card"><div class="body">${icon(i)}<h3>${h}</h3><p>${p}</p>${btn(`${href('contact')}?objet=${o}`, b)}</div></article>`).join('')}</div>
</div></section>`;

const contact = (c) => {
  const { t, href } = c;
  const subjects = [['partenariat', 'Partenariat', 'Partnership'], ['benevolat', 'Bénévolat', 'Volunteering'], ['soutien', 'Soutien à un projet', 'Supporting a project'], ['information', 'Demande d’information', 'Information request']];
  return `<section><div class="wrap contact">
  <div><h2 class="h2">${t('Parlons de votre projet', 'Let’s talk about your project')}</h2>
  <p>${t('Pour toute demande de partenariat, d’information ou de collaboration, écrivez-nous ou appelez-nous.', 'For any partnership, information or collaboration request, write to us or call us.')}</p>${coords(c)}</div>
  <form class="form" id="contact-form" action="mailto:${CONFIG.email}" method="post" enctype="text/plain" data-to="${CONFIG.email}" data-name="${t('Nom :', 'Name:')}" data-mail="${t('E-mail :', 'Email:')}">
    <h2>${t('Envoyer un message', 'Send a message')}</h2>
    <div class="half"><label for="nom">${t('Nom complet', 'Full name')}</label><input id="nom" name="nom" autocomplete="name" required placeholder="${t('Votre nom', 'Your name')}"></div>
    <div class="half"><label for="email">${t('Adresse e-mail', 'Email address')}</label><input id="email" name="email" type="email" autocomplete="email" required placeholder="${t('nom@exemple.com', 'name@example.com')}"></div>
    <div class="sel"><label for="objet">${t('Objet', 'Subject')}</label><select id="objet" name="objet" required><option value="">${t('Partenariat, bénévolat, information…', 'Partnership, volunteering, information…')}</option>${subjects.map(([k, fr, en]) => `<option data-key="${k}">${t(fr, en)}</option>`).join('')}</select>${icon('chevron')}</div>
    <div><label for="message">Message</label><textarea id="message" name="message" required maxlength="1500" placeholder="${t('Décrivez votre demande', 'Describe your request')}"></textarea></div>
    <label class="ok"><input type="checkbox" name="accord" required><span>${t(`J’accepte que mes données soient utilisées uniquement pour répondre à ma demande. Voir la <a href="${href('privacy')}">politique de confidentialité</a>.`, `I agree that my data will be used only to answer my request. See the <a href="${href('privacy')}">privacy policy</a>.`)}</span></label>
    <button class="btn" type="submit">${t('Envoyer le message', 'Send the message')}</button>
    <p class="small">${t('Le bouton ouvre votre application e-mail avec le message prêt à envoyer.', 'The button opens your email app with the message ready to send.')}</p>
    <p id="form-status" role="status" tabindex="-1" hidden>${t(`Votre message est prêt dans votre application e-mail : il reste à appuyer sur « Envoyer ». Si rien ne s’est ouvert, écrivez à <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>.`, `Your message is ready in your email app: you still need to press “Send”. If nothing opened, write to <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>.`)}</p>
  </form>
</div></section>`;
};

const prose = (items) => `<section><div class="wrap narrow"><div class="prose">${items.map(([h, ...p]) => `<h2>${h}</h2>${p.map((x) => `<p>${x}</p>`).join('')}`).join('')}</div></div></section>`;
const mail = `<a href="mailto:${CONFIG.email}">${CONFIG.email}</a>`;
const legal = ({ t }) => prose(t([
  ['Éditeur du site', `Résilience Humanitaire et Développement Intégré (RHDI), organisation communautaire à but non lucratif, Tchad. Contact : ${mail}.`, 'La dénomination légale exacte, le numéro d’enregistrement, l’adresse du siège et le nom du responsable de la publication sont en cours de confirmation et seront ajoutés ici.'],
  ['Hébergement', 'GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.'],
  ['Contenus', 'Les informations sur les domaines d’activité, la campagne et la participation à la Tadamon Crowdfunding Academy proviennent de documents attribués à Tadamon et restent soumises à validation par RHDI. Elles ne constituent pas une accréditation par l’ONU, la BID ou le gouvernement.'],
  ['Signaler une erreur', `Pour demander une correction ou le retrait d’une photo, écrivez à ${mail}.`],
], [
  ['Publisher', `Résilience Humanitaire et Développement Intégré (RHDI), community-based non-profit organization, Chad. Contact: ${mail}.`, 'The exact legal name, registration number, head office address and name of the person responsible for publication are being confirmed and will be added here.'],
  ['Hosting', 'GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.'],
  ['Content', 'Information about areas of activity, the campaign and participation in the Tadamon Crowdfunding Academy comes from material attributed to Tadamon and remains subject to validation by RHDI. It does not constitute accreditation by the UN, the IsDB or the government.'],
  ['Report an error', `To request a correction or the removal of a photo, write to ${mail}.`],
]));
const privacy = ({ t }) => prose(t([
  ['Ce que le site collecte', 'Ce site n’utilise ni cookies, ni outil de mesure d’audience, ni publicité. Il n’enregistre aucune donnée saisie dans le formulaire.'],
  ['Formulaire de contact', 'Le formulaire prépare un e-mail dans votre propre application. Votre nom, votre adresse e-mail et votre message ne sont transmis à RHDI que si vous envoyez cet e-mail.', 'L’adresse de RHDI est une adresse Gmail : les messages reçus sont donc hébergés par Google.'],
  ['Utilisation de vos données', 'Vos données servent uniquement à répondre à votre demande.'],
  ['Vos demandes', `Pour consulter, corriger ou faire supprimer vos données, écrivez à ${mail}.`],
  ['Hébergement', 'Le site est hébergé par GitHub Pages (GitHub, Inc., États-Unis), qui enregistre l’adresse IP des visiteurs pour des raisons de sécurité.'],
], [
  ['What this site collects', 'This site uses no cookies, no audience measurement and no advertising. It does not record anything typed into the form.'],
  ['Contact form', 'The form prepares an email in your own app. Your name, email address and message reach RHDI only if you send that email.', 'RHDI’s address is a Gmail address, so messages it receives are hosted by Google.'],
  ['How your data is used', 'Your data is used only to answer your request.'],
  ['Your requests', `To see, correct or delete your data, write to ${mail}.`],
  ['Hosting', 'The site is hosted by GitHub Pages (GitHub, Inc., United States), which logs visitors’ IP addresses for security purposes.'],
]));

const credits = (c) => `<section><div class="wrap narrow">
  <p>${c.t('Ces photos illustrent des thèmes. Elles ne montrent ni des activités, ni des bénéficiaires, ni des membres de RHDI. Elles ont été recadrées et compressées ; les versions recadrées des photos CC BY-SA restent sous la même licence.', 'These photos illustrate themes. They do not show RHDI’s activities, beneficiaries or members. They have been cropped and compressed; the cropped versions of CC BY-SA photos remain under the same licence.')}</p>
  <ul class="credits" style="margin:28px 0">${CREDITS.map((x) => `<li>${pic(c, x.img, '', [600, x.img === 'b-desert' ? 207 : 400])}<p><a href="${x.page}" rel="noopener">${x.title}</a>${x.where ? ` (${c.t(...x.where)})` : ''}<br>${x.by} — ${LICENSES[x.lic] ? `<a href="${LICENSES[x.lic]}" rel="noopener license">${x.lic}</a>` : c.t('domaine public', 'public domain')}</p></li>`).join('')}</ul>
  <p>${c.t('La photo principale de l’accueil a été fournie pour ce site et retouchée numériquement.', 'The main photo on the home page was supplied for this site and digitally retouched.')}</p>
</div></section>`;

export const pages = [
  { id: 'home', file: { fr: 'index.html', en: 'index.html' }, nav: { fr: 'Accueil', en: 'Home' },
    title: { fr: 'Résilience Humanitaire et Développement Intégré, Tchad', en: 'Humanitarian Resilience and Integrated Development, Chad' },
    desc: { fr: 'RHDI, organisation communautaire à but non lucratif au Tchad : jeunes, santé, eau et hygiène, agriculture et climat.', en: 'RHDI, a community-based non-profit organization in Chad: youth, health, water and hygiene, agriculture and climate.' }, body: home },
  { id: 'about', banner: 'b-climat', file: { fr: 'a-propos.html', en: 'about.html' }, nav: { fr: 'À propos', en: 'About' },
    title: { fr: 'À propos', en: 'About' }, h1: { fr: 'À propos de RHDI', en: 'About RHDI' },
    intro: { fr: 'Résilience Humanitaire et Développement Intégré (RHDI) est une organisation communautaire à but non lucratif de portée nationale au Tchad.', en: 'Résilience Humanitaire et Développement Intégré (RHDI) is a community-based non-profit organization with national scope in Chad.' },
    desc: { fr: 'Qui est RHDI : une organisation communautaire tchadienne à but non lucratif, participante à la Tadamon Crowdfunding Academy 2023–2024.', en: 'Who RHDI is: a Chadian community-based non-profit and participant in the Tadamon Crowdfunding Academy 2023–2024.' }, body: about },
  { id: 'areas', banner: 'b-jeunes', file: { fr: 'domaines.html', en: 'areas.html' }, nav: { fr: 'Domaines', en: 'Areas' }, foot: { fr: 'Domaines d’intervention', en: 'Areas of work' },
    title: { fr: 'Domaines d’intervention', en: 'Areas of work' }, h1: { fr: 'Cinq domaines d’activité', en: 'Five areas of activity' },
    intro: { fr: 'Domaines répertoriés dans le profil Tadamon de RHDI. Les programmes rattachés à chaque domaine seront présentés une fois confirmés par l’organisation.', en: 'Areas listed in RHDI’s Tadamon profile. The programmes linked to each area will be presented once confirmed by the organization.' },
    desc: { fr: 'Autonomisation des jeunes, santé, eau, hygiène et assainissement, agriculture et développement rural, changement climatique.', en: 'Youth empowerment, health, water, sanitation and hygiene, agriculture and rural development, climate change.' }, body: areas },
  { id: 'projects', banner: 'b-projet', file: { fr: 'projets.html', en: 'projects.html' }, nav: { fr: 'Projets', en: 'Projects' },
    title: { fr: 'Nos projets', en: 'Our projects' },
    intro: { fr: 'Chaque projet est présenté avec son statut (prévu, en cours, terminé ou archivé), ses dates et ses documents sources.', en: 'Each project is presented with its status (planned, active, completed or archived), its dates and its source documents.' },
    desc: { fr: 'Campagne « Hygiène et développement agricole pour les filles » au Lycée Josephine Bakita, Tchad.', en: 'The “Hygiene and agricultural development for girls” campaign at Josephine Bakita High School, Chad.' }, body: projects },
  { id: 'partners', file: { fr: 'partenaires.html', en: 'partners.html' }, nav: { fr: 'Partenaires', en: 'Partners' },
    title: { fr: 'Partenaires', en: 'Partners' },
    intro: { fr: 'Seuls les partenariats documentés et approuvés pour publication sont présentés sur cette page.', en: 'Only partnerships that are documented and approved for publication are presented on this page.' },
    desc: { fr: 'Participation institutionnelle et partenaires documentés de RHDI.', en: 'RHDI’s institutional participation and documented partners.' }, body: partners },
  { id: 'publications', file: { fr: 'publications.html', en: 'publications.html' }, nav: { fr: 'Publications', en: 'Publications' },
    title: { fr: 'Publications', en: 'Publications' }, h1: { fr: 'Publications & actualités', en: 'Publications & news' },
    intro: { fr: 'Rapports d’activité, rapports de projet, communiqués et documents officiels — publiés après approbation par RHDI.', en: 'Activity reports, project reports, press releases and official documents — published once approved by RHDI.' },
    desc: { fr: 'Rapports d’activité, rapports de projet, communiqués et annonces de RHDI.', en: 'RHDI’s activity reports, project reports, press releases and announcements.' }, body: publications },
  { id: 'join', file: { fr: 'nous-rejoindre.html', en: 'get-involved.html' }, nav: { fr: 'Nous rejoindre', en: 'Get involved' },
    title: { fr: 'Nous rejoindre', en: 'Get involved' },
    intro: { fr: 'Bénévolat, partenariat ou soutien à un projet : découvrez comment agir avec RHDI.', en: 'Volunteering, partnership or supporting a project: find out how to act with RHDI.' },
    desc: { fr: 'Bénévolat, partenariat ou soutien : comment agir avec RHDI au Tchad.', en: 'Volunteering, partnership or support: how to act with RHDI in Chad.' }, body: join },
  { id: 'contact', file: { fr: 'contact.html', en: 'contact.html' },
    title: { fr: 'Contact', en: 'Contact' }, h1: { fr: 'Contactez-nous', en: 'Contact us' },
    intro: { fr: 'Écrivez-nous ou appelez-nous pour toute demande d’information, de partenariat ou de collaboration.', en: 'Write to us or call us for any information, partnership or collaboration request.' },
    desc: { fr: 'Contacter RHDI par e-mail, par téléphone ou avec le formulaire.', en: 'Contact RHDI by email, phone or form.' }, body: contact },
  { id: 'legal', file: { fr: 'mentions-legales.html', en: 'legal-notice.html' },
    title: { fr: 'Mentions légales', en: 'Legal notice' },
    intro: { fr: 'Éditeur, hébergement et origine des contenus.', en: 'Publisher, hosting and origin of the content.' },
    desc: { fr: 'Mentions légales du site de RHDI.', en: 'Legal notice for the RHDI website.' }, body: legal },
  { id: 'privacy', file: { fr: 'confidentialite.html', en: 'privacy.html' },
    title: { fr: 'Politique de confidentialité', en: 'Privacy policy' },
    intro: { fr: 'Ce que le site fait, et ne fait pas, de vos données.', en: 'What this site does, and does not do, with your data.' },
    desc: { fr: 'Politique de confidentialité du site de RHDI.', en: 'Privacy policy for the RHDI website.' }, body: privacy },
  { id: 'credits', file: { fr: 'credits-photos.html', en: 'photo-credits.html' },
    title: { fr: 'Crédits photos', en: 'Photo credits' },
    intro: { fr: 'Auteurs et licences des photos d’illustration.', en: 'Authors and licences of the illustrative photos.' },
    desc: { fr: 'Auteurs et licences des photos du site de RHDI.', en: 'Authors and licences of the photos on the RHDI website.' }, body: credits },
];
