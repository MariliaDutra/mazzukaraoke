# Mazzukokê

Karaokê caseiro com fila pelo celular.

- **Salas:** cada festa é uma sala com código de 4 letras (mazzukaraoke.vercel.app/K7QM), PIN de anfitrião próprio e validade de 24 h. No máximo 2 salas abertas. A dona cria e encerra salas em `/#/dona` (PIN da dona).
- **Celular:** https://mazzukaraoke.vercel.app/CODIGO — entrar na fila (no máximo 2 músicas esperando por celular), escolher o vídeo de karaokê no YouTube, ver a posição. Painel do anfitrião em `/CODIGO#/painel` (PIN da sala). Dá para instalar na tela inicial.
- **TV:** https://mazzukaraoke.vercel.app/CODIGO/tv — ou /tv/ sem código (mostra um número de 6 dígitos para o anfitrião digitar em "Conectar a TV"), ou o app `mazzukoke.apk` (Fire TV / Android TV), que abre direto nela.

## Na TV

A TV chama a próxima pessoa com 30 s de contagem e já deixa o vídeo carregado. Controle:
**OK** começa agora · **←** esperar (só começa quando alguém mandar) · **→** pular (duas vezes no meio da música).
A pessoa chamada também pode tocar em "Tô pronta" ou "Espera aí" no celular. Quando o vídeo acaba, chama a próxima.

## Arquivos

- `index.html`: fila e painel (celular).
- `tv/index.html`: tela de cantar (TV).
- `api/yt.js`: busca de karaokê no YouTube (Vercel), marca os vídeos que não tocam fora do YouTube.
- `app-android/`: app da TV; `sh app-android/build.sh` gera o `mazzukoke.apk`.

Dados: Supabase, projeto mazzuka-jamboree, gaveta (schema) `mazzukoke`: tabelas `salas`, `fila`, `tokens`, `tvs` e `segredos` (PIN da dona). As páginas usam as funções `public.karaoke_*` (a gaveta não fica aberta na API); o tempo real escuta `mazzukoke.fila` e `mazzukoke.sala`.

## App do organizador

- `mazzukoke-org.apk` (pacote br.mazzuka.koke.org, nome "Mazzukokê Org"): para celular e tablet Android. Abre `/?org=1`, que leva ao painel da dona (se já entrou) ou ao painel da última sala do anfitrião, ou à tela "Entrar como organizador". Copiar usa a área de transferência do Android; links de fora (YouTube, WhatsApp) abrem no app certo. Código em `app-org/`; `sh app-org/build.sh` monta.
