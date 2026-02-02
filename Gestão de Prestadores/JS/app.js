// Mapa Interativo de Prestadores de Serviço de Guincho - Brasil
let map;
let markers = [];
let circles = [];
let filteredProviders = [...providersData];
let showRanges = true;

// Cores por classificação
const classificationColors = {
    'A': '#22c55e', // Verde
    'B': '#eab308', // Amarelo
    'C': '#f97316'  // Laranja
};

// Inicializar mapa
function initMap() {
    // Criar mapa centrado no Brasil
    map = L.map('map').setView([-14.2350, -51.9253], 4);

    // Adicionar camada do OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(map);

    // Carregar marcadores
    loadMarkers();
    
    // Inicializar filtros
    initFilters();
    
    // Atualizar contadores
    updateCounters();
}

// Criar ícone customizado por classificação
function createCustomIcon(classification) {
    const color = classificationColors[classification];
    
    return L.divIcon({
        className: 'custom-marker',
        html: `
            <div style="
                background-color: ${color};
                width: 30px;
                height: 30px;
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                border: 3px solid white;
                box-shadow: 0 2px 5px rgba(0,0,0,0.3);
            ">
                <div style="
                    transform: rotate(45deg);
                    text-align: center;
                    line-height: 24px;
                    color: white;
                    font-size: 16px;
                    font-weight: bold;
                ">
                    <i class="fas fa-truck-pickup" style="font-size: 12px;"></i>
                </div>
            </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30]
    });
}

// Criar popup de informações
function createPopupContent(provider) {
    const stars = '⭐'.repeat(Math.round(provider.rating));
    
    return `
        <div class="popup-content">
            <h3 style="margin: 0 0 10px 0; color: #1e293b; font-size: 16px;">
                <i class="fas fa-truck-pickup" style="color: ${classificationColors[provider.classification]};"></i>
                ${provider.name}
            </h3>
            <div style="font-size: 13px; color: #475569; line-height: 1.8;">
                <p style="margin: 5px 0;">
                    <strong><i class="fas fa-map-marker-alt"></i> Localização:</strong><br/>
                    ${provider.city} - ${provider.state}
                </p>
                <p style="margin: 5px 0;">
                    <strong><i class="fas fa-phone"></i> Telefone:</strong><br/>
                    <a href="tel:${provider.phone}" style="color: #2563eb;">${provider.phone}</a>
                </p>
                <p style="margin: 5px 0;">
                    <strong><i class="fas fa-envelope"></i> Email:</strong><br/>
                    <a href="mailto:${provider.email}" style="color: #2563eb; font-size: 11px;">${provider.email}</a>
                </p>
                <p style="margin: 5px 0;">
                    <strong><i class="fas fa-star"></i> Avaliação:</strong><br/>
                    ${stars} (${provider.rating}/5.0)
                </p>
                <p style="margin: 5px 0;">
                    <strong><i class="fas fa-circle"></i> Área de Atuação:</strong><br/>
                    Raio de ${provider.range} km
                </p>
                <p style="margin: 5px 0;">
                    <strong><i class="fas fa-award"></i> Classificação:</strong><br/>
                    <span style="
                        background: ${classificationColors[provider.classification]};
                        color: white;
                        padding: 2px 8px;
                        border-radius: 4px;
                        font-weight: bold;
                    ">Prioridade ${provider.classification}</span>
                </p>
            </div>
        </div>
    `;
}

// Carregar marcadores no mapa
function loadMarkers() {
    // Limpar marcadores e círculos existentes
    markers.forEach(marker => map.removeLayer(marker));
    circles.forEach(circle => map.removeLayer(circle));
    markers = [];
    circles = [];

    // Adicionar marcadores para cada prestador filtrado
    filteredProviders.forEach(provider => {
        // Criar marcador
        const marker = L.marker([provider.lat, provider.lng], {
            icon: createCustomIcon(provider.classification)
        });

        // Adicionar popup
        marker.bindPopup(createPopupContent(provider), {
            maxWidth: 300,
            className: 'custom-popup'
        });

        // Adicionar ao mapa
        marker.addTo(map);
        markers.push(marker);

        // Criar círculo de range
        const circle = L.circle([provider.lat, provider.lng], {
            radius: provider.range * 1000, // Converter km para metros
            color: classificationColors[provider.classification],
            fillColor: classificationColors[provider.classification],
            fillOpacity: 0.1,
            weight: 1,
            opacity: 0.3
        });

        if (showRanges) {
            circle.addTo(map);
        }
        circles.push(circle);

        // Adicionar evento de click no marcador para destacar na lista
        marker.on('click', () => {
            highlightProviderInList(provider.id);
        });
    });

    // Atualizar lista
    updateProvidersList();
}

// Destacar prestador na lista
function highlightProviderInList(providerId) {
    const listItems = document.querySelectorAll('.provider-item');
    listItems.forEach(item => {
        if (parseInt(item.dataset.id) === providerId) {
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            item.style.backgroundColor = '#dbeafe';
            setTimeout(() => {
                item.style.backgroundColor = '';
            }, 2000);
        }
    });
}

// Inicializar filtros
function initFilters() {
    // Preencher select de estados
    const stateFilter = document.getElementById('stateFilter');
    brazilianStates.forEach(state => {
        const option = document.createElement('option');
        option.value = state.code;
        option.textContent = `${state.code} - ${state.name}`;
        stateFilter.appendChild(option);
    });

    // Event listeners para filtros
    document.getElementById('stateFilter').addEventListener('change', applyFilters);
    document.getElementById('classificationFilter').addEventListener('change', applyFilters);
    document.getElementById('searchInput').addEventListener('input', applyFilters);
    document.getElementById('clearFilters').addEventListener('click', clearFilters);

    // Event listener para botão de zoom
    document.getElementById('zoomBrazil').addEventListener('click', () => {
        map.setView([-14.2350, -51.9253], 4);
    });

    // Event listener para toggle de ranges
    document.getElementById('toggleRanges').addEventListener('click', toggleRanges);
}

// Aplicar filtros
function applyFilters() {
    const stateFilter = document.getElementById('stateFilter').value;
    const classificationFilter = document.getElementById('classificationFilter').value;
    const searchText = document.getElementById('searchInput').value.toLowerCase();

    filteredProviders = providersData.filter(provider => {
        const matchState = !stateFilter || provider.state === stateFilter;
        const matchClassification = !classificationFilter || provider.classification === classificationFilter;
        const matchSearch = !searchText || 
            provider.city.toLowerCase().includes(searchText) ||
            provider.name.toLowerCase().includes(searchText) ||
            provider.state.toLowerCase().includes(searchText);

        return matchState && matchClassification && matchSearch;
    });

    loadMarkers();
    updateCounters();

    // Ajustar zoom se houver filtros ativos
    if (filteredProviders.length > 0 && (stateFilter || classificationFilter || searchText)) {
        const bounds = L.latLngBounds(filteredProviders.map(p => [p.lat, p.lng]));
        map.fitBounds(bounds, { padding: [50, 50] });
    }
}

// Limpar filtros
function clearFilters() {
    document.getElementById('stateFilter').value = '';
    document.getElementById('classificationFilter').value = '';
    document.getElementById('searchInput').value = '';
    applyFilters();
}

// Toggle de visualização de ranges
function toggleRanges() {
    showRanges = !showRanges;
    circles.forEach(circle => {
        if (showRanges) {
            circle.addTo(map);
        } else {
            map.removeLayer(circle);
        }
    });

    // Atualizar ícone do botão
    const btn = document.getElementById('toggleRanges');
    btn.innerHTML = showRanges 
        ? '<i class="fas fa-circle"></i>' 
        : '<i class="far fa-circle"></i>';
}

// Atualizar lista de prestadores
function updateProvidersList() {
    const listContainer = document.getElementById('providersList');
    listContainer.innerHTML = '';

    if (filteredProviders.length === 0) {
        listContainer.innerHTML = '<p style="padding: 20px; text-align: center; color: #64748b;">Nenhum prestador encontrado</p>';
        return;
    }

    filteredProviders.forEach(provider => {
        const item = document.createElement('div');
        item.className = 'provider-item';
        item.dataset.id = provider.id;

        const stars = '⭐'.repeat(Math.round(provider.rating));

        item.innerHTML = `
            <div class="provider-header">
                <div class="provider-indicator" style="background: ${classificationColors[provider.classification]}"></div>
                <div class="provider-info">
                    <h4>${provider.name}</h4>
                    <p><i class="fas fa-map-marker-alt"></i> ${provider.city} - ${provider.state}</p>
                </div>
            </div>
            <div class="provider-details">
                <span class="rating">${stars} ${provider.rating}</span>
                <span class="classification" style="background: ${classificationColors[provider.classification]}">
                    ${provider.classification}
                </span>
            </div>
        `;

        // Adicionar evento de click
        item.addEventListener('click', () => {
            // Centralizar no marcador e abrir popup
            map.setView([provider.lat, provider.lng], 10);
            const marker = markers.find(m => 
                m.getLatLng().lat === provider.lat && 
                m.getLatLng().lng === provider.lng
            );
            if (marker) {
                marker.openPopup();
            }
        });

        listContainer.appendChild(item);
    });
}

// Atualizar contadores
function updateCounters() {
    document.getElementById('totalCount').textContent = providersData.length;
    document.getElementById('filteredCount').textContent = filteredProviders.length;
}

// Inicializar ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    initMap();
});
