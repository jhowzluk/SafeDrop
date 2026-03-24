export type Review = {
  id: string;
  user: string;
  rating: number; // 1 to 5
  comment?: string;
  date: string;
};

export type DownloadSource = {
  id: string;
  name: string;
  url: string; // the link to the site
  rating: number; // average rating
  reviewCount: number;
  isAdminTrusted: boolean;
  reviews: Review[];
};

export type Game = {
  id: string;
  title: string;
  coverImage: string;
  platform: string;
  description: string;
  sources: DownloadSource[];
};

export const MOCK_GAMES: Game[] = [
  {
    id: "g1",
    title: "Resident Evil Requiem",
    coverImage: "https://cdn1.epicgames.com/spt-assets/b2e589fac93746fc8d20b4177f5b3a60/resident-evil-requiem-g8jiq.jpg",
    platform: "PC / PS5 / Xbox Series",
    description: "Prepare-se para o horizonte do terror. Resident Evil Requiem redefine a franquia com gráficos fotorrealistas e uma atmosfera claustrofóbica nunca vista.",
    sources: [
      {
        id: "s1-2",
        name: "GOG Games",
        url: "#",
        rating: 4.8,
        reviewCount: 15400,
        isAdminTrusted: true,
        reviews: [
          { id: "r1-2-1", user: "JillFan", rating: 5, comment: "Instalação super rápida! Melhor que a fitgirl nesse ponto.", date: "2024-03-05" },
          { id: "r1-2-2", user: "Marcola", rating: 4, comment: "Tudo certo, sem vírus e arquivos íntegros.", date: "2024-03-06" }
        ]
      },
      {
        id: "s1-3",
        name: "Dodi Repacks",
        url: "https://dodi-repacks.site/resident-evil-requiem/",
        rating: 5.0,
        reviewCount: 9200,
        isAdminTrusted: true,
        reviews: [
          { id: "r1-3-1", user: "AntiDRM", rating: 5, comment: "Sem frescura de Denuvo, o jogo roda liso sem stuttering.", date: "2024-03-10" },
          { id: "r1-3-2", user: "Collector", rating: 5, comment: "A versão definitiva para deixar guardada no HD. 100% limpa.", date: "2024-03-11" }
        ]
      },
      {
        id: "s1-1",
        name: "FitGirl Repacks",
        url: "#",
        rating: 4.9,
        reviewCount: 32000,
        isAdminTrusted: true,
        reviews: [
          { id: "r1-1-1", user: "GamerLoko", rating: 5, comment: "Incrível como ela consegue compactar tanto esse jogo! Rodando perfeito.", date: "2024-03-01" },
          { id: "r1-1-2", user: "PC_Master", rating: 5, comment: "Demorou 2 horas pra instalar, mas o tamanho do download valeu a pena.", date: "2024-03-02" }
        ]
      },
      {
        id: "s1-4",
        name: "OnlineFix",
        url: "#",
        rating: 4.7,
        reviewCount: 11000,
        isAdminTrusted: true,
        reviews: [
          { id: "r1-4-1", user: "MultiPlayer", rating: 5, comment: "Multiplayer funcionando liso via Steam! Joguei com meu brother.", date: "2024-03-12" },
          { id: "r1-4-2", user: "Portugas", rating: 4, comment: "Dá pra jogar coop sem problemas, recomendo.", date: "2024-03-13" }
        ]
      },
      {
        id: "s1-5",
        name: "Igg-Games",
        url: "#",
        rating: 3.2,
        reviewCount: 25000,
        isAdminTrusted: false,
        reviews: [
          { id: "r1-5-1", user: "Cuidado", rating: 3, comment: "O site tem muito anúncio esquisito, usem uBlock. O jogo tá OK.", date: "2024-03-14" },
          { id: "r1-5-2", user: "VitorG", rating: 2, comment: "Vem com uns instaladores chatos junto. Funcionou, mas é meio tenso.", date: "2024-03-15" }
        ]
      }
    ]
  },
  {
    id: "g2",
    title: "Black Myth: Wukong",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/library_600x900_2x.jpg",
    platform: "PC / PS5",
    description: "Embarque em uma jornada como o Destinado. Enfrente desafios implacáveis em um mundo rico em mitologia chinesa e visuais de nova geração.",
    sources: [
      {
        id: "s2-1",
        name: "GOG Games",
        url: "#",
        rating: 5.0,
        reviewCount: 12000,
        isAdminTrusted: true,
        reviews: [
          { id: "r2-1-1", user: "WukongFan", rating: 5, comment: "Livre de DRM, nada de Denuvo pesando a CPU. Perfeito.", date: "2024-02-25" },
          { id: "r2-1-2", user: "Purist", rating: 5, comment: "A melhor forma de jogar. Rodando no máximo sem quedas.", date: "2024-02-26" }
        ]
      },
      {
        id: "s2-2",
        name: "OnlineFix",
        url: "#",
        rating: 4.6,
        reviewCount: 8500,
        isAdminTrusted: true,
        reviews: [
          { id: "r2-2-1", user: "Fixer", rating: 5, comment: "O fix para jogar as missões online funcionou de primeira.", date: "2024-03-01" },
          { id: "r2-2-2", user: "Danilo", rating: 4, comment: "Tudo certo com the patch, valeu d+. ", date: "2024-03-02" }
        ]
      },
      {
        id: "s2-3",
        name: "FitGirl Repacks",
        url: "#",
        rating: 4.8,
        reviewCount: 45000,
        isAdminTrusted: true,
        reviews: [
          { id: "r2-3-1", user: "RepackLover", rating: 5, comment: "Economizei muuuito espaço no HD. FitGirl nunca erra.", date: "2024-03-05" },
          { id: "r2-3-2", user: "Zezin", rating: 4, comment: "O instalador demorou mas o jogo rodou liso.", date: "2024-03-07" }
        ]
      },
      {
        id: "s2-4",
        name: "Igg-Games",
        url: "#",
        rating: 3.5,
        reviewCount: 15400,
        isAdminTrusted: false,
        reviews: [
          { id: "r2-4-1", user: "Nervoso", rating: 3, comment: "Site cheio de popups, mas o link funciona se insistir.", date: "2024-03-10" },
          { id: "r2-4-2", user: "GamerX", rating: 3, comment: "Jogo tá limpo, mas a navegação pelo site é um inferno.", date: "2024-03-11" }
        ]
      },
      {
        id: "s2-5",
        name: "DODI Repack",
        url: "#",
        rating: 4.9,
        reviewCount: 18000,
        isAdminTrusted: true,
        reviews: [
          { id: "r2-5-1", user: "Apressado", rating: 5, comment: "Instalou em menos de 10 min. Melhor que a fitgirl dessa vez.", date: "2024-03-12" },
          { id: "r2-5-2", user: "Ruan", rating: 5, comment: "Sempre pego os repacks do DODI, super confiáveis.", date: "2024-03-13" }
        ]
      }
    ]
  },
  {
    id: "g3",
    title: "God of War Ragnarök",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2322010/library_600x900_2x.jpg",
    platform: "PC / PS5 / PS4",
    description: "Kratos e Atreus em sua jornada mais perigosa. O Fimbulwinter assola a terra e os deuses de Asgard aguardam pelo confronto final.",
    sources: [
      {
        id: "s3-1",
        name: "OnlineFix",
        url: "#",
        rating: 4.5,
        reviewCount: 12000,
        isAdminTrusted: true,
        reviews: [
          { id: "r3-1-1", user: "Atreus", rating: 4, comment: "O fix para as conquistas da Steam funcionou legal.", date: "2024-03-01" },
          { id: "r3-1-2", user: "Sparta", rating: 5, comment: "Muito bom, baixado e jogado sem erros.", date: "2024-03-02" }
        ]
      },
      {
        id: "s3-2",
        name: "Igg-Games",
        url: "#",
        rating: 2.8,
        reviewCount: 30000,
        isAdminTrusted: false,
        reviews: [
          { id: "r3-2-1", user: "Warning", rating: 2, comment: "Tentaram me empurrar malware no site deles. Fiquem espertos.", date: "2024-03-05" },
          { id: "r3-2-2", user: "Testador", rating: 3, comment: "O jogo em si tá OK, mas o site é perigoso.", date: "2024-03-06" }
        ]
      },
      {
        id: "s3-3",
        name: "DODI Repack",
        url: "#",
        rating: 4.8,
        reviewCount: 22000,
        isAdminTrusted: true,
        reviews: [
          { id: "r3-3-1", user: "Kratos", rating: 5, comment: "Rápido e rasteiro. DODI é o rei dos ports de PC.", date: "2024-03-10" },
          { id: "r3-3-2", user: "GamerBR", rating: 5, comment: "Não trava nada, download nota 10.", date: "2024-03-11" }
        ]
      },
      {
        id: "s3-4",
        name: "GOG Games",
        url: "#",
        rating: 5.0,
        reviewCount: 14000,
        isAdminTrusted: true,
        reviews: [
          { id: "r3-4-1", user: "Freedom", rating: 5, comment: "Sem DRM, 100% oficial e limpo. Melhor lugar.", date: "2024-03-12" },
          { id: "r3-4-2", user: "Vovô", rating: 5, comment: "Tudo perfeito, instalou como se fosse original.", date: "2024-03-13" }
        ]
      },
      {
        id: "s3-5",
        name: "FitGirl Repacks",
        url: "#",
        rating: 4.9,
        reviewCount: 52000,
        isAdminTrusted: true,
        reviews: [
          { id: "r3-5-1", user: "Compactor", rating: 5, comment: "O repack é absurdo de pequeno. Recomendo pra quem tem net lenta.", date: "2024-03-14" },
          { id: "r3-5-2", user: "Dario", rating: 4, comment: "Demorou pra caramba pra instalar, mas o tamanho ajudou muito.", date: "2024-03-15" }
        ]
      }
    ]
  },
  {
    id: "g4",
    title: "Elden Ring",
    coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900_2x.jpg",
    platform: "PC / PS5 / Xbox",
    description: "Levante-se, Maculado, e seja guiado pela graça para empunhar o poder do Anel Prateado e se tornar um Lorde Prateado nas Terras Entre.",
    sources: [
      {
        id: "s4-1",
        name: "FitGirl Repacks",
        url: "#",
        rating: 4.9,
        reviewCount: 68000,
        isAdminTrusted: true,
        reviews: [
          { id: "r4-1-1", user: "Tarnished", rating: 5, comment: "O download foi rápido e já veio com a DLC integrada. 10/10.", date: "2024-03-10" },
          { id: "r4-1-2", user: "Soulslike", rating: 5, comment: "Instalação sem erros. Perfeito para levar no pen drive.", date: "2024-03-11" }
        ]
      },
      {
        id: "s4-2",
        name: "Igg-Games",
        url: "#",
        rating: 3.1,
        reviewCount: 42000,
        isAdminTrusted: false,
        reviews: [
          { id: "r4-2-1", user: "Risk", rating: 3, comment: "Sempre baixo aqui, mas o site tá cada dia pior com vírus. Cuidado.", date: "2024-03-12" },
          { id: "r4-2-2", user: "Anon", rating: 3, comment: "Usem VPN pra entrar no site. O jogo funciona legal.", date: "2024-03-13" }
        ]
      },
      {
        id: "s4-3",
        name: "OnlineFix",
        url: "#",
        rating: 4.8,
        reviewCount: 15600,
        isAdminTrusted: true,
        reviews: [
          { id: "r4-3-1", user: "Miquella", rating: 5, comment: "Jogando coop com mod seamless através do fix deles. Top!", date: "2024-03-14" },
          { id: "r4-3-2", user: "Marika", rating: 4, comment: "Patch online rodando macio com a última atualização.", date: "2024-03-15" }
        ]
      },
      {
        id: "s4-4",
        name: "GOG Games",
        url: "#",
        rating: 5.0,
        reviewCount: 32000,
        isAdminTrusted: true,
        reviews: [
          { id: "r4-4-1", user: "OldSchool", rating: 5, comment: "Sem DRM, joguei offline total sem lags. Nota máxima.", date: "2024-03-16" },
          { id: "r4-4-2", user: "HackerOne", rating: 5, comment: "Arquivos 100% originais da Steam portados sem DRM.", date: "2024-03-17" }
        ]
      },
      {
        id: "s4-5",
        name: "DODI Repack",
        url: "#",
        rating: 4.7,
        reviewCount: 22000,
        isAdminTrusted: true,
        reviews: [
          { id: "r4-5-1", user: "Berserk", rating: 5, comment: "Menos tempo instalando, mais tempo morrendo pra Malenia.", date: "2024-03-18" },
          { id: "r4-5-2", user: "Tiago", rating: 4, comment: "DODI mandou bem nessa atualização do repack, sem erros.", date: "2024-03-19" }
        ]
      }
    ]
  }
];

export function searchGames(query: string): Game[] {
  if (!query) return MOCK_GAMES;
  return MOCK_GAMES.filter(game => 
    game.title.toLowerCase().includes(query.toLowerCase()) || 
    game.platform.toLowerCase().includes(query.toLowerCase())
  );
}

export function getGameById(id: string): Game | undefined {
  return MOCK_GAMES.find(g => g.id === id);
}

export type TicketStatus = "pendente" | "aprovado" | "reprovado";

export type Ticket = {
  id: string;
  gameName: string;
  platform: string;
  description: string;
  status: TicketStatus;
  submittedBy: string;
  date: string;
};

export const MOCK_TICKETS: Ticket[] = [
  {
    id: "t1",
    gameName: "Cyberpunk 2077: Phantom Liberty",
    platform: "PC",
    description: "Seria incrível ter o base + a nova DLC Phantom Liberty aqui no site.",
    status: "pendente",
    submittedBy: "V_Merc",
    date: "2024-03-18",
  },
  {
    id: "t2",
    gameName: "Cyberpunk 2077: Phantom Liberty",
    platform: "PC",
    description: "Por favor adicionem logo, to seco pra jogar a expansão!",
    status: "pendente",
    submittedBy: "NetRunner",
    date: "2024-03-19",
  },
  {
    id: "t3",
    gameName: "Cyberpunk 2077: Phantom Liberty",
    platform: "PC",
    description: "Certeza que se sair com os patches de performance vai ser o mais baixado.",
    status: "pendente",
    submittedBy: "JohnnyS",
    date: "2024-03-19",
  },
  {
    id: "t4",
    gameName: "Bloodborne PC",
    platform: "Emulador",
    description: "Queria a versão rodando no emulador ShadPS4, vi que já dá pra jogar.",
    status: "pendente",
    submittedBy: "Hunter",
    date: "2024-03-15",
  },
  {
    id: "t5",
    gameName: "Bloodborne PC",
    platform: "Emulador",
    description: "Traz o Bloodborne do ShadPS4 pff",
    status: "pendente",
    submittedBy: "SonyPls",
    date: "2024-03-16",
  },
  {
    id: "t6",
    gameName: "The Last of Us Part I",
    platform: "PC",
    description: "Por favor, tragam a versão mais recente com os patches de performance.",
    status: "pendente",
    submittedBy: "JoelEllie",
    date: "2024-03-15",
  },
  {
    id: "t7",
    gameName: "Red Dead Redemption",
    platform: "PC",
    description: "Ouvi dizer que tem um port novo que tá rodando bem.",
    status: "pendente",
    submittedBy: "ArthurM",
    date: "2024-03-17",
  }
];
