import awsLogoDark from '../assets/AWS_WHT.png'
import awsLogoLight from '../assets/AWS_BLK.png'
import aluraLogo from '../assets/Alura.webp'
import cloudClubLogo from '../assets/CloudClub_Purple.png'
import fiapLogo from '../assets/Fiap-logo-novo-removebg-preview.png'
import rocketseatLogo from '../assets/RocketSeat.png'
import ricardoImg from '../assets/ricardo.png'
import mariaImg from '../assets/Maria.png'
import lucasImg from '../assets/Lucas.jpg'
import allinnyImg from '../assets/Allinny.jpg'
import marcoImg from '../assets/Marco.jpg'
import janineImg from '../assets/janine.jpg'
import joaoImg from '../assets/joao.jpg'
import juliaImg from '../assets/Julia.jpeg'

export const CLUB_LINKS = {
  meetup: 'https://www.meetup.com/aws-cloud-club-at-faculdade-sul-americana/',
  sorteio: 'https://sorteio-student-club.vercel.app/',
  builderCenter: 'https://builder.aws.com/',
  whatsapp: 'https://chat.whatsapp.com/DgJZowP8HH0LmxLgYQT0Pk?mode=gi_t',
  discord: 'https://discord.gg/w7AxM4AbhE',
  linkedin: 'https://www.linkedin.com/company/110336050',
  instagram: 'https://www.instagram.com/cloudclub.go',
  email: 'mailto:cloudclubs.sa@gmail.com',
}

export const SOCIAL_CHANNELS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: 'grupo-cloudclub-go',
    description: 'Avisos em tempo real, vagas, dúvidas técnicas e networking da galera de Goiás.',
    actionLabel: 'Entrar',
    badge: 'Ativo',
    href: CLUB_LINKS.whatsapp,
  },
  {
    id: 'discord',
    label: 'Discord',
    handle: 'cloudclub-go',
    description: 'Canais de estudo, certificações AWS, labs hands-on e troca de projetos.',
    actionLabel: 'Entrar',
    badge: 'Comunidade',
    href: CLUB_LINKS.discord,
  },
  {
    id: 'meetup',
    label: 'Meetup',
    handle: 'aws-cloud-club-go',
    description: 'Agenda oficial de encontros presenciais e transmissões do clube.',
    actionLabel: 'Seguir',
    badge: 'Oficial',
    href: CLUB_LINKS.meetup,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'aws-cloud-club-go',
    description: 'Cobertura dos eventos, palestrantes, parceiros e destaques da comunidade.',
    actionLabel: 'Seguir',
    badge: 'Rede',
    href: CLUB_LINKS.linkedin,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@cloudclub.go',
    description: 'Bastidores dos encontros no Hub Goiás, reels e anúncios de novas edições.',
    actionLabel: 'Seguir',
    badge: 'Social',
    href: CLUB_LINKS.instagram,
  },
]

export const HERO_TOPICS = [
  '#aws-cloud-club',
  '#goias',
  '#student-builders',
  '#presencial-e-online',
  '#gratuito',
]

export const TRENDING_TOPICS = [
  '#aws',
  '#cloud-computing',
  '#goias',
  '#student-builders',
  '#serverless',
  '#devops',
  '#cyberseguranca',
  '#carreira-cloud',
]

export const EVENTS = [
  {
    id: 3,
    edition: 'EDIÇÃO_03',
    status: 'upcoming',
    statusLabel: 'Próximo encontro',
    day: '12',
    month: 'SET',
    year: '2026',
    title: 'AWS Student Club GO #3 | Talks, Coffee Break e Sorteios',
    location: 'Hub Goiás — Goiânia, GO',
    time: '14h às 18h · Presencial',
    price: 'Evento gratuito (Vagas Limitadas)',
    link: 'https://www.sympla.com.br/evento/aws-student-club-go-3-talks-coffee-break-e-sorteios/3558014',
    summary:
      'Uma tarde presencial em Goiânia com talks de profissionais de grandes polos de tecnologia, coffee break, networking e sorteios. Aberto para estudantes e iniciantes.',
    description:
      'O Student Club GO está de volta com mais um encontro presencial em Goiânia. Uma tarde de talks com profissionais que atuam em grandes polos de tecnologia, seguida de coffee break e sorteios. Programação: 14h abertura, 14h15 talk com Arthur representando o PagBank e o CEIA, 15h50 nossa segunda talk, 17h20 encerramento e sorteios (presencial), 17h30 coffee break e networking, 18h fim. Para estudantes e profissionais em início de carreira — não é necessário conhecimento prévio.',
    tags: ['#presencial', '#hub-goias', '#talks', '#sorteios'],
  },
  {
    id: 2,
    edition: 'EDIÇÃO_02',
    status: 'past',
    statusLabel: 'Realizado',
    day: '04',
    month: 'ABR',
    year: '2026',
    title: 'Conhecendo AWS #2',
    location: 'Hub Goiás — Auditório Principal',
    time: '19h às 21h45 · Presencial + transmissão',
    price: 'Evento com vagas limitadas',
    link: 'https://www.sympla.com.br/evento/conhecendo-aws-2-aws-cloud-club/3362325',
    summary:
      'Uma noite de aprendizado sobre serviços AWS, carreira em nuvem, networking e oportunidades para quem quer construir junto com a comunidade.',
    description:
      'Uma noite de aprendizado sobre serviços AWS, carreira em nuvem, networking e oportunidades para quem quer construir junto com a comunidade.',
    tags: ['#hibrido', '#carreira', '#servicos-aws'],
  },
  {
    id: 1,
    edition: 'EDIÇÃO_01',
    status: 'past',
    statusLabel: 'Realizado',
    day: '19',
    month: 'JAN',
    year: '2026',
    title: 'Conhecendo AWS Cloud Club #1',
    location: 'Hub Goiás — Miniauditório (2º andar)',
    time: '19h30 às 22h · Presencial',
    price: 'O encontro que iniciou a nossa história',
    link: 'https://www.sympla.com.br/evento/aws-cloud-club-sa-conhecendo-aws-cloud-club-1/3276397?share_id=copiarlink',
    summary:
      'Nosso primeiro encontro: introdução ao mundo AWS, palestras, networking e muita troca de conhecimento entre estudantes e profissionais.',
    description:
      'Nosso primeiro encontro: introdução ao mundo AWS, palestras, networking e muita troca de conhecimento entre estudantes e profissionais.',
    tags: ['#edicao-01', '#fundamentos', '#networking'],
  },
]

export const JOURNEY_STEPS = [
  {
    number: '01',
    eyebrow: 'comece_aqui',
    title: 'Descubra a nuvem',
    text: 'Conteúdo direto ao ponto para entender AWS, cloud computing e as possibilidades reais de carreira.',
    icon: 'cloud',
    tag: '#fundamentos',
  },
  {
    number: '02',
    eyebrow: 'mao_na_massa',
    title: 'Construa projetos',
    text: 'Workshops, demos ao vivo e desafios práticos para transformar teoria em experiência de portfólio.',
    icon: 'terminal',
    tag: '#hands-on',
  },
  {
    number: '03',
    eyebrow: 'gente_de_verdade',
    title: 'Crie conexões',
    text: 'Conheça estudantes, profissionais e empresas que também acreditam no poder da comunidade.',
    icon: 'users',
    tag: '#networking',
  },
  {
    number: '04',
    eyebrow: 'proximo_nivel',
    title: 'Compartilhe e lidere',
    text: 'Ensine o que aprendeu, participe da organização e ajude o ecossistema de nuvem goiano a crescer.',
    icon: 'spark',
    tag: '#lideranca',
  },
]

export const MANIFESTO_PILLARS = [
  {
    number: '01',
    badge: '100% curiosidade',
    title: 'Aprender',
    text: 'Para quem está dando os primeiros passos em AWS e busca um caminho claro e acolhedor.',
    accent: 'purple',
  },
  {
    number: '02',
    badge: '100% prática',
    title: 'Construir',
    text: 'Para quem aprende melhor abrindo o console, testando arquiteturas e colocando projetos no ar.',
    accent: 'orange',
  },
  {
    number: '03',
    badge: '100% comunidade',
    title: 'Conectar',
    text: 'Para quem acredita que tecnologia evolui mais rápido quando o conhecimento circula livremente.',
    accent: 'mint',
  },
]

export const TEAM_MEMBERS = [
  {
    name: 'Ricardo Neres',
    role: 'Capitão / Líder',
    work: 'CEO e DevOps @ Ya3',
    img: ricardoImg,
    linkedin: 'https://www.linkedin.com/in/9neres/',
    captain: true,
  },
  {
    name: 'Maria Paula',
    role: 'Capitã / Líder',
    work: 'Cybersegurança @ AIC Soluções',
    img: mariaImg,
    linkedin: 'https://www.linkedin.com/in/mariapaulacr',
    captain: true,
  },
  {
    name: 'Pedro Cardoso',
    role: 'Desenvolvimento',
    work: 'Engenheiro de Software @ Decisão Sistemas',
    img: 'https://github.com/Printf-PedroCardoso.png',
    linkedin: 'https://www.linkedin.com/in/printf-pedro-c/',
    captain: false,
  },
  {
    name: 'Jéssica Canuto',
    role: 'Marketing',
    work: 'Analista de Suporte @ JM SISTEMAS, BPO & AUDITORIAS',
    img: 'https://avatars.githubusercontent.com/u/108158611?v=4',
    linkedin: 'https://www.linkedin.com/in/j%C3%A9ssica-canuto-637a7a263/',
    captain: false,
  },
  {
    name: 'Lucas Téofilo',
    role: 'Vice-líder',
    work: 'Desenvolvedor @ IndiceMor',
    img: lucasImg,
    linkedin: 'https://www.linkedin.com/in/lucas-teófilo-monteiro-finotti-941bb0197',
    captain: false,
  },
  {
    name: 'Allinny',
    role: 'Planejamento',
    work: 'Engenheira de Software',
    img: allinnyImg,
    linkedin: 'https://www.linkedin.com/in/alinny-gomes-damascena-070871332',
    captain: false,
  },
  {
    name: 'Marco',
    role: 'Áudio e vídeo',
    work: 'Engenheiro de Software',
    img: marcoImg,
    linkedin: 'https://www.linkedin.com/in/marco-antonio-oliveira-cavaco-9b3b24325',
    captain: false,
  },
  {
    name: 'Janine',
    role: 'Vice-líder',
    work: 'Engenheira de Software',
    img: janineImg,
    linkedin: 'https://www.linkedin.com/in/janine-ferreira-leal-b95339265',
    captain: false,
  },
  {
    name: 'João Silva',
    role: 'Áudio e vídeo',
    work: 'Software Engineer',
    img: joaoImg,
    linkedin: 'https://www.linkedin.com/in/joaoplssilva',
    captain: false,
  },
  {
    name: 'Júlia Almeida',
    role: 'Design',
    work: 'Engenheira de Software',
    img: juliaImg,
    linkedin: null,
    captain: false,
  },
]

export const CERTIFICATES = [
  {
    edition: 'EDIÇÃO_01',
    title: 'Conhecendo AWS Cloud Club #1',
    date: '19 JAN 2026',
    status: 'available',
    href: 'https://drive.google.com/drive/folders/1VoI089mon6JDo6cI0BKNT30Vh2RVYAgw?usp=drive_link',
  },
  {
    edition: 'EDIÇÃO_02',
    title: 'Conhecendo AWS #2',
    date: '04 ABR 2026',
    status: 'available',
    href: 'https://drive.google.com/drive/folders/14SOI66NCVs5CLUh0bKmQuQwRz75ywhjs?usp=drive_link',
  },
  {
    edition: 'EDIÇÃO_03',
    title: 'AWS Student Club GO #3 | Talks, Coffee Break e Sorteios',
    date: '12 SET 2026',
    status: 'soon',
    href: null,
  },
]

export const FAQS = [
  {
    question: 'O que é o AWS Cloud Club GO?',
    answer:
      'É uma comunidade apoiada pela AWS, feita para estudantes e profissionais que querem aprender e se desenvolver em cloud computing. O “GO” representa Goiás, mas todo mundo é bem-vindo.',
  },
  {
    question: 'Como participo dos eventos?',
    answer:
      'As inscrições são divulgadas no Meetup e nas nossas redes sociais. Acompanhe a agenda para garantir sua vaga assim que um novo encontro for anunciado.',
  },
  {
    question: 'Preciso já saber AWS?',
    answer:
      'Não. A comunidade foi criada justamente para aproximar quem está começando de quem já trabalha com nuvem. Curiosidade e vontade de aprender são o melhor ponto de partida.',
  },
  {
    question: 'Os eventos são pagos?',
    answer:
      'Somos uma comunidade sem fins lucrativos. Algumas atividades são gratuitas e outras podem ter um valor simbólico para cobrir infraestrutura e coffee break.',
  },
  {
    question: 'Minha empresa pode apoiar o clube?',
    answer:
      'Sim. Envie uma proposta para cloudclubs.sa@gmail.com e vamos construir juntos uma parceria que gere impacto real para a comunidade de tecnologia local.',
  },
]

export const SPONSORS = [
  { name: 'AWS', srcDark: awsLogoDark, srcLight: awsLogoLight, monoInvertDark: false, isClub: false },
  { name: 'Alura', srcDark: aluraLogo, srcLight: aluraLogo, monoInvertDark: true, isClub: false },
  { name: 'AWS Cloud Clubs', srcDark: cloudClubLogo, srcLight: cloudClubLogo, monoInvertDark: true, isClub: true },
  { name: 'FIAP', srcDark: fiapLogo, srcLight: fiapLogo, monoInvertDark: false, isClub: false },
  { name: 'Rocketseat', srcDark: rocketseatLogo, srcLight: rocketseatLogo, monoInvertDark: false, isClub: false },
]
