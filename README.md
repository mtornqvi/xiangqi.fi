# Xiangqi Openings App project

## Installation procedure

### Nvm, node and pnpm

```bash
wget -qO- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.1/install.sh | bash
nvm install --lts
npm install -g pnpm
```

### NextJS installation

```bash
pnpm create next-app project-name
```

### MUI Installation

https://mui.com/material-ui/getting-started/installation/  
https://mui.com/material-ui/integrations/nextjs/

```bash
pnpm add @mui/material @emotion/react @emotion/styled
pnpm add @mui/material-nextjs @emotion/cache
```

### Prettier

```bash
pnpm install -D prettier eslint-config-prettier eslint-plugin-prettier
```

## Configuration files

These files must be located at /src/ folder.

### next.config.ts

i18n: {
defaultLocale: 'fi',
locales: ['fi', 'en', 'zh'],
},

### middleware.ts

Directing from /[non-locale] to /fi

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
