# Mazzukokê

Karaokê caseiro com fila pelo celular.

- **Salas:** cada festa é uma sala com código de 4 letras (mazzukaraoke.vercel.app/K7QM), PIN de anfitrião próprio e validade de 24 h. No máximo 5 salas abertas. A página inicial tem "Criar festa" (PIN da dona) e leva a `/#/qr/CODIGO`, que só pede para ligar a TV; quando ela liga, abre o painel sozinho. Aberto no navegador de uma TV, o site vai direto para `/tv`. `tv/supabase.js` é o supabase-js convertido para navegadores antigos. A dona cria e encerra salas em `/#/dona`.
- **Fila inteligente** (liga/desliga no painel): quem cantou menos entra na frente; ninguém repete antes de todos cantarem uma. O lugar é calculado ao entrar (`mazzukoke.lugar`), então arrastar continua valendo.
- **Nota por emoji** (liga/desliga no painel): QR no canto da TV durante a música leva a `/CODIGO#/nota`. 😅 60 · 👏 70 · 😍 80 · 🔥 90 · 👑 100; a nota é a média, um voto por celular. No fim: 10 s de última chance e a nota na tela. Pódio na TV pelo painel.
- **Celular:** https://mazzukaraoke.vercel.app/CODIGO — entrar na fila (no máximo 2 músicas esperando por celular), escolher o vídeo de karaokê no YouTube, ver a posição. Painel do anfitrião em `/CODIGO#/painel` (PIN da sala). Dá para instalar na tela inicial.
- **TV:** https://mazzukaraoke.vercel.app/CODIGO/tv — ou /tv/ sem código (mostra um QR code: o celular lê, a dona toca na festa ou o VJ digita o PIN; a TV ligada pela dona fica lembrada e entra sozinha quando há só uma festa aberta), ou o app `mazzukoke.apk` (Fire TV / Android TV), que abre direto nela.

## Na TV

A TV chama a próxima pessoa com 30 s de contagem e já deixa o vídeo carregado. Controle:
**OK** começa agora · **←** esperar (só começa quando alguém mandar) · **→** pular (duas vezes no meio da música).
A pessoa chamada também pode tocar em "Tô pronta" ou "Espera aí" no celular. Quando o vídeo acaba, chama a próxima.

## Arquivos

- `index.html`: fila e painel (celular).
- `tv/index.html`: tela de cantar (TV).
- `api/yt.js`: busca de karaokê no YouTube (Vercel), marca os vídeos que não tocam fora do YouTube.
- `app-android/`: app da TV; `sh app-android/build.sh` gera o `mazzukoke.apk`.

Dados: Supabase, projeto mazzuka-jamboree, gaveta (schema) `mazzukoke`: tabelas `salas`, `fila`, `notas`, `tokens`, `tvs` e `segredos` (PIN da dona). As páginas usam as funções `public.karaoke_*` (a gaveta não fica aberta na API); o tempo real escuta `mazzukoke.fila` e `mazzukoke.sala`.

## App do organizador

- `mazzukoke-org.apk` (pacote br.mazzuka.koke.org, nome "Mazzukokê Org"): para celular e tablet Android. Abre `/?org=1`, que leva ao painel da dona (se já entrou) ou ao painel da última sala do anfitrião, ou à tela "Entrar como organizador". Copiar usa a área de transferência do Android; links de fora (YouTube, WhatsApp) abrem no app certo. Código em `app-org/`; `sh app-org/build.sh` monta.
