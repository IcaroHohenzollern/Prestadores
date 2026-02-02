# 🚛 Rede Nacional de Prestadores - Serviços de Guincho

Sistema web interativo de gerenciamento e visualização de prestadores de serviços de guincho em todo o Brasil.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades Implementadas](#funcionalidades-implementadas)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Estrutura de Dados](#estrutura-de-dados)
- [Como Usar](#como-usar)
- [Navegação e Filtros](#navegação-e-filtros)
- [Características Técnicas](#características-técnicas)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Próximos Passos](#próximos-passos)

---

## 🎯 Sobre o Projeto

Este projeto oferece uma solução completa para visualização e gerenciamento de uma rede nacional de prestadores de serviços de guincho. O sistema apresenta **114 prestadores fictícios** distribuídos estrategicamente em todas as regiões do Brasil, abrangendo os **27 estados** (incluindo DF).

### 🗺️ Cobertura Nacional

O mapa cobre todas as 5 regiões brasileiras:
- **Norte**: AC, AM, AP, PA, RO, RR, TO
- **Nordeste**: AL, BA, CE, MA, PB, PE, PI, RN, SE
- **Centro-Oeste**: DF, GO, MT, MS
- **Sudeste**: ES, MG, RJ, SP
- **Sul**: PR, RS, SC

---

## ✅ Funcionalidades Implementadas

### 🗺️ Mapa Interativo

- **Visualização Geográfica**: Mapa centralizado no Brasil usando Leaflet.js com OpenStreetMap
- **Marcadores Customizados**: Ícones coloridos indicando prioridade/classificação
  - 🟢 Verde: Prioridade A (Excelente)
  - 🟡 Amarelo: Prioridade B (Bom)
  - 🟠 Laranja: Prioridade C (Regular)
- **Círculos de Cobertura**: Visualização das áreas de atuação (raio em km)
- **Popups Informativos**: Detalhes completos ao clicar nos marcadores

### 🔍 Sistema de Filtros

- **Filtro por Estado**: Seleção de estados específicos (27 opções)
- **Filtro por Classificação**: Prioridade A, B ou C
- **Busca por Cidade**: Campo de busca em tempo real
- **Limpeza de Filtros**: Botão para resetar todos os filtros
- **Zoom Automático**: Ajuste automático do mapa baseado nos filtros ativos

### 📱 Painel Lateral

- **Lista de Prestadores**: Visualização organizada de todos os prestadores filtrados
- **Informações Resumidas**: Nome, localização, avaliação e classificação
- **Interação Bidirecional**: 
  - Clique na lista → centraliza no mapa
  - Clique no mapa → destaca na lista
- **Scroll Suave**: Navegação fluida na lista

### 📊 Informações Detalhadas

Cada prestador contém:
- Nome do estabelecimento
- Cidade e Estado
- Telefone (clicável)
- Email (clicável)
- Avaliação (1-5 estrelas)
- Range de atuação (raio em km)
- Classificação de prioridade (A, B, C)

### 🎛️ Controles do Mapa

- **Centralizar Brasil**: Retorna à visualização completa do país
- **Toggle de Áreas**: Mostrar/ocultar círculos de cobertura
- **Zoom e Pan**: Navegação livre pelo mapa
- **Responsividade**: Layout adaptável para desktop, tablet e mobile

---

## 🛠️ Tecnologias Utilizadas

### Frontend
- **HTML5**: Estrutura semântica
- **CSS3**: Estilização moderna com gradientes e animações
- **JavaScript (ES6+)**: Lógica da aplicação

### Bibliotecas
- **Leaflet.js 1.9.4**: Biblioteca de mapas interativos
- **OpenStreetMap**: Camada de mapa base
- **Font Awesome 6.4.0**: Ícones
- **Google Fonts (Inter)**: Tipografia

### Recursos
- Design responsivo (mobile-first)
- Animações CSS suaves
- Eventos interativos JavaScript
- Filtragem em tempo real

---

## 📊 Estrutura de Dados

### Modelo de Prestador

```javascript
{
    id: Number,                    // ID único
    name: String,                  // Nome do prestador
    city: String,                  // Cidade
    state: String,                 // Sigla do estado (2 letras)
    lat: Number,                   // Latitude
    lng: Number,                   // Longitude
    phone: String,                 // Telefone formatado
    email: String,                 // Email de contato
    rating: Number,                // Avaliação (1.0-5.0)
    range: Number,                 // Range de atuação (km)
    classification: String         // A, B ou C
}
```

### Distribuição por Região

- **Região Norte**: 16 prestadores
- **Região Nordeste**: 29 prestadores
- **Região Centro-Oeste**: 14 prestadores
- **Região Sudeste**: 32 prestadores
- **Região Sul**: 23 prestadores

**Total**: 114 prestadores

### Classificações

- **Prioridade A** (Verde): 52 prestadores (~46%)
- **Prioridade B** (Amarelo): 45 prestadores (~39%)
- **Prioridade C** (Laranja): 17 prestadores (~15%)

---

## 🚀 Como Usar

### Acesso Básico

**Opção 1: Página de Início (Recomendado)**
1. Abra o arquivo `inicio.html` no navegador
2. Veja a página de boas-vindas com links para toda documentação
3. Clique em "ABRIR SISTEMA PRINCIPAL" para acessar o mapa

**Opção 2: Acesso Direto**
1. Abra o arquivo `index.html` no navegador
2. O mapa carregará automaticamente com todos os prestadores
3. Use os controles laterais para filtrar e buscar
4. Clique nos marcadores para ver detalhes

### Navegação no Mapa

- **Zoom In/Out**: Use a roda do mouse ou os botões +/-
- **Pan (Arrastar)**: Clique e arraste o mapa
- **Centralizar**: Clique no botão 🌎 para voltar à visão do Brasil
- **Toggle Áreas**: Clique no botão ⭕ para mostrar/ocultar cobertura

### Filtros Disponíveis

#### 1. Filtro por Estado
- Dropdown com todos os 27 estados
- Atualização instantânea no mapa e lista

#### 2. Filtro por Classificação
- Prioridade A (Excelente)
- Prioridade B (Bom)
- Prioridade C (Regular)

#### 3. Busca por Cidade
- Digite o nome da cidade
- Busca em tempo real
- Funciona também com nome do prestador

### Interações

#### Clique no Marcador
- Abre popup com informações detalhadas
- Destaca o prestador na lista lateral
- Scroll automático até o item

#### Clique na Lista
- Centraliza o mapa no prestador
- Abre popup automaticamente
- Aplica zoom adequado (nível 10)

---

## 🎨 Características Técnicas

### Design Responsivo

#### Desktop (> 1024px)
- Sidebar de 380px
- Mapa ocupando espaço restante
- Layout horizontal

#### Tablet (768px - 1024px)
- Sidebar de 320px
- Layout adaptado

#### Mobile (< 768px)
- Layout vertical
- Sidebar: 40-50% da altura
- Mapa: 50-60% da altura

### Performance

- **Marcadores Otimizados**: Criação dinâmica com cache
- **Filtragem Eficiente**: Algoritmo de busca otimizado
- **Lazy Loading**: Popups carregados sob demanda
- **Animações Suaves**: CSS transitions e transforms

### Acessibilidade

- Contraste adequado (WCAG 2.1)
- Foco visível em elementos interativos
- Textos alternativos em ícones
- Hierarquia semântica de headings

### Navegadores Suportados

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

---

## 📁 Estrutura do Projeto

```
projeto/
│
├── index.html              # Página principal
│
├── css/
│   └── style.css          # Estilos completos (responsivo)
│
├── js/
│   ├── data.js            # Dados dos prestadores (114 registros)
│   └── app.js             # Lógica da aplicação
│
└── README.md              # Documentação
```

### Arquivos Principais

#### `index.html`
- Estrutura HTML5 semântica
- Integração com Leaflet.js e Font Awesome
- Header, sidebar e mapa

#### `css/style.css`
- Reset CSS
- Estilos do header e sidebar
- Componentes de filtro e lista
- Mapa e controles
- Media queries responsivas
- Animações

#### `js/data.js`
- Array com 114 prestadores
- Coordenadas geográficas precisas
- Lista de estados brasileiros

#### `js/app.js`
- Inicialização do mapa Leaflet
- Criação de marcadores customizados
- Sistema de filtros
- Gerenciamento de eventos
- Atualização de UI

---

## 🔮 Próximos Passos

### Melhorias Sugeridas

#### 🎯 Funcionalidades Adicionais

1. **Rotas e Direções**
   - Integração com API de rotas
   - Calcular distância entre prestadores
   - Tempo estimado de chegada

2. **Clustering de Marcadores**
   - Agrupar marcadores próximos
   - Melhorar performance em zoom out
   - Indicadores numéricos de clusters

3. **Estatísticas e Dashboard**
   - Gráficos de distribuição por estado
   - Métricas de cobertura nacional
   - Análise de ratings médios

4. **Modo Noturno**
   - Toggle dark/light mode
   - Mapa com tema escuro
   - Salvamento de preferência

5. **Exportação de Dados**
   - Exportar lista filtrada para PDF
   - Gerar relatórios
   - Download de dados em CSV/JSON

#### 🔧 Melhorias Técnicas

1. **Backend Integration**
   - API RESTful para CRUD de prestadores
   - Autenticação e autorização
   - Banco de dados real

2. **Dados Dinâmicos**
   - Sistema de cadastro de prestadores
   - Upload de dados em lote
   - Validação de coordenadas

3. **Geolocalização**
   - Encontrar prestador mais próximo
   - Permissão de localização do usuário
   - Sugestões baseadas em proximidade

4. **PWA (Progressive Web App)**
   - Funcionamento offline
   - Instalável no dispositivo
   - Cache de mapa e dados

5. **Testes Automatizados**
   - Testes unitários (Jest)
   - Testes E2E (Cypress)
   - CI/CD pipeline

#### 🎨 Design

1. **Animações Avançadas**
   - Transições de marcadores
   - Loading states
   - Micro-interações

2. **Customização**
   - Temas de cores
   - Logos personalizados
   - Branding corporativo

3. **Acessibilidade WCAG 2.1 AAA**
   - Screen reader otimizado
   - Navegação por teclado completa
   - Alto contraste opcional

---

## 📞 Informações de Contato

Sistema desenvolvido para gerenciamento de prestadores de serviço de guincho em todo o território nacional brasileiro.

---

## 📄 Licença

Projeto de demonstração - Dados fictícios gerados para fins educacionais.

---

## 🏆 Status do Projeto

✅ **COMPLETO E FUNCIONAL**

Todas as funcionalidades principais foram implementadas:
- ✅ Mapa interativo do Brasil
- ✅ 114 prestadores fictícios em todos os estados
- ✅ Sistema completo de filtros
- ✅ Marcadores coloridos por prioridade
- ✅ Círculos de área de cobertura
- ✅ Popups informativos detalhados
- ✅ Painel lateral com lista interativa
- ✅ Busca em tempo real
- ✅ Design responsivo mobile-first
- ✅ Interface profissional e moderna

---

**Desenvolvido com ❤️ para gerenciamento eficiente de redes de prestadores de serviço**
