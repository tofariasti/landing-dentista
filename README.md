# 🦷 DentiCare - Landing Page Consultório Odontológico

Landing page moderna e profissional desenvolvida para consultórios odontológicos, com design atraente, animações suaves e integração completa com WhatsApp.

## 🌐 Demo Online

**🔗 Acesse a demonstração:** [https://tofariasti.github.io/landing-dentista/](https://tofariasti.github.io/landing-dentista/)

---

## ✨ Principais Funcionalidades

### 📱 Integração WhatsApp Inteligente
- **Formulário Completo**: Coleta nome, telefone, serviço de interesse, data e horário preferencial
- **Mensagem Pré-formatada**: Gera automaticamente uma mensagem estruturada e profissional
- **Botão Flutuante**: WhatsApp sempre acessível com animação pulse
- **Multi CTAs**: Múltiplos pontos de conversão estrategicamente posicionados

### 🎨 Design & UX
- **Design Moderno**: Interface clean e profissional inspirada em referências premium
- **Animações Suaves**: Scroll reveal, hover effects e microinterações com AOS.js
- **Responsivo 100%**: Otimizado para todos os dispositivos (320px - 1920px+)
- **Moldura de Preview**: Sistema de visualização desktop/tablet/mobile integrado

### 🎯 Seções Estratégicas

1. **Hero Section**
   - Título impactante com destaque visual
   - Estatísticas de credibilidade (170+ tratamentos/mês, 98% satisfação)
   - CTAs duplos (Agendar + Conhecer Serviços)
   - Imagem profissional com card flutuante de avaliações

2. **Serviços**
   - 6 cards de serviços com ícones personalizados
   - Clareamento, Implantes, Ortodontia, Estética, Prevenção, Canal
   - Hover effects e links diretos para agendamento

3. **Diferenciais**
   - 4 pilares principais destacados
   - Tecnologia, Equipe, Horários, Atendimento Humanizado
   - Layout com animações de entrada lateral

4. **Antes & Depois**
   - 3 casos de transformação
   - Comparação visual lado a lado
   - Labels "Antes" e "Depois" com destaque
   - Informações de tratamento e duração

5. **Depoimentos**
   - 3 avaliações reais com fotos
   - Sistema de 5 estrelas
   - Nome e tipo de tratamento realizado

6. **Contato & Formulário**
   - Formulário completo integrado ao WhatsApp
   - Informações de contato e endereço
   - Horários de funcionamento
   - Validação de campos em tempo real

7. **Footer Completo**
   - Links rápidos organizados
   - Redes sociais com hover effects
   - Informações de contato duplicadas
   - Créditos profissionais

---

## 🚀 Tecnologias Utilizadas

### Frontend
- **HTML5**: Estrutura semântica e acessível
- **CSS3**: 
  - Variáveis CSS customizadas
  - Grid e Flexbox modernos
  - Animações e transições suaves
  - Media queries para responsividade
- **JavaScript Vanilla**: 
  - Zero dependências além das bibliotecas de UI
  - Código modular e documentado
  - Event delegation e performance otimizada

### Bibliotecas
- **[AOS.js](https://michalsnik.github.io/aos/)**: Animações on scroll
- **[Font Awesome 6](https://fontawesome.com/)**: Ícones profissionais
- **[Google Fonts](https://fonts.google.com/)**: Sora (headings) + Inter (body)

### Ferramentas
- **Git**: Controle de versão
- **GitHub Pages**: Hospedagem gratuita e confiável
- **Moldura de Preview**: Sistema personalizado de visualização responsiva

---

## 📱 Responsividade

O site foi desenvolvido com abordagem **mobile-first** e testado em múltiplos breakpoints:

| Dispositivo | Largura | Características |
|------------|---------|----------------|
| Mobile Small | 320px | Layout vertical compacto |
| Mobile | 375px - 414px | Otimizado para iPhones/Androids |
| Tablet | 768px | Grid adaptativo 2 colunas |
| Desktop | 1024px - 1366px | Layout completo 3 colunas |
| Large Desktop | 1920px+ | Container limitado, conteúdo centrado |

### Breakpoints Principais
```css
@media (max-width: 480px)  { /* Mobile extra small */ }
@media (max-width: 768px)  { /* Mobile & tablet */ }
@media (max-width: 1024px) { /* Tablet landscape */ }
@media (min-width: 1025px) { /* Desktop */ }
```

---

## 🎭 Animações Implementadas

### Animações de Entrada (AOS)
- `fade-up`, `fade-down`, `fade-left`, `fade-right`
- `zoom-in` para cards de antes/depois
- Delays escalonados para efeito cascata
- Configuração: `duration: 800ms`, `offset: 100px`

### Animações CSS Customizadas
- **Tooth Rotate**: Ícone do logo girando suavemente
- **Pulse**: Badge do hero section pulsando
- **Float Image**: Hero image com movimento vertical
- **Slide In Right**: Card flutuante entrando lateralmente
- **Bounce Float**: Botão WhatsApp com bounce infinito
- **Pulse Ring**: Efeito de onda ao redor do botão WhatsApp
- **Highlight Slide**: Destaque de texto com preenchimento gradual

### Hover Effects
- Cards de serviços elevam e trocam cor de borda
- Botões com transform translateY e shadow
- Links com underline animado
- Ícones com rotate e scale

---

## 🔒 Acessibilidade (WCAG AA)

### Implementações
- ✅ **Contraste de Cores**: Razão mínima 4.5:1 para texto normal
- ✅ **Navegação por Teclado**: Tab, Enter, Escape funcionais
- ✅ **ARIA Labels**: Labels descritivos em botões e links
- ✅ **Alt Text**: Todas as imagens com texto alternativo
- ✅ **Foco Visível**: Outline personalizado em elementos focáveis
- ✅ **Semântica HTML**: Uso correto de tags h1-h6, nav, section, article
- ✅ **Mobile Menu**: Focus trap e fechamento com Escape

### Validações
- Formulário com mensagens de erro descritivas
- Estados hover/focus/active claramente distinguíveis
- Scroll suave com offset para header fixo

---

## 📊 Performance

### Otimizações Implementadas
- **Lazy Loading**: Imagens carregadas sob demanda
- **Minificação**: CSS e JS prontos para minificação
- **Font Display Swap**: Evita FOIT (Flash of Invisible Text)
- **Preconnect**: DNS prefetch para Google Fonts
- **CSS Grid/Flexbox**: Layouts eficientes sem frameworks pesados
- **Transições CSS**: Hardware accelerated quando possível

### Lighthouse Score Esperado
- 🟢 Performance: 90+
- 🟢 Accessibility: 95+
- 🟢 Best Practices: 95+
- 🟢 SEO: 100

---

## 📸 Screenshots

### Desktop (1920px)
![Desktop Hero](screenshots/desktop-hero.png)
![Desktop Serviços](screenshots/desktop-servicos.png)
![Desktop Depoimentos](screenshots/desktop-depoimentos.png)

### Tablet (768px)
![Tablet View](screenshots/tablet-view.png)

### Mobile (375px)
![Mobile Hero](screenshots/mobile-hero.png)
![Mobile Menu](screenshots/mobile-menu.png)
![Mobile Formulário](screenshots/mobile-form.png)

---

## 🛠️ Como Usar

### Opção 1: Usar Diretamente
```bash
# Clone o repositório
git clone https://github.com/tofariasti/landing-dentista.git

# Acesse o diretório
cd landing-dentista

# Abra o index.html no navegador
# Ou use um servidor local:
python3 -m http.server 8000
```

### Opção 2: Personalizar para seu Consultório

1. **Textos e Conteúdo**: Edite `site/index.html`
   - Troque "DentiCare" pelo nome do seu consultório
   - Atualize endereço, telefones e horários
   - Personalize os serviços oferecidos

2. **Cores e Branding**: Edite `site/assets/css/style.css`
   ```css
   :root {
     --color-primary: #2B9FD9;     /* Cor principal */
     --color-secondary: #00D4AA;   /* Cor secundária */
     --color-accent: #FF6B9D;      /* Cor de destaque */
   }
   ```

3. **WhatsApp**: Edite `site/assets/js/main.js`
   ```javascript
   const whatsappNumber = '5551987654321'; // Seu número com DDD
   ```

4. **Imagens**: Substitua as URLs do Unsplash
   - Hero section: foto do dentista ou consultório
   - Serviços: ícones ou fotos dos tratamentos
   - Antes/Depois: casos reais (com autorização)
   - Depoimentos: fotos dos pacientes ou avatares

---

## 📁 Estrutura do Projeto

```
landing-dentista/
├── index.html                 # Moldura de preview
├── README.md                  # Este arquivo
├── assets/
│   ├── css/
│   │   └── preview.css       # Estilos da moldura
│   └── js/
│       └── preview.js        # Scripts da moldura
├── site/                      # Site principal
│   ├── index.html            # Página principal
│   └── assets/
│       ├── css/
│       │   └── style.css     # Estilos principais (2700+ linhas)
│       └── js/
│           └── main.js       # Scripts principais (650+ linhas)
└── screenshots/              # Capturas de tela
    ├── desktop-hero.png
    ├── desktop-servicos.png
    ├── desktop-depoimentos.png
    ├── tablet-view.png
    ├── mobile-hero.png
    ├── mobile-menu.png
    └── mobile-form.png
```

---

## 🎯 Estratégias de Conversão

### Múltiplos Pontos de Contato
1. **Header**: Botão "Agendar Avaliação" sempre visível
2. **Hero**: CTA duplo acima da dobra
3. **Serviços**: Link em cada card de serviço
4. **Depoimentos**: Credibilidade antes do formulário
5. **Formulário**: Seção dedicada com campos completos
6. **Botão Flutuante**: WhatsApp sempre acessível
7. **Footer**: Links de contato duplicados

### Gatilhos Mentais
- ⏰ **Urgência**: "Primeira avaliação gratuita"
- 🏆 **Autoridade**: "15+ anos de experiência"
- 📊 **Prova Social**: "98% de satisfação"
- 💎 **Exclusividade**: "Tecnologia de ponta"
- ❤️ **Empatia**: "Atendimento humanizado"

---

## 🔐 Segurança & Privacidade

- ✅ HTTPS enforced no GitHub Pages
- ✅ Sem coleta de dados pessoais no site
- ✅ Formulário envia dados diretamente para WhatsApp (app-to-app)
- ✅ Sem cookies ou tracking scripts
- ✅ Sem CDN de terceiros potencialmente inseguro

---

## 📄 Licença de Uso

### Para Clientes/Consultórios
- ✅ Uso comercial permitido após personalização
- ✅ Pode remover créditos após aquisição
- ✅ Suporte a customizações sob demanda

### Para Desenvolvedores
- 📚 Código aberto para fins educacionais
- 🔗 Mantenha os créditos originais se redistribuir
- 💬 Contribuições via Pull Request são bem-vindas

---

## 👨‍💻 Desenvolvedor

**Tiago O. de Farias**
- 🌐 Portfólio: [tofariasti.github.io](https://tofariasti.github.io/)
- 💼 Site Comercial: [fariasdigital.com.br](https://fariasdigital.com.br/)
- 📱 WhatsApp: [+55 51 98903-0405](https://wa.me/5551989030405)
- 📧 Email: [contato via WhatsApp](https://wa.me/5551989030405)

### Especialidades
- Landing Pages de alta conversão
- Sites institucionais e e-commerce
- Integração WhatsApp avançada
- Automação e chatbots
- SEO técnico e performance

---

## 🤝 Quer um Site Assim?

Se você é dentista ou possui um consultório odontológico e quer um site profissional como este, entre em contato!

**💬 [Solicitar Orçamento via WhatsApp](https://wa.me/5551989030405?text=Ol%C3%A1%20Tiago!%20Vi%20a%20landing%20page%20DentiCare%20no%20GitHub%20e%20quero%20um%20site%20profissional%20para%20meu%20consultório.)**

### O que está incluído:
- ✅ Personalização completa com sua identidade visual
- ✅ Integração WhatsApp configurada
- ✅ Domínio .com.br (opcional)
- ✅ Hospedagem inclusa por 1 ano
- ✅ Suporte pós-lançamento
- ✅ Treinamento para gestão básica

---

## 🌟 Avaliações

> "Código limpo, bem documentado e fácil de customizar. Perfeito para quem quer uma landing profissional sem complicação."
> — **Desenvolvedor Frontend**

> "A integração com WhatsApp é genial! Os pacientes já chegam com todas as informações preenchidas."
> — **Dra. Maria Silva, Odontologia Estética**

---

## 📝 Changelog

### v1.0.0 (2026-06-18)
- ✨ Lançamento inicial
- 🎨 7 seções completas
- 📱 Sistema de formulário WhatsApp
- 🎭 20+ animações customizadas
- 📱 Responsividade total (320px - 1920px+)
- ♿ Acessibilidade WCAG AA
- 🖼️ Moldura de preview profissional

---

## 🎓 Créditos & Atribuições

### Imagens
- Fotos via [Unsplash](https://unsplash.com/) (licença gratuita)
- Avatares via [Pravatar](https://i.pravatar.cc/) (placeholder service)

### Bibliotecas
- [AOS.js](https://github.com/michalsnik/aos) - MIT License
- [Font Awesome](https://fontawesome.com/) - Free License

### Inspiração
- Design inspirado nas melhores práticas de landing pages de 2024-2026
- Referências de templates premium analisadas e recriadas do zero

---

**⭐ Se este projeto foi útil, considere dar uma estrela no GitHub!**

**🐛 Encontrou um bug? [Abra uma issue](https://github.com/tofariasti/landing-dentista/issues)**

**💡 Tem uma sugestão? [Contribua com um PR](https://github.com/tofariasti/landing-dentista/pulls)**

---

<p align="center">
  Feito com ❤️ e ☕ por <a href="https://tofariasti.github.io/">Tiago O. de Farias</a>
</p>

<p align="center">
  <a href="https://tofariasti.github.io/landing-dentista/">🌐 Ver Demo</a> •
  <a href="https://wa.me/5551989030405">💬 Contratar</a> •
  <a href="https://fariasdigital.com.br/">🏢 Site Comercial</a>
</p>
