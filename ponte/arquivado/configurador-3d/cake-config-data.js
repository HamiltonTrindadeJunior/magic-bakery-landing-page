/* Archived: cakeConfig data and cfg* i18n keys (removed from assets/data.js in Round 4) */
window.ARCHIVED_CAKE_CONFIG = {
  basePriceBRL: 95,
  sizes: [
    { id: 'p', slices: 10, cm: 15, addBRL: 0, label: { pt: 'P · 15 cm (~10 fatias)', en: 'S · 15 cm (~10 slices)', es: 'P · 15 cm (~10 porciones)' } },
    { id: 'm', slices: 20, cm: 20, addBRL: 65, label: { pt: 'M · 20 cm (~20 fatias)', en: 'M · 20 cm (~20 slices)', es: 'M · 20 cm (~20 porciones)' } },
    { id: 'g', slices: 35, cm: 25, addBRL: 145, label: { pt: 'G · 25 cm (~35 fatias)', en: 'L · 25 cm (~35 slices)', es: 'G · 25 cm (~35 porciones)' } }
  ],
  tiers: [
    { count: 1, addBRL: 0, label: { pt: '1 andar', en: '1 tier', es: '1 piso' } },
    { count: 2, addBRL: 110, label: { pt: '2 andares', en: '2 tiers', es: '2 pisos' } },
    { count: 3, addBRL: 240, label: { pt: '3 andares', en: '3 tiers', es: '3 pisos' } }
  ],
  coatings: [
    { id: 'chocolate', color: '#3B1D0E', glaze: '#241006', drip: true, swatch: '#4B2412', addBRL: 0, label: { pt: 'Chocolate', en: 'Chocolate', es: 'Chocolate' } },
    { id: 'morango', color: '#F09BB0', glaze: '#D95F81', drip: true, swatch: '#E97797', addBRL: 15, label: { pt: 'Morango', en: 'Strawberry', es: 'Fresa' } },
    { id: 'baunilha', color: '#FFF3DC', glaze: '#F4DFB6', drip: false, swatch: '#F5E4C3', addBRL: 0, label: { pt: 'Baunilha', en: 'Vanilla', es: 'Vainilla' } },
    { id: 'redvelvet', color: '#8F1D2C', glaze: '#FFF4E6', drip: true, swatch: '#9E1F30', addBRL: 25, label: { pt: 'Red Velvet', en: 'Red Velvet', es: 'Red Velvet' } }
  ],
  batters: [
    { id: 'chocolate', addBRL: 0, color: '#5C3317', label: { pt: 'Massa de Chocolate', en: 'Chocolate sponge', es: 'Bizcocho de chocolate' } },
    { id: 'baunilha', addBRL: 0, color: '#D9A14A', label: { pt: 'Massa de Baunilha', en: 'Vanilla sponge', es: 'Bizcocho de vainilla' } },
    { id: 'redvelvet', addBRL: 20, color: '#8F1D2C', label: { pt: 'Massa Red Velvet', en: 'Red Velvet sponge', es: 'Bizcocho Red Velvet' } },
    { id: 'cenoura', addBRL: 10, color: '#D97B29', label: { pt: 'Massa de Cenoura', en: 'Carrot sponge', es: 'Bizcocho de zanahoria' } }
  ],
  fillings: [
    { id: 'brigadeiro', addBRL: 0, label: { pt: 'Brigadeiro cremoso', en: 'Creamy brigadeiro', es: 'Brigadeiro cremoso' } },
    { id: 'ninho-morango', addBRL: 25, label: { pt: 'Ninho com morango', en: 'Milk cream & strawberry', es: 'Crema de leche y fresa' } },
    { id: 'doce-leite', addBRL: 15, label: { pt: 'Doce de leite artesanal', en: 'Artisanal dulce de leche', es: 'Dulce de leche artesanal' } },
    { id: 'pistache', addBRL: 45, label: { pt: 'Pistache crocante', en: 'Crunchy pistachio', es: 'Pistacho crujiente' } },
    { id: 'frutas-vermelhas', addBRL: 30, label: { pt: 'Frutas vermelhas', en: 'Red berries', es: 'Frutos rojos' } }
  ],
  toppers: [
    { id: 'cerejas-ouro', addBRL: 15, label: { pt: 'Cerejas frescas', en: 'Fresh cherries', es: 'Cerezas frescas' } },
    { id: 'morangos', addBRL: 25, label: { pt: 'Morangos frescos', en: 'Fresh strawberries', es: 'Fresas frescas' } },
    { id: 'brigadeiros', addBRL: 30, label: { pt: 'Brigadeiros gourmet', en: 'Gourmet brigadeiros', es: 'Brigadeiros gourmet' } }
  ]
};

window.ARCHIVED_CAKE_UI = {
  pt: {
    stageHint: 'Arraste para girar · Role ou use +/− para zoom',
    cakeReset: 'Centralizar',
    cakeCustomizeCta: 'Personalizar bolo e ver preço ↓',
    cakeQuickLabel: 'Cobertura:',
    cfgKicker: 'Configurador 3D ao vivo',
    cfgTitle: 'Monte seu Bolo Mágico',
    cfgSub: 'Gire em 3D, escolha cada detalhe e veja o valor estimado na hora. Depois, é só enviar direto para o pedido no WhatsApp.',
    cfgCoating: 'Cobertura', cfgTiers: 'Andares', cfgSize: 'Tamanho',
    cfgBatter: 'Massa', cfgFilling: 'Recheio', cfgTopper: 'Topo',
    cfgTotalLabel: 'Valor estimado', cfgOrderBtn: 'Encomendar este bolo',
    cfgAddCartBtn: 'Adicionar ao carrinho',
    cfgAddedToast: 'Bolo personalizado adicionado ao pedido!',
    cfgNote: 'Estimativa base — decoração artística complexa é confirmada pela Nicky no WhatsApp.',
    fallbackMsg: 'Visualização 3D indisponível neste aparelho — veja nossas fotos reais no portfólio!',
    navConfig: 'Monte seu Bolo', curBuild: 'Montar', curDrag: 'Arrastar'
  },
  en: {
    stageHint: 'Drag to rotate · Scroll or use +/− to zoom',
    cakeReset: 'Reset view',
    cakeCustomizeCta: 'Customize cake & see price ↓',
    cakeQuickLabel: 'Frosting:',
    cfgKicker: 'Live 3D Configurator',
    cfgTitle: 'Build Your Magic Cake',
    cfgSub: 'Spin in 3D, customize every detail, and see the estimated price live. Send your dream cake straight to WhatsApp.',
    cfgCoating: 'Frosting', cfgTiers: 'Tiers', cfgSize: 'Size',
    cfgBatter: 'Sponge', cfgFilling: 'Filling', cfgTopper: 'Topper',
    cfgTotalLabel: 'Estimated price', cfgOrderBtn: 'Order this cake',
    cfgAddCartBtn: 'Add to cart',
    cfgAddedToast: 'Custom cake added to your order!',
    cfgNote: 'Base estimate — intricate artistic decoration is confirmed by Nicky on WhatsApp.',
    fallbackMsg: '3D view unavailable on this device — explore our real photos in the portfolio!',
    navConfig: 'Build a Cake', curBuild: 'Build', curDrag: 'Drag'
  },
  es: {
    stageHint: 'Arrastra para girar · Desplaza o usa +/− para zoom',
    cakeReset: 'Centrar',
    cakeCustomizeCta: 'Personalizar pastel y ver precio ↓',
    cakeQuickLabel: 'Cobertura:',
    cfgKicker: 'Configurador 3D en vivo',
    cfgTitle: 'Arma tu Pastel Mágico',
    cfgSub: 'Gira en 3D, elige cada detalle y mira el precio estimado al instante. Envía tu pastel directo por WhatsApp.',
    cfgCoating: 'Cobertura', cfgTiers: 'Pisos', cfgSize: 'Tamaño',
    cfgBatter: 'Bizcocho', cfgFilling: 'Relleno', cfgTopper: 'Decoración',
    cfgTotalLabel: 'Precio estimado', cfgOrderBtn: 'Encargar este pastel',
    cfgAddCartBtn: 'Añadir al carrito',
    cfgAddedToast: '¡Pastel personalizado añadido a tu pedido!',
    cfgNote: 'Estimación base — la decoración artística compleja la confirma Nicky por WhatsApp.',
    fallbackMsg: 'Vista 3D no disponible en este dispositivo — ¡mira nuestras fotos reales en el portafolio!',
    navConfig: 'Arma tu Pastel', curBuild: 'Armar', curDrag: 'Arrastrar'
  }
};
