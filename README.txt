BITCOIN CYCLE STRATEGY V1.0 — CORREÇÃO DE PUBLICAÇÃO

Conteudo do pacote:
- index.html: a plataforma.
- manifest.json e icons/: instalacao como aplicativo.
- sw.js: permite abrir sem internet (somente em endereco HTTPS).
- _headers: cabecalhos HTTP de seguranca para hospedagem compativel (ex.: Netlify).

SEGURANCA E PRIVACIDADE:
- A plataforma continua sem login; a senha é solicitada somente para proteger e abrir arquivos de backup.
- Dados de operacoes e configuracoes ficam no armazenamento local do navegador na versao HTML independente.
- O armazenamento local NAO e criptografado. Quem tiver acesso ao aparelho/perfil do navegador pode potencialmente ler ou alterar esses dados.
- O backup JSON é criptografado com AES-256-GCM e chave derivada por PBKDF2-SHA-256 (310.000 iterações). A senha é numérica, com no mínimo 6 dígitos, e solicitada duas vezes ao exportar e uma vez ao importar.
- A senha não é salva na plataforma. Se esquecê-la, não será possível recuperar o conteúdo do backup. O CSV permanece sem criptografia; não o compartilhe se contiver informações privadas.
- O HTML/JavaScript publicado e publico e pode ser inspecionado. Nao coloque chaves privadas, tokens, senhas ou credenciais nele.
- A versao inclui validacao reforcada de backups/dados importados, limite de tamanho de importacao, tratamento seguro de mensagens WebSocket e politicas CSP/cabecalhos de seguranca.
- Para aplicar todos os cabecalhos HTTP, hospede em um servico que suporte o arquivo _headers. GitHub Pages nao aplica esse arquivo; a politica CSP em meta tag continua sendo uma camada parcial.
- Nenhum site estatico consegue garantir protecao contra comprometimento da conta de hospedagem, extensoes maliciosas, malware no aparelho ou acesso fisico ao dispositivo.

Usar no computador:
Extraia tudo e abra index.html em um navegador moderno.

Publicar no GitHub Pages e instalar no celular:
1. Na versao antiga, exporte um backup (aba Dados).
2. Em github.com, crie um repositorio. No plano gratuito ele precisa ser publico.
   O codigo fica visivel; seus dados nao vao para la. Nunca envie o arquivo de backup.
3. Envie o CONTEUDO desta pasta (index.html na raiz do repositorio). O arquivo _headers e aplicado em hospedagens compativeis, como Netlify, mas nao pelo GitHub Pages.
4. Settings > Pages > Deploy from a branch > main / (root) > Save.
5. Aguarde e abra o endereco https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/
6. Android (Chrome): menu > Instalar app ou Adicionar a tela inicial.
   iPhone (Safari): Compartilhar > Adicionar a Tela de Inicio.
7. Abra pelo icone e importe o backup.

Os dados ficam no aparelho. Sem internet, os precos nao se atualizam.


ESTRUTURA DO PROJETO
- index.html: estrutura da interface e referências aos recursos.
- assets/css/app.css: estilos visuais.
- icons/: ícones do aplicativo.
- manifest.json: configuração instalável/PWA.
- sw.js: cache offline e atualização dos recursos.
- _headers: cabeçalhos HTTP de segurança para hospedagens compatíveis.

A separação em arquivos melhora manutenção e organização, mas NÃO oculta
o JavaScript do usuário: arquivos enviados ao navegador continuam públicos.
Não coloque segredos, chaves privadas ou credenciais em assets/js/app.js.


ARQUITETURA MODULAR (v1.0)
- index.html: estrutura da interface.
- assets/css/app.css: estilos.
- assets/js/core.js: estado, formatação, livro-razão e regras centrais da estratégia.
- assets/js/quotes.js: cotações e simulações de preço.
- assets/js/records.js: formulários, operações e backups.
- assets/js/security.js: validação de operações, dados importados e migração.
- assets/js/storage.js: armazenamento local.
- assets/js/market-api.js: APIs externas, indicadores e WebSocket.
- assets/js/charts.js: gráficos, DCA e backtest.
- assets/js/integrations.js: importação CSV, Service Worker e inicialização.
- icons/: ícones e imagens do aplicativo.
- manifest.json e sw.js: instalação e cache da aplicação.

Os scripts são carregados em ordem como scripts clássicos para preservar
compatibilidade com a estrutura global existente. Esta organização não oculta
o JavaScript do navegador nem protege segredos no front-end.


MODULOS INTERNOS (v1.0)
- core.js: estado, formatação, livro-razão e regras centrais.
- quotes.js: cotações e simuladores de preço.
- records.js: formulários e operações da carteira.
- security.js: validação de operações, dados e migração de backups.
- storage.js: leitura e gravação no armazenamento local.
- market-api.js: APIs externas, indicadores e WebSocket.
- charts.js: gráficos, DCA e backtest.
- integrations.js: importação CSV, Service Worker e inicialização.

A divisão é organizacional: os arquivos JavaScript continuam públicos no navegador.
A validação no cliente reduz erros, mas não substitui validação em servidor quando
forem adicionadas contas, sincronização remota ou operações financeiras reais.


NOVA FUNÇÃO — PREÇO BTC × PREÇO MÉDIO
A aba “Preço × médio” compara o histórico de cotação do Bitcoin com uma linha horizontal do preço médio ponderado das compras registradas. Mostra cotação atual, preço médio e distância percentual, com períodos 24h, 7D, 30D, 90D e Tudo. A moeda acompanha a configuração USD/BRL. O histórico depende das APIs externas.


Atualização: o gráfico Preço × médio agora plota a evolução histórica do preço médio ponderado como uma segunda série azul, alinhada ao histórico do BTC. O preço médio histórico usa o livro-razão de operações; não é uma linha horizontal fixa.

CORREÇÃO DESTA VERSÃO:
- Gráfico de stablecoins reconhece saldo atual importado mesmo sem movimentações históricas detalhadas.
- Cabeçalho superior fixo, com logo integral e espaçamento para a barra de status do celular.


APOIO AO PROJETO — LIGHTNING NETWORK
- Incluída a seção de apoio ao Bitcoin Cycle Strategy, com o QR Code Lightning e o endereço satoshis-secret@cake.cash herdados do BTC Stack.
- O botão Copiar copia o endereço Lightning e mostra confirmação dentro da plataforma.
