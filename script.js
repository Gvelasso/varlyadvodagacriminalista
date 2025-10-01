// Aguarda o carregamento completo do DOM para garantir que todos os elementos existam
document.addEventListener('DOMContentLoaded', () => {

    // --- CÓDIGO DO ACORDEÃO (SEM ALTERAÇÕES) ---
    console.log('script carregado — DOM pronto');

    const items = document.querySelectorAll('#atuacao ul li');
    if (!items.length) {
        console.warn('Nenhum <li> encontrado dentro de #atuacao. Verifique o HTML.');
        return;
    }

    items.forEach(item => {
        const desc = item.querySelector('.descricao');
        if (!desc) {
            console.warn('Item sem .descricao encontrado:', item);
            return;
        }

        item.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;

            items.forEach(el => {
                if (el !== item) el.classList.remove('ativo');
            });

            item.classList.toggle('ativo');

            console.log('clicou em:', item.textContent.trim().split('\n')[0]);
        });
    });

    // --- NOVO CÓDIGO PARA ROLAGEM SUAVE ---
    const linksDeAncora = document.querySelectorAll('a[href^="#"]');

    linksDeAncora.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();

            const href = this.getAttribute('href');
            const elementoAlvo = document.querySelector(href);

            if (elementoAlvo) {
                window.scrollTo({
                    top: elementoAlvo.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

});
document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os itens da lista de atuação
    const itensAtuacao = document.querySelectorAll('#atuacao li');

    itensAtuacao.forEach(item => {
        item.addEventListener('click', () => {
            // Encontra a descrição dentro do item clicado
            const descricao = item.querySelector('.descricao');
            
            // Alterna a classe 'visivel'
            descricao.classList.toggle('visivel');
        });
    });
});