BITCOIN CYCLE STRATEGY V1.0 — v1.0.1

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

ATUALIZAÇÃO AUTOMÁTICA
Com internet, o app confere se há um index.html novo ao abrir, ao voltar para ele
e a cada 15 minutos. Se você já digitou algo, ele só avisa e atualiza na próxima abertura.

ESTRUTURA DO PROJETO
- index.html: interface, estilos e todo o JavaScript (arquivo único).
- sw.js: cache para uso sem internet.
- manifest.json e icons/: instalação como aplicativo.
- _headers: cabeçalhos de segurança (Netlify; o GitHub Pages ignora).
- .nojekyll: publica os arquivos sem processamento do Jekyll.

O código é público para quem acessa a página. Não coloque segredos nele.
