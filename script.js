// Inicializa os ícones da biblioteca Lucide
lucide.createIcons();

// Efeito de mudar o fundo do header ao rolar a página
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
        header.style.padding = '1rem 10%';
    } else {
        header.style.padding = '1.5rem 10%';
    }
});

// Mensagem simples de confirmação no console
console.log("Barbearia Classic pronta para o corte!");