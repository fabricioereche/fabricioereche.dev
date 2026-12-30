// Generated from the prototype; edit the site copy here.
export const locales = ['pt', 'en'] as const;
export type Locale = (typeof locales)[number];

export const htmlLang: Record<Locale, string> = { pt: 'pt-BR', en: 'en' };

export const SITE_URL = 'https://fabricioereche.dev';

export const routes = {
  home: { pt: '/', en: '/en/' },
  contact: { pt: '/contact/', en: '/en/contact/' },
  concepts: { pt: '/concepts/', en: '/en/concepts/' },
  privacy: { pt: '/privacy/', en: '/en/privacy/' },
} as const;

export type RouteKey = keyof typeof routes;

export function conceptPath(locale: Locale, slug: string): string {
  return `${routes.concepts[locale]}${slug}/`;
}

const dictionaries = {
  "pt": {
    "home": {
      "open_menu": "Abrir menu",
      "nav": [
        [
          "#about",
          "Sobre"
        ],
        [
          "#services",
          "Serviços"
        ],
        [
          "#concepts",
          "Conceitos"
        ],
        [
          "#talks",
          "Palestras"
        ]
      ],
      "cta": "Agendar conversa",
      "h1": "Tecnologia que move o negócio — não só o código.",
      "dim": "17+ anos de software",
      "chart_t": "Trajetória de 2008 a 2026, desenhada como um grafo de commits: cada ramo é uma fase do trabalho.",
      "chart_hint": "Passe o cursor ou o foco por uma estrela",
      "chart_now": "agora",
      "intro": "Consultor e tech lead que desenha a solução, escreve e revisa o código e lidera o time que entrega. Para empresas que precisam tirar uma ideia do papel, organizar sistemas que cresceram demais ou colocar IA para trabalhar de verdade.",
      "see": "Ver os serviços",
      "drw": {
        "ui": "Produto / interface",
        "api": "APIs e serviços",
        "erp": "ERP / legado",
        "data": "Dados",
        "ai": "Modelo de IA",
        "alt": "Desenho de um sistema: interface, APIs, dados, ERP legado e um modelo de IA, com os três serviços indicados por balões numerados."
      },
      "legend": [
        "Desenvolvimento de software",
        "Soluções empresariais",
        "IA aplicada"
      ],
      "tb": {
        "project": "Projeto",
        "project_v": "Consultoria em tecnologia",
        "sheet": "Prancha",
        "card": "Ficha",
        "resp": "Responsável",
        "resp_v": "Fabricio Reche · eng. de software, tech lead",
        "status": "Situação",
        "status_v": "Disponível para novos projetos · 2026",
        "ask": "O que você precisa resolver?",
        "ph": "Ex.: integrar o ERP ao e-commerce",
        "go": "Começar conversa"
      },
      "about_h": "Comecei pelo código. Fiquei pelas pessoas e pelos problemas difíceis.",
      "about_p1": "Sou Fabricio Reche, engenheiro de software e tech lead em Joinville (SC). Em mais de 17 anos passei por ERP, integrações, full stack e arquitetura de frontend: construí produtos, desatei sistemas legados e liderei times. E aprendi que a parte difícil quase nunca é a tecnologia em si, mas decidir o que construir, em que ordem e com quem.",
      "about_p2": "Desde 2021 trabalho remoto com empresas dos EUA e da Europa. Hoje atuo como consultor independente: entro ao lado do seu time, entendo o contexto do negócio e deixo para trás decisões claras, código melhor e gente mais preparada.",
      "notes_t": "Notas gerais",
      "notes": [
        "Simples antes de esperto.",
        "Negócio antes de stack.",
        "Conhecimento fica no time."
      ],
      "rev_t": "Tabela de revisões",
      "rev_h": [
        "Rev.",
        "Ano",
        "Descrição"
      ],
      "revs": [
        [
          "G",
          "2026",
          "Consultor independente: software, sistemas e IA"
        ],
        [
          "F",
          "2023–2026",
          "SteepRock (EUA) · Senior Frontend Engineer e, em 2025, Tech Lead de 3 engenheiros e 1 QA. Migração de arquitetura com carregamento cerca de 60% mais rápido."
        ],
        [
          "E",
          "2021–2023",
          "CI&T e Dextra · Full stack com React, Next.js, Go e gRPC para clientes dos EUA e da Europa, em AWS, GCP e Kubernetes."
        ],
        [
          "D",
          "2020–2021",
          "TOTVS Curitiba · ERP Protheus, Fluig e integrações REST, SOAP e por arquivo."
        ],
        [
          "C",
          "2017–2020",
          "FR Soluções · Consultoria independente: software sob medida, integrações de ERP e organização de times de TI."
        ],
        [
          "B",
          "2011–2017",
          "TOTVS SC, C2 Consultoria e Sensus · Customizações de ERP Protheus e coordenação de fábrica de software."
        ],
        [
          "A",
          "2008",
          "Primeiro commit: aplicações .NET na Zyoncore, em Chapecó."
        ]
      ],
      "svc_h": "Serviços",
      "svc_lead": "Cada projeto começa por uma conversa sobre o problema. A solução vem depois, e pode combinar mais de uma peça.",
      "svc_cols": [
        "Item",
        "Peça",
        "Função",
        "Inclui"
      ],
      "svcs": [
        [
          "Desenvolvimento de software",
          "Do zero ao produto em produção, ou do caos ao sistema sustentável.",
          [
            "Arquitetura e revisão técnica",
            "Modernização de legado",
            "Liderança técnica sob demanda",
            "Code review e mentoria de times"
          ]
        ],
        [
          "Soluções empresariais",
          "Sistemas que conversam entre si e acompanham o crescimento da empresa.",
          [
            "Integração entre sistemas e APIs",
            "Automação de processos",
            "Escolha de ferramentas e fornecedores",
            "Roadmap e diagnóstico técnico"
          ]
        ],
        [
          "IA aplicada",
          "Times que entregam mais rápido com IA no dia a dia do desenvolvimento, sem abrir mão de qualidade e revisão.",
          [
            "IA no fluxo de desenvolvimento",
            "Adoção de Claude Code, Cursor e MCP pelo time",
            "Padrões de revisão e testes para código gerado",
            "Estratégia e casos de uso"
          ]
        ]
      ],
      "fmt_t": "Formas de contratação",
      "fmts": [
        [
          "Diagnóstico",
          "Raio-x do sistema ou da ideia, com recomendações priorizadas."
        ],
        [
          "Projeto",
          "Uma entrega definida, do desenho à produção."
        ],
        [
          "Acompanhamento",
          "Horas recorrentes como tech lead ou conselheiro técnico."
        ]
      ],
      "proc_h": "Como trabalho",
      "proc": [
        [
          "Escutar",
          "Entender o negócio, as pessoas e onde dói antes de falar de tecnologia."
        ],
        [
          "Diagnosticar",
          "Mapear sistemas, riscos e oportunidades. Priorizar pelo impacto."
        ],
        [
          "Construir",
          "Entregar em ciclos curtos, junto com o seu time, com resultado visível."
        ],
        [
          "Transferir",
          "Documentar e capacitar, para que a empresa siga sem depender de mim."
        ]
      ],
      "c_h": "Conceitos",
      "c_h2": "Engenharia em uma ficha.",
      "c_p": "Em vez de artigos longos: um tema por ficha, com um diagrama, os pontos que importam e o trade-off. Curto para ler entre duas reuniões, preciso para defender numa revisão técnica.",
      "c_open": "Abrir as fichas",
      "parts": "Lista de peças",
      "c1": [
        "01",
        "Estratégias de load balancer",
        "Conceito · Arquitetura",
        "O balanceador não “divide o tráfego por igual”: aplica uma regra, e a regra certa depende de como as requisições se comportam."
      ],
      "c2": [
        "02",
        "gRPC vs REST/HTTP",
        "Comparação · Redes e protocolos",
        "gRPC não é um “REST mais rápido”: é outro contrato. A escolha depende de quem chama a API."
      ],
      "q_t": "Outras fichas",
      "q_pub": "Core Web Vitals (LCP, INP e CLS)",
      "q_wip": "em desenho",
      "q": [
        "CSR, SSR e streaming",
        "Quando memoizar no React",
        "Cache HTTP e stale-while-revalidate"
      ],
      "lb": [
        "Cliente",
        "LB",
        "A",
        "B",
        "C"
      ],
      "crit": [
        "",
        "gRPC",
        "REST"
      ],
      "rows": [
        [
          "payload",
          "protobuf",
          "JSON"
        ],
        [
          "browser",
          "gRPC-Web",
          "nativo"
        ],
        [
          "cache",
          "—",
          "GET"
        ]
      ],
      "talks_h": "Palestras e eventos",
      "talks_p": "A agenda de palestras entra aqui em breve. Se você organiza um evento sobre software, arquitetura ou IA, vamos conversar.",
      "talks_cta": "Convidar para um evento",
      "soon": "Em breve",
      "end_h": "Qual problema a gente resolve primeiro?",
      "end_cta": "Enviar uma mensagem",
      "end_note": "Formulário protegido. Leio e respondo pessoalmente.",
      "reply_t": "Resposta",
      "reply_v": "Em até 1 dia útil",
      "social": [
        [
          "LinkedIn",
          "https://www.linkedin.com/in/fabricioereche"
        ],
        [
          "GitHub",
          "https://github.com/fabricioereche"
        ]
      ],
      "foot_l": "© 2026 Fabricio Reche · Consultoria em tecnologia",
      "foot_r": "fabricioereche.dev"
    },
    "contact": {
      "back": "voltar ao início",
      "backLabel": "Voltar ao início",
      "h1": "Conte o problema. Eu trago as perguntas certas.",
      "p": "Quanto mais contexto, melhor a primeira conversa. Leio cada mensagem pessoalmente e respondo em até 1 dia útil.",
      "next_t": "Depois do envio",
      "next": [
        "Você envia este formulário.",
        "Eu leio e respondo com perguntas.",
        "Marcamos 30 minutos, sem compromisso."
      ],
      "name": "Nome",
      "name_ph": "Como posso te chamar?",
      "email": "E-mail",
      "email_ph": "voce@empresa.com",
      "company": "Empresa",
      "optional": "opcional",
      "company_ph": "Nome da empresa ou projeto",
      "topic": "Assunto",
      "msg": "Mensagem",
      "msg_ph": "Qual o contexto, o desafio e o prazo?",
      "bot": "",
      "consent": "Concordo que meus dados sejam usados apenas para responder este contato, conforme a LGPD.",
      "req": "Campos com * são obrigatórios.",
      "send": "Enviar mensagem",
      "ok_stamp": "Recebido",
      "ok_h": "Mensagem recebida.",
      "ok_p": "Obrigado pelo contato. Vou ler com calma e responder no e-mail que você informou.",
      "ok_home": "Voltar ao início",
      "ok_again": "Enviar outra",
      "topics": [
        [
          "software",
          "Desenvolvimento de software"
        ],
        [
          "business",
          "Soluções empresariais"
        ],
        [
          "ai",
          "IA aplicada"
        ],
        [
          "talk",
          "Palestra ou evento"
        ],
        [
          "other",
          "Outro assunto"
        ]
      ]
    },
    "concepts": {
      "h1": "Conceitos",
      "intro": "Engenharia em uma ficha: um tema por vez, com diagrama, os pontos que importam e o trade-off. Curto para ler entre duas reuniões, preciso para defender numa revisão técnica.",
      "index": "Índice de fichas",
      "all": "Todas",
      "queue": "Em desenho",
      "sheet": "Ficha",
      "type": "Tipo",
      "category": "Categoria",
      "level": "Nível",
      "tags": "Tags",
      "published": "Publicado",
      "pub_v": "[DATA]",
      "addr": "Endereço",
      "diagram": "Vista",
      "compare": "Comparação",
      "notes": "Notas",
      "when": "Quando usar",
      "trade": "Trade-offs",
      "refs": "Referências",
      "prev": "Ficha anterior",
      "next": "Próxima ficha",
      "copy": "Copiar link",
      "copied": "Link copiado",
      "of": "de",
      "domain": "fabricioereche.dev/concepts/",
      "listen": "Ouça esse conceito",
      "pause": "Pausar",
      "speed": "Velocidade",
      "progress": "Progresso do áudio",
      "audioAvailable": "Áudio disponível"
    },
    "meta": {
      "siteName": "Fabricio Reche",
      "homeTitle": "Fabricio Reche — Consultoria em tecnologia",
      "homeDesc": "Consultor e tech lead com mais de 17 anos de software. Desenvolvimento de software, soluções empresariais e IA aplicada ao desenvolvimento.",
      "contactTitle": "Contato",
      "contactDesc": "Conte o problema. Respondo em até 1 dia útil.",
      "conceptsTitle": "Conceitos",
      "conceptsDesc": "Engenharia em uma ficha: system design, redes e frontend com diagrama, pontos-chave e trade-offs.",
      "privacyTitle": "Política de privacidade"
    },
    "common": {
      "skip": "Pular para o conteúdo",
      "backHome": "Voltar ao início",
      "privacy": "Privacidade",
      "langGroup": "Idioma",
      "mainNav": "Principal"
    },
    "form": {
      "sending": "Enviando…",
      "errRequired": "Preencha nome, e-mail, mensagem e o aceite.",
      "errEmail": "Confira o e-mail informado.",
      "errCaptcha": "Confirme a verificação anti-bot.",
      "errRate": "Muitas tentativas em pouco tempo. Tente de novo em um minuto.",
      "errServer": "Não consegui enviar agora. Tente de novo em instantes.",
      "errConfig": "O formulário não está disponível no momento. Tente de novo mais tarde.",
      "errMessage": "A mensagem precisa de pelo menos 10 caracteres.",
      "privacyLink": "Como uso seus dados",
      "verifying": "Carregando a verificação anti-bot…"
    },
    "notFound": {
      "title": "Página não encontrada",
      "body": "Esta página não existe ou mudou de endereço.",
      "cta": "Voltar ao início"
    }
  },
  "en": {
    "home": {
      "open_menu": "Open menu",
      "nav": [
        [
          "#about",
          "About"
        ],
        [
          "#services",
          "Services"
        ],
        [
          "#concepts",
          "Concepts"
        ],
        [
          "#talks",
          "Talks"
        ]
      ],
      "cta": "Book a call",
      "h1": "Technology that moves the business — not just the code.",
      "dim": "17+ years of software",
      "chart_t": "Career from 2008 to 2026, drawn as a commit graph: each branch is a stage of the work.",
      "chart_hint": "Hover or focus a star",
      "chart_now": "now",
      "intro": "A consultant and tech lead who designs the solution, writes and reviews the code, and leads the team that ships it. For companies that need to turn an idea into a product, untangle systems that outgrew themselves or put AI to real work.",
      "see": "See the services",
      "drw": {
        "ui": "Product / interface",
        "api": "APIs & services",
        "erp": "ERP / legacy",
        "data": "Data",
        "ai": "AI model",
        "alt": "Drawing of a system: interface, APIs, data, a legacy ERP and an AI model, with the three services marked by numbered balloons."
      },
      "legend": [
        "Software development",
        "Business solutions",
        "Applied AI"
      ],
      "tb": {
        "project": "Project",
        "project_v": "Technology consulting",
        "sheet": "Sheet",
        "card": "Sheet",
        "resp": "Engineer",
        "resp_v": "Fabricio Reche · software engineer, tech lead",
        "status": "Status",
        "status_v": "Available for new projects · 2026",
        "ask": "What do you need to solve?",
        "ph": "E.g. connect the ERP to the online store",
        "go": "Start the conversation"
      },
      "about_h": "I started with code. I stayed for the people and the hard problems.",
      "about_p1": "I’m Fabricio Reche, a software engineer and tech lead based in Joinville, Brazil. Over more than 17 years I’ve worked across ERP, integrations, full stack and frontend architecture: building products, untangling legacy systems and leading teams. And I learned that the hard part is rarely the technology itself, but deciding what to build, in what order and with whom.",
      "about_p2": "Since 2021 I’ve worked remotely with US and European companies. Today I work as an independent consultant: I join your team, learn the business context and leave behind clear decisions, better code and a stronger team.",
      "notes_t": "General notes",
      "notes": [
        "Simple before clever.",
        "Business before stack.",
        "Knowledge stays with the team."
      ],
      "rev_t": "Revision table",
      "rev_h": [
        "Rev.",
        "Year",
        "Description"
      ],
      "revs": [
        [
          "G",
          "2026",
          "Independent consultant: software, systems & AI"
        ],
        [
          "F",
          "2023–2026",
          "SteepRock (USA) · Senior Frontend Engineer and, in 2025, Tech Lead for 3 engineers and 1 QA. Architecture migration with roughly 60% faster page loads."
        ],
        [
          "E",
          "2021–2023",
          "CI&T and Dextra · Full stack with React, Next.js, Go and gRPC for US and European clients, on AWS, GCP and Kubernetes."
        ],
        [
          "D",
          "2020–2021",
          "TOTVS Curitiba · Protheus ERP, Fluig and REST, SOAP and file-based integrations."
        ],
        [
          "C",
          "2017–2020",
          "FR Soluções · Independent consulting: custom software, ERP integrations and IT team organization."
        ],
        [
          "B",
          "2011–2017",
          "TOTVS SC, C2 Consultoria and Sensus · Protheus ERP customization and software-factory coordination."
        ],
        [
          "A",
          "2008",
          "Initial commit: .NET applications at Zyoncore, in Chapecó, Brazil."
        ]
      ],
      "svc_h": "Services",
      "svc_lead": "Every project starts with a conversation about the problem. The solution comes later, and may combine more than one part.",
      "svc_cols": [
        "Item",
        "Part",
        "Function",
        "Includes"
      ],
      "svcs": [
        [
          "Software development",
          "From zero to a product in production, or from chaos to a sustainable system.",
          [
            "Architecture & technical review",
            "Legacy modernization",
            "Fractional tech leadership",
            "Code review & team mentoring"
          ]
        ],
        [
          "Business solutions",
          "Systems that talk to each other and keep up as the company grows.",
          [
            "System & API integration",
            "Process automation",
            "Tool & vendor selection",
            "Roadmap & technical assessment"
          ]
        ],
        [
          "Applied AI",
          "Teams that ship faster with AI in everyday development, without giving up quality or review.",
          [
            "AI in the development workflow",
            "Rolling out Claude Code, Cursor and MCP to the team",
            "Review and testing standards for generated code",
            "Strategy & use cases"
          ]
        ]
      ],
      "fmt_t": "Ways to engage",
      "fmts": [
        [
          "Assessment",
          "An X-ray of the system or idea, with prioritized recommendations."
        ],
        [
          "Project",
          "A defined deliverable, from design to production."
        ],
        [
          "Retainer",
          "Recurring hours as tech lead or technical advisor."
        ]
      ],
      "proc_h": "How I work",
      "proc": [
        [
          "Listen",
          "Understand the business, the people and the pain points before talking technology."
        ],
        [
          "Diagnose",
          "Map systems, risks and opportunities. Prioritize by impact."
        ],
        [
          "Build",
          "Ship in short cycles, alongside your team, with visible results."
        ],
        [
          "Hand over",
          "Document and train, so the company keeps going without depending on me."
        ]
      ],
      "c_h": "Concepts",
      "c_h2": "Engineering on one sheet.",
      "c_p": "Instead of long articles: one topic per sheet, with a diagram, the points that matter and the trade-off. Short enough to read between two meetings, precise enough to defend in a design review.",
      "c_open": "Open the sheets",
      "parts": "Parts list",
      "c1": [
        "01",
        "Load balancer strategies",
        "Concept · System design",
        "A load balancer doesn’t “split traffic evenly”: it applies a rule, and the right rule depends on how requests behave."
      ],
      "c2": [
        "02",
        "gRPC vs REST/HTTP",
        "Comparison · Networking & protocols",
        "gRPC isn’t a “faster REST”: it’s a different contract. The choice depends on who calls the API."
      ],
      "q_t": "More sheets",
      "q_pub": "Core Web Vitals (LCP, INP and CLS)",
      "q_wip": "in progress",
      "q": [
        "CSR, SSR and streaming",
        "When to memoize in React",
        "HTTP cache and stale-while-revalidate"
      ],
      "lb": [
        "Client",
        "LB",
        "A",
        "B",
        "C"
      ],
      "crit": [
        "",
        "gRPC",
        "REST"
      ],
      "rows": [
        [
          "payload",
          "protobuf",
          "JSON"
        ],
        [
          "browser",
          "gRPC-Web",
          "native"
        ],
        [
          "cache",
          "—",
          "GET"
        ]
      ],
      "talks_h": "Talks & events",
      "talks_p": "The talks calendar lands here soon. If you run an event on software, architecture or AI, let’s talk.",
      "talks_cta": "Invite me to an event",
      "soon": "Coming soon",
      "end_h": "Which problem do we solve first?",
      "end_cta": "Send a message",
      "end_note": "Protected form. I read and reply personally.",
      "reply_t": "Reply",
      "reply_v": "Within 1 business day",
      "social": [
        [
          "LinkedIn",
          "https://www.linkedin.com/in/fabricioereche"
        ],
        [
          "GitHub",
          "https://github.com/fabricioereche"
        ]
      ],
      "foot_l": "© 2026 Fabricio Reche · Technology consulting",
      "foot_r": "fabricioereche.dev"
    },
    "contact": {
      "back": "back to home",
      "backLabel": "Back to home",
      "h1": "Tell me the problem. I’ll bring the right questions.",
      "p": "The more context, the better our first conversation. I read every message myself and reply within 1 business day.",
      "next_t": "After you send it",
      "next": [
        "You send this form.",
        "I read it and reply with questions.",
        "We book a free 30-minute call."
      ],
      "name": "Name",
      "name_ph": "What should I call you?",
      "email": "Email",
      "email_ph": "you@company.com",
      "company": "Company",
      "optional": "optional",
      "company_ph": "Company or project name",
      "topic": "Subject",
      "msg": "Message",
      "msg_ph": "What’s the context, the challenge and the timeline?",
      "bot": "",
      "consent": "I agree that my data will be used only to reply to this message.",
      "req": "Fields marked * are required.",
      "send": "Send message",
      "ok_stamp": "Received",
      "ok_h": "Message received.",
      "ok_p": "Thanks for reaching out. I’ll read it carefully and reply to the email you provided.",
      "ok_home": "Back to home",
      "ok_again": "Send another",
      "topics": [
        [
          "software",
          "Software development"
        ],
        [
          "business",
          "Business solutions"
        ],
        [
          "ai",
          "Applied AI"
        ],
        [
          "talk",
          "Talk or event"
        ],
        [
          "other",
          "Something else"
        ]
      ]
    },
    "concepts": {
      "h1": "Concepts",
      "intro": "Engineering on one sheet: one topic at a time, with a diagram, the points that matter and the trade-off. Short enough to read between two meetings, precise enough to defend in a design review.",
      "index": "Sheet index",
      "all": "All",
      "queue": "On the drawing board",
      "sheet": "Sheet",
      "type": "Type",
      "category": "Category",
      "level": "Level",
      "tags": "Tags",
      "published": "Published",
      "pub_v": "[DATE]",
      "addr": "Address",
      "diagram": "View",
      "compare": "Comparison",
      "notes": "Notes",
      "when": "When to use",
      "trade": "Trade-offs",
      "refs": "References",
      "prev": "Previous sheet",
      "next": "Next sheet",
      "copy": "Copy link",
      "copied": "Link copied",
      "of": "of",
      "domain": "fabricioereche.dev/en/concepts/",
      "listen": "Listen to this concept",
      "pause": "Pause",
      "speed": "Playback speed",
      "progress": "Audio progress",
      "audioAvailable": "Audio available"
    },
    "meta": {
      "siteName": "Fabricio Reche",
      "homeTitle": "Fabricio Reche — Technology consulting",
      "homeDesc": "Consultant and tech lead with 17+ years in software. Software development, business solutions and AI applied to development.",
      "contactTitle": "Contact",
      "contactDesc": "Tell me the problem. I reply within 1 business day.",
      "conceptsTitle": "Concepts",
      "conceptsDesc": "Engineering on one sheet: system design, networking and frontend with a diagram, key points and trade-offs.",
      "privacyTitle": "Privacy policy"
    },
    "common": {
      "skip": "Skip to content",
      "backHome": "Back to home",
      "privacy": "Privacy",
      "langGroup": "Language",
      "mainNav": "Main"
    },
    "form": {
      "sending": "Sending…",
      "errRequired": "Fill in name, email, message and the consent box.",
      "errEmail": "Please check the email address.",
      "errCaptcha": "Please complete the anti-bot check.",
      "errRate": "Too many attempts in a short time. Try again in a minute.",
      "errServer": "I couldn’t send it right now. Please try again shortly.",
      "errConfig": "The form isn’t available right now. Please try again later.",
      "errMessage": "The message needs at least 10 characters.",
      "privacyLink": "How I use your data",
      "verifying": "Loading the anti-bot check…"
    },
    "notFound": {
      "title": "Page not found",
      "body": "This page doesn’t exist or has moved.",
      "cta": "Back to home"
    }
  }
};

export type Dictionary = (typeof dictionaries)['pt'];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] as Dictionary;
}
