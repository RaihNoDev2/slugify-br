<div align="center">

# slugify-br

**Slugify ciente de português brasileiro — acentos, cedilha, stopwords e limites. Sem dependências.**

[![CI](https://img.shields.io/github/actions/workflow/status/RaihNoDev2/slugify-br/ci.yml?style=for-the-badge&labelColor=0D1117&logo=github)](../../actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-DC5368?style=for-the-badge&labelColor=0D1117)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=0D1117)](https://www.typescriptlang.org)
[![Zero deps](https://img.shields.io/badge/dependencies-0-9F3047?style=for-the-badge&labelColor=0D1117)](#)
[![Tests](https://img.shields.io/badge/tests-9%20passing-9F3047?style=for-the-badge&labelColor=0D1117)](#)

</div>

---

## ✨ O que faz

- 🇧🇷 Trata **acentos e cedilha** corretamente (`ç → c`, `ã → a`, `é → e`)
- 🔗 Gera slugs limpos para URLs, arquivos e identificadores
- 🚫 Remove **stopwords** do português (opcional)
- ✂️ Respeita **limite de tamanho** sem cortar em separador
- ⚙️ Separador customizável, controle de caixa
- 🪶 **Zero dependências**

## 📦 Instalação

```bash
npm install @raihnodev/slugify-br
```

## 🚀 Uso

```ts
import { slugify, removeAccents, isSlug } from "@raihnodev/slugify-br";

slugify("Café com Pão de Açúcar");
// "cafe-com-pao-de-acucar"

slugify("Programação em Ação");
// "programacao-em-acao"

slugify("Olá, Mundo!", { separator: "_" });
// "ola_mundo"

slugify("O Guia do Pão de Açúcar", { removeStopwords: true });
// "guia-pao-acucar"

slugify("Como fazer bolo de cenoura", { maxLength: 12 });
// "como-fazer-b"

removeAccents("Ação e Coração"); // "Acao e Coracao"
isSlug("cafe-com-pao");          // true
isSlug("Café com Pão");          // false
```

## 🧩 API

| Função | Descrição |
|--------|-----------|
| `slugify(input, options?)` | Gera um slug a partir do texto. |
| `removeAccents(text)` | Remove acentos e diacríticos. |
| `isSlug(text)` | Verifica se o texto já é um slug válido. |
| `STOPWORDS` | Conjunto de stopwords PT-BR. |

### Opções

| Opção | Padrão | Descrição |
|-------|--------|-----------|
| `separator` | `"-"` | Separador entre palavras. |
| `lowercase` | `true` | Converte para minúsculas. |
| `removeStopwords` | `false` | Remove palavras comuns. |
| `maxLength` | — | Tamanho máximo do slug. |

## 🧪 Testes

```bash
npm install
npm test
```

## 📄 Licença

MIT © [RaihNoDev](https://github.com/RaihNoDev2)
