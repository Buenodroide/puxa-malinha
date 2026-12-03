# Puxa Malinha – app instalável

Planejamento e controle de viagens. Esta pasta é a **versão instalável** (GitHub Pages) do app. Ela conversa com o Apps Script da planilha "Puxa Malinha – Base de Dados", do mesmo jeito que o Bue Calendar.

## Arquivos
| Arquivo | Para que serve |
|---|---|
| `index.html` | O app (mesma tela da versão do Apps Script) + ponte que envia as chamadas ao Apps Script |
| `manifest.webmanifest` | Nome, cores e ícones para instalar no celular |
| `sw.js` | Guarda a tela no aparelho para abrir rápido e permitir a instalação |
| `icons/` | Ícones do app |

## Link do servidor
No início do `index.html` está `const API_URL = '...'`: é o link da implantação do Apps Script, o que termina em `/exec`. Ao publicar uma **Nova versão** na mesma implantação, o link não muda.

## Instalar no celular
- **Android (Chrome):** abra o endereço do app › menu ⋮ › **Instalar app** (ou "Adicionar à tela inicial").
- **iPhone (Safari):** abra o endereço › botão **Compartilhar** › **Adicionar à Tela de Início**.

## Atualizar a tela
Ao trocar o `index.html`, aumente a versão em `sw.js` (`puxa-v1` → `puxa-v2`). Assim os celulares recebem a tela nova.
