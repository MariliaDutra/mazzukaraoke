# Mazzukokê

Karaokê caseiro com fila pelo celular.

- **Celular:** https://mazzukaraoke.vercel.app — entrar na fila, escolher o vídeo de karaokê no YouTube, ver a posição. Painel do anfitrião em `/#/painel` (com PIN). Dá para instalar na tela inicial.
- **TV:** https://mazzukaraoke.vercel.app/tv/ — ou o app `mazzukoke.apk` (Fire TV / Android TV), que abre direto nela.

## Na TV

A TV chama a próxima pessoa com 30 s de contagem e já deixa o vídeo carregado. Controle:
**OK** começa agora · **←** esperar (só começa quando alguém mandar) · **→** pular (duas vezes no meio da música).
A pessoa chamada também pode tocar em "Tô pronta" ou "Espera aí" no celular. Quando o vídeo acaba, chama a próxima.

## Arquivos

- `index.html`: fila e painel (celular).
- `tv/index.html`: tela de cantar (TV).
- `api/yt.js`: busca de karaokê no YouTube (Vercel), marca os vídeos que não tocam fora do YouTube.
- `app-android/`: app da TV; `sh app-android/build.sh` gera o `mazzukoke.apk`.

Dados: Supabase, projeto mazzuka-jamboree, gaveta (schema) `mazzukoke`: tabelas `fila`, `sala`, `tokens` e `segredos`. As páginas usam as funções `public.karaoke_*` (a gaveta não fica aberta na API); o tempo real escuta `mazzukoke.fila` e `mazzukoke.sala`.
