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
  stats: ['7+', '5', '320+', '280+'],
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
      'Google Analytics 4',
      'Mixpanel',
      'MoEngage',
      'Firebase · Analytics, Messaging, Remote Config, Crashlytics',
      'Meta SDK',
    ],
    ['Stripe', 'Paystack', 'Flutterwave', 'Moniepoint POS', 'Multicaixa Express', 'Google Maps & Places'],
    ['Jest', 'React Native Testing Library', 'Sentry', 'SonarCloud', 'Git & GitHub', 'Jira', 'Figma'],
    ['Ruby on Rails', 'Django', 'Elixir'],
  ],
  education: [
    { school: 'Le Wagon', years: '2019' },
    { school: 'International House Vancouver', years: '2011 – 2012' },
  ],
  projects: [
    {
      name: 'Hamaji Swissknife',
      url: 'https://mhamaji.github.io/swissknife/',
      repo: 'https://github.com/mhamaji/swissknife',
      stack: ['React', 'Vite', 'JavaScript', 'localStorage'],
    },
    {
      name: '3DCost',
      url: 'https://mhamaji.github.io/3DCost/',
      repo: 'https://github.com/mhamaji/3DCost',
      stack: ['JavaScript', 'HTML', 'CSS', 'localStorage'],
    },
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
    projects: 'Personal projects',
    liveApp: 'Live app',
    code: 'Code',
    downloadCv: 'Download CV',
  },
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  present: 'Present',
  about: [
    "I'm a software engineer with 7+ years in web and mobile development across React, React Native, Ruby on Rails, Django and Elixir. Since June 2024 I have built three production React Native apps at <strong>Mano</strong>, a delivery marketplace in Angola and Nigeria. I work end to end: features, analytics and attribution SDKs, deep linking, payments and app store releases.",
    'Before that I taught front-end development to classes of up to 150 students at Trybe and Le Wagon, and teaching still shapes how I work: clear code, good reviews and helping the people around me grow.',
  ],
  stats: ['years building for web and mobile', 'production apps shipped', 'Jira tickets closed at Mano since 2024', 'merged pull requests at Mano since 2024'],
  jobs: [
    {
      title: 'Software Engineer',
      joiner: 'at',
      location: 'Remote from Brazil',
      highlights: [
        "Build and maintain Mano's three React Native apps (customer, driver/picker and merchant) for an on-demand delivery marketplace in Angola and Nigeria.",
        'Delivered the mobile side of major launches: marketplace search with autocomplete, a full order-tracking redesign, a raffle gamification framework, a welcome journey with free first delivery, and Black Friday themes and bundles.',
        'Own the mobile analytics and growth stack: GA4 purchase and checkout funnels, Meta conversion tracking, Mixpanel, MoEngage, and AppsFlyer attribution and deep linking, partnering with marketing and QA on attribution, deep links and test plans.',
        'Migrated the bulk-buy vertical to a new store model, shipped local-currency pricing (₦, Kz) across all three apps, and integrated card-terminal payments with Moniepoint, testing on real devices.',
        'Resolved critical production crashes across checkout, payments and login, and traced hard cross-system issues in push notifications, attribution and driver dispatch to their root cause.',
        'Cut operating costs by removing SMS login from the merchant and operations apps to reduce Twilio spend, and by fixing overuse of the Google Directions API.',
        'Closed 320+ Jira tickets across 40+ initiatives and became the top contributor to the customer app in 2026, with 700+ commits and 280+ merged pull requests since joining; reviewed 129 pull requests from teammates.',
        'Turn product ideas into estimated tasks for sprint planning, and run the app store release cycle, from builds and QA handoff to publishing, with test coverage tracked in SonarCloud.',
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
      ],
    },
    {
      title: 'IT Specialist, Front-end',
      joiner: 'at',
      location: 'São Paulo, Brazil',
      highlights: [
        'Taught the front-end module to four cohorts of up to 150 students each, through live classes and technical mentoring.',
        'Tracked student performance daily, improved course content and built automated evaluations.',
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
  projects: [
    'A collection of small browser tools in one React app: curve fitting (linear, quadratic, exponential and logarithmic fits on plotted points), quick notes and an HTTP client with saved requests and history. No backend; each tool keeps its data in the browser.',
    'A cost estimator for 3D prints that runs entirely in the browser: filament and electricity costs, prints with several filaments, scaled-model estimates, saved estimates and CSV backup. No server and no build step; data stays on your device.',
  ],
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
    projects: 'Projetos pessoais',
    liveApp: 'Ver app',
    code: 'Código',
    downloadCv: 'Baixar currículo',
  },
  months: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  present: 'atual',
  about: [
    'Trabalho com desenvolvimento web e mobile há mais de 7 anos, com React, React Native, Ruby on Rails, Django e Elixir. Desde junho de 2024, desenvolvo os três apps React Native em produção da <strong>Mano</strong>, um marketplace de delivery em Angola e na Nigéria. Atuo de ponta a ponta: funcionalidades, SDKs de analytics e atribuição, deep linking, pagamentos e publicação nas lojas de apps.',
    'Antes disso, dei aulas de desenvolvimento front-end para turmas de até 150 estudantes na Trybe e na Le Wagon. A experiência em sala de aula ainda molda a forma como trabalho: código claro, revisões cuidadosas e vontade de ajudar quem está ao meu redor a crescer.',
  ],
  stats: ['anos de desenvolvimento web e mobile', 'apps em produção', 'tickets do Jira concluídos na Mano desde 2024', 'pull requests integrados na Mano desde 2024'],
  jobs: [
    {
      title: 'Software Engineer',
      joiner: 'na',
      location: 'Remoto (Brasil)',
      highlights: [
        'Desenvolvo e mantenho os três apps React Native da Mano (cliente, entregador/separador e lojista) para um marketplace de delivery sob demanda em Angola e na Nigéria.',
        'Entreguei a parte mobile de grandes lançamentos: busca no marketplace com autocomplete, redesign completo do acompanhamento de pedidos, um framework de gamificação com sorteios, uma jornada de boas-vindas com primeira entrega grátis, e temas e combos de Black Friday.',
        'Responsável pela stack de analytics e growth no mobile: funis de compra e checkout no GA4, rastreamento de conversões da Meta, Mixpanel, MoEngage, e atribuição e deep linking com AppsFlyer, em parceria com marketing e QA em atribuição, deep links e planos de teste.',
        'Migrei a vertical de compras em atacado para um novo modelo de lojas, implementei preços em moeda local (₦, Kz) nos três apps e integrei pagamentos por maquininha de cartão com a Moniepoint, com testes em dispositivos reais.',
        'Resolvi crashes críticos em produção no checkout, nos pagamentos e no login, e encontrei a causa raiz de problemas complexos entre sistemas em notificações push, atribuição e despacho de entregadores.',
        'Reduzi custos operacionais ao remover o login por SMS dos apps de lojistas e de operações, diminuindo os gastos com Twilio, e ao corrigir o uso excessivo da Google Directions API.',
        'Concluí mais de 320 tickets no Jira em mais de 40 iniciativas e fui quem mais contribuiu para o app do cliente em 2026, com mais de 700 commits e 280 pull requests integrados desde que entrei; revisei 129 pull requests do time.',
        'Transformo ideias de produto em tarefas estimadas para o planejamento de sprint e conduzo o ciclo de releases nas lojas, do build e da entrega para QA à publicação, com cobertura de testes acompanhada no SonarCloud.',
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
      ],
    },
    {
      title: 'IT Specialist, Front-end',
      joiner: 'na',
      location: 'São Paulo, Brasil',
      highlights: [
        'Lecionei o módulo de front-end para quatro turmas de até 150 estudantes cada, com aulas ao vivo e mentorias técnicas.',
        'Acompanhei o desempenho dos estudantes diariamente, aprimorei o conteúdo do curso e criei avaliações automatizadas.',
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
  projects: [
    'Uma coleção de pequenas ferramentas para o navegador em um único app React: ajuste de curvas (linear, quadrática, exponencial e logarítmica sobre pontos no gráfico), notas rápidas e um cliente HTTP com requisições salvas e histórico. Sem backend; cada ferramenta guarda seus dados no navegador.',
    'Calculadora de custo de impressões 3D que roda inteiramente no navegador: custo de filamento e de energia, impressões com vários filamentos, estimativas para modelos em escala, orçamentos salvos e backup em CSV. Sem servidor e sem etapa de build; os dados ficam no seu dispositivo.',
  ],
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

/** File name (without extension) of the one-page CV built by scripts/build-cv.ts. */
export function cvBaseName(locale: Locale): string {
  return `${shared.name.replace(/\s+/g, '-')}-${locale === 'en' ? 'CV-EN' : 'Curriculo-PT-BR'}`;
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
    projects: shared.projects.map((pr, i) => ({ ...pr, description: t.projects[i] ?? '' })),
    // Both CVs are offered on every page, in the order of `locales`.
    cvs: (Object.keys(locales) as Locale[]).map((l) => ({
      href: `/cv/${cvBaseName(l)}.pdf`,
      lang: locales[l].lang,
      label: locales[l].label,
    })),
  };
}

export type Profile = ReturnType<typeof getProfile>;
