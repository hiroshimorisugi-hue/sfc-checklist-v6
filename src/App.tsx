import { useState, useRef, useEffect, useCallback } from "react";

// ── CORES ──────────────────────────────────────────────────────────────────
const NAVY="#0D1B2A",NAVY2="#1B2E45",GOLD="#C8962A",GOLD2="#E8B84B";
const CREAM="#F5F3EE",GREEN="#15643A",GREEN2="#D1FAE5";
const RED="#B91C1C",RED2="#FEE2E2",AMBER="#B45309",AMBER2="#FEF3C7";
const GRAY="#6B7280",GRAY2="#E5E7EB",GRAY3="#F3F4F6",BLUE="#1D4ED8";
const CORES=["Azul","Branco","Fantasia","Preto","Vermelho"];
const ESTADOS=["AC","AL","AM","AP","BA","CE","DF","ES","GO","MA","MG","MS","MT","PA","PB","PE","PI","PR","RJ","RN","RO","RR","RS","SC","SE","SP","TO"];

// ── VIN PREFIXES ───────────────────────────────────────────────────────────
const VIN_PREFIXES={
  "9BG":"General Motors","9BY":"General Motors","93Y":"Renault","XSZ":"BMW",
  "9BR":"Honda","LL8":"Ventura/UTV","9BH":"Mercedes","9BD":"Fiat","9BM":"Mercedes-Benz (Truck&Bus)"
};

// ── ATAS ───────────────────────────────────────────────────────────────────
const ATAS=[
  {id:"18-2025",num:"18/2025",sei:"31263561",fornecedor:"General Motors do Brasil Ltda.",item:2,desc:"Camioneta/SUV grande porte, caracterizada",modelo:"GM/Chevrolet Trailblazer LT 2.8L",tipo:"suv_grande",qtd:4068,valor:289017.00,vin:["9BG"],cadeados:true},
  {id:"20-2025-5",num:"20/2025",sei:"31143727",fornecedor:"Renault do Brasil Ltda.",item:5,desc:"Furgão caracterizado — Base Comunitária Móvel (BCM)",modelo:"Renault/Master Extra Furgão 2.3 16V L3H2",tipo:"bcm",qtd:971,valor:344772.73,vin:["93Y"],cadeados:true},
  {id:"20-2025-6",num:"20/2025",sei:"31143727",fornecedor:"Renault do Brasil Ltda.",item:6,desc:"Furgão caracterizado — Viatura Refrigerada para Transporte de Corpos (VRTC)",modelo:"Renault/Master Extra Furgão 2.3 16V L3H2",tipo:"vrtc",qtd:439,valor:336825.25,vin:["93Y"],cadeados:true},
  {id:"23-2024-4",num:"23/2024",sei:"54067841",fornecedor:"General Motors do Brasil Ltda.",item:4,desc:"Camioneta/SUV 4x4 descaracterizada — apoio operacional",modelo:"GM/Chevrolet Trailblazer LT 2.8L 156FK",tipo:"suv_grande",qtd:284,valor:280000.00,vin:["9BG"],cadeados:true},
  {id:"23-2024-5",num:"23/2024",sei:"54067841",fornecedor:"General Motors do Brasil Ltda.",item:5,desc:"Camioneta/SUV 4x4 caracterizada — CANIL",modelo:"GM/Chevrolet Trailblazer LT 2.8L 156FK",tipo:"suv_grande_canil",qtd:291,valor:312990.00,vin:["9BG"],cadeados:true},
  {id:"25-2024-18",num:"25/2024",sei:"54067863",fornecedor:"De Nigris Distribuidora de Veículos Ltda.",item:18,desc:"Caminhão VUC descaracterizado — apoio operacional",modelo:"Mercedes-Benz/Accelo 817",tipo:"caminhao",qtd:121,valor:477400.00,vin:["9BH"],cadeados:false},
  {id:"25-2024-20",num:"25/2024",sei:"54067863",fornecedor:"De Nigris Distribuidora de Veículos Ltda.",item:20,desc:"Guincho caracterizado",modelo:"Mercedes-Benz/Accelo 1017",tipo:"caminhao",qtd:117,valor:619900.00,vin:["9BH"],cadeados:false},
  {id:"32-2025",num:"32/2025",sei:"31996636",fornecedor:"General Motors do Brasil Ltda.",item:1,desc:"Camioneta/SUV grande porte, caracterizada, proteção balística parcial",modelo:"GM/Chevrolet Trailblazer LT 2.8L",tipo:"suv_grande_bal",qtd:1864,valor:355230.00,vin:["9BG"],cadeados:true},
  {id:"33-2025",num:"33/2025",sei:"31997010",fornecedor:"Renault do Brasil Ltda.",item:3,desc:"Camioneta/SUV médio porte, caracterizada, proteção balística parcial",modelo:"Renault/Duster 1.3 ZEN TCE",tipo:"suv_medio_bal",qtd:2204,valor:183657.24,vin:["93Y"],cadeados:true},
  {id:"34-2025",num:"34/2025",sei:"31997023",fornecedor:"BMW Manufacturing",item:4,desc:"Motocicleta 850cc, caracterizada",modelo:"BMW F 900 GS",tipo:"moto",qtd:803,valor:99490.00,vin:["XSZ"],cadeados:false},
  {id:"35-2025",num:"35/2025",sei:"32075665",fornecedor:"Stellantis Automóveis Brasil Ltda.",item:3,desc:"Caminhonete/Pick-up, caracterizada, Auto Salvamento (AS)",modelo:"FIAT/Titano Volcano Turbodiesel AT 4x4",tipo:"pickup_as",qtd:1200,valor:295700.00,vin:["9BD"],cadeados:false},
  {id:"39-2024",num:"39/2024",sei:"29374186",fornecedor:"Mitren — Sistemas e Montagens Veiculares S.A.",item:3,desc:"Veículo Auto Bomba Tanque Florestal 4x4 (ABTF), caracterizado",modelo:"ABTF Mitren",tipo:"abtf",qtd:134,valor:null,vin:[],cadeados:false},
  {id:"49-2024",num:"49/2024",sei:"29971056",fornecedor:"Mitren — Sistemas e Montagens Veiculares S.A.",item:1,desc:"Veículo Auto Bomba Tanque e Salvamento (ABTS) Tipo 1, caracterizado",modelo:"ABTS Mitren",tipo:"abts",qtd:206,valor:2439990.00,vin:[],cadeados:false},
  {id:"50-2024",num:"50/2024",sei:"29984084",fornecedor:"Triel-HT Industrial e Participações S/A",item:2,desc:"Veículo Auto Bomba Tanque e Salvamento (ABTS) Tipo 2, caracterizado",modelo:"Mercedes-Benz Atego 1733 / Triel-HT",tipo:"abts2",qtd:145,valor:1697800.00,vin:["9BM"],cadeados:false},
  {id:"56-2025",num:"56/2025",sei:"32829008",fornecedor:"BYD do Brasil Ltda.",item:1,desc:"Veículo policial tipo Sedan, descaracterizado, proteção balística nível IIIA parcial",modelo:"BYD/King DM-i GL",tipo:"sedan_bal",qtd:2822,valor:273000.00,vin:[],cadeados:false},
  {id:"58-2025",num:"58/2025",sei:"32915821",fornecedor:"Pernambuco Motos Ltda.",item:1,desc:"Motocicleta 300cc, caracterizada (Região Sul/Sudeste/CO/NE)",modelo:"Honda/Sahara 300 Standard",tipo:"moto",qtd:1539,valor:49390.00,vin:["9BR"],cadeados:false},
  {id:"61-2025",num:"61/2025",sei:"33127947",fornecedor:"Pernambuco Motos Ltda.",item:2,desc:"Motocicleta 300cc, caracterizada (Região Norte)",modelo:"Honda/Sahara 300 Standard",tipo:"moto",qtd:334,valor:51900.00,vin:["9BR"],cadeados:false},
  {id:"65-2025-1",num:"65/2025",sei:"33211874",fornecedor:"Comfort Indústria e Comércio Ltda.",item:1,desc:"Quadriciclo, caracterizado",modelo:"Ventura/500 PRO MAX",tipo:"quadriciclo",qtd:570,valor:53500.00,vin:[],cadeados:false},
  {id:"65-2025-2",num:"65/2025",sei:"33211874",fornecedor:"Comfort Indústria e Comércio Ltda.",item:2,desc:"Utilitário Multitarefa (UTV), caracterizado",modelo:"Ventura/LH800",tipo:"utv",qtd:464,valor:190000.00,vin:["LL8"],cadeados:false},
  {id:"68-2025",num:"68/2025",sei:"33284081",fornecedor:"HPE Automotores do Brasil Ltda.",item:1,desc:"Caminhonete/Pick-up, caracterizada, compartimento para detidos, proteção balística parcial",modelo:"Pick-up HPE",tipo:"pickup_bal",qtd:2481,valor:348990.00,vin:[],cadeados:true},
];

// ── SEÇÕES COMUNS ─────────────────────────────────────────────────────────
const ITEM_FITA_REF_ESQ={cod:"FRE",label:"Fita adesiva refletiva nas portas — lateral esquerda"};
const ITEM_FITA_REF_DIR={cod:"FRD",label:"Fita adesiva refletiva nas portas — lateral direita"};
const ITEM_PLOT_ESQ={cod:"PLE",label:"Plotagem / adesivos FNSP e QR Code — lateral esquerda",defeso:true};
const ITEM_PLOT_DIR={cod:"PLD",label:"Plotagem / adesivos FNSP e QR Code — lateral direita",defeso:true};

const SEC_FRENTE_SUV=[
  {cod:"01",label:"Farol dianteiro LED — Esq / Dir"},
  {cod:"02",label:"Farol DLR diurno — Esq / Dir"},
  {cod:"03",label:"Farol de neblina / milha — Esq / Dir"},
  {cod:"04",label:"Para-choque dianteiro"},
  {cod:"05",label:"Para-choque de impulsão frontal",simNao:true},
  {cod:"06",label:"Parabrisa dianteiro"},
  {cod:"07",label:"Paralama dianteiro — Esq / Dir"},
  {cod:"08",label:"Capô"},
  {cod:"09",label:"Grade protetora do carter / motor"},
];
const SEC_FRENTE_SUV_BAL=[
  ...SEC_FRENTE_SUV,
  {cod:"BAL01",label:"Parabrisa balístico — vidro laminado c/ policarbonato interno, número de série gravado, sem película anti-vandalismo"},
];
const SEC_LAT_ESQ_SUV=[
  {cod:"10",label:"Retrovisor esquerdo"},
  {cod:"11",label:"Porta dianteira esquerda"},
  {cod:"12",label:"Porta traseira esquerda"},
  {cod:"13",label:"Vidro lateral dianteiro esquerdo"},
  {cod:"14",label:"Vidro lateral traseiro esquerdo"},
  {cod:"15",label:"Paralama traseiro esquerdo"},
  {cod:"16",label:"Estribo lateral esquerdo"},
  {cod:"17",label:"Luz de beco esquerda"},
  ITEM_FITA_REF_ESQ,
  ITEM_PLOT_ESQ,
];
const SEC_LAT_DIR_SUV=[
  {cod:"18",label:"Retrovisor direito"},
  {cod:"19",label:"Porta dianteira direita"},
  {cod:"20",label:"Porta traseira direita"},
  {cod:"21",label:"Vidro lateral dianteiro direito"},
  {cod:"22",label:"Vidro lateral traseiro direito"},
  {cod:"23",label:"Paralama traseiro direito"},
  {cod:"24",label:"Estribo lateral direito"},
  {cod:"25",label:"Luz de beco direita"},
  ITEM_FITA_REF_DIR,
  ITEM_PLOT_DIR,
];
const SEC_TRASEIRA_SUV=[
  {cod:"26",label:"Break light"},
  {cod:"27",label:"Lanterna traseira — Esq / Dir"},
  {cod:"28",label:"Para-choque traseiro"},
  {cod:"29",label:"Parabrisa traseiro / vigia"},
  {cod:"29D",label:"Desembaçador do vidro traseiro"},
  {cod:"30",label:"Tampa porta-malas"},
  {cod:"30L",label:"Iluminação interna do porta-malas (LED)"},
  {cod:"31",label:"Engate reboque"},
  {cod:"33",label:"Sinalizador sonoro (sirene)"},
  {cod:"34",label:"Sinalizador visual — Strobo / Giroflex"},
  {cod:"FRT",label:"Fita adesiva refletiva — traseira"},
  {cod:"35",label:"Plotagem — tampa traseira"},
];
// Seção traseira para versões balísticas — adiciona conjunto luminoso secundário tampa traseira
const SEC_TRASEIRA_SUV_BAL=[
  ...SEC_TRASEIRA_SUV,
  {cod:"BAL02",label:"Conjunto luminoso secundário tampa traseira — ≥ 2 módulos rubi + 2 azuis, acionados com abertura da tampa (item 6.5 TR C.1 Ata 32)"},
];
const SEC_INTERIOR_SUV=[
  {cod:"36",label:"Retrovisor interno"},
  {cod:"37",label:"Pisca-alerta — Esq / Dir"},
  {cod:"38",label:"Painel interno — Ponteiros / Lâmpadas indicadoras"},
  {cod:"39",label:"Botão controle de estabilidade (ESP)"},
  {cod:"40",label:"Botão bloqueio diferencial"},
  {cod:"41",label:"Controle automático de descida (HDC) / Assistente de rampa (HSA)"},
  {cod:"42",label:"Botão assistente de descida"},
  {cod:"43",label:"Manopla do câmbio"},
  {cod:"44",label:"Cintos dianteiros — Esq / Dir"},
  {cod:"45",label:"Cintos traseiros — Esq / Centro / Dir"},
  {cod:"46",label:"Estofamento em couro"},
  {cod:"47",label:"Airbags — verificação visual (sem acionamento)"},
  {cod:"48",label:"Forrações plásticas internas"},
  {cod:"49",label:"Compartimentos — Óculos / Luvas / Central"},
  {cod:"50",label:"Para-sol — Esq / Dir"},
  {cod:"51",label:"Tapetes — Dianteiros / Traseiros"},
  {cod:"52",label:"Apoio de mão do teto — Diant / Tras"},
  {cod:"53",label:"Trincos — Dianteiros / Traseiros"},
  {cod:"54",label:"Maçanetas — Dianteiras / Traseiras"},
  {cod:"55",label:"Película de segurança (Insulfilm)"},
  {cod:"T12V",label:"Tomada 12V + USB no porta-malas"},
  {cod:"ANC",label:"Pontos de ancoragem dianteiro e traseiro"},
];
const SEC_RODAGEM_SUV=[
  {cod:"58",label:"Rodas e estepe original — 265/60 R18"},
  {cod:"59",label:"Kit ferramentas — Chave de roda / Haste estepe"},
  {cod:"60",label:"Macaco — Mecânico / Hidráulico"},
  {cod:"61",label:"Triângulo"},
];
const SEC_FLUIDOS=[
  {cod:"62",label:"Nível óleo motor / Líquido arrefecimento"},
  {cod:"63",label:"Nível fluido de freio / Água limpador parabrisa"},
  {cod:"64",label:"Filtro — Combustível / Óleo motor / Ar motor"},
  {cod:"65",label:"Sistema de freio — Pastilhas / Discos"},
  {cod:"66",label:"Bateria original"},
];
const SEC_ELETRICO_SUV=[
  {cod:"67",label:"Antena do rádio original de fábrica"},
  {cod:"68",label:"Ar-condicionado / Ventilação"},
  {cod:"69",label:"Kit multimídia / GPS / Rádio AM-FM / USB / Bluetooth / Câmera de ré integrada"},
  {cod:"71",label:"Luz de placa"},
  {cod:"72",label:"Buzina"},
  {cod:"73",label:"Esguichador de água — Esq / Dir"},
  {cod:"74",label:"Palhetas — Esq / Dir"},
  {cod:"75",label:"Chave — Original / Reserva"},
];
const SEC_DOCS_BASE=(cadeados=false)=>[
  {cod:"76",label:"Documentação veicular / CRLV"},
  {cod:"77",label:"Manual do usuário original"},
  {cod:"78",label:"Cor conforme código Pantone (grafismo da instituição)"},
  {cod:"80",label:"Lataria em geral"},
];
const SEC_COMB=[{cod:"C01",label:"Tanque de combustível — TR exige TANQUE CHEIO"}];
const SEC_COMB_ARLA=[...SEC_COMB,{cod:"C02",label:"Tanque de ARLA 32 — TR exige TANQUE CHEIO"}];
// Bloco idêntico nos dois documentos oficiais SENASP de recepção (Orientação TRP ABTS Tipo 2 e Modelo ABTF) —
// mesma ordem, mesma redação. Extraído uma única vez para não haver 2 cópias que possam divergir com o tempo.
const SEC_VEICULO_GENERICO_SENASP=[
  {cod:"VG-01",label:"Ar-condicionado / Ventilação"},
  {cod:"VG-02",label:"Aparelho de rádio original / Kit multimídia"},
  {cod:"VG-03",label:"Pisca-alerta — Esq / Dir"},
  {cod:"VG-04",label:"Retrovisor — Esq / Dir / Interno"},
  {cod:"VG-05",label:"Buzina"},
  {cod:"VG-06",label:"Cintos de segurança dianteiros — Esq / Dir"},
  {cod:"VG-07",label:"Para-choque — Dianteiro / Traseiro"},
  {cod:"VG-08",label:"Parabrisa — Dianteiro / Traseiro"},
  {cod:"VG-09",label:"Porta dianteira — Esq / Dir"},
  {cod:"VG-10",label:"Porta traseira — Esq / Dir"},
  {cod:"VG-11",label:"Painel interno — Ponteiros / Lâmpadas indicadoras"},
  {cod:"VG-12",label:"Sistema de freio — Pastilhas / Discos"},
  {cod:"VG-13",label:"Motor — Grade protetora do cárter"},
  {cod:"VG-14",label:"Nível — Óleo motor / Líquido de arrefecimento"},
  {cod:"VG-15",label:"Nível — Fluido de freio / Água do limpador de parabrisa"},
  {cod:"VG-16",label:"Filtro — Combustível / Óleo motor / Ar motor"},
  {cod:"VG-17",label:"Bateria original"},
  {cod:"VG-18",label:"Vidro lateral dianteiro — Esq / Dir"},
];

// ── MONTAGEM DE SEÇÕES POR TIPO ────────────────────────────────────────────
const montarSecoes=(tipo,cadeados=false)=>{
  const docs=SEC_DOCS_BASE(cadeados);
  const SEC_DOCS_COMPLETO=[...docs,
    {cod:"KA01",label:"Pasta couro sintético c/ brasão — silk screen, mica CRLV/cartão, alça chave, porta-caneta, imprensador, base rígida, tecido bagu"},
    {cod:"KA02",label:"Cabo de transmissão (chupeta bateria) 300A / 3m / seção 25mm² em bolsa de tecido preta com emblema"},
    {cod:"KA03",label:"Par de luvas de malha pigmentada tamanho G (acondicionado na bolsa)"},
    ...(cadeados?[{cod:"KA04",label:"2 cadeados tipo tetra-chave — mesmo segredo, 2 chaves cada"}]:[]),
  ];

  if(tipo==="suv_grande"||tipo==="suv_grande_bal"||tipo==="suv_grande_canil"){
    const bal=tipo==="suv_grande_bal";
    const canil=tipo==="suv_grande_canil";
    const traseira=bal?SEC_TRASEIRA_SUV_BAL:SEC_TRASEIRA_SUV;
    const secBase=[
      {id:"frente",label:"🔵 Frente",itens:bal?SEC_FRENTE_SUV_BAL:SEC_FRENTE_SUV},
      {id:"lat-esq",label:"🟡 Lateral Esquerda",itens:SEC_LAT_ESQ_SUV},
      {id:"traseira",label:"🔴 Traseira",itens:traseira},
      {id:"lat-dir",label:"🟢 Lateral Direita",itens:SEC_LAT_DIR_SUV},
      {id:"interior",label:"⚪ Interior",itens:SEC_INTERIOR_SUV},
    ];
    const secCanil=canil?[{id:"canil",label:"🐕 Compartimento Canil",itens:[
      {cod:"CN01",label:"Divisória transversal fibra/ABS + policarbonato fixada em ≥ 6 pontos — estrutura tubular aço 1\""},
      {cod:"CN02",label:"Divisória longitudinal separando 2 gaiolas (sem cantos vivos)"},
      {cod:"CN03",label:"Porta vertical dupla barras aço ≤ 50mm — 1 ferrolho c/ trava"},
      {cod:"CN04",label:"Revestimento piso fibra/ABS peça única"},
      {cod:"CN05",label:"Ar-condicionado com saídas para o compartimento de cães"},
      {cod:"CN06",label:"2 pontos de drenagem — 1 por gaiola"},
      {cod:"CN07",label:"Estepe reposicionado ou com acesso pelo piso"},
    ]}]:[];
    return[
      ...secBase,
      ...secCanil,
      {id:"rodagem",label:"🔶 Rodagem",itens:SEC_RODAGEM_SUV},
      {id:"fluidos",label:"🔧 Fluidos e Motor",itens:SEC_FLUIDOS},
      {id:"eletrico",label:"⚡ Elétrico / Sinalização",itens:SEC_ELETRICO_SUV},
      {id:"docs",label:"📄 Documentação e Kit",itens:SEC_DOCS_COMPLETO},
      {id:"comb",label:"⛽ Combustível",itens:SEC_COMB},
    ];
  }
  if(tipo==="suv_medio"||tipo==="suv_medio_bal"){
    const bal=tipo==="suv_medio_bal";
    const frente=bal?[...SEC_FRENTE_SUV,{cod:"BAL01",label:"Parabrisa balístico — vidro laminado c/ policarbonato interno, número de série gravado"}]:SEC_FRENTE_SUV;
    return[
      {id:"frente",label:"🔵 Frente",itens:frente},
      {id:"lat-esq",label:"🟡 Lateral Esquerda",itens:[{cod:"10",label:"Retrovisor esquerdo"},{cod:"11",label:"Porta dianteira esquerda"},{cod:"12",label:"Porta traseira esquerda"},{cod:"13",label:"Vidro lateral dianteiro esquerdo"},{cod:"14",label:"Vidro lateral traseiro esquerdo"},{cod:"15",label:"Paralama traseiro esquerdo"},{cod:"17",label:"Luz de beco esquerda"},ITEM_FITA_REF_ESQ,ITEM_PLOT_ESQ]},
      {id:"traseira",label:"🔴 Traseira",itens:[{cod:"26",label:"Break light"},{cod:"27",label:"Lanterna traseira — Esq / Dir"},{cod:"28",label:"Para-choque traseiro"},{cod:"29",label:"Parabrisa traseiro / vigia"},{cod:"30",label:"Tampa porta-malas"},{cod:"31",label:"Engate reboque"},{cod:"33",label:"Sinalizador sonoro (sirene)"},{cod:"34",label:"Sinalizador visual — Strobo / Giroflex"},{cod:"FRT",label:"Fita adesiva refletiva — traseira"},{cod:"35",label:"Plotagem — tampa traseira"}]},
      {id:"lat-dir",label:"🟢 Lateral Direita",itens:[{cod:"18",label:"Retrovisor direito"},{cod:"19",label:"Porta dianteira direita"},{cod:"20",label:"Porta traseira direita"},{cod:"21",label:"Vidro lateral dianteiro direito"},{cod:"22",label:"Vidro lateral traseiro direito"},{cod:"23",label:"Paralama traseiro direito"},{cod:"25",label:"Luz de beco direita"},ITEM_FITA_REF_DIR,ITEM_PLOT_DIR]},
      {id:"interior",label:"⚪ Interior",itens:[{cod:"36",label:"Retrovisor interno"},{cod:"37",label:"Pisca-alerta — Esq / Dir"},{cod:"38",label:"Painel interno — Ponteiros / Lâmpadas"},{cod:"39",label:"Controle eletrônico estabilidade (ESP)"},{cod:"41",label:"HDC / Assistente de rampa (HSA)"},{cod:"43",label:"Manopla do câmbio"},{cod:"44",label:"Cintos dianteiros — Esq / Dir"},{cod:"45",label:"Cintos traseiros — Esq / Centro / Dir"},{cod:"47",label:"Airbags — verificação visual"},{cod:"46",label:"Estofamento"},{cod:"48",label:"Forrações plásticas"},{cod:"53",label:"Trincos — Dianteiros / Traseiros"},{cod:"54",label:"Maçanetas — Dianteiras / Traseiras"},{cod:"55",label:"Película de segurança (Insulfilm)"}]},
      {id:"rodagem",label:"🔶 Rodagem",itens:[{cod:"58",label:"Rodas e estepe originais de fábrica"},{cod:"59",label:"Kit ferramentas"},{cod:"60",label:"Macaco"},{cod:"61",label:"Triângulo"}]},
      {id:"fluidos",label:"🔧 Fluidos e Motor",itens:SEC_FLUIDOS},
      {id:"eletrico",label:"⚡ Elétrico / Sinalização",itens:[{cod:"67",label:"Antena do rádio"},{cod:"68",label:"Ar-condicionado"},{cod:"69",label:"Kit multimídia / GPS / Câmera de ré integrada"},{cod:"72",label:"Buzina"},{cod:"73",label:"Esguichadores de água — Esq / Dir"},{cod:"74",label:"Palhetas — Esq / Dir"},{cod:"75",label:"Chave — Original / Reserva"}]},
      {id:"docs",label:"📄 Documentação e Kit",itens:SEC_DOCS_COMPLETO},
      {id:"comb",label:"⛽ Combustível",itens:SEC_COMB},
    ];
  }
  if(tipo==="sedan_bal"){
    return[
      {id:"frente",label:"🔵 Frente",itens:[{cod:"01",label:"Farol dianteiro — Esq / Dir"},{cod:"02",label:"Farol DLR — Esq / Dir"},{cod:"04",label:"Para-choque dianteiro"},{cod:"06",label:"Parabrisa dianteiro"},{cod:"07",label:"Paralama dianteiro — Esq / Dir"},{cod:"08",label:"Capô"},{cod:"09",label:"Grade protetora do carter"},{cod:"BAL01",label:"Parabrisa balístico — vidro laminado c/ policarbonato interno, número de série gravado"}]},
      {id:"lat-esq",label:"🟡 Lateral Esquerda",itens:[{cod:"10",label:"Retrovisor esquerdo"},{cod:"11",label:"Porta dianteira esquerda"},{cod:"12",label:"Porta traseira esquerda"},{cod:"13",label:"Vidro lateral dianteiro esquerdo"},{cod:"14",label:"Vidro lateral traseiro esquerdo"},{cod:"15",label:"Paralama traseiro esquerdo"},{cod:"17",label:"Luz de beco esquerda"},ITEM_FITA_REF_ESQ,ITEM_PLOT_ESQ]},
      {id:"traseira",label:"🔴 Traseira",itens:[{cod:"26",label:"Break light"},{cod:"27",label:"Lanterna traseira — Esq / Dir"},{cod:"28",label:"Para-choque traseiro"},{cod:"29",label:"Parabrisa traseiro / vigia"},{cod:"30",label:"Tampa porta-malas"},{cod:"33",label:"Sinalizador sonoro (sirene)"},{cod:"34",label:"Sinalizador visual — Strobo / Giroflex"},{cod:"FRT",label:"Fita adesiva refletiva — traseira"},{cod:"BAL02",label:"Conjunto luminoso secundário tampa traseira — ≥ 2 módulos rubi + 2 azuis, acionados c/ abertura da tampa"}]},
      {id:"lat-dir",label:"🟢 Lateral Direita",itens:[{cod:"18",label:"Retrovisor direito"},{cod:"19",label:"Porta dianteira direita"},{cod:"20",label:"Porta traseira direita"},{cod:"21",label:"Vidro lateral dianteiro direito"},{cod:"22",label:"Vidro lateral traseiro direito"},{cod:"23",label:"Paralama traseiro direito"},{cod:"25",label:"Luz de beco direita"},ITEM_FITA_REF_DIR,ITEM_PLOT_DIR]},
      {id:"interior",label:"⚪ Interior",itens:[{cod:"36",label:"Retrovisor interno"},{cod:"38",label:"Painel interno — Ponteiros / Lâmpadas"},{cod:"44",label:"Cintos dianteiros — Esq / Dir"},{cod:"45",label:"Cintos traseiros"},{cod:"47",label:"Airbags — verificação visual"},{cod:"46",label:"Estofamento"},{cod:"53",label:"Trincos"},{cod:"54",label:"Maçanetas"},{cod:"55",label:"Película de segurança (Insulfilm)"}]},
      {id:"rodagem",label:"🔶 Rodagem",itens:[{cod:"58",label:"Rodas e estepe originais"},{cod:"59",label:"Kit ferramentas"},{cod:"60",label:"Macaco"},{cod:"61",label:"Triângulo"}]},
      {id:"fluidos",label:"🔧 Fluidos e Motor",itens:SEC_FLUIDOS},
      {id:"eletrico",label:"⚡ Elétrico / Sinalização",itens:[{cod:"68",label:"Ar-condicionado"},{cod:"69",label:"Kit multimídia / GPS / Câmera de ré integrada"},{cod:"71a",label:"Sensor de estacionamento traseiro"},{cod:"72",label:"Buzina"},{cod:"75",label:"Chave — Original / Reserva"}]},
      {id:"docs",label:"📄 Documentação e Kit",itens:SEC_DOCS_COMPLETO},
      {id:"comb",label:"⛽ Combustível",itens:SEC_COMB},
    ];
  }
  if(tipo==="pickup_bal"){
    return[
      {id:"frente",label:"🔵 Frente",itens:[...SEC_FRENTE_SUV_BAL,{cod:"PC01",label:"Protetor de cárter / câmbio / transferência — aço ≥ 2mm"}]},
      {id:"lat-esq",label:"🟡 Lateral Esquerda",itens:[{cod:"10",label:"Retrovisor esquerdo"},{cod:"11",label:"Porta dianteira esquerda"},{cod:"12",label:"Porta traseira esquerda"},{cod:"13",label:"Vidro lateral dianteiro esquerdo"},{cod:"14",label:"Vidro lateral traseiro esquerdo"},{cod:"15",label:"Paralama traseiro esquerdo"},{cod:"16",label:"Estribo lateral esquerdo"},{cod:"17",label:"Luz de beco esquerda"},ITEM_FITA_REF_ESQ,ITEM_PLOT_ESQ]},
      {id:"traseira",label:"🔴 Traseira",itens:[{cod:"26",label:"Break light"},{cod:"27",label:"Lanterna traseira — Esq / Dir"},{cod:"28",label:"Para-choque traseiro"},{cod:"31",label:"Engate reboque dianteiro e traseiro (INMETRO)"},{cod:"33",label:"Sinalizador sonoro (sirene)"},{cod:"34",label:"Sinalizador visual — Strobo / Giroflex"},{cod:"FRT",label:"Fita adesiva refletiva — traseira"},{cod:"35",label:"Plotagem — capota traseira"}]},
      {id:"lat-dir",label:"🟢 Lateral Direita",itens:[{cod:"18",label:"Retrovisor direito"},{cod:"19",label:"Porta dianteira direita"},{cod:"20",label:"Porta traseira direita"},{cod:"21",label:"Vidro lateral dianteiro direito"},{cod:"22",label:"Vidro lateral traseiro direito"},{cod:"23",label:"Paralama traseiro direito"},{cod:"24",label:"Estribo lateral direito"},{cod:"25",label:"Luz de beco direita"},ITEM_FITA_REF_DIR,ITEM_PLOT_DIR]},
      {id:"interior",label:"⚪ Interior — Cabine",itens:[{cod:"36",label:"Retrovisor interno"},{cod:"38",label:"Painel interno — Ponteiros / Lâmpadas"},{cod:"39",label:"Controle eletrônico de estabilidade (ESP)"},{cod:"40",label:"Bloqueio diferencial"},{cod:"41",label:"HDC / Assistente de rampa (HSA)"},{cod:"43",label:"Manopla do câmbio (transmissão automática)"},{cod:"44",label:"Cintos dianteiros — Esq / Dir"},{cod:"45",label:"Cintos traseiros — Esq / Centro / Dir"},{cod:"47",label:"Airbags — verificação visual (frontal, lateral, cortina)"},{cod:"46",label:"Estofamento / bancos"},{cod:"48",label:"Forrações plásticas"},{cod:"55",label:"Película de segurança (Insulfilm)"},{cod:"68",label:"Ar-condicionado cabine"}]},
      {id:"detidos",label:"🔒 Compartimento para Detidos / Equipamentos",itens:[{cod:"DT01",label:"Capota PRFV — alinhamento externo e pintada conforme padrão do órgão"},{cod:"DT02",label:"Compartimento equipamentos (30%) — portas asa de gaivota c/ trinco e chave"},{cod:"DT03",label:"Iluminação interna compartimento equipamentos — acionamento pela cabine"},{cod:"DT04",label:"Cela (70%) — estrutura aço, revestimento chapa perfurada, acabamento anticorrosivo"},{cod:"DT05",label:"Porta da cela — barras aço ≤50mm, 2 ferrolhos + 2 cadeados tetra-chave"},{cod:"DT06",label:"2 assentos c/ cinto 3 pontos voltados para trás (macho não acessível ao detido)"},{cod:"DT07",label:"Divisória frontal da cela — chapa aço lisa"},{cod:"DT08",label:"Sistema de monitoramento por vídeo e áudio (comunicação cabine ↔ detidos)"},{cod:"DT09",label:"Luminárias LED ≥ 9W c/ grade de proteção — acionamento pela cabine"},{cod:"DT10",label:"Evaporadora adicional de AC no compartimento de conduzidos"},{cod:"DT11",label:"Ventiladores / exaustores no teto da cela — acionamento pela cabine"},{cod:"DT12",label:"Aletas laterais de ventilação (≥ 6 cada lado)"},{cod:"DT13",label:"Revestimento assoalho — chapa alumínio corrugada com drenos"},{cod:"DT14",label:"Vidro vigia com película ≤ 5% de transparência"}]},
      {id:"rodagem",label:"🔶 Rodagem",itens:[{cod:"58",label:"Rodas liga leve escurecidas — pneus All-Terrain"},{cod:"59",label:"Estepe em medida idêntica ao conjunto rodante"},{cod:"60",label:"Kit ferramentas"},{cod:"61a",label:"Macaco"},{cod:"61b",label:"Triângulo"}]},
      {id:"fluidos",label:"🔧 Fluidos e Motor",itens:[...SEC_FLUIDOS,{cod:"PC01b",label:"Protetor cárter / câmbio / transferência — condição e fixação"}]},
      {id:"eletrico",label:"⚡ Elétrico / Sinalização",itens:[{cod:"68b",label:"Ar-condicionado — frio/quente / desembaçante"},{cod:"69",label:"Kit multimídia / GPS / CarPlay / Android Auto / Câmera de ré integrada"},{cod:"71a",label:"Sensor de estacionamento traseiro"},{cod:"72",label:"Buzina"},{cod:"73",label:"Esguichadores — Esq / Dir"},{cod:"74",label:"Palhetas — Esq / Dir"},{cod:"75",label:"Chave — Original / Reserva"}]},
      {id:"docs",label:"📄 Documentação e Kit",itens:SEC_DOCS_COMPLETO},
      {id:"comb",label:"⛽ Combustível — Autonomia ≥ 750km rodovia + ARLA",itens:SEC_COMB_ARLA},
    ];
  }
  if(tipo==="bcm"){
    const docsBcm=[{cod:"76",label:"Documentação veicular / CRLV"},{cod:"77",label:"Manual do usuário"},{cod:"78",label:"Cor conforme identidade visual do órgão"},{cod:"79",label:"Adesivos FNSP e QR Code",defeso:true},{cod:"80",label:"Lataria em geral"},{cod:"KA01",label:"Pasta couro sintético c/ brasão"},{cod:"KA02",label:"Cabo de transmissão (chupeta bateria) 300A / 3m / seção 25mm² em bolsa preta com emblema"},{cod:"KA03",label:"Par de luvas malha G"},{cod:"KA04",label:"2 cadeados tetra-chave"}];
    return[
      {id:"frente",label:"🔵 Frente",itens:[{cod:"01",label:"Farol dianteiro — Esq / Dir"},{cod:"03",label:"Farol de neblina — Esq / Dir"},{cod:"04",label:"Para-choque dianteiro"},{cod:"05",label:"Para-choque de impulsão frontal",simNao:true},{cod:"06",label:"Parabrisa dianteiro"},{cod:"08",label:"Capô"},{cod:"09",label:"Grade protetora do carter"}]},
      {id:"lat-esq",label:"🟡 Lateral Esquerda / Toldo",itens:[{cod:"10",label:"Retrovisor esquerdo"},{cod:"11",label:"Porta dianteira esquerda"},{cod:"13",label:"Vidro lateral dianteiro esquerdo"},{cod:"B01",label:"Toldo pantográfico lateral (comprimento ≥ compartimento de carga, largura ≥ 2000mm)"},{cod:"B02",label:"Iluminação sob o toldo — Esq / Dir (operação noturna)"},{cod:"B03",label:"Aletas laterais de ventilação (4 unidades)"},{cod:"17",label:"Luz de beco esquerda"},ITEM_FITA_REF_ESQ,ITEM_PLOT_ESQ]},
      {id:"traseira",label:"🔴 Traseira",itens:[{cod:"26",label:"Break light"},{cod:"27",label:"Lanterna traseira — Esq / Dir"},{cod:"28",label:"Para-choque traseiro"},{cod:"31",label:"Engate dianteiro e traseiro (INMETRO)"},{cod:"33",label:"Sinalizador sonoro (sirene)"},{cod:"34",label:"Sinalizador visual — Strobo / Giroflex"},{cod:"B04",label:"Estribo traseiro (tubo aço / chapa alumínio)"},{cod:"35",label:"Plotagem — tampa traseira"}]},
      {id:"lat-dir",label:"🟢 Lateral Direita",itens:[{cod:"18",label:"Retrovisor direito"},{cod:"19",label:"Porta dianteira direita"},{cod:"25",label:"Luz de beco direita"},{cod:"B05",label:"Porta lateral deslizante — largura ≥ 1270mm, abertura interna/externa"},ITEM_FITA_REF_DIR,ITEM_PLOT_DIR]},
      {id:"cabine",label:"⚪ Interior — Cabine",itens:[{cod:"36",label:"Retrovisor interno"},{cod:"68",label:"Ar-condicionado cabine frio/quente / desembaçante"},{cod:"38",label:"Painel — Ponteiros / Lâmpadas"},{cod:"44",label:"Cintos dianteiros (3 ocupantes)"},{cod:"69",label:"Kit multimídia / GPS / Rádio AM-FM / Câmera de ré integrada"},{cod:"B06",label:"Painel de controle sinalização ostensiva (Visual e Acústico)"},{cod:"B07",label:"Fechamento metálico entre cabine e compartimento de carga"}]},
      {id:"carga",label:"🖥️ Compartimento de Serviço (BCM)",itens:[{cod:"B08",label:"Revestimento interno PRFV / compensado vernizado branco gelo"},{cod:"B09",label:"Bancada basculante LE — suporte ≥ 100kg, flexão ≤ 5mm"},{cod:"B10",label:"Bancada basculante LD — suporte ≥ 100kg, flexão ≤ 5mm"},{cod:"B11",label:"Bancada articulada — balcão atendimento porta lateral (suporte ≥ 150kg)"},{cod:"B12",label:"Armários superiores LE e LD com portas deslizantes e travas"},{cod:"B13",label:"Suporte traseiro LE para fixação de cones padrão NBR"},{cod:"B14",label:"Ar-condicionado traseiro automotivo (≥ 7.000 BTUs)"},{cod:"B15",label:"3 cadeiras executivas com rodízios acopladas ao assoalho"},{cod:"B16",label:"Extintor ABC 10kg fixado na lateral traseira LD"}]},
      {id:"eletrico-bcm",label:"⚡ Elétrico / Comunicação (BCM)",itens:[{cod:"B17",label:"Inversor de energia ≥ 2000W com baterias estacionárias 220Ah"},{cod:"B18",label:"Tomada externa 110/220V com cabo PP 30m"},{cod:"B19",label:"6 luminárias LED internas 15W"},{cod:"B20",label:"5 tomadas bancada LE + 5 entradas USB"},{cod:"B21",label:"Autonomia iluminação emergência ≥ 6h motor desligado"},{cod:"B22",label:"Câmera frontal fixa (IP67, ≥160°) integrada ao DVR"},{cod:"B23",label:"Câmera traseira fixa (IP67, ≥160°) integrada ao DVR"},{cod:"B24",label:"Câmeras laterais LD e LE (IP67, ≥180°) integradas ao DVR"},{cod:"B25",label:"Câmera interna dome (IP65, ≥140°) integrada ao DVR"},{cod:"B26",label:"DVR com GPS, módulo 4G/Streaming, ≥ 512GB armazenamento"},{cod:"B27",label:"Modem/roteador 5G/WiFi com antena externa"},{cod:"B28",label:"Antena multifunção GPS/GSM/TETRA no teto (4 elementos)"},{cod:"B29",label:"TV Monitor Smart 49\" suporte articulado (porta lateral)"},{cod:"B30",label:"TV Monitor Smart 28\" fixado LE traseiro"},{cod:"B31",label:"4 alto-falantes 20W RMS com amplificador"}]},
      {id:"rodagem",label:"🔶 Rodagem",itens:[{cod:"58",label:"Rodas e estepe originais de fábrica"},{cod:"59",label:"Kit ferramentas"},{cod:"60",label:"Macaco"},{cod:"61",label:"Triângulo"}]},
      {id:"fluidos",label:"🔧 Fluidos e Motor",itens:SEC_FLUIDOS},
      {id:"docs",label:"📄 Documentação e Kit",itens:docsBcm},
      {id:"comb",label:"⛽ Combustível — TR exige ARLA cheio",itens:SEC_COMB_ARLA},
    ];
  }
  // VRTC, moto, quadriciclo, utv, caminhao, abtf, abts (simplified for space)
  if(tipo==="vrtc"){
    return[
      {id:"frente",label:"🔵 Frente",itens:[{cod:"01",label:"Farol dianteiro — Esq / Dir"},{cod:"03",label:"Farol de neblina — Esq / Dir"},{cod:"06",label:"Parabrisa dianteiro"},{cod:"08",label:"Capô"},{cod:"09",label:"Grade protetora do carter"}]},
      {id:"lat-esq",label:"🟡 Lateral Esquerda",itens:[{cod:"10",label:"Retrovisor esquerdo"},{cod:"V01",label:"Porta Roll-UP (lateral esquerda) — tranca com chave, degrau escamoteável"},{cod:"13",label:"Vidro lateral dianteiro esquerdo"},{cod:"17",label:"Luz de beco esquerda"},ITEM_FITA_REF_ESQ,ITEM_PLOT_ESQ]},
      {id:"traseira",label:"🔴 Traseira",itens:[{cod:"26",label:"Break light"},{cod:"27",label:"Lanterna traseira — Esq / Dir"},{cod:"28",label:"Para-choque traseiro"},{cod:"V02",label:"Porta tipo avião com escada embutida"},{cod:"31",label:"Engate reboque traseiro removível (INMETRO)"},{cod:"33",label:"Sinalizador sonoro (sirene)"},{cod:"34",label:"Sinalizador visual — Strobo / Giroflex"},{cod:"35",label:"Plotagem — tampa traseira"}]},
      {id:"lat-dir",label:"🟢 Lateral Direita",itens:[{cod:"18",label:"Retrovisor direito"},{cod:"19",label:"Porta dianteira direita"},{cod:"25",label:"Luz de beco direita"},ITEM_FITA_REF_DIR,ITEM_PLOT_DIR]},
      {id:"cabine",label:"⚪ Interior — Cabine",itens:[{cod:"36",label:"Retrovisor interno"},{cod:"68",label:"Ar-condicionado cabine frio/quente"},{cod:"38",label:"Painel — Ponteiros / Lâmpadas"},{cod:"44",label:"Cintos dianteiros (3 ocupantes)"},{cod:"69",label:"Kit multimídia / GPS / Câmera de ré integrada"},{cod:"V03",label:"Interruptor exaustores compartimento refrigerado (na cabine)"},{cod:"V04",label:"Interruptor iluminação compartimento refrigerado (na cabine)"},{cod:"B06",label:"Painel de controle sinalização ostensiva"}]},
      {id:"hig",label:"🧼 Compartimento de Higienização",itens:[{cod:"V05",label:"Reservatório inox água potável ≥ 30L com indicador de nível"},{cod:"V06",label:"Pia inox com torneira acionamento automático"},{cod:"V07",label:"Reservatório inox água suja ≥ 35L com indicador de nível"},{cod:"V08",label:"Dispensador sabonete líquido inox ≥ 1000ml"},{cod:"V09",label:"Porta-papel toalha inox ≥ 600 folhas"},{cod:"V10",label:"Lixeira inox ≥ 30L"},{cod:"V11",label:"Armário inox com 4 portas"},{cod:"V12",label:"Refrigerador portátil 18L (3 a 5°C)"},{cod:"V13",label:"Luminária LED ≥ 30 LEDs com interruptor lateral"}]},
      {id:"refrig",label:"❄️ Compartimento Refrigerado",itens:[{cod:"V14",label:"Sistema condensador/evaporador operacional (3 a 5°C ± 1°C)"},{cod:"V15",label:"Revestimento aço inox paredes e assoalho — sem arestas"},{cod:"V16",label:"Pista com roletes — 3 compartimentos (obesos / central / plataforma)"},{cod:"V17",label:"Plataforma corrediça inox com pés cavalete (suporte ≥ 100kg)"},{cod:"V18",label:"Travas de segurança das urnas durante translado"},{cod:"V19",label:"4 urnas de remoção padrão (2100×700×400mm, ≥ 150kg)"},{cod:"V20",label:"1 urna de remoção obesos (2100×900×500mm, ≥ 200kg)"},{cod:"V21",label:"4 exaustores com grade de proteção interna"},{cod:"V22",label:"4 luminárias LED ≥ 30 LEDs no teto"},{cod:"V23",label:"Assoalho liso inox com escoamento de líquidos"}]},
      {id:"equip-v",label:"🔧 Equipamentos Externos",itens:[{cod:"V24",label:"Guincho elétrico dianteiro ≥ 5300kgf"},{cod:"V25",label:"Farol de busca manual ≥ 20m de cabo 12V"},{cod:"V26",label:"Sensor de proximidade para-choque traseiro / alarme ré"}]},
      {id:"rodagem",label:"🔶 Rodagem",itens:[{cod:"58",label:"Rodas e estepe — pneu All-Terrain"},{cod:"59",label:"Kit ferramentas"},{cod:"60",label:"Macaco"},{cod:"61",label:"Triângulo"}]},
      {id:"fluidos",label:"🔧 Fluidos e Motor",itens:SEC_FLUIDOS},
      {id:"docs",label:"📄 Documentação e Kit",itens:SEC_DOCS_COMPLETO},
      {id:"comb",label:"⛽ Combustível — Tanque ≥ 70L + ARLA cheio",itens:SEC_COMB_ARLA},
    ];
  }
  if(tipo==="moto"){
    const docsMoto=[{cod:"76",label:"Documentação veicular / CRLV"},{cod:"77",label:"Manual do usuário"},{cod:"79",label:"Adesivos FNSP e QR Code / grafismo",defeso:true},{cod:"KA01",label:"Pasta couro sintético c/ brasão"},{cod:"KA02",label:"Cabo de transmissão (chupeta bateria) 300A / 3m / seção 25mm² em bolsa preta com emblema"},{cod:"KA03",label:"Par de luvas malha G"}];
    return[
      {id:"estrutura",label:"🏍️ Estrutura Geral",itens:[{cod:"M01",label:"Quadro / chassis sem avarias"},{cod:"M02",label:"Carenagem — painéis laterais e dianteiro"},{cod:"M03",label:"Tanque de combustível — sem vazamento / grafismo"},{cod:"M04",label:"Selim / banco (motorista e passageiro)"},{cod:"M05",label:"Guidão — manetes e punhos"},{cod:"M06",label:"Protetor de motor instalado"},{cod:"M07",label:"Parabarro dianteiro e traseiro"}]},
      {id:"ilum-m",label:"💡 Iluminação",itens:[{cod:"M08",label:"Farol dianteiro LED"},{cod:"M09",label:"Lanterna traseira / freio"},{cod:"M10",label:"Pisca-alerta — Esq / Dir (dianteiro e traseiro)"},{cod:"M11",label:"Luz de placa"},{cod:"M12",label:"Sinalizador visual — Strobo / Giroflex"}]},
      {id:"mec-m",label:"🔧 Mecânico / Freios",itens:[{cod:"M13",label:"Freio a disco dianteiro com ABS"},{cod:"M14",label:"Freio a disco traseiro com ABS"},{cod:"M15",label:"Pneus de uso misto (on/off road) — dianteiro e traseiro"},{cod:"M16",label:"Rodas com raios substituíveis individualmente"},{cod:"M17",label:"Suspensão dianteira (amortecedor telescópico)"},{cod:"M18",label:"Suspensão traseira (balança monoamortecida)"},{cod:"M19",label:"Correia / corrente / cardã — estado de conservação"}]},
      {id:"elet-m",label:"⚡ Elétrico",itens:[{cod:"M20",label:"Bateria original"},{cod:"M21",label:"Alternador / sistema de carga"},{cod:"M22",label:"Velocímetro / hodômetro / tacômetro — painel digital"},{cod:"M23",label:"Indicadores: combustível / neutro / temperatura"},{cod:"M24",label:"Controle eletrônico de tração (original)"},{cod:"M25",label:"Chave — Original / Reserva"},{cod:"M26",label:"Sinalizador sonoro (sirene)"},{cod:"M27",label:"Antena do rádio"}]},
      {id:"equip-m",label:"🎒 Equipamentos / Caracterização",itens:[{cod:"M28",label:"Baú lateral — Esq / Dir (quando aplicável)"},{cod:"M29",label:"Bauleto traseiro (quando aplicável)"},{cod:"M31",label:"Grafismo / plotagem conforme identidade visual"},{cod:"M32",label:"Cabo de transmissão (chupeta bateria)"}]},
      {id:"docs",label:"📄 Documentação e Kit",itens:docsMoto},
      {id:"comb",label:"⛽ Combustível",itens:SEC_COMB},
    ];
  }
  if(tipo==="pickup_as"){
    const docsAS=[{cod:"76",label:"Documentação veicular / CRLV"},{cod:"77",label:"Manual do usuário"},{cod:"78",label:"Cor conforme código Pantone (Vermelho RAL 3024 ou ALPINE)"},{cod:"79",label:"Adesivos / grafismo institucional",defeso:true},{cod:"80",label:"Lataria em geral"},{cod:"KA01",label:"Pasta couro sintético c/ brasão"},{cod:"KA02",label:"Cabo de transmissão (chupeta bateria) 300A / 3m / seção 25mm² em bolsa preta com emblema"},{cod:"KA03",label:"Par de luvas malha G"}];
    return[
      {id:"frente",label:"🔵 Frente",itens:[{cod:"01",label:"Farol dianteiro LED — Esq / Dir"},{cod:"02",label:"Farol DLR diurno — Esq / Dir"},{cod:"03",label:"Farol de neblina / milha — Esq / Dir"},{cod:"AS01",label:"Para-choque de impulsão (quebra-mato) com grade de proteção dos faróis — cor preta semi-brilhante"},{cod:"AS02",label:"Engate/gancho para reboque dianteiro com certificação INMETRO (NBR ISO 3853)"},{cod:"06",label:"Parabrisa dianteiro"},{cod:"07",label:"Paralama dianteiro — Esq / Dir"},{cod:"08",label:"Capô"},{cod:"09",label:"Grade protetora do carter / caixa de câmbio / caixa de transferência"}]},
      {id:"lat-esq",label:"🟡 Lateral Esquerda",itens:[{cod:"10",label:"Retrovisor esquerdo com comando elétrico"},{cod:"11",label:"Porta dianteira esquerda"},{cod:"12",label:"Porta traseira esquerda"},{cod:"13",label:"Vidro lateral dianteiro esquerdo (elétrico)"},{cod:"14",label:"Vidro lateral traseiro esquerdo (elétrico)"},{cod:"15",label:"Paralama traseiro esquerdo"},{cod:"AS03",label:"Estribo lateral esquerdo — perfil aço extrudado c/ chapa antiderrapante, fixado no chassi"},ITEM_FITA_REF_ESQ,ITEM_PLOT_ESQ]},
      {id:"lat-dir",label:"🟢 Lateral Direita",itens:[{cod:"18",label:"Retrovisor direito com comando elétrico"},{cod:"19",label:"Porta dianteira direita"},{cod:"20",label:"Porta traseira direita"},{cod:"21",label:"Vidro lateral dianteiro direito (elétrico)"},{cod:"22",label:"Vidro lateral traseiro direito (elétrico)"},{cod:"23",label:"Paralama traseiro direito"},{cod:"AS04",label:"Estribo lateral direito — perfil aço extrudado c/ chapa antiderrapante, fixado no chassi"},ITEM_FITA_REF_DIR,ITEM_PLOT_DIR]},
      {id:"traseira",label:"🔴 Traseira",itens:[{cod:"26",label:"Break light"},{cod:"27",label:"Lanterna traseira — Esq / Dir"},{cod:"AS05",label:"Engate removível para reboque traseiro com ligações elétricas (Resolução CONTRAN 937/2022)"},{cod:"33",label:"Sinalizador sonoro (sirene)"},{cod:"34",label:"Sinalizador visual — Strobo / Giroflex"},{cod:"FRT",label:"Fita adesiva refletiva — traseira"},{cod:"35",label:"Plotagem — tampa traseira"}]},
      {id:"interior",label:"⚪ Interior — Cabine",itens:[{cod:"36",label:"Retrovisor interno"},{cod:"37",label:"Pisca-alerta — Esq / Dir"},{cod:"38",label:"Painel — Ponteiros / Lâmpadas indicadoras"},{cod:"39",label:"Botão controle de estabilidade (ESP)"},{cod:"40",label:"Botão bloqueio diferencial traseiro"},{cod:"41",label:"Controle automático de descida (HDC) / Assistente de rampa (HSA)"},{cod:"43",label:"Câmbio automático 6 marchas"},{cod:"44",label:"Cintos dianteiros — Esq / Dir"},{cod:"45",label:"Cintos traseiros — Esq / Centro / Dir"},{cod:"46",label:"Estofamento em couro"},{cod:"47",label:"Airbags (6) — frontais / laterais / cortina — verificação visual"},{cod:"69",label:"Kit multimídia 10\" GPS / Rádio AM-FM / USB / Bluetooth / Carplay / Android Auto / Câmera de ré"},{cod:"AS06",label:"Rack de teto (original ou homologado, sem furos no teto)"},{cod:"AS07",label:"Alarme antifurto original de fábrica"},{cod:"AS08",label:"Ar-condicionado com função desembaçante"}]},
      {id:"as-capota",label:"🔶 Compartimento de Carga — Capota e Caçamba",itens:[{cod:"AS09",label:"Capota especial de fibra de vidro — portas laterais e traseira com dobradiças reforçadas e travas duplas"},{cod:"AS10",label:"Molas a gás (2 por porta) sustentando as portas laterais e traseira da capota"},{cod:"AS11",label:"Janelas de vidro na porta traseira e lado oposto da capota"},{cod:"AS12",label:"Luminárias LED internas no teto da capota (≥ 2) com chave liga/desliga pela porta traseira"},{cod:"AS13",label:"Vedação total da capota contra água e poeira"},{cod:"AS14",label:"Capota pintada na mesma cor do veículo"},{cod:"AS15",label:"Revestimento interno da caçamba (laterais, fundo, tampa traseira) em alumínio lavrado ≥ 2,2mm"},{cod:"AS16",label:"Gaveta deslizante sobre trilhos com sistema de travamento — cobre toda a dimensão do assoalho"},{cod:"AS17",label:"Assoalho da caçamba revestido com poliuretano/poliuréia ≥ 2mm (sob a gaveta)"},{cod:"AS18",label:"Suporte no teto da capota para escada extensível 4m, prancha longa e maca cesto de salvamento"},{cod:"AS19",label:"Tampa traseira original revestida internamente em alumínio lavrado ≥ 2mm e externamente em poliuréia"}]},
      {id:"rodagem",label:"🔶 Rodagem",itens:[{cod:"58",label:"Rodas liga-leve 17\" escurecidas + pneus All-Terrain 265/65 R17 — Esq / Dir / Estepe"},{cod:"59",label:"Kit ferramentas — Chave de roda / Haste estepe"},{cod:"60",label:"Macaco"},{cod:"61",label:"Triângulo"}]},
      {id:"fluidos",label:"🔧 Fluidos e Motor",itens:SEC_FLUIDOS},
      {id:"docs",label:"📄 Documentação e Kit",itens:docsAS},
      {id:"comb",label:"⛽ Combustível — Tanque cheio (80L)",itens:SEC_COMB},
    ];
  }
  if(tipo==="caminhao"){
    // Isolado do bucket genérico para que ARLA não vaze para quadriciclo/UTV (não-diesel), que continuam no default.
    // Conteúdo G01-G12 ainda é o genérico raso — Mercedes-Benz Accelo segue SEM checklist técnico próprio. Pendência em aberto.
    const docsCam=[{cod:"76",label:"Documentação veicular / CRLV"},{cod:"77",label:"Manual do usuário"},{cod:"79",label:"Adesivos / grafismo institucional",defeso:true},{cod:"80",label:"Lataria / estrutura em geral"},{cod:"KA01",label:"Pasta couro sintético c/ brasão"},{cod:"KA02",label:"Cabo de transmissão (chupeta bateria) 300A / 3m / seção 25mm² em bolsa preta com emblema"},{cod:"KA03",label:"Par de luvas malha G"}];
    return[
      {id:"estrutura",label:"🔵 Estrutura Geral",itens:[{cod:"G01",label:"Carroceria / estrutura — condição geral"},{cod:"G02",label:"Pintura / grafismo"},{cod:"G03",label:"Implemento / equipamento específico — condição e funcionamento"}]},
      {id:"sinalizacao",label:"⚡ Sinalização / Elétrico",itens:[{cod:"G04",label:"Farol dianteiro"},{cod:"G05",label:"Lanterna traseira"},{cod:"G06",label:"Sinalizador sonoro (sirene)"},{cod:"G07",label:"Sinalizador visual"},{cod:"G08",label:"Bateria"}]},
      {id:"rodagem",label:"🔶 Rodagem",itens:[{cod:"G09",label:"Pneus — todos os eixos"},{cod:"G10",label:"Estepe"},{cod:"G11",label:"Macaco"},{cod:"G12",label:"Triângulo"}]},
      {id:"fluidos",label:"🔧 Fluidos e Motor",itens:SEC_FLUIDOS},
      {id:"docs",label:"📄 Documentação e Kit",itens:docsCam},
      {id:"comb",label:"⛽ Combustível — TR exige ARLA cheio",itens:SEC_COMB_ARLA},
    ];
  }
  if(tipo==="abtf"){
    // Fonte: documento oficial "LISTA DE MATERIAIS QUE ACOMPANHAM A VIATURA — MODELO: ABTF" (44 itens,
    // numeração Ord original 1-44 sem furos — preservada como código, ao contrário do ABTS Tipo 2).
    // Estrutural (tanque, motobomba florestal, sistema de aspersão cabine/pneus, snorkel, console) segue
    // FORA de escopo desta rodada — é um levantamento próprio a partir do ETP, do mesmo porte do que foi
    // feito para ABTS, e ainda não foi calibrado com o fiscal. Pendência em aberto, deliberada.
    // AF-07/08/09/10 são documentos de papel (manual, certificados), não itens físicos — mantidos junto
    // aos demais docs. AF-22 mantido como item único (não desdobrado nas 12 ferramentas do Anexo do documento).
    const docsAbtf=[...SEC_DOCS_COMPLETO,
      {cod:"AF-07",label:"Manual de operação e manutenção da viatura"},
      {cod:"AF-08",label:"Certificado de teste da bomba"},
      {cod:"AF-09",label:"Manual de controle de revisões"},
      {cod:"AF-10",label:"Certificado de garantia"},
    ];
    return[
      {id:"kit-embarque",label:"🧰 Kit de Embarque",itens:[
        {cod:"AF-01",label:"Chave de ignição, chave do tanque diesel e chave do tanque ARLA (2 jogos)"},
        {cod:"AF-02",label:"Extintor"},
        {cod:"AF-03",label:"Macaco"},
        {cod:"AF-04",label:"Chave de roda com alavanca"},
        {cod:"AF-05",label:"Tacógrafo digital — exigência legal (CTB art. 105, II)"},
        {cod:"AF-06",label:"Pneu estepe"},
        {cod:"AF-11",label:"Pino de reboque dianteiro"},
        {cod:"AF-12",label:"Aro sobressalente"},
      ]},
      {id:"combate-incendio-florestal",label:"🌲 Equipamento de Combate a Incêndio Florestal",itens:[
        {cod:"AF-13",label:"Mangote de sucção, 3m, Ø 63mm, conexão Storz em latão (2 unidades)"},
        {cod:"AF-14",label:"Soprador a combustão"},
        {cod:"AF-15",label:"Esguicho regulável para jato sólido e neblina (2 unidades)"},
        {cod:"AF-16",label:"Mangueira de incêndio 38mm (1½\"), 20m (4 unidades)"},
        {cod:"AF-17",label:"Redução Storz 2½\" para 1½\" (2 unidades)"},
        {cod:"AF-18",label:"Adaptador rosca fêmea para Storz 2½\" (2 unidades)"},
        {cod:"AF-19",label:"Motobomba para combate a incêndio florestal — presença do equipamento"},
        {cod:"AF-20",label:"Batedor / abafador de fogo (5 unidades)"},
        {cod:"AF-21",label:"Queimador para fogo controlado (2 unidades)"},
        {cod:"AF-22",label:"Caixa de ferramentas completa (12 itens — ver especificação do documento)"},
        {cod:"AF-23",label:"McLeod — rastelo e enxada (5 unidades)"},
        {cod:"AF-24",label:"Escada retrátil, 2,8m a 3,5m"},
        {cod:"AF-25",label:"Ralo para mangote 2½\" com conexão Storz em latão"},
        {cod:"AF-26",label:"Bandeira do Brasil — ilhoses traseiros"},
      ]},
      {id:"verificacao-veicular",label:"🚒 Verificação Veicular",itens:SEC_VEICULO_GENERICO_SENASP},
      {id:"docs",label:"📄 Documentação e Kit",itens:docsAbtf},
      {id:"comb",label:"⛽ Combustível — TR exige ARLA cheio",itens:SEC_COMB_ARLA},
    ];
  }
  if(tipo==="abts"||tipo==="abts2"){
    // Estrutura ÚNICA compartilhada entre ABTS Tipo 1 e Tipo 2, por decisão do fiscal (ETP 37/2024 confirma
    // que a especificação técnica do Tipo 2 é "conforme descrição técnica do ABTS Tipo 1", com deltas apenas
    // em garantia/prazo/protótipo — não em tanque/bomba/cabine/sinalização).
    //
    // ITENS "ETP-xx": levantamento próprio a partir do ETP 37/2024, filtrado para APENAS o que é verificável
    // visual/funcionalmente na recepção sem instrumento de bancada ou fonte de água (testes de vazão, pressão,
    // sobrecarga, vácuo etc. já são feitos na etapa de protótipo em fábrica — TR 38/2024, "Das Etapas de
    // Aprovação" — e não são reproduzidos aqui). São marcados naoBloqueante:true por decisão do fiscal:
    // servem para registro fotográfico/observação e NÃO entram na lista de pendências que trava o status da
    // viatura nem a assinatura do TRP. ATENÇÃO: esta exclusão vale para ESTE app; se a geração do documento
    // TRP (fora deste arquivo) também lê pendências de forma independente, a mesma exclusão precisa ser
    // replicada lá.
    //
    // ITENS "AK-xx": kit de acessórios/equipamentos de combate a incêndio. Fonte: ORIENTAÇÃO DO TRP - VIATURA
    // ABTS Tipo 2 (SEI 27322488), REUTILIZADA também para o Tipo 1 por decisão do fiscal ("são bem parecidos"),
    // na ausência de documento equivalente específico do Tipo 1. Caso o documento do Tipo 1 apareça e divirja
    // do Tipo 2 neste kit, esta seção deixa de ser válida para um dos dois tipos e precisa ser desdobrada.
    // AK-10/AK-12 são dois esguichos distintos (1 e 3 unidades) — confirmado pelo fiscal, não é duplicidade.
    const ROTULO_ABTS={abts:"ABTS Tipo 1",abts2:"ABTS Tipo 2"}[tipo];
    const docsAbts=[...SEC_DOCS_COMPLETO,
      {cod:"ETP-18",label:"Grafismo — cor vermelha padrão CBM conforme código Pantone (verificação visual)",naoBloqueante:true},
      {cod:"ETP-19",label:"Bandeira do Brasil instalada nos ilhoses traseiros",naoBloqueante:true},
    ];
    return[
      {id:"tanque-hidraulico",label:`🔵 Tanque / Hidráulico — ${ROTULO_ABTS}`,itens:[
        {cod:"ETP-01",label:"Tampa de enchimento do tanque — fecha e veda",naoBloqueante:true},
        {cod:"ETP-02",label:"Tomadas Storz 2½\" de abastecimento (dianteira e traseira) — presença e rosca",naoBloqueante:true},
        {cod:"ETP-03",label:"Indicador de nível do tanque — luz acende",naoBloqueante:true},
        {cod:"ETP-04",label:"Dreno do tanque — tampão/válvula presente",naoBloqueante:true},
      ]},
      {id:"painel-comando",label:`🔧 Painel de Comando da Bomba — ${ROTULO_ABTS}`,itens:[
        {cod:"ETP-05",label:"Manômetro e vacuômetro no painel — presentes e legíveis",naoBloqueante:true},
        {cod:"ETP-06",label:"Válvulas do painel identificadas em português (etiquetas legíveis)",naoBloqueante:true},
        {cod:"ETP-07",label:"Admissões e expedições da bomba — abrem e fecham manualmente",naoBloqueante:true},
        {cod:"ETP-08",label:"Bomba de escorva — equipamento instalado (sem teste de funcionamento — requer fonte de água)",naoBloqueante:true},
      ]},
      {id:"cabine-abts",label:`⚪ Cabine — ${ROTULO_ABTS}`,itens:[
        {cod:"ETP-09",label:"Bancos traseiros — cinto de segurança retrátil 3 pontos",naoBloqueante:true},
        {cod:"ETP-10",label:"Encostos com acoplamento para cilindro de respiração",naoBloqueante:true},
        {cod:"ETP-11",label:"Ar-condicionado da cabine — liga e resfria",naoBloqueante:true},
        {cod:"ETP-12",label:"Vidros elétricos traseiros — sobem e descem",naoBloqueante:true},
      ]},
      {id:"sinalizacao-guincho",label:`🚨 Sinalização / Guincho — ${ROTULO_ABTS}`,itens:[
        {cod:"ETP-13",label:"Torres de iluminação manuais (2) — sobem, travam e acendem",naoBloqueante:true},
        {cod:"ETP-14",label:"Holofotes traseiros dirigíveis — giram e acendem",naoBloqueante:true},
        {cod:"ETP-15",label:"Sinaleiras de segurança LED (laterais/traseiras) — acendem nas cores especificadas",naoBloqueante:true},
        {cod:"ETP-16",label:"Canhão monitor — movimenta via joystick (vertical/horizontal)",naoBloqueante:true},
        {cod:"ETP-17",label:"Guincho elétrico — cabo/gancho/trava presentes; motor aciona no controle remoto",naoBloqueante:true},
      ]},
      {id:"kit-embarque",label:"🧰 Kit de Embarque",itens:[
        {cod:"AK-01",label:"Chave de ignição, chave do tanque diesel e chave do tanque ARLA"},
        {cod:"AK-02",label:"Extintor"},
        {cod:"AK-03",label:"Macaco"},
        {cod:"AK-04",label:"Jogo de chave de roda"},
        {cod:"AK-05",label:"Triângulo"},
        {cod:"AK-06",label:"Pneu estepe"},
        {cod:"AK-07",label:"Manual de implementação"},
        {cod:"AK-08",label:"Mangote de sucção (2 unidades)"},
        {cod:"AK-09",label:"Ralo de fundo de poço"},
      ]},
      {id:"combate-incendio",label:"🔥 Equipamento de Combate a Incêndio",itens:[
        {cod:"AK-10",label:"Esguicho regulável pistola 1.1/2 pol Storz RB101 ref. 279570 (1 unidade)"},
        {cod:"AK-11",label:"Caixote plástico industrial 418,8x314,1x318mm modelo CN4332 cinza (11 unidades)"},
        {cod:"AK-12",label:"Esguicho regulável pistola 1.1/2 pol Storz RB101 ref. 279570 (3 unidades)"},
        {cod:"AK-13",label:"Chave de mangueira Storz em latão 1.1/2 x 2.1/2 pol (2 unidades)"},
        {cod:"AK-14",label:"Conexão redução latão cromado 2.1/2 x 1.1/2 pol Storz (2 unidades)"},
        {cod:"AK-15",label:"Adaptador Storz latão 2.1/2 pol cromado rosca fêmea 11 f.p.p. (2 unidades)"},
        {cod:"AK-16",label:"Chave hidrante bronze/latão 1,2m c/ redução de 30x30 para 20x20mm"},
        {cod:"AK-17",label:"Derivante em latão entrada 2.1/2 pol x 2 saídas de 1.1/2 pol c/ válvula (2 unidades)"},
        {cod:"AK-18",label:"Mangueira de incêndio tipo 4, Ø 2.1/2 pol, conexão Storz, 15m (4 unidades)"},
        {cod:"AK-19",label:"Mangueira de incêndio tipo 4, Ø 1.1/2 pol, conexão Storz, 15m (8 unidades)"},
        {cod:"AK-20",label:"Escada alongável em fibra de vidro, 2 lances, 7m aberta"},
        {cod:"AK-21",label:"Patesca para o guincho"},
        {cod:"AK-22",label:"Extintor de incêndio tipo CO₂ 6kg"},
        {cod:"AK-23",label:"Extintor de incêndio PQS tipo ABC 12kg"},
        {cod:"AK-24",label:"Cone de sinalização PVC laranja/branco 750x400x400mm (6 unidades)"},
      ]},
      {id:"verificacao-veicular",label:"🚒 Verificação Veicular",itens:SEC_VEICULO_GENERICO_SENASP},
      {id:"docs",label:"📄 Documentação e Kit",itens:docsAbts},
      {id:"comb",label:"⛽ Combustível — TR exige ARLA cheio",itens:SEC_COMB_ARLA},
    ];
  }
  // Default genérico para demais tipos
  const docsGen=[{cod:"76",label:"Documentação veicular / CRLV"},{cod:"77",label:"Manual do usuário"},{cod:"79",label:"Adesivos / grafismo institucional",defeso:true},{cod:"80",label:"Lataria / estrutura em geral"},{cod:"KA01",label:"Pasta couro sintético c/ brasão"},{cod:"KA02",label:"Cabo de transmissão (chupeta bateria) 300A / 3m / seção 25mm² em bolsa preta com emblema"},{cod:"KA03",label:"Par de luvas malha G"}];
  return[
    {id:"estrutura",label:"🔵 Estrutura Geral",itens:[{cod:"G01",label:"Carroceria / estrutura — condição geral"},{cod:"G02",label:"Pintura / grafismo"},{cod:"G03",label:"Implemento / equipamento específico — condição e funcionamento"}]},
    {id:"sinalizacao",label:"⚡ Sinalização / Elétrico",itens:[{cod:"G04",label:"Farol dianteiro"},{cod:"G05",label:"Lanterna traseira"},{cod:"G06",label:"Sinalizador sonoro (sirene)"},{cod:"G07",label:"Sinalizador visual"},{cod:"G08",label:"Bateria"}]},
    {id:"rodagem",label:"🔶 Rodagem",itens:[{cod:"G09",label:"Pneus — todos os eixos"},{cod:"G10",label:"Estepe"},{cod:"G11",label:"Macaco"},{cod:"G12",label:"Triângulo"}]},
    {id:"fluidos",label:"🔧 Fluidos e Motor",itens:SEC_FLUIDOS},
    {id:"docs",label:"📄 Documentação e Kit",itens:docsGen},
    {id:"comb",label:"⛽ Combustível",itens:SEC_COMB},
  ];
};

// ── ESTILOS ────────────────────────────────────────────────────────────────
const st={
  wrap:{fontFamily:"'Segoe UI',system-ui,sans-serif",background:CREAM,minHeight:"100vh",maxWidth:640,margin:"0 auto",color:NAVY},
  hdr:{background:NAVY,color:"#FFF",padding:"10px 13px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:`3px solid ${GOLD}`,position:"sticky",top:0,zIndex:100},
  tabs:{display:"flex",background:NAVY2,borderBottom:`2px solid ${GOLD}`},
  tab:a=>({flex:1,padding:"9px 3px",textAlign:"center",fontSize:10,fontWeight:700,color:a?GOLD2:"#9CA3AF",cursor:"pointer",border:"none",background:a?"rgba(200,150,42,.08)":"none",borderBottom:a?`3px solid ${GOLD}`:"3px solid transparent",textTransform:"uppercase",letterSpacing:".03em"}),
  card:{background:"#FFF",borderRadius:8,padding:13,marginBottom:10,boxShadow:"0 1px 4px rgba(0,0,0,.07)"},
  ct:{fontSize:11,fontWeight:800,textTransform:"uppercase",letterSpacing:".08em",color:GOLD,marginBottom:11,paddingBottom:7,borderBottom:`1px solid ${GRAY2}`,display:"flex",alignItems:"center",justifyContent:"space-between"},
  fl:{display:"block",fontSize:11,fontWeight:700,color:NAVY2,marginBottom:3,marginTop:9,textTransform:"uppercase",letterSpacing:".04em"},
  inp:{width:"100%",padding:"9px 11px",border:`1.5px solid ${GRAY2}`,borderRadius:6,fontSize:14,fontFamily:"inherit",background:CREAM,color:NAVY,outline:"none"},
  btn:(bg,full)=>({background:bg,color:"#FFF",border:"none",borderRadius:8,padding:"11px 13px",fontSize:12,fontWeight:800,cursor:"pointer",width:full?"100%":"auto",textTransform:"uppercase",letterSpacing:".05em",marginTop:full?6:0,display:"flex",alignItems:"center",justifyContent:"center",gap:5}),
  sh:{background:NAVY,color:"#FFF",padding:"8px 11px",fontSize:11,fontWeight:800,textTransform:"uppercase",letterSpacing:".08em",borderRadius:6,margin:"12px 0 5px",display:"flex",alignItems:"center",justifyContent:"space-between"},
  ci:cia=>({background:"#FFF",borderRadius:6,marginBottom:4,overflow:"hidden",boxShadow:"0 1px 3px rgba(0,0,0,.05)",borderLeft:cia==="I"?`3px solid ${AMBER}`:cia==="A"?`3px solid ${RED}`:"3px solid transparent"}),
  cb:(t,sel)=>{const c={C:GREEN,I:AMBER,A:RED};return{width:28,height:28,borderRadius:"50%",border:`2px solid ${sel?c[t]:GRAY2}`,background:sel?c[t]:CREAM,color:sel?"#FFF":NAVY,fontSize:10,fontWeight:800,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}},
  bdg:(c,bg)=>({display:"inline-block",padding:"2px 7px",borderRadius:9,fontSize:10,fontWeight:800,marginRight:3,marginTop:2,background:bg,color:c}),
  toast:show=>({position:"fixed",bottom:18,left:"50%",transform:`translateX(-50%) translateY(${show?0:60}px)`,background:NAVY,color:"#FFF",padding:"10px 16px",borderRadius:8,fontSize:12,fontWeight:700,borderLeft:`4px solid ${GOLD}`,zIndex:400,transition:"transform .3s",whiteSpace:"nowrap",maxWidth:"90vw",textAlign:"center"}),
};

// ── UTILS ──────────────────────────────────────────────────────────────────
function compressImg(file,maxW=900){return new Promise(res=>{const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{const sc=Math.min(1,maxW/img.width);const c=document.createElement("canvas");c.width=img.width*sc;c.height=img.height*sc;c.getContext("2d").drawImage(img,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.72));URL.revokeObjectURL(url);};img.src=url;});}
function statusViatura(r,secoes){
  const naoBlq=new Set();
  if(secoes)secoes.forEach(s=>s.itens.forEach(it=>{if(it.naoBloqueante)naoBlq.add(it.cod);}));
  const entries=Object.entries(r).filter(([cod])=>!naoBlq.has(cod));
  const i=entries.filter(([,x])=>x.cia==="I").length;
  const a=entries.filter(([,x])=>x.cia==="A").length;
  if(a>0)return{label:"❌ Reprovada",color:RED,bg:RED2};
  if(i>0)return{label:"⚠️ Aprovada com ressalvas",color:AMBER,bg:AMBER2};
  return{label:"✅ Aprovada",color:GREEN,bg:GREEN2};
}
function vinOk(chassi,ata){if(!ata?.vin?.length)return true;return ata.vin.some(p=>chassi.toUpperCase().startsWith(p));}
function getChassiIdx(){try{return JSON.parse(localStorage.getItem("sfc_chassi_idx")||"{}");}catch{return {};}}
function saveChassiIdx(idx){localStorage.setItem("sfc_chassi_idx",JSON.stringify(idx));}

// ── ASSINATURA ─────────────────────────────────────────────────────────────
function AssinaturaCanvas({label,onSave}){
  const ref=useRef(null);const drawing=useRef(false);const[saved,setSaved]=useState(null);
  const pos=(e,c)=>{const r=c.getBoundingClientRect();const t=e.touches?e.touches[0]:e;return[t.clientX-r.left,t.clientY-r.top];};
  const start=e=>{drawing.current=true;const c=ref.current,ctx=c.getContext("2d");const[x,y]=pos(e,c);ctx.beginPath();ctx.moveTo(x,y);e.preventDefault();};
  const move=e=>{if(!drawing.current)return;const c=ref.current,ctx=c.getContext("2d");const[x,y]=pos(e,c);ctx.lineTo(x,y);ctx.strokeStyle=NAVY;ctx.lineWidth=2;ctx.lineCap="round";ctx.stroke();e.preventDefault();};
  const end=()=>{drawing.current=false;};
  const save=()=>{const d=ref.current.toDataURL("image/png");setSaved(d);onSave(d);};
  const clear=()=>{ref.current.getContext("2d").clearRect(0,0,ref.current.width,ref.current.height);setSaved(null);onSave(null);};
  return(<div style={{marginTop:10}}><span style={st.fl}>{label}</span>{saved?(<div style={{border:`1px solid ${GRAY2}`,borderRadius:6,overflow:"hidden",position:"relative"}}><img src={saved} style={{width:"100%",height:80,objectFit:"contain",background:"#FFF"}} alt="assinatura"/><button onClick={clear} style={{position:"absolute",top:4,right:4,...st.btn(RED,false),padding:"3px 8px",fontSize:10,marginTop:0}}>✕</button></div>):(<><div style={{border:`2px dashed ${GRAY2}`,borderRadius:6,background:"#FFF",touchAction:"none",cursor:"crosshair"}}><canvas ref={ref} width={560} height={80} style={{width:"100%",height:80,display:"block"}} onMouseDown={start} onMouseMove={move} onMouseUp={end} onMouseLeave={end} onTouchStart={start} onTouchMove={move} onTouchEnd={end}/></div><div style={{display:"flex",gap:6,marginTop:5}}><button style={{...st.btn(GREEN,false),flex:1,padding:"8px",fontSize:11,marginTop:0}} onClick={save}>💾 Salvar</button><button style={{...st.btn(GRAY,false),flex:1,padding:"8px",fontSize:11,marginTop:0}} onClick={clear}>✕ Limpar</button></div></>)}</div>);
}

// ── APP PRINCIPAL ──────────────────────────────────────────────────────────
export default function App(){
  const hoje=new Date().toISOString().split("T")[0];
  const[tab,setTab]=useState("login");
  const[usuario,setUsuario]=useState(null);
  const[loginEmail,setLoginEmail]=useState("");const[loginSenha,setLoginSenha]=useState("");const[loginErro,setLoginErro]=useState("");
  const[loginConcess,setLoginConcess]=useState("");const[loginConcessCpf,setLoginConcessCpf]=useState("");
  const[ataSel,setAtaSel]=useState(null);
  const[dadosV,setDadosV]=useState({contrato:"",chassi:"",placa:"",cor:"",hodometro:"",data:hoje,destinatario:"",empenho:"",obsGeral:"",horaInicio:""});
  const[fotoChassi,setFotoChassi]=useState(null);
  const[respostas,setRespostas]=useState({});const[fotos,setFotos]=useState({});
  const[assinFiscal,setAssinFiscal]=useState(null);const[assinConcess,setAssinConcess]=useState(null);
  const[statusOverride,setStatusOverride]=useState(null);const[showResumo,setShowResumo]=useState(false);
  const[toast,setToast]=useState({msg:"",show:false});const[registros,setRegistros]=useState([]);
  const[buscaChassi,setBuscaChassi]=useState("");const[buscaFiltro,setBuscaFiltro]=useState("todos");const[buscaCt,setBuscaCt]=useState("");
  const[loteSet,setLoteSet]=useState(new Set());const[loteDe,setLoteDe]=useState(hoje);const[loteAte,setLoteAte]=useState(hoje);
  const[offlineAlert,setOfflineAlert]=useState(!navigator.onLine);
  const[qrMode,setQrMode]=useState(null);
  const[editandoKey,setEditandoKey]=useState(null);
  const qrRef=useRef(null);const qrStream=useRef(null);const qrInterval=useRef(null);
  const toastTimer=useRef(null);

  const secoes=ataSel?montarSecoes(ataSel.tipo,ataSel.cadeados):[];
  const TOTAL=secoes.reduce((a,s)=>a+s.itens.length,0);

  useEffect(()=>{
    const stored=Object.keys(localStorage).filter(k=>k.startsWith("sfc_cl_")).map(k=>{try{return JSON.parse(localStorage.getItem(k));}catch{return null;}}).filter(Boolean);
    setRegistros(stored);
    const onoff=()=>setOfflineAlert(!navigator.onLine);
    window.addEventListener("online",onoff);window.addEventListener("offline",onoff);
    return()=>{window.removeEventListener("online",onoff);window.removeEventListener("offline",onoff);};
  },[]);

  const showToast=msg=>{setToast({msg,show:true});clearTimeout(toastTimer.current);toastTimer.current=setTimeout(()=>setToast(t=>({...t,show:false})),3500);};
  const hoje_count=registros.filter(r=>r.data===hoje).length;

  // LOGIN
  const loginDemo=()=>{
    setLoginErro("");
    if(!loginEmail.trim()){setLoginErro("Digite seu e-mail institucional");return;}
    if(!loginEmail.includes("@mj.gov.br")&&!loginEmail.includes("@")){setLoginErro("Use seu e-mail @mj.gov.br");return;}
    if(!loginSenha){setLoginErro("Digite sua senha");return;}
    const nome=loginEmail.split("@")[0].split(".").map(p=>p.charAt(0).toUpperCase()+p.slice(1)).join(" ");
    const u={nome,email:loginEmail.trim(),concess:loginConcess.trim(),ccessCpf:loginConcessCpf.trim(),initials:nome.split(" ").map(p=>p[0]).join("").substring(0,2).toUpperCase()};
    setUsuario(u);setTab("novo");showToast("✅ Bem-vindo, "+u.nome.split(" ")[0]+"!");
  };

  // QR CODE
  const startQR=useCallback((mode)=>{
    setQrMode(mode);
    navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:1280},height:{ideal:720}}})
      .then(stream=>{
        qrStream.current=stream;
        const v=qrRef.current;if(!v)return;
        v.srcObject=stream;
        v.onloadedmetadata=()=>{ v.play(); };

        const iniciarDeteccao=()=>{
          // BarcodeDetector nativo (Safari iOS 17+ / Chrome Android)
          if("BarcodeDetector" in window){
            const detector=new (window as any).BarcodeDetector({formats:["qr_code","code_128","data_matrix","ean_13","ean_8","upc_a"]});
            qrInterval.current=setInterval(async()=>{
              if(!v||v.readyState<v.HAVE_ENOUGH_DATA||v.videoWidth===0)return;
              try{
                const codes=await detector.detect(v);
                if(codes&&codes.length>0){
                  const val=codes[0].rawValue.trim().toUpperCase();
                  if(mode==="busca"){setBuscaChassi(val);}else{setDadosV(d=>({...d,chassi:val}));}
                  showToast("✅ Chassi: "+val);stopQR();
                }
              }catch(e){}
            },400);
          } else {
            // Fallback: jsQR via CDN
            const loadAndScan=()=>{
              if(!(window as any).jsQR){
                const s=document.createElement("script");
                s.src="https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js";
                s.onload=()=>startInterval();
                s.onerror=()=>showToast("⚠️ Leitor QR indisponível — digite o chassi manualmente");
                document.head.appendChild(s);
              } else { startInterval(); }
            };
            const startInterval=()=>{
              qrInterval.current=setInterval(()=>{
                if(!v||v.readyState<v.HAVE_ENOUGH_DATA||v.videoWidth===0)return;
                const c=document.createElement("canvas");c.width=v.videoWidth;c.height=v.videoHeight;
                c.getContext("2d").drawImage(v,0,0,c.width,c.height);
                try{
                  const img=c.getContext("2d").getImageData(0,0,c.width,c.height);
                  const code=(window as any).jsQR(img.data,img.width,img.height,{inversionAttempts:"attemptBoth"});
                  if(code){const val=code.data.trim().toUpperCase();if(mode==="busca"){setBuscaChassi(val);}else{setDadosV(d=>({...d,chassi:val}));}showToast("✅ Chassi: "+val);stopQR();}
                }catch(e){}
              },400);
            };
            loadAndScan();
          }
        };

        // Aguarda o vídeo ter frames reais antes de iniciar
        v.addEventListener("playing",iniciarDeteccao,{once:true});
      })
      .catch(()=>{setQrMode(null);showToast("⚠️ Câmera indisponível — digite manualmente");});
  },[]);
  const stopQR=useCallback(()=>{
    clearInterval(qrInterval.current);
    if(qrStream.current){qrStream.current.getTracks().forEach(t=>t.stop());qrStream.current=null;}
    setQrMode(null);
  },[]);

  const setCIA=useCallback((cod,cia)=>{setRespostas(r=>({...r,[cod]:{...r[cod],cia:r[cod]?.cia===cia?null:cia,obs:r[cod]?.obs||""}}));},[]);
  const setObs=useCallback((cod,obs)=>setRespostas(r=>({...r,[cod]:{...r[cod],obs}})),[]);
  const setExtra=useCallback((cod,key,val)=>setRespostas(r=>({...r,[cod]:{...r[cod],[key]:val}})),[]);
  const addFoto=async(cod,file)=>{const b64=await compressImg(file);setFotos(f=>({...f,[cod]:[...(f[cod]||[]),b64]}));};
  const removeFoto=(cod,idx)=>setFotos(f=>({...f,[cod]:f[cod].filter((_,i)=>i!==idx)}));
  const marcarC=secId=>{const sec=secoes.find(s=>s.id===secId);if(!sec)return;setRespostas(r=>{const nr={...r};sec.itens.forEach(i=>{nr[i.cod]={...nr[i.cod],cia:"C",obs:nr[i.cod]?.obs||""};});return nr;});showToast("✔ Seção marcada como Conforme");};

  const feitos=Object.values(respostas).filter(r=>r.cia!==null).length;
  const pct=TOTAL>0?Math.round(feitos/TOTAL*100):0;

  // VERIFICAR CHASSI DUPLICADO
  const verificarChassi=(chassi)=>{
    const idx=getChassiIdx();
    if(idx[chassi]){
      const info=idx[chassi];
      return `⚠️ CHASSI JÁ REGISTRADO\nFiscal: ${info.fiscal}\nData: ${info.data}\nContrato: ${info.contrato}`;
    }
    return null;
  };

  // SALVAR
  const salvarLocal=()=>{
    const c=Object.values(respostas).filter(r=>r.cia==="C").length;
    const i=Object.values(respostas).filter(r=>r.cia==="I").length;
    const a=Object.values(respostas).filter(r=>r.cia==="A").length;
    const n=TOTAL-Object.values(respostas).filter(r=>r.cia!==null).length;
    const sv=statusViatura(respostas,secoes);
    const reg={...dadosV,fiscal:usuario?.nome||"",fiscalEmail:usuario?.email||"",
      concess:usuario?.concess||"",ccessCpf:usuario?.ccessCpf||"",
      ata:ataSel?.num||"",modelo:ataSel?.modelo||"",tipo:ataSel?.tipo||"",
      respostas:{...respostas},fotos:{...fotos},fotoChassi,assinFiscal,assinConcess,
      finalizado:new Date().toISOString(),horaFim:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),
      total:TOTAL,conformes:c,irregulares:i,ausentes:a,naAvaliados:n,status:statusOverride||sv.label,
      sincronizado:false};
    // Se estiver editando, usa a mesma chave; caso contrário, cria nova
    const key=editandoKey||("sfc_cl_"+reg.chassi+"_"+Date.now());
    localStorage.setItem(key,JSON.stringify(reg));
    const idx=getChassiIdx();
    idx[reg.chassi]={fiscal:reg.fiscal,data:reg.data,contrato:reg.contrato,key};
    saveChassiIdx(idx);
    if(editandoKey){
      setRegistros(prev=>prev.map(r=>r.chassi===reg.chassi&&r.finalizado===reg.finalizado?reg:r));
    }else{
      setRegistros(prev=>[reg,...prev]);
    }
    setEditandoKey(null);
    return{reg,key};
  };

  // SINCRONIZAR COM SHAREPOINT (simulado)
  const sincronizarSharePoint=async(reg)=>{
    if(!navigator.onLine)return false;
    await new Promise(r=>setTimeout(r,800));
    return true;
  };

  // PDF
  const gerarPDF=(reg,blank=false)=>{
    const d=reg,r=blank?{}:(reg.respostas||{}),f=blank?{}:(reg.fotos||{});
    const df=d.data?new Date(d.data+"T12:00:00").toLocaleDateString("pt-BR"):"—";
    const tipoReg=d.tipo||"suv_grande";
    const cadeadosReg=ATAS.find(a=>a.num===d.ata)?.cadeados||false;
    const secsReg=montarSecoes(tipoReg,cadeadosReg);
    const sv=statusViatura(r,secsReg);
    let itHtml="";
    secsReg.forEach(sec=>{
      itHtml+=`<tr><td colspan="5" style="background:#0D1B2A;color:#E8B84B;font-weight:700;font-size:9px;padding:4px 7px;text-transform:uppercase">${sec.label}</td></tr>`;
      sec.itens.forEach(item=>{
        const resp=r[item.cod]||{cia:null,obs:""};
        const bg=blank?"#FFF":resp.cia==="I"?"#FEF9EC":resp.cia==="A"?"#FEF2F2":"#FFF";
        const cs=!blank&&resp.cia==="C"?"color:#15643A;font-weight:900":"";
        const is=!blank&&resp.cia==="I"?"color:#B45309;font-weight:900":"";
        const as=!blank&&resp.cia==="A"?"color:#B91C1C;font-weight:900":"";
        const dh=item.defeso?`<div style="font-size:8px;color:#92400E;background:#FEF3C7;border:1px solid #F59E0B;border-radius:3px;padding:2px 4px;margin-top:2px">⚠️ Verificar defeso eleitoral — Inf. 611/2026</div>`:"";
        const oh=!blank&&resp.obs?`<div style="font-size:8px;color:#B45309;margin-top:1px;font-style:italic">📝 ${resp.obs}</div>`:"";
        const snH=item.simNao&&!blank?`<div style="font-size:8px;color:#374151;margin-top:1px">Possui: ${resp.simNao||"☐ Sim  ☐ Não"}</div>`:item.simNao?`<div style="font-size:8px;color:#374151;margin-top:1px">Possui: ☐ Sim  ☐ Não</div>`:"";
        const cnH=item.canil&&!blank?`<div style="font-size:8px;color:#374151;margin-top:1px">Tipo: ${resp.canil||"☐ Canil  ☐ Cela"}</div>`:item.canil?`<div style="font-size:8px;color:#374151;margin-top:1px">Tipo: ☐ Canil  ☐ Cela</div>`:"";
        const fts=!blank?(f[item.cod]||[]).map(b64=>`<img src="${b64}" style="width:100%;max-width:150px;border-radius:3px;border:1px solid #E5E7EB;margin-top:2px;display:block"/>`).join(""):"";
        const cMark=!blank&&resp.cia==="C"?"✔":"";
        const iMark=!blank&&resp.cia==="I"?"✔":"";
        const aMark=!blank&&resp.cia==="A"?"✔":"";
        itHtml+=`<tr style="background:${bg};border-bottom:1px solid #E5E7EB">
          <td style="padding:3px 5px;font-size:9px;font-weight:700;color:#C8962A;white-space:nowrap">${item.cod.replace(/[a-z]/g,"")}</td>
          <td style="padding:3px 5px;font-size:9px;line-height:1.3">${item.label}${dh}${oh}${snH}${cnH}${fts}</td>
          <td style="text-align:center;font-size:11px;${cs};width:22px">${blank?"☐":cMark}</td>
          <td style="text-align:center;font-size:11px;${is};width:22px">${blank?"☐":iMark}</td>
          <td style="text-align:center;font-size:11px;${as};width:22px">${blank?"☐":aMark}</td>
        </tr>`;
      });
    });
    const cabFoto=!blank&&d.fotoChassi?`<div style="margin-top:5px"><img src="${d.fotoChassi}" style="height:60px;border-radius:4px;border:1px solid #E5E7EB" alt="chassi"/></div>`:"";
    const obsGeral=!blank&&d.obsGeral?`<div style="padding:8px 13px;background:#FEF9EC;border-top:1px solid #E5E7EB;font-size:9px;color:#78350F"><strong>📝 Observação geral:</strong> ${d.obsGeral}</div>`:"";
    const assinH=(sig,nome,email,papel)=>`<div style="border-top:2px solid #0D1B2A;padding-top:6px;text-align:center">${!blank&&sig?`<img src="${sig}" style="height:48px;max-width:190px;object-fit:contain;display:block;margin:0 auto 4px"/>`:`<div style="height:48px"></div>`}<p style="font-size:9px;color:#374151">${papel}</p><strong style="font-size:10px;display:block;margin-top:2px">${nome||"___________________________"}</strong><p style="font-size:9px;color:#374151">${email||""}</p></div>`;
    const html=`<html><head><meta charset="UTF-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:Arial,sans-serif;color:#0D1B2A;font-size:10px}table{border-collapse:collapse;width:100%}</style></head><body>
<div style="background:#0D1B2A;color:#FFF;padding:11px 16px"><h1 style="font-size:14px;font-weight:800;margin-bottom:2px">CHECK-LIST DE RECEBIMENTO DE VIATURA${blank?" — FORMULÁRIO EM BRANCO":""}</h1><p style="font-size:9px;color:#C8962A">SENASP / DGFNSP / CGLIC / SFC — Ministério da Justiça e Segurança Pública</p></div>
<div style="height:3px;background:linear-gradient(90deg,#C8962A,#E8B84B)"></div>
<div style="padding:8px 13px;background:#F5F3EE;display:grid;grid-template-columns:repeat(3,1fr);gap:5px;border-bottom:2px solid #E5E7EB">
  <div><label style="font-size:8px;font-weight:700;text-transform:uppercase;color:#6B7280;display:block">Data</label><span style="font-size:11px;font-weight:700;font-family:monospace">${blank?"___/___/______":df}</span></div>
  <div><label style="font-size:8px;font-weight:700;text-transform:uppercase;color:#6B7280;display:block">Contrato</label><span style="font-size:11px;font-weight:700;font-family:monospace">${blank?"___________":d.contrato||"—"}</span></div>
  <div><label style="font-size:8px;font-weight:700;text-transform:uppercase;color:#6B7280;display:block">Ata</label><span style="font-size:11px;font-weight:700;font-family:monospace">${blank?"___________":d.ata||"—"}</span></div>
  <div><label style="font-size:8px;font-weight:700;text-transform:uppercase;color:#6B7280;display:block">Chassi</label><span style="font-size:11px;font-weight:700;font-family:monospace">${blank?"_________________________":d.chassi||"—"}</span>${cabFoto}</div>
  <div><label style="font-size:8px;font-weight:700;text-transform:uppercase;color:#6B7280;display:block">Placa</label><span style="font-size:11px;font-weight:700;font-family:monospace">${blank?"_________":d.placa||"—"}</span></div>
  <div><label style="font-size:8px;font-weight:700;text-transform:uppercase;color:#6B7280;display:block">Modelo</label><span style="font-size:11px;font-weight:700;font-family:monospace">${blank?"_________________________":d.modelo||"—"}</span></div>
  <div><label style="font-size:8px;font-weight:700;text-transform:uppercase;color:#6B7280;display:block">Cor</label><span style="font-size:11px;font-weight:700;font-family:monospace">${blank?"___________":d.cor||"—"}</span></div>
  <div><label style="font-size:8px;font-weight:700;text-transform:uppercase;color:#6B7280;display:block">Hodômetro</label><span style="font-size:11px;font-weight:700;font-family:monospace">${blank?"_______ km":d.hodometro?d.hodometro+" km":"—"}</span></div>
  <div><label style="font-size:8px;font-weight:700;text-transform:uppercase;color:#6B7280;display:block">Destinatário</label><span style="font-size:11px;font-weight:700;font-family:monospace">${blank?"_________________________":d.destinatario||"—"}</span></div>
  <div><label style="font-size:8px;font-weight:700;text-transform:uppercase;color:#6B7280;display:block">Empenho</label><span style="font-size:11px;font-weight:700;font-family:monospace">${blank?"_________________________":d.empenho||"—"}</span></div>
  <div><label style="font-size:8px;font-weight:700;text-transform:uppercase;color:#6B7280;display:block">Início</label><span style="font-size:11px;font-weight:700;font-family:monospace">${blank?"_____":d.horaInicio||"—"}</span></div>
  <div><label style="font-size:8px;font-weight:700;text-transform:uppercase;color:#6B7280;display:block">Fim</label><span style="font-size:11px;font-weight:700;font-family:monospace">${blank?"_____":d.horaFim||"—"}</span></div>
</div>
${!blank?`<div style="padding:6px 13px;background:${sv.bg};border-bottom:2px solid #E5E7EB;text-align:center;font-weight:800;font-size:13px;color:${sv.color}">${d.status||sv.label}</div>`:""}
${!blank?`<div style="display:flex;gap:9px;padding:7px 13px;background:#FFF;border-bottom:2px solid #E5E7EB">
  <div style="flex:1;text-align:center;padding:6px;border-radius:5px;background:#D1FAE5"><span style="font-size:19px;font-weight:900;display:block;color:#065F46">${d.conformes}</span><span style="font-size:8px;font-weight:700;text-transform:uppercase;color:#065F46">Conforme</span></div>
  <div style="flex:1;text-align:center;padding:6px;border-radius:5px;background:#FEF3C7"><span style="font-size:19px;font-weight:900;display:block;color:#92400E">${d.irregulares}</span><span style="font-size:8px;font-weight:700;text-transform:uppercase;color:#92400E">Irregular</span></div>
  <div style="flex:1;text-align:center;padding:6px;border-radius:5px;background:#FEE2E2"><span style="font-size:19px;font-weight:900;display:block;color:#991B1B">${d.ausentes}</span><span style="font-size:8px;font-weight:700;text-transform:uppercase;color:#991B1B">Ausente</span></div>
  <div style="flex:1;text-align:center;padding:6px;border-radius:5px;background:#F3F4F6"><span style="font-size:19px;font-weight:900;display:block;color:#374151">${d.naAvaliados}</span><span style="font-size:8px;font-weight:700;text-transform:uppercase;color:#374151">N/Aval.</span></div>
</div>`:""}
<table>
<thead><tr style="background:#1B2E45;color:#FFF">
  <td style="padding:5px 6px;font-size:9px;font-weight:700;width:28px">Cód</td>
  <td style="padding:5px 6px;font-size:9px;font-weight:700">Item</td>
  <td style="padding:5px 6px;font-size:9px;font-weight:700;width:22px;text-align:center">C</td>
  <td style="padding:5px 6px;font-size:9px;font-weight:700;width:22px;text-align:center">I</td>
  <td style="padding:5px 6px;font-size:9px;font-weight:700;width:22px;text-align:center">A</td>
</tr></thead>
<tbody>${itHtml}</tbody>
</table>
${obsGeral}
<div style="padding:13px;display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:14px">
  ${assinH(!blank?reg.assinFiscal:null,blank?"":d.fiscal,blank?"":d.fiscalEmail,"Comissão de Recebimento Local")}
  ${assinH(!blank?reg.assinConcess:null,blank?"":d.concess,blank?"":d.ccessCpf,"Representante da Concessionária")}
</div>
<div style="background:#0D1B2A;color:#9CA3AF;font-size:8px;padding:6px 13px;text-align:center;margin-top:16px">Gerado em ${new Date().toLocaleString("pt-BR")} · SFC/CGLIC/DGFNSP/SENASP/MJSP · sfc.senasp@mj.gov.br · (61) 2025-9826</div>
</body></html>`;
    const nome=blank?`Checklist_FORMULARIO_BRANCO_${ataSel?.num?.replace("/","_")||"SFC"}.pdf`:`Checklist_${d.chassi}_${(d.contrato||"").replace("/","_")}.pdf`;
    const blob=new Blob([html],{type:"text/html"});const url=URL.createObjectURL(blob);
    const a=document.createElement("a");a.href=url;a.download=nome;a.click();URL.revokeObjectURL(url);
    showToast("📄 "+nome);
  };

  // RELATÓRIO
  const gerarRelatorio=()=>{
    const regs=registros.filter(r=>(!loteDe||r.data>=loteDe)&&(!loteAte||r.data<=loteAte));
    if(!regs.length){showToast("⚠️ Nenhum registro no período");return;}
    const header=["Chassi","Contrato","Ata","Modelo","Tipo","Fiscal","Email Fiscal","Destinatário","Data","Hora Início","Hora Fim","Placa","Cor","Hodômetro","Empenho","Status","Conformes","Irregulares","Ausentes","N/Avaliados","Sincronizado","Itens Pendentes"];
    const rows=regs.map(r=>{
      const tipoR=r.tipo||"suv_grande";const cadR=ATAS.find(a=>a.num===r.ata)?.cadeados||false;
      const secs=montarSecoes(tipoR,cadR);
      const pend=secs.flatMap(s=>s.itens.filter(i=>!i.naoBloqueante&&(r.respostas?.[i.cod]?.cia==="I"||r.respostas?.[i.cod]?.cia==="A")).map(i=>`${i.cod}:${r.respostas[i.cod].cia}${r.respostas[i.cod].obs?" ("+r.respostas[i.cod].obs+")":""}`)).join(" | ");
      return[r.chassi,r.contrato,r.ata||"",r.modelo||"",r.tipo||"",r.fiscal,r.fiscalEmail||"",r.destinatario,r.data,r.horaInicio||"",r.horaFim||"",r.placa,r.cor,r.hodometro,r.empenho||"",r.status,r.conformes,r.irregulares,r.ausentes,r.naAvaliados,r.sincronizado?"Sim":"Não (offline)",pend].map(v=>`"${(v||"").toString().replace(/"/g,'""')}"`).join(",");
    });
    const csv="\uFEFF"+[header.join(","),...rows].join("\n");
    const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});const url=URL.createObjectURL(blob);
    const a=document.createElement("a");a.href=url;a.download=`Relatorio_SFC_${loteDe}_${loteAte}.csv`;a.click();URL.revokeObjectURL(url);
    showToast("📊 Relatório exportado!");
  };

  const filtrarRegistros=()=>{
    let regs=[...registros];
    if(buscaChassi.length>=3)regs=regs.filter(r=>r.chassi?.includes(buscaChassi));
    if(buscaCt)regs=regs.filter(r=>r.contrato?.includes(buscaCt)||(r.ata||"").includes(buscaCt));
    if(buscaFiltro==="pend")regs=regs.filter(r=>r.irregulares>0||r.ausentes>0||r.naAvaliados>0);
    if(buscaFiltro==="ok")regs=regs.filter(r=>r.irregulares===0&&r.ausentes===0&&r.naAvaliados===0);
    if(buscaFiltro==="nsync")regs=regs.filter(r=>!r.sincronizado);
    return regs.sort((a,b)=>b.finalizado>a.finalizado?1:-1);
  };
  const loteRegs=registros.filter(r=>(!loteDe||r.data>=loteDe)&&(!loteAte||r.data<=loteAte));

  // ── TELA LOGIN ──
  if(tab==="login"){return(
    <div style={{...st.wrap,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:"100vh",padding:20}}>
      <div style={st.toast(toast.show)}>{toast.msg}</div>
      <div style={{fontSize:48,marginBottom:12}}>🚔</div>
      <div style={{fontSize:18,fontWeight:800,textAlign:"center",marginBottom:2}}>SFC — Checklist de Viatura</div>
      <div style={{fontSize:11,color:GRAY,textAlign:"center",marginBottom:20}}>SENASP / MJSP — Setor de Fiscalização de Contratos</div>
      <div style={{width:"100%",maxWidth:380,background:"#FFF",borderRadius:12,padding:18,boxShadow:"0 2px 12px rgba(0,0,0,.1)"}}>
        <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:14,paddingBottom:10,borderBottom:`1px solid ${GRAY2}`}}>
          <svg width="18" height="18" viewBox="0 0 21 21"><rect x="1" y="1" width="9" height="9" fill="#F25022"/><rect x="11" y="1" width="9" height="9" fill="#7FBA00"/><rect x="1" y="11" width="9" height="9" fill="#00A4EF"/><rect x="11" y="11" width="9" height="9" fill="#FFB900"/></svg>
          <span style={{fontSize:12,fontWeight:700,color:NAVY}}>Acesso institucional @mj.gov.br</span>
        </div>
        <span style={{...st.fl,marginTop:0}}>E-mail institucional</span>
        <input style={st.inp} type="email" placeholder="nome.sobrenome@mj.gov.br" value={loginEmail} onChange={e=>setLoginEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&loginDemo()}/>
        <span style={st.fl}>Senha</span>
        <input style={st.inp} type="password" placeholder="••••••••" value={loginSenha} onChange={e=>setLoginSenha(e.target.value)} onKeyDown={e=>e.key==="Enter"&&loginDemo()}/>
        {loginErro&&<div style={{fontSize:11,color:RED,marginTop:6,fontWeight:600}}>⚠️ {loginErro}</div>}
        <div style={{height:1,background:GRAY2,margin:"14px 0"}}/>
        <span style={{...st.fl,marginTop:0}}>Representante da Concessionária / Empresa</span>
        <input style={st.inp} placeholder="Nome completo" value={loginConcess} onChange={e=>setLoginConcess(e.target.value)}/>
        <span style={st.fl}>CPF do Representante</span>
        <input style={st.inp} placeholder="000.000.000-00" value={loginConcessCpf} onChange={e=>setLoginConcessCpf(e.target.value)}/>
        <button style={{...st.btn("#0078D4",true),borderRadius:8,padding:"12px",fontSize:13,marginTop:14}} onClick={loginDemo}>🔐 Entrar</button>
        <p style={{fontSize:10,color:GRAY,textAlign:"center",marginTop:10,lineHeight:1.5}}>Em produção: autenticação via Microsoft 365 / Azure AD do MJSP.</p>
      </div>
    </div>
  );}

  // ── RESUMO ──
  if(showResumo){
    const sv=statusViatura(respostas,secoes);
    const pendentes=secoes.flatMap(s=>s.itens.filter(i=>!i.naoBloqueante&&(respostas[i.cod]?.cia==="I"||respostas[i.cod]?.cia==="A")).map(i=>({...i,resp:respostas[i.cod]})));
    const naoAval=TOTAL-Object.values(respostas).filter(r=>r.cia!==null).length;
    return(<div style={{...st.wrap,padding:14,paddingBottom:80}}>
      <div style={st.toast(toast.show)}>{toast.msg}</div>
      <div style={{background:sv.bg,borderRadius:8,padding:14,marginBottom:10,textAlign:"center",border:`2px solid ${sv.color}`}}>
        <div style={{fontSize:20,fontWeight:900,color:sv.color}}>{sv.label}</div>
        <div style={{fontSize:11,color:GRAY,marginTop:2}}>{dadosV.chassi} · {ataSel?.modelo||""}</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
        {[[Object.values(respostas).filter(r=>r.cia==="C").length,"Conformes",GREEN,GREEN2],[Object.values(respostas).filter(r=>r.cia==="I").length,"Irregulares",AMBER,AMBER2],[Object.values(respostas).filter(r=>r.cia==="A").length,"Ausentes",RED,RED2],[naoAval,"Não avaliados",GRAY,GRAY3]].map(([n,lb,c,bg])=>(
          <div key={lb} style={{background:bg,borderRadius:8,padding:"10px",textAlign:"center"}}>
            <div style={{fontSize:22,fontWeight:900,color:c}}>{n}</div>
            <div style={{fontSize:10,fontWeight:700,color:c,textTransform:"uppercase"}}>{lb}</div>
          </div>
        ))}
      </div>
      {pendentes.length>0&&(<div style={st.card}><div style={st.ct}>Itens com pendência</div>
        {pendentes.map(item=>(<div key={item.cod} style={{background:item.resp.cia==="I"?AMBER2:RED2,borderRadius:5,padding:"7px 9px",marginBottom:4,fontSize:11,color:item.resp.cia==="I"?"#78350F":"#991B1B"}}><strong style={{display:"block"}}>{item.resp.cia==="I"?"⚠️ IRREGULAR":"✕ AUSENTE"} — {item.label}</strong>{item.resp.obs&&<span style={{fontSize:10}}>📝 {item.resp.obs}</span>}</div>))}
      </div>)}
      <div style={st.card}><div style={st.ct}>Observação geral do veículo</div>
        <textarea style={{...st.inp,minHeight:60,fontSize:12}} placeholder="Anotações que não se encaixam nos itens acima..." value={dadosV.obsGeral} onChange={e=>setDadosV(d=>({...d,obsGeral:e.target.value}))}/>
      </div>
      <div style={st.card}><div style={st.ct}>Status final</div>
        {["✅ Aprovada","⚠️ Aprovada com ressalvas","❌ Reprovada"].map(op=>(<div key={op} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 0",cursor:"pointer"}} onClick={()=>setStatusOverride(op)}>
          <div style={{width:18,height:18,borderRadius:"50%",border:`2px solid ${(statusOverride||sv.label)===op?NAVY:GRAY2}`,background:(statusOverride||sv.label)===op?NAVY:CREAM,flexShrink:0}}/>
          <span style={{fontSize:13,fontWeight:600}}>{op}</span>
        </div>))}
      </div>
      <div style={{...st.card,background:"#EFF6FF",border:"1px solid #BFDBFE"}}>
        <p style={{fontSize:12,color:"#1E40AF",lineHeight:1.5}}>✍️ <strong>Assinaturas serão colhidas no final do dia</strong> na aba <strong>Lote</strong>.</p>
        {offlineAlert&&<p style={{fontSize:11,color:AMBER,marginTop:4,fontWeight:700}}>📴 Offline — checklist será sincronizado quando houver conexão.</p>}
      </div>
      <button style={st.btn(GREEN,true)} onClick={()=>{
        salvarLocal();
        setShowResumo(false);setTab("novo");setRespostas({});setFotos({});setAtaSel(null);setStatusOverride(null);setFotoChassi(null);setDadosV({contrato:"",chassi:"",placa:"",cor:"",hodometro:"",data:hoje,destinatario:"",empenho:"",obsGeral:"",horaInicio:""});
        showToast("💾 Checklist salvo!");
      }}>💾 Salvar Checklist</button>
      <button style={{...st.btn(GRAY,true),marginTop:5}} onClick={()=>setShowResumo(false)}>← Voltar ao checklist</button>
    </div>);}

  // ── APP ──
  return(<div style={st.wrap}>
    <div style={st.toast(toast.show)}>{toast.msg}</div>

    {/* QR OVERLAY */}
    {qrMode&&(<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.93)",zIndex:300,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{position:"relative",width:"100%",maxWidth:290}}>
        <video ref={qrRef} autoPlay playsInline muted style={{width:"100%",borderRadius:9,border:`3px solid ${GOLD}`}}/>
      </div>
      <p style={{color:"#FFF",fontSize:13,margin:"13px 0 4px",textAlign:"center"}}>📷 Aponte para o QR Code do chassi</p>
      <button style={{...st.btn(RED,false),padding:"10px 26px",marginTop:12}} onClick={stopQR}>✕ Cancelar</button>
    </div>)}

    <div style={st.hdr}>
      <div>
        <div style={{fontSize:12,fontWeight:800,letterSpacing:".06em",textTransform:"uppercase"}}>SFC — Checklist Viatura</div>
        <div style={{fontSize:10,color:GOLD2,marginTop:1}}>SENASP / MJSP {offlineAlert?"· 📴 OFFLINE":""}</div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        {hoje_count>0&&<div style={{background:GOLD,color:NAVY,borderRadius:12,padding:"2px 8px",fontSize:11,fontWeight:800}}>{hoje_count} hoje</div>}
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:11,color:GOLD2,maxWidth:90,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{usuario?.nome?.split(" ")[0]}</div>
          <div style={{fontSize:9,color:GRAY,cursor:"pointer"}} onClick={()=>{setUsuario(null);setTab("login");}}>Sair</div>
        </div>
        <div style={{width:30,height:30,borderRadius:"50%",background:GOLD,color:NAVY,fontWeight:800,fontSize:12,display:"flex",alignItems:"center",justifyContent:"center",border:`2px solid ${GOLD2}`}}>{usuario?.initials}</div>
      </div>
    </div>
    <div style={st.tabs}>{[["novo","📋 Novo"],["insp","🔍 Vistoria"],["busca","🔎 Buscar"],["lote","📦 Lote"]].map(([id,label])=>(<button key={id} style={st.tab(tab===id)} onClick={()=>setTab(id)}>{label}</button>))}</div>

    {/* NOVO */}
    {tab==="novo"&&(<div style={{padding:13,paddingBottom:80}}>
      <div style={st.card}>
        <div style={st.ct}>
          Selecionar Ata de Registro de Preços
          <button style={{...st.btn(NAVY,false),padding:"5px 9px",fontSize:10}} onClick={()=>{
            const keys=Object.keys(localStorage).filter(k=>k.startsWith("sfc_cl_"));
            if(!keys.length){showToast("⚠️ Nenhum registro anterior");return;}
            // Pegar o mais recente pelo timestamp no final da chave
            keys.sort((a,b)=>parseInt(b.split("_").pop()||"0")-parseInt(a.split("_").pop()||"0"));
            const u=JSON.parse(localStorage.getItem(keys[0]));
            const ataAnterior=ATAS.find(a=>a.num===u.ata);
            if(ataAnterior)setAtaSel(ataAnterior);
            setDadosV(d=>({...d,contrato:u.contrato||""}));
            showToast("↩ Último checklist carregado");
          }}>↩ Repetir</button>
        </div>
        <div style={{display:"grid",gap:6,maxHeight:300,overflowY:"auto",paddingRight:4}}>
          {ATAS.map(ata=>(<div key={ata.id} onClick={()=>{setAtaSel(ata);}} style={{border:`2px solid ${ataSel?.id===ata.id?GOLD:GRAY2}`,borderRadius:8,padding:"10px 12px",cursor:"pointer",background:ataSel?.id===ata.id?"#FEF9EC":"#FFF",transition:"all .15s"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div>
                <div style={{fontSize:12,fontWeight:800,color:NAVY}}>Ata {ata.num} — Item {ata.item}</div>
                <div style={{fontSize:11,color:NAVY,fontWeight:700,marginTop:1,lineHeight:1.3}}>{ata.desc}</div>
                <div style={{fontSize:10,color:GRAY,marginTop:2}}>{ata.modelo}</div>
              </div>
              {ataSel?.id===ata.id&&<div style={{fontSize:18,color:GOLD,flexShrink:0}}>✔</div>}
            </div>
            <div style={{display:"flex",gap:5,marginTop:5,flexWrap:"wrap"}}>
              <span style={{...st.bdg("#065F46",GREEN2),fontSize:9}}>{ata.fornecedor.split(" ")[0]}</span>
              <span style={{...st.bdg("#374151",GRAY3),fontSize:9}}>SEI {ata.sei}</span>
              {ata.valor&&<span style={{...st.bdg("#92400E",AMBER2),fontSize:9}}>R$ {ata.valor.toLocaleString("pt-BR",{minimumFractionDigits:2})}</span>}
            </div>
          </div>))}
        </div>
      </div>

      {ataSel&&(<div style={st.card}>
        <div style={st.ct}>Identificação da Viatura</div>
        <div style={{background:"#EFF6FF",border:"1px solid #BFDBFE",borderRadius:6,padding:"8px 10px",marginBottom:10,fontSize:11,color:"#1E40AF"}}>
          🏷️ <strong>{ataSel.modelo}</strong> — Ata {ataSel.num} | SEI {ataSel.sei}
        </div>

        {/* Contrato */}
        <span style={st.fl}>Contrato</span>
        <input style={st.inp} placeholder="ex: 269/2025" value={dadosV.contrato} onChange={e=>setDadosV(d=>({...d,contrato:e.target.value}))}/>

        {/* Chassi + QR + Foto */}
        <span style={st.fl}>Chassi</span>
        <div style={{display:"flex",gap:6}}>
          <input style={{...st.inp,flex:1,borderColor:dadosV.chassi&&!vinOk(dadosV.chassi,ataSel)?RED:GRAY2}}
            placeholder="ex: 9BG156FK0VC402100"
            value={dadosV.chassi}
            onChange={e=>{const v=e.target.value.toUpperCase();setDadosV(d=>({...d,chassi:v}));}}
            onBlur={()=>{
              if(dadosV.chassi.length>=5){
                const dup=verificarChassi(dadosV.chassi);
                if(dup)showToast(dup);
                if(!vinOk(dadosV.chassi,ataSel))showToast("⚠️ Prefixo do chassi não corresponde ao fabricante da ata selecionada");
              }
            }}/>
          <button style={{...st.btn(NAVY,false),padding:"9px 11px"}} onClick={()=>startQR("novo")} title="Ler QR Code">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zm0 4h2v2h-2zm-4 0h2v2h-2z"/></svg>
          </button>
          <label style={{...st.btn(NAVY2,false),padding:"9px 11px",cursor:"pointer"}} title="Fotografar chassi">
            📷
            <input type="file" accept="image/*" capture="environment" style={{display:"none"}} onChange={async e=>{if(e.target.files[0]){const b64=await compressImg(e.target.files[0]);setFotoChassi(b64);showToast("📷 Foto do chassi salva");}}}/>
          </label>
          <label style={{...st.btn(BLUE,false),padding:"9px 11px",cursor:"pointer"}} title="Foto da galeria">
            🖼️
            <input type="file" accept="image/*" style={{display:"none"}} onChange={async e=>{if(e.target.files[0]){const b64=await compressImg(e.target.files[0]);setFotoChassi(b64);showToast("🖼️ Foto do chassi salva");}}}/>
          </label>
        </div>
        {fotoChassi&&(<div style={{marginTop:6,position:"relative",display:"inline-block"}}>
          <img src={fotoChassi} style={{height:60,borderRadius:6,border:`1px solid ${GRAY2}`}} alt="chassi"/>
          <button onClick={()=>setFotoChassi(null)} style={{position:"absolute",top:-5,right:-5,width:18,height:18,borderRadius:"50%",background:RED,color:"#FFF",border:"none",cursor:"pointer",fontSize:10,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800}}>✕</button>
        </div>)}
        {dadosV.chassi&&!vinOk(dadosV.chassi,ataSel)&&(<div style={{fontSize:11,color:RED,marginTop:4,fontWeight:600}}>⚠️ Prefixo VIN não corresponde ao fabricante da ata</div>)}

        {/* Placa */}
        <span style={st.fl}>Placa</span>
        <input style={st.inp} placeholder="ABC1D23" value={dadosV.placa} onChange={e=>setDadosV(d=>({...d,placa:e.target.value.toUpperCase()}))}/>

        {/* Hodômetro */}
        <span style={st.fl}>Hodômetro (km)</span>
        <input style={{...st.inp,borderColor:parseInt(dadosV.hodometro)>50?AMBER:GRAY2}} type="number" placeholder="0" value={dadosV.hodometro} onChange={e=>setDadosV(d=>({...d,hodometro:e.target.value}))}/>
        {parseInt(dadosV.hodometro)>50&&<div style={{fontSize:11,color:AMBER,marginTop:3}}>⚠️ Hodômetro acima de 50km — observação recomendada</div>}

        {/* Cor */}
        <span style={st.fl}>Cor</span>
        <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:5}}>
          {CORES.map(cor=>(<button key={cor} style={{...st.btn(dadosV.cor===cor?NAVY:CREAM,false),color:dadosV.cor===cor?"#FFF":NAVY,border:`2px solid ${dadosV.cor===cor?NAVY:GRAY2}`,borderRadius:20,padding:"6px 12px",fontSize:12,marginTop:0}} onClick={()=>setDadosV(d=>({...d,cor}))}>{cor}</button>))}
        </div>

        {/* Destinatário */}
        <span style={st.fl}>Destinatário (Instituição / Órgão)</span>
        <input style={st.inp} placeholder="ex: PMAC, PCBA, BOPE-RJ" value={dadosV.destinatario} onChange={e=>setDadosV(d=>({...d,destinatario:e.target.value.toUpperCase()}))}/>

        {/* Empenho */}
        <span style={st.fl}>Empenho (opcional)</span>
        <input style={st.inp} placeholder="ex: 2025NE000123" value={dadosV.empenho} onChange={e=>setDadosV(d=>({...d,empenho:e.target.value.toUpperCase()}))}/>

        {/* Data e Hora */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          <div><span style={st.fl}>Data</span><input style={st.inp} type="date" value={dadosV.data} onChange={e=>setDadosV(d=>({...d,data:e.target.value}))}/></div>
          <div><span style={st.fl}>Hora Início</span><input style={st.inp} type="time" value={dadosV.horaInicio} onChange={e=>setDadosV(d=>({...d,horaInicio:e.target.value}))}/></div>
        </div>

        {/* Botão cheklist em branco */}
        <button style={{...st.btn(GRAY2,true),color:NAVY,marginTop:12,fontSize:11}} onClick={()=>{if(!ataSel){showToast("⚠️ Selecione uma ata");return;}gerarPDF({...dadosV,ata:ataSel.num,modelo:ataSel.modelo,tipo:ataSel.tipo,conformes:0,irregulares:0,ausentes:0,naAvaliados:TOTAL,status:""},true);}}>📋 Exportar checklist em branco (PDF)</button>
      </div>)}

      <button style={st.btn(ataSel?GOLD:GRAY,true)} onClick={()=>{
        if(!ataSel){showToast("⚠️ Selecione uma Ata");return;}
        if(!dadosV.chassi||!dadosV.contrato){showToast("⚠️ Preencha Contrato e Chassi");return;}
        const dup=verificarChassi(dadosV.chassi);
        if(dup&&!window.confirm(dup+"\n\nDeseja prosseguir mesmo assim?"))return;
        if(!dadosV.horaInicio)setDadosV(d=>({...d,horaInicio:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})}));
        setRespostas({});setFotos({});setTab("insp");window.scrollTo(0,0);showToast("▶ Vistoria iniciada — "+ataSel.modelo);
      }}>▶ Iniciar Vistoria</button>
    </div>)}

    {/* VISTORIA */}
    {tab==="insp"&&(<div style={{padding:13,paddingBottom:80}}>
      <div style={{...st.card,padding:"10px 12px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>
          <span style={{fontSize:11,fontWeight:800}}>Progresso — {ataSel?.modelo||""}</span>
          <span style={{fontSize:11,color:GOLD,fontWeight:800,fontFamily:"monospace",maxWidth:160,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{dadosV.chassi}</span>
        </div>
        <div style={{background:GRAY2,borderRadius:20,height:5,overflow:"hidden",margin:"5px 0"}}><div style={{height:"100%",width:pct+"%",background:`linear-gradient(90deg,${GOLD},${GREEN})`,borderRadius:20,transition:"width .3s"}}/></div>
        <div style={{fontSize:11,color:GRAY,textAlign:"right",marginTop:2}}>{feitos} de {TOTAL} ({pct}%)</div>
      </div>

      {secoes.map(sec=>(<div key={sec.id}>
        <div style={st.sh}><span style={{color:GOLD2}}>{sec.label}</span><button style={{...st.btn(GREEN,false),borderRadius:11,padding:"4px 9px",fontSize:10,marginTop:0}} onClick={()=>marcarC(sec.id)}>✔ Todos C</button></div>
        {sec.itens.map(item=>{
          const resp=respostas[item.cod]||{cia:null,obs:""};
          const ftsItem=fotos[item.cod]||[];
          const isIA=resp.cia==="I"||resp.cia==="A";
          return(<div key={item.cod} style={st.ci(resp.cia)}>
            {item.defeso&&(<div style={{background:AMBER2,border:`2px solid #F59E0B`,borderRadius:5,padding:"6px 9px",margin:"0 9px 6px",fontSize:11,color:"#78350F",lineHeight:1.5}}><strong style={{display:"block",marginBottom:2}}>⚠️ DEFESO ELEITORAL — a partir de 04/07/2026</strong>Verificar Informação 611/2026 (CGLIC) antes de aceitar.</div>)}
            <div style={{display:"flex",alignItems:"center",padding:"8px 10px",gap:6}}>
              <span style={{fontSize:10,fontWeight:800,color:GOLD,minWidth:30}}>{item.cod.replace(/[a-z]/g,"")}</span>
              <span style={{flex:1,fontSize:12,fontWeight:500,lineHeight:1.3}}>{item.label}</span>
              <div style={{display:"flex",gap:3,flexShrink:0}}>{["C","I","A"].map(t=>(<button key={t} style={st.cb(t,resp.cia===t)} onClick={()=>setCIA(item.cod,t)}>{t}</button>))}</div>
            </div>
            {item.simNao&&(<div style={{padding:"0 10px 8px",display:"flex",gap:8}}>{["Sim","Não"].map(v=>(<button key={v} style={{...st.btn(resp.simNao===v?NAVY:CREAM,false),color:resp.simNao===v?"#FFF":NAVY,border:`2px solid ${resp.simNao===v?NAVY:GRAY2}`,borderRadius:16,padding:"5px 14px",fontSize:12,marginTop:0}} onClick={()=>setExtra(item.cod,"simNao",v)}>{v}</button>))}</div>)}
            {item.canil&&(<div style={{padding:"0 10px 8px",display:"flex",gap:8}}>{["Canil","Cela"].map(v=>(<button key={v} style={{...st.btn(resp.canil===v?NAVY:CREAM,false),color:resp.canil===v?"#FFF":NAVY,border:`2px solid ${resp.canil===v?NAVY:GRAY2}`,borderRadius:16,padding:"5px 14px",fontSize:12,marginTop:0}} onClick={()=>setExtra(item.cod,"canil",v)}>{v}</button>))}</div>)}
            {isIA&&(<div style={{padding:"0 10px 9px",borderTop:`1px solid ${GRAY2}`}}>
              <span style={{fontSize:10,fontWeight:700,color:AMBER,textTransform:"uppercase",marginTop:6,display:"block"}}>📝 Observação</span>
              <textarea style={{...st.inp,fontSize:11,marginTop:4,minHeight:40,background:"#FEF9EC",borderColor:"#FCD34D"}} placeholder="Descreva a pendência..." value={resp.obs} onChange={e=>setObs(item.cod,e.target.value)}/>
              <span style={{fontSize:10,fontWeight:700,color:BLUE,textTransform:"uppercase",marginTop:7,display:"block"}}>📸 Fotos da pendência</span>
              <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:5}}>
                {ftsItem.map((src,idx)=>(<div key={idx} style={{position:"relative",width:68,height:68}}><img src={src} style={{width:68,height:68,objectFit:"cover",borderRadius:6,border:`1px solid ${GRAY2}`}} alt="foto"/><button onClick={()=>removeFoto(item.cod,idx)} style={{position:"absolute",top:-5,right:-5,width:18,height:18,borderRadius:"50%",background:RED,color:"#FFF",border:"none",cursor:"pointer",fontSize:10,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800}}>✕</button></div>))}
                <label style={{width:68,height:68,border:`2px dashed ${BLUE}`,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:BLUE,fontSize:22,background:"#EFF6FF"}} title="Câmera"><input type="file" accept="image/*" capture="environment" style={{display:"none"}} onChange={e=>{if(e.target.files[0])addFoto(item.cod,e.target.files[0]);}}/> 📷</label>
                <label style={{width:68,height:68,border:`2px dashed ${NAVY2}`,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:NAVY2,fontSize:22,background:"#F0F4FF"}} title="Galeria"><input type="file" accept="image/*" style={{display:"none"}} onChange={e=>{if(e.target.files[0])addFoto(item.cod,e.target.files[0]);}}/> 🖼️</label>
              </div>
            </div>)}
          </div>);})}
      </div>))}
      <button style={st.btn(GREEN,true)} onClick={()=>setShowResumo(true)}>✅ Revisar e Finalizar</button>
      <button style={{...st.btn(RED,true),marginTop:5}} onClick={()=>{if(window.confirm("Cancelar? Dados não salvos."))setTab("novo");}}>✕ Cancelar</button>
    </div>)}

    {/* BUSCA */}
    {tab==="busca"&&(<div style={{padding:13,paddingBottom:80}}>
      <div style={st.card}>
        <div style={st.ct}>Buscar Chassi / Pendências</div>
        <span style={st.fl}>Chassi</span>
        <div style={{display:"flex",gap:6}}>
          <input style={{...st.inp,flex:1}} placeholder="ex: 9BG156FK0VC402100" value={buscaChassi} onChange={e=>setBuscaChassi(e.target.value.toUpperCase())}/>
          <button style={{...st.btn(NAVY,false),padding:"9px 11px"}} onClick={()=>startQR("busca")}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zm0 4h2v2h-2zm-4 0h2v2h-2z"/></svg>
          </button>
        </div>
        <span style={st.fl}>Filtro</span>
        <select style={st.inp} value={buscaFiltro} onChange={e=>setBuscaFiltro(e.target.value)}>
          <option value="todos">Todos os registros</option>
          <option value="pend">Com pendências (I ou A)</option>
          <option value="ok">Somente aprovados</option>
          <option value="nsync">Não sincronizados (offline)</option>
        </select>
        <span style={st.fl}>Contrato ou Ata</span>
        <input style={st.inp} placeholder="ex: 269/2025 ou 18/2025" value={buscaCt} onChange={e=>setBuscaCt(e.target.value)}/>
      </div>
      {filtrarRegistros().length===0?(<div style={{textAlign:"center",padding:"34px 14px",color:GRAY}}><div style={{fontSize:36,marginBottom:9}}>🔍</div><p>Nenhum registro encontrado</p></div>):filtrarRegistros().map((reg,i)=>{
        const df=reg.data?new Date(reg.data+"T12:00:00").toLocaleDateString("pt-BR"):"—";
        const tp=reg.irregulares>0||reg.ausentes>0;
        const ataReg=ATAS.find(a=>a.num===reg.ata);
        const cadReg=ataReg?.cadeados||false;
        const secsReg=montarSecoes(reg.tipo||"suv_grande",cadReg);
        const sv=statusViatura(reg.respostas||{},secsReg);
        return(<div key={i} style={{background:"#FFF",borderRadius:8,padding:12,marginTop:7,borderLeft:`4px solid ${tp?AMBER:reg.sincronizado===false?BLUE:GOLD}`,boxShadow:"0 1px 4px rgba(0,0,0,.07)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
            <div style={{fontSize:13,fontWeight:800,fontFamily:"monospace",marginBottom:3}}>🚔 {reg.chassi}</div>
            <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:3}}>
              <div style={{fontSize:10,fontWeight:800,color:sv.color,background:sv.bg,borderRadius:10,padding:"2px 7px"}}>{reg.status||sv.label}</div>
              {reg.sincronizado===false&&<div style={{fontSize:9,color:BLUE,fontWeight:700}}>📴 Pendente sync</div>}
            </div>
          </div>
          <p style={{fontSize:11,color:GRAY,marginBottom:1}}>Contrato: <strong>{reg.contrato||"—"}</strong> | Ata: <strong>{reg.ata||"—"}</strong> | Data: <strong>{df}</strong></p>
          <p style={{fontSize:11,color:GRAY,marginBottom:1}}>Modelo: {reg.modelo||"—"} | Fiscal: {reg.fiscal||"—"}</p>
          {reg.destinatario&&<p style={{fontSize:11,color:GRAY}}>Destinatário: {reg.destinatario}</p>}
          {reg.empenho&&<p style={{fontSize:11,color:GRAY}}>Empenho: {reg.empenho}</p>}
          <div style={{marginTop:4}}>
            <span style={st.bdg("#065F46",GREEN2)}>✔ {reg.conformes} C</span>
            <span style={st.bdg("#92400E",AMBER2)}>⚠ {reg.irregulares} I</span>
            <span style={st.bdg("#991B1B",RED2)}>✕ {reg.ausentes} A</span>
            {reg.naAvaliados>0&&<span style={st.bdg("#374151",GRAY3)}>? {reg.naAvaliados} N/A</span>}
          </div>
          {reg.respostas&&secsReg.flatMap(s=>s.itens.filter(item=>!item.naoBloqueante&&(reg.respostas[item.cod]?.cia==="I"||reg.respostas[item.cod]?.cia==="A")).map(item=>{const rp=reg.respostas[item.cod];return(<div key={item.cod} style={{background:rp.cia==="I"?AMBER2:RED2,borderRadius:4,padding:"6px 9px",marginTop:4,fontSize:11,color:rp.cia==="I"?"#78350F":"#991B1B"}}><strong style={{display:"block",marginBottom:1}}>{rp.cia==="I"?"⚠️ IRREGULAR":"✕ AUSENTE"} — {item.label}</strong>{rp.obs&&<span style={{fontSize:10}}>📝 {rp.obs}</span>}</div>);}))}
          <div style={{display:"flex",gap:6,marginTop:9}}>
            <button style={{...st.btn(GOLD,false),flex:1,padding:"8px 11px",fontSize:11}} onClick={()=>gerarPDF(reg)}>📄 Reimprimir PDF</button>
            <button style={{...st.btn(NAVY2,false),padding:"8px 11px",fontSize:11}} onClick={()=>{
              // Carregar dados do registro para edição
              const ataReg2=ATAS.find(a=>a.num===reg.ata);
              if(ataReg2)setAtaSel(ataReg2);
              setDadosV({contrato:reg.contrato||"",chassi:reg.chassi||"",placa:reg.placa||"",cor:reg.cor||"",hodometro:reg.hodometro||"",data:reg.data||hoje,destinatario:reg.destinatario||"",empenho:reg.empenho||"",obsGeral:reg.obsGeral||"",horaInicio:reg.horaInicio||""});
              setRespostas(reg.respostas||{});
              setFotos(reg.fotos||{});
              setFotoChassi(reg.fotoChassi||null);
              setStatusOverride(reg.status||null);
              // Guardar a chave do registro sendo editado
              const keys=Object.keys(localStorage).filter(k=>k.startsWith("sfc_cl_"));
              const key=keys.find(k=>{try{const r=JSON.parse(localStorage.getItem(k));return r.chassi===reg.chassi&&r.finalizado===reg.finalizado;}catch{return false;}});
              setEditandoKey(key||null);
              setTab("insp");window.scrollTo(0,0);
              showToast("✏️ Editando checklist — "+reg.chassi);
            }}>✏️</button>
            <button style={{...st.btn(RED,false),padding:"8px 11px",fontSize:11}} onClick={()=>{
              if(!window.confirm("Excluir este checklist? Esta ação não pode ser desfeita."))return;
              const keys=Object.keys(localStorage).filter(k=>k.startsWith("sfc_cl_"));
              const key=keys.find(k=>{try{const r=JSON.parse(localStorage.getItem(k));return r.chassi===reg.chassi&&r.finalizado===reg.finalizado;}catch{return false;}});
              if(key){
                localStorage.removeItem(key);
                const idx=getChassiIdx();
                delete idx[reg.chassi];
                saveChassiIdx(idx);
              }
              setRegistros(prev=>prev.filter(r=>!(r.chassi===reg.chassi&&r.finalizado===reg.finalizado)));
              showToast("🗑️ Checklist excluído");
            }}>🗑️</button>
          </div>
        </div>);
      })}
    </div>)}

    {/* LOTE */}
    {tab==="lote"&&(<div style={{padding:13,paddingBottom:80}}>
      <div style={st.card}>
        <div style={st.ct}>Download em Lote + Relatório</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          <div><span style={st.fl}>De</span><input style={st.inp} type="date" value={loteDe} onChange={e=>setLoteDe(e.target.value)}/></div>
          <div><span style={st.fl}>Até</span><input style={st.inp} type="date" value={loteAte} onChange={e=>setLoteAte(e.target.value)}/></div>
        </div>
        <div style={{display:"flex",gap:6,marginTop:9}}>
          <button style={{...st.btn(NAVY,false),flex:1,padding:"8px 11px",fontSize:11}} onClick={()=>setLoteSet(new Set(loteRegs.map((_,i)=>i)))}>✔ Todos</button>
          <button style={{...st.btn(NAVY,false),flex:1,padding:"8px 11px",fontSize:11}} onClick={()=>setLoteSet(new Set())}>✕ Nenhum</button>
        </div>
      </div>
      <button style={{...st.btn(BLUE,true)}} onClick={gerarRelatorio}>📊 Exportar Relatório de Produção (CSV)</button>
      {loteRegs.length===0?(<div style={{textAlign:"center",padding:"34px 14px",color:GRAY}}><div style={{fontSize:36,marginBottom:9}}>📦</div><p>Nenhum checklist no período</p></div>):loteRegs.map((reg,i)=>(<div key={i} style={{display:"flex",alignItems:"center",gap:7,background:"#FFF",borderRadius:6,padding:"9px 11px",marginBottom:4,marginTop:6,boxShadow:"0 1px 3px rgba(0,0,0,.05)"}}>
        <div style={{width:20,height:20,borderRadius:4,border:`2px solid ${loteSet.has(i)?NAVY:GRAY2}`,background:loteSet.has(i)?NAVY:CREAM,color:"#FFF",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,flexShrink:0}} onClick={()=>setLoteSet(prev=>{const n=new Set(prev);n.has(i)?n.delete(i):n.add(i);return n;})}>{loteSet.has(i)?"✔":""}</div>
        <div style={{flex:1}}>
          <div style={{fontSize:12,fontWeight:800,fontFamily:"monospace",color:NAVY}}>{reg.chassi}</div>
          <div style={{fontSize:10,color:GRAY}}>{reg.ata||reg.contrato||"—"} · {reg.modelo||"—"} · {reg.data?new Date(reg.data+"T12:00:00").toLocaleDateString("pt-BR"):"—"} · {reg.irregulares+reg.ausentes>0?"⚠️ Pend.":"✅ OK"}</div>
        </div>
        <button style={{...st.btn(RED,false),padding:"5px 8px",fontSize:10,marginTop:0}} onClick={()=>{
          if(!window.confirm("Excluir este checklist?"))return;
          const keys=Object.keys(localStorage).filter(k=>k.startsWith("sfc_cl_"));
          const key=keys.find(k=>{try{const r=JSON.parse(localStorage.getItem(k));return r.chassi===reg.chassi&&r.finalizado===reg.finalizado;}catch{return false;}});
          if(key){localStorage.removeItem(key);const idx=getChassiIdx();delete idx[reg.chassi];saveChassiIdx(idx);}
          setRegistros(prev=>prev.filter(r=>!(r.chassi===reg.chassi&&r.finalizado===reg.finalizado)));
          showToast("🗑️ Excluído");
        }}>🗑️</button>
      </div>))}
      {/* ASSINATURAS FINAIS */}
      <div style={{...st.card,marginTop:8}}>
        <div style={st.ct}>✍️ Assinaturas — Final do Dia</div>
        <p style={{fontSize:11,color:GRAY,marginBottom:8,lineHeight:1.5}}>Serão incorporadas em todos os PDFs selecionados abaixo.</p>
        <AssinaturaCanvas label="Assinatura do Fiscal" onSave={setAssinFiscal}/>
        <AssinaturaCanvas label="Assinatura do Representante da Concessionária" onSave={setAssinConcess}/>
        {(assinFiscal||assinConcess)&&(<div style={{background:GREEN2,borderRadius:6,padding:"8px 10px",marginTop:8,fontSize:11,color:"#065F46",fontWeight:700}}>✅ Assinatura(s) coletada(s) — pronto para gerar PDFs.</div>)}
      </div>
      <button style={st.btn(GOLD,true)} onClick={async()=>{
        if(!loteSet.size){showToast("⚠️ Selecione ao menos um");return;}
        showToast(`⏳ Gerando ${loteSet.size} PDFs...`);
        for(const i of loteSet){await new Promise(r=>setTimeout(r,700));gerarPDF({...loteRegs[i],assinFiscal,assinConcess});}
        setTimeout(()=>showToast(`✅ ${loteSet.size} PDFs gerados!`),900);
      }}>📥 Baixar PDFs com Assinaturas</button>
    </div>)}
  </div>);
}
