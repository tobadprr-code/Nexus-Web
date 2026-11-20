import type { Translations } from "./types";

// Português (Brasil). Nos títulos, o texto entre *asteriscos* aparece em destaque.
export const pt: Translations = {
  nav: {
    services: "Serviços",
    projects: "Projetos",
    process: "Processo",
    about: "Sobre",
    faq: "Perguntas",
    contact: "Contato",
    cta: "Vamos falar",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    skip: "Pular para o conteúdo",
    language: "Idioma",
  },
  whatsapp: {
    defaultMessage: "Olá NEXUS Dev! Quero automatizar meu negócio, podem me contar mais?",
    floatLabel: "Fale conosco pelo WhatsApp",
  },
  hero: {
    badge: "Sistemas, sites e automação com IA",
    titlePre: "Sistemas que",
    titleHighlight: "automatizam",
    titlePost: "seu negócio",
    subtitle:
      "Sites, sistemas de gestão e bots de WhatsApp com IA, feitos sob medida para negócios locais. Menos planilhas e mensagens manuais, mais tempo para você.",
    ctaPrimary: "Falar pelo WhatsApp",
    ctaSecondary: "Ver projetos",
    trust: ["Resposta no mesmo dia", "Preço fixo, sem surpresas", "Pronto em dias, não em meses"],
  },
  demo: {
    business: "Lava-Rápido Norte",
    online: "online",
    botLabel: "Assistente automático",
    script: [
      { from: "client", text: "Oi! Quero um horário para hoje" },
      { from: "bot", text: "Oi! 👋 Hoje tenho livre 17:30 ou 18:15. Qual fica melhor?" },
      { from: "client", text: "17:30 👍" },
      { from: "bot", text: "Pronto ✅ Horário confirmado: hoje 17:30 · Box 2. Aviso você uma hora antes." },
    ],
    systemNote: "Horário agendado no sistema",
    events: [
      { title: "Horário confirmado", detail: "Hoje 17:30 · Box 2" },
      { title: "Lembrete programado", detail: "Será enviado às 16:30" },
      { title: "Painel atualizado", detail: "Sem ninguém digitar" },
    ],
    intro: "Oi 👋 Escreva como se fosse um cliente seu. Tente me pedir um horário.",
    placeholder: "Escreva como cliente…",
    hint: "Demo ao vivo · experimente",
    suggestions: ["Quero um horário", "Quanto custa?", "Qual o horário de atendimento?"],
    send: "Enviar",
    chatDefault:
      "Anotado. Um bot NEXUS real seguiria essa conversa até resolvê-la sozinho: agendar, cobrar ou encaminhar você para uma pessoa.",
    chatReplies: [
      { match: /atendimento|aberto|abrem|funciona/i, reply: "Atendemos de segunda a sábado, das 8h às 21h. Essa mensagem eu respondi sozinho, sem ninguém digitar." },
      { match: /hor[aá]rio|agend|reserv|marcar/i, reply: "Pronto! Agendei para amanhã às 10:00 ✅ A confirmação chega por aqui mesmo." },
      { match: /pre[çc]o|custo|custa|quanto/i, reply: "Aqui estão os preços atualizados 👇 Lavagem completa, expressa e detailing. Quer que eu agende um horário?" },
      { match: /vencimento|mensalidade|pagamento|pagar/i, reply: "Você pode pagar por transferência, Mercado Pago ou em dinheiro. Quer que eu mande o link de pagamento?" },
      { match: /ol[aá]|\boi\b|bom dia|boa tarde/i, reply: "Oi! 👋 Sou o assistente do lava-rápido. Posso agendar um horário ou passar preços e horários. O que você precisa?" },
    ],
    cta: "Quero um bot assim no meu negócio",
  },
  industries: ["Academias", "Transportes", "Quiosques", "Lava-rápidos", "Consultórios", "Oficinas", "Cabanas", "Comércios"],
  compare: {
    tag: "O problema",
    heading: "Seu negócio não deveria depender de *planilhas e mensagens manuais*",
    subtitle:
      "A maioria dos negócios locais ainda é gerida com cadernos, planilhas e WhatsApp digitado à mão. Nós organizamos essa operação com um sistema feito para o seu ramo.",
    beforeTitle: "Hoje, sem sistema",
    beforeItems: [
      "Clientes, horários e cobranças anotados em planilhas ou cadernos",
      "Mensagens de WhatsApp digitadas à mão, uma por uma",
      "Vencimentos e pagamentos que passam batido",
      "Decisões no achismo, sem números claros",
    ],
    afterTitle: "Com a NEXUS",
    afterItems: [
      "Tudo em um só sistema, sob medida para o seu ramo",
      "Avisos, lembretes e respostas automáticas, 24/7",
      "Vencimentos e cobranças com acompanhamento automático",
      "Relatórios e indicadores em tempo real",
    ],
    mission:
      "Nossa missão: que cada negócio local tenha a mesma tecnologia usada pelas grandes redes, pensada para sua escala e seu orçamento.",
  },
  services: {
    tag: "O que fazemos",
    heading: "Do seu site ao *sistema que o move* por dentro",
    subtitle:
      "O site que traz clientes, o sistema que organiza o seu dia e os bots que respondem por você. Tudo conectado.",
    items: [
      { title: "Sistemas de gestão sob medida", text: "Clientes, horários, estoque, cobranças e operação diária em um só lugar, 100% adaptado ao seu ramo." },
      { title: "Sites que vendem", text: "Sites institucionais, landing pages e portais de clientes: modernos, rápidos e pensados para converter visitas em clientes." },
      { title: "Automações com WhatsApp", text: "Bots que agendam horários, cobram, respondem dúvidas e avisam vencimentos, sem ninguém precisar digitar." },
      { title: "Soluções com IA", text: "Modelos de linguagem aplicados ao seu negócio: entendem o que cada cliente pede, classificam mensagens e respondem sozinhos." },
      { title: "Dashboards e relatórios", text: "Painéis claros com o que importa: receita, presença, estoque crítico e métricas em tempo real." },
      { title: "Apps móveis sob medida", text: "Aplicativos para Android e iOS conectados ao seu sistema de gestão e aos seus canais de venda." },
    ],
    visuals: {
      flow: { client: "Cliente", core: "NEXUS", outputs: ["Horários", "Cobranças", "Avisos"] },
      panel: {
        title: "Painel",
        today: "Hoje",
        members: "Clientes ativos",
        upToDate: "Em dia",
        due: "Próximos vencimentos",
        dueIn: (days) => `vence em ${days} dias`,
        notify: "Avisar",
        sent: "Enviado",
      },
      ai: {
        message: "Tem horário amanhã à tarde?",
        tags: [
          ["Intenção", "Agendar horário"],
          ["Data", "Amanhã"],
          ["Período", "Tarde"],
        ],
        ready: "Resposta pronta",
      },
      chart: { tabs: ["Receita", "Presença", "Estoque"], days: ["S", "T", "Q", "Q", "S", "S", "D"] },
      app: { toast: "Pagamento recebido", detail: "Plano renovado" },
    },
  },
  projects: {
    tag: "Projetos",
    heading: "Trabalho real, *funcionando hoje*",
    subtitle: "Sites e sistemas que já estão em uso, e os que estamos construindo. Abra qualquer um para ver como foi feito.",
    moreTitle: "Mais sistemas da casa",
    viewCase: "Ver como foi feito",
    viewLive: "Ver site no ar",
    viewDetail: "Ver detalhes",
  },
  products: {
    badge: "Produto próprio",
    items: [
      {
        name: "Nexus Gym",
        category: "Gestão para academias",
        status: "Concluído",
        description:
          "Sistema para academias: clientes, planos, caixa diário e vencimentos com avisos automáticos por WhatsApp. Atende várias academias ao mesmo tempo, com papéis para dono e equipe.",
        longDescription:
          "Nasce de um sistema real já em uso em uma academia, evoluído para uma arquitetura multi-tenant para poder ser oferecido como um único sistema que atende várias academias ao mesmo tempo, cada uma com seus próprios dados, clientes e equipe.",
        highlights: ["Papéis: super admin, dono e equipe", "Check-in e caixa diário", "Vencimentos automáticos", "Avisos por WhatsApp"],
        process: [
          "Mapeamos o fluxo real da academia: check-in, caixa, vencimentos e avisos manuais por WhatsApp.",
          "Desenhamos um banco de dados multi-tenant que separa os dados de cada academia mantendo um único sistema.",
          "Construímos dashboards leves, pensados primeiro para celular, já que o dono confere por ali.",
          "Automatizamos vencimentos e solicitações de pagamento em tempo real via n8n + WhatsApp.",
        ],
        whatsappDemo: [
          { from: "client", text: "Oi! Quando vence minha mensalidade?" },
          { from: "bot", text: "Sua mensalidade vence dia 28/08. Quer que eu mande o link de pagamento agora?" },
          { from: "client", text: "Manda sim" },
          { from: "bot", text: "Aqui está 👉 Pagamento confirmado = acesso renovado na hora ✅" },
        ],
      },
      {
        name: "Nexus Kine",
        category: "Gestão clínica · Fisioterapia",
        status: "Em desenvolvimento",
        description:
          "Software de gestão para fisioterapeutas e centros de reabilitação: agenda profissional, prontuário digital, evolução do paciente e pagamentos, tudo em um só lugar.",
        longDescription:
          "Centraliza a gestão clínica, administrativa e operacional de um consultório ou clínica de fisioterapia: do agendamento à cobrança, passando pela ficha do paciente e o acompanhamento do tratamento.",
        highlights: ["Agenda com séries de sessões", "Prontuário e evolução digital", "Pagamentos e status de conta", "Lembretes automáticos por WhatsApp"],
        process: [
          "Mapeamos o fluxo real de um consultório: agendamentos, ficha do paciente, sessões e cobranças.",
          "Desenhamos o prontuário digital: histórico, objetivos terapêuticos e plano de tratamento.",
          "Construímos a agenda com séries de sessões, reagendamentos e verificação de conflitos.",
          "Automatizamos lembretes de horário e acompanhamento de pagamentos pelo WhatsApp.",
        ],
        whatsappDemo: [
          { from: "client", text: "Preciso remarcar minha sessão de quinta" },
          { from: "bot", text: "Claro, temos esses horários livres: ter 16h ou sex 10h" },
          { from: "client", text: "Sexta 10h está ótimo" },
          { from: "bot", text: "Sessão remarcada ✅ Aviso você um dia antes, por aqui mesmo." },
        ],
      },
      {
        name: "Nexus Repair",
        category: "Conserto de celulares",
        status: "Uso pessoal",
        badge: "Serviço pessoal",
        description:
          "O sistema que eu mesmo uso para o meu próprio serviço de conserto de celulares: da recepção do aparelho até a entrega, com orçamento e acompanhamento em cada etapa.",
        longDescription:
          "Nasceu do meu próprio trabalho consertando celulares: em vez de anotar tudo à mão, montei um sistema para organizar cada reparo desde a entrada do aparelho até a entrega, com rastreabilidade completa de cada ordem. Não é um software que vendo para outras assistências — é a ferramenta que eu uso no meu próprio serviço.",
        highlights: ["Ordens de serviço e diagnóstico", "Orçamentos e aprovação do cliente", "Controle de peças e estoque", "Notificações de status ao cliente"],
        process: [
          "Mapeei meu próprio fluxo de trabalho: recepção, diagnóstico, orçamento e reparo.",
          "Desenhei a ordem de serviço digital com status claros em cada etapa.",
          "Adicionei controle de peças e estoque ligado a cada reparo.",
          "Automatizei os avisos ao cliente quando o status do aparelho muda.",
        ],
        whatsappDemo: [
          { from: "client", text: "Como está o conserto do meu celular?" },
          { from: "bot", text: "Já tenho o diagnóstico: troca de tela, R$ 900" },
          { from: "client", text: "Pode seguir" },
          { from: "bot", text: "Orçamento aprovado ✅ Aviso assim que estiver pronto." },
        ],
      },
      {
        name: "Nexus Finance",
        category: "Gestão financeira · PMEs",
        status: "Em breve",
        description:
          "Administração financeira para pequenas e médias empresas: receitas, despesas, fluxo de caixa e indicadores para decidir com dados reais, não no achismo.",
        longDescription:
          "Centraliza o controle econômico do negócio: contas a receber e a pagar, fechamento de caixa, conciliação e projeções, com um painel executivo pensado para decisões rápidas.",
        highlights: ["Fluxo de caixa e indicadores", "Contas a receber e a pagar", "Fechamento e conciliação de caixa", "Painel executivo com projeções"],
        process: [
          "Mapeamos como o negócio controla hoje suas receitas, despesas e caixa.",
          "Desenhamos o fluxo de contas a receber e a pagar com status claros.",
          "Construímos o painel executivo com indicadores e comparativos mensais.",
          "Adicionamos projeções para antecipar o fluxo de caixa dos próximos meses.",
        ],
        whatsappDemo: [
          { from: "bot", text: "📊 Resumo do mês: receitas R$ 124.000 · despesas R$ 89.000" },
          { from: "bot", text: "3 pagamentos a fornecedores vencem essa semana" },
          { from: "client", text: "Quais são os mais urgentes?" },
          { from: "bot", text: "Já te mando o detalhe com datas e valores." },
        ],
      },
    ],
  },
  nexusWebs: {
    badge: "Projeto de cliente",
    items: [
      {
        name: "Yasí Travel",
        category: "Transporte · Tríplice Fronteira",
        status: "Concluído",
        description:
          "Site trilíngue para uma empresa de transporte de Puerto Iguazú: serviços, passeios e um montador de pacotes, com cada pedido direto no WhatsApp e a mensagem já escrita.",
        longDescription:
          "Redesenho completo do site de uma empresa de transporte de Puerto Iguazú, por onde passam passageiros da Argentina, do Brasil e do Paraguai. Refizemos em Next.js com uma URL por idioma para o Google encontrar as três versões, e cada serviço, passeio ou pacote termina no WhatsApp com o pedido já montado.",
        highlights: ["Pedido pelo WhatsApp com a mensagem já escrita", "Montador de pacotes de passeios", "Uma URL por idioma: ES / PT / EN", "100% otimizado para celular"],
        process: [
          "Auditamos o site anterior e cortamos tudo o que não ajudava a reservar.",
          "Refizemos em Next.js com uma URL por idioma (/, /pt e /en) para o Google indexar as três versões.",
          "Cada serviço e passeio abre o WhatsApp com o pedido já escrito, e adicionamos um montador de pacotes.",
          "Otimizamos as imagens de 15 MB para 3,3 MB para carregar rápido no celular.",
        ],
      },
    ],
  },
  webDemos: {
    badge: "Demo",
    items: [
      {
        name: "CabañasWeb",
        category: "Hospedagem · Cabanas",
        status: "Demo online",
        description:
          "Site de exemplo para cabanas: calendário de reservas, sinal por Mercado Pago ou transferência, botão de WhatsApp e pensado para aparecer no Google.",
        longDescription:
          "Demo de um site para cabanas e hospedagens da região. Reúne o que mais ajuda a vender: calendário, reservas, cobrança de sinal e contato direto pelo WhatsApp. Se você se interessar, criamos um sob medida com suas fotos, seu logo e as funções que escolher.",
        highlights: ["Calendário e reservas online", "Sinal por Mercado Pago ou transferência", "Botão de WhatsApp", "Pensado para aparecer no Google"],
        process: [
          "Levantamos o que uma cabana precisa para receber mais reservas.",
          "Escolhemos as funções de reservas e pagamentos mais úteis, sem complicação.",
          "Desenhamos a página com as cores do logo da marca.",
          "Deixamos a demo online para adaptá-la a cada cabana com suas fotos e dados.",
        ],
      },
    ],
  },
  projectModal: {
    includes: "O que inclui",
    howWeBuilt: "Como construímos",
    viewLive: "Ver site no ar",
    wantOne: "Quero um assim",
    whatsappMessage: (name) => `Olá! Vi o projeto "${name}" no site da NEXUS Dev e quero algo parecido para o meu negócio.`,
    whatsappDemoLabel: "Assim o seu cliente vê",
    whatsappDemoOnline: "online",
    close: "Fechar",
    prev: "Imagem anterior",
    next: "Próxima imagem",
    screenshot: (name, n) => `${name} — captura ${n}`,
  },
  process: {
    tag: "Como trabalhamos",
    heading: "Da ideia ao sistema, *em dias*, não em meses",
    subtitle: "Um processo claro, sem surpresas. Você sabe o que é feito, quando e a que custo desde a primeira mensagem.",
    steps: [
      { title: "Diagnóstico digital", text: "Analisamos juntos o seu negócio e definimos o que digitalizar ou automatizar primeiro para gerar o maior impacto." },
      { title: "Proposta concreta", text: "Enviamos um orçamento detalhado: o que inclui, quanto tempo leva e quanto custa. Preço fixo, sem surpresas no final." },
      { title: "Construção e automação", text: "Desenvolvemos o sistema e configuramos as automações. Você acompanha o progresso em tempo real e pode pedir alterações." },
      { title: "Entrega e suporte", text: "Publicamos o sistema, treinamos você para usá-lo e seguimos disponíveis para ajustes. Seu negócio funciona sozinho." },
    ],
  },
  techstack: {
    tag: "Stack tecnológico",
    heading: "Ferramentas escolhidas por confiabilidade, não por moda",
  },
  about: {
    tag: "Quem está por trás",
    heading: "Uma pessoa, *um compromisso direto* com cada projeto",
    role: "Fundador e desenvolvedor full stack",
    bio1:
      "Moro em Wanda, Misiones, bem na Tríplice Fronteira, e me especializo em construir soluções digitais reais para negócios locais e regionais: sites, sistemas de gestão, aplicativos móveis e automações com IA.",
    bio2:
      "O que diferencia a NEXUS Dev é que eu não entrego apenas um sistema: automatizo os processos do cliente com bots de WhatsApp, fluxos com n8n e lembretes que funcionam sozinhos 24 horas por dia. Seu negócio não para, nem quando você para.",
    pillars: [
      { title: "Sob medida, não genérico", text: "Cada sistema é construído em volta de como seu negócio realmente funciona, não o contrário." },
      { title: "Automação de verdade", text: "WhatsApp e IA conectados à sua operação diária: reservas, cobranças, avisos e relatórios sem intervenção manual." },
      { title: "Suporte próximo", text: "Contato direto com quem desenvolve o sistema. Sem tickets perdidos nem intermediários." },
    ],
  },
  faq: {
    tag: "Perguntas frequentes",
    heading: "Antes que você *pergunte*",
    subtitle: "O que quase todo mundo quer saber antes de começar.",
    cta: "Outra dúvida? Fale conosco",
    items: [
      { q: "Quanto tempo leva um sistema sob medida?", a: "Depende do escopo, mas a maioria dos projetos pequenos e médios (gestão de um único negócio, automação de WhatsApp) fica pronta entre 1 e 3 semanas. Você recebe um prazo concreto na proposta, antes de começar." },
      { q: "Preciso entender de sistemas para usar?", a: "Não. Tudo é pensado para o dono do negócio, não para um técnico. Também treinamos você na entrega e seguimos disponíveis para dúvidas." },
      { q: "E se eu precisar de uma mudança depois da entrega?", a: "É normal, nenhum negócio fica parado no tempo. Seguimos disponíveis para ajustes e novas funções: cada mudança é orçada separadamente, sem letras miúdas." },
      { q: "Como funciona o pagamento?", a: "Trabalhamos com um sinal para começar e o restante na entrega. Para sistemas maiores, dividimos em etapas." },
      { q: "Vocês só atendem negócios em Misiones?", a: "Não, trabalhamos remotamente para toda a Argentina, Brasil e Paraguai. A Tríplice Fronteira é nossa base, mas o desenvolvimento funciona para qualquer negócio do país." },
    ],
  },
  contact: {
    tag: "Vamos falar sobre o seu negócio",
    headingPrefix: "Conte o que o seu",
    headingSuffix: "precisa",
    businessWords: ["quiosque", "lava-rápido", "consultório", "comércio", "negócio"],
    subtitle: "Respondemos pelo WhatsApp no mesmo dia. Sem compromisso, sem letras miúdas.",
    whatsappLabel: "WhatsApp direto",
    whatsappHint: "O jeito mais rápido",
    emailLabel: "Email",
    stepsTitle: "O que acontece depois",
    steps: ["Você conta o que precisa", "Respondemos no mesmo dia", "Você recebe uma proposta com preço fixo"],
    formTitle: "Ou deixe uma mensagem",
    formName: "Nome",
    formNamePlaceholder: "Seu nome",
    formBusiness: "Negócio",
    formBusinessPlaceholder: "Nome do seu negócio",
    formContact: "Email ou WhatsApp",
    formContactPlaceholder: "Onde podemos te contatar",
    formMessage: "Conte sobre o seu negócio",
    formMessagePlaceholder: "Que tipo de negócio você tem e o que gostaria de automatizar",
    formSubmit: "Enviar mensagem",
    formSending: "Enviando…",
    formWhatsapp: "Enviar pelo WhatsApp",
    successTitle: "Mensagem enviada",
    successText: "Obrigado por escrever. Responderemos em breve.",
    errorText: "Não conseguimos enviar a mensagem. Tente novamente ou envie pelo WhatsApp.",
    whatsappFormMessage: ({ name, business, message }) =>
      `Olá NEXUS Dev!${name ? ` Sou ${name}${business ? ` (${business})` : ""}.` : ""} ${message}`,
  },
  footer: {
    tagline: "Sistemas inteligentes para negócios que crescem.",
    navTitle: "Navegação",
    contactTitle: "Contato",
    rights: "Todos os direitos reservados.",
    madeBy: "Projetado e desenvolvido por Tobias Britez",
    backToTop: "Voltar ao topo",
  },
};
