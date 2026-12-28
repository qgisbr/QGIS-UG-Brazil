# 🌐 Site do Grupo de Usuários QGIS Brasil

Repositório oficial do site do **Grupo de Usuários QGIS Brasil**, construído com [Hugo](https://gohugo.io/) a partir do template oficial [QGIS-User-Group-Website](https://github.com/QGIS/QGIS-User-Group-Website) e do tema `qgis-website-theme`.

- **Site oficial (em preparação):** `https://br.qgis.org/`
- **Pré-visualização (GitHub Pages):** `https://qgisbr.github.io/QGIS-UG-Brazil/`

---

## 🎯 Pré-requisitos

- **Hugo Extended** (versão `0.139.0` ou superior — necessária para compilar SCSS/SASS)
- **Git**

---

## 💻 Como rodar localmente

1. **Clone o repositório com o submódulo do tema:**
   ```bash
   git clone --recurse-submodules https://github.com/qgisbr/QGIS-UG-Brazil.git
   cd QGIS-UG-Brazil
   ```
   *(Se já clonou sem `--recurse-submodules`, execute `git submodule update --init --recursive`.)*

2. **Inicie o servidor local do Hugo:**
   ```bash
   hugo server --config config.toml,config/config.dev.toml --disableFastRender
   ```

3. **Acesse no navegador:** `http://localhost:8000` (ou a porta exibida no terminal).

---

## 📂 Estrutura principal

- `config.toml` — Configurações gerais, idioma (`pt-BR`), paleta e menu principal
- `static/config/navigation.json` — Configuração do menu mobile
- `content/_index.md` — Página inicial
- `content/about.md` — Sobre Nós (história, governança, frentes atuais, membros honorários e registro histórico)
- `content/case-studies.md` — Casos de Estudo no Brasil
- `content/events.md` e `content/eventos/` — Agenda de eventos e histórico de edições anteriores
- `content/community.md` — Ecossistema e canais da comunidade
- `content/censo.md` — Censo de Usuários QGIS Brasil 2026
- `content/tutorials.md` — Tutoriais da comunidade
- `content/learning-resources.md` — Recursos de aprendizagem em português (baseados em [osgeobrasil/lista-foss4g](https://github.com/osgeobrasil/lista-foss4g))
- `content/blog/` — Publicações e novidades
- `content/rules.md` — Código de conduta e regras dos canais ([qgisbr/regras-canais](https://github.com/qgisbr/regras-canais))
- `layouts/404.html` — Página 404 personalizada

---

## 🤝 Como contribuir

Contribuições da comunidade são muito bem-vindas! Você pode:

1. Abrir uma *Issue* ou enviar um **Pull Request** com novos **Casos de Estudo**, **Tutoriais**, **Eventos**, **Recursos** ou artigos para o **Blog**.
2. Enviar sugestões, correções ou materiais diretamente para [comunidade@qgisbrasil.org](mailto:comunidade@qgisbrasil.org).

---

## 💬 Canais da Comunidade

- **Lista de e-mail:** [Google Groups QGIS Brasil](https://groups.google.com/group/qgisbrasil)
- **Telegram:** [t.me/thinkfreeqgis](https://t.me/thinkfreeqgis)
- **Instagram:** [@qgisbr](https://instagram.com/qgisbr)
- **E-mail:** [comunidade@qgisbrasil.org](mailto:comunidade@qgisbrasil.org)

---

## 📜 Licença

Este projeto está licenciado sob a [Licença MIT](./LICENSE).
