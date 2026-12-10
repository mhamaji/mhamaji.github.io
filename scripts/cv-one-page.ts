// Condensed text for the one-page CV (node scripts/build-cv.ts --one-page).
// Everything else (name, contact, dates, companies, education) still comes
// from src/data/profile.ts. `highlights` follows the order of the jobs there.

import type { Locale, SkillGroup } from '../src/data/profile.ts';

interface OnePage {
  about: string[];
  highlights: string[][];
  skills: SkillGroup[];
}

export const onePage: Record<Locale, OnePage> = {
  en: {
    about: [
      'Software engineer with 7+ years in web and mobile, focused on React, React Native and TypeScript. At Mano I build and ship three production apps for a delivery marketplace in Angola and Nigeria, end to end: features, analytics, payments and app store releases. Former front-end instructor for classes of up to 150 students.',
    ],
    highlights: [
      [
        'Build and maintain three React Native apps (customer, driver and merchant) for an on-demand delivery marketplace in Angola and Nigeria.',
        'Delivered the mobile side of major launches: marketplace search, an order-tracking redesign, raffle gamification, a free-first-delivery welcome journey and Black Friday bundles.',
        'Own the analytics and growth stack (GA4, Meta, Mixpanel, MoEngage, AppsFlyer attribution and deep linking); moved a vertical to a new store model and integrated Moniepoint card terminals.',
        'Resolved critical production crashes in checkout, payments and login, and cut operating costs by reducing Twilio SMS and Google Directions API spend.',
        'Closed 320+ Jira tickets and became the top contributor to the customer app in 2026 (700+ commits, 280+ merged pull requests); reviewed 129 pull requests. Use AI-assisted coding daily with Claude, MCP and agent skills.',
      ],
      ['Built software for the financial market as a contractor, with Django (Python) and React.'],
      ['Built React tools in the student success squad that connect new developers with job opportunities, plus functional programming tasks in Elixir.'],
      ['Taught the front-end module to four cohorts of up to 150 students, with live classes, mentoring and automated evaluations.'],
      ['Mentored students building Ruby on Rails web apps, and taught live bootcamp classes from Nov 2019.'],
      ['Tech lead across infrastructure, back end and front end for e-commerce sites, marketplaces and client apps; 170+ commits and 29 merged pull requests.'],
    ],
    skills: [
      { name: 'Mobile & web', items: ['React', 'React Native', 'TypeScript', 'JavaScript', 'iOS', 'Android'] },
      { name: 'State & UI', items: ['MobX', 'React Navigation', 'Reanimated', 'FlashList', 'React Hook Form + Zod'] },
      { name: 'Analytics & growth', items: ['AppsFlyer', 'Google Analytics 4', 'Firebase', 'Mixpanel', 'MoEngage'] },
      { name: 'Payments', items: ['Stripe', 'Paystack', 'Flutterwave', 'Moniepoint', 'Multicaixa Express'] },
      { name: 'Quality', items: ['Jest', 'Testing Library', 'Sentry', 'SonarCloud'] },
      { name: 'Also', items: ['Ruby on Rails', 'Django', 'Elixir'] },
    ],
  },
  pt: {
    about: [
      'Mais de 7 anos de experiência em desenvolvimento web e mobile, com foco em React, React Native e TypeScript. Na Mano, desenvolvo e publico três apps em produção para um marketplace de delivery em Angola e na Nigéria, de ponta a ponta: funcionalidades, analytics, pagamentos e publicação nas lojas. Experiência anterior como docente de front-end para turmas de até 150 estudantes.',
    ],
    highlights: [
      [
        'Desenvolvo e mantenho três apps React Native (cliente, entregador e lojista) para um marketplace de delivery sob demanda em Angola e na Nigéria.',
        'Entreguei a parte mobile de grandes lançamentos: busca no marketplace, redesign do acompanhamento de pedidos, gamificação com sorteios, jornada de boas-vindas com primeira entrega grátis e combos de Black Friday.',
        'Responsável pela stack de analytics e growth (GA4, Meta, Mixpanel, MoEngage, atribuição e deep linking com AppsFlyer); migrei uma vertical para um novo modelo de lojas e integrei maquininhas de cartão da Moniepoint.',
        'Resolvi crashes críticos em produção no checkout, nos pagamentos e no login, e reduzi custos operacionais com Twilio (SMS) e com a Google Directions API.',
        'Concluí mais de 320 tickets no Jira e fui quem mais contribuiu para o app do cliente em 2026 (mais de 700 commits e 280 pull requests integrados); revisei 129 pull requests. Uso programação assistida por IA no dia a dia com Claude, MCP e agent skills.',
      ],
      ['Desenvolvi software para o mercado financeiro em regime freelance, com Django (Python) e React.'],
      ['Criei ferramentas em React, e algumas em Elixir, no squad de Sucesso do Estudante para conectar pessoas desenvolvedoras iniciantes a vagas.'],
      ['Lecionei o módulo de front-end para quatro turmas de até 150 estudantes, com aulas ao vivo, mentorias e avaliações automatizadas.'],
      ['Dei mentoria a estudantes no desenvolvimento de apps web com Ruby on Rails e, a partir de novembro de 2019, ministrei aulas ao vivo no bootcamp.'],
      ['Tech lead de infraestrutura, back end e front end em lojas virtuais, marketplaces e sistemas de clientes; mais de 170 commits e 29 pull requests integrados.'],
    ],
    skills: [
      { name: 'Mobile e web', items: ['React', 'React Native', 'TypeScript', 'JavaScript', 'iOS', 'Android'] },
      { name: 'Estado e interface', items: ['MobX', 'React Navigation', 'Reanimated', 'FlashList', 'React Hook Form + Zod'] },
      { name: 'Analytics e growth', items: ['AppsFlyer', 'Google Analytics 4', 'Firebase', 'Mixpanel', 'MoEngage'] },
      { name: 'Pagamentos', items: ['Stripe', 'Paystack', 'Flutterwave', 'Moniepoint', 'Multicaixa Express'] },
      { name: 'Qualidade', items: ['Jest', 'Testing Library', 'Sentry', 'SonarCloud'] },
      { name: 'Também', items: ['Ruby on Rails', 'Django', 'Elixir'] },
    ],
  },
};
