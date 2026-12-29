export const SITE_URL = "https://lastral.pages.dev";
export const SITE_NAME = "lastral";

export const WHATSAPP_DISPLAY = "+55 (83) 99127-1934";

export const WHATSAPP_URL =
  "https://wa.me/5583991271934?text=" +
  encodeURIComponent(
    "Olá, vim pelo site da lastral e quero conversar sobre um projeto para minha empresa."
  );

export function whatsappForNiche(nicheTitle: string) {
  return (
    "https://wa.me/5583991271934?text=" +
    encodeURIComponent(
      `Olá, vim pela página de ${nicheTitle} da lastral e quero conversar sobre soluções para o meu negócio.`
    )
  );
}

export function whatsappForNicheService(nicheTitle: string, serviceTitle: string) {
  return (
    "https://wa.me/5583991271934?text=" +
    encodeURIComponent(
      `Olá, vim pela página de ${nicheTitle} da lastral e quero entender como funciona ${serviceTitle} para o meu negócio.`
    )
  );
}

export const HOME_META = {
  title: "lastral | Tecnologia e produtos digitais por nicho de negócio",
  description:
    "A lastral desenvolve landing pages, cardápios digitais, automações no WhatsApp, totens NFC para avaliações no Google e software sob medida para restaurantes, profissionais, comércios e empresas.",
  ogImage: "/og/og-home.jpg",
  ogAlt: "lastral: tecnologia, sites, automações e software sob medida por nicho",
};

export const NAV_LINKS_HOME = [
  { label: "Nichos", href: "#solucoes" },
  { label: "Projetos", href: "#projetos" },
  { label: "Processo", href: "#processo" },
  { label: "Capacidades", href: "#capacidades" },
  { label: "Perguntas", href: "#perguntas" },
];

export const NAV_LINKS_NICHE = [
  { label: "Soluções", href: "#solucoes" },
  { label: "Exemplos", href: "#projetos" },
  { label: "Processo", href: "#processo" },
  { label: "Capacidades", href: "#capacidades" },
  { label: "Perguntas", href: "#perguntas" },
];

export interface ManifestoSegment {
  text: string;
  accent: boolean;
}

export interface ProjectTile {
  name: string;
  subtitle: string;
  tag: string;
  href: string;
  external: boolean;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ShowcaseItem {
  id: string;
  anchorId: string;
  title: string;
  shortTitle: string;
  railMeta: string;
  badge: string;
  headlineStrong: string;
  headlineSoft: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  galleryLabels?: [string, string];
  cards: [
    { title: string; body: string },
    { title: string; body: string },
  ];
  actionLabel: string;
  actionHref: string;
  actionExternal?: boolean;
}

export interface NicheItem extends ShowcaseItem {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  ogAlt: string;
  hero: {
    pill: string;
    title: string;
    subtitle: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    whatsappUrl: string;
  };
  projectsStrip: {
    label: string;
    hint: string;
    items: ProjectTile[];
  };
  manifestoEyebrow: string;
  manifestoSegments: ManifestoSegment[];
  solutionsSection: {
    eyebrow: string;
    heading: string;
    lead: string;
  };
  solutions: ShowcaseItem[];
  faqHeading: string;
  faqLead: string;
  faqItems: FaqItem[];
  cta: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    titleSuffix: string;
    sub: string;
    buttonLabel: string;
    href: string;
  };
}

export const LEGACY_SOLUTION_REDIRECTS: Record<string, string> = {
  "/comercios": "/comercio",
  "/sob-medida": "/personalizado",
  "/solucoes/cardapio-digital": "/restaurantes",
  "/solucoes/landing-pages": "/profissionais",
  "/solucoes/sites-institucionais": "/profissionais",
  "/solucoes/automacao-chatbots": "/comercio",
  "/solucoes/automacoes": "/personalizado",
  "/solucoes/dashboards": "/comercio",
  "/solucoes/software-personalizado": "/personalizado",
  "/solucoes/software-sob-medida": "/personalizado",
};

export const PROJECTS_STRIP: ProjectTile[] = [
  {
    name: "Leilane Gomide",
    subtitle: "Landing page e identidade para psicóloga clínica",
    tag: "Finalizado",
    href: "https://leilanegomidepsi.pages.dev/",
    external: true,
  },
  {
    name: "Órion Elite",
    subtitle: "Site institucional do Clube de Tiro com Arco",
    tag: "Finalizado",
    href: "https://oriontirocomarco.vercel.app/",
    external: true,
  },
  {
    name: "Plataforma Pedro Gomide",
    subtitle: "Software educacional ENEM sob medida",
    tag: "Finalizado",
    href: "https://plataformapedrogomide.vercel.app/",
    external: true,
  },
  {
    name: "Restaurantes e Bares",
    subtitle: "Cardápio digital, WhatsApp e avaliações NFC",
    tag: "Nicho",
    href: "/restaurantes",
    external: false,
  },
];

export const NICHES: NicheItem[] = [
  {
    id: "restaurantes",
    slug: "restaurantes",
    anchorId: "nicho-restaurantes",
    title: "Restaurantes e Bares",
    shortTitle: "Restaurantes",
    railMeta: "Cardápio, WhatsApp e NFC",
    badge: "Food service",
    headlineStrong: "Mais pedidos diretos na sua operação e menos margem perdida em comissão.",
    headlineSoft:
      " Unimos cardápio digital rápido, atendimento organizado no WhatsApp e totem NFC para subir suas avaliações no Google.",
    image: "/previews/hero-cardapio.webp",
    imageAlt: "Preview de cardápio digital e soluções para restaurantes e bares da lastral",
    cards: [
      {
        title: "Canal próprio forte no celular",
        body: "Cardápio leve por QR Code na mesa ou link da bio, com resumo do pedido pronto direto no WhatsApp.",
      },
      {
        title: "Salão e Google trabalhando juntos",
        body: "Automação de respostas no horário de pico e totem NFC no caixa para transformar clientes satisfeitos em avaliações.",
      },
    ],
    actionLabel: "Explorar soluções para Restaurantes",
    actionHref: "/restaurantes",
    metaTitle: "lastral para Restaurantes e Bares | Cardápio Digital, WhatsApp e NFC",
    metaDescription:
      "Cardápio digital rápido, atendimento no WhatsApp, totem NFC para avaliações no Google e painéis operacionais para restaurantes, bares e hamburguerias.",
    ogImage: "/og/og-restaurantes.jpg",
    ogAlt: "lastral para Restaurantes e Bares: cardápio digital, WhatsApp e totem NFC",
    hero: {
      pill: "lastral para Restaurantes e Bares",
      title: "Mais pedidos diretos, menos fila no atendimento e mais clientes pelo Google.",
      subtitle:
        "Criamos cardápios digitais leves, automações no WhatsApp, totens NFC de avaliação e painéis operacionais pensados para a rotina de bares, restaurantes e hamburguerias.",
      primaryCtaLabel: "Montar plano para meu restaurante",
      secondaryCtaLabel: "Ver soluções do nicho",
      whatsappUrl: whatsappForNiche("Restaurantes e Bares"),
    },
    projectsStrip: {
      label: "Soluções e referências para food service",
      hint: "Navegue pelas soluções desta página ou conheça projetos publicados pela lastral",
      items: [
        {
          name: "Cardápio Digital",
          subtitle: "QR Code na mesa e pedido no WhatsApp",
          tag: "Solução",
          href: "#rest-cardapio",
          external: false,
        },
        {
          name: "Automação WhatsApp",
          subtitle: "Respostas rápidas, reservas e delivery",
          tag: "Solução",
          href: "#rest-whatsapp",
          external: false,
        },
        {
          name: "Totem e Cartão NFC",
          subtitle: "Avaliações no Google com 1 toque no caixa",
          tag: "Solução",
          href: "#rest-nfc",
          external: false,
        },
        {
          name: "Painel de Operação",
          subtitle: "Pedidos, horários de pico e faturamento",
          tag: "Solução",
          href: "#rest-painel",
          external: false,
        },
      ],
    },
    manifestoEyebrow: "Por que restaurantes escolhem a lastral",
    manifestoSegments: [
      { text: "Seu", accent: false },
      { text: "restaurante", accent: false },
      { text: "não", accent: false },
      { text: "precisa", accent: false },
      { text: "depender", accent: false },
      { text: "só", accent: false },
      { text: "de", accent: false },
      { text: "comissões", accent: false },
      { text: "pesadas", accent: false },
      { text: "nem", accent: false },
      { text: "deixar", accent: false },
      { text: "o", accent: false },
      { text: "WhatsApp", accent: false },
      { text: "travar", accent: false },
      { text: "no", accent: false },
      { text: "horário", accent: false },
      { text: "de", accent: false },
      { text: "pico.", accent: false },
      { text: "Organizamos", accent: false },
      { text: "cardápio", accent: true },
      { text: "rápido,", accent: true },
      { text: "atendimento", accent: true },
      { text: "e", accent: false },
      { text: "avaliações", accent: true },
      { text: "no", accent: false },
      { text: "Google", accent: true },
      { text: "para", accent: false },
      { text: "sua", accent: false },
      { text: "casa", accent: false },
      { text: "vender", accent: false },
      { text: "mais", accent: false },
      { text: "com", accent: false },
      { text: "margem", accent: false },
      { text: "própria.", accent: false },
    ],
    solutionsSection: {
      eyebrow: "Soluções para Restaurantes e Bares",
      heading: "Ferramentas práticas para vender direto e aliviar o balcão.",
      lead: "Você pode começar apenas pelo Cardápio Digital ou pelo Totem NFC e conectar as outras frentes conforme a operação cresce.",
    },
    solutions: [
      {
        id: "rest-cardapio",
        anchorId: "rest-cardapio",
        title: "Cardápio Digital",
        shortTitle: "Cardápio Digital",
        railMeta: "Pedido direto no WhatsApp",
        badge: "Canal próprio",
        headlineStrong: "O cliente escolhe em segundos e o pedido chega pronto no WhatsApp.",
        headlineSoft:
          " Sem PDF pesado para dar zoom na mesa e sem entregar sua margem inteira em taxas de aplicativo.",
        image: "/previews/hero-cardapio.webp",
        imageAlt: "Preview de cardápio digital responsivo para restaurantes e hamburguerias",
        cards: [
          {
            title: "Leve no 4G e fácil de atualizar",
            body: "Fotos bem apresentadas, categorias claras, adicionais organizados e troca rápida de preços ou itens esgotados.",
          },
          {
            title: "QR Code na mesa e link da bio",
            body: "Funciona tanto para quem já está no salão quanto para pedidos de entrega e retirada pelo Instagram.",
          },
        ],
        actionLabel: "Quero o Cardápio Digital",
        actionHref: whatsappForNicheService("Restaurantes e Bares", "Cardápio Digital"),
        actionExternal: true,
      },
      {
        id: "rest-whatsapp",
        anchorId: "rest-whatsapp",
        title: "Automação no WhatsApp",
        shortTitle: "WhatsApp",
        railMeta: "Atendimento e reservas 24h",
        badge: "Horário de pico",
        headlineStrong: "Respostas imediatas para horário, endereço, cardápio e reservas.",
        headlineSoft:
          " Sua equipe para de repetir as mesmas mensagens na sexta à noite e foca no preparo e no salão.",
        image: "/previews/hero-software.webp",
        imageAlt: "Fluxo de atendimento e reservas no WhatsApp para restaurantes",
        cards: [
          {
            title: "Triagem automática no primeiro minuto",
            body: "Envia o link do cardápio, tira dúvidas frequentes e direciona pedidos especiais ou eventos para a equipe.",
          },
          {
            title: "Menos cliente perdido por demora",
            body: "Quem manda mensagem fora do expediente ou no pico de movimento já recebe atenção organizada na hora.",
          },
        ],
        actionLabel: "Quero automatizar meu WhatsApp",
        actionHref: whatsappForNicheService("Restaurantes e Bares", "Automação no WhatsApp"),
        actionExternal: true,
      },
      {
        id: "rest-nfc",
        anchorId: "rest-nfc",
        title: "Cartão e Totem NFC",
        shortTitle: "Totem NFC",
        railMeta: "Mais avaliações no Google",
        badge: "Presencial",
        headlineStrong: "O cliente encosta o celular no caixa e avalia sua casa em segundos.",
        headlineSoft:
          " Totem de balcão e cartão personalizado com NFC + QR Code de backup, levando direto para o seu perfil oficial no Google.",
        image: "/previews/hero-nfc.webp",
        imageAlt: "Totem e cartão NFC com QR Code para avaliações no Google",
        cards: [
          {
            title: "Mais destaque no Google Maps",
            body: "Quanto mais avaliações reais e recentes, mais turistas e moradores escolhem o seu restaurante antes da concorrência.",
          },
          {
            title: "Configurado e pronto para usar",
            body: "Entregamos personalizado com sua marca, QR Code para qualquer celular e 100% dentro das regras do Google.",
          },
        ],
        actionLabel: "Quero o Totem NFC",
        actionHref: whatsappForNicheService("Restaurantes e Bares", "Cartão e Totem NFC para Google"),
        actionExternal: true,
      },
      {
        id: "rest-painel",
        anchorId: "rest-painel",
        title: "Painel de Operação",
        shortTitle: "Dashboards",
        railMeta: "Vendas, pico e ticket",
        badge: "Gestão visual",
        headlineStrong: "Enxergue horários de pico, canais que mais vendem e resultado semanal.",
        headlineSoft:
          " Um painel limpo no computador ou celular para acompanhar a saúde da casa sem montar planilhas na mão.",
        image: "/previews/hero-dashboard.webp",
        imageAlt: "Painel de vendas e acompanhamento operacional para restaurantes",
        cards: [
          {
            title: "Indicadores diretos ao ponto",
            body: "Acompanhe volume de pedidos diretos, dias fortes e evolução de faturamento com leitura rápida.",
          },
          {
            title: "Modular para o tamanho da casa",
            body: "Comece simples e adicione novas visões conforme sua operação ganhar novas unidades ou canais.",
          },
        ],
        actionLabel: "Quero um Painel Operacional",
        actionHref: whatsappForNicheService("Restaurantes e Bares", "Painel de Operação"),
        actionExternal: true,
      },
    ],
    faqHeading: "Dúvidas comuns de donos de restaurantes e bares.",
    faqLead: "Respostas diretas sobre implantação, taxas e como cada solução funciona na prática.",
    faqItems: [
      {
        q: "O Cardápio Digital cobra comissão por pedido como os aplicativos?",
        a: "Não. O pedido vai direto para o WhatsApp da sua operação, sem porcentagem sobre cada prato vendido.",
      },
      {
        q: "Preciso contratar todas as soluções juntas?",
        a: "Não. Você pode começar apenas pelo Cardápio Digital ou pelo Totem NFC e ir conectando automação no WhatsApp ou painel depois.",
      },
      {
        q: "O Totem NFC funciona em qualquer celular?",
        a: "Sim. O chip NTAG215 funciona por aproximação em iPhone e Android sem precisar baixar aplicativo, e a placa já vai com QR Code impresso para aparelhos mais antigos ou com NFC desligado.",
      },
      {
        q: "Quanto tempo leva para colocar o cardápio no ar?",
        a: "Com os itens e fotos organizados, a primeira versão navegável costuma ficar pronta em poucos dias para revisão e ajustes finais.",
      },
    ],
    cta: {
      eyebrow: "Restaurantes e Bares",
      titlePrefix: "Coloque sua casa para ",
      titleAccent: "vender direto",
      titleSuffix: " sem complicação.",
      sub: "Conte no WhatsApp como funciona sua operação hoje e montamos o primeiro passo mais rápido para gerar resultado.",
      buttonLabel: "Falar sobre meu restaurante",
      href: whatsappForNiche("Restaurantes e Bares"),
    },
  },
  {
    id: "profissionais",
    slug: "profissionais",
    anchorId: "nicho-profissionais",
    title: "Profissionais e Clínicas",
    shortTitle: "Profissionais",
    railMeta: "Autoridade, agenda e NFC",
    badge: "Posicionamento",
    headlineStrong: "Presença digital à altura da sua formação e do seu atendimento.",
    headlineSoft:
      " Criamos sites de autoridade, triagem organizada no WhatsApp e totens NFC para psicólogos, médicos, dentistas, advogados e clínicas.",
    image: "/previews/hero-leilane.webp",
    imageAlt: "Landing page publicada para a psicóloga clínica Leilane Gomide",
    cards: [
      {
        title: "Primeira impressão que gera confiança",
        body: "Site exclusivo, rápido no celular e escrito com clareza para quem busca atendimento escolher você com segurança.",
      },
      {
        title: "Contato organizado antes da consulta",
        body: "Triagem leve que monta a mensagem pronta para o WhatsApp, economizando tempo de resposta no dia a dia.",
      },
    ],
    actionLabel: "Explorar soluções para Profissionais",
    actionHref: "/profissionais",
    metaTitle: "lastral para Profissionais e Clínicas | Sites de Autoridade, WhatsApp e NFC",
    metaDescription:
      "Landing pages de autoridade, triagem inteligente no WhatsApp e totem NFC de avaliações no Google para psicólogos, clínicas, médicos, dentistas e advogados.",
    ogImage: "/og/og-profissionais.jpg",
    ogAlt: "lastral para Profissionais e Clínicas: sites de autoridade, triagem no WhatsApp e NFC",
    hero: {
      pill: "lastral para Profissionais e Clínicas",
      title: "Um site que transmite confiança antes mesmo da primeira conversa.",
      subtitle:
        "Desenvolvemos landing pages sob medida, fluxos de triagem no WhatsApp e totens NFC para psicólogos, médicos, dentistas, advogados, arquitetos e clínicas.",
      primaryCtaLabel: "Falar sobre meu site ou clínica",
      secondaryCtaLabel: "Ver soluções do nicho",
      whatsappUrl: whatsappForNiche("Profissionais e Clínicas"),
    },
    projectsStrip: {
      label: "Case real publicado e soluções do nicho",
      hint: "Abra o projeto real publicado ou navegue pelas entregas para consultórios e especialistas",
      items: [
        {
          name: "Leilane Gomide",
          subtitle: "Psicóloga clínica · site, identidade e triagem",
          tag: "Finalizado",
          href: "https://leilanegomidepsi.pages.dev/",
          external: true,
        },
        {
          name: "Site de Autoridade",
          subtitle: "Design sob medida e leitura impecável no celular",
          tag: "Solução",
          href: "#prof-landing",
          external: false,
        },
        {
          name: "Triagem no WhatsApp",
          subtitle: "Primeiro contato organizado para sua agenda",
          tag: "Solução",
          href: "#prof-triagem",
          external: false,
        },
        {
          name: "Totem NFC no Consultório",
          subtitle: "Mais avaliações orgânicas no Google",
          tag: "Solução",
          href: "#prof-nfc",
          external: false,
        },
      ],
    },
    manifestoEyebrow: "Por que especialistas escolhem a lastral",
    manifestoSegments: [
      { text: "Quem", accent: false },
      { text: "procura", accent: false },
      { text: "um", accent: false },
      { text: "profissional", accent: false },
      { text: "decide", accent: false },
      { text: "em", accent: false },
      { text: "segundos", accent: false },
      { text: "se", accent: false },
      { text: "confia", accent: true },
      { text: "no", accent: false },
      { text: "seu", accent: false },
      { text: "trabalho.", accent: false },
      { text: "Em", accent: false },
      { text: "vez", accent: false },
      { text: "de", accent: false },
      { text: "um", accent: false },
      { text: "link", accent: false },
      { text: "improvisado,", accent: false },
      { text: "entregamos", accent: false },
      { text: "presença", accent: true },
      { text: "clara,", accent: true },
      { text: "atendimento", accent: true },
      { text: "organizado", accent: true },
      { text: "e", accent: false },
      { text: "uma", accent: false },
      { text: "experiência", accent: false },
      { text: "serena", accent: false },
      { text: "do", accent: false },
      { text: "clique", accent: false },
      { text: "ao", accent: false },
      { text: "agendamento.", accent: false },
    ],
    solutionsSection: {
      eyebrow: "Soluções para Profissionais e Clínicas",
      heading: "Autoridade visual e agenda organizada sem burocracia.",
      lead: "Cada entrega respeita o tom da sua profissão e a rotina real do seu consultório ou escritório.",
    },
    solutions: [
      {
        id: "prof-landing",
        anchorId: "prof-landing",
        title: "Landing Page de Autoridade",
        shortTitle: "Site de Autoridade",
        railMeta: "Presença sob medida",
        badge: "Case real no ar",
        headlineStrong: "Seu trabalho apresentado com clareza, sobriedade e velocidade no celular.",
        headlineSoft:
          " Design feito do zero para sua área, texto bem estruturado e link pronto para anúncios, Google e bio do Instagram.",
        image: "/previews/hero-leilane.webp",
        imageAlt: "Preview real da landing page da psicóloga Leilane Gomide",
        cards: [
          {
            title: "Visual sob medida, zero template genérico",
            body: "Alinhamos cores, tipografia, fotos, cartão de prévia no WhatsApp e ícone próprio para sua marca.",
          },
          {
            title: "Pensada para quem busca no Google ou Instagram",
            body: "Abre rápido no 4G, responde dúvidas essenciais e conduz naturalmente até o botão de agendamento.",
          },
        ],
        actionLabel: "Quero meu Site de Autoridade",
        actionHref: whatsappForNicheService("Profissionais e Clínicas", "Landing Page de Autoridade"),
        actionExternal: true,
      },
      {
        id: "prof-triagem",
        anchorId: "prof-triagem",
        title: "Triagem e Agendamento",
        shortTitle: "WhatsApp",
        railMeta: "Primeiro contato limpo",
        badge: "WhatsApp",
        headlineStrong: "O contato já chega no WhatsApp com contexto, modalidade e disponibilidade.",
        headlineSoft:
          " Sem perder tempo trocando dez mensagens básicas para entender se o atendimento é online, presencial ou qual é a necessidade.",
        image: "/previews/hero-software.webp",
        imageAlt: "Fluxo de triagem e agendamento no WhatsApp para consultórios e clínicas",
        cards: [
          {
            title: "Triagem leve e respeitosa",
            body: "No próprio navegador ou via fluxo no WhatsApp, o cliente escolhe a opção certa e inicia a conversa já direcionado.",
          },
          {
            title: "Lembretes e respostas iniciais",
            body: "Reduz faltas e evita que contatos fiquem horas sem retorno enquanto você está em atendimento.",
          },
        ],
        actionLabel: "Quero Triagem no WhatsApp",
        actionHref: whatsappForNicheService("Profissionais e Clínicas", "Triagem e Agendamento no WhatsApp"),
        actionExternal: true,
      },
      {
        id: "prof-nfc",
        anchorId: "prof-nfc",
        title: "Cartão e Totem NFC",
        shortTitle: "Totem NFC",
        railMeta: "Reputação no Google",
        badge: "Consultório",
        headlineStrong: "Fortaleça sua presença no Google Maps com um toque discreto na recepção.",
        headlineSoft:
          " Ideal para clínicas, consultórios e escritórios presenciais que querem ser encontrados com nota forte na cidade.",
        image: "/previews/hero-nfc.webp",
        imageAlt: "Totem NFC discreto para recepção de consultórios e clínicas",
        cards: [
          {
            title: "Acabamento limpo para a recepção",
            body: "Personalizado com sua identidade visual e com QR Code de backup para funcionar em qualquer aparelho.",
          },
          {
            title: "Direto para o seu perfil oficial",
            body: "Sem intermediários e 100% alinhado às políticas de avaliação do Google.",
          },
        ],
        actionLabel: "Quero o Totem NFC",
        actionHref: whatsappForNicheService("Profissionais e Clínicas", "Cartão e Totem NFC"),
        actionExternal: true,
      },
    ],
    faqHeading: "Perguntas frequentes de profissionais e clínicas.",
    faqLead: "Detalhes práticos sobre publicação, domínio próprio e privacidade no contato.",
    faqItems: [
      {
        q: "Vocês têm algum projeto real publicado nessa área?",
        a: "Sim. O site da psicóloga clínica Leilane Gomide está publicado e pode ser acessado direto pelo botão acima, incluindo identidade visual, cartão de prévia no WhatsApp e triagem para atendimento.",
      },
      {
        q: "O site funciona no meu domínio próprio (ex.: seunome.com.br)?",
        a: "Sim. Publicamos com HTTPS e podemos conectar o seu domínio próprio ou orientar o registro se você ainda não tiver um.",
      },
      {
        q: "A triagem do site armazena dados sensíveis de pacientes?",
        a: "Para consultórios e saúde, podemos configurar a triagem para rodar apenas no navegador do paciente e montar a mensagem enviada diretamente por ele ao seu WhatsApp, sem banco externo desnecessário.",
      },
      {
        q: "Em quanto tempo meu site fica no ar?",
        a: "Após alinharmos textos e fotos, entregamos uma primeira prévia navegável em poucos dias para ajustes finos antes da publicação.",
      },
    ],
    cta: {
      eyebrow: "Profissionais e Clínicas",
      titlePrefix: "Dê ao seu consultório uma ",
      titleAccent: "presença à altura",
      titleSuffix: " do seu trabalho.",
      sub: "Envie uma mensagem rápida no WhatsApp e veja como podemos estruturar seu site e seu atendimento.",
      buttonLabel: "Conversar no WhatsApp",
      href: whatsappForNiche("Profissionais e Clínicas"),
    },
  },
  {
    id: "comercio",
    slug: "comercio",
    anchorId: "nicho-comercio",
    title: "Comércios e Lojas",
    shortTitle: "Comércio",
    railMeta: "Site, WhatsApp, NFC e caixa",
    badge: "Negócios locais",
    headlineStrong: "Sua loja fácil de achar no Google, rápida de atender e organizada por dentro.",
    headlineSoft:
      " Sites objetivos, atendimento ágil no WhatsApp, totem NFC no balcão e painéis simples para lojas, barbearias, estéticas e serviços locais.",
    image: "/previews/hero-dashboard.webp",
    imageAlt: "Soluções digitais e dashboards comerciais para lojas e negócios locais",
    cards: [
      {
        title: "Mais clientes chegando pelo Google e WhatsApp",
        body: "Site rápido no celular combinado com totem NFC no caixa para aumentar sua nota e confiança local.",
      },
      {
        title: "Atendimento e controle sem bagunça",
        body: "Respostas automáticas para orçamento e painel claro para acompanhar vendas, leads e equipe.",
      },
    ],
    actionLabel: "Explorar soluções para Comércio",
    actionHref: "/comercio",
    metaTitle: "lastral para Comércios e Lojas | Site, WhatsApp, Totem NFC e Dashboards",
    metaDescription:
      "Sites rápidos, automação no WhatsApp, totem NFC para avaliações no Google e dashboards de vendas para comércios, lojas e serviços locais.",
    ogImage: "/og/og-comercio.jpg",
    ogAlt: "lastral para Comércios e Lojas: site rápido, WhatsApp, totem NFC e dashboards",
    hero: {
      pill: "lastral para Comércios e Lojas",
      title: "Mais visibilidade local, atendimento ágil e números claros no dia a dia.",
      subtitle:
        "Soluções enxutas para lojas, estéticas, barbearias, oficinas e comércios locais captarem mais clientes pelo Google e atenderem rápido no WhatsApp.",
      primaryCtaLabel: "Falar sobre meu comércio",
      secondaryCtaLabel: "Ver soluções do nicho",
      whatsappUrl: whatsappForNiche("Comércios e Lojas"),
    },
    projectsStrip: {
      label: "Soluções e referência para negócios locais",
      hint: "Explore cada frente pensada para o dia a dia comercial",
      items: [
        {
          name: "Órion Elite",
          subtitle: "Landing institucional publicada pela lastral",
          tag: "Finalizado",
          href: "https://oriontirocomarco.vercel.app/",
          external: true,
        },
        {
          name: "Site & Catálogo Rápido",
          subtitle: "Presença forte para anúncios e Google",
          tag: "Solução",
          href: "#com-site",
          external: false,
        },
        {
          name: "Totem NFC no Balcão",
          subtitle: "Avaliações reais no Google com 1 toque",
          tag: "Solução",
          href: "#com-nfc",
          external: false,
        },
        {
          name: "Dashboards de Vendas",
          subtitle: "Leads, vendas e metas sem 5 planilhas",
          tag: "Solução",
          href: "#com-dash",
          external: false,
        },
      ],
    },
    manifestoEyebrow: "Por que comércios escolhem a lastral",
    manifestoSegments: [
      { text: "Antes", accent: false },
      { text: "de", accent: false },
      { text: "entrar", accent: false },
      { text: "na", accent: false },
      { text: "sua", accent: false },
      { text: "loja,", accent: false },
      { text: "o", accent: false },
      { text: "cliente", accent: false },
      { text: "pesquisa", accent: true },
      { text: "no", accent: false },
      { text: "Google", accent: true },
      { text: "e", accent: false },
      { text: "chama", accent: false },
      { text: "no", accent: false },
      { text: "WhatsApp.", accent: true },
      { text: "Montamos", accent: false },
      { text: "uma", accent: false },
      { text: "vitrine", accent: false },
      { text: "rápida,", accent: false },
      { text: "reputação", accent: true },
      { text: "forte", accent: true },
      { text: "e", accent: false },
      { text: "rotina", accent: false },
      { text: "comercial", accent: false },
      { text: "simples", accent: false },
      { text: "para", accent: false },
      { text: "nenhum", accent: false },
      { text: "orçamento", accent: false },
      { text: "esfriar.", accent: false },
    ],
    solutionsSection: {
      eyebrow: "Soluções para Comércios e Lojas",
      heading: "Do primeiro clique até o acompanhamento das vendas.",
      lead: "Comece pela dor mais imediata da sua loja e evolua no seu ritmo, sem contratos engessados.",
    },
    solutions: [
      {
        id: "com-site",
        anchorId: "com-site",
        title: "Site e Catálogo Rápido",
        shortTitle: "Site & Catálogo",
        railMeta: "Vitrine clara no celular",
        badge: "Conversão",
        headlineStrong: "Uma página objetiva que mostra seus produtos ou serviços e gera orçamento.",
        headlineSoft:
          " Ideal para quem anuncia no Instagram, aparece no Google ou quer passar muito mais profissionalismo que a concorrência.",
        image: "/previews/hero-landing.webp",
        imageAlt: "Preview de landing page rápida e profissional da lastral",
        cards: [
          {
            title: "Carregamento imediato no celular",
            body: "Imagens leves em WebP e botões claros direto para o WhatsApp da loja.",
          },
          {
            title: "Feita para converter tráfego local",
            body: "Localização, horários, serviços e provas organizados para o cliente decidir rápido.",
          },
        ],
        actionLabel: "Quero um Site para minha loja",
        actionHref: whatsappForNicheService("Comércios e Lojas", "Site e Catálogo Rápido"),
        actionExternal: true,
      },
      {
        id: "com-whatsapp",
        anchorId: "com-whatsapp",
        title: "Automação no WhatsApp",
        shortTitle: "WhatsApp",
        railMeta: "Atendimento e triagem 24h",
        badge: "Agilidade",
        headlineStrong: "Responda no primeiro minuto mesmo quando o balcão estiver cheio.",
        headlineSoft:
          " Triagem automática para orçamento, endereço, catálogo e follow-up sem depender de memória da equipe.",
        image: "/previews/hero-software.webp",
        imageAlt: "Automação de atendimento comercial no WhatsApp",
        cards: [
          {
            title: "Qualifica antes do vendedor assumir",
            body: "O cliente escolhe o serviço ou produto e já chega pronto para fechar orçamento.",
          },
          {
            title: "Menos venda perdida fora do horário",
            body: "Quem chama à noite ou no domingo já recebe as informações principais e fica registrado.",
          },
        ],
        actionLabel: "Quero Automação no WhatsApp",
        actionHref: whatsappForNicheService("Comércios e Lojas", "Automação no WhatsApp"),
        actionExternal: true,
      },
      {
        id: "com-nfc",
        anchorId: "com-nfc",
        title: "Cartão e Totem NFC",
        shortTitle: "Totem NFC",
        railMeta: "Suba no Google Maps",
        badge: "Balcão",
        headlineStrong: "Transforme cada venda no balcão em uma avaliação real no Google.",
        headlineSoft:
          " O cliente aproxima o celular do totem personalizado e abre na hora a avaliação oficial da sua loja.",
        image: "/previews/hero-nfc.webp",
        imageAlt: "Totem e cartão NFC para avaliações no Google em comércios",
        cards: [
          {
            title: "NFC + QR Code na mesma peça",
            body: "Compatível com iPhone e Android, já entregue gravado e testado para o seu perfil.",
          },
          {
            title: "Mais confiança para quem não te conhece",
            body: "Lojas com mais avaliações recentes recebem muito mais ligações e rotas no Google Maps.",
          },
        ],
        actionLabel: "Quero o Totem NFC",
        actionHref: whatsappForNicheService("Comércios e Lojas", "Cartão e Totem NFC"),
        actionExternal: true,
      },
      {
        id: "com-dash",
        anchorId: "com-dash",
        title: "Dashboards de Vendas",
        shortTitle: "Dashboards",
        railMeta: "Leads, vendas e metas",
        badge: "Gestão",
        headlineStrong: "Os números da loja claros sem cruzar cinco planilhas toda sexta.",
        headlineSoft:
          " Painéis modulares de faturamento, origem de clientes e metas acessíveis direto no celular.",
        image: "/previews/hero-dashboard.webp",
        imageAlt: "Dashboard modular de vendas e leads da lastral",
        cards: [
          {
            title: "Só os indicadores que movem o caixa",
            body: "Sem poluição visual: veja de onde vêm os melhores clientes e o que travou na semana.",
          },
          {
            title: "Filtros simples por período e equipe",
            body: "Compare campanhas, meses ou vendedores em dois cliques.",
          },
        ],
        actionLabel: "Quero um Dashboard",
        actionHref: whatsappForNicheService("Comércios e Lojas", "Dashboards de Vendas"),
        actionExternal: true,
      },
    ],
    faqHeading: "Dúvidas comuns de lojistas e comércios.",
    faqLead: "Como começamos, prazos e o que faz sentido priorizar primeiro.",
    faqItems: [
      {
        q: "Serve para prestadores de serviço local como estética, barbearia ou oficina?",
        a: "Sim. A estrutura atende qualquer negócio local que depende de ser bem encontrado no Google, responder rápido no WhatsApp e passar confiança no celular.",
      },
      {
        q: "Posso começar só pelo Totem NFC ou só pelo site?",
        a: "Sim. Você escolhe a prioridade do momento e pode adicionar as outras frentes depois sem retrabalho.",
      },
      {
        q: "Vocês ajudam com os textos do site?",
        a: "Sim. Organizamos a copy junto com você a partir do que realmente convence o seu cliente no dia a dia.",
      },
      {
        q: "Os dashboards precisam substituir o sistema que eu já uso?",
        a: "Não necessariamente. Podemos conectar ou organizar os dados das planilhas e canais que você já opera hoje.",
      },
    ],
    cta: {
      eyebrow: "Comércios e Lojas",
      titlePrefix: "Faça sua loja ser ",
      titleAccent: "a primeira escolha",
      titleSuffix: " na sua região.",
      sub: "Chame nossa equipe no WhatsApp e montamos o plano mais enxuto para começar ainda nesta semana.",
      buttonLabel: "Falar sobre meu comércio",
      href: whatsappForNiche("Comércios e Lojas"),
    },
  },
  {
    id: "personalizado",
    slug: "personalizado",
    anchorId: "nicho-personalizado",
    title: "Projetos Sob Medida",
    shortTitle: "Personalizado",
    railMeta: "Sistemas e plataformas exclusivas",
    badge: "Software exclusivo",
    headlineStrong: "Quando nenhuma ferramenta pronta encaixa, construímos o seu sistema do zero.",
    headlineSoft:
      " Plataformas educacionais, portais de clientes, painéis internos e integrações sob medida para a regra real do seu negócio.",
    image: "/previews/hero-ppg-dashboard.webp",
    imageAlt: "Tela da Plataforma Pedro Gomide, software educacional sob medida",
    secondaryImage: "/previews/hero-ppg-akademia.webp",
    secondaryImageAlt: "Laboratório interativo 3D Akademia na Plataforma Pedro Gomide",
    galleryLabels: ["Painel pedagógico do aluno", "Laboratório interativo 3D (Akademia)"],
    cards: [
      {
        title: "Feito para a sua regra de negócio",
        body: "Em vez de adaptar sua equipe a um SaaS engessado, o software nasce seguindo exatamente o seu processo.",
      },
      {
        title: "Arquitetura moderna pronta para escalar",
        body: "Login, permissões por perfil, banco seguro em nuvem e evolução contínua por entregas curtas.",
      },
    ],
    actionLabel: "Explorar Projetos Sob Medida",
    actionHref: "/personalizado",
    metaTitle: "lastral Personalizado | Software Sob Medida, Plataformas e Integrações",
    metaDescription:
      "Desenvolvimento de plataformas web exclusivas, sistemas internos, painéis gerenciais e integrações sob medida para regras próprias de negócio.",
    ogImage: "/og/og-personalizado.jpg",
    ogAlt: "lastral Personalizado: desenvolvimento de software sob medida, plataformas e integrações",
    hero: {
      pill: "lastral · Engenharia Sob Medida",
      title: "Software exclusivo desenhado para a regra exata da sua operação.",
      subtitle:
        "Construímos plataformas web completas, áreas de membros, sistemas internos, dashboards e integrações com APIs quando planilhas e ferramentas prontas já travaram o seu crescimento.",
      primaryCtaLabel: "Discutir meu projeto sob medida",
      secondaryCtaLabel: "Ver o que construímos",
      whatsappUrl: whatsappForNiche("Projetos Sob Medida"),
    },
    projectsStrip: {
      label: "Projetos sob medida publicados pela lastral",
      hint: "Explore sistemas reais no ar ou navegue pelas frentes técnicas abaixo",
      items: [
        {
          name: "Plataforma Pedro Gomide",
          subtitle: "Plataforma ENEM com banco de questões e 3D",
          tag: "Finalizado",
          href: "https://plataformapedrogomide.vercel.app/",
          external: true,
        },
        {
          name: "Órion Elite",
          subtitle: "Site institucional e presença digital completa",
          tag: "Finalizado",
          href: "https://oriontirocomarco.vercel.app/",
          external: true,
        },
        {
          name: "Leilane Gomide",
          subtitle: "Landing page sob medida com triagem clínica",
          tag: "Finalizado",
          href: "https://leilanegomidepsi.pages.dev/",
          external: true,
        },
        {
          name: "Painéis & Integrações",
          subtitle: "APIs, pagamentos, permissões e automação",
          tag: "Solução",
          href: "#sob-integracoes",
          external: false,
        },
      ],
    },
    manifestoEyebrow: "Engenharia sem burocracia",
    manifestoSegments: [
      { text: "Quando", accent: false },
      { text: "ferramentas", accent: false },
      { text: "genéricas", accent: false },
      { text: "e", accent: false },
      { text: "planilhas", accent: false },
      { text: "começam", accent: false },
      { text: "a", accent: false },
      { text: "frear", accent: false },
      { text: "sua", accent: false },
      { text: "operação,", accent: false },
      { text: "um", accent: false },
      { text: "sistema", accent: true },
      { text: "próprio", accent: true },
      { text: "devolve", accent: false },
      { text: "velocidade", accent: true },
      { text: "e", accent: false },
      { text: "controle.", accent: true },
      { text: "Entregamos", accent: false },
      { text: "em", accent: false },
      { text: "etapas", accent: false },
      { text: "curtas,", accent: false },
      { text: "com", accent: false },
      { text: "código", accent: false },
      { text: "limpo,", accent: false },
      { text: "segurança", accent: false },
      { text: "e", accent: false },
      { text: "prévia", accent: false },
      { text: "real", accent: false },
      { text: "desde", accent: false },
      { text: "o", accent: false },
      { text: "início.", accent: false },
    ],
    solutionsSection: {
      eyebrow: "Frentes de Engenharia Sob Medida",
      heading: "Do MVP validado até plataformas completas em produção.",
      lead: "Mapeamos telas, perfis de acesso e regras críticas antes de codar, entregando rápido o que traz valor primeiro.",
    },
    solutions: [
      {
        id: "sob-plataformas",
        anchorId: "sob-plataformas",
        title: "Plataformas e Sistemas Web",
        shortTitle: "Plataformas Web",
        railMeta: "Produto próprio em nuvem",
        badge: "Exclusivo",
        headlineStrong: "Áreas de membros, sistemas educacionais e portais com a sua marca.",
        headlineSoft:
          " Interface rápida, autenticação segura, níveis de permissão e banco de dados estruturado para crescer.",
        image: "/previews/hero-ppg-dashboard.webp",
        imageAlt: "Painel principal da Plataforma Pedro Gomide",
        secondaryImage: "/previews/hero-ppg-akademia.webp",
        secondaryImageAlt: "Laboratório 3D Akademia desenvolvido sob medida",
        galleryLabels: ["Painel pedagógico do aluno", "Laboratório interativo 3D (Akademia)"],
        cards: [
          {
            title: "Mapeamento real antes da primeira linha",
            body: "Definimos exatamente o que entra na versão 1 para você validar em produção sem meses de espera.",
          },
          {
            title: "Propriedade e evolução contínua",
            body: "Base limpa em TypeScript/React e banco seguro para adicionar módulos novos sem reescrever do zero.",
          },
        ],
        actionLabel: "Quero uma Plataforma Sob Medida",
        actionHref: whatsappForNicheService("Projetos Sob Medida", "Plataformas e Sistemas Web"),
        actionExternal: true,
      },
      {
        id: "sob-paineis",
        anchorId: "sob-paineis",
        title: "Painéis Operacionais",
        shortTitle: "Painéis",
        railMeta: "Dados em tempo real",
        badge: "Gestão",
        headlineStrong: "Controle completo da operação, financeiro e equipe em uma tela só.",
        headlineSoft:
          " Substitua controles espalhados por um painel rápido no desktop e no celular com permissões por cargo.",
        image: "/previews/hero-dashboard.webp",
        imageAlt: "Painel gerencial e financeiro sob medida",
        cards: [
          {
            title: "Regras e métricas da sua empresa",
            body: "Cada indicador segue a fórmula real do seu negócio, sem adaptações forçadas.",
          },
          {
            title: "Auditoria e segurança por perfil",
            body: "Cada usuário enxerga e altera apenas o que pertence à sua função.",
          },
        ],
        actionLabel: "Quero um Painel Sob Medida",
        actionHref: whatsappForNicheService("Projetos Sob Medida", "Painéis Operacionais"),
        actionExternal: true,
      },
      {
        id: "sob-integracoes",
        anchorId: "sob-integracoes",
        title: "Integrações e Automações",
        shortTitle: "Integrações",
        railMeta: "APIs, WhatsApp e pagamentos",
        badge: "Conectividade",
        headlineStrong: "Conecte WhatsApp, cobranças, webhooks e rotinas internas sem trabalho manual.",
        headlineSoft:
          " Eliminamos redigitação entre ferramentas e criamos fluxos confiáveis rodando em segundo plano.",
        image: "/previews/hero-software.webp",
        imageAlt: "Fluxo de integrações e automações de sistemas",
        cards: [
          {
            title: "Pagamentos, assinaturas e alertas",
            body: "Integrações com gateways, controle de acesso automático e notificações em tempo real.",
          },
          {
            title: "Menos erro humano na rotina",
            body: "Tarefas repetitivas passam a rodar com rastreabilidade e registro limpo.",
          },
        ],
        actionLabel: "Quero conectar meus sistemas",
        actionHref: whatsappForNicheService("Projetos Sob Medida", "Integrações e Automações"),
        actionExternal: true,
      },
    ],
    faqHeading: "Perguntas frequentes sobre software sob medida.",
    faqLead: "Como escopamos, entregamos e evoluímos sistemas exclusivos.",
    faqItems: [
      {
        q: "Como funciona o orçamento de um software personalizado?",
        a: "Fazemos uma conversa inicial para mapear telas, perfis de usuário e integrações. Em seguida entregamos uma proposta com escopo fechado para a primeira versão utilizável (MVP) e fases opcionais.",
      },
      {
        q: "Acompanho o projeto durante o desenvolvimento?",
        a: "Sim. Trabalhamos em ciclos curtos e você testa cada entrega em links reais antes da publicação final.",
      },
      {
        q: "O código e o domínio ficam sob controle da minha empresa?",
        a: "Sim. Estruturamos o projeto com repositório organizado, domínio próprio e documentação clara para evolução contínua.",
      },
      {
        q: "Posso ver um sistema real construído por vocês?",
        a: "Sim. A Plataforma Pedro Gomide (plataforma educacional completa com banco de questões, simulados e laboratório 3D) está publicada e aberta pelo link nesta página.",
      },
    ],
    cta: {
      eyebrow: "Projetos Sob Medida",
      titlePrefix: "Tire sua ideia ou sistema ",
      titleAccent: "do papel",
      titleSuffix: " com arquitetura limpa.",
      sub: "Traga o desafio da sua operação no WhatsApp e desenhamos juntos a primeira versão entregável.",
      buttonLabel: "Conversar sobre meu sistema",
      href: whatsappForNiche("Projetos Sob Medida"),
    },
  },
];

export const MANIFESTO_SEGMENTS: ManifestoSegment[] = [
  { text: "A", accent: false },
  { text: "maioria", accent: false },
  { text: "das", accent: false },
  { text: "empresas", accent: false },
  { text: "não", accent: false },
  { text: "precisa", accent: false },
  { text: "de", accent: false },
  { text: "um", accent: false },
  { text: "projeto", accent: false },
  { text: "demorado", accent: false },
  { text: "e", accent: false },
  { text: "complicado.", accent: false },
  { text: "Precisa", accent: false },
  { text: "de", accent: false },
  { text: "soluções", accent: true },
  { text: "feitas", accent: true },
  { text: "para", accent: true },
  { text: "o", accent: true },
  { text: "seu", accent: true },
  { text: "nicho,", accent: true },
  { text: "rápidas", accent: false },
  { text: "de", accent: false },
  { text: "colocar", accent: false },
  { text: "no", accent: false },
  { text: "ar", accent: false },
  { text: "e", accent: false },
  { text: "pensadas", accent: false },
  { text: "para", accent: false },
  { text: "gerar", accent: true },
  { text: "resultado", accent: true },
  { text: "em", accent: false },
  { text: "vendas,", accent: false },
  { text: "atendimento", accent: false },
  { text: "e", accent: false },
  { text: "gestão.", accent: false },
];

export const PROCESS_STAGES = [
  {
    stage: "Etapa 1",
    title: "Diagnóstico e primeira versão",
    items: [
      "Entendemos onde sua operação trava hoje e qual solução traz retorno mais rápido.",
      "Fechamos escopo, prioridades e visual alinhado à sua marca.",
      "Você já navega em uma primeira versão real por link de prévia.",
    ],
  },
  {
    stage: "Etapa 2",
    title: "Integração e ajuste fino",
    items: [
      "Ligamos WhatsApp, formulários, NFC, banco de dados ou regras exclusivas do seu negócio.",
      "Ajustamos textos, velocidade no celular e detalhes de uso junto com você.",
      "Testamos cada fluxo antes de abrir para o público.",
    ],
  },
  {
    stage: "Etapa 3",
    title: "Publicação e escala contínua",
    items: [
      "Colocamos tudo no ar no seu domínio com monitoramento e desempenho otimizado.",
      "Entregamos uma base limpa e simples para sua equipe operar no dia a dia.",
      "Deixamos espaço pronto para evoluir e conectar novas frentes quando quiser.",
    ],
  },
];

export const CAPABILITIES_MINI = [
  {
    title: "Escopo por nicho",
    body: "Partimos do que realmente funciona no seu mercado para entregar rápido sem perder personalização.",
  },
  {
    title: "Design com clareza",
    body: "Hierarquia visual limpa, leitura agradável e atenção real aos detalhes de interface.",
  },
  {
    title: "Rápido em qualquer tela",
    body: "Código leve e imagens otimizadas para abrir bem tanto no computador quanto no celular.",
  },
  {
    title: "Exclusivo quando precisa",
    body: "De uma landing direta ou totem NFC até um software feito só para a sua empresa.",
  },
];

export const DARK_PILLARS = [
  {
    title: "Feito para a sua realidade",
    body: "Cada projeto parte do jeito que sua empresa vende e atende, sem empurrar funções que ninguém usa.",
  },
  {
    title: "Qualidade visível",
    body: "Cuidamos do texto, do acabamento visual e da velocidade para sua marca transmitir confiança imediata.",
  },
  {
    title: "Entrega por etapas",
    body: "Você acompanha a evolução de perto em links reais, sem ficar semanas no escuro esperando o fim.",
  },
  {
    title: "Base pronta para crescer",
    body: "Comece resolvendo uma dor hoje e expanda para novas páginas, automações ou módulos amanhã.",
  },
  {
    title: "Contato direto com quem faz",
    body: "Sem intermediários. Você conversa direto com quem projeta, programa e mantém seu produto no ar.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Por que a lastral organiza as soluções por nicho?",
    a: "Porque um restaurante, uma clínica e uma loja têm gargalos completamente diferentes. Organizando por nicho, você encontra direto o pacote que resolve sua rotina sem precisar adivinhar nomes técnicos.",
  },
  {
    q: "Se o meu negócio não estiver entre os três primeiros nichos, vocês atendem?",
    a: "Sim. A frente Projetos Sob Medida existe justamente para empresas com operações específicas, plataformas próprias ou regras que fogem do padrão.",
  },
  {
    q: "Posso contratar apenas uma solução dentro do meu nicho?",
    a: "Com certeza. Você pode começar só pelo site, só pelo Cardápio Digital ou só pelo Totem NFC e adicionar automações ou painéis depois.",
  },
  {
    q: "Quanto tempo leva para colocar o projeto no ar?",
    a: "Landing pages, cardápios digitais e totens NFC costumam ficar prontos em poucos dias. Softwares sob medida e automações completas rodam em etapas curtas, sempre com prévia navegável logo no início.",
  },
  {
    q: "Os projetos mostrados na página estão realmente no ar?",
    a: "Sim. Os sites da Leilane Gomide, do Clube Órion Elite e a Plataforma Pedro Gomide estão publicados e podem ser abertos direto pelos links desta página.",
  },
];
