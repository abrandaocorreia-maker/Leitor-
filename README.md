# Higienizarte — versão PWA para Android

Esta pasta contém a interface web preparada para publicação estática e instalação como PWA no Android.

## Estrutura

- `index.html`: interface baseada no arquivo `Index.txt` fornecido.
- `manifest.json`: identidade e parâmetros de instalação do PWA.
- `service-worker.js`: cache básico dos arquivos estáticos da interface.
- `icons/`: ícones PNG de 192 e 512 pixels.

## Backend mantido no Google Apps Script

O frontend continua apontando para o endpoint Apps Script que já estava configurado no código. O código `.gs` do backend não foi fornecido, então ele não foi alterado nem incluído aqui.

Antes de colocar em produção:
1. Confirme que o Web App do Apps Script está implantado e acessível ao público-alvo.
2. Teste as chamadas `fetch` no navegador Android e verifique respostas, permissões e CORS/redirecionamentos.
3. Revise a autorização do Apps Script. Não coloque senhas, tokens privados ou chaves de serviço no frontend.
4. Faça um teste funcional completo antes de usar dados reais.

## Publicação no GitHub

Crie um repositório chamado `higienizarte` e envie o conteúdo desta pasta para a branch `main`.

**Atenção sobre privacidade:** repositório privado não torna automaticamente privado o site publicado pelo GitHub Pages. O Pages está disponível para repositórios privados em planos pagos elegíveis, mas o site publicado é público por padrão (exceto configurações Enterprise específicas). Em contas GitHub Free, o Pages exige repositório público. Confira a documentação oficial antes de escolher a hospedagem:
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Se usar GitHub Pages:
1. Abra `Settings` → `Pages`.
2. Escolha publicar a partir da branch `main` e da pasta `/ (root)`.
3. Aguarde o endereço HTTPS ser disponibilizado.
4. Abra o endereço no Chrome do Android → menu ⋮ → `Instalar app` ou `Adicionar à tela inicial`.

## Limitações

- A instalação como PWA não gera um APK nativo.
- O cache permite abrir a estrutura da interface, mas recursos que dependem do Apps Script precisam de internet.
- O service worker não armazena respostas do backend.
- A instalação exige hospedagem HTTPS e teste no dispositivo Android.
