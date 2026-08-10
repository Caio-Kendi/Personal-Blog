/* ==========================================================================
   CONTEÚDO DO SITE - edite só este arquivo para trocar tudo.
   Campos com {pt, en} são bilíngues. Placeholders estão entre [colchetes].
   ========================================================================== */

const SITE = {
  /* ---- Identidade ------------------------------------------------------ */
  name: "Nakashima, Caio",
  initials: "NC",
  /* Título grande da home. Cada item do array é uma linha. Máx. 3 linhas. */
  headline: {
    pt: ["NAKASHIMA,", "CAIO"],
    en: ["NAKASHIMA,", "CAIO"],
  },
  /* Aparece logo abaixo do nome: é a segunda linha que alguém lê no currículo,
     então carrega cargo, não personagem. */
  tagline: {
    pt: "Desenvolvedor · IA Aplicada",
    en: "Developer · Applied AI",
  },
  /* Bio curta da coluna direita da home - 3 ou 4 linhas, no máximo.
     Orienta quem chegou: cargo, o que constrói, para onde vai. Os projetos
     ficam para a seção Projetos, que é onde a prova pertence. */
  intro: {
    pt: [
      "Analista de projetos e de procurement de TI na Samsung, onde concebo e desenvolvo um sistema unificado para a operação da área.",
      "Meu foco é IA aplicada a produto: recuperação, agentes e automação de fluxo, sustentados por engenharia de dados e arquitetura.",
      "Em paralelo, estudo segurança web e red teaming de LLM para desenhar sistema já contando com o ataque.",
    ],
    en: [
      "Project and IT procurement analyst at Samsung, where I design and build a unified system for the area's operation.",
      "My focus is applied AI in product: retrieval, agents and workflow automation, backed by data engineering and architecture.",
      "Alongside that, I study web security and LLM red teaming to design systems that account for the attack up front.",
    ],
  },

  /* ---- Fotos ----------------------------------------------------------- */
  /* Os PNGs têm fundo preto sólido, então o site usa mix-blend-mode:screen
     para apagar o preto e deixar só o círculo. Trocar por outra imagem com
     fundo preto funciona igual; com fundo transparente também. */
  photos: {
    // Marca d'água atrás do nome. Os vídeos do hero ocupam esse lugar agora,
    // volte a apontar para "fotos/Profile.png" se quiser os dois ao mesmo tempo.
    hero: null,
    // Usada em dois lugares: o círculo pequeno da barra lateral e a silhueta
    // grande da seção Sobre mim.
    avatar: "fotos/Profile.png",
  },

  /* ---- Fundo animado do hero ------------------------------------------ */
  /* Um vídeo por vez, em ordem sorteada. Todos os clipes terminam no mesmo
     quadro em que começam, então a passagem é um corte seco no fim exato de
     cada um - sem transição, que só embaçaria uma emenda já invisível.
     Só um clipe baixa por vez. Deixe `clips: []` para ficar só no poster. */
  heroMotion: {
    clips: [
      "Videos/Hero/video.mp4",
      "Videos/Hero/video 2.mp4",
      "Videos/Hero/video 3.mp4",
      "Videos/Hero/video 4.mp4",
    ],
    poster: "Videos/Hero/poster.jpg", // pintado antes do primeiro clipe chegar
    intro: 800,                       // ms do fade só na primeira aparição
    shuffle: true,                    // false = toca sempre na ordem da lista
  },

  /* ---- Barra de dados da home ----------------------------------------- */
  city: "São Paulo",             // aparece no relógio da lateral, então curto
  timezone: "America/Sao_Paulo", // usado no relógio da barra lateral
  experience: {                  // já com a unidade: aparece como está
    pt: "1+ ano com IA",
    en: "1+ year with AI",
  },
  available: {
    pt: "Disponível para projetos",
    en: "Available for work",
  },
  focus: {
    pt: "IA aplicada · Engenharia de dados · Segurança",
    en: "Applied AI · Data engineering · Security",
  },

  /* ---- Contato --------------------------------------------------------- */
  /* icon: linkedin | instagram | github | mail | x  (define o ícone da barra
     lateral; se ficar em branco, o link aparece só na seção Contato) */
  email: "caio.nakashima53@gmail.com",
  socials: [
    { label: "LinkedIn", icon: "linkedin", handle: "in/caio-kendi-nakashima", url: "https://www.linkedin.com/in/caio-kendi-nakashima/" },
    { label: "GitHub",   icon: "github",   handle: "@Caio-Kendi", url: "https://github.com/Caio-Kendi" },
    { label: "E-mail",   icon: "mail",     handle: "caio.nakashima53@gmail.com", url: "mailto:caio.nakashima53@gmail.com" },
  ],

  /* ---- Sobre ----------------------------------------------------------- */
  about: {
    lede: {
      pt: "A IA acelera o trabalho. A decisão técnica continua sendo minha.",
      en: "AI speeds the work up. The technical call is still mine.",
    },
    paragraphs: {
      pt: [
        "Cheguei à programação pelo banco de dados: primeiro queries, depois Python, como quase todo mundo que começa. Foi aí que esbarrei no que a IA mudou no jeito de desenvolver, e parei de tratar isso como atalho.",
        "Não acredito em purismo a ponto de negar programar com IA. Prefiro aprender com a máquina do mesmo jeito que ela aprende comigo, e trabalhar junto: sistema que organiza trabalho, produto que gera engajamento, tecnologia amarrada à arte. O avanço só interessa se chega em alguém.",
        "Música e arte visual sempre foram o outro lado. Produzo eletrônica desde 2022, por hobby, e continuo. Nunca me dei bem com pintura ou design gráfico, mas sempre fui de viajar na cabeça, e a IA me deu a mão que faltava para tirar imagem, vídeo e som de dentro e juntar tudo. Foi por aí que o hobby também virou serviço e projeto.",
      ],
      en: [
        "I came to programming through databases: queries first, then Python, like almost everyone who starts. That's where I ran into what AI changed about the way we build, and stopped treating it as a shortcut.",
        "I don't believe in purism to the point of refusing to code with AI. I'd rather learn from the machine the same way it learns from me, and work alongside it: systems that organise work, products that create engagement, technology tied to art. Progress only counts if it reaches someone.",
        "Music and visual art have always been the other side. I've produced electronic music since 2022, as a hobby, and still do. I never got along with painting or graphic design, but I've always been the type to drift off in my own head, and AI gave me the hand I was missing to pull image, video and sound out and put them together. That's how the hobby also turned into service and project.",
      ],
    },
    facts: [
      {
        label: { pt: "Baseado em", en: "Based in" },
        value: { pt: "São Paulo, Brasil", en: "São Paulo, Brazil" },
      },
      {
        label: { pt: "Formação", en: "Education" },
        value: {
          pt: "Relações Internacionais (concluído) · Ciência da Computação (pausada para focar nos projetos)",
          en: "International Relations (completed) · Computer Science (paused to focus on my projects)",
        },
      },
      {
        label: { pt: "Idiomas", en: "Languages" },
        value: {
          pt: "Português nativo · Inglês fluente · Espanhol intermediário · Alemão iniciante, em estudo",
          en: "Portuguese native · English fluent · Spanish intermediate · German beginner, in progress",
        },
      },
      {
        label: { pt: "Trabalho", en: "Work" },
        value: { pt: "Remoto ou híbrido em São Paulo", en: "Remote or hybrid in São Paulo" },
      },
    ],
  },
};

/* ==========================================================================
   PROJETOS - a ordem aqui é a ordem no site.
   slug: usado na URL (project.html?p=slug). Sem espaços nem acentos.
   img:  caminho da imagem de capa, ou null para usar a placa de cimento.
   ========================================================================== */

const PROJECTS = [
  /* ---- 01 ------------------------------------------------------------- */
  {
    slug: "vorn-management",
    title: "Vorn Management",
    year: { pt: "Desde 2025", en: "Since 2025" },
    tags: ["AI", "SEO", "Dashboards"],
    role: { pt: "Cofundação, produto e desenvolvimento", en: "Co-founder, product & development" },
    client: { pt: "Sociedade · produto próprio", en: "Partnership · own product" },
    summary: {
      pt: "Agência de marketing e gestão para pequenas e médias empresas e freelancers: geração de site com SEO, métricas de tráfego pago e dashboards de planejamento, tudo dentro do mesmo produto.",
      en: "Marketing and management agency for small and mid-sized businesses and freelancers: site generation with SEO, paid-traffic metrics and planning dashboards, all inside one product.",
    },
    stack: ["HTML", "CSS", "JavaScript", "SQL", "Supabase", "Resend", "Meta Ads API", "Google Ads API", "Claude", "Lovable", "Vercel"],
    /* aponta para o domínio ao vivo: o que estiver no ar aparece no currículo */
    links: { live: "https://vornmanagement.com.br", repo: "" },
    /* `cv` são os bullets curtos que aparecem no currículo (cv.html). O site
       usa o texto longo de `body`; o currículo precisa de linha objetiva. */
    cv: {
      pt: [
        "Site do cliente no ar em 3 a 4 dias, com custo por lead entre R$ 2 e R$ 3.",
        "Automação da operação reduz o trabalho manual em dias e dispensa equipe dedicada por conta.",
      ],
      en: [
        "Client sites go live in 3 to 4 days, with cost per lead between R$ 2 and R$ 3.",
        "Operational automation cuts days of manual work and removes the need for a dedicated team per account.",
      ],
    },
    img: null,
    gallery: 3, // quantos blocos de imagem mostrar na página do projeto
    body: {
      pt: [
        {
          h: "O problema",
          p: "Empresa pequena e freelancer vivem com o marketing espalhado: o site num lugar, o SEO em outro, o relatório de tráfego pago numa planilha e o planejamento na cabeça de alguém. Nesse porte não existe time para costurar as pontas, e agência tradicional cobra caro para fazer à mão o que já dá para automatizar.",
        },
        {
          h: "O que eu fiz",
          p: "Uma agência em que a operação inteira mora dentro do produto. O site do cliente nasce já com a estrutura de SEO montada, as métricas de tráfego pago chegam no mesmo painel e o planejamento vira dashboard em vez de reunião. A IA assume o trabalho repetitivo (gerar e revisar conteúdo, propor estrutura de página, ler dado de campanha e transformar em recomendação), e o julgamento continua sendo nosso.",
        },
        {
          h: "A sociedade",
          p: "A Vorn nasceu de uma sociedade com um amigo de anos. Dividir a empresa com alguém que eu já conhecia fora do trabalho mudou o jeito de decidir: discordância vira conversa, não negociação.",
        },
        {
          h: "Resultado",
          p: "Um site do cliente entra no ar em 3 a 4 dias, dependendo do escopo. O custo por lead fica na faixa de R$ 2 a R$ 3, variando por segmento. A automação encurtou em dias o que antes era trabalho manual, e permite operar sem montar uma equipe para cada conta.",
        },
      ],
      en: [
        {
          h: "The problem",
          p: "Small businesses and freelancers keep their marketing scattered: the site in one place, SEO in another, the paid-traffic report in a spreadsheet and the plan in someone's head. At that size nobody has a team to stitch it together, and a traditional agency charges a lot to hand-do what can already be automated.",
        },
        {
          h: "What I did",
          p: "An agency where the whole operation lives inside the product. The client's site ships with its SEO structure already in place, paid-traffic metrics land on the same panel, and planning becomes a dashboard instead of a meeting. AI takes the repetitive work (generating and reviewing content, proposing page structure, reading campaign data and turning it into a recommendation), while the judgment stays ours.",
        },
        {
          h: "The partnership",
          p: "Vorn started as a partnership with a friend of many years. Sharing the company with someone I already knew outside of work changed how decisions get made: disagreement becomes a conversation, not a negotiation.",
        },
        {
          h: "Outcome",
          p: "A client site goes live in 3 to 4 days, depending on scope. Cost per lead sits around R$ 2 to R$ 3, varying by segment. The automation cut days off what used to be manual work, and lets us operate without staffing a team per account.",
        },
      ],
    },
  },

  /* ---- 02 ------------------------------------------------------------- */
  {
    slug: "parallel-studios",
    title: "Parallel Studios",
    year: { pt: "Desde 2026", en: "Since 2026" },
    tags: ["Generative AI", "Art Direction"],
    role: { pt: "Direção de arte", en: "Art direction" },
    client: { pt: "Clientes diversos", en: "Various clients" },
    summary: {
      pt: "Artista AI enhanced: crio arte a partir da identidade de cada empresa: hero e ilustração de landing page, peça de marketing e capa de arte de música.",
      en: "AI-enhanced artist: I build artwork from each company's identity: landing page heroes and illustration, marketing pieces and music cover art.",
    },
    stack: ["Midjourney", "CapCut", "Canva", "ChatGPT"],
    links: { live: "https://caio-kendi.github.io/Parallel-Studios/", repo: "https://github.com/Caio-Kendi/Parallel-Studios" },
    img: null,
    gallery: 4,
    body: {
      pt: [
        {
          h: "O problema",
          p: "Banco de imagens entrega o que já existe e todo mundo já viu. Produção sob medida custa tempo e dinheiro que a maioria dos projetos não tem. No meio disso fica a marca que precisa de imagem própria (hero de landing page, peça de campanha, capa de single) e não tem orçamento de estúdio.",
        },
        {
          h: "Como eu trabalho",
          p: "Leio a empresa antes de gerar qualquer coisa: o que ela vende, para quem, que repertório visual já carrega. A partir daí a IA gera e eu dirijo: seleção, enquadramento, composição, retoque e o acabamento que faz a peça parar de parecer saída de um gerador. É por isso que chamo de AI enhanced e não de arte de IA: a máquina propõe, a direção é minha.",
        },
        {
          h: "Onde isso aparece",
          p: "Hero e ilustração de landing page, peça de marketing, capa de arte de música. As capas e parte dos clipes da Vault Ghost Production saíram daqui.",
        },
      ],
      en: [
        {
          h: "The problem",
          p: "Stock libraries hand you what already exists and everyone has already seen. Bespoke production costs time and money most projects don't have. Caught in between is the brand that needs imagery of its own (a landing page hero, a campaign piece, a single cover) without a studio budget.",
        },
        {
          h: "How I work",
          p: "I read the company before generating anything: what it sells, who for, what visual vocabulary it already carries. From there AI generates and I direct: selection, framing, composition, retouching and the finishing that stops the piece from looking like it fell out of a generator. That's why I call it AI enhanced rather than AI art: the machine proposes, the direction is mine.",
        },
        {
          h: "Where it shows up",
          p: "Landing page heroes and illustration, marketing pieces, music cover art. The covers and some of the clips on Vault Ghost Production came from here.",
        },
      ],
    },
  },

  /* ---- 03 ------------------------------------------------------------- */
  {
    slug: "vault-ghost-production",
    title: "Vault Ghost Production",
    year: { pt: "Desde 2026", en: "Since 2026" },
    tags: ["Marketplace", "Music", "AI"],
    role: { pt: "Produto e desenvolvimento", en: "Product & development" },
    client: { pt: "Produto próprio", en: "Own product" },
    summary: {
      pt: "Loja de músicas eletrônicas com tracks anunciadas por produtores que trabalham como ghost producers, incluindo faixas geradas por IA e faixas AI enhanced.",
      en: "An electronic music store where producers working as ghost producers list their own tracks, including AI-generated and AI-enhanced ones.",
    },
    stack: ["PayPal", "Transferência bancária"],
    /* o site fica na pasta irmã "Ghost Prod"; se publicar em domínio
       próprio, troque por URL absoluta */
    links: { live: "https://caio-kendi.github.io/Vault-Ghost-Prod/", repo: "https://github.com/Caio-Kendi/Vault-Ghost-Prod" },
    img: null,
    gallery: 3,
    body: {
      pt: [
        {
          h: "O problema",
          p: "Ghost producer vive de um trabalho que, por definição, não leva o nome dele. A venda acontece no boca a boca, em DM e em grupo fechado, sem vitrine, sem página de produto e sem uma forma limpa de mostrar o catálogo para quem não está naquele círculo.",
        },
        {
          h: "O que eu fiz",
          p: "Uma loja onde o produtor anuncia a própria track: catálogo com prévia, página por faixa e checkout. Parte do acervo é gerada por IA e parte é AI enhanced (produção humana com IA no processo), e isso fica declarado na ficha da faixa, não escondido. Como eu também produzo, a Vault não cobra taxa: o valor da faixa vai 100% para quem fez.",
        },
        {
          h: "Como a venda acontece",
          p: "O acervo sai de mim e de produtores amigos. A negociação é direta entre o produtor e a label ou cliente que quer comprar, e o pagamento acompanha a origem: PayPal para o exterior, transferência bancária no Brasil. A plataforma unifica catálogo, prévia e material de divulgação num lugar só, para o produtor não precisar montar vitrine e marketing por conta própria.",
        },
        {
          h: "A ponte com a direção de arte",
          p: "As capas e alguns dos clipes do catálogo são gerados por mim, no mesmo processo da Parallel Studios. Na prática os dois se alimentam: a loja precisa de identidade visual em volume e a direção de arte precisa de um lugar onde essa produção viva e seja vista.",
        },
      ],
      en: [
        {
          h: "The problem",
          p: "A ghost producer lives off work that, by definition, doesn't carry their name. Sales happen by word of mouth, in DMs and closed groups, no storefront, no product page and no clean way to show the catalogue to anyone outside that circle.",
        },
        {
          h: "What I did",
          p: "A store where the producer lists their own track: catalogue with previews, a page per track and checkout. Part of the catalogue is AI-generated and part is AI enhanced (human production with AI in the loop), and that is stated on the track page, not hidden. Since I produce too, Vault takes no cut: the full price of a track goes to whoever made it.",
        },
        {
          h: "How a sale works",
          p: "The catalogue comes from me and from producer friends. The deal is direct between the producer and the label or client buying, and payment follows the origin: PayPal abroad, bank transfer in Brazil. The platform pulls catalogue, previews and promotional material into one place, so the producer doesn't have to build a storefront and run marketing on their own.",
        },
        {
          h: "The bridge to art direction",
          p: "The covers and some of the clips in the catalogue are generated by me, through the same process as Parallel Studios. In practice the two feed each other: the store needs visual identity at volume, and the art direction needs somewhere for that output to live and be seen.",
        },
      ],
    },
  },

  /* ---- 04 ------------------------------------------------------------- */
  {
    slug: "sistema-unificado",
    title: { pt: "Sistema Unificado de Projetos", en: "Unified Project System" },
    year: { pt: "Em andamento", en: "In progress" },
    tags: ["Dashboards", "Procurement", "Ops"],
    role: { pt: "Concepção e desenvolvimento", en: "Design & development" },
    client: { pt: "Samsung · projeto interno", en: "Samsung · internal project" },
    summary: {
      pt: "Um lugar só para a operação de projetos e procurement: timelines, propostas, fornecedores e clientes, prazos, dashboards de métricas e trilha de auditoria.",
      en: "One place for project and procurement operations: timelines, proposals, suppliers and clients, deadlines, metric dashboards and an audit trail.",
    },
    stack: ["Python", "SQL Server", "Next.js", "SAP", "Excel"],
    links: { live: "", repo: "" },
    img: null,
    gallery: 2,
    body: {
      pt: [
        {
          h: "O problema",
          p: "A operação vive espalhada entre planilha, e-mail e apresentação: a timeline num arquivo, a proposta em outro, o status do fornecedor na caixa de entrada e a métrica só no dia da reunião. Cada um mantém a própria versão da verdade, e auditar depois vira arqueologia.",
        },
        {
          h: "O que estou construindo",
          p: "Um sistema único para gestão de projetos, timelines, propostas, gerência de fornecedores e clientes, prazos, dashboards para apresentação e trilha de auditoria. A ideia não é mais um painel: é tirar do caminho o retrabalho de consolidar informação que já existe e entregar o dado pronto para quem precisa decidir.",
        },
        {
          h: "Por que este projeto",
          p: "É exatamente o trabalho que faço todo dia como IT Procurement Analyst e Project Analyst na Samsung. O sistema nasce de dentro do problema, não de uma suposição sobre ele, e quem vai usar senta ao meu lado.",
        },
      ],
      en: [
        {
          h: "The problem",
          p: "The operation lives scattered across spreadsheets, email and slide decks: the timeline in one file, the proposal in another, supplier status in someone's inbox and the metrics only on meeting day. Everyone keeps their own version of the truth, and auditing later turns into archaeology.",
        },
        {
          h: "What I'm building",
          p: "A single system for project management, timelines, proposals, supplier and client management, deadlines, presentation dashboards and an audit trail. The point isn't another panel: it's removing the rework of consolidating information that already exists, and handing the data over ready to whoever has to decide.",
        },
        {
          h: "Why this one",
          p: "It's exactly the work I do every day as an IT Procurement Analyst and Project Analyst at Samsung. The system grows from inside the problem rather than from an assumption about it, and the people who'll use it sit next to me.",
        },
      ],
    },
  },

  /* ---- 05 ------------------------------------------------------------- */
  {
    slug: "ai-engineering",
    estudo: true, // fora do índice de projetos; aparece no bloco Em estudo
    title: { pt: "AI Engineering", en: "AI Engineering" },
    year: "Studying",
    tags: ["RAG", "AI Agents", "LangGraph"],
    role: { pt: "Estudo contínuo", en: "Ongoing study" },
    client: { pt: "Formação própria", en: "Self-directed" },
    summary: {
      pt: "Estudo contínuo de AI Engineering: RAG, agentes, QLoRA, LangGraph, arquitetura de software e busca vetorial.",
      en: "Ongoing study of AI engineering: RAG, agents, QLoRA, LangGraph, software architecture and vector search.",
    },
    stack: [
      "RAG",
      "AI Agents",
      "QLoRA",
      "LangGraph",
      "Software Architecture",
      "Master Vector",
    ],
    links: { live: "", repo: "" },
    img: null,
    gallery: 2,
    body: {
      pt: [
        {
          h: "O que estou estudando",
          p: "AI Engineering na prática: RAG, agentes, LangGraph para orquestrar fluxo com estado, QLoRA para ajuste fino em hardware modesto, busca vetorial e arquitetura de software para sustentar tudo isso fora do notebook.",
        },
        {
          h: "Por quê",
          p: "A distância entre uma demo que impressiona e um sistema que aguenta uso real está quase toda em engenharia: recuperação que traz o trecho certo, contexto sob controle, custo previsível e um desenho que não desmonta quando o modelo por baixo muda.",
        },
        {
          h: "Onde isso vira trabalho",
          p: "Cada estudo desce para os outros projetos: a Vorn Management usa recuperação e agentes na operação do dia a dia, e a Parallel Studios usa ajuste fino e controle de geração. Por enquanto sem repositório público: o que sai do estudo aparece direto nos projetos.",
        },
      ],
      en: [
        {
          h: "What I'm studying",
          p: "AI engineering in practice: RAG, agents, LangGraph for orchestrating stateful flows, QLoRA for fine-tuning on modest hardware, vector search, and the software architecture to hold it all up outside a notebook.",
        },
        {
          h: "Why",
          p: "The distance between a demo that impresses and a system that survives real use is almost entirely engineering: retrieval that returns the right passage, context under control, predictable cost, and a design that doesn't collapse when the underlying model changes.",
        },
        {
          h: "Where it becomes work",
          p: "Each study lands in the other projects: Vorn Management uses retrieval and agents in day-to-day operations, and Parallel Studios uses fine-tuning and generation control. No public repository yet: what comes out of the study shows up directly in the projects.",
        },
      ],
    },
  },

  /* ---- 06 ------------------------------------------------------------- */
  {
    slug: "web-security-ai-red-teaming",
    estudo: true,
    title: { pt: "Segurança Web e IA", en: "Web & AI Security" },
    year: "Studying",
    tags: ["AppSec", "API Security", "AI Red Teaming"],
    role: { pt: "Estudo contínuo", en: "Ongoing study" },
    client: { pt: "Formação própria", en: "Self-directed" },
    summary: {
      pt: "Estudo contínuo de segurança web: autenticação e autorização, falha de lógica de negócio, segurança de API e teste de invasão e red teaming em LLM e sistemas de IA.",
      en: "Ongoing study of web security: authentication and authorization, business logic flaws, API security, and penetration testing and red teaming of LLMs and AI systems.",
    },
    stack: [
      "Web Security",
      "Authentication & Authorization",
      "Business Logic Testing",
      "API Security",
      "LLM/AI Penetration Testing",
      "AI Red Teaming",
    ],
    links: { live: "", repo: "" },
    img: null,
    gallery: 2,
    body: {
      pt: [
        {
          h: "O que estou estudando",
          p: "Segurança web pelo lado de quem quebra para depois defender: autenticação e autorização, falha de lógica de negócio, segurança de API e, na parte que mais me interessa, teste de invasão e red teaming em LLM e sistemas de IA.",
        },
        {
          h: "Por quê",
          p: "Eu construo com IA. Prompt injection, vazamento de contexto, abuso de ferramenta por agente e escalada por falha de autorização não são assunto de outro time: são o risco dos meus próprios projetos. Estudar o ataque é o que me permite desenhar o sistema já contando com ele em vez de remendar depois.",
        },
        {
          h: "Como estudo",
          p: "Ainda em fase de estudo do tema, sem certificação e sem alvo externo. Quando virar prática, será só em ambiente autorizado: laboratório próprio, plataforma de treino e alvo com permissão explícita.",
        },
      ],
      en: [
        {
          h: "What I'm studying",
          p: "Web security from the breaker's side in order to defend better: authentication and authorization, business logic flaws, API security and, the part that interests me most, penetration testing and red teaming of LLMs and AI systems.",
        },
        {
          h: "Why",
          p: "I build with AI. Prompt injection, context leakage, tool abuse by agents and privilege escalation through broken authorization aren't another team's problem: they're the risk profile of my own projects. Studying the attack is what lets me design the system around it instead of patching afterwards.",
        },
        {
          h: "How I study",
          p: "Still at the study stage, with no certification and no external target. When it turns into practice it will only be in authorized environments: my own lab, training platforms and targets with explicit permission.",
        },
      ],
    },
  },
];

/* ==========================================================================
   STACK - grupos exibidos na grade. level é texto livre.
   ========================================================================== */

/* O campo `level` é opcional: sem ele, o item aparece só com o nome.
   Para marcar nível, adicione level: { pt: "avançado", en: "advanced" }. */
const STACK = [
  {
    title: { pt: "IA aplicada", en: "Applied AI" },
    items: [
      { name: "RAG" },
      { name: "AI Agents" },
      { name: "LangGraph" },
      { name: "QLoRA" },
      { name: { pt: "Busca vetorial", en: "Vector search" } },
    ],
  },
  {
    title: { pt: "Desenvolvimento", en: "Development" },
    items: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "Next.js" },
      { name: "Python" },
      { name: "Vercel" },
    ],
  },
  {
    title: { pt: "Dados e integração", en: "Data & integration" },
    items: [
      { name: "SQL" },
      { name: "SQL Server" },
      { name: "Supabase" },
      { name: { pt: "Modelagem de dados", en: "Data modelling" } },
      { name: { pt: "Integração de API", en: "API integration" } },
      { name: "SAP" },
      { name: "Excel" },
    ],
  },
  {
    title: { pt: "Segurança", en: "Security" },
    /* `nota` aparece ao lado do título, em cinza: serve para qualificar o grupo
       sem precisar repetir o nível em cada item */
    nota: { pt: "em estudo e prática", en: "studying and practising" },
    items: [
      { name: "Web Security" },
      { name: "Auth & Authorization" },
      { name: "API Security" },
      { name: "LLM Penetration Testing" },
      { name: "AI Red Teaming" },
      { name: "Bug Bounty" },
    ],
  },
];

/* Faixa deslizante no topo da seção Stack */
const MARQUEE = [
  "RAG", "AI Agents", "LangGraph", "QLoRA", "Vector Search",
  "JavaScript", "Next.js", "Python", "SQL", "Supabase", "Vercel",
  "API Integration", "Web Security", "API Security", "AI Red Teaming",
];

/* ==========================================================================
   EXPERIÊNCIA - do mais recente para o mais antigo.
   ========================================================================== */

/* Só vínculo formal e formação. As empresas próprias vivem em PROJECTS, que é
   onde elas têm estudo de caso: repetir as duas coisas fazia o currículo dizer
   a mesma coisa duas vezes. */
const EXPERIENCE = [
  {
    when: { pt: "Desde 2025", en: "Since 2025" },
    role: { pt: "IT Procurement Analyst · Project Analyst", en: "IT Procurement Analyst · Project Analyst" },
    org: "Samsung",
    bullets: {
      pt: [
        "Procurement de TI e análise de projetos: propostas, fornecedores, prazos e acompanhamento de entrega.",
        "Concebendo e desenvolvendo um sistema unificado para a área: timelines, propostas, fornecedores, dashboards e auditoria em um lugar só.",
        "Em 2025: mais de 30 contratos geridos, cerca de 12% de redução de custo para a companhia, uma base de 100+ fornecedores e cerca de 15 clientes internos e externos atendidos.",
      ],
      en: [
        "IT procurement and project analysis: proposals, suppliers, deadlines and delivery tracking.",
        "Designing and building a unified system for the area: timelines, proposals, suppliers, dashboards and audit in one place.",
        "In 2025: over 30 contracts managed, around 12% cost reduction for the company, a base of 100+ suppliers and roughly 15 internal and external clients served.",
      ],
    },
  },
  {
    when: { pt: "Em pausa desde 2026", en: "Paused since 2026" },
    role: { pt: "Ciência da Computação", en: "Computer Science" },
    org: "FEI",
    bullets: {
      pt: ["Curso pausado por escolha, para focar nos meus próprios projetos."],
      en: ["Paused by choice, to focus on my own projects."],
    },
  },
  {
    when: { pt: "2021 a 2024", en: "2021 to 2024" },
    role: { pt: "Bacharelado em Relações Internacionais", en: "BA in International Relations" },
    org: "UAM",
    bullets: {
      pt: ["Formação concluída."],
      en: ["Completed."],
    },
  },
];

/* ==========================================================================
   NOTAS - parágrafo único por item, sem página de post e sem data obrigatória.
   Servem para mostrar critério técnico, então prefira decisão a tutorial:
   o que estava em jogo, o que você escolheu e por quê.
   ========================================================================== */

const NOTAS = [
  {
    t: {
      pt: "Currículo como site, PDF pela impressão",
      en: "CV as a site, PDF through print",
    },
    d: {
      pt: "Manter site e PDF como dois arquivos separados garante que um vai ficar desatualizado. Aqui existe um só: o PDF sai do @media print da própria página, com o mesmo conteúdo e um layout próprio para papel. Um lugar para editar, dois formatos para entregar.",
      en: "Keeping a site and a PDF as two separate files guarantees one of them goes stale. Here there is only one: the PDF comes out of the page's own @media print, same content, layout built for paper. One place to edit, two formats to hand over.",
    },
  },
  {
    t: {
      pt: "Corte seco em vez de dissolve",
      en: "Hard cut instead of a dissolve",
    },
    d: {
      pt: "O fundo do topo alterna quatro clipes. Como todos terminam no mesmo quadro em que começam, a camada de trás fica carregada e parada no quadro 0 e a troca vira corte seco no evento ended: medido em execução real, de 0 a 1 ms entre um e outro. O dissolve que eu tinha antes só embaçava uma emenda que já era invisível.",
      en: "The hero background cycles four clips. Since every clip ends on the same frame it starts on, the back layer sits loaded and paused at frame 0 and the swap becomes a hard cut on the ended event: measured live, 0 to 1 ms between clips. The dissolve I had before only blurred a seam that was already invisible.",
    },
  },
  {
    t: {
      pt: "Contraste abaixo de 1 levanta o preto",
      en: "Contrast below 1 lifts the black",
    },
    d: {
      pt: "As artes são azul claro sobre preto puro, e o preto some por mix-blend-mode: screen. Ao simular uma saída bruta com contrast(0.72), o preto subiu para cinza e desenhou um retângulo em volta da imagem. Para achatar sem quebrar o blend, só filtro que preserva o preto: grayscale, blur e brightness abaixo de 1.",
      en: "The artwork is pale blue on pure black, and the black disappears through mix-blend-mode: screen. Simulating a raw output with contrast(0.72) lifted that black to grey and drew a rectangle around the image. To flatten without breaking the blend, only filters that preserve black: grayscale, blur and brightness below 1.",
    },
  },
  {
    t: {
      pt: "Bilíngue sem framework",
      en: "Bilingual without a framework",
    },
    d: {
      pt: "Duas línguas no mesmo site custaram um dicionário de rótulos, campos {pt, en} no conteúdo e uma função pick() que devolve o campo certo ou a string original. Sem rota duplicada, sem build e sem biblioteca. O limite aparece quando o conteúdo cresce a ponto de precisar de CMS, e esse ponto ainda não chegou.",
      en: "Two languages on one site cost a dictionary of labels, {pt, en} fields on the content and a pick() function that returns the right field or the original string. No duplicated routes, no build step, no library. The limit shows up when content grows enough to need a CMS, and it hasn't yet.",
    },
  },
];

/* ==========================================================================
   EXTRA PROFISSIONAL - aparece depois da trajetória, em bloco separado.
   Mesmo formato de EXPERIENCE.
   ========================================================================== */

const EXTRA = [
  {
    when: { pt: "Desde 2022", en: "Since 2022" },
    role: { pt: "Produção musical", en: "Music production" },
    org: { pt: "Independente", en: "Independent" },
    bullets: {
      pt: ["Música eletrônica. É de onde vem boa parte do repertório sonoro e visual que aplico nos projetos de arte."],
      en: ["Electronic music. Much of the sonic and visual vocabulary I apply in the art projects comes from here."],
    },
  },
];
