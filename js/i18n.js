/* ==========================================================================
   Sabor Mineiro ACK - Internacionalização (i18n) PT / EN
   Nantucket Island, MA
   ========================================================================== */

const TRANSLATIONS = {
    pt: {
        // Meta & Topo
        page_title: "Sabor Mineiro ACK | Caldos no Capricho em Nantucket",
        header_tagline: "Nantucket, MA 🇺🇸 🇧🇷",
        nav_order_btn: "Fazer Pedido",
        nav_order_short: "Pedir",

        // Hero Section
        hero_tag: "O Aconchego Mineiro no Inverno de Nantucket",
        hero_title_prefix: "O sabor de Minas que",
        hero_title_highlight: "aquece o seu inverno",
        hero_title_suffix: "na ilha!",
        hero_desc: "Caldos quentinhos, cremosos e preparados com o autêntico tempero caseiro mineiro. Entregamos no conforto da sua casa em toda a ilha de Nantucket.",
        hero_btn_menu: "Ver Caldos & Encomendar",
        hero_btn_delivery: "Taxa & Entregas",

        // Badges do Hero
        stat_seasoning_label: "Tempero Autêntico",
        stat_seasoning_val: "100% Caseiro",
        stat_delivery_label: "Entrega Super",
        stat_delivery_val: "Quentinho",
        stat_price_label: "Preço Fixo",
        stat_price_val: "$20.00 USD cada",
        stat_coverage_label: "Atendimento na",
        stat_coverage_val: "Ilha de Nantucket",

        // Menu
        menu_subtitle: "Nosso Cardápio Especial",
        menu_title: "Escolha os Seus Caldos",
        menu_desc: "Porções generosas e encorpadas preparadas diariamente no capricho.",

        // Item 1: Caldo de Frango
        badge_frango: "Favorito da Casa",
        dish_frango_name: "Caldo de Frango com Milho",
        dish_frango_desc: "Frango desfiado suculento, caldo super cremoso de milho verde fresco, milho inteiro, cheiro-verde e temperos especiais de Minas Gerais. Perfeito para aquecer os dias frios.",
        dish_frango_extra: "Acompanha cheiro-verde e torradas artesanais quentinhas",
        qty_frango_label: "Quantidade:",

        // Item 2: Caldo de Mandioca
        badge_mandioca: "Tradicional Mineiro",
        dish_mandioca_name: "Caldo de Mandioca Especial",
        dish_mandioca_desc: "Mandioca selecionada extremamente aveludada, cozida lentamente com temperos caseiros, refogado de alho, cebola, bacon e cheiro-verde. Sabor marcante e inesquecível!",
        dish_mandioca_extra: "Acompanha torresmo / cheiro-verde e torradas",
        qty_mandioca_label: "Quantidade:",

        // Checkout / Pedido
        checkout_title: "Resumo do Seu Pedido",
        checkout_subtitle: "Selecione as quantidades e preencha seus dados para liberar o envio pelo WhatsApp.",
        cart_empty: "Nenhum caldo selecionado ainda. Clique em + acima para adicionar.",
        cart_total_prefix: "Total",
        cart_item_singular: "item",
        cart_item_plural: "itens",
        customer_name_label: "Seu Nome / Contato:",
        customer_name_placeholder: "Ex: Maria Silva",
        customer_address_label: "Endereço de Entrega (Nantucket):",
        customer_address_placeholder: "Ex: 12 Pleasant St, Nantucket",
        btn_use_location: "Usar localização atual",
        location_fetching: "Obtendo GPS...",
        location_success: "Localização GPS capturada para o entregador!",
        location_error: "Não foi possível acessar seu GPS. Digite o endereço.",
        total_price_label: "Valor Total",
        btn_send_order: "Enviar Pedido via WhatsApp",
        whatsapp_note: "Pedido direto no número: (772) 940-3676",

        // Avisos de validação do botão
        order_ready_hint: "Dados preenchidos! Pronto para enviar seu pedido.",
        order_empty_cart_hint: "Adicione pelo menos 1 caldo ao carrinho acima.",
        order_fill_both_hint: "Preencha seu nome e endereço de entrega para liberar o botão.",
        order_fill_name_hint: "Preencha seu nome para liberar o botão de envio.",
        order_fill_address_hint: "Preencha o endereço de entrega para liberar o botão.",
        order_closed_hint: "🔴 Cozinha Fechada no Momento - Pedidos Pausados",
        btn_send_order_closed: "Cozinha Fechada no Momento",

        // Status de Atendimento da Loja
        store_status_open: "Aberto Agora",
        store_status_closed: "Fechado no Momento",
        store_delivery_hours_prefix: "Horário de Entregas:",
        store_closed_banner_title: "Cozinha Fechada no Momento 🌙",
        store_closed_banner_desc: "Nosso horário de entregas é das 17h às 23h. No momento pausamos o recebimento de novos pedidos para evitar transtornos. Obrigado pelo carinho!",
        store_closed_toast: "⚠️ A cozinha está fechada no momento e não estamos recebendo pedidos. Horário de atendimento: 17h às 23h.",

        // Entregas
        delivery_tag: "Delivery em Nantucket",
        delivery_title: "Fazemos entregas em toda a ilha de Nantucket! 🚚",
        delivery_desc: "Não importa se você está no centro (Town), Mid-Island, Siasconset ou Madaket — nós levamos os caldos fervendo até a porta da sua casa com embalagens térmicas especiais.",
        delivery_item_1: "Embalagens seladas térmicas que mantêm o calor por muito tempo",
        delivery_item_2: "Entregas rápidas e com total higiene",
        delivery_item_3: "Formas de pagamento: Zelle (508-694-8382) e Dinheiro (Cash)",
        checkout_payment_note: "Pagamento: Zelle (508-694-8382) ou Cash (Dinheiro)",
        checkout_zelle_label: "Chave Zelle (Telefone):",
        checkout_cash_accepted: "Também aceitamos <strong>Cash (Dinheiro)</strong> na entrega.",
        btn_copy_zelle: "Copiar",
        badge_zelle: "Zelle: (508) 694-8382",
        badge_cash: "Dinheiro (Cash)",
        delivery_img_tag: "Nantucket Island, MA",
        delivery_img_caption: "O calor de Minas no inverno norte-americano",

        // Avaliações de Clientes
        reviews_section_tag: "Opinião de Quem Provou",
        reviews_section_title: "Avaliações dos Nossos Clientes",
        reviews_section_desc: "Veja o que as pessoas de Nantucket estão dizendo sobre os nossos caldos quentinhos artesanais!",
        reviews_swipe_hint: "Deslize para o lado para ver mais 👉",
        reviews_avg_label: "Avaliação Média",
        reviews_total_count: "avaliações de clientes",
        reviews_btn_leave: "Avaliar Meu Pedido",
        reviews_dish_ordered: "Pediu:",
        reviews_verified: "Cliente Verificado",
        reviews_modal_title: "Avaliar Meu Pedido",
        reviews_modal_subtitle: "Compartilhe sua experiência com os caldos do Sabor Mineiro!",
        reviews_form_name: "Seu Nome:",
        reviews_form_name_placeholder: "Ex: Maria Silva",
        reviews_form_dish: "Qual caldo você pediu?",
        reviews_dish_both: "Ambos os Caldos",
        reviews_dish_frango: "Caldo de Frango com Milho",
        reviews_dish_mandioca: "Caldo de Mandioca Especial",
        reviews_dish_other: "Outro Caldo",
        reviews_form_rating: "Sua Nota:",
        reviews_form_comment: "Seu Comentário:",
        reviews_form_comment_placeholder: "Conte o que achou do sabor, da entrega quentinha e do capricho...",
        reviews_btn_submit: "Enviar Avaliação",
        reviews_btn_submitting: "Enviando...",
        reviews_btn_cancel: "Cancelar",
        reviews_empty: "Nenhuma avaliação encontrada ainda. Seja o primeiro a avaliar!",
        reviews_empty_title: "Ainda não temos avaliações cadastradas",
        reviews_empty_desc: "Já provou os nossos caldos quentinhos em Nantucket? Conte como foi a sua experiência!",
        reviews_empty_btn: "Seja o Primeiro a Avaliar",
        reviews_toast_success: "Muito obrigado pela sua avaliação! ⭐",
        reviews_toast_required: "⚠️ Por favor, preencha seu nome e comentário!",

        // Rodapé
        footer_brand_subtitle: "Caldos no Capricho de Nantucket 🇺🇸 🇧🇷",
        footer_contact_label: "Atendimento e Pedidos Rápidos:",
        footer_copyright: "© 2026 Sabor Mineiro ACK. Todos os direitos reservados.",
        footer_island: "Entregas em toda a ilha de Nantucket, MA.",

        // Toasts
        toast_item_added: "adicionado!",
        toast_empty_cart: "⚠️ Selecione pelo menos 1 caldo!",
        toast_fill_details: "⚠️ Preencha seu nome e endereço de entrega!",
        toast_lang_switched: "Idioma alterado para Português 🇧🇷"
    },

    en: {
        // Meta & Topo
        page_title: "Sabor Mineiro ACK | Authentic Brazilian Soups in Nantucket",
        header_tagline: "Nantucket, MA 🇺🇸 🇧🇷",
        nav_order_btn: "Order Now",
        nav_order_short: "Order",

        // Hero Section
        hero_tag: "Brazilian Comfort in Nantucket's Winter",
        hero_title_prefix: "The authentic flavor that",
        hero_title_highlight: "warms your winter",
        hero_title_suffix: "on the island!",
        hero_desc: "Piping hot, rich artisanal soups prepared with authentic Brazilian homemade recipes. Delivered right to your door across Nantucket Island.",
        hero_btn_menu: "View Soups & Order",
        hero_btn_delivery: "Delivery & Info",

        // Badges do Hero
        stat_seasoning_label: "Authentic Recipe",
        stat_seasoning_val: "100% Homemade",
        stat_delivery_label: "Island Delivery",
        stat_delivery_val: "Piping Hot",
        stat_price_label: "Fixed Price",
        stat_price_val: "$20.00 USD each",
        stat_coverage_label: "Serving all of",
        stat_coverage_val: "Nantucket Island",

        // Menu
        menu_subtitle: "Our Special Menu",
        menu_title: "Choose Your Soups",
        menu_desc: "Hearty, generous portions prepared fresh every day.",

        // Item 1: Caldo de Frango
        badge_frango: "House Favorite",
        dish_frango_name: "Chicken & Corn Chowder (Caldo de Frango)",
        dish_frango_desc: "Juicy shredded chicken breast, silky sweet corn chowder, whole corn kernels, fresh scallions, and traditional Minas Gerais seasoning. Perfect for cold island days.",
        dish_frango_extra: "Includes fresh herbs and warm artisanal toast",
        qty_frango_label: "Quantity:",

        // Item 2: Caldo de Mandioca
        badge_mandioca: "Traditional Brazilian",
        dish_mandioca_name: "Creamy Yucca & Bacon Soup (Caldo de Mandioca)",
        dish_mandioca_desc: "Smooth, velvety cassava/yucca root slowly simmered with sautéed garlic, sweet onions, crispy bacon bits, and fresh herbs. Rich, hearty, and deeply satisfying!",
        dish_mandioca_extra: "Includes crispy bacon / fresh herbs and toast",
        qty_mandioca_label: "Quantity:",

        // Checkout / Pedido
        checkout_title: "Your Order Summary",
        checkout_subtitle: "Select quantities and fill in your details to unlock WhatsApp order sending.",
        cart_empty: "No soup selected yet. Click + above to add.",
        cart_total_prefix: "Total",
        cart_item_singular: "item",
        cart_item_plural: "items",
        customer_name_label: "Your Name / Contact:",
        customer_name_placeholder: "Ex: John Smith",
        customer_address_label: "Delivery Address (Nantucket):",
        customer_address_placeholder: "Ex: 12 Pleasant St, Nantucket",
        btn_use_location: "Use current location",
        location_fetching: "Getting GPS...",
        location_success: "GPS location captured for delivery!",
        location_error: "Could not access GPS. Please type your address.",
        total_price_label: "Total Amount",
        btn_send_order: "Send Order via WhatsApp",
        whatsapp_note: "Direct order line: (772) 940-3676",

        // Avisos de validação do botão
        order_ready_hint: "Details complete! Ready to send your order.",
        order_empty_cart_hint: "Add at least 1 soup to your cart above.",
        order_fill_both_hint: "Please fill in your name and delivery address to unlock the button.",
        order_fill_name_hint: "Please fill in your name to unlock the button.",
        order_fill_address_hint: "Please fill in your delivery address to unlock the button.",
        order_closed_hint: "🔴 Kitchen Currently Closed - Orders Paused",
        btn_send_order_closed: "Kitchen Currently Closed",

        // Store Opening Status
        store_status_open: "Open Now",
        store_status_closed: "Currently Closed",
        store_delivery_hours_prefix: "Delivery Hours:",
        store_closed_banner_title: "Kitchen Currently Closed 🌙",
        store_closed_banner_desc: "Our delivery hours are from 5:00 PM to 11:00 PM. We are currently not accepting new orders to avoid delays. Thank you for your patience!",
        store_closed_toast: "⚠️ The kitchen is currently closed and not receiving orders. Delivery hours: 5:00 PM to 11:00 PM.",

        // Entregas
        delivery_tag: "Nantucket Delivery",
        delivery_title: "We deliver all over Nantucket Island! 🚚",
        delivery_desc: "Whether you are located in Town, Mid-Island, Siasconset, or Madaket — we bring steaming hot soups directly to your doorstep in heavy-duty thermal insulated containers.",
        delivery_item_1: "Heavy-duty thermal sealed packaging that stays hot for hours",
        delivery_item_2: "Fast, dependable and hygienic delivery across the island",
        delivery_item_3: "Payment methods: Zelle (508-694-8382) and Cash",
        checkout_payment_note: "Accepted payments: Zelle (508-694-8382) or Cash",
        checkout_zelle_label: "Zelle Key (Phone):",
        checkout_cash_accepted: "We also accept <strong>Cash</strong> upon delivery.",
        btn_copy_zelle: "Copy",
        badge_zelle: "Zelle: (508) 694-8382",
        badge_cash: "Cash",
        delivery_img_tag: "Nantucket Island, MA",
        delivery_img_caption: "Brazilian warmth in the New England winter",

        // Customer Reviews
        reviews_section_tag: "Customer Testimonials",
        reviews_section_title: "What Our Customers Say",
        reviews_section_desc: "See what Nantucket residents are saying about our piping hot homemade Brazilian soups!",
        reviews_swipe_hint: "Swipe to see more 👉",
        reviews_avg_label: "Average Rating",
        reviews_total_count: "customer reviews",
        reviews_btn_leave: "Leave a Review",
        reviews_dish_ordered: "Ordered:",
        reviews_verified: "Verified Customer",
        reviews_modal_title: "Rate Your Order",
        reviews_modal_subtitle: "Share your experience with Sabor Mineiro's soups!",
        reviews_form_name: "Your Name:",
        reviews_form_name_placeholder: "Ex: John Smith",
        reviews_form_dish: "Which soup did you order?",
        reviews_dish_both: "Both Soups",
        reviews_dish_frango: "Chicken & Corn Chowder",
        reviews_dish_mandioca: "Creamy Yucca & Bacon Soup",
        reviews_dish_other: "Other Soup",
        reviews_form_rating: "Your Rating:",
        reviews_form_comment: "Your Review:",
        reviews_form_comment_placeholder: "Tell us about the flavor, piping hot delivery, and homemade warmth...",
        reviews_btn_submit: "Submit Review",
        reviews_btn_submitting: "Submitting...",
        reviews_btn_cancel: "Cancel",
        reviews_empty: "No reviews yet. Be the first to leave one!",
        reviews_empty_title: "No customer reviews yet",
        reviews_empty_desc: "Have you tasted our piping hot soups on Nantucket? Tell us about your experience!",
        reviews_empty_btn: "Be the First to Review",
        reviews_toast_success: "Thank you so much for your review! ⭐",
        reviews_toast_required: "⚠️ Please enter your name and a review comment!",

        // Rodapé
        footer_brand_subtitle: "Artisanal Brazilian Soups in Nantucket 🇺🇸 🇧🇷",
        footer_contact_label: "Fast Orders & Customer Support:",
        footer_copyright: "© 2026 Sabor Mineiro ACK. All rights reserved.",
        footer_island: "Delivering throughout Nantucket Island, MA.",

        // Toasts
        toast_item_added: "added!",
        toast_empty_cart: "⚠️ Please select at least 1 soup!",
        toast_fill_details: "⚠️ Please enter your name and delivery address!",
        toast_lang_switched: "Language changed to English 🇺🇸"
    }
};

let currentLanguage = 'pt';

/**
 * Retorna o idioma atualmente ativo
 * @returns {'pt'|'en'}
 */
function getCurrentLanguage() {
    return currentLanguage;
}

/**
 * Busca a tradução pela chave no idioma ativo
 * @param {string} key 
 * @returns {string}
 */
function getTranslation(key) {
    const langObj = TRANSLATIONS[currentLanguage] || TRANSLATIONS.pt;
    return langObj[key] || key;
}

/**
 * Aplica os textos traduzidos em todos os elementos da página
 * @param {'pt'|'en'} lang 
 */
function applyTranslations(lang) {
    currentLanguage = (lang === 'en') ? 'en' : 'pt';
    const dict = TRANSLATIONS[currentLanguage];

    // Atualizar atributo lang no html
    document.documentElement.lang = (currentLanguage === 'pt') ? 'pt-BR' : 'en';

    // Atualizar título da página
    if (dict.page_title) {
        document.title = dict.page_title;
    }

    // Elementos com data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
            el.textContent = dict[key];
        }
    });

    // Elementos com data-i18n-html (para conteúdos com tags como <br>)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.getAttribute('data-i18n-html');
        if (dict[key] !== undefined) {
            el.innerHTML = dict[key];
        }
    });

    // Elementos com data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) {
            el.setAttribute('placeholder', dict[key]);
        }
    });

    // Atualizar classes ativas nos botões de idioma
    const btnPt = document.getElementById('lang-pt');
    const btnEn = document.getElementById('lang-en');

    if (btnPt && btnEn) {
        if (currentLanguage === 'pt') {
            btnPt.classList.add('active');
            btnPt.setAttribute('aria-pressed', 'true');
            btnEn.classList.remove('active');
            btnEn.setAttribute('aria-pressed', 'false');
        } else {
            btnEn.classList.add('active');
            btnEn.setAttribute('aria-pressed', 'true');
            btnPt.classList.remove('active');
            btnPt.setAttribute('aria-pressed', 'false');
        }
    }

    // Atualizar grid de produtos, resumo do carrinho e botão de pedido com os novos textos
    if (typeof renderProductsGrid === 'function') {
        renderProductsGrid();
    }
    if (typeof renderCartSummary === 'function') {
        renderCartSummary();
    }
    if (typeof updateOrderButton === 'function') {
        updateOrderButton();
    }
    if (typeof renderReviews === 'function') {
        renderReviews();
    }
    if (typeof renderStoreStatusUI === 'function') {
        renderStoreStatusUI();
    }
}

/**
 * Alterna o idioma do aplicativo e salva no localStorage
 * @param {'pt'|'en'} lang 
 * @param {boolean} showNotification 
 */
function switchLanguage(lang, showNotification = true) {
    if (lang !== 'pt' && lang !== 'en') return;
    
    currentLanguage = lang;
    try {
        localStorage.setItem('sabor_mineiro_lang', lang);
    } catch (e) {
        // Fallback silencioso caso cookies/storage estejam bloqueados
    }

    applyTranslations(lang);

    if (showNotification && typeof showToast === 'function') {
        showToast(getTranslation('toast_lang_switched'), 'success');
    }
}

/**
 * Inicializa a detecção de idioma no carregamento
 */
function initLanguage() {
    let saved = 'pt';
    try {
        saved = localStorage.getItem('sabor_mineiro_lang') || 'pt';
    } catch (e) {
        saved = 'pt';
    }

    // Se o usuário não tiver preferência salva mas o navegador for inglês, pode iniciar em inglês
    if (!localStorage.getItem('sabor_mineiro_lang')) {
        const navLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
        if (navLang.startsWith('en')) {
            saved = 'en';
        }
    }

    switchLanguage(saved, false);
}
