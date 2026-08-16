const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.primary-navigation');
const pathCards = [...document.querySelectorAll('.pathway-card')];
const pathTitle = document.querySelector('#path-title');
const pathDescription = document.querySelector('#path-description');
const pathReason = document.querySelector('#path-reason');
const pathAction = document.querySelector('.path-action');
const contentDialog = document.querySelector('#content-dialog');

const pathways = {
  remember: {
    title: 'Samle det som må med, på ett sted.',
    description:
      'Velg en plass du vet du vil gå forbi – ikke nødvendigvis den som ser best ut.',
    reason: 'En fast plass betyr én ting mindre du trenger å huske.',
    action: 'Åpne den gratis guiden',
    dialog: 'resource-dialog',
  },
  find: {
    title: 'Gi én ting en plass der du faktisk bruker den',
    description:
      'Velg én ting du ofte leter etter. Se om den kan få en naturlig plass nærmere der hverdagen faktisk skjer.',
    reason:
      'Når plassen passer handlingen, krever det færre ekstra steg å legge tingen tilbake.',
    action: 'Se hvorfor faste plasser virker',
    article: 'places',
  },
  routines: {
    title: 'Fjern ett valg fra en rutine',
    description:
      'Finn ett lite valg du tar om igjen ofte, og se om du kan bestemme det på forhånd. Start med bare ett.',
    reason:
      'Færre valg kan gjøre at rutinen krever mindre mental oppstart, også når energien er lav.',
    action: 'Les om færre valg',
    article: 'decisions',
  },
};

const articles = {
  places: {
    eyebrow: 'Hjem og organisering · 4 min',
    title: 'Derfor kan en fast plass fungere bedre enn å stole på hukommelsen.',
    body: `
      <p>Når en ting ikke har en tydelig plass, må du ta en ny beslutning hver gang du legger den fra deg. Senere må du huske hvilken beslutning du tok.</p>
      <p>En fast plass kan fjerne litt av jobben. Den beste plassen er vanligvis ikke den mest ryddige, men den som ligger nærmest handlingen: nøklene ved døren, laderen ved stolen og handleposene der du ser dem før du går.</p>
      <h3>Prøv dette først</h3>
      <p>Velg én ting du lette etter denne uken. Prøv å flytte plassen nærmere der du faktisk bruker eller trenger den.</p>
    `,
  },
  'hard-days': {
    eyebrow: 'Hverdagsfriksjon · 5 min',
    title: 'Organisering som også fungerer på travle dager',
    body: `
      <p>Et system er ikke ferdig hvis det bare fungerer når du har god tid og mye energi. På travle dager må veien tilbake til riktig plass være kort og tydelig.</p>
      <p>Åpne kurver kan fungere bedre enn bokser med lokk. Brede kategorier kan fungere bedre enn mange små. Ting du bruker ofte kan få stå synlig.</p>
      <h3>Et ærlig mål</h3>
      <p>Ikke spør om systemet ser perfekt ut. Spør heller om det fortsatt er enkelt å bruke når dagen ikke går etter planen.</p>
    `,
  },
  decisions: {
    eyebrow: 'Enklere rutiner · 3 min',
    title: 'Færre valg kan gjøre rutinene enklere.',
    body: `
      <p>Selv små valg bruker mental energi. Når en rutine inneholder mange av dem, kan det være vanskelig å komme i gang lenge før selve oppgaven er krevende.</p>
      <p>Du kan redusere friksjonen ved å bestemme én standard på forhånd: hvor vesken står, hva som alltid ligger i den, eller hvilken enkel middag som er god nok på travle dager.</p>
      <h3>Prøv dette først</h3>
      <p>Finn ett valg som gjentar seg ofte. Prøv én enkel standard, og la unntak være lov.</p>
    `,
  },
  about: {
    eyebrow: 'Om Litt Mer Kontroll',
    title: 'Systemer som fungerer litt bedre for deg.',
    body: `
      <p>Litt Mer Kontroll lager praktiske løsninger for små friksjoner som ofte tar mer energi enn de burde.</p>
      <p>Målet er ikke perfekte rutiner eller et hjem som ser ut som noen har flyttet inn med linjal. Målet er at hverdagen kan spørre litt mindre av deg.</p>
      <p>Hvis noe bare fungerer når du har overskudd, god tid og husker å følge systemet, er det kanskje ikke helt ferdig ennå.</p>
    `,
  },
};

const products = {
  basket: {
    eyebrow: 'Produktkonsept',
    title: 'Ut-døren-stasjonen',
    body: `
      <p><strong>Alt som skal med. Samlet på ett sted.</strong></p>
      <p>En enkel løsning for tingene du helst ikke vil oppdage at ligger igjen hjemme når du akkurat har kommet frem til endestasjonen.</p>
      <h3>Kanskje det vil fungere for deg hvis:</h3>
      <p>Du ofte går tilbake etter nøkler, kort, jobbting eller den ene tingen du skulle huske i dag.</p>
      <h3>Kreves av deg:</h3>
      <p>At du finner et sted du faktisk går forbi – og at du gir tingene “lov” til å bo der. Det er du som bor der, ikke Kim K.</p>
      <h3>Løser ikke:</h3>
      <p>At du aldri glemmer noe igjen. Selv om det hadde vært helt kanon, da.</p>
    `,
  },
  parking: {
    eyebrow: 'Produktkonsept',
    title: 'Parkeringsplassen',
    body: `
      <p><strong>For ting som ikke har noe fast bosted.</strong></p>
      <p>En fast mellomstasjon for ting som ellers havner på kjøkkenbenken, spisebordet, trappa, stolen™ – eller et annet sted du må flytte dem fra senere. Om 4–9 måneder?</p>
      <h3>Passer kanskje for deg hvis:</h3>
      <p>Du ofte går rundt med ting i hånda og tenker «hvor skal jeg gjøre av denne?» og setter den “bare her inntil videre” – som i praksis betyr for alltid på flyttefot.</p>
      <h3>Kreves av deg:</h3>
      <p>Én plass. Med inspeksjon innimellom. Ikke nødvendigvis hver tirsdag kl. 18.</p>
      <h3>Løser ikke:</h3>
      <p>Hvor alt skal bo permanent. Den kjøper deg bare litt tid til å finne ut av det.</p>
    `,
  },
};

function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const willOpen = !navigation.classList.contains('is-open');
  navigation.classList.toggle('is-open', willOpen);
  menuButton.setAttribute('aria-expanded', String(willOpen));
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.header-inner')) closeMenu();
});

pathCards.forEach((card) => {
  card.addEventListener('click', () => {
    const key = card.dataset.path;
    const selectedPath = pathways[key];

    pathCards.forEach((item) => {
      const isSelected = item === card;
      item.classList.toggle('is-selected', isSelected);
      item.setAttribute('aria-pressed', String(isSelected));
    });

    pathTitle.textContent = selectedPath.title;
    pathDescription.textContent = selectedPath.description;
    pathReason.innerHTML = `<strong>Hvorfor det kan hjelpe:</strong> ${selectedPath.reason}`;
    pathAction.textContent = selectedPath.action;
    pathAction.dataset.openDialog = selectedPath.dialog || '';
    pathAction.dataset.article = selectedPath.article || '';

    document.querySelector('#liten-seier').scrollIntoView({ block: 'center' });
  });
});

function openDialog(dialog) {
  if (!dialog) return;
  dialog.showModal();
  document.body.classList.add('dialog-open');
}

function closeDialog(dialog) {
  dialog.close();
  document.body.classList.remove('dialog-open');
}

function fillContentDialog(content) {
  document.querySelector('#content-dialog-eyebrow').textContent = content.eyebrow;
  document.querySelector('#content-dialog-title').textContent = content.title;
  document.querySelector('#content-dialog-body').innerHTML = content.body;
  openDialog(contentDialog);
}

document.addEventListener('click', (event) => {
  const dialogTrigger = event.target.closest('[data-open-dialog]');
  const articleTrigger = event.target.closest('[data-article]');
  const productTrigger = event.target.closest('[data-product]');
  const closeTrigger = event.target.closest('[data-close-dialog]');

  if (dialogTrigger?.dataset.openDialog) {
    openDialog(document.querySelector(`#${dialogTrigger.dataset.openDialog}`));
  } else if (articleTrigger?.dataset.article) {
    fillContentDialog(articles[articleTrigger.dataset.article]);
  } else if (productTrigger) {
    fillContentDialog(products[productTrigger.dataset.product]);
  } else if (closeTrigger) {
    closeDialog(closeTrigger.closest('dialog'));
  }
});

document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });

  dialog.addEventListener('close', () => {
    if (![...document.querySelectorAll('dialog')].some((item) => item.open)) {
      document.body.classList.remove('dialog-open');
    }
  });
});

document.querySelector('.newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const email = form.elements.email;
  const message = form.querySelector('.form-message');

  if (!email.validity.valid) {
    message.textContent = 'Skriv inn en gyldig e-postadresse, så prøver vi igjen.';
    email.setAttribute('aria-invalid', 'true');
    email.focus();
    return;
  }

  email.removeAttribute('aria-invalid');
  message.textContent = 'Takk. I denne prototypen blir ingenting sendt eller lagret.';
  form.reset();
});

const currentYear = document.querySelector('#current-year');
if (currentYear) currentYear.textContent = new Date().getFullYear();
