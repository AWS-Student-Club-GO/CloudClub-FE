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
import galEd2Auditorio from '../assets/gallery/edicao02-auditorio.png'
import galEd2Palestra from '../assets/gallery/edicao02-palestra.png'
import galEd2Brindes from '../assets/gallery/edicao02-brindes.png'
import galEd1Turma from '../assets/gallery/edicao01-turma.png'
import galEd1Talk from '../assets/gallery/edicao01-talk.png'
import galEd1Publico from '../assets/gallery/edicao01-publico.png'

export const CLUB_LINKS = {
  meetup: 'https://www.meetup.com/pt-br/aws-sbg-unifasam-south-american-university-center/',
  sorteio: 'https://sorteio-student-club.vercel.app/',
  builderCenter: 'https://builder.aws.com/',
  whatsapp: 'https://chat.whatsapp.com/DgJZowP8HH0LmxLgYQT0Pk?mode=gi_t',
  discord: 'https://discord.gg/w7AxM4AbhE',
  linkedin: 'https://www.linkedin.com/company/110336050',
  instagram: 'https://www.instagram.com/cloudclub.go',
  email: 'mailto:cloudclubs.sa@gmail.com',
}

export const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: CLUB_LINKS.linkedin, accent: 'blue' },
  { id: 'instagram', label: 'Instagram', href: CLUB_LINKS.instagram, accent: 'pink' },
  { id: 'whatsapp', label: 'WhatsApp', href: CLUB_LINKS.whatsapp, accent: 'green' },
  { id: 'discord', label: 'Discord', href: CLUB_LINKS.discord, accent: 'purple' },
]

export const HERO_TOPICS = [
  { label: '#aws-studentclub', accent: 'orange' },
  { label: '#goias', accent: 'green' },
  { label: '#student-builders', accent: 'blue' },
  { label: '#presencial-e-online', accent: 'purple' },
  { label: '#gratuito', accent: 'pink' },
]

export const EVENTS = [
  {
    id: 4,
    edition: 'EDIÇÃO_04',
    status: 'upcoming',
    statusLabel: 'Próximo encontro',
    accent: 'orange',
    day: '16',
    month: 'JAN',
    year: '2027',
    title: 'Conhecendo AWS #4 — AWS Student Builder Group GO',
    location: 'Hub Goiás (Auditório Principal) — Goiânia, GO',
    time: '09h às 12h · Presencial',
    price: 'Evento gratuito · Aberto ao público',
    link: CLUB_LINKS.meetup,
    ctaLabel: 'Ver no Meetup',
    description:
      'O AWS Student Builder Group GO está de volta com mais um encontro presencial em Goiânia. No dia 16 de janeiro de 2027, das 09h às 12h, no Auditório Principal do Hub Goiás, vamos reunir a comunidade para uma manhã de talks com profissionais que atuam em grandes polos de tecnologia, seguida de coffee break e sorteios. Voltado para estudantes e profissionais em início de carreira — não é necessário conhecimento prévio. Incluso: acesso a todas as talks, networking com a comunidade e palestrantes, coffee break e participação nos sorteios.',
    tags: ['#presencial', '#hub-goias', '#talks', '#coffee-break', '#sorteios'],
  },
  {
    id: 3,
    edition: 'EDIÇÃO_03',
    status: 'past',
    statusLabel: 'Realizado',
    accent: 'green',
    day: '12',
    month: 'SET',
    year: '2026',
    title: 'AWS StudentClub GO #3 | Talks, Coffee Break e Sorteios',
    location: 'Hub Goiás — Goiânia, GO',
    time: '14h às 18h · Presencial',
    price: 'Evento gratuito (Vagas Limitadas)',
    link: 'https://www.sympla.com.br/evento/aws-student-club-go-3-talks-coffee-break-e-sorteios/3558014',
    ctaLabel: 'Página do evento',
    description:
      'O AWS StudentClub GO esteve de volta com mais um encontro presencial em Goiânia. Uma tarde de talks com profissionais que atuam em grandes polos de tecnologia, seguida de coffee break e sorteios. Programação: 14h abertura, 14h15 talk com Arthur representando o PagBank e o CEIA, 15h50 nossa segunda talk, 17h20 encerramento e sorteios (presencial), 17h30 coffee break e networking, 18h fim. Para estudantes e profissionais em início de carreira — não é necessário conhecimento prévio.',
    tags: ['#presencial', '#hub-goias', '#talks', '#sorteios'],
  },
  {
    id: 2,
    edition: 'EDIÇÃO_02',
    status: 'past',
    statusLabel: 'Realizado',
    accent: 'blue',
    day: '04',
    month: 'ABR',
    year: '2026',
    title: 'Conhecendo AWS #2',
    location: 'Hub Goiás — Auditório Principal',
    time: '19h às 21h45 · Presencial + transmissão',
    price: 'Evento com vagas limitadas',
    link: 'https://www.sympla.com.br/evento/conhecendo-aws-2-aws-cloud-club/3362325',
    ctaLabel: 'Página do evento',
    description:
      'Uma noite de aprendizado sobre serviços AWS, carreira em nuvem, networking e oportunidades para quem quer construir junto com a comunidade.',
    tags: ['#hibrido', '#carreira', '#servicos-aws'],
  },
  {
    id: 1,
    edition: 'EDIÇÃO_01',
    status: 'past',
    statusLabel: 'Realizado',
    accent: 'purple',
    day: '19',
    month: 'JAN',
    year: '2026',
    title: 'Conhecendo AWS StudentClub #1',
    location: 'Hub Goiás — Miniauditório (2º andar)',
    time: '19h30 às 22h · Presencial',
    price: 'O encontro que iniciou a nossa história',
    link: 'https://www.sympla.com.br/evento/aws-cloud-club-sa-conhecendo-aws-cloud-club-1/3276397?share_id=copiarlink',
    ctaLabel: 'Página do evento',
    description:
      'Nosso primeiro encontro: introdução ao mundo AWS, palestras, networking e muita troca de conhecimento entre estudantes e profissionais.',
    tags: ['#edicao-01', '#fundamentos', '#networking'],
  },
]

export const JOURNEY_STEPS = [
  {
    number: '01',
    eyebrow: 'COMECE AQUI',
    title: 'Descubra a nuvem.',
    text: 'Conteúdo direto ao ponto para entender AWS, cloud computing e as possibilidades de carreira.',
    icon: 'cloud',
    tag: '#fundamentos',
    accent: 'blue',
  },
  {
    number: '02',
    eyebrow: 'MÃO NA MASSA',
    title: 'Construa projetos.',
    text: 'Workshops, demos e desafios para transformar teoria em experiências que cabem no portfólio.',
    icon: 'terminal',
    tag: '#hands-on',
    accent: 'orange',
  },
  {
    number: '03',
    eyebrow: 'GENTE DE VERDADE',
    title: 'Crie conexões.',
    text: 'Conheça estudantes, profissionais e empresas que também acreditam no poder da comunidade.',
    icon: 'users',
    tag: '#networking',
    accent: 'green',
  },
  {
    number: '04',
    eyebrow: 'PRÓXIMO NÍVEL',
    title: 'Compartilhe e lidere.',
    text: 'Ensine o que aprendeu, participe da organização e ajude a nuvem goiana a crescer.',
    icon: 'spark',
    tag: '#lideranca',
    accent: 'pink',
  },
]

export const MANIFESTO_PILLARS = [
  {
    number: '01',
    badge: '100% curiosidade',
    title: 'Aprender',
    text: 'Para quem está dando os primeiros passos em AWS e quer um caminho possível.',
    accent: 'purple',
  },
  {
    number: '02',
    badge: '100% prática',
    title: 'Construir',
    text: 'Para quem aprende melhor abrindo o console, testando serviços e criando projetos.',
    accent: 'orange',
  },
  {
    number: '03',
    badge: '100% comunidade',
    title: 'Conectar',
    text: 'Para quem acredita que tecnologia cresce mais rápido quando o conhecimento circula.',
    accent: 'green',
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
    accent: 'orange',
  },
  {
    name: 'Maria Paula',
    role: 'Capitã / Líder',
    work: 'Cybersegurança @ AIC Soluções',
    img: mariaImg,
    linkedin: 'https://www.linkedin.com/in/mariapaulacr',
    captain: true,
    accent: 'orange',
  },
  {
    name: 'Pedro Cardoso',
    role: 'Desenvolvimento',
    work: 'Engenheiro de Software @ Decisão Sistemas',
    img: 'https://github.com/Printf-PedroCardoso.png',
    linkedin: 'https://www.linkedin.com/in/printf-pedro-c/',
    captain: false,
    accent: 'blue',
  },
  {
    name: 'Jéssica Canuto',
    role: 'Marketing',
    work: 'Analista de Suporte @ JM SISTEMAS, BPO & AUDITORIAS',
    img: 'https://avatars.githubusercontent.com/u/108158611?v=4',
    linkedin: 'https://www.linkedin.com/in/j%C3%A9ssica-canuto-637a7a263/',
    captain: false,
    accent: 'pink',
  },
  {
    name: 'Lucas Téofilo',
    role: 'Vice-líder',
    work: 'Desenvolvedor @ IndiceMor',
    img: lucasImg,
    linkedin: 'https://www.linkedin.com/in/lucas-teófilo-monteiro-finotti-941bb0197',
    captain: false,
    accent: 'purple',
  },
  {
    name: 'Allinny',
    role: 'Planejamento',
    work: 'Engenheira de Software',
    img: allinnyImg,
    linkedin: 'https://www.linkedin.com/in/alinny-gomes-damascena-070871332',
    captain: false,
    accent: 'green',
  },
  {
    name: 'Marco',
    role: 'Áudio e vídeo',
    work: 'Engenheiro de Software',
    img: marcoImg,
    linkedin: 'https://www.linkedin.com/in/marco-antonio-oliveira-cavaco-9b3b24325',
    captain: false,
    accent: 'blue',
  },
  {
    name: 'Janine',
    role: 'Vice-líder',
    work: 'Engenheira de Software',
    img: janineImg,
    linkedin: 'https://www.linkedin.com/in/janine-ferreira-leal-b95339265',
    captain: false,
    accent: 'purple',
  },
  {
    name: 'João Silva',
    role: 'Áudio e vídeo',
    work: 'Software Engineer',
    img: joaoImg,
    linkedin: 'https://www.linkedin.com/in/joaoplssilva',
    captain: false,
    accent: 'green',
  },
  {
    name: 'Júlia Almeida',
    role: 'Design',
    work: 'Engenheira de Software',
    img: juliaImg,
    linkedin: null,
    captain: false,
    accent: 'pink',
  },
]

export const PHOTO_ALBUMS = [
  {
    edition: 'EDIÇÃO_02',
    label: 'Álbum completo — Edição #2',
    count: '85 fotos e vídeos',
    href: 'https://photos.app.goo.gl/3UZasMbJAoYHwGMDA',
  },
  {
    edition: 'EDIÇÃO_01',
    label: 'Álbum completo — Edição #1',
    count: '36 fotos e vídeos',
    href: 'https://photos.app.goo.gl/PVjKnB2p2dxw3dGx9',
  },
]

export const GALLERY_PHOTOS = [
  {
    id: 'ed2-auditorio',
    edition: 'ed2',
    editionLabel: 'EDIÇÃO_02',
    accent: 'blue',
    src: galEd2Auditorio,
    title: 'Auditório principal lotado',
    caption: 'Foto oficial com a comunidade reunida no Hub Goiás durante a Edição #2.',
  },
  {
    id: 'ed2-palestra',
    edition: 'ed2',
    editionLabel: 'EDIÇÃO_02',
    accent: 'purple',
    src: galEd2Palestra,
    title: 'Talks no palco principal',
    caption: 'Palestras técnicas sobre AWS, nuvem e carreira com profissionais da área.',
  },
  {
    id: 'ed2-brindes',
    edition: 'ed2',
    editionLabel: 'EDIÇÃO_02',
    accent: 'orange',
    src: galEd2Brindes,
    title: 'Networking e sorteios',
    caption: 'Premiação dos sorteios, brindes e muita troca entre participantes e organização.',
  },
  {
    id: 'ed1-turma',
    edition: 'ed1',
    editionLabel: 'EDIÇÃO_01',
    accent: 'green',
    src: galEd1Turma,
    title: 'O encontro que começou tudo',
    caption: 'Turma reunida no primeiro encontro presencial do clube em Goiânia.',
  },
  {
    id: 'ed1-talk',
    edition: 'ed1',
    editionLabel: 'EDIÇÃO_01',
    accent: 'pink',
    src: galEd1Talk,
    title: 'Arquitetura e bancos de dados',
    caption: 'Talk técnica "Dados e Gargalos: O Banco de Dados Sobrecarregado" na prática.',
  },
  {
    id: 'ed1-publico',
    edition: 'ed1',
    editionLabel: 'EDIÇÃO_01',
    accent: 'blue',
    src: galEd1Publico,
    title: 'Casa cheia no Hub Goiás',
    caption: 'Estudantes e profissionais acompanhando as palestras no miniauditório.',
  },
]

export const CERTIFICATES = [
  {
    edition: 'EDIÇÃO_01',
    title: 'Conhecendo AWS StudentClub #1',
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
]

export const FAQS = [
  {
    question: 'O que é o AWS StudentClub GO?',
    answer:
      'É uma comunidade apoiada pela AWS, feita para estudantes e profissionais que querem aprender e se desenvolver em cloud computing. O “GO” representa Goiás, mas todo mundo é bem-vindo.',
    accent: 'orange',
  },
  {
    question: 'Como participo dos eventos?',
    answer:
      'As inscrições são divulgadas no Meetup e nas nossas redes sociais. Acompanhe a agenda para garantir sua vaga assim que um novo encontro for anunciado.',
    accent: 'green',
  },
  {
    question: 'Preciso já saber AWS?',
    answer:
      'Não. A comunidade foi criada justamente para aproximar quem está começando de quem já trabalha com nuvem. Curiosidade e vontade de aprender são o melhor ponto de partida.',
    accent: 'blue',
  },
  {
    question: 'Os eventos são pagos?',
    answer:
      'Somos uma comunidade sem fins lucrativos. Algumas atividades são gratuitas e outras podem ter um valor simbólico para cobrir infraestrutura e coffee break.',
    accent: 'purple',
  },
  {
    question: 'Minha empresa pode apoiar o clube?',
    answer:
      'Sim. Envie uma proposta para cloudclubs.sa@gmail.com e vamos construir juntos uma parceria que gere impacto real para a comunidade de tecnologia local.',
    accent: 'pink',
  },
]

export const SPONSORS = [
  { name: 'AWS', srcDark: awsLogoDark, srcLight: awsLogoLight, monoInvertDark: false, isClub: false },
  { name: 'Alura', srcDark: aluraLogo, srcLight: aluraLogo, monoInvertDark: true, isClub: false },
  { name: 'AWS Student Club', srcDark: cloudClubLogo, srcLight: cloudClubLogo, monoInvertDark: true, isClub: true },
  { name: 'FIAP', srcDark: fiapLogo, srcLight: fiapLogo, monoInvertDark: false, isClub: false },
  { name: 'Rocketseat', srcDark: rocketseatLogo, srcLight: rocketseatLogo, monoInvertDark: false, isClub: false },
]
