import type { SegmentId } from '@/site/types';

/**
 * Pacotes de conteúdo por segmento.
 *
 * Servem para que uma demonstração fique coerente em segundos, sem IA.
 * Os marcadores {name} e {city} são substituídos pelos dados do cliente.
 */

export interface RawOffer {
  title: string;
  description: string;
  price: string;
  icon: string;
}

export interface RawMenuGroup {
  title: string;
  items: { name: string; description: string; price: string }[];
}

export interface ContentPack {
  tagline: string;
  description: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pill: string;
  };
  about: {
    title: string;
    text: string;
    textSecondary: string;
    quote: string;
  };
  offersIntro: { title: string; description: string };
  features: { title: string; description: string; icon: string }[];
  offers: RawOffer[];
  menu: RawMenuGroup[];
  team: { name: string; role: string; bio: string }[];
  testimonials: { name: string; role: string; text: string }[];
  faq: { question: string; answer: string }[];
  stats: { value: string; label: string }[];
  hours: { label: string; value: string }[];
  galleryAlts: string[];
  ctaTitle: string;
  ctaDescription: string;
  keywords: string[];
}

export const CONTENT_PACKS: Record<SegmentId, ContentPack> = {
  restaurant: {
    tagline: 'Cozinha de verdade, feita todos os dias',
    description:
      'O {name} nasceu do gosto por receber bem. Trabalhamos com ingredientes frescos, receitas de família e um ambiente pensado para quem quer comer bem sem pressa, em {city}.',
    hero: {
      eyebrow: 'Restaurante em {city}',
      title: 'Sabor que faz você voltar',
      subtitle:
        'Pratos preparados na hora, ambiente acolhedor e um atendimento que trata cada mesa como se fosse a primeira. Reserve a sua.',
      pill: 'Reservas abertas',
    },
    about: {
      title: 'A casa por trás dos pratos',
      text: 'O {name} começou pequeno, com poucas mesas e uma ideia simples: servir comida honesta. Hoje somos referência em {city}, mas a cozinha continua a mesma — tudo feito no dia, do jeito certo.',
      textSecondary:
        'Nossa equipe seleciona fornecedores locais, prepara os molhos do zero e monta o cardápio conforme a estação. Nada congelado, nada apressado.',
      quote: 'Comida boa não tem atalho. Tem tempo, técnica e cuidado.',
    },
    offersIntro: {
      title: 'Os favoritos da casa',
      description: 'Uma amostra do que sai da nossa cozinha todos os dias.',
    },
    features: [
      { title: 'Ingredientes frescos', description: 'Compras diárias com produtores da região.', icon: 'leaf' },
      { title: 'Receitas autorais', description: 'Pratos desenvolvidos pela nossa cozinha.', icon: 'chefHat' },
      { title: 'Ambiente acolhedor', description: 'Espaço pensado para almoços e jantares tranquilos.', icon: 'wine' },
      { title: 'Reserva fácil', description: 'Garanta sua mesa pelo WhatsApp em um minuto.', icon: 'calendar' },
    ],
    offers: [
      { title: 'Massas artesanais', description: 'Massa fresca feita na casa, com molhos de longa cocção.', price: 'A partir de R$ 48', icon: 'utensils' },
      { title: 'Carnes na brasa', description: 'Cortes selecionados, grelhados no ponto que você pedir.', price: 'A partir de R$ 72', icon: 'flame' },
      { title: 'Menu executivo', description: 'Entrada, prato principal e sobremesa no almoço.', price: 'R$ 54', icon: 'clock' },
      { title: 'Carta de vinhos', description: 'Rótulos nacionais e importados escolhidos a dedo.', price: 'A partir de R$ 89', icon: 'wine' },
      { title: 'Sobremesas da casa', description: 'Doces preparados diariamente pela confeitaria.', price: 'A partir de R$ 24', icon: 'coffee' },
      { title: 'Eventos e confraternizações', description: 'Espaço reservado para grupos e comemorações.', price: 'Sob consulta', icon: 'users' },
    ],
    menu: [
      {
        title: 'Entradas',
        items: [
          { name: 'Bruschetta da casa', description: 'Pão artesanal, tomate confitado e manjericão fresco.', price: 'R$ 32' },
          { name: 'Tábua de frios', description: 'Seleção de queijos, embutidos e geleia da estação.', price: 'R$ 68' },
          { name: 'Sopa do dia', description: 'Preparada com legumes frescos do mercado.', price: 'R$ 28' },
        ],
      },
      {
        title: 'Pratos principais',
        items: [
          { name: 'Fettuccine ao funghi', description: 'Massa fresca, cogumelos salteados e creme de parmesão.', price: 'R$ 62' },
          { name: 'Risoto de limão siciliano', description: 'Arroz arbóreo, raspas de limão e camarão grelhado.', price: 'R$ 78' },
          { name: 'Ancho grelhado', description: 'Corte de 300g com batatas rústicas e manteiga de ervas.', price: 'R$ 94' },
          { name: 'Frango caipira ao forno', description: 'Assado lentamente com legumes e arroz de alho.', price: 'R$ 58' },
        ],
      },
      {
        title: 'Sobremesas',
        items: [
          { name: 'Tiramisu', description: 'Receita clássica com café coado na hora.', price: 'R$ 29' },
          { name: 'Petit gateau', description: 'Bolo quente de chocolate com sorvete de creme.', price: 'R$ 32' },
        ],
      },
      {
        title: 'Bebidas',
        items: [
          { name: 'Taça de vinho', description: 'Tinto ou branco, consulte os rótulos do dia.', price: 'R$ 26' },
          { name: 'Drinks autorais', description: 'Criações do nosso bar com destilados selecionados.', price: 'R$ 34' },
        ],
      },
    ],
    team: [
      { name: 'Marcos Almeida', role: 'Chef executivo', bio: 'Comanda a cozinha e assina o cardápio da casa.' },
      { name: 'Renata Lopes', role: 'Confeiteira', bio: 'Responsável por todas as sobremesas do menu.' },
      { name: 'Paulo Serra', role: 'Maître', bio: 'Cuida do salão e da experiência de cada mesa.' },
    ],
    testimonials: [
      { name: 'Camila Ferreira', role: 'Cliente', text: 'Fomos jantar sem reserva e mesmo cheio o atendimento foi impecável. A massa é outro nível.' },
      { name: 'Rodrigo Martins', role: 'Cliente', text: 'Melhor almoço executivo de {city}. Comida bem servida, rápida e com sabor de comida caseira.' },
      { name: 'Ana Paula Souza', role: 'Cliente', text: 'Comemoramos aniversário de casamento aqui. Ambiente lindo e a equipe cuidou de cada detalhe.' },
    ],
    faq: [
      { question: 'Precisa reservar mesa?', answer: 'Nos fins de semana recomendamos reservar. E rápido: chame no WhatsApp e confirmamos na hora.' },
      { question: 'Tem opções vegetarianas?', answer: 'Sim. Temos entradas, massas e pratos principais sem proteína animal.' },
      { question: 'Vocês atendem grupos grandes?', answer: 'Atendemos. Temos espaço reservado para confraternizações, com menu fechado sob consulta.' },
      { question: 'Tem estacionamento?', answer: 'Sim, temos estacionamento próprio para os clientes da casa.' },
      { question: 'Fazem delivery?', answer: 'Trabalhamos com retirada e entrega na região. Consulte o cardápio disponível pelo WhatsApp.' },
    ],
    stats: [
      { value: '12 anos', label: 'Servindo {city}' },
      { value: '4,9', label: 'Avaliação dos clientes' },
      { value: '60+', label: 'Pratos no cardápio' },
      { value: '90', label: 'Lugares no salão' },
    ],
    hours: [
      { label: 'Ter a Sex', value: '11h30 as 15h e 18h30 as 23h' },
      { label: 'Sábado', value: '11h30 as 23h30' },
      { label: 'Domingo', value: '11h30 as 16h' },
    ],
    galleryAlts: [
      'Prato principal servido na mesa',
      'Salão do restaurante',
      'Detalhe da cozinha',
      'Sobremesa da casa',
      'Taça de vinho servida',
      'Mesa preparada para o jantar',
    ],
    ctaTitle: 'Reserve sua mesa no {name}',
    ctaDescription: 'Chame no WhatsApp e garanta seu horário. Respondemos rápido.',
    keywords: ['restaurante', 'restaurante em {city}', 'jantar', 'almoço', 'reserva'],
  },

  clinic: {
    tagline: 'Cuidado próximo, diagnóstico preciso',
    description:
      'A {name} reúne profissionais experientes em um ambiente preparado para acolher. Atendemos em {city} com foco em escuta, clareza no diagnóstico e acompanhamento de verdade.',
    hero: {
      eyebrow: 'Clínica em {city}',
      title: 'Saúde com atenção de verdade',
      subtitle:
        'Consultas sem correria, exames com laudo claro e uma equipe que explica cada etapa do tratamento. Agende pelo WhatsApp.',
      pill: 'Atendimento humanizado',
    },
    about: {
      title: 'Uma clínica construída para acolher',
      text: 'A {name} foi criada para resolver um problema comum: consultas apressadas. Aqui o tempo de atendimento e maior, a conversa e clara e o paciente sai entendendo o próprio tratamento.',
      textSecondary:
        'Nossa estrutura em {city} conta com consultórios equipados, protocolos rigorosos de biossegurança e prontuário digital para acompanhar sua evolução.',
      quote: 'Tratar bem é, antes de tudo, escutar com atenção.',
    },
    offersIntro: {
      title: 'Especialidades atendidas',
      description: 'Equipe multidisciplinar para cuidar de você em cada fase.',
    },
    features: [
      { title: 'Equipe especializada', description: 'Profissionais com registro ativo e formação continua.', icon: 'stethoscope' },
      { title: 'Agendamento rápido', description: 'Marque sua consulta pelo WhatsApp em poucos minutos.', icon: 'calendar' },
      { title: 'Ambiente seguro', description: 'Protocolos rigorosos de higiene e biossegurança.', icon: 'shieldCheck' },
      { title: 'Acompanhamento continuo', description: 'Retornos e orientação após o atendimento.', icon: 'heartPulse' },
    ],
    offers: [
      { title: 'Clínica geral', description: 'Avaliação completa, check-up e encaminhamentos.', price: 'Consulte valores', icon: 'stethoscope' },
      { title: 'Cardiologia', description: 'Consulta, eletrocardiograma e acompanhamento.', price: 'Consulte valores', icon: 'heartPulse' },
      { title: 'Pediatria', description: 'Acompanhamento do crescimento e consultas de rotina.', price: 'Consulte valores', icon: 'baby' },
      { title: 'Dermatologia', description: 'Diagnóstico de pele, cabelo e unhas.', price: 'Consulte valores', icon: 'smile' },
      { title: 'Nutrição', description: 'Plano alimentar individual e reeducação alimentar.', price: 'Consulte valores', icon: 'leaf' },
      { title: 'Exames laboratoriais', description: 'Coleta no local com resultado digital.', price: 'Consulte valores', icon: 'syringe' },
    ],
    menu: [],
    team: [
      { name: 'Dra. Helena Duarte', role: 'Clínica geral', bio: 'Atende adultos com foco em prevenção e check-up.' },
      { name: 'Dr. Felipe Ramos', role: 'Cardiologista', bio: 'Especialista em diagnóstico e acompanhamento cardiovascular.' },
      { name: 'Dra. Bianca Moraes', role: 'Pediatra', bio: 'Acompanha o desenvolvimento infantil desde o nascimento.' },
    ],
    testimonials: [
      { name: 'Juliana Castro', role: 'Paciente', text: 'Primeira vez que sai de uma consulta entendendo exatamente o que eu tenho e o que preciso fazer.' },
      { name: 'Antonio Ribeiro', role: 'Paciente', text: 'Marquei pelo WhatsApp e fui atendido no mesmo dia. Estrutura impecável e equipe muito atenciosa.' },
      { name: 'Marcia Nogueira', role: 'Paciente', text: 'Levo meus filhos ha dois anos. A pediatra tem uma paciência enorme com as crianças.' },
    ],
    faq: [
      { question: 'Vocês atendem convênios?', answer: 'Atendemos os principais convênios da região e também particular. Consulte a lista atualizada pelo WhatsApp.' },
      { question: 'Como faco para agendar?', answer: 'Pelo WhatsApp ou telefone. Confirmamos horário e enviamos as orientações de preparo, quando necessário.' },
      { question: 'Preciso levar exames anteriores?', answer: 'Sim, sempre que possível. Exames anteriores ajudam o profissional a acompanhar sua evolução.' },
      { question: 'Quanto tempo dura a consulta?', answer: 'Nossas consultas tem tempo ampliado para que você não saia com dúvidas.' },
      { question: 'Tem atendimento no mesmo dia?', answer: 'Reservamos horários diários para encaixes. Consulte a disponibilidade.' },
    ],
    stats: [
      { value: '15 anos', label: 'De atuação em {city}' },
      { value: '12', label: 'Especialidades' },
      { value: '20 mil+', label: 'Atendimentos realizados' },
      { value: '4,9', label: 'Satisfação dos pacientes' },
    ],
    hours: [
      { label: 'Seg a Sex', value: '08h as 19h' },
      { label: 'Sábado', value: '08h as 12h' },
    ],
    galleryAlts: [
      'Recepção da clínica',
      'Consultório equipado',
      'Sala de exames',
      'Equipe de atendimento',
      'Sala de espera',
      'Detalhe da estrutura',
    ],
    ctaTitle: 'Agende sua consulta na {name}',
    ctaDescription: 'Fale com nossa recepção e escolha o melhor horário para você.',
    keywords: ['clínica', 'clínica em {city}', 'consulta médica', 'agendamento', 'saúde'],
  },

  services: {
    tagline: 'Serviço bem feito, prazo cumprido',
    description:
      'A {name} atende {city} e região com equipe própria, orçamento transparente e garantia no serviço. Do diagnóstico a entrega, você acompanha cada etapa.',
    hero: {
      eyebrow: 'Atendemos {city} e região',
      title: 'Resolvemos com rapidez e garantia',
      subtitle:
        'Orçamento sem compromisso, equipe treinada e prazo combinado que a gente cumpre. Chame no WhatsApp e receba sua proposta hoje.',
      pill: 'Orçamento gratuito',
    },
    about: {
      title: 'Quem está por trás do serviço',
      text: 'A {name} começou com um profissional e uma van. Hoje somos uma equipe que atende {city} inteira, mas mantemos o mesmo compromisso: fazer certo da primeira vez.',
      textSecondary:
        'Trabalhamos com material de qualidade, equipe registrada e garantia formal em todo serviço executado. Sem surpresa no valor final.',
      quote: 'Preço justo é o que combinamos antes de começar — e não muda no fim.',
    },
    offersIntro: {
      title: 'Nossos serviços',
      description: 'Soluções completas para residencias, comércios e condomínios.',
    },
    features: [
      { title: 'Orçamento sem custo', description: 'Avaliamos e enviamos a proposta sem compromisso.', icon: 'handshake' },
      { title: 'Equipe própria', description: 'Profissionais treinados, uniformizados e identificados.', icon: 'users' },
      { title: 'Garantia no serviço', description: 'Todo trabalho executado tem garantia formal.', icon: 'shieldCheck' },
      { title: 'Prazo cumprido', description: 'Data combinada e data entregue.', icon: 'clock' },
    ],
    offers: [
      { title: 'Instalação completa', description: 'Projeto, material e execução com equipe própria.', price: 'Sob orçamento', icon: 'wrench' },
      { title: 'Manutenção preventiva', description: 'Planos periódicos para evitar problemas maiores.', price: 'A partir de R$ 180', icon: 'settings' },
      { title: 'Reparos emergenciais', description: 'Atendimento rápido para urgências do dia a dia.', price: 'Sob orçamento', icon: 'zap' },
      { title: 'Reformas', description: 'Execução completa com acompanhamento de obra.', price: 'Sob orçamento', icon: 'hammer' },
      { title: 'Contrato para empresas', description: 'Atendimento recorrente para comércios e condomínios.', price: 'Sob consulta', icon: 'briefcase' },
      { title: 'Vistoria técnica', description: 'Laudo com diagnóstico e recomendações.', price: 'A partir de R$ 250', icon: 'eye' },
    ],
    menu: [],
    team: [
      { name: 'Carlos Menezes', role: 'Responsável técnico', bio: 'Coordena as equipes e assina os laudos.' },
      { name: 'Diego Farias', role: 'Técnico senior', bio: 'Atua nas instalações e reparos complexos.' },
      { name: 'Luana Prado', role: 'Atendimento', bio: 'Cuida dos orçamentos e do agendamento das visitas.' },
    ],
    testimonials: [
      { name: 'Fernanda Dias', role: 'Cliente', text: 'Chamei pela manha e no mesmo dia estavam aqui. Resolveram rápido e cobraram o que foi combinado.' },
      { name: 'Sergio Barbosa', role: 'Síndico', text: 'Atendem nosso condomínio ha três anos. Nunca tivemos problema de prazo.' },
      { name: 'Patricia Lemos', role: 'Cliente', text: 'Orçamento detalhado, sem enrolação. Fizeram o serviço limpo e ainda deram garantia por escrito.' },
    ],
    faq: [
      { question: 'O orçamento é cobrado?', answer: 'Não. Avaliamos e enviamos a proposta sem custo e sem compromisso.' },
      { question: 'Qual a região de atendimento?', answer: 'Atendemos {city} e cidades vizinhas. Consulte a disponibilidade para sua região.' },
      { question: 'Vocês dao garantia?', answer: 'Sim. Todo serviço executado tem garantia formal, informada na proposta.' },
      { question: 'Em quanto tempo conseguem atender?', answer: 'Para urgências, normalmente no mesmo dia. Para serviços programados, agendamos a melhor data.' },
      { question: 'Quais formas de pagamento?', answer: 'Aceitamos PIX, cartão e parcelamento conforme o valor do serviço.' },
    ],
    stats: [
      { value: '10 anos', label: 'De mercado' },
      { value: '2.500+', label: 'Serviços entregues' },
      { value: '24h', label: 'Para responder' },
      { value: '4,8', label: 'Nota dos clientes' },
    ],
    hours: [
      { label: 'Seg a Sex', value: '08h as 18h' },
      { label: 'Sábado', value: '08h as 12h' },
    ],
    galleryAlts: [
      'Equipe em atendimento',
      'Serviço finalizado',
      'Detalhe da execução',
      'Equipamentos utilizados',
      'Antes e depois',
      'Veículo da equipe',
    ],
    ctaTitle: 'Peca seu orçamento agora',
    ctaDescription: 'Mande uma mensagem com o que você precisa. Respondemos no mesmo dia.',
    keywords: ['serviços', 'assistência em {city}', 'orçamento', 'manutenção'],
  },

  store: {
    tagline: 'Produtos selecionados, atendimento de verdade',
    description:
      'A {name} é uma loja de {city} que seleciona cada produto com cuidado. Você encontra novidades toda semana e um atendimento que entende do que vende.',
    hero: {
      eyebrow: 'Loja em {city}',
      title: 'Uma seleção que você não acha em qualquer lugar',
      subtitle:
        'Novidades toda semana, atendimento personalizado pelo WhatsApp e entrega para toda a região.',
      pill: 'Novidades da semana',
    },
    about: {
      title: 'Mais que uma loja',
      text: 'A {name} nasceu da vontade de oferecer em {city} produtos que a gente mesmo usaria. Escolhemos fornecedor por fornecedor e testamos antes de colocar na prateleira.',
      textSecondary:
        'Nosso time conhece cada item da loja e ajuda você a escolher o que realmente faz sentido — sem empurrar venda.',
      quote: 'Vender bem é ajudar o cliente a levar o produto certo.',
    },
    offersIntro: {
      title: 'Destaques da loja',
      description: 'Os produtos que mais saem e as novidades da temporada.',
    },
    features: [
      { title: 'Curadoria própria', description: 'Cada produto e escolhido e testado pela equipe.', icon: 'sparkles' },
      { title: 'Entrega na região', description: 'Enviamos para {city} e cidades vizinhas.', icon: 'truck' },
      { title: 'Atendimento por WhatsApp', description: 'Tire dúvidas e feche o pedido por mensagem.', icon: 'message' },
      { title: 'Troca facilitada', description: 'Processo simples de troca dentro do prazo.', icon: 'shieldCheck' },
    ],
    offers: [
      { title: 'Lançamentos', description: 'As novidades que acabaram de chegar na loja.', price: 'A partir de R$ 89', icon: 'sparkles' },
      { title: 'Mais vendidos', description: 'Os produtos preferidos dos nossos clientes.', price: 'A partir de R$ 129', icon: 'trendingUp' },
      { title: 'Linha premium', description: 'Seleção especial para quem busca o melhor acabamento.', price: 'A partir de R$ 349', icon: 'award' },
      { title: 'Presentes', description: 'Kits prontos com embalagem especial.', price: 'A partir de R$ 79', icon: 'gift' },
      { title: 'Promoções da semana', description: 'Itens selecionados com desconto por tempo limitado.', price: 'Até 40% off', icon: 'tag' },
      { title: 'Encomendas', description: 'Não achou? Conseguimos para você sob encomenda.', price: 'Sob consulta', icon: 'package' },
    ],
    menu: [],
    team: [
      { name: 'Vanessa Coelho', role: 'Compradora', bio: 'Responsável pela curadoria dos produtos da loja.' },
      { name: 'Thiago Moura', role: 'Atendimento', bio: 'Cuida do atendimento no balcão e no WhatsApp.' },
      { name: 'Larissa Pinto', role: 'Vitrine', bio: 'Monta a vitrine e organiza os lançamentos.' },
    ],
    testimonials: [
      { name: 'Bruna Carvalho', role: 'Cliente', text: 'Comprei pelo WhatsApp e recebi no dia seguinte. Produto exatamente como nas fotos.' },
      { name: 'Eduardo Nunes', role: 'Cliente', text: 'Atendimento que realmente conhece o produto. Me ajudaram a escolher e acertei em cheio.' },
      { name: 'Silvia Rocha', role: 'Cliente', text: 'A loja mais bem cuidada de {city}. Sempre encontro alguma novidade boa.' },
    ],
    faq: [
      { question: 'Vocês entregam?', answer: 'Sim. Entregamos em {city} e região. Consulte prazo e valor pelo WhatsApp.' },
      { question: 'Posso comprar pelo WhatsApp?', answer: 'Pode. Mandamos fotos, tiramos dúvidas e enviamos o link de pagamento.' },
      { question: 'Como funciona a troca?', answer: 'Trocas em até 7 dias, com nota fiscal e produto sem uso.' },
      { question: 'Quais formas de pagamento?', answer: 'PIX, dinheiro, débito e crédito parcelado.' },
      { question: 'Tem loja física?', answer: 'Sim, você pode nos visitar no endereço indicado nesta página.' },
    ],
    stats: [
      { value: '8 anos', label: 'Em {city}' },
      { value: '1.200+', label: 'Produtos disponíveis' },
      { value: '48h', label: 'Prazo médio de entrega' },
      { value: '4,9', label: 'Avaliação dos clientes' },
    ],
    hours: [
      { label: 'Seg a Sex', value: '09h as 19h' },
      { label: 'Sábado', value: '09h as 14h' },
    ],
    galleryAlts: [
      'Vitrine da loja',
      'Produto em destaque',
      'Interior da loja',
      'Novidades da semana',
      'Embalagem de presente',
      'Detalhe do produto',
    ],
    ctaTitle: 'Fale com a {name}',
    ctaDescription: 'Chame no WhatsApp e veja as novidades disponíveis hoje.',
    keywords: ['loja', 'loja em {city}', 'comprar', 'entrega'],
  },

  corporate: {
    tagline: 'Soluções que sustentam o seu crescimento',
    description:
      'A {name} atua com processos estruturados, equipe técnica e foco em resultado mensurável. Atendemos empresas de {city} e de todo o país.',
    hero: {
      eyebrow: 'Sobre a empresa',
      title: 'Estrutura e método para crescer com segurança',
      subtitle:
        'Unimos equipe técnica, processos claros e acompanhamento constante para entregar resultado — não promessa.',
      pill: 'Atendimento corporativo',
    },
    about: {
      title: 'Uma empresa construída sobre método',
      text: 'A {name} atua desde a sua fundação com um princípio simples: processo bem definido gera resultado previsível. Por isso documentamos cada etapa e medimos o que entregamos.',
      textSecondary:
        'Nossa equipe reúne profissionais de diferentes áreas, o que permite atender desde demandas pontuais até projetos de longo prazo com governança completa.',
      quote: 'Resultado consistente vem de processo, não de sorte.',
    },
    offersIntro: {
      title: 'Nossas soluções',
      description: 'Serviços desenhados para diferentes estágios da sua operação.',
    },
    features: [
      { title: 'Metodologia própria', description: 'Processos documentados e auditáveis.', icon: 'target' },
      { title: 'Equipe multidisciplinar', description: 'Especialistas de diferentes áreas no mesmo projeto.', icon: 'users' },
      { title: 'Relatórios periódicos', description: 'Você acompanha indicadores reais, não achismo.', icon: 'chart' },
      { title: 'Conformidade', description: 'Operação alinhada as normas do setor.', icon: 'shieldCheck' },
    ],
    offers: [
      { title: 'Consultoria estratégica', description: 'Diagnóstico, plano de ação e acompanhamento.', price: 'Sob proposta', icon: 'target' },
      { title: 'Gestão de projetos', description: 'Planejamento, execução e controle com governança.', price: 'Sob proposta', icon: 'briefcase' },
      { title: 'Otimização de processos', description: 'Mapeamento e redesenho para reduzir custo.', price: 'Sob proposta', icon: 'settings' },
      { title: 'Treinamento corporativo', description: 'Capacitação das equipes com material próprio.', price: 'Sob proposta', icon: 'lightbulb' },
      { title: 'Suporte continuado', description: 'Contrato de acompanhamento mensal.', price: 'Sob proposta', icon: 'handshake' },
      { title: 'Análise de dados', description: 'Indicadores e painéis para decisão.', price: 'Sob proposta', icon: 'chart' },
    ],
    menu: [],
    team: [
      { name: 'Roberto Aguiar', role: 'Diretor executivo', bio: 'Responsável pela estratégia e relacionamento institucional.' },
      { name: 'Claudia Bastos', role: 'Gerente de operações', bio: 'Coordena a execução dos projetos e a qualidade da entrega.' },
      { name: 'Marcelo Tavares', role: 'Especialista técnico', bio: 'Lidera as análises técnicas e a área de dados.' },
    ],
    testimonials: [
      { name: 'Indústria Vale Norte', role: 'Cliente corporativo', text: 'Reduzimos custo operacional em 18% no primeiro semestre de trabalho conjunto.' },
      { name: 'Grupo Andrade', role: 'Cliente corporativo', text: 'Processo claro, relatório no prazo e equipe que entende do nosso setor.' },
      { name: 'Cooperativa Sul', role: 'Cliente corporativo', text: 'A consultoria organizou áreas que estavam sem processo definido ha anos.' },
    ],
    faq: [
      { question: 'Como funciona o primeiro contato?', answer: 'Agendamos uma conversa de diagnóstico para entender seu cenário antes de qualquer proposta.' },
      { question: 'Vocês atendem fora de {city}?', answer: 'Sim. Atendemos presencialmente na região e remotamente em todo o país.' },
      { question: 'Qual o prazo médio de um projeto?', answer: 'Varia conforme o escopo. A proposta sempre traz cronograma e marcos definidos.' },
      { question: 'Como e feita a cobrança?', answer: 'Por projeto ou por contrato mensal, conforme o formato acordado.' },
      { question: 'Vocês assinam acordo de confidencialidade?', answer: 'Sim, faz parte do nosso procedimento padrão.' },
    ],
    stats: [
      { value: '20 anos', label: 'De atuação' },
      { value: '180+', label: 'Projetos entregues' },
      { value: '40', label: 'Profissionais na equipe' },
      { value: '96%', label: 'Renovação de contratos' },
    ],
    hours: [{ label: 'Seg a Sex', value: '08h as 18h' }],
    galleryAlts: [
      'Sede da empresa',
      'Equipe em reunião',
      'Ambiente de trabalho',
      'Apresentação de resultados',
      'Detalhe da operação',
      'Time reunido',
    ],
    ctaTitle: 'Vamos conversar sobre o seu projeto',
    ctaDescription: 'Agende uma conversa inicial com nossa equipe comercial.',
    keywords: ['empresa', 'consultoria', 'soluções corporativas', '{city}'],
  },
};

  music: {
    tagline: 'A melhor seleção de gaitas e instrumentos de {city}',
    description:
      'A {name} é referência em {city} para quem leva música a sério. Trabalhamos com as melhores marcas de gaitas, harmônicas e acessórios, atendendo músicos iniciantes e profissionais.',
    hero: {
      eyebrow: 'Instrumentos musicais em {city}',
      title: 'A gaita certa para o seu som',
      subtitle:
        'Do iniciante ao profissional, encontre gaitas, harmônicas e acessórios selecionados por quem entende de música. Atendimento pelo WhatsApp.',
      pill: 'Novos modelos chegando',
    },
    about: {
      title: 'Paixão pela música desde o primeiro acorde',
      text: 'A {name} nasceu da paixão por instrumentos de sopro. Em {city}, reunimos décadas de experiência para ajudar cada músico a encontrar o instrumento ideal — seja a primeira gaita ou uma peça de colecionador.',
      textSecondary:
        'Nossa equipe toca e conhece cada instrumento que vende. Por isso a orientação que você recebe aqui é de músico para músico, sem achismo.',
      quote: 'O instrumento certo não escolhe o músico — o músico descobre o instrumento certo.',
    },
    offersIntro: {
      title: 'Nossos instrumentos em destaque',
      description: 'Uma seleção dos modelos mais procurados e das novidades do catálogo.',
    },
    features: [
      { title: 'Gaitas de qualidade', description: 'Modelos de entrada, intermediários e profissionais.', icon: 'music' },
      { title: 'Atendimento especializado', description: 'Nossa equipe toca e conhece cada produto.', icon: 'headphones' },
      { title: 'Entrega para todo o Brasil', description: 'Enviamos com segurança para qualquer estado.', icon: 'truck' },
      { title: 'Troca facilitada', description: 'Processo simples de troca dentro do prazo.', icon: 'shieldCheck' },
    ],
    offers: [
      { title: 'Gaitas diatônicas', description: 'Modelos de 10 furos para blues, folk e country.', price: 'A partir de R$ 89', icon: 'music' },
      { title: 'Gaitas cromáticas', description: 'Para quem quer todas as notas em um só instrumento.', price: 'A partir de R$ 349', icon: 'music' },
      { title: 'Harmônicas Hohner', description: 'A marca mais clássica do mundo em um só lugar.', price: 'A partir de R$ 129', icon: 'award' },
      { title: 'Acessórios', description: 'Cases, suportes, microfones e cordas para gaita.', price: 'A partir de R$ 29', icon: 'package' },
      { title: 'Kits para iniciantes', description: 'Gaita + estojo + guia de tablatura.', price: 'A partir de R$ 149', icon: 'gift' },
      { title: 'Peças raras e colecionáveis', description: 'Modelos vintage e edições especiais.', price: 'Sob consulta', icon: 'sparkles' },
    ],
    menu: [],
    team: [
      { name: 'Roberto Dias', role: 'Fundador e gaitista', bio: 'Toca há mais de 20 anos e seleciona cada instrumento do estoque.' },
      { name: 'Letícia Campos', role: 'Atendimento', bio: 'Cuida dos pedidos e orienta clientes iniciantes.' },
      { name: 'Hugo Salave', role: 'Técnico em instrumentos', bio: 'Realiza ajustes, manutenção e personalização de gaitas.' },
    ],
    testimonials: [
      { name: 'Anderson Lima', role: 'Músico', text: 'Comprei minha primeira gaita aqui e saí com um instrumento que me colocou no caminho certo. Atendimento de quem entende.' },
      { name: 'Tatiana Melo', role: 'Professora de música', text: 'Indico a {name} para todos os meus alunos. A qualidade dos instrumentos faz diferença real na evolução.' },
      { name: 'Carlos Henrique', role: 'Colecionador', text: 'Encontrei um modelo raro que estava procurando há dois anos. Equipe foi incrível na busca.' },
    ],
    faq: [
      { question: 'Qual gaita indicam para iniciantes?', answer: 'Recomendamos gaitas diatônicas em Dó maior para quem está começando. São versáteis e têm ótimo custo-benefício.' },
      { question: 'Vocês entregam para todo o Brasil?', answer: 'Sim. Embalamos com cuidado e enviamos pelos Correios ou transportadora para qualquer estado.' },
      { question: 'Fazem manutenção em gaitas?', answer: 'Sim. Nossa equipe faz ajuste de palhetas, limpeza profunda e personalização.' },
      { question: 'Posso comprar pelo WhatsApp?', answer: 'Pode. Mande uma mensagem, tiramos suas dúvidas e enviamos o link de pagamento.' },
      { question: 'Quais formas de pagamento?', answer: 'PIX, cartão de crédito parcelado e boleto bancário.' },
    ],
    stats: [
      { value: '15 anos', label: 'Atendendo músicos' },
      { value: '500+', label: 'Modelos em estoque' },
      { value: '4,9', label: 'Avaliação dos clientes' },
      { value: 'Todo o Brasil', label: 'Área de entrega' },
    ],
    hours: [
      { label: 'Seg a Sex', value: '09h as 18h' },
      { label: 'Sábado', value: '09h as 13h' },
    ],
    galleryAlts: [
      'Gaitas expostas na vitrine',
      'Detalhe de harmônica cromática',
      'Interior da loja',
      'Gaitista tocando',
      'Estoque de modelos',
      'Acessórios para gaita',
    ],
    ctaTitle: 'Encontre a gaita ideal na {name}',
    ctaDescription: 'Fale com nossa equipe pelo WhatsApp. Indicamos o modelo certo para o seu nível e estilo.',
    keywords: ['gaita', 'harmônica', 'instrumentos musicais', 'gaita em {city}', 'loja de gaitas'],
  },
};

export function getContentPack(segment: SegmentId): ContentPack {
  return CONTENT_PACKS[segment] ?? CONTENT_PACKS.corporate;
}
