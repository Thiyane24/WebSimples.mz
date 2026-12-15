/**
 * Todo o texto do site, nos dois idiomas.
 *
 * Para alterar uma frase, edita-a aqui — nunca no JSX.
 * Português de Moçambique (grafia pré-AO90: contacto, projecto, facturação).
 */

export type Locale = "pt" | "en";

export interface Kpi {
  label: string;
  valor: string;
  unidade?: string;
}

export interface Dor {
  titulo: string;
  texto: string;
  imagem: string;
  alt: string;
  micro: {
    etiqueta: string;
    titulo: string;
    mensagem: string;
    extra: string;
  };
}

export interface Servico {
  titulo: string;
  texto: string;
  entregas: string[];
}

export interface Passo {
  titulo: string;
  texto: string;
}

export interface SiteContent {
  lang: string;
  skip: string;
  navegacao: { href: string; label: string }[];
  alternarIdioma: { rotulo: string; pt: string; en: string };

  heroi: {
    eyebrow: string;
    titulo: string;
    destaque: string;
    lead: string;
    ctaPrimario: string;
    ctaSecundario: string;
    nota: string;
    imagemAlt: string;
  };

  demo: {
    ficheiro: string;
    hora: string;
    titulo: string;
    periodo: string;
    kpis: Kpi[];
    /** Altura relativa de cada barra, em percentagem. */
    barras: number[];
    dias: string[];
    nota: string;
    rodape: string;
    legenda: string;
    etiquetaProprio: string;
    ariaGrafico: string;
  };

  bento: {
    remetente: string;
    mensagem: string;
    anexo: string;
    insight: string;
    automacaoTitulo: string;
    automacaoPedido: string;
    automacaoAccao: string;
    automacaoTempo: string;
    webTitulo: string;
    webBadge: string;
    webNota: string;
    fotoAlt: string;
    fotoLegenda: string;
  };

  dor: {
    titulo: string;
    itens: Dor[];
  };

  servicos: {
    eyebrow: string;
    titulo: string;
    itens: Servico[];
    nota: { antes: string; link: string; depois: string };
  };

  projetos: {
    eyebrow: string;
    titulo: string;
    conceito: {
      categoria: string;
      badge: string;
      titulo: string;
      descricao: string;
      destaques: string[];
      ctaPrimario: string;
      ctaSecundario: string;
      demoUrl: string;
      imagem: string;
      imagemAlt: string;
      previewAria: string;
      vistaHero: string;
      vistaMenu: string;
      dicaScroll: string;
    };
  };

  produtos: {
    eyebrow: string;
    titulo: string;
    lead: string;
    insightzone: {
      etiquetaDisponivel: string;
      etiquetaProprio: string;
      nome: string;
      tagline: string;
      texto: string;
      funcionalidades: string[];
      precoPrefixo: string;
      precoValor: string;
      cta: string;
      comoUsaTitulo: string;
      comoUsa: string[];
      nota: string;
      ariaComoUsa: string;
    };
  };

  processo: {
    eyebrow: string;
    titulo: string;
    itens: Passo[];
  };

  contacto: {
    eyebrow: string;
    titulo: string;
    lead: string;
    ctaWhatsapp: string;
    cidade: string;
    instagramRotulo: string;
  };

  rodape: {
    frase: string;
    navRotulo: string;
    nota: string;
    notaDestaque: string;
    creditos: string;
    creditosUrl: string;
    creditosLicencaUrl: string;
    assinatura: string;
    ano: number;
  };

  ui: {
    whatsapp: string;
    navRotulo: string;
    abrirMenu: string;
    fecharMenu: string;
    fabRotulo: string;
    marcaAlt: string;
  };
}

/* ------------------------------------------------------------------ */
/*  Português                                                          */
/* ------------------------------------------------------------------ */

const pt: SiteContent = {
  lang: "pt",
  skip: "Saltar para o conteúdo",
  navegacao: [
    { href: "#servicos", label: "Soluções" },
    { href: "#projetos", label: "Projetos" },
    { href: "#produtos", label: "Produtos" },
    { href: "#processo", label: "Como trabalhamos" },
    { href: "#contacto", label: "Contacto" },
  ],
  alternarIdioma: { rotulo: "Idioma", pt: "PT", en: "EN" },

  heroi: {
    eyebrow: "SOFTWARE & AUTOMAÇÃO • MOÇAMBIQUE",
    titulo: "Software para o seu negócio",
    destaque: "crescer",
    lead:
      "Criamos websites, sistemas à medida e relatórios PDF automáticos no WhatsApp para empresas em Moçambique. Menos trabalho manual, decisões mais claras.",
    ctaPrimario: "Falar no WhatsApp",
    ctaSecundario: "Explorar soluções",
    nota: "Respondemos em horário útil, normalmente no próprio dia.",
    imagemAlt:
      "Colunas e escadaria de pedra banhadas pela luz lateral do fim de tarde",
  },

  demo: {
    ficheiro: "vendas_da_semana.xlsx",
    hora: "08:12",
    titulo: "Relatório semanal",
    periodo: "Seg a Dom",
    kpis: [
      { label: "Receita", valor: "148.500", unidade: "MT" },
      { label: "Transacções", valor: "212" },
      { label: "Melhor dia", valor: "Sáb" },
    ],
    barras: [34, 46, 41, 58, 72, 100, 38],
    dias: ["S", "T", "Q", "Q", "S", "S", "D"],
    nota:
      "As vendas subiram 12% face à semana passada. O sábado sozinho valeu 24% da semana.",
    rodape: "08:12 · entregue em 41 s",
    legenda:
      "Demonstração do InsightZone, o nosso produto de relatórios por WhatsApp.",
    etiquetaProprio: "projeto próprio",
    ariaGrafico: "Gráfico de vendas por dia da semana, com pico ao sábado",
  },

  bento: {
    remetente: "InsightZone",
    mensagem: "Segue o relatório desta semana, já está pronto.",
    anexo: "Relatorio_Semanal.pdf • 4 páginas",
    insight: "Sábado foi o melhor dia: 24% da semana.",
    automacaoTitulo: "Automação & sistemas",
    automacaoPedido: "Encomenda #104",
    automacaoAccao: "Stock atualizado",
    automacaoTempo: "(0.4s)",
    webTitulo: "Websites rápidos",
    webBadge: "< 0.8s",
    webNota: "Pronto para telemóvel",
    fotoAlt: "Portátil aberto sobre uma secretária de madeira com livros ao fundo",
    fotoLegenda: "Ferramentas simples, a trabalhar onde o negócio acontece.",
  },

  dor: {
    titulo: "O problema quase nunca é vender. É perder o que já chegou.",
    itens: [
      {
        titulo: "Encomendas que se perdem",
        texto:
          "Os pedidos entram pelo WhatsApp, por telefone e por papel. Ninguém sabe quem atendeu, o que ficou por responder nem quanto ficou por facturar.",
        imagem: "/images/encomendas-mercado.jpg",
        alt: "Banca de mercado com produtos e clientes a conversar",
        micro: {
          etiqueta: "Sem resposta há 4h",
          titulo: "Encomenda · WhatsApp",
          mensagem: "Bom dia, têm este produto?",
          extra: "Cliente à espera",
        },
      },
      {
        titulo: "Stock sem controlo",
        texto:
          "Só descobre que um produto acabou quando o cliente já está a perguntar por ele. Comprar a mais ou a menos passa a ser um palpite.",
        imagem: "/images/stock-arquivo.jpg",
        alt: "Prateleiras de arquivo com caixas e pastas alinhadas",
        micro: {
          etiqueta: "Stock: 2 un. restantes",
          titulo: "Sabonete natural",
          mensagem: "Reposição sugerida",
          extra: "Última entrada: 12/06",
        },
      },
      {
        titulo: "Decisões às cegas",
        texto:
          "No fim do mês ainda não sabe quanto vendeu, qual foi o melhor dia nem o que mais sai. Os números estão em folhas espalhadas, ou só na cabeça de alguém.",
        imagem: "/images/facturas-secretaria.jpg",
        alt: "Secretária de escritório com caixas, papéis e computador",
        micro: {
          etiqueta: "Folhas por arrumar",
          titulo: "Vendas da semana",
          mensagem: "41 300 · 28 750 · 19 460…",
          extra: "Total fiável: 148 500 MT",
        },
      },
    ],
  },

  servicos: {
    eyebrow: "Serviços",
    titulo: "Quatro coisas, feitas bem.",
    itens: [
      {
        titulo: "Websites",
        texto:
          "Sites rápidos, pensados para telemóvel e desenhados para transformar visitantes em contactos. Com o botão de WhatsApp em todas as páginas.",
        entregas: [
          "Design personalizado",
          "Carrega em menos de 2 s",
          "SEO básico incluído",
        ],
      },
      {
        titulo: "Automação de WhatsApp",
        texto:
          "Um contacto novo no site ou num anúncio recebe resposta em segundos, com o nome dele, e a sua equipa é avisada ao mesmo tempo.",
        entregas: [
          "Resposta em menos de 5 s",
          "Facebook e Instagram Lead Ads",
          "Registo em folha ou CRM",
        ],
      },
      {
        titulo: "Software à medida",
        texto:
          "Quando o Excel deixa de chegar, construímos a ferramenta certa para o seu processo: vendas, stock, clientes, marcações.",
        entregas: [
          "Feito ao seu processo",
          "Sem licenças mensais",
          "Documentado e entregue",
        ],
      },
      {
        titulo: "Relatórios automáticos",
        texto:
          "Os dados do seu negócio transformados num relatório claro, entregue no seu WhatsApp à hora que escolher.",
        entregas: [
          "PDF diário ou semanal",
          "Vendas, facturação e stock",
          "Sem abrir folhas de cálculo",
        ],
      },
    ],
    nota: {
      antes: "Não sabe qual destes precisa?",
      link: "Comece por uma conversa",
      depois: "e a resposta é muitas vezes mais pequena do que se imagina.",
    },
  },

  projetos: {
    eyebrow: "Projetos & Conceitos",
    titulo: "Conceitos desenhados para negócios reais.",
    conceito: {
      categoria: "01 / WEBSITES & MENU DIGITAL",
      badge: "CONCEITO • DEMONSTRAÇÃO",
      titulo: "Cafetaria & Menu Interativo (Conceito)",
      descricao:
        "Conceito de website mobile-first para cafetarias e restauração em Maputo. Combina identidade visual forte, menu digital interativo com preços em Meticais e pedido rápido sem complicações.",
      destaques: [
        "Design Mobile-First",
        "Menu Digital Interativo",
        "Carregamento Rápido",
      ],
      ctaPrimario: "Ver demonstração ao vivo",
      ctaSecundario: "Quero algo parecido para o meu negócio",
      demoUrl: "https://bicawebsite-illustration.vercel.app/",
      imagem: "/images/bica-conceito-mobile.jpg",
      imagemAlt:
        "Pré-visualização mobile do conceito Bica Maputo com a secção hero e o menu digital interactivo em Meticais",
      previewAria:
        "Pré-visualização interactiva em telemóvel do conceito Cafetaria & Menu Interativo",
      vistaHero: "Secção hero",
      vistaMenu: "Menu digital",
      dicaScroll: "Deslize no ecrã ou alterne a vista",
    },
  },

  produtos: {
    eyebrow: "Produtos",
    titulo: "Construímos os nossos próprios produtos.",
    lead:
      "Não revendemos software de terceiros. O que está aqui foi desenhado e programado por nós para resolver problemas que vimos de perto.",
    insightzone: {
      etiquetaDisponivel: "Disponível",
      etiquetaProprio: "projeto próprio",
      nome: "InsightZone",
      tagline: "Business intelligence entregue pelo WhatsApp.",
      texto:
        "Envie o ficheiro de vendas da semana, CSV ou Excel, e receba, em menos de 60 segundos, um relatório com quanto ganhou, qual foi o melhor dia e os produtos que mais saíram. Sem instalar nada, sem login, sem aprender uma ferramenta nova.",
      funcionalidades: [
        "Relatório em PDF em menos de 60 segundos",
        "Envio automático semanal, sem ter de pedir",
        "Alerta quando as vendas caem mais de 20%",
        "Comandos simples: «resumo», «top», «relatório»",
      ],
      precoPrefixo: "Planos desde",
      precoValor: "640 MT/mês",
      cta: "Pedir demonstração",
      comoUsaTitulo: "Como se usa",
      comoUsa: [
        "Envia o ficheiro de vendas pelo WhatsApp",
        "O sistema lê, valida e calcula as métricas",
        "Recebe o relatório em PDF na mesma conversa",
      ],
      nota:
        "Lê CSV, Excel e PDF com texto. Relatório de duas páginas, legível no telemóvel.",
      ariaComoUsa: "Como funciona o InsightZone",
    },
  },

  processo: {
    eyebrow: "Como trabalhamos",
    titulo: "Três passos. Sem surpresas.",
    itens: [
      {
        titulo: "Conversa",
        texto:
          "Uma chamada de 30 minutos, por WhatsApp ou vídeo. Contamos o que o seu negócio faz hoje, onde perde tempo e o que quer mudar.",
      },
      {
        titulo: "Proposta clara",
        texto:
          "Recebe por escrito o que vamos construir, quanto custa e quando fica pronto. Sem letras pequenas.",
      },
      {
        titulo: "Construção e entrega",
        texto:
          "Desenvolvemos, testamos consigo e colocamos a funcionar. Depois ficamos disponíveis para ajustes e manutenção.",
      },
    ],
  },

  contacto: {
    eyebrow: "Contacto",
    titulo: "Vamos conversar?",
    lead:
      "Conte-nos o que o seu negócio precisa. Respondemos no WhatsApp em horário útil, sem formulários e sem chamadas de vendas.",
    ctaWhatsapp: "Falar no WhatsApp",
    cidade: "Maputo, Moçambique",
    instagramRotulo: "Instagram",
  },

  rodape: {
    frase: "Software para o seu negócio crescer.",
    navRotulo: "Links do rodapé",
    nota: "Só projectos reais. As demonstrações estão identificadas como",
    notaDestaque: "projeto próprio",
    creditos:
      "Fotografia do herói: Yarkolp / Wikimedia Commons, CC BY-SA 3.0 (recortada). Fotografias da dor: CC0 via Openverse.",
    creditosUrl:
      "https://commons.wikimedia.org/wiki/File:Georgia,_Imereti,_Tskaltubo_-_%D0%A1%D0%B0%D0%BD%D0%B0%D1%82%D0%BE%D1%80%D0%B8%D0%B9_%D0%98%D0%BC%D0%B5%D1%80%D0%B5%D1%82%D0%B8_(%D0%A6%D1%85%D0%B0%D0%BB%D1%82%D1%83%D0%B1%D0%BE)_WMID7140609.jpg",
    creditosLicencaUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    assinatura: "Feito por nós, de ponta a ponta.",
    ano: 2026,
  },

  ui: {
    whatsapp: "Falar no WhatsApp",
    navRotulo: "Navegação principal",
    abrirMenu: "Abrir menu",
    fecharMenu: "Fechar menu",
    fabRotulo: "Falar no WhatsApp",
    marcaAlt: "WebSimples Technology",
  },
};

/* ------------------------------------------------------------------ */
/*  English                                                            */
/* ------------------------------------------------------------------ */

const en: SiteContent = {
  lang: "en",
  skip: "Skip to content",
  navegacao: [
    { href: "#servicos", label: "Solutions" },
    { href: "#projetos", label: "Projects" },
    { href: "#produtos", label: "Products" },
    { href: "#processo", label: "How we work" },
    { href: "#contacto", label: "Contact" },
  ],
  alternarIdioma: { rotulo: "Language", pt: "PT", en: "EN" },

  heroi: {
    eyebrow: "SOFTWARE & AUTOMATION • MOZAMBIQUE",
    titulo: "Software for your business to",
    destaque: "grow",
    lead:
      "We build websites, custom systems and automated WhatsApp PDF reports for businesses in Mozambique. Less manual work, clearer decisions.",
    ctaPrimario: "Talk on WhatsApp",
    ctaSecundario: "Explore solutions",
    nota: "We reply during working hours, usually the same day.",
    imagemAlt:
      "Stone columns and staircase lit by low afternoon sunlight",
  },

  demo: {
    ficheiro: "sales_this_week.xlsx",
    hora: "08:12",
    titulo: "Weekly report",
    periodo: "Mon to Sun",
    kpis: [
      { label: "Revenue", valor: "148,500", unidade: "MT" },
      { label: "Transactions", valor: "212" },
      { label: "Best day", valor: "Sat" },
    ],
    barras: [34, 46, 41, 58, 72, 100, 38],
    dias: ["M", "T", "W", "T", "F", "S", "S"],
    nota:
      "Sales are up 12% on last week. Saturday alone accounted for 24% of the week.",
    rodape: "08:12 · delivered in 41 s",
    legenda: "A demo of InsightZone, our WhatsApp reporting product.",
    etiquetaProprio: "own project",
    ariaGrafico: "Chart of sales by day of the week, peaking on Saturday",
  },

  bento: {
    remetente: "InsightZone",
    mensagem: "Here is this week's report, it's ready.",
    anexo: "Weekly_Report.pdf • 4 pages",
    insight: "Saturday was the best day: 24% of the week.",
    automacaoTitulo: "Automation & systems",
    automacaoPedido: "Order #104",
    automacaoAccao: "Stock updated",
    automacaoTempo: "(0.4s)",
    webTitulo: "Fast websites",
    webBadge: "< 0.8s",
    webNota: "Ready on mobile",
    fotoAlt: "Open laptop on a wooden desk with books in the background",
    fotoLegenda: "Simple tools, working right where the business happens.",
  },

  dor: {
    titulo: "The problem is rarely selling. It's losing what already came in.",
    itens: [
      {
        titulo: "Orders that get lost",
        texto:
          "Orders come in over WhatsApp, by phone and on paper. Nobody knows who handled what, what went unanswered, or how much was never invoiced.",
        imagem: "/images/encomendas-mercado.jpg",
        alt: "Market stall with goods and customers talking",
        micro: {
          etiqueta: "Unanswered for 4h",
          titulo: "Order · WhatsApp",
          mensagem: "Hi, do you have this in stock?",
          extra: "Customer waiting",
        },
      },
      {
        titulo: "Stock out of control",
        texto:
          "You only find out a product has run out when a customer is already asking for it. Buying too much or too little becomes a guess.",
        imagem: "/images/stock-arquivo.jpg",
        alt: "Archive shelves lined with boxes and folders",
        micro: {
          etiqueta: "Stock: 2 units left",
          titulo: "Natural soap",
          mensagem: "Restock suggested",
          extra: "Last restock: 12/06",
        },
      },
      {
        titulo: "Decisions made blind",
        texto:
          "At month end you still don't know what you sold, which day was best or what sells fastest. The numbers sit in scattered spreadsheets, or only in someone's head.",
        imagem: "/images/facturas-secretaria.jpg",
        alt: "Busy office desk with boxes, paperwork and a computer",
        micro: {
          etiqueta: "Scattered sheets",
          titulo: "Weekly sales",
          mensagem: "41,300 · 28,750 · 19,460…",
          extra: "Reliable total: 148,500 MT",
        },
      },
    ],
  },

  servicos: {
    eyebrow: "Services",
    titulo: "Four things, done well.",
    itens: [
      {
        titulo: "Websites",
        texto:
          "Fast sites, built for phones and designed to turn visitors into contacts. With a WhatsApp button on every page.",
        entregas: [
          "Custom design",
          "Loads in under 2 s",
          "Basic SEO included",
        ],
      },
      {
        titulo: "WhatsApp automation",
        texto:
          "A new contact from your site or an ad gets a reply in seconds, addressed by name, and your team is notified at the same time.",
        entregas: [
          "Reply in under 5 s",
          "Facebook & Instagram Lead Ads",
          "Logged to a sheet or CRM",
        ],
      },
      {
        titulo: "Custom software",
        texto:
          "When spreadsheets stop being enough, we build the right tool for your process: sales, stock, customers, bookings.",
        entregas: [
          "Built around your process",
          "No monthly licences",
          "Documented and handed over",
        ],
      },
      {
        titulo: "Automated reports",
        texto:
          "Your business data turned into a clear report, delivered to your WhatsApp at the time you choose.",
        entregas: [
          "Daily or weekly PDF",
          "Sales, invoicing and stock",
          "No spreadsheets to open",
        ],
      },
    ],
    nota: {
      antes: "Not sure which one you need?",
      link: "Start with a conversation",
      depois: "and the answer is often smaller than you think.",
    },
  },

  projetos: {
    eyebrow: "Projects & Concepts",
    titulo: "Concepts designed for real businesses.",
    conceito: {
      categoria: "01 / WEBSITES & DIGITAL MENU",
      badge: "CONCEPT • DEMO",
      titulo: "Café & Interactive Menu (Concept)",
      descricao:
        "Mobile-first website concept for cafés and restaurants in Maputo. Combines a strong visual identity, an interactive digital menu priced in Meticais, and fast, frictionless ordering.",
      destaques: [
        "Mobile-First Design",
        "Interactive Digital Menu",
        "Fast Loading",
      ],
      ctaPrimario: "View live demo",
      ctaSecundario: "I want something similar for my business",
      demoUrl: "https://bicawebsite-illustration.vercel.app/",
      imagem: "/images/bica-conceito-mobile.jpg",
      imagemAlt:
        "Mobile preview of the Bica Maputo concept showing the hero section and interactive digital menu priced in Meticais",
      previewAria:
        "Interactive mobile preview of the Café & Interactive Menu concept",
      vistaHero: "Hero section",
      vistaMenu: "Digital menu",
      dicaScroll: "Scroll inside or switch view",
    },
  },

  produtos: {
    eyebrow: "Products",
    titulo: "We build our own products.",
    lead:
      "We don't resell other companies' software. What you see here was designed and built by us to solve problems we saw up close.",
    insightzone: {
      etiquetaDisponivel: "Available",
      etiquetaProprio: "own project",
      nome: "InsightZone",
      tagline: "Business intelligence delivered over WhatsApp.",
      texto:
        "Send this week's sales file, CSV or Excel, and get back, in under 60 seconds, a report with what you earned, your best day and your best selling products. Nothing to install, no login, no new tool to learn.",
      funcionalidades: [
        "PDF report in under 60 seconds",
        "Automatic weekly send, no need to ask",
        "Alert when sales drop more than 20%",
        "Simple commands: 'summary', 'top', 'report'",
      ],
      precoPrefixo: "Plans from",
      precoValor: "640 MT/month",
      cta: "Request a demo",
      comoUsaTitulo: "How it works",
      comoUsa: [
        "Send your sales file over WhatsApp",
        "The system reads, validates and calculates the metrics",
        "You get the PDF report in the same conversation",
      ],
      nota:
        "Reads CSV, Excel and PDFs with selectable text. A short report, readable on a phone.",
      ariaComoUsa: "How InsightZone works",
    },
  },

  processo: {
    eyebrow: "How we work",
    titulo: "Three steps. No surprises.",
    itens: [
      {
        titulo: "Conversation",
        texto:
          "A half hour call, over WhatsApp or video. We talk through what your business does today, where it loses time and what you want to change.",
      },
      {
        titulo: "A clear proposal",
        texto:
          "You get in writing what we will build, what it costs and when it will be ready. No small print.",
      },
      {
        titulo: "Build and handover",
        texto:
          "We build it, test it with you and put it to work. Afterwards we stay available for adjustments and maintenance.",
      },
    ],
  },

  contacto: {
    eyebrow: "Contact",
    titulo: "Let's talk?",
    lead:
      "Tell us what your business needs. We reply on WhatsApp during working hours, with no forms and no sales calls.",
    ctaWhatsapp: "Talk on WhatsApp",
    cidade: "Maputo, Mozambique",
    instagramRotulo: "Instagram",
  },

  rodape: {
    frase: "Software for your business to grow.",
    navRotulo: "Footer links",
    nota: "Only real projects. Demos are labelled as",
    notaDestaque: "own project",
    creditos:
      "Hero photograph: Yarkolp / Wikimedia Commons, CC BY-SA 3.0 (cropped). Pain photographs: CC0 via Openverse.",
    creditosUrl:
      "https://commons.wikimedia.org/wiki/File:Georgia,_Imereti,_Tskaltubo_-_%D0%A1%D0%B0%D0%BD%D0%B0%D1%82%D0%BE%D1%80%D0%B8%D0%B9_%D0%98%D0%BC%D0%B5%D1%80%D0%B5%D1%82%D0%B8_(%D0%A6%D1%85%D0%B0%D0%BB%D1%82%D1%83%D0%B1%D0%BE)_WMID7140609.jpg",
    creditosLicencaUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    assinatura: "Built by us, end to end.",
    ano: 2026,
  },

  ui: {
    whatsapp: "Talk on WhatsApp",
    navRotulo: "Main navigation",
    abrirMenu: "Open menu",
    fecharMenu: "Close menu",
    fabRotulo: "Talk on WhatsApp",
    marcaAlt: "WebSimples Technology",
  },
};

export const CONTENT: Record<Locale, SiteContent> = { pt, en };

export function getContent(locale: Locale): SiteContent {
  return CONTENT[locale];
}
