// Dados fictícios de prestadores de serviço de guincho em todo o Brasil
const providersData = [
    // REGIÃO NORTE
    // Acre
    { id: 1, name: "Guincho Rápido Rio Branco", city: "Rio Branco", state: "AC", lat: -9.9748, lng: -67.8243, phone: "(68) 3221-4567", email: "contato@guinchorapidoac.com.br", rating: 4.5, range: 50, classification: "A" },
    { id: 2, name: "Auto Socorro Acreano", city: "Cruzeiro do Sul", state: "AC", lat: -7.6283, lng: -72.6758, phone: "(68) 3322-8899", email: "atendimento@socorroacreano.com.br", rating: 4.0, range: 40, classification: "B" },
    
    // Amapá
    { id: 3, name: "Guincho 24h Macapá", city: "Macapá", state: "AP", lat: -0.0355, lng: -51.0704, phone: "(96) 3223-5566", email: "guincho24h@macapa.com.br", rating: 4.7, range: 60, classification: "A" },
    { id: 4, name: "Socorro Express AP", city: "Santana", state: "AP", lat: -0.0583, lng: -51.1819, phone: "(96) 3281-7788", email: "express@socorroap.com.br", rating: 3.8, range: 35, classification: "C" },
    
    // Amazonas
    { id: 5, name: "Guincho Amazonas Premium", city: "Manaus", state: "AM", lat: -3.1190, lng: -60.0217, phone: "(92) 3234-5678", email: "premium@guinchodaam.com.br", rating: 4.8, range: 70, classification: "A" },
    { id: 6, name: "Auto Socorro Manauara", city: "Manaus", state: "AM", lat: -3.0738, lng: -60.0261, phone: "(92) 3245-9900", email: "manauara@socorro.com.br", rating: 4.3, range: 55, classification: "A" },
    { id: 7, name: "Guincho Rápido Parintins", city: "Parintins", state: "AM", lat: -2.6275, lng: -56.7350, phone: "(92) 3533-4455", email: "parintins@guincho.com.br", rating: 3.9, range: 30, classification: "B" },
    
    // Pará
    { id: 8, name: "Guincho Total Belém", city: "Belém", state: "PA", lat: -1.4558, lng: -48.4902, phone: "(91) 3241-7788", email: "total@guinchobelem.com.br", rating: 4.6, range: 65, classification: "A" },
    { id: 9, name: "Socorro Express PA", city: "Ananindeua", state: "PA", lat: -1.3656, lng: -48.3722, phone: "(91) 3272-5544", email: "expresspa@socorro.com.br", rating: 4.2, range: 45, classification: "B" },
    { id: 10, name: "Guincho Santarém", city: "Santarém", state: "PA", lat: -2.4428, lng: -54.7083, phone: "(93) 3522-6677", email: "santarem@guincho.com.br", rating: 4.0, range: 50, classification: "B" },
    { id: 11, name: "Auto Reboque Marabá", city: "Marabá", state: "PA", lat: -5.3686, lng: -49.1178, phone: "(94) 3324-8899", email: "maraba@autoreboque.com.br", rating: 3.7, range: 40, classification: "C" },
    
    // Rondônia
    { id: 12, name: "Guincho Porto Velho Premium", city: "Porto Velho", state: "RO", lat: -8.7619, lng: -63.9039, phone: "(69) 3224-5566", email: "premium@guinchoro.com.br", rating: 4.5, range: 60, classification: "A" },
    { id: 13, name: "Socorro Rápido RO", city: "Ji-Paraná", state: "RO", lat: -10.8772, lng: -61.9508, phone: "(69) 3421-7788", email: "jiparana@socorro.com.br", rating: 4.1, range: 45, classification: "B" },
    
    // Roraima
    { id: 14, name: "Guincho Boa Vista", city: "Boa Vista", state: "RR", lat: 2.8235, lng: -60.6758, phone: "(95) 3224-6677", email: "boavista@guincho.com.br", rating: 4.3, range: 55, classification: "A" },
    
    // Tocantins
    { id: 15, name: "Guincho Palmas 24h", city: "Palmas", state: "TO", lat: -10.2128, lng: -48.3603, phone: "(63) 3215-8899", email: "palmas24h@guincho.com.br", rating: 4.7, range: 60, classification: "A" },
    { id: 16, name: "Auto Socorro Araguaína", city: "Araguaína", state: "TO", lat: -7.1911, lng: -48.2072, phone: "(63) 3411-5544", email: "araguaina@socorro.com.br", rating: 4.0, range: 40, classification: "B" },

    // REGIÃO NORDESTE
    // Alagoas
    { id: 17, name: "Guincho Total Maceió", city: "Maceió", state: "AL", lat: -9.6658, lng: -35.7353, phone: "(82) 3221-4567", email: "total@guinchodeal.com.br", rating: 4.6, range: 55, classification: "A" },
    { id: 18, name: "Socorro Express Arapiraca", city: "Arapiraca", state: "AL", lat: -9.7517, lng: -36.6611, phone: "(82) 3521-7788", email: "arapiraca@socorro.com.br", rating: 3.9, range: 35, classification: "B" },
    
    // Bahia
    { id: 19, name: "Guincho Salvador Premium", city: "Salvador", state: "BA", lat: -12.9714, lng: -38.5014, phone: "(71) 3341-5566", email: "premium@guinchoba.com.br", rating: 4.8, range: 70, classification: "A" },
    { id: 20, name: "Auto Socorro Bahia", city: "Salvador", state: "BA", lat: -12.9822, lng: -38.4822, phone: "(71) 3352-6677", email: "bahia@socorro.com.br", rating: 4.4, range: 60, classification: "A" },
    { id: 21, name: "Guincho Feira de Santana", city: "Feira de Santana", state: "BA", lat: -12.2664, lng: -38.9664, phone: "(75) 3221-8899", email: "feira@guincho.com.br", rating: 4.2, range: 50, classification: "B" },
    { id: 22, name: "Socorro Vitória da Conquista", city: "Vitória da Conquista", state: "BA", lat: -14.8615, lng: -40.8442, phone: "(77) 3424-5544", email: "conquista@socorro.com.br", rating: 4.0, range: 45, classification: "B" },
    { id: 23, name: "Guincho Ilhéus", city: "Ilhéus", state: "BA", lat: -14.7889, lng: -39.0497, phone: "(73) 3634-7788", email: "ilheus@guincho.com.br", rating: 3.8, range: 40, classification: "C" },
    
    // Ceará
    { id: 24, name: "Guincho Fortaleza 24h", city: "Fortaleza", state: "CE", lat: -3.7319, lng: -38.5267, phone: "(85) 3234-5566", email: "fortaleza24h@guincho.com.br", rating: 4.7, range: 65, classification: "A" },
    { id: 25, name: "Auto Socorro Caucaia", city: "Caucaia", state: "CE", lat: -3.7361, lng: -38.6531, phone: "(85) 3342-6677", email: "caucaia@socorro.com.br", rating: 4.3, range: 50, classification: "A" },
    { id: 26, name: "Guincho Juazeiro do Norte", city: "Juazeiro do Norte", state: "CE", lat: -7.2133, lng: -39.3153, phone: "(88) 3511-8899", email: "juazeiro@guincho.com.br", rating: 4.1, range: 45, classification: "B" },
    { id: 27, name: "Socorro Sobral", city: "Sobral", state: "CE", lat: -3.6861, lng: -40.3497, phone: "(88) 3611-5544", email: "sobral@socorro.com.br", rating: 3.9, range: 40, classification: "B" },
    
    // Maranhão
    { id: 28, name: "Guincho São Luís Premium", city: "São Luís", state: "MA", lat: -2.5387, lng: -44.2825, phone: "(98) 3235-7788", email: "premium@guinchoma.com.br", rating: 4.6, range: 60, classification: "A" },
    { id: 29, name: "Auto Socorro Imperatriz", city: "Imperatriz", state: "MA", lat: -5.5264, lng: -47.4817, phone: "(99) 3524-6677", email: "imperatriz@socorro.com.br", rating: 4.2, range: 50, classification: "B" },
    { id: 30, name: "Guincho Caxias", city: "Caxias", state: "MA", lat: -4.8586, lng: -43.3561, phone: "(99) 3521-8899", email: "caxias@guincho.com.br", rating: 3.7, range: 35, classification: "C" },
    
    // Paraíba
    { id: 31, name: "Guincho João Pessoa 24h", city: "João Pessoa", state: "PB", lat: -7.1195, lng: -34.8450, phone: "(83) 3241-5566", email: "jp24h@guincho.com.br", rating: 4.5, range: 55, classification: "A" },
    { id: 32, name: "Socorro Campina Grande", city: "Campina Grande", state: "PB", lat: -7.2306, lng: -35.8811, phone: "(83) 3321-7788", email: "campina@socorro.com.br", rating: 4.3, range: 50, classification: "A" },
    { id: 33, name: "Guincho Santa Rita", city: "Santa Rita", state: "PB", lat: -7.1139, lng: -34.9781, phone: "(83) 3229-6677", email: "santarita@guincho.com.br", rating: 3.9, range: 40, classification: "B" },
    
    // Pernambuco
    { id: 34, name: "Guincho Recife Premium", city: "Recife", state: "PE", lat: -8.0476, lng: -34.8770, phone: "(81) 3424-5566", email: "premium@guinchope.com.br", rating: 4.8, range: 70, classification: "A" },
    { id: 35, name: "Auto Socorro Jaboatão", city: "Jaboatão dos Guararapes", state: "PE", lat: -8.1128, lng: -35.0147, phone: "(81) 3461-6677", email: "jaboatao@socorro.com.br", rating: 4.4, range: 55, classification: "A" },
    { id: 36, name: "Guincho Caruaru", city: "Caruaru", state: "PE", lat: -8.2839, lng: -35.9758, phone: "(81) 3721-8899", email: "caruaru@guincho.com.br", rating: 4.1, range: 45, classification: "B" },
    { id: 37, name: "Socorro Petrolina", city: "Petrolina", state: "PE", lat: -9.3891, lng: -40.5006, phone: "(87) 3861-5544", email: "petrolina@socorro.com.br", rating: 4.0, range: 50, classification: "B" },
    
    // Piauí
    { id: 38, name: "Guincho Teresina 24h", city: "Teresina", state: "PI", lat: -5.0892, lng: -42.8019, phone: "(86) 3221-7788", email: "teresina24h@guincho.com.br", rating: 4.6, range: 60, classification: "A" },
    { id: 39, name: "Auto Socorro Parnaíba", city: "Parnaíba", state: "PI", lat: -2.9050, lng: -41.7761, phone: "(86) 3321-6677", email: "parnaiba@socorro.com.br", rating: 4.0, range: 40, classification: "B" },
    { id: 40, name: "Guincho Picos", city: "Picos", state: "PI", lat: -7.0764, lng: -41.4669, phone: "(89) 3422-8899", email: "picos@guincho.com.br", rating: 3.8, range: 35, classification: "C" },
    
    // Rio Grande do Norte
    { id: 41, name: "Guincho Natal Premium", city: "Natal", state: "RN", lat: -5.7945, lng: -35.2110, phone: "(84) 3201-5566", email: "premium@guinchorn.com.br", rating: 4.7, range: 60, classification: "A" },
    { id: 42, name: "Socorro Mossoró", city: "Mossoró", state: "RN", lat: -5.1875, lng: -37.3447, phone: "(84) 3312-7788", email: "mossoro@socorro.com.br", rating: 4.2, range: 50, classification: "B" },
    { id: 43, name: "Guincho Parnamirim", city: "Parnamirim", state: "RN", lat: -5.9153, lng: -35.2628, phone: "(84) 3644-6677", email: "parnamirim@guincho.com.br", rating: 4.0, range: 45, classification: "B" },
    
    // Sergipe
    { id: 44, name: "Guincho Aracaju 24h", city: "Aracaju", state: "SE", lat: -10.9472, lng: -37.0731, phone: "(79) 3211-5566", email: "aracaju24h@guincho.com.br", rating: 4.5, range: 55, classification: "A" },
    { id: 45, name: "Auto Socorro Nossa Senhora do Socorro", city: "Nossa Senhora do Socorro", state: "SE", lat: -10.8550, lng: -37.1264, phone: "(79) 3251-7788", email: "nssocorro@socorro.com.br", rating: 4.1, range: 40, classification: "B" },

    // REGIÃO CENTRO-OESTE
    // Distrito Federal
    { id: 46, name: "Guincho Brasília Premium", city: "Brasília", state: "DF", lat: -15.7942, lng: -47.8822, phone: "(61) 3340-5566", email: "premium@guinchodf.com.br", rating: 4.9, range: 80, classification: "A" },
    { id: 47, name: "Auto Socorro Plano Piloto", city: "Brasília", state: "DF", lat: -15.7975, lng: -47.8919, phone: "(61) 3345-6677", email: "planopiloto@socorro.com.br", rating: 4.6, range: 70, classification: "A" },
    { id: 48, name: "Guincho Taguatinga", city: "Brasília", state: "DF", lat: -15.8389, lng: -48.0578, phone: "(61) 3351-7788", email: "taguatinga@guincho.com.br", rating: 4.3, range: 60, classification: "A" },
    
    // Goiás
    { id: 49, name: "Guincho Goiânia 24h", city: "Goiânia", state: "GO", lat: -16.6869, lng: -49.2648, phone: "(62) 3225-5566", email: "goiania24h@guincho.com.br", rating: 4.7, range: 65, classification: "A" },
    { id: 50, name: "Auto Socorro Aparecida de Goiânia", city: "Aparecida de Goiânia", state: "GO", lat: -16.8239, lng: -49.2439, phone: "(62) 3277-6677", email: "aparecida@socorro.com.br", rating: 4.4, range: 55, classification: "A" },
    { id: 51, name: "Guincho Anápolis", city: "Anápolis", state: "GO", lat: -16.3281, lng: -48.9531, phone: "(62) 3324-7788", email: "anapolis@guincho.com.br", rating: 4.2, range: 50, classification: "B" },
    { id: 52, name: "Socorro Rio Verde", city: "Rio Verde", state: "GO", lat: -17.7936, lng: -50.9256, phone: "(64) 3621-8899", email: "rioverde@socorro.com.br", rating: 4.0, range: 45, classification: "B" },
    
    // Mato Grosso
    { id: 53, name: "Guincho Cuiabá Premium", city: "Cuiabá", state: "MT", lat: -15.6014, lng: -56.0979, phone: "(65) 3624-5566", email: "premium@guinchodemt.com.br", rating: 4.6, range: 60, classification: "A" },
    { id: 54, name: "Auto Socorro Várzea Grande", city: "Várzea Grande", state: "MT", lat: -15.6467, lng: -56.1325, phone: "(65) 3682-6677", email: "varzeagrande@socorro.com.br", rating: 4.3, range: 50, classification: "A" },
    { id: 55, name: "Guincho Rondonópolis", city: "Rondonópolis", state: "MT", lat: -16.4708, lng: -54.6356, phone: "(66) 3421-7788", email: "rondonopolis@guincho.com.br", rating: 4.1, range: 45, classification: "B" },
    { id: 56, name: "Socorro Sinop", city: "Sinop", state: "MT", lat: -11.8614, lng: -55.5025, phone: "(66) 3531-8899", email: "sinop@socorro.com.br", rating: 3.9, range: 40, classification: "B" },
    
    // Mato Grosso do Sul
    { id: 57, name: "Guincho Campo Grande 24h", city: "Campo Grande", state: "MS", lat: -20.4697, lng: -54.6201, phone: "(67) 3326-5566", email: "campogrande24h@guincho.com.br", rating: 4.7, range: 65, classification: "A" },
    { id: 58, name: "Auto Socorro Dourados", city: "Dourados", state: "MS", lat: -22.2211, lng: -54.8056, phone: "(67) 3421-6677", email: "dourados@socorro.com.br", rating: 4.2, range: 50, classification: "B" },
    { id: 59, name: "Guincho Três Lagoas", city: "Três Lagoas", state: "MS", lat: -20.7511, lng: -51.6783, phone: "(67) 3521-7788", email: "treslagoas@guincho.com.br", rating: 4.0, range: 45, classification: "B" },

    // REGIÃO SUDESTE
    // Espírito Santo
    { id: 60, name: "Guincho Vitória Premium", city: "Vitória", state: "ES", lat: -20.3155, lng: -40.3128, phone: "(27) 3223-5566", email: "premium@guinchoes.com.br", rating: 4.8, range: 60, classification: "A" },
    { id: 61, name: "Auto Socorro Vila Velha", city: "Vila Velha", state: "ES", lat: -20.3297, lng: -40.2925, phone: "(27) 3229-6677", email: "vilavelha@socorro.com.br", rating: 4.5, range: 55, classification: "A" },
    { id: 62, name: "Guincho Serra", city: "Serra", state: "ES", lat: -20.1289, lng: -40.3078, phone: "(27) 3251-7788", email: "serra@guincho.com.br", rating: 4.3, range: 50, classification: "A" },
    { id: 63, name: "Socorro Cariacica", city: "Cariacica", state: "ES", lat: -20.2628, lng: -40.4194, phone: "(27) 3336-8899", email: "cariacica@socorro.com.br", rating: 4.0, range: 45, classification: "B" },
    
    // Minas Gerais
    { id: 64, name: "Guincho BH Premium", city: "Belo Horizonte", state: "MG", lat: -19.9167, lng: -43.9345, phone: "(31) 3281-5566", email: "premium@guinchomg.com.br", rating: 4.9, range: 75, classification: "A" },
    { id: 65, name: "Auto Socorro Contagem", city: "Contagem", state: "MG", lat: -19.9317, lng: -44.0536, phone: "(31) 3352-6677", email: "contagem@socorro.com.br", rating: 4.6, range: 65, classification: "A" },
    { id: 66, name: "Guincho Betim", city: "Betim", state: "MG", lat: -19.9678, lng: -44.1983, phone: "(31) 3532-7788", email: "betim@guincho.com.br", rating: 4.4, range: 55, classification: "A" },
    { id: 67, name: "Socorro Uberlândia", city: "Uberlândia", state: "MG", lat: -18.9186, lng: -48.2772, phone: "(34) 3236-8899", email: "uberlandia@socorro.com.br", rating: 4.5, range: 60, classification: "A" },
    { id: 68, name: "Guincho Juiz de Fora", city: "Juiz de Fora", state: "MG", lat: -21.7642, lng: -43.3503, phone: "(32) 3215-5544", email: "juizdefora@guincho.com.br", rating: 4.3, range: 50, classification: "B" },
    { id: 69, name: "Auto Socorro Montes Claros", city: "Montes Claros", state: "MG", lat: -16.7283, lng: -43.8617, phone: "(38) 3221-6677", email: "montesclaros@socorro.com.br", rating: 4.2, range: 50, classification: "B" },
    { id: 70, name: "Guincho Ribeirão das Neves", city: "Ribeirão das Neves", state: "MG", lat: -19.7669, lng: -44.0869, phone: "(31) 3628-7788", email: "ribeiraoneves@guincho.com.br", rating: 4.0, range: 45, classification: "B" },
    
    // Rio de Janeiro
    { id: 71, name: "Guincho Rio Premium", city: "Rio de Janeiro", state: "RJ", lat: -22.9068, lng: -43.1729, phone: "(21) 2220-5566", email: "premium@guinchoderj.com.br", rating: 4.9, range: 80, classification: "A" },
    { id: 72, name: "Auto Socorro Zona Sul", city: "Rio de Janeiro", state: "RJ", lat: -22.9711, lng: -43.1822, phone: "(21) 2275-6677", email: "zonasul@socorro.com.br", rating: 4.7, range: 70, classification: "A" },
    { id: 73, name: "Guincho Niterói", city: "Niterói", state: "RJ", lat: -22.8833, lng: -43.1036, phone: "(21) 2620-7788", email: "niteroi@guincho.com.br", rating: 4.6, range: 60, classification: "A" },
    { id: 74, name: "Socorro São Gonçalo", city: "São Gonçalo", state: "RJ", lat: -22.8268, lng: -43.0539, phone: "(21) 2701-8899", email: "saogoncalo@socorro.com.br", rating: 4.3, range: 55, classification: "A" },
    { id: 75, name: "Guincho Duque de Caxias", city: "Duque de Caxias", state: "RJ", lat: -22.7856, lng: -43.3056, phone: "(21) 2671-5544", email: "duquedecaxias@guincho.com.br", rating: 4.2, range: 50, classification: "B" },
    { id: 76, name: "Auto Socorro Nova Iguaçu", city: "Nova Iguaçu", state: "RJ", lat: -22.7592, lng: -43.4511, phone: "(21) 2667-6677", email: "novaiguacu@socorro.com.br", rating: 4.1, range: 50, classification: "B" },
    { id: 77, name: "Guincho Campos dos Goytacazes", city: "Campos dos Goytacazes", state: "RJ", lat: -21.7622, lng: -41.3183, phone: "(22) 2733-7788", email: "campos@guincho.com.br", rating: 4.0, range: 45, classification: "B" },
    
    // São Paulo
    { id: 78, name: "Guincho São Paulo Premium", city: "São Paulo", state: "SP", lat: -23.5505, lng: -46.6333, phone: "(11) 3030-5566", email: "premium@guinchodesp.com.br", rating: 5.0, range: 100, classification: "A" },
    { id: 79, name: "Auto Socorro Zona Oeste", city: "São Paulo", state: "SP", lat: -23.5475, lng: -46.7378, phone: "(11) 3767-6677", email: "zonaoeste@socorro.com.br", rating: 4.8, range: 80, classification: "A" },
    { id: 80, name: "Guincho Zona Leste", city: "São Paulo", state: "SP", lat: -23.5615, lng: -46.4714, phone: "(11) 2056-7788", email: "zonaleste@guincho.com.br", rating: 4.7, range: 75, classification: "A" },
    { id: 81, name: "Socorro Guarulhos", city: "Guarulhos", state: "SP", lat: -23.4538, lng: -46.5333, phone: "(11) 2408-8899", email: "guarulhos@socorro.com.br", rating: 4.6, range: 70, classification: "A" },
    { id: 82, name: "Guincho Campinas", city: "Campinas", state: "SP", lat: -22.9099, lng: -47.0626, phone: "(19) 3251-5544", email: "campinas@guincho.com.br", rating: 4.7, range: 65, classification: "A" },
    { id: 83, name: "Auto Socorro São Bernardo", city: "São Bernardo do Campo", state: "SP", lat: -23.6914, lng: -46.5650, phone: "(11) 4330-6677", email: "saobernardo@socorro.com.br", rating: 4.5, range: 60, classification: "A" },
    { id: 84, name: "Guincho Santo André", city: "Santo André", state: "SP", lat: -23.6639, lng: -46.5339, phone: "(11) 4436-7788", email: "santoandre@guincho.com.br", rating: 4.4, range: 55, classification: "A" },
    { id: 85, name: "Socorro Osasco", city: "Osasco", state: "SP", lat: -23.5329, lng: -46.7919, phone: "(11) 3681-8899", email: "osasco@socorro.com.br", rating: 4.3, range: 55, classification: "A" },
    { id: 86, name: "Guincho São José dos Campos", city: "São José dos Campos", state: "SP", lat: -23.2237, lng: -45.9009, phone: "(12) 3922-5544", email: "sjcampos@guincho.com.br", rating: 4.6, range: 60, classification: "A" },
    { id: 87, name: "Auto Socorro Ribeirão Preto", city: "Ribeirão Preto", state: "SP", lat: -21.1704, lng: -47.8103, phone: "(16) 3636-6677", email: "ribeiraopreto@socorro.com.br", rating: 4.5, range: 60, classification: "A" },
    { id: 88, name: "Guincho Sorocaba", city: "Sorocaba", state: "SP", lat: -23.5015, lng: -47.4526, phone: "(15) 3231-7788", email: "sorocaba@guincho.com.br", rating: 4.4, range: 55, classification: "A" },
    { id: 89, name: "Socorro Santos", city: "Santos", state: "SP", lat: -23.9608, lng: -46.3339, phone: "(13) 3289-8899", email: "santos@socorro.com.br", rating: 4.5, range: 50, classification: "A" },
    { id: 90, name: "Guincho Mauá", city: "Mauá", state: "SP", lat: -23.6678, lng: -46.4614, phone: "(11) 4544-5544", email: "maua@guincho.com.br", rating: 4.2, range: 50, classification: "B" },
    { id: 91, name: "Auto Socorro Bauru", city: "Bauru", state: "SP", lat: -22.3147, lng: -49.0608, phone: "(14) 3234-6677", email: "bauru@socorro.com.br", rating: 4.3, range: 50, classification: "B" },

    // REGIÃO SUL
    // Paraná
    { id: 92, name: "Guincho Curitiba Premium", city: "Curitiba", state: "PR", lat: -25.4284, lng: -49.2733, phone: "(41) 3340-5566", email: "premium@guinchodpr.com.br", rating: 4.9, range: 75, classification: "A" },
    { id: 93, name: "Auto Socorro São José dos Pinhais", city: "São José dos Pinhais", state: "PR", lat: -25.5347, lng: -49.2064, phone: "(41) 3381-6677", email: "sjpinhais@socorro.com.br", rating: 4.6, range: 60, classification: "A" },
    { id: 94, name: "Guincho Londrina", city: "Londrina", state: "PR", lat: -23.3103, lng: -51.1628, phone: "(43) 3323-7788", email: "londrina@guincho.com.br", rating: 4.7, range: 65, classification: "A" },
    { id: 95, name: "Socorro Maringá", city: "Maringá", state: "PR", lat: -23.4250, lng: -51.9389, phone: "(44) 3226-8899", email: "maringa@socorro.com.br", rating: 4.5, range: 60, classification: "A" },
    { id: 96, name: "Guincho Ponta Grossa", city: "Ponta Grossa", state: "PR", lat: -25.0916, lng: -50.1668, phone: "(42) 3220-5544", email: "pontagrossa@guincho.com.br", rating: 4.3, range: 50, classification: "B" },
    { id: 97, name: "Auto Socorro Cascavel", city: "Cascavel", state: "PR", lat: -24.9578, lng: -53.4550, phone: "(45) 3222-6677", email: "cascavel@socorro.com.br", rating: 4.4, range: 55, classification: "A" },
    { id: 98, name: "Guincho Foz do Iguaçu", city: "Foz do Iguaçu", state: "PR", lat: -25.5469, lng: -54.5881, phone: "(45) 3574-7788", email: "foz@guincho.com.br", rating: 4.2, range: 50, classification: "B" },
    
    // Rio Grande do Sul
    { id: 99, name: "Guincho Porto Alegre Premium", city: "Porto Alegre", state: "RS", lat: -30.0346, lng: -51.2177, phone: "(51) 3320-5566", email: "premium@guinchoders.com.br", rating: 4.9, range: 80, classification: "A" },
    { id: 100, name: "Auto Socorro Canoas", city: "Canoas", state: "RS", lat: -29.9178, lng: -51.1836, phone: "(51) 3472-6677", email: "canoas@socorro.com.br", rating: 4.6, range: 60, classification: "A" },
    { id: 101, name: "Guincho Caxias do Sul", city: "Caxias do Sul", state: "RS", lat: -29.1634, lng: -51.1797, phone: "(54) 3221-7788", email: "caxias@guincho.com.br", rating: 4.7, range: 65, classification: "A" },
    { id: 102, name: "Socorro Pelotas", city: "Pelotas", state: "RS", lat: -31.7654, lng: -52.3376, phone: "(53) 3225-8899", email: "pelotas@socorro.com.br", rating: 4.4, range: 55, classification: "A" },
    { id: 103, name: "Guincho Santa Maria", city: "Santa Maria", state: "RS", lat: -29.6842, lng: -53.8069, phone: "(55) 3220-5544", email: "santamaria@guincho.com.br", rating: 4.5, range: 60, classification: "A" },
    { id: 104, name: "Auto Socorro Gravataí", city: "Gravataí", state: "RS", lat: -29.9436, lng: -50.9925, phone: "(51) 3489-6677", email: "gravatai@socorro.com.br", rating: 4.3, range: 50, classification: "B" },
    { id: 105, name: "Guincho Novo Hamburgo", city: "Novo Hamburgo", state: "RS", lat: -29.6783, lng: -51.1306, phone: "(51) 3594-7788", email: "novohamburgo@guincho.com.br", rating: 4.4, range: 55, classification: "A" },
    { id: 106, name: "Socorro Viamão", city: "Viamão", state: "RS", lat: -30.0811, lng: -51.0233, phone: "(51) 3498-8899", email: "viamao@socorro.com.br", rating: 4.1, range: 45, classification: "B" },
    
    // Santa Catarina
    { id: 107, name: "Guincho Florianópolis Premium", city: "Florianópolis", state: "SC", lat: -27.5954, lng: -48.5480, phone: "(48) 3234-5566", email: "premium@guinchoscsc.com.br", rating: 4.8, range: 70, classification: "A" },
    { id: 108, name: "Auto Socorro Joinville", city: "Joinville", state: "SC", lat: -26.3045, lng: -48.8487, phone: "(47) 3433-6677", email: "joinville@socorro.com.br", rating: 4.7, range: 65, classification: "A" },
    { id: 109, name: "Guincho Blumenau", city: "Blumenau", state: "SC", lat: -26.9194, lng: -49.0661, phone: "(47) 3322-7788", email: "blumenau@guincho.com.br", rating: 4.6, range: 60, classification: "A" },
    { id: 110, name: "Socorro São José", city: "São José", state: "SC", lat: -27.5969, lng: -48.6228, phone: "(48) 3247-8899", email: "saojose@socorro.com.br", rating: 4.5, range: 55, classification: "A" },
    { id: 111, name: "Guincho Chapecó", city: "Chapecó", state: "SC", lat: -27.0964, lng: -52.6161, phone: "(49) 3321-5544", email: "chapeco@guincho.com.br", rating: 4.4, range: 55, classification: "A" },
    { id: 112, name: "Auto Socorro Criciúma", city: "Criciúma", state: "SC", lat: -28.6778, lng: -49.3697, phone: "(48) 3433-6677", email: "criciuma@socorro.com.br", rating: 4.3, range: 50, classification: "B" },
    { id: 113, name: "Guincho Itajaí", city: "Itajaí", state: "SC", lat: -26.9078, lng: -48.6617, phone: "(47) 3348-7788", email: "itajai@guincho.com.br", rating: 4.5, range: 55, classification: "A" },
    { id: 114, name: "Socorro Jaraguá do Sul", city: "Jaraguá do Sul", state: "SC", lat: -26.4858, lng: -49.0775, phone: "(47) 3370-8899", email: "jaragua@socorro.com.br", rating: 4.2, range: 50, classification: "B" }
];

// Estados brasileiros para filtros
const brazilianStates = [
    { code: "AC", name: "Acre" },
    { code: "AL", name: "Alagoas" },
    { code: "AP", name: "Amapá" },
    { code: "AM", name: "Amazonas" },
    { code: "BA", name: "Bahia" },
    { code: "CE", name: "Ceará" },
    { code: "DF", name: "Distrito Federal" },
    { code: "ES", name: "Espírito Santo" },
    { code: "GO", name: "Goiás" },
    { code: "MA", name: "Maranhão" },
    { code: "MT", name: "Mato Grosso" },
    { code: "MS", name: "Mato Grosso do Sul" },
    { code: "MG", name: "Minas Gerais" },
    { code: "PA", name: "Pará" },
    { code: "PB", name: "Paraíba" },
    { code: "PR", name: "Paraná" },
    { code: "PE", name: "Pernambuco" },
    { code: "PI", name: "Piauí" },
    { code: "RJ", name: "Rio de Janeiro" },
    { code: "RN", name: "Rio Grande do Norte" },
    { code: "RS", name: "Rio Grande do Sul" },
    { code: "RO", name: "Rondônia" },
    { code: "RR", name: "Roraima" },
    { code: "SC", name: "Santa Catarina" },
    { code: "SP", name: "São Paulo" },
    { code: "SE", name: "Sergipe" },
    { code: "TO", name: "Tocantins" }
];
