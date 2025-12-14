// Array simples para simular um carrinho (armazenado em memória)
let cart = [];

// Função para adicionar produto ao carrinho
function addToCart(productName, price) {
    cart.push({ name: productName, price: parseFloat(price) });
    alert(`${productName} adicionado ao carrinho! Total de itens: ${cart.length}`);
    console.log('Carrinho:', cart); // Para depuração no console
}

// Função para filtrar produtos
function filterProducts(category) {
    const products = document.querySelectorAll('.product');
    products.forEach(product => {
        if (category === 'all' || product.getAttribute('data-category') === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Adiciona event listeners aos botões "Adicionar ao Carrinho" e filtros
document.addEventListener('DOMContentLoaded', function() {
    // Botões de adicionar ao carrinho
    const buttons = document.querySelectorAll('.add-to-cart');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const productDiv = this.parentElement;
            const productName = productDiv.getAttribute('data-name');
            const productPrice = productDiv.getAttribute('data-price');
            addToCart(productName, productPrice);
        });
    });

    // Botões de filtro
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove classe 'active' de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Adiciona 'active' ao botão clicado
            this.classList.add('active');
            // Filtra produtos
            const category = this.getAttribute('data-filter');
            filterProducts(category);
        });
    });
});