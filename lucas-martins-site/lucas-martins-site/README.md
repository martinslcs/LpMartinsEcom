# Lucas Martins — Landing Page

Site de networking para e-commerce e Mercado Livre.

## Estrutura do projeto

```
lucas-martins-site/
├── index.html              # Página principal
├── vercel.json             # Configuração do Vercel
├── README.md               # Este arquivo
└── assets/
    ├── css/
    │   └── style.css       # Todos os estilos
    ├── js/
    │   └── main.js         # Cursor, animações, scroll
    └── img/
        └── logo.png        # Logo da marca
```

## Deploy no Vercel

### Opção 1 — Upload direto (mais fácil)
1. Acesse [vercel.com](https://vercel.com) e crie uma conta gratuita
2. Clique em **Add New → Project**
3. Escolha **Upload** e selecione a pasta `lucas-martins-site`
4. Clique em **Deploy**
5. Pronto! Seu site estará em `lucas-martins.vercel.app`

### Opção 2 — Via GitHub (recomendado para atualizações frequentes)
1. Crie um repositório no [GitHub](https://github.com)
2. Faça upload da pasta do projeto
3. No Vercel, importe o repositório
4. A cada push no GitHub, o site atualiza automaticamente

## Como atualizar o site

- **Textos e links**: edite o `index.html`
- **Estilos e cores**: edite `assets/css/style.css`
- **Animações e cursor**: edite `assets/js/main.js`
- **Logo**: substitua `assets/img/logo.png`

## Personalizar

### Adicionar link de agendamento
No `index.html`, encontre o item 04 da seção de contato e substitua `href="#"` pelo seu link do Calendly ou Cal.com:
```html
<a href="https://calendly.com/seu-usuario" class="clink" target="_blank">
```

### Trocar domínio
Após o deploy no Vercel:
1. Compre um domínio em [registro.br](https://registro.br) (~R$40/ano)
2. No Vercel: **Settings → Domains → Add Domain**
3. Aponte o DNS conforme instruído
4. SSL ativado automaticamente

## Contato
- WhatsApp: +55 11 94957-3054
- E-mail: martinslucasds@hotmail.com
- Instagram: @ecom.lucasmartins
