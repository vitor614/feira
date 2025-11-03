document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formAvaliacao');
    const mensagemSucesso = document.getElementById('mensagem-sucesso');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); 

        
        const avaliacao = {
            comida: document.querySelector('input[name="comida"]:checked')?.value,
            decoracao: document.querySelector('input[name="decoracao"]:checked')?.value,
            atendimento: document.querySelector('input[name="atendimento"]:checked')?.value,
            comentarios: document.getElementById('comentarios').value.trim()
        };

    
        if (!avaliacao.comida || !avaliacao.decoracao || !avaliacao.atendimento) {
            alert('Por favor, avalie Comida, Decoração e Atendimento com estrelas.');
            return; 
        }

       
        console.log('Dados da Avaliação Coletados:', avaliacao);
        
    

   
        form.classList.add('hidden');
        mensagemSucesso.classList.remove('hidden');




        document.addEventListener('DOMContentLoaded', () => {
            const form = document.getElementById('formAvaliacao');
            const mensagemSucesso = document.getElementById('mensagem-sucesso');
            const notaMediaFinalSpan = document.getElementById('nota-media-final');
            
        
            const EMAIL_DESTINATARIO = 'leoardo.mesini@escola.pr.gov.br'; 
        
        
            form.addEventListener('submit', function(event) {
                event.preventDefault();
        
                const avaliacoesStr = {
                    comida: document.querySelector('input[name="comida"]:checked')?.value,
                    decoracao: document.querySelector('input[name="decoracao"]:checked')?.value,
                    atendimento: document.querySelector('input[name="atendimento"]:checked')?.value
                };
                const comentarios = document.getElementById('comentarios').value.trim();
        
               
                if (!avaliacoesStr.comida || !avaliacoesStr.decoracao || !avaliacoesStr.atendimento) {
                    alert('Por favor, avalie todas as três categorias com estrelas.');
                    return;
                }
                
           
                const comida = parseInt(avaliacoesStr.comida);
                const decoracao = parseInt(avaliacoesStr.decoracao);
                const atendimento = parseInt(avaliacoesStr.atendimento);
                
                const somaNotas = comida + decoracao + atendimento;
                const media = somaNotas / 3;
                const notaMediaFormatada = media.toFixed(1);
        
     
                const corpoEmail = `leonardo.mesini@escola.pr.gov.br';
        Avaliação da Feira Bobó de Frango:
        
        * Nota Média Geral: ${notaMediaFormatada} Estrelas
        
        --- Detalhes da Avaliação ---
        * Qualidade e Sabor do Bobó: ${comida}/5 Estrelas
        * Ambientação e Decoração: ${decoracao}/5 Estrelas
        * Atendimento e Receptividade: ${atendimento}/5 Estrelas
        
        --- Comentários Adicionais ---
        ${comentarios || 'Nenhum comentário adicional.'}
        `;
        
        
                
                const mailtoLink = `mailto:${EMAIL_DESTINATARIO}?subject=${assunto}&body=${corpo}`;
                
        
                window.open(mailtoLink, '_blank'); 
        
                // 6. Exibe a mensagem de sucesso no site
                notaMediaFinalSpan.textContent = notaMediaFormatada;
                form.classList.add('hidden');
                mensagemSucesso.classList.remove('hidden');
            
        
    });

})