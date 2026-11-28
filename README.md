# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Elvis Kaiky Alves da Silva
- Matricula: 1250109010

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |
|---|---|---|
| `App.js` | Importava a tela de `./src/screens/ProdutoScreen`, arquivo que nao existe (o arquivo real e `DetalheScreen.js`), quebrando o bundler e impedindo o app de abrir. | Corrigi o import para `DetalheScreen`. |
| `App.js` | O `FavoritosProvider` nunca envolvia o `NavigationContainer`, entao `useFavoritos()` retornava `null` e o app quebrava ao tentar desestruturar `{ favoritos, alternarFavorito }`. | Envolvi a navegacao com `<FavoritosProvider>`. |
| `ListaScreen.js` / `DetalheScreen.js` | Ao navegar, `ListaScreen` enviava o parametro `{ id: item.id }`, mas `DetalheScreen` lia `route.params.produtoId` - o id chegava `undefined` e o detalhe/avaliacoes nunca carregavam. | Passei a navegar com `{ produtoId: item.id }`, igual ao que `DetalheScreen` espera. |

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase: catalogo-prova-elvis

## Questao 3 - Credenciais fora do GitHub

| Arquivo | O que foi feito |
|---|---|
| `src/services/firebaseConfig.js` | Credenciais do Firebase movidas para este arquivo, que nao e versionado. |
| `src/services/firebase.js` | Passou a importar `firebaseConfig` de `./firebaseConfig`. |
| `.gitignore` | Adicionada a regra para ignorar `src/services/firebaseConfig.js`. |

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| `src/services/sessao.js` | O token de sessao era salvo com `AsyncStorage`, que no navegador grava em `localStorage` em texto puro (visivel na aba Application > Local Storage do print). | Qualquer script (XSS) ou pessoa com acesso ao navegador consegue ler o token e se passar pelo usuario (sequestro de sessao); no `AsyncStorage` nativo tambem nao ha criptografia garantida. | Troquei por `expo-secure-store` (Keychain/Keystore) nos apps nativos; no web, que nao suporta SecureStore, uso `sessionStorage`, que nao fica salvo em disco e some ao fechar a aba. |
| `src/screens/DetalheScreen.js` | O `setInterval` criado no `useEffect` nunca era limpo. Cada vez que a tela de detalhe era aberta, um novo intervalo ficava rodando para sempre, inclusive depois de voltar para a lista (visivel nas rajadas repetidas de `GET /products/1` no print). | Com o uso normal do app (abrir/fechar o detalhe varias vezes) os intervalos se acumulam, multiplicando chamadas a API indefinidamente, aumentando consumo de dados/bateria e risco de limite de requisicoes (rate limit). | Guardei o id do intervalo e retornei uma funcao de limpeza (`return () => clearInterval(intervalId)`) no `useEffect`, para o intervalo ser cancelado ao fechar a tela. |

## Questao 5 - Carregando e erro na lista

| Arquivo | O que foi feito |
|---|---|
| `src/screens/ListaScreen.js` | Adicionado estado de carregamento (mostra "Carregando..." enquanto busca os produtos) e estado de erro (mostra uma mensagem quando a busca falha, por exemplo sem internet). |
| `src/api.js` | `listarProdutos` agora verifica `resposta.ok` e lanca erro em respostas HTTP de falha, alem de erros de rede. |
