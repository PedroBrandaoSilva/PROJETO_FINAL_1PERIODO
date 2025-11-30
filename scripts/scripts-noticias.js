




// ----------------------------------------------------------------------------------
// COMUNICAÇÃO E FORMATAÇÃO DO RSS DO SITE

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Configurações RSS
    const MEU_FEED_RSS = 'https://canaltech.com.br/rss/'; 
    const API_URL = 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(MEU_FEED_RSS);
    
    // Acessa o container do carrossel que definimos no HTML
    const carrouselElemento = document.getElementById('rss-cards');
    const MAX_ITENS = MEU_FEED_RSS.length; // Queremos 3 ou 4 cards para o carrossel

    // 2. Função de Geração de Cards
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            if (data.status !== 'ok' || !data.items) {
                carrouselElemento.innerHTML = '<p>Erro ao carregar notícias do feed.</p>';
                return;
            }

            // Limpa a mensagem de "Carregando"
            carrouselElemento.innerHTML = '';

            // 3. Itera e Cria os Cards
            data.items.slice(0, MAX_ITENS).forEach(item => {
                
                // Cria o elemento principal do Card: <div class="card">
                const card = document.createElement('div');
                card.className = 'card';

                // Cria o link que engloba o título e a imagem
                const link = document.createElement('a');
                link.href = item.link;         
                link.target = '_blank'; 
                link.classList.add('title-news')       
                
                // Adiciona o Título (dentro do link)
                const titulo = document.createElement('h3');
                titulo.textContent = item.title;

                const AUTOR = document.createElement('h3');
                titulo.textContent = item.title;

                // Tenta extrair a imagem da descrição
                const imageUrl = extractImageUrl(item.description);
                if (imageUrl) {
                    const img = document.createElement('img');
                    img.src = imageUrl;
                    img.alt = item.title;
                    link.appendChild(img); // Imagem dentro do link
                    
                }
                
                // Adiciona o título logo após a imagem (ou sozinho, se não tiver imagem)
                link.appendChild(titulo); 
                
                // Coloca o link (com conteúdo) dentro do card
                card.appendChild(link);
                
                // Adiciona o card ao carrossel
                carrouselElemento.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Falha na requisição ou processamento do feed:', error);
            carrouselElemento.innerHTML = '<p>Não foi possível carregar as notícias dinamicamente.</p>';
        });
});

// 4. Função auxiliar para extrair a primeira URL de imagem da descrição do RSS
function extractImageUrl(description) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(description, "text/html");
    const imgElement = doc.querySelector('img');
    return imgElement ? imgElement.src : null;
}


// ----------------------------------------------------------------------------------
// FIM DA COMUNICAÇÃO 






