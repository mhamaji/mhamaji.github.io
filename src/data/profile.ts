// All page content lives here. Edit this file to update the site.
// Facts shared by every language (dates, links, tech names) are written once;
// text is written per language in `en` and `pt` below.

export type Locale = 'en' | 'pt';

export const locales: Record<Locale, { path: string; lang: string; ogLocale: string; label: string; name: string }> = {
  en: { path: '/', lang: 'en', ogLocale: 'en_US', label: 'EN', name: 'English' },
  pt: { path: '/pt/', lang: 'pt-BR', ogLocale: 'pt_BR', label: 'PT-BR', name: 'Português (Brasil)' },
};

/** Month as "YYYY-MM", or null for a current role. */
type YearMonth = `${number}-${number}` | null;

interface JobFacts {
  company: string;
  start: YearMonth;
  end: YearMonth;
}

interface JobText {
  title: string;
  /** Word between title and company, e.g. "at" or "for". */
  joiner: string;
  location: string;
  highlights: string[];
}

export interface Job extends JobFacts, JobText {
  period: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

// ---------------------------------------------------------------- shared facts

const shared = {
  name: 'Mauricio Hamaji Homma',
  email: 'mhhomma@gmail.com',
  avatar: 'https://github.com/mhamaji.png?size=400',
  links: {
    linkedin: 'https://www.linkedin.com/in/mhamaji',
    github: 'https://github.com/mhamaji',
  },
  stats: ['7+', '5', '700+', '280+'],
  jobs: [
    { company: 'Mano', start: '2024-06', end: null },
    { company: 'C2P Soluções Financeiras', start: '2023-06', end: '2024-04' },
    { company: 'Trybe', start: '2021-08', end: '2023-06' },
    { company: 'Trybe', start: '2020-02', end: '2021-08' },
    { company: 'Le Wagon', start: '2019-04', end: '2020-02' },
    { company: 'HortaTech', start: '2019-03', end: '2020-02' },
  ] satisfies JobFacts[],
  skills: [
    [
      'React',
      'React Native',
      'TypeScript',
      'JavaScript',
      'iOS · Xcode, TestFlight, App Store Connect',
      'Android · Gradle, Play Console',
    ],
    [
      'MobX',
      'React Navigation',
      'Reanimated',
      'FlashList',
      'Gorhom Bottom Sheet',
      'React Hook Form + Zod',
      'Lottie',
      'react-native-svg',
    ],
    [
      'AppsFlyer · OneLink, SKAdNetwork',
      'Mixpanel',
      'MoEngage',
      'Firebase · Analytics, Messaging, Remote Config, Crashlytics',
      'Meta SDK',
    ],
    ['Stripe', 'Paystack', 'Flutterwave', 'Moniepoint POS', 'Google Maps & Places'],
    ['Jest', 'React Native Testing Library', 'Sentry', 'SonarCloud', 'Git & GitHub', 'Jira', 'Figma'],
    ['Ruby on Rails', 'Django', 'Elixir'],
  ],
  education: [
    { school: 'Le Wagon', years: '2019' },
    { school: 'International House Vancouver', years: '2011 – 2012' },
  ],
};

// ---------------------------------------------------------------- text per language

const en = {
  role: 'Software Engineer',
  tagline: 'I build web and mobile products with React, React Native and TypeScript.',
  location: 'Mogi das Cruzes, São Paulo, Brazil',
  languages: ['Portuguese (native)', 'English (professional)'],
  seo: {
    description:
      'Mauricio Hamaji Homma, software engineer working in React, React Native and TypeScript. Based in Mogi das Cruzes, São Paulo, Brazil.',
    shortDescription:
      'Software engineer with 7+ years in web and mobile development. React, React Native, TypeScript.',
  },
  ui: {
    about: 'About',
    experience: 'Experience',
    skills: 'Skills',
    education: 'Education',
    highlights: 'Highlights',
    contact: 'Contact',
    emailMe: 'Email me',
    language: 'Language',
  },
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  present: 'Present',
  about: [
    "I'm a software engineer with 7+ years in web and mobile development across React, React Native, Ruby on Rails, Django and Elixir. Since June 2024 I have built three production React Native apps at <strong>Mano</strong>, a delivery marketplace in Angola and Nigeria. I work end to end: features, analytics and attribution SDKs, deep linking, payments and app store releases.",
    'Before that I taught front-end development to classes of up to 150 students at Trybe and Le Wagon, and teaching still shapes how I work: clear code, good reviews and helping the people around me grow.',
  ],
  stats: ['years building for web and mobile', 'production apps shipped', 'commits at Mano since 2024', 'merged pull requests at Mano since 2024'],
  jobs: [
    {
      title: 'Software Engineer',
      joiner: 'at',
      location: 'Remote from Brazil',
      highlights: [
        "Build and maintain Mano's three React Native apps (customer, driver/picker and merchant) for an on-demand delivery marketplace in Angola and Nigeria.",
        'Top contributor to the customer app in 2026, with 700+ commits and 280+ merged pull requests since joining.',
        'Own the growth and analytics stack: attribution, deep linking, push and in-app messaging with AppsFlyer, Mixpanel, MoEngage and Firebase.',
        'Deliver customer features across search, checkout, promotions, loyalty and order tracking, and payment flows for drivers, including card-machine collection.',
        'Run the app store release cycle, from builds and QA handoff to release notes and publishing, and keep quality high with tests, code review and SonarCloud.',
        'Use AI-assisted coding day to day with Claude, working with MCP servers and agent skills to speed up development.',
      ],
    },
    {
      title: 'Freelance Software Engineer',
      joiner: 'for',
      location: 'São Paulo, Brazil',
      highlights: ['Built software for the financial market as a contractor, working with Django (Python) and React.'],
    },
    {
      title: 'Software Developer',
      joiner: 'at',
      location: 'Belo Horizonte, Brazil',
      highlights: [
        'Worked in the student success squad, building tools that connect new developers with job opportunities.',
        'Focused on front-end work in React, with functional programming tasks in Elixir.',
        "Made 340+ contributions to Trybe's private GitHub repositories.",
      ],
    },
    {
      title: 'IT Specialist, Front-end',
      joiner: 'at',
      location: 'São Paulo, Brazil',
      highlights: [
        'Taught the front-end module to four cohorts of up to 150 students each, through live classes and technical mentoring.',
        'Tracked student performance daily, improved course content and built automated evaluations.',
        "Made 970+ contributions to Trybe's private GitHub repositories.",
      ],
    },
    {
      title: 'Teacher and Teaching Assistant',
      joiner: 'at',
      location: 'São Paulo, Brazil',
      highlights: [
        'Mentored students one-on-one and in groups as they built Ruby on Rails web applications.',
        'Taught live bootcamp classes as a teacher from Nov 2019.',
      ],
    },
    {
      title: 'Full Stack Developer',
      joiner: 'at',
      location: 'São Paulo, Brazil',
      highlights: [
        'Acted as tech lead for infrastructure, back end and front end, and bridged client needs and development.',
        'Delivered e-commerce sites, marketplaces, institutional pages and SEO optimization systems.',
        'Made 170+ commits and 29 merged pull requests across HortaTech projects on GitHub, including client sites and apps, a coaching platform and the Iris CMS package.',
      ],
    },
  ] satisfies JobText[],
  skillGroups: [
    'Web & mobile',
    'State & UI',
    'Analytics & growth',
    'Payments & maps',
    'Quality & tooling',
    'Also worked with',
  ],
  education: ['Full-Stack Web Development Bootcamp', 'English as a Second Language (ESL)'],
  contact: {
    heading: "Let's talk",
    text: "I'm happy to hear about React and React Native work, or just to swap notes on building web and mobile apps.",
  },
};

type Text = typeof en;

const pt: Text = {
  role: 'Software Engineer',
  tagline: 'Desenvolvo produtos web e mobile com React, React Native e TypeScript.',
  location: 'Mogi das Cruzes, São Paulo, Brasil',
  languages: ['Português (nativo)', 'Inglês (profissional)'],
  seo: {
    description:
      'Mauricio Hamaji Homma, software engineer com foco em React, React Native e TypeScript, em Mogi das Cruzes, São Paulo, Brasil.',
    shortDescription:
      'Mais de 7 anos de experiência em desenvolvimento web e mobile. React, React Native, TypeScript.',
  },
  ui: {
    about: 'Sobre',
    experience: 'Experiência',
    skills: 'Habilidades',
    education: 'Formação',
    highlights: 'Destaques',
    contact: 'Contato',
    emailMe: 'Enviar e-mail',
    language: 'Idioma',
  },
  months: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  present: 'atual',
  about: [
    'Trabalho com desenvolvimento web e mobile há mais de 7 anos, com React, React Native, Ruby on Rails, Django e Elixir. Desde junho de 2024, desenvolvo os três apps React Native em produção da <strong>Mano</strong>, um marketplace de delivery em Angola e na Nigéria. Atuo de ponta a ponta: funcionalidades, SDKs de analytics e atribuição, deep linking, pagamentos e publicação nas lojas de apps.',
    'Antes disso, dei aulas de desenvolvimento front-end para turmas de até 150 estudantes na Trybe e na Le Wagon. A experiência em sala de aula ainda molda a forma como trabalho: código claro, revisões cuidadosas e vontade de ajudar quem está ao meu redor a crescer.',
  ],
  stats: ['anos de desenvolvimento web e mobile', 'apps em produção', 'commits na Mano desde 2024', 'pull requests integrados na Mano desde 2024'],
  jobs: [
    {
      title: 'Software Engineer',
      joiner: 'na',
      location: 'Remoto (Brasil)',
      highlights: [
        'Desenvolvo e mantenho os três apps React Native da Mano (cliente, entregador/separador e lojista) para um marketplace de delivery sob demanda em Angola e na Nigéria.',
        'Lidero em contribuições no app do cliente em 2026; desde que entrei, são mais de 700 commits e mais de 280 pull requests integrados.',
        'Responsável pela stack de growth e analytics: atribuição, deep linking, notificações push e mensagens in-app com AppsFlyer, Mixpanel, MoEngage e Firebase.',
        'Desenvolvo funcionalidades do app do cliente, como busca, checkout, promoções, programa de fidelidade e rastreamento de pedidos, além de fluxos de pagamento para entregadores, incluindo cobrança via maquininha de cartão.',
        'Conduzo o ciclo de releases nas lojas, do build e da entrega para QA às notas de versão e à publicação, e garanto a qualidade com testes, code review e SonarCloud.',
        'Uso programação assistida por IA no dia a dia com o Claude, com servidores MCP e agent skills, para acelerar o desenvolvimento.',
      ],
    },
    {
      title: 'Freelance Software Engineer',
      joiner: 'para a',
      location: 'São Paulo, Brasil',
      highlights: ['Desenvolvi software para o mercado financeiro em regime freelance, com Django (Python) e React.'],
    },
    {
      title: 'Software Developer',
      joiner: 'na',
      location: 'Belo Horizonte, Brasil',
      highlights: [
        'Atuei no squad de Sucesso do Estudante, criando ferramentas que conectam pessoas desenvolvedoras iniciantes a oportunidades de emprego.',
        'Trabalhei principalmente no front-end com React, além de tarefas de programação funcional em Elixir.',
        'Fiz mais de 340 contribuições nos repositórios privados da Trybe no GitHub.',
      ],
    },
    {
      title: 'IT Specialist, Front-end',
      joiner: 'na',
      location: 'São Paulo, Brasil',
      highlights: [
        'Lecionei o módulo de front-end para quatro turmas de até 150 estudantes cada, com aulas ao vivo e mentorias técnicas.',
        'Acompanhei o desempenho dos estudantes diariamente, aprimorei o conteúdo do curso e criei avaliações automatizadas.',
        'Fiz mais de 970 contribuições nos repositórios privados da Trybe no GitHub.',
      ],
    },
    {
      title: 'Teacher and Teaching Assistant',
      joiner: 'na',
      location: 'São Paulo, Brasil',
      highlights: [
        'Dei mentoria a estudantes, individualmente e em grupo, no desenvolvimento de aplicações web com Ruby on Rails.',
        'A partir de novembro de 2019, passei a ministrar aulas ao vivo no bootcamp.',
      ],
    },
    {
      title: 'Full Stack Developer',
      joiner: 'na',
      location: 'São Paulo, Brasil',
      highlights: [
        'Atuei como tech lead de infraestrutura, back end e front end, fazendo a ponte entre as necessidades dos clientes e a equipe de desenvolvimento.',
        'Entreguei lojas virtuais, marketplaces, sites institucionais e sistemas de SEO.',
        'Fiz mais de 170 commits e 29 pull requests integrados em projetos da HortaTech no GitHub, incluindo sites e sistemas de clientes, uma plataforma de coaching e o pacote Iris CMS.',
      ],
    },
  ],
  skillGroups: [
    'Web e mobile',
    'Estado e interface',
    'Analytics e growth',
    'Pagamentos e mapas',
    'Qualidade e ferramentas',
    'Também trabalhei com',
  ],
  education: ['Bootcamp de Desenvolvimento Web Full-Stack', 'Inglês como Segunda Língua (ESL)'],
  contact: {
    heading: 'Vamos conversar',
    text: 'Fale comigo sobre oportunidades com React e React Native, ou só para trocar ideias sobre desenvolvimento de apps web e mobile.',
  },
};

const text: Record<Locale, Text> = { en, pt };

// ---------------------------------------------------------------- merged view

function formatMonth(ym: YearMonth, t: Text): string {
  if (!ym) return t.present;
  const [year, month] = ym.split('-');
  return `${t.months[Number(month) - 1]} ${year}`;
}

export function getProfile(locale: Locale) {
  const t = text[locale];
  return {
    locale,
    ...locales[locale],
    ...shared,
    ...t,
    stats: shared.stats.map((value, i): Stat => ({ value, label: t.stats[i] ?? '' })),
    experience: shared.jobs.map(
      (facts, i): Job => ({
        ...facts,
        ...(t.jobs[i] as JobText),
        period: `${formatMonth(facts.start, t)} – ${formatMonth(facts.end, t)}`,
      }),
    ),
    skills: shared.skills.map((items, i): SkillGroup => ({ name: t.skillGroups[i] ?? '', items })),
    education: shared.education.map((e, i) => ({ ...e, name: t.education[i] ?? '' })),
  };
}

export type Profile = ReturnType<typeof getProfile>;
