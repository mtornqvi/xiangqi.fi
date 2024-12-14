export const menuItems = [
  {
    key: "home",
    label: "Home",
    topNavigationContent: {
      title: "Welcome to Xiangqi.fi",
      items: [
        {
          label: "Where is Xiangqi played in Finland?",
          description: "Find locations for games",
          href: "/locations",
        },
        {
          label: "Register for games",
          description: "Sign up for games",
          href: "/register",
        },
        { label: "News", description: "Latest updates", href: "/news" },
      ],
    },
  },
  {
    key: "membership",
    label: "Membership",
    topNavigationContent: {
      title: "Membership Information",
      items: [
        {
          label: "Member Registry",
          description: "View member list",
          href: "/member-registry",
        },
        {
          label: "Contact Information",
          description: "Reach out to us",
          href: "/contact",
        },
      ],
    },
  },
  {
    key: "events",
    label: "Events",
    topNavigationContent: {
      title: "Upcoming Events",
      items: [
        {
          label: "Event Calendar",
          description: "View the schedule",
          href: "/calendar",
        },
        {
          label: "Results",
          description: "Check game results",
          href: "/results",
        },
        {
          label: "Rankings",
          description: "Player rankings",
          href: "/rankings",
        },
        { label: "Articles", description: "Read articles", href: "/articles" },
      ],
    },
  },
  {
    key: "game-resources",
    label: "Game Resources",
    topNavigationContent: {
      title: "Learn and Play",
      items: [
        {
          label: "Game Introduction",
          description: "Overview of the game",
          href: "/introduction",
        },
        {
          label: "Presentations",
          description: "Explore presentations",
          href: "/presentations",
        },
        {
          label: "Play Against Computer",
          description: "Practice online",
          href: "/play-vs-computer",
        },
        {
          label: "Openings",
          description: "Study game openings",
          href: "/openings",
        },
        {
          label: "Opening Booklets",
          description: "Download resources",
          href: "/opening-booklets",
        },
        {
          label: "Game Database",
          description: "Browse games",
          href: "/game-database",
        },
        {
          label: "Pairing Tables",
          description: "View pairing details",
          href: "/pairing-tables",
        },
        {
          label: "Competition Rules",
          description: "Learn competition rules",
          href: "/competition-rules",
        },
        {
          label: "Endgame Exercises",
          description: "Sharpen your skills",
          href: "/endgame-exercises",
        },
        {
          label: "Literature",
          description: "Recommended reading",
          href: "/literature",
        },
      ],
    },
  },
  {
    key: "about",
    label: "About",
    topNavigationContent: {
      title: "About Kiisys ry.",
      items: [
        { label: "Kiisys ry.", description: "Learn about us", href: "/about" },
        { label: "Links", description: "Useful resources", href: "/links" },
      ],
    },
  },
];
