# Game Tracker (Front-end) 🕹️

Este é o front-end do projeto Game Tracker, desenvolvido com HTML, CSS e Vanilla JavaScript.

O projeto atende rigorosamente aos critérios estabelecidos de SPA (Single Page Application) sem o uso de frameworks engessados como React ou Angular. Foi utilizado Bootstrap para layout base, em conjunto com regras customizadas de CSS para estilização avançada (como efeitos de hover, cards em grid e badges coloridos).

# 🚀 Tecnologias Utilizadas

- HTML5
- CSS3 (Variáveis, Grid, Efeitos de transição)
- JavaScript puro (Vanilla JS) com Fetch API
- Bootstrap 5 (Apenas via CDN para responsividade básica e modal)
- FontAwesome (Ícones)

# 📋 Pré-requisitos

Para que a interface funcione corretamente, a API do Back-end deste projeto deve estar rodando localmente na sua máquina na porta 5000 (http://127.0.0.1:5000).

# 🔧 Como Executar

1. Baixe o arquivo index.html.
2. Abra a pasta onde o arquivo foi salvo.
3. Clique duas vezes no arquivo index.html para abri-lo diretamente no seu navegador padrão.

A aplicação vai consumir automaticamente as rotas da API em localhost:5000.

# ✨ Funcionalidades

- Adicionar Jogo: Formulário dinâmico que envia dados via método POST.
- Listagem: Carregamento inicial da página consome o método GET para listar todos os jogos em formato de Cards interativos.
- Mudar Status: Um botão que dispara um evento PUT na API, iterando entre os status ("Quero Jogar" -> "Jogando" -> "Finalizado").
- Atualizar Dados: Formulário para que seja possível editar os dados e enviar via método PUT.
- Editar: Botão de gatilho do modal que consome o método GET por ID e chama o modal de atualização de dados.
- Excluir: Botão que dispara o método DELETE na API (com confirmação segura).
- Feedback Visual: Implementação de um sistema de "Toasts" (Notificações não-intrusivas) em CSS/JS, substituindo o uso do alert() padrão do navegador.
