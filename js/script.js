const books = [
  { t: 'Kosala', a: 'Bhalchandra Nemade', l: 'Marathi', c: 'marathi', s: 'available' },
  { t: 'Yayati', a: 'V. S. Khandekar', l: 'Marathi', c: 'marathi', s: 'issued' },
  { t: 'Mrityunjaya', a: 'Shivaji Sawant', l: 'Marathi', c: 'marathi', s: 'available' },
  { t: 'Madhushala', a: 'Harivansh Rai Bachchan', l: 'Hindi', c: 'hindi', s: 'available' },
  { t: 'Godaan', a: 'Munshi Premchand', l: 'Hindi', c: 'hindi', s: 'issued' },
  { t: 'The Alchemist', a: 'Paulo Coelho', l: 'English', c: 'english', s: 'available' },
  { t: 'Jane Eyre', a: 'Charlotte Brontë', l: 'English', c: 'english', s: 'available' },
  { t: 'The Very Hungry Caterpillar', a: 'Eric Carle', l: 'English', c: 'children', s: 'available' }
];

const events = [
  {
    t: 'World Book Day',
    d: '23 Apr',
    type: 'upcoming',
    im: 'assets/images/library-main.jpg',
    p: 'A day to bring readers, books and conversations into the same room.'
  },
  {
    t: 'Appreciation ceremony for child readers',
    d: 'Past event',
    type: 'archive',
    im: 'assets/images/books-closeup.jpg',
    p: 'A small celebration recognising young readers.'
  },
  {
    t: 'Poetry evening',
    d: 'Past event',
    type: 'archive',
    im: 'assets/images/english-section.jpg',
    p: 'An intimate programme built around language and listening.'
  }
];

const esc = (value) =>
  value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);

function renderEvents(filter = 'all', target = '#events') {
  const grid = document.querySelector(target);

  if (!grid) {
    return;
  }

  const filteredEvents = events.filter(
    (event) => filter === 'all' || event.type === filter
  );

  grid.innerHTML = filteredEvents
    .map(
      (event) => `
        <article class="event">
          <img src="${event.im}" alt="${esc(event.t)}">
          <div class="inside">
            <div class="date">${esc(event.d)}</div>
            <h3>${esc(event.t)}</h3>
            <p>${esc(event.p)}</p>
          </div>
        </article>
      `
    )
    .join('');
}

function renderBooks() {
  const grid = document.querySelector('#books');

  if (!grid) {
    return;
  }

  const searchInput = document.querySelector('#catalogSearch');
  const categorySelect = document.querySelector('#cat');
  const availabilitySelect = document.querySelector('#avail');
  const count = document.querySelector('#count');

  const draw = () => {
    const query = (searchInput.value || '').toLowerCase();

    const filteredBooks = books.filter((book) => {
      const matchesSearch = !query ||
        `${book.t} ${book.a} ${book.l}`.toLowerCase().includes(query);
      const matchesCategory =
        categorySelect.value === 'all' || book.c === categorySelect.value;
      const matchesAvailability =
        availabilitySelect.value === 'all' || book.s === availabilitySelect.value;

      return matchesSearch && matchesCategory && matchesAvailability;
    });

    grid.innerHTML = filteredBooks
      .map(
        (book) => `
          <article class="book">
            <div class="cover">${esc(book.t)}</div>
            <h3>${esc(book.t)}</h3>
            <p>${esc(book.a)}</p>
            <div class="chips">
              <span class="chip">${esc(book.l)}</span>
              <span class="chip ${book.s === 'issued' ? 'issued' : ''}">
                ${book.s === 'issued' ? 'Issued' : 'Available'}
              </span>
            </div>
          </article>
        `
      )
      .join('');

    count.textContent = `${filteredBooks.length} book${filteredBooks.length === 1 ? '' : 's'}`;
  };

  [searchInput, categorySelect, availabilitySelect].forEach((element) => {
    element?.addEventListener('input', draw);
  });

  draw();

  const query = new URLSearchParams(location.search).get('q');

  if (query) {
    searchInput.value = query;
    draw();
  }
}

function modal() {
  const modalElement = document.querySelector('#modal');
  const loginButton = document.querySelector('#login');

  if (!modalElement || !loginButton) {
    return;
  }

  loginButton.onclick = () => {
    modalElement.classList.add('open');
    modalElement.setAttribute('aria-hidden', 'false');
  };

  document.querySelectorAll('[data-close]').forEach((element) => {
    element.onclick = () => {
      modalElement.classList.remove('open');
      modalElement.setAttribute('aria-hidden', 'true');
    };
  });

  document.querySelectorAll('[data-tab]').forEach((tab) => {
    tab.onclick = () => {
      document
        .querySelectorAll('[data-tab]')
        .forEach((item) => item.classList.toggle('active', item === tab));

      const isSignUp = tab.dataset.tab === 'signup';
      const nameField = document.querySelector('#nameWrap');
      const nameInput = document.querySelector('#nameWrap input');
      const title = document.querySelector('#mtitle');
      const submitButton = document.querySelector('#authForm button');

      nameField.hidden = !isSignUp;
      nameInput.required = isSignUp;
      title.textContent = isSignUp ? 'Join the library.' : 'Welcome back.';
      submitButton.textContent = isSignUp ? 'Create account' : 'Login';
    };
  });

  document.querySelector('#authForm').onsubmit = (event) => {
    event.preventDefault();
    localStorage.setItem('demoMember', new FormData(event.target).get('email'));
    document.querySelector('#status').textContent = 'Prototype action completed locally.';
  };
}

function lang() {
  const select = document.querySelector('#lang');

  if (!select) {
    return;
  }

  const translations = {
    hi: {
      h: 'एक सार्वजनिक पुस्तकालय, जिसे खोजना आसान हो।',
      p: 'किताबों, समुदाय और पढ़ने की आदत से बने स्थान तक एक सरल डिजिटल दरवाज़ा।'
    },
    mr: {
      h: 'सार्वजनिक वाचनालय - आता शोधणे अधिक सोपे.',
      p: 'पुस्तके, समुदाय आणि वाचनाची सवय यांना जोडणारा एक साधा डिजिटल दरवाजा.'
    }
  };

  const applyLanguage = () => {
    const language = select.value;
    const heroHeading = document.querySelector('.hero h1');
    const heroLead = document.querySelector('.lead');

    if (language === 'en') {
      heroHeading?.replaceChildren('Sarvajanik Vachnalay Kalyan');
      heroLead?.replaceChildren(
        'Founded on February 3, 1864 — This historic library, established by Raobahadur Sadashiv Moreshwar Sathe, is continuously serving literature-loving readers.'
      );
      return;
    }

    heroHeading?.replaceChildren(translations[language].h);
    heroLead?.replaceChildren(translations[language].p);
  };

  select.value = localStorage.getItem('lang') || 'en';
  applyLanguage();
  select.onchange = () => {
    localStorage.setItem('lang', select.value);
    applyLanguage();
  };
}

function menu() {
  const button = document.querySelector('#menu');
  const mobileMenu = document.querySelector('#mobile');

  if (!button || !mobileMenu) {
    return;
  }

  button.onclick = () => {
    mobileMenu.hidden = !mobileMenu.hidden;
    button.setAttribute('aria-expanded', String(!mobileMenu.hidden));
  };
}

function contact() {
  const form = document.querySelector('#contactForm');

  if (!form) {
    return;
  }

  form.onsubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const body = `Name: ${formData.get('name')}\nEmail: ${formData.get('email')}\n\nMessage:\n${formData.get('message')}`;

    location.href = `mailto:savak.kalyan@gmail.com?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(body)}`;
    document.querySelector('#formstatus').textContent = 'Your email draft should open now.';
  };
}

function init() {
  menu();
  modal();
  lang();
  renderEvents('all', '#homeEvents');
  renderEvents();
  renderBooks();

  document.querySelectorAll('.pills button').forEach((button) => {
    button.onclick = () => {
      document
        .querySelectorAll('.pills button')
        .forEach((item) => item.classList.remove('active'));

      button.classList.add('active');
      renderEvents(button.dataset.filter);
    };
  });

  document.querySelector('#searchBtn')?.addEventListener('click', () => {
    const query = document.querySelector('#q').value;
    location.href = `catalogue.html?q=${encodeURIComponent(query)}`;
  });

  document.querySelectorAll('.join').forEach((button) => {
    button.addEventListener('click', () => {
      const loginButton = document.querySelector('#login');

      if (!loginButton) {
        return;
      }

      loginButton.click();
      document.querySelector('[data-tab="signup"]')?.click();
    });
  });

  contact();
}

document.addEventListener('DOMContentLoaded', init);
