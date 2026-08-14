export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  stock: number;
  tags: string[];
  featured?: boolean;
  isNew?: boolean;
  isOffer?: boolean;
  image: string;
  description: string;
  specifications: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    id: 'mouse-gamer-pro',
    name: 'Mouse Gamer Pro X',
    brand: 'Razer',
    category: 'Periféricos',
    subcategory: 'Mouse',
    price: 349,
    oldPrice: 499,
    discount: 30,
    rating: 4.9,
    reviews: 1243,
    stock: 18,
    tags: ['mouse', 'gaming', 'wireless'],
    featured: true,
    isOffer: true,
    image: '🖱️',
    description: 'Mouse ergonômico para gamers e profissionais, com sensor ultrarrápido e conexão sem fio estável.',
    specifications: [
      { label: 'Sensor', value: 'Optico 26000 DPI' },
      { label: 'Conexão', value: 'Wireless + USB-C' },
      { label: 'Botões', value: '7 programáveis' },
      { label: 'Peso', value: '82g' }
    ]
  },
  {
    id: 'tenis-nike-run',
    name: 'Tênis Nike Run Sprint',
    brand: 'Nike',
    category: 'Moda',
    subcategory: 'Tênis',
    price: 499,
    oldPrice: 699,
    discount: 29,
    rating: 4.8,
    reviews: 2103,
    stock: 27,
    tags: ['tenis', 'corrida', 'esportivo'],
    featured: true,
    isOffer: true,
    image: '👟',
    description: 'Tênis leve, respirável e com amortecimento premium para corrida e uso diário.',
    specifications: [
      { label: 'Material', value: 'Mesh e sintético' },
      { label: 'Amortecimento', value: 'Alta tecnologia' },
      { label: 'Cano', value: 'Médio' },
      { label: 'Uso', value: 'Corrida e casual' }
    ]
  },
  {
    id: 'teclado-mecanico-elite',
    name: 'Teclado Mecânico Elite',
    brand: 'Logitech',
    category: 'Periféricos',
    subcategory: 'Teclado',
    price: 429,
    oldPrice: 589,
    discount: 27,
    rating: 4.8,
    reviews: 980,
    stock: 15,
    tags: ['teclado', 'mecânico', 'switch'],
    isNew: true,
    image: '⌨️',
    description: 'Teclado mecânico premium com switches suaves e layout completo para produtividade e games.',
    specifications: [
      { label: 'Tipo', value: 'Mecânico' },
      { label: 'Switch', value: 'Red Linear' },
      { label: 'Layout', value: 'ABNT2' },
      { label: 'Iluminação', value: 'RGB' }
    ]
  },
  {
    id: 'monitor-4k-27',
    name: 'Monitor 4K Vision 27',
    brand: 'Samsung',
    category: 'Eletrônicos',
    subcategory: 'Monitores',
    price: 1699,
    oldPrice: 2199,
    discount: 23,
    rating: 4.7,
    reviews: 642,
    stock: 9,
    tags: ['monitor', '4k', 'ips'],
    featured: true,
    image: '🖥️',
    description: 'Monitor de alta definição com contraste incrível, ideal para edição e entretenimento em 4K.',
    specifications: [
      { label: 'Resolução', value: '3840x2160' },
      { label: 'Taxa de atualização', value: '144Hz' },
      { label: 'Painel', value: 'IPS' },
      { label: 'Tamanho', value: '27"' }
    ]
  },
  {
    id: 'notebook-creator',
    name: 'Notebook Creator 14',
    brand: 'Dell',
    category: 'Eletrônicos',
    subcategory: 'Notebooks',
    price: 3899,
    oldPrice: 4599,
    discount: 15,
    rating: 4.8,
    reviews: 866,
    stock: 12,
    tags: ['notebook', 'creator', 'ultrabook'],
    isOffer: true,
    image: '💻',
    description: 'Notebook leve e poderoso para trabalho, design e produtividade com performance confiável.',
    specifications: [
      { label: 'Processador', value: 'Intel Core i7' },
      { label: 'RAM', value: '16GB' },
      { label: 'SSD', value: '512GB' },
      { label: 'Tela', value: '14" Full HD' }
    ]
  },
  {
    id: 'headset-aurora',
    name: 'Headset Aurora Sound',
    brand: 'HyperX',
    category: 'Periféricos',
    subcategory: 'Headset',
    price: 599,
    oldPrice: 799,
    discount: 25,
    rating: 4.9,
    reviews: 1450,
    stock: 20,
    tags: ['headset', 'audio', 'gaming'],
    featured: true,
    image: '🎧',
    description: 'Audio imersiva para jogos e vídeo, com microfone de alta qualidade e conforto prolongado.',
    specifications: [
      { label: 'Conexão', value: 'USB-C / Wireless' },
      { label: 'Driver', value: '50mm' },
      { label: 'Microfone', value: 'Removível' },
      { label: 'Compatibilidade', value: 'PC/Console' }
    ]
  },
  {
    id: 'smartphone-zen',
    name: 'Smartphone Zen Max',
    brand: 'Xiaomi',
    category: 'Eletrônicos',
    subcategory: 'Celulares',
    price: 2199,
    oldPrice: 2699,
    discount: 19,
    rating: 4.6,
    reviews: 755,
    stock: 21,
    tags: ['celular', '5g', 'camera'],
    isNew: true,
    image: '📱',
    description: 'Smartphone com design premium, câmera versátil e desempenho ideal para uso diário.',
    specifications: [
      { label: 'Tela', value: '6.7" AMOLED' },
      { label: 'Câmera', value: '108MP' },
      { label: 'Memória', value: '8GB RAM' },
      { label: 'Armazenamento', value: '256GB' }
    ]
  },
  {
    id: 'ssd-1tb-nvme',
    name: 'SSD NVMe 1TB',
    brand: 'Kingston',
    category: 'Informática',
    subcategory: 'SSDs',
    price: 399,
    oldPrice: 499,
    discount: 20,
    rating: 4.8,
    reviews: 1112,
    stock: 30,
    tags: ['ssd', 'armazenamento', 'nvme'],
    image: '💾',
    description: 'SSD de alto desempenho para acelerar boot, carregamento e multitarefa em qualquer setup.',
    specifications: [
      { label: 'Capacidade', value: '1TB' },
      { label: 'Interface', value: 'NVMe PCIe 4.0' },
      { label: 'Leitura', value: '7000 MB/s' },
      { label: 'Escrita', value: '6000 MB/s' }
    ]
  },
  {
    id: 'cadeira-gamer-omega',
    name: 'Cadeira Gamer Omega',
    brand: 'Flex',
    category: 'Gamer',
    subcategory: 'Cadeiras',
    price: 1499,
    oldPrice: 1899,
    discount: 21,
    rating: 4.7,
    reviews: 520,
    stock: 10,
    tags: ['cadeira', 'gamer', 'ergonomia'],
    image: '🪑',
    description: 'Cadeira ergonômica com apoio lombar e ajustes para uso prolongado e sessões intensas.',
    specifications: [
      { label: 'Material', value: 'Couro sintético' },
      { label: 'Peso máximo', value: '140kg' },
      { label: 'Ajuste', value: 'Altura + encosto' },
      { label: 'Rodízios', value: 'Nylon' }
    ]
  },
  {
    id: 'webcam-4k-stream',
    name: 'Webcam 4K Stream Pro',
    brand: 'Elgato',
    category: 'Periféricos',
    subcategory: 'Webcam',
    price: 899,
    oldPrice: 1099,
    discount: 18,
    rating: 4.8,
    reviews: 331,
    stock: 14,
    tags: ['webcam', 'streaming', '4k'],
    image: '📷',
    description: 'Webcam profissional para streaming, reuniões e gravações com imagem nítida e foco automático.',
    specifications: [
      { label: 'Resolução', value: '4K' },
      { label: 'Microfone', value: 'Dual' },
      { label: 'Conexão', value: 'USB-C' },
      { label: 'Ajuste', value: 'Autofoco' }
    ]
  },
  {
    id: 'mesa-escritorio-ultra',
    name: 'Mesa de Escritório Ultra',
    brand: 'MDF',
    category: 'Escritório',
    subcategory: 'Mesas',
    price: 999,
    oldPrice: 1299,
    discount: 23,
    rating: 4.5,
    reviews: 287,
    stock: 16,
    tags: ['mesa', 'escritório', 'setup'],
    image: '🪵',
    description: 'Mesa moderna com acabamento premium e organização planejada para home office.',
    specifications: [
      { label: 'Material', value: 'MDF resistente' },
      { label: 'Tamanho', value: '120x60cm' },
      { label: 'Acabamento', value: 'Lacado' },
      { label: 'Compartimento', value: 'Gavetas' }
    ]
  },
  {
    id: 'tenis-adidas-ultra',
    name: 'Tênis Adidas Ultra Boost',
    brand: 'Adidas',
    category: 'Moda',
    subcategory: 'Tênis',
    price: 569,
    oldPrice: 799,
    discount: 29,
    rating: 4.9,
    reviews: 3140,
    stock: 35,
    tags: ['tenis', 'running', 'casual'],
    isOffer: true,
    image: '🏃',
    description: 'Tênis confortável com tecnologia de amortecimento e visual moderno para o dia a dia.',
    specifications: [
      { label: 'Cano', value: 'Alto' },
      { label: 'Material', value: 'Rede e sintético' },
      { label: 'Estilo', value: 'Casual/Running' },
      { label: 'Tamanho', value: '37 a 44' }
    ]
  },
  {
    id: 'camisa-polo-premium',
    name: 'Camisa Polo Premium',
    brand: 'Tommy Hilfiger',
    category: 'Moda',
    subcategory: 'Roupas',
    price: 239,
    oldPrice: 349,
    discount: 32,
    rating: 4.7,
    reviews: 880,
    stock: 41,
    tags: ['camisa', 'moda', 'polo'],
    image: '👕',
    description: 'Modelo refinado e confortável para uso casual com acabamento premium.',
    specifications: [
      { label: 'Tecido', value: 'Algodão' },
      { label: 'Estilo', value: 'Casual premium' },
      { label: 'Gênero', value: 'Unissex' },
      { label: 'Disponibilidade', value: 'Diversas cores' }
    ]
  },
  {
    id: 'relogio-smartwatch',
    name: 'Smartwatch Pulse Pro',
    brand: 'Apple',
    category: 'Eletrônicos',
    subcategory: 'Acessórios',
    price: 1299,
    oldPrice: 1699,
    discount: 24,
    rating: 4.8,
    reviews: 1840,
    stock: 19,
    tags: ['smartwatch', 'fitness', 'relogio'],
    featured: true,
    image: '⌚',
    description: 'Relógio inteligente com monitoramento de saúde, GPS e design elegante para o dia a dia.',
    specifications: [
      { label: 'Tela', value: '1.9" AMOLED' },
      { label: 'Bateria', value: 'Até 7 dias' },
      { label: 'Monitoramento', value: 'Sono e atividade' },
      { label: 'Conectividade', value: 'Bluetooth' }
    ]
  },
  {
    id: 'ventilador-portatil',
    name: 'Ventilador Portátil Mini',
    brand: 'Philips',
    category: 'Casa',
    subcategory: 'Iluminação',
    price: 189,
    oldPrice: 249,
    discount: 24,
    rating: 4.6,
    reviews: 610,
    stock: 58,
    tags: ['ventilador', 'casa', 'portable'],
    image: '🌀',
    description: 'Ventilador pequeno e funcional para uso em home office, quarto e viagens.',
    specifications: [
      { label: 'Potência', value: '8W' },
      { label: 'Modo', value: '3 velocidades' },
      { label: 'Bateria', value: 'Recarregável' },
      { label: 'Peso', value: '520g' }
    ]
  },
  {
    id: 'fone-buds-pro',
    name: 'Fone de Ouvido Buds Pro',
    brand: 'Sony',
    category: 'Eletrônicos',
    subcategory: 'Áudio',
    price: 799,
    oldPrice: 999,
    discount: 20,
    rating: 4.8,
    reviews: 1250,
    stock: 22,
    tags: ['fone', 'bluetooth', 'audio'],
    isNew: true,
    image: '🎧',
    description: 'Fone sem fio com cancelamento de ruído e qualidade sonora premium.',
    specifications: [
      { label: 'Conexão', value: 'Bluetooth 5.3' },
      { label: 'Cancelamento', value: 'Ativo' },
      { label: 'Autonomia', value: 'Até 28h' },
      { label: 'Microfone', value: 'Duplo' }
    ]
  },
  {
    id: 'cadeira-office',
    name: 'Cadeira Office Flex',
    brand: 'Ergon',
    category: 'Escritório',
    subcategory: 'Cadeiras',
    price: 899,
    oldPrice: 1199,
    discount: 25,
    rating: 4.7,
    reviews: 723,
    stock: 18,
    tags: ['cadeira', 'office', 'ergonomia'],
    image: '🪑',
    description: 'Cadeira ergonômica com ajuste de altura e encosto de suporte para longas jornadas.',
    specifications: [
      { label: 'Material', value: 'Malha premium' },
      { label: 'Regulagem', value: 'Altura e inclinação' },
      { label: 'Capacidade', value: '120kg' },
      { label: 'Uso', value: 'Home office' }
    ]
  }
]

export const categories = [
  { title: 'Eletrônicos', icon: '📱' },
  { title: 'Informática', icon: '💻' },
  { title: 'Periféricos', icon: '🖱️' },
  { title: 'Gamer', icon: '🎮' },
  { title: 'Casa', icon: '🏠' },
  { title: 'Moda', icon: '👕' },
  { title: 'Beleza', icon: '✨' },
  { title: 'Escritório', icon: '📚' }
]

export const brands = ['Razer', 'Logitech', 'Samsung', 'Dell', 'HyperX', 'Xiaomi', 'Kingston', 'Flex', 'Elgato', 'MDF']

export const offers = [
  { title: 'Oferta do dia', discount: '20% OFF', product: 'Mouse Gamer Pro X' },
  { title: 'Combo de escritório', discount: '15% OFF', product: 'Mesa de Escritório Ultra' },
  { title: 'Entrega expressa', discount: 'Frete grátis', product: 'SSD NVMe 1TB' }
]
