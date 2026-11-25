# Escola Carioca

Projeto de Extensão em Web Front-end (SM262236), etapa 3. A PWA usa HTML, Vue 3 e Tailwind CSS para cadastrar alunos por nome e turma e mostrar o total de inscritos em tempo real.

## Abrir no VS Code

Abra no VS Code a pasta que contém o arquivo `index.html` e use **Open with Live Server** em `index.html`. Abra a página pelo endereço `http://localhost:5500` ou pela porta indicada pelo Live Server. O Chrome requer localhost ou HTTPS para ativar o service worker.

## Demonstração

1. Cadastre dois alunos de exemplo e confirme que o total fica em 2. Remova um deles e confirme que o total diminui.
2. Abra DevTools → Application → Manifest. Se o Chrome oferecer a instalação, use **Instalar aplicativo**.
3. Depois do primeiro carregamento, ative **Offline** no DevTools e recarregue a página. A aplicação usa o cache do service worker e mantém inscrições no armazenamento local.
4. Rode o Lighthouse com a categoria **Accessibility** e verifique a página nos tamanhos de celular e tablet.

As dependências de execução são locais para permitir que o app abra sem internet depois do primeiro acesso. `styles.css` contém o CSS gerado pelo Tailwind. Para regenerar após mexer nas classes ou no tema, execute na mesma pasta:

```bash
npx --yes --package tailwindcss@3.4.17 tailwindcss -i tailwind.css -o styles.css --minify
```
