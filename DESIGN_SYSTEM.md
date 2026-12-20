# Design System — DesculpaAi

> Documento gerado automaticamente a partir da inspeção direta do arquivo Penpot conectado via MCP (`Web Application`). O Penpot é a referência visual oficial do projeto.

- **Arquivo Penpot:** `Web Application`
- **File ID:** `abd6e11f-0a53-80b6-8009-1e19bb08ed0d`
- **Páginas inspecionadas:**
  - `Page 1` (`abd6e11f-0a53-80b6-8009-1e19bb08ed0e`) — Telas da aplicação
  - `Componentes` (`f95fd6ca-be8e-809d-8009-1e1ed47f4e6f`) — Biblioteca de componentes reutilizáveis

---

## 1. Identidade Visual

O **DesculpaAi** adota uma estética **SaaS minimalista, séria e profissional**, em **Light Mode**, priorizando legibilidade, clareza e contraste.

- **Fundo global:** `#F8FAFC`
- **Superfícies (cards, navbars, modais, footer):** `#FFFFFF`
- **Hierarquia sem sombras:** obtida por contraste de superfície e bordas finas (`1px solid #E2E8F0` / `#CBD5E1`).
- **Cor de destaque única para ações primárias:** `#2563EB`.

---

## 2. Telas Existentes no Penpot (`Page 1`)

| Tela (Board)                        | Dimensões (px) | Posição (x, y) | Flex Layout | Sombra |
| :---------------------------------- | :------------- | :------------- | :---------- | :----- |
| `Home — Gerador de Desculpas`       | `1440 × 1362`  | `(0, 0)`       | Sim         | Não    |
| `Login — DesculpaAi`                | `1440 × 900`   | `(1520, 0)`    | Sim         | Não    |
| `Registro — DesculpaAi`             | `1440 × 942`   | `(3040, 0)`    | Sim         | Não    |
| `Gerador de Desculpas — DesculpaAi` | `1440 × 1003`  | `(4560, 0)`    | Sim         | Não    |
| `Minhas Desculpas — DesculpaAi`     | `1440 × 690`   | `(6080, 0)`    | Sim         | Não    |
| `Modal — Confirmar Exclusão`        | `440 × 198`    | `(6080, 980)`  | Sim         | Não    |

---

## 3. Paleta de Cores

Extraída diretamente de `penpot.library.local.colors`.

| Token / Nome   | Path      | HEX       | Opacidade | Uso Principal                                                   |
| :------------- | :-------- | :-------- | :-------- | :-------------------------------------------------------------- |
| `Brand`        | `Primary` | `#2563EB` | `1`       | CTAs primários, links ativos, logo mark, pills ativas           |
| `Soft BG`      | `Primary` | `#EFF6FF` | `1`       | Fundo de badges, tags, step numbers e aviso de confirmação      |
| `Soft Border`  | `Primary` | `#BFDBFE` | `1`       | Borda de badges, tags e caixa informativa                       |
| `Background`   | —         | `#F8FAFC` | `1`       | Fundo global das páginas e caixa de resultado da IA             |
| `Surface`      | —         | `#FFFFFF` | `1`       | Cards, navbars, footer, inputs, modal e toast                   |
| `Subtle`       | `Border`  | `#E2E8F0` | `1`       | Divisores, bordas de cards, tabela e modal                      |
| `Control`      | `Border`  | `#CBD5E1` | `1`       | Bordas de inputs, textareas e botões secundários                |
| `Primary`      | `Text`    | `#0F172A` | `1`       | Títulos, labels e texto principal                               |
| `Secondary`    | `Text`    | `#475569` | `1`       | Subtítulos, descrições e texto secundário                       |
| `Muted`        | `Text`    | `#64748B` | `1`       | Textos auxiliares, e-mail na navbar, headers de tabela e footer |
| `Placeholder`  | `Text`    | `#94A3B8` | `1`       | Placeholders de inputs e textarea                               |
| `Success`      | `Status`  | `#16A34A` | `1`       | Ícone do toast de sucesso e indicador de senha forte            |
| `Success Soft` | `Status`  | `#BBF7D0` | `1`       | Borda do toast de sucesso                                       |
| `Danger`       | `Status`  | `#DC2626` | `1`       | Botão destrutivo (`Confirmar exclusão`) e texto `Excluir`       |
| `Danger Soft`  | `Status`  | `#FECACA` | `1`       | Borda do botão `Excluir` na tabela                              |

> **Observação técnica (não extraída/duplicada no Penpot):** alguns estilos de cor aparecem duplicados na biblioteca local (`Brand`, `Soft BG`, `Soft Border`, `Subtle`, `Control`, `Primary`, `Secondary`, `Muted`) com os mesmos valores HEX. A tabela acima consolida cada token único.

---

## 4. Tipografia

Extraída diretamente de `penpot.library.local.typographies`. A fonte registrada no Penpot é **`Inter Tight`**.

| Token / Nome | Path      | Família       | Peso  | Estilo   | Tamanho (px) | Line-height |
| :----------- | :-------- | :------------ | :---- | :------- | :----------- | :---------- |
| `Display`    | `Heading` | `Inter Tight` | `700` | `normal` | `48`         | `1.15`      |
| `Section`    | `Heading` | `Inter Tight` | `700` | `normal` | `28`         | `1.3`       |
| `Card`       | `Heading` | `Inter Tight` | `600` | `normal` | `18`         | `1.4`       |
| `Large`      | `Body`    | `Inter Tight` | `400` | `normal` | `18`         | `1.6`       |
| `Default`    | `Body`    | `Inter Tight` | `400` | `normal` | `14`         | `1.5`       |
| `Button`     | `Label`   | `Inter Tight` | `600` | `normal` | `14`         | `1.2`       |
| `Badge`      | `Caption` | `Inter Tight` | `600` | `normal` | `12`         | `1.2`       |

> **Observação técnica:** existe também um registro duplicado chamado `Heading / Display` com `14px`, peso `400`, line-height `1.2`. O estilo oficial de título Hero é `48px / 700 / 1.15`.

---

## 5. Escala de Espaçamentos

Baseada nos gaps e paddings aplicados via Flex Layout nas telas e componentes:

| Categoria  | Valores Utilizados (px)                        | Onde Aparece                                                                                |
| :--------- | :--------------------------------------------- | :------------------------------------------------------------------------------------------ |
| **Micro**  | `4`, `6`, `8`, `10`, `12`, `14`                | Gap entre label e input (`6–8px`), logo (`10px`), toast (`10px`), ações (`8–12px`)          |
| **Médio**  | `16`, `18`, `20`, `24`, `28`, `32`             | Gap entre campos (`16px`), seções de card (`18–24px`), padding de cards (`28–32px`)         |
| **Seções** | `36`, `40`, `48`, `64`, `72`, `80`, `88`, `96` | Padding de modais/auth (`40px`), altura de navbar (`72px`), espaçamento vertical das seções |

---

## 6. Grid, Layout e Responsividade

- **Largura desktop base (Penpot):** `1440px`
- **Container de conteúdo:** `1200px` centralizado (`120px` de margem lateral em `1440px`).
- **Largura de cards de autenticação e modal:** `440px`.
- **Largura do card principal do Gerador:** `760px`.
- **Largura da tabela em Minhas Desculpas:** `1200px`.

> **Informação não definida no Penpot:** não existem artboards para **tablet** ou **mobile** no arquivo conectado. Para implementação responsiva, recomenda-se adaptar o container de `1200px` com `width: 100%; max-width: 1200px; padding-inline: 16px–24px` em telas menores, empilhando grids de 3 colunas e aplicando scroll horizontal na tabela quando necessário.

---

## 7. Bordas, Raios e Sombras

| Propriedade               | Valor                    | Onde é Utilizado                                                                                                 |
| :------------------------ | :----------------------- | :--------------------------------------------------------------------------------------------------------------- |
| **Border width**          | `1px` (`inner`, `solid`) | Cards, navbars (divisor), inputs, botões outline, modal e toast                                                  |
| **Border radius `6px`**   | `6px`                    | `Button / Danger Outline / Small` e ações da tabela                                                              |
| **Border radius `8px`**   | `8px`                    | `Button / Primary / Medium`, `Button / Secondary / Medium`, `Button / Danger / Medium`, `Button / Icon / Logout` |
| **Border radius `0px`**   | `0px`                    | `Input / Text`, `Input / Password`, `Textarea` (campos de formulário, sem raio no Penpot)                        |
| **Border radius `12px`**  | `12px`                   | Cards informativos da Home e card da tabela                                                                      |
| **Border radius `10px`**  | `10px`                   | `Button / Primary / Large`, `Toast / Success`                                                                    |
| **Border radius `16px`**  | `16px`                   | Cards de Login, Registro, Gerador e `Modal / Confirm Delete`                                                     |
| **Border radius `999px`** | `999px`                  | `Badge / Pill`, `Pill / Filter / Default`, `Pill / Filter / Active`                                              |
| **Sombras (`shadows`)**   | **Nenhuma**              | Todos os boards e componentes do arquivo possuem `shadows: []`                                                   |

---

## 8. Especificações dos Componentes (`Componentes`)

Todos os 18 componentes locais extraídos do Penpot:

| Componente                        | Dimensões (px) | Radius (px) | Flex Layout | Gap (col / row) |
| :-------------------------------- | :------------- | :---------- | :---------- | :-------------- |
| `Brand Logo`                      | `124 × 28`     | `0`         | `row`       | `10 / 0`        |
| `Badge / Pill`                    | `139 × 26`     | `999`       | `row`       | `0 / 0`         |
| `Toast / Success`                 | `213 × 40`     | `10`        | `row`       | `10 / 0`        |
| `Navbar / Deslogado`              | `1440 × 72`    | `0`         | `row`       | `0 / 0`         |
| `Navbar / Autenticado`            | `1440 × 72`    | `0`         | `row`       | `0 / 0`         |
| `Footer`                          | `1440 × 68`    | `0`         | `row`       | `0 / 0`         |
| `Button / Primary / Medium`       | `107 × 35`     | `8`         | `row`       | `0 / 0`         |
| `Button / Primary / Large`        | `132 × 47`     | `10`        | `row`       | `0 / 0`         |
| `Button / Secondary / Medium`     | `75 × 35`      | `8`         | `row`       | `0 / 0`         |
| `Button / Danger / Medium`        | `160 × 37`     | `8`         | `row`       | `0 / 0`         |
| `Button / Danger Outline / Small` | `60 × 26`      | `6`         | `row`       | `0 / 0`         |
| `Button / Icon / Logout`          | `36 × 36`      | `8`         | `row`       | `0 / 0`         |
| `Pill / Filter / Default`         | `84 × 32`      | `999`       | `row`       | `0 / 0`         |
| `Pill / Filter / Active`          | `69 × 32`      | `999`       | `row`       | `0 / 0`         |
| `Input / Text`                    | `320 × 70`     | `0`         | `column`    | `0 / 6`         |
| `Input / Password`                | `320 × 70`     | `0`         | `column`    | `0 / 6`         |
| `Textarea`                        | `400 × 128`    | `0`         | `column`    | `0 / 8`         |
| `Modal / Confirm Delete`          | `440 × 198`    | `16`        | `column`    | `0 / 16`        |

---

## 9. Padrões de Navegação

- **Visitante (Deslogado):** `Navbar / Deslogado` — `Brand Logo` (`DesculpaAi`) à esquerda + botões `Entrar` e `Criar conta` à direita.
- **Usuário Autenticado:** `Navbar / Autenticado` — `Brand Logo` à esquerda + links `Gerador` e `Minhas Desculpas` ao centro (link ativo em `#2563EB`) + e-mail do usuário e botão de ícone `Button / Icon / Logout` à direita.
- **Rodapé:** `Footer` (`1440 × 68px`) com nome da marca à esquerda e copyright à direita.

---

## 10. Boas Práticas de UI/UX e Acessibilidade

- **Contraste:** texto principal (`#0F172A`) sobre branco (`#FFFFFF`) e off-white (`#F8FAFC`) oferece excelente contraste.
- **Feedback imediato:**
  - `Toast / Success` exibido no **canto superior direito** após copiar ou excluir uma desculpa.
  - `Modal / Confirm Delete` obrigatório antes de excluir qualquer registro.
  - Validação visual de senha forte na tela de **Registro**.
- **Foco e teclado:** botões, inputs, pills e ícone de logout devem possuir estados de foco visíveis e `aria-label` (especialmente no `Button / Icon / Logout` e no ícone de mostrar/ocultar senha).

---

## 11. Exemplo Prático de Uso (CSS Tokens)

```css
:root {
  /* A fonte `Inter Tight` é carregada via **Google Fonts** com fallback `sans-serif` (decisão registrada em `TASKS.md`). */
  --color-primary: #2563eb;
  --color-primary-soft-bg: #eff6ff;
  --color-primary-soft-border: #bfdbfe;
  --color-bg: #f8fafc;
  --color-surface: #ffffff;
  --color-border-subtle: #e2e8f0;
  --color-border-control: #cbd5e1;
  --color-text-primary: #0f172a;
  --color-text-secondary: #475569;
  --color-text-muted: #64748b;
  --color-text-placeholder: #94a3b8;
  --color-success: #16a34a;
  --color-success-soft: #bbf7d0;
  --color-danger: #dc2626;
  --color-danger-soft: #fecaca;
  --font-family: "Inter Tight", sans-serif;
  --font-weight-700: 700;
  --font-weight-600: 600;
  --font-weight-400: 400;
}
```

---

## 12. Regras Obrigatórias para Desenvolvimento

1. **Toda nova tela deve respeitar este Design System.**
2. **Componentes existentes devem ser reutilizados** — nunca recrie `Navbar`, `Footer`, `Button`, `Input`, `Toast` ou `Modal` do zero.
3. **Não devem ser criadas variações desnecessárias** de cores, botões ou raios.
4. **O Penpot (`Web Application`) é a referência visual oficial** do projeto.
5. **Novos componentes devem seguir os padrões existentes** (Auto Layout/Flex, bordas `1px`, sem sombras, tipografia `Inter Tight`).
6. **Mantenha consistência entre todas as páginas**, preservando o alinhamento, espaçamentos e hierarquia visual.
7. **Não invente cores, fontes ou espaçamentos** quando já houver definições neste documento.
