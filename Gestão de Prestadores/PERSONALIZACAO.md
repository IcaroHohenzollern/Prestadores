# 🔧 Guia de Personalização

Este documento explica como personalizar o sistema para suas necessidades específicas.

---

## 📝 Adicionar Novos Prestadores

Para adicionar prestadores reais, edite o arquivo `js/data.js`:

```javascript
// Adicione ao array providersData:
{
    id: 115, // Próximo ID disponível
    name: "Nome do Seu Prestador",
    city: "Sua Cidade",
    state: "UF", // Sigla de 2 letras
    lat: -23.5505, // Latitude (use Google Maps para obter)
    lng: -46.6333, // Longitude
    phone: "(11) 9999-9999",
    email: "contato@seuprestador.com.br",
    rating: 4.5, // 1.0 a 5.0
    range: 50, // Raio em km
    classification: "A" // A, B ou C
}
```

### Como Obter Coordenadas:

1. Abra o Google Maps
2. Busque o endereço
3. Clique com botão direito no local
4. Clique em "O que há aqui?"
5. Copie as coordenadas (latitude, longitude)

---

## 🎨 Personalizar Cores

Edite o arquivo `js/app.js` para mudar as cores das classificações:

```javascript
// Linha 8-12
const classificationColors = {
    'A': '#22c55e', // Verde - mude para sua cor
    'B': '#eab308', // Amarelo - mude para sua cor
    'C': '#f97316'  // Laranja - mude para sua cor
};
```

### Cores Sugeridas:

- **Azul**: `#3b82f6`
- **Roxo**: `#8b5cf6`
- **Rosa**: `#ec4899`
- **Vermelho**: `#ef4444`
- **Ciano**: `#06b6d4`

---

## 📐 Ajustar Área de Cobertura Padrão

Para mudar o raio padrão dos círculos, edite `js/app.js`:

```javascript
// Linha 128-129
const circle = L.circle([provider.lat, provider.lng], {
    radius: provider.range * 1000, // Multiplica km por 1000 para metros
    // Para dobrar o raio visualmente: provider.range * 2000
});
```

---

## 🗺️ Mudar Centro Inicial do Mapa

Edite o arquivo `js/app.js`:

```javascript
// Linha 15-16
map = L.map('map').setView([
    -14.2350,  // Latitude central (Brasil)
    -51.9253   // Longitude central (Brasil)
], 4); // Nível de zoom inicial (4 = país inteiro)
```

### Exemplos de Centros:

- **São Paulo**: `[-23.5505, -46.6333, 10]`
- **Rio de Janeiro**: `[-22.9068, -43.1729, 11]`
- **Brasília**: `[-15.7942, -47.8822, 11]`

---

## 🔤 Mudar Textos e Títulos

Edite o arquivo `index.html`:

```html
<!-- Linha 16 - Título da aba -->
<title>Rede Nacional de Prestadores - Serviços de Guincho</title>

<!-- Linha 28 - Título do header -->
<h1>Rede Nacional de Prestadores</h1>

<!-- Linha 38 - Título da sidebar -->
<h2><i class="fas fa-filter"></i> Filtros e Lista</h2>
```

---

## 📱 Ajustar Layout Responsivo

Para mudar os breakpoints mobile/tablet, edite `css/style.css`:

```css
/* Linha 520 - Tablet */
@media (max-width: 1024px) {
    /* Estilos para tablet */
}

/* Linha 535 - Mobile */
@media (max-width: 768px) {
    /* Estilos para mobile */
}

/* Linha 577 - Mobile pequeno */
@media (max-width: 480px) {
    /* Estilos para mobile pequeno */
}
```

---

## 🎯 Adicionar Novos Filtros

Para adicionar um filtro de avaliação, por exemplo:

### 1. Adicione o HTML em `index.html`:

```html
<div class="filter-group">
    <label><i class="fas fa-star"></i> Avaliação Mínima:</label>
    <select id="ratingFilter">
        <option value="">Todas</option>
        <option value="4">4+ estrelas</option>
        <option value="4.5">4.5+ estrelas</option>
        <option value="5">5 estrelas</option>
    </select>
</div>
```

### 2. Adicione a lógica em `js/app.js`:

```javascript
// Na função initFilters, adicione:
document.getElementById('ratingFilter').addEventListener('change', applyFilters);

// Na função applyFilters, adicione:
const ratingFilter = document.getElementById('ratingFilter').value;
const matchRating = !ratingFilter || provider.rating >= parseFloat(ratingFilter);

// E inclua na condição de retorno:
return matchState && matchClassification && matchSearch && matchRating;
```

---

## 🔔 Adicionar Ícone Personalizado

Para usar seu próprio ícone em vez do caminhão:

```javascript
// Em js/app.js, linha 36-37, troque:
<i class="fas fa-truck-pickup" style="font-size: 12px;"></i>

// Por qualquer ícone do Font Awesome:
<i class="fas fa-map-marker-alt" style="font-size: 12px;"></i>
<i class="fas fa-tools" style="font-size: 12px;"></i>
<i class="fas fa-wrench" style="font-size: 12px;"></i>
```

Ver mais ícones em: https://fontawesome.com/icons

---

## 📊 Adicionar Estatísticas

Para mostrar estatísticas no topo, adicione em `index.html` depois da linha 29:

```html
<div class="stats">
    <div class="stat-item">
        <i class="fas fa-star"></i>
        <span>Média: <strong id="avgRating">0</strong></span>
    </div>
    <div class="stat-item">
        <i class="fas fa-circle"></i>
        <span>Cobertura: <strong id="avgRange">0</strong> km</span>
    </div>
</div>
```

E adicione esta função em `js/app.js`:

```javascript
function updateStats() {
    const avgRating = (filteredProviders.reduce((sum, p) => sum + p.rating, 0) / filteredProviders.length).toFixed(1);
    const avgRange = Math.round(filteredProviders.reduce((sum, p) => sum + p.range, 0) / filteredProviders.length);
    
    document.getElementById('avgRating').textContent = avgRating;
    document.getElementById('avgRange').textContent = avgRange;
}

// Chame updateStats() no final de applyFilters()
```

---

## 🌐 Mudar Idioma do Mapa

Para mudar o idioma dos tiles do mapa, edite `js/app.js`:

```javascript
// Linha 18-21, adicione parâmetro de idioma:
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png?lang=pt', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 18
}).addTo(map);
```

---

## 🔐 Adicionar Dados de um Arquivo Externo

Para carregar prestadores de um arquivo JSON:

### 1. Crie um arquivo `prestadores.json`:

```json
[
    {
        "id": 1,
        "name": "Prestador Exemplo",
        "city": "São Paulo",
        "state": "SP",
        "lat": -23.5505,
        "lng": -46.6333,
        "phone": "(11) 9999-9999",
        "email": "contato@exemplo.com",
        "rating": 4.5,
        "range": 50,
        "classification": "A"
    }
]
```

### 2. Modifique `js/app.js`:

```javascript
// No início do arquivo:
let providersData = [];

// Adicione antes de initMap():
async function loadData() {
    const response = await fetch('prestadores.json');
    providersData = await response.json();
    initMap();
}

// No DOMContentLoaded:
document.addEventListener('DOMContentLoaded', () => {
    loadData(); // em vez de initMap()
});
```

---

## 🎨 Mudar Tema do Mapa

Para usar um tema diferente do OpenStreetMap:

```javascript
// Substitua a linha 18-21 em js/app.js por:

// Tema Escuro (CartoDB Dark):
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© OpenStreetMap, © CartoDB',
    maxZoom: 18
}).addTo(map);

// Tema Claro (CartoDB Light):
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '© OpenStreetMap, © CartoDB',
    maxZoom: 18
}).addTo(map);

// Tema Satélite (Esri):
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles © Esri',
    maxZoom: 18
}).addTo(map);
```

---

## 💾 Salvar Preferências do Usuário

Para salvar filtros selecionados:

```javascript
// Adicione em js/app.js:

// Salvar preferências
function savePreferences() {
    const prefs = {
        state: document.getElementById('stateFilter').value,
        classification: document.getElementById('classificationFilter').value
    };
    localStorage.setItem('mapPreferences', JSON.stringify(prefs));
}

// Carregar preferências
function loadPreferences() {
    const prefs = JSON.parse(localStorage.getItem('mapPreferences'));
    if (prefs) {
        document.getElementById('stateFilter').value = prefs.state || '';
        document.getElementById('classificationFilter').value = prefs.classification || '';
        applyFilters();
    }
}

// Chame loadPreferences() no initFilters()
// Chame savePreferences() no applyFilters()
```

---

## 📞 Adicionar Integração com WhatsApp

Para permitir contato direto via WhatsApp, edite a função `createPopupContent` em `js/app.js`:

```javascript
// Adicione após a linha do telefone:
<p style="margin: 5px 0;">
    <strong><i class="fab fa-whatsapp"></i> WhatsApp:</strong><br/>
    <a href="https://wa.me/55${provider.phone.replace(/\D/g, '')}" 
       target="_blank" 
       style="color: #25d366;">
        Enviar mensagem
    </a>
</p>
```

---

## 🎯 Dicas Importantes:

1. **Sempre faça backup** antes de modificar arquivos
2. **Teste as mudanças** em um navegador moderno
3. **Valide coordenadas** antes de adicionar prestadores
4. **Mantenha consistência** nas classificações (A, B, C)
5. **Use IDs únicos** para cada prestador

---

**Para dúvidas técnicas, consulte a documentação completa no `README.md`**
