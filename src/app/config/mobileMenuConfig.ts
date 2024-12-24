export const topMenuItems = [
  {
    key: "home",
    label: {
      en: "Home",
      fi: "Etusivu",
      zh: "首页",
    },
    topNavigationContent: {
      title: {
        en: "Welcome to Xiangqi.fi",
        fi: "Tervetuloa Xiangqi.fi-sivustolle",
        zh: "欢迎来到Xiangqi.fi",
      },
      items: [
        {
          label: {
            en: "Where is Xiangqi played in Finland?",
            fi: "Missä Xiangqia pelataan Suomessa?",
            zh: "芬兰哪里可以玩象棋?",
          },
          description: {
            en: "Find locations for games",
            fi: "Etsi pelipaikkoja",
            zh: "查找比赛地点",
          },
          href: "/locations",
        },
        {
          label: {
            en: "Register for games",
            fi: "Ilmoittaudu peleihin",
            zh: "报名参加比赛",
          },
          description: {
            en: "Sign up for games",
            fi: "Ilmoittaudu peleihin",
            zh: "报名参加比赛",
          },
          href: "/register",
        },
        {
          label: {
            en: "News",
            fi: "Uutiset",
            zh: "新闻",
          },
          description: {
            en: "Latest updates",
            fi: "Viimeisimmät päivitykset",
            zh: "最新更新",
          },
          href: "/news",
        },
      ],
    },
  },
  {
    key: "membership",
    label: {
      en: "Membership",
      fi: "Jäsenyys",
      zh: "会员",
    },
    topNavigationContent: {
      title: {
        en: "Membership Information",
        fi: "Jäsenyystiedot",
        zh: "会员信息",
      },
      items: [
        {
          label: {
            en: "Member Registry",
            fi: "Jäsenluettelo",
            zh: "会员名录",
          },
          description: {
            en: "View member list",
            fi: "Näytä jäsenten lista",
            zh: "查看会员列表",
          },
          href: "/member-registry",
        },
        {
          label: {
            en: "Contact Information",
            fi: "Yhteystiedot",
            zh: "联系信息",
          },
          description: {
            en: "Reach out to us",
            fi: "Ota yhteyttä",
            zh: "联系我们",
          },
          href: "/contact",
        },
      ],
    },
  },
  {
    key: "events",
    label: {
      en: "Events",
      fi: "Tapahtumat",
      zh: "活动",
    },
    topNavigationContent: {
      title: {
        en: "Upcoming Events",
        fi: "Tulevat Tapahtumat",
        zh: "即将来临的活动",
      },
      items: [
        {
          label: {
            en: "Event Calendar",
            fi: "Tapahtumakalenteri",
            zh: "活动日历",
          },
          description: {
            en: "View the schedule",
            fi: "Näytä aikataulu",
            zh: "查看日程",
          },
          href: "/calendar",
        },
        {
          label: {
            en: "Results",
            fi: "Tulokset",
            zh: "结果",
          },
          description: {
            en: "Check game results",
            fi: "Tarkista pelitulokset",
            zh: "查看比赛结果",
          },
          href: "/results",
        },
        {
          label: {
            en: "Rankings",
            fi: "Rankkaukset",
            zh: "排名",
          },
          description: {
            en: "Player rankings",
            fi: "Pelaajan rankkaukset",
            zh: "玩家排名",
          },
          href: "/rankings",
        },
        {
          label: {
            en: "Articles",
            fi: "Artikkelit",
            zh: "文章",
          },
          description: {
            en: "Read articles",
            fi: "Lue artikkeleita",
            zh: "阅读文章",
          },
          href: "/articles",
        },
      ],
    },
  },
  {
    key: "game-resources",
    label: {
      en: "Game Resources",
      fi: "Pelin Resurssit",
      zh: "游戏资源",
    },
    topNavigationContent: {
      title: {
        en: "Learn and Play",
        fi: "Opi ja Pelaa",
        zh: "学习和玩",
      },
      items: [
        {
          label: {
            en: "Game Introduction",
            fi: "Pelin Esittely",
            zh: "游戏介绍",
          },
          description: {
            en: "Overview of the game",
            fi: "Pelin Yleiskatsaus",
            zh: "游戏概述",
          },
          href: "/introduction",
        },
        {
          label: {
            en: "Presentations",
            fi: "Esitykset",
            zh: "演示",
          },
          description: {
            en: "Explore presentations",
            fi: "Tutki esityksiä",
            zh: "探索演示",
          },
          href: "/presentations",
        },
        {
          label: {
            en: "Play Against Computer",
            fi: "Pelaa Tietokonetta Vastaan",
            zh: "与电脑对战",
          },
          description: {
            en: "Practice online",
            fi: "Harjoittele verkossa",
            zh: "在线练习",
          },
          href: "/play-vs-computer",
        },
        {
          label: {
            en: "Openings",
            fi: "Avauksia",
            zh: "开局",
          },
          description: {
            en: "Study game openings",
            fi: "Opettele pelin avauksia",
            zh: "学习开局",
          },
          href: "/openings",
        },
        {
          label: {
            en: "Opening Booklets",
            fi: "Avauskirjaset",
            zh: "开局小册子",
          },
          description: {
            en: "Download resources",
            fi: "Lataa materiaalia",
            zh: "下载资源",
          },
          href: "/opening-booklets",
        },
        {
          label: {
            en: "Game Database",
            fi: "Pelitietokanta",
            zh: "游戏数据库",
          },
          description: {
            en: "Browse games",
            fi: "Selaa pelejä",
            zh: "浏览游戏",
          },
          href: "/game-database",
        },
        {
          label: {
            en: "Pairing Tables",
            fi: "Paritustaulukkoja",
            zh: "配对表",
          },
          description: {
            en: "View pairing details",
            fi: "Näytä miten paritetaan pelejä",
            zh: "查看配对详情",
          },
          href: "/pairing-tables",
        },
        {
          label: {
            en: "Competition Rules",
            fi: "Kilpailusäännöt",
            zh: "比赛规则",
          },
          description: {
            en: "Learn competition rules",
            fi: "Opettele kilpailusäännöt",
            zh: "学习比赛规则",
          },
          href: "/competition-rules",
        },
        {
          label: {
            en: "Endgame Exercises",
            fi: "Loppupelin Harjoitukset",
            zh: "残局练习",
          },
          description: {
            en: "Sharpen your skills",
            fi: "Teroita taitojasi",
            zh: "提升技能",
          },
          href: "/endgame-exercises",
        },
        {
          label: {
            en: "Literature",
            fi: "Kirjallisuus",
            zh: "文献",
          },
          description: {
            en: "Recommended reading",
            fi: "Suositeltavaa lukemista",
            zh: "推荐阅读",
          },
          href: "/literature",
        },
      ],
    },
  },
  {
    key: "about",
    label: {
      en: "About",
      fi: "Tietoja",
      zh: "关于",
    },
    topNavigationContent: {
      title: {
        en: "About FXA",
        fi: "Tietoa Kiisys ry:stä",
        zh: "关于芬兰象棋协会",
      },
      items: [
        {
          label: {
            en: "Finnish Xiangqi Association",
            fi: "Kiisys ry.",
            zh: "芬兰象棋协会",
          },
          description: {
            en: "Learn about us",
            fi: "Tutustu meihin",
            zh: "了解我们",
          },
          href: "/about",
        },
        {
          label: {
            en: "Links",
            fi: "Linkit",
            zh: "链接",
          },
          description: {
            en: "Useful resources",
            fi: "Hyödyllisiä resursseja",
            zh: "有用资源",
          },
          href: "/links",
        },
      ],
    },
  },
];

export const bottomMenuItems = [
  {
    key: "home",
    label: {
      en: "Home",
      fi: "Etusivu",
      zh: "首页",
    },
  },
  {
    key: "membership",
    label: {
      en: "Membership",
      fi: "Jäsenyys",
      zh: "会员",
    },
  },
  {
    key: "events",
    label: {
      en: "Events",
      fi: "Tapahtumat",
      zh: "活动",
    },
  },
  {
    key: "game-resources",
    label: {
      en: "Game Resources",
      fi: "Peliresursseja",
      zh: "游戏资源",
    },
  },
  {
    key: "about",
    label: {
      en: "About",
      fi: "Tietoja",
      zh: "关于我们",
    },
  },
];

export const topMenuKeys = topMenuItems.map((item) => item.key);

export const findMenuKeyIndexCorrespondingToLocation = (
  pathname: string,
): number | null => {
  // Normalize the pathname by removing the language prefix (e.g., /fi or /en)
  const normalizedPathname = pathname.replace(/^\/[^/]+/, "");

  for (const menuItem of topMenuItems) {
    if (menuItem.topNavigationContent) {
      for (const subItem of menuItem.topNavigationContent.items) {
        if (normalizedPathname === subItem.href) {
          return topMenuKeys.indexOf(menuItem.key);
        }
      }
    }
  }

  return null;
};
