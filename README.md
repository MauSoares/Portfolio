# Maurício Soares | Portfolio

Portfólio profissional bilíngue (PT-BR/EN) de um desenvolvedor C#/.NET e Blazor. Este repositório contém o site, não o código das aplicações apresentadas.

Bilingual professional portfolio of a C#/.NET and Blazor developer. This repository contains the portfolio website, not the source code of the featured applications.

- Experiência profissional / Professional experience: Blazor, EF Core, SQL Server.
- Zifra: [playtest público / public playtest](https://ariddna.itch.io/zifra).
- Currículos / Résumés: PDF em português e inglês no site.
- [LinkedIn](https://www.linkedin.com/in/mauricio-soares93)

## Executar localmente / Run locally

Requer / Requires Node.js 22.13+.

```bash
npm ci
npm run dev
```

Acesse / Open `http://localhost:3000` (PT) or `http://localhost:3000/en/` (EN).

## Testes e build / Tests and build

```bash
npm test
npm run build
npm run test:export
```

O build gera HTML, CSS, JavaScript e arquivos estáticos em `out/`. Não é necessário servidor de aplicação, banco de dados ou chave de API. O Netlify usa `netlify.toml` para automatizar o deploy a partir do GitHub. Em um deploy manual, envie apenas a pasta `out/`.

The build generates HTML, CSS, JavaScript and static files in `out/`. No application server, database or API key is required. Netlify uses `netlify.toml` to automate deployments from GitHub. For a manual deployment, upload only `out/`.

## Stack

Next.js, React, TypeScript, Tailwind CSS and Radix UI. The site was built with AI-assisted tooling. The featured software projects have their own separate technology stacks.

Capturas, currículos e conteúdo são materiais de apresentação. Não representam autorização para redistribuir código ou propriedade intelectual dos projetos descritos.

Screenshots, résumés and content are presentation materials and do not authorize redistribution of the featured projects' code or intellectual property.
