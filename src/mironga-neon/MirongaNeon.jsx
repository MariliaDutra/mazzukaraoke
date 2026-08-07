import React from 'react';

const ASSET = (name) => `/mironga-neon/${name}`;

const EVENTOS = [
  { dia: '14', mes: 'AGO', quando: 'Sexta, 23h — vira o dia', nome: 'Sapataria #12: Boca de Siri', local: 'Casa Elza — Bixiga', categoria: 'Sapataria & Fervo', preco: 'R$ 25 · lista até 0h', esgotado: false },
  { dia: '22', mes: 'AGO', quando: 'Sábado, 22h', nome: 'Baile da Mironga', local: 'Galpão Norte — Barra Funda', categoria: 'Vogue & Baile', preco: 'R$ 40', esgotado: false },
  { dia: '30', mes: 'AGO', quando: 'Domingo, 16h', nome: 'Kiki Ball: Filhas de Oyá', local: 'Centro Cultural da Luz', categoria: 'Vogue & Baile', preco: 'Grátis · doação na porta', esgotado: false },
  { dia: '05', mes: 'SET', quando: 'Sexta, lua cheia, 23h', nome: 'Fervo de Lua Cheia', local: 'Terraço do Minhocão', categoria: 'Sapataria & Fervo', preco: 'R$ 30', esgotado: true },
  { dia: '13', mes: 'SET', quando: 'Sábado, 15h', nome: 'Vogue 101: aula aberta', local: 'Quadra da Vila Buarque', categoria: 'Vogue & Baile', preco: 'R$ 15 · sem catraca', esgotado: false },
  { dia: '19', mes: 'SET', quando: 'Sexta, 21h', nome: 'Cafetina Sound System', local: 'Bar Guaraná — Santa Cecília', categoria: 'Sapataria & Fervo', preco: 'R$ 20', esgotado: false },
];

const TITULOS = [
  { categoria: 'Cinema', nome: 'A Gata Sobre o Telhado Errado', ficha: '2024 · dir. Ana Kehl · 98 min', onde: 'Em cartaz — Sala Roxa', filtro: 'Cinema' },
  { categoria: 'Série', nome: 'Vizinhas de Porta', ficha: '2025 · 1ª temporada · 6 eps', onde: 'Streaming', filtro: 'Série' },
  { categoria: 'Retrô', nome: 'Sessão 1987: fitas perdidas', ficha: 'Programa duplo · cópia restaurada', onde: 'Cineclube, terça 20h', filtro: 'Retrô' },
  { categoria: 'Cinema', nome: 'Beijo de Sal', ficha: '2023 · dir. coletivo Maré · 74 min', onde: 'Mostra sapatão — sessão única', filtro: 'Cinema' },
];

const SABERES = [
  { categoria: 'Reza', nome: 'Banho de descarrego pra depois da pista', resumo: 'O que fazer quando você volta carregada de gente às 6 da manhã.', autoria: 'com Mãe Iracy', cta: 'Ler', filtro: 'Reza' },
  { categoria: 'Erva', nome: 'Guia curta de sete folhas', resumo: 'O que cada uma faz, onde se acha em São Paulo, o que não se mistura.', autoria: 'ervanária do Mercado', cta: 'Ler', filtro: 'Erva' },
  { categoria: 'História', nome: 'Terreiros que viraram quadra', resumo: 'A linha que liga o batuque de rua ao ballroom paulistano.', autoria: 'pesquisa Mironga', cta: 'Ler', filtro: 'História' },
  { categoria: 'Escuta', nome: 'Pontos cantados: 40 min', resumo: 'Gravação de roda aberta, com letra e contexto de cada ponto.', autoria: 'áudio · 40 min', cta: 'Ouvir', filtro: 'Escuta' },
];

const FILTROS_AGENDA = ['Tudo', 'Sapataria & Fervo', 'Vogue & Baile'];
const FILTROS_LENTE = ['Tudo', 'Cinema', 'Série', 'Retrô'];
const FILTROS_PATUA = ['Tudo', 'Reza', 'Erva', 'História', 'Escuta'];

const displayFont = { fontFamily: 'var(--mn-font-display)', fontVariationSettings: "'wdth' 125", fontStretch: '125%', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '-.015em' };
const eyebrow = { fontSize: 11, fontWeight: 600, letterSpacing: '.24em', textTransform: 'uppercase' };

function SectionHeader({ n, title, meta }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, paddingBottom: 26, borderBottom: '1px solid var(--mn-traco)' }}>
      <span style={{ ...displayFont, fontSize: 13, color: 'var(--mn-laranja-vibrante)' }}>{n}</span>
      <span style={{ ...eyebrow, color: 'rgba(255,241,228,.85)' }}>{title}</span>
      <span style={{ marginLeft: 'auto', fontSize: 12, color: 'rgba(243,178,198,.55)' }}>{meta}</span>
    </div>
  );
}

function LogoCard({ children, accentBorder = 'rgba(243,178,198,.14)' }) {
  return (
    <div style={{ background: 'var(--mn-roxo-profundo)', border: `1px solid ${accentBorder}`, borderRadius: 'var(--mn-raio)', padding: '40px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26 }}>
      {children}
    </div>
  );
}

function Pill({ rotulo, ativo, accentVar, halo, onClick }) {
  return (
    <button
      type="button"
      className="mn-pill"
      onClick={onClick}
      style={{
        padding: '11px 20px',
        borderRadius: 'var(--mn-raio-pill)',
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: '.12em',
        textTransform: 'uppercase',
        background: ativo ? `var(${accentVar})` : 'transparent',
        color: ativo ? 'var(--mn-roxo-abismo)' : 'rgba(255,241,228,.78)',
        border: `1px solid ${ativo ? `var(${accentVar})` : 'rgba(243,178,198,.28)'}`,
        boxShadow: ativo ? halo : 'none',
      }}
    >
      {rotulo}
    </button>
  );
}

function Bokeh({ blobs }) {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {blobs.map((b, i) => (
        <div key={i} style={{ position: 'absolute', ...b.pos, width: b.size, height: b.size, borderRadius: 999, background: `radial-gradient(circle, ${b.color} 0%, transparent 68%)`, filter: `blur(${b.blur}px)`, animation: b.drift }} />
      ))}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 90% at 50% 40%, rgba(27,5,48,0) 30%, rgba(27,5,48,.72) 100%)' }} />
    </div>
  );
}

function Nav({ active }) {
  const items = [
    { id: 'agenda', label: 'Agenda' },
    { id: 'lente', label: 'Lente Les' },
    { id: 'patua', label: 'Patuá' },
    { id: 'quem', label: 'Quem somos' },
  ];
  return (
    <nav style={{ display: 'flex', gap: 26, marginLeft: 'auto', fontSize: 11, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase' }}>
      {items.map((it) => (
        <a key={it.id} href={`#${it.id}`} style={it.id === active ? { color: 'var(--mn-sotaque)', textShadow: '0 0 10px var(--mn-sotaque)' } : { color: 'rgba(255,241,228,.72)' }}>
          {it.label}
        </a>
      ))}
    </nav>
  );
}

function EventCard({ ev }) {
  return (
    <article className="mn-card-hover" style={{ display: 'flex', flexDirection: 'column', background: 'rgba(255,255,255,.04)', border: '1px solid var(--mn-traco)', borderRadius: 'var(--mn-raio)', padding: 22 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 18 }}>
        <div style={{ flex: 'none', textAlign: 'center', padding: '10px 12px', border: '1px solid rgba(0,240,255,.3)', borderRadius: 'var(--mn-raio)', background: 'rgba(0,240,255,.06)' }}>
          <div style={{ ...displayFont, fontSize: 28, lineHeight: 1, color: 'var(--mn-ciano-agenda)' }}>{ev.dia}</div>
          <div style={{ marginTop: 4, fontSize: 10, fontWeight: 600, letterSpacing: '.16em', color: 'rgba(255,241,228,.7)' }}>{ev.mes}</div>
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--mn-rosa-claro)' }}>{ev.categoria}</div>
          <h3 style={{ margin: '8px 0 0', fontFamily: 'var(--mn-font-logo)', fontWeight: 700, fontSize: 19, lineHeight: 1.15, color: 'var(--mn-tinta)' }}>{ev.nome}</h3>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 18, fontSize: 13, color: 'rgba(255,241,228,.74)' }}>
        <div>{ev.quando}</div>
        <div style={{ color: 'rgba(243,178,198,.9)' }}>{ev.local}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--mn-traco)' }}>
        <span style={{ fontSize: 12, color: 'rgba(255,241,228,.62)' }}>{ev.preco}</span>
        <a
          href={ev.esgotado ? '#lista-de-espera' : '#ingresso'}
          style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: ev.esgotado ? 'rgba(255,241,228,.45)' : 'var(--mn-ciano-agenda)', borderBottom: `1px solid ${ev.esgotado ? 'rgba(255,241,228,.18)' : 'rgba(0,240,255,.5)'}`, paddingBottom: 3 }}
        >
          {ev.esgotado ? 'Esgotado' : 'Garantir presença'}
        </a>
      </div>
    </article>
  );
}

function TitleCard({ t }) {
  return (
    <article className="mn-card-hover" style={{ display: 'flex', flexDirection: 'column', background: 'rgba(255,255,255,.04)', border: '1px solid var(--mn-traco)', borderRadius: 'var(--mn-raio)', overflow: 'hidden' }}>
      <div style={{ position: 'relative', aspectRatio: '16/9', background: 'repeating-linear-gradient(135deg, rgba(243,178,198,.1) 0 8px, rgba(243,178,198,.03) 8px 16px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: 'ui-monospace,monospace', fontSize: 11, letterSpacing: '.1em', color: 'rgba(243,178,198,.65)' }}>still do filme</span>
      </div>
      <div style={{ padding: 20 }}>
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--mn-magenta-lente)' }}>{t.categoria}</div>
        <h3 style={{ margin: '9px 0 0', fontFamily: 'var(--mn-font-logo)', fontWeight: 700, fontSize: 19, lineHeight: 1.15, color: 'var(--mn-tinta)' }}>{t.nome}</h3>
        <div style={{ marginTop: 8, fontSize: 13, color: 'rgba(255,241,228,.7)' }}>{t.ficha}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 18, paddingTop: 15, borderTop: '1px solid var(--mn-traco)' }}>
          <span style={{ fontSize: 12, color: 'rgba(243,178,198,.85)' }}>{t.onde}</span>
          <a href="#critica" style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--mn-magenta-lente)', borderBottom: '1px solid rgba(230,0,126,.5)', paddingBottom: 3 }}>Ler a crítica</a>
        </div>
      </div>
    </article>
  );
}

function SaberCard({ s }) {
  return (
    <article className="mn-card-hover" style={{ display: 'flex', flexDirection: 'column', background: 'rgba(255,255,255,.04)', border: '1px solid rgba(229,169,60,.2)', borderRadius: 'var(--mn-raio)', padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ width: 5, height: 5, borderRadius: 999, background: 'var(--mn-dourado-patua)', boxShadow: '0 0 8px var(--mn-dourado-patua)' }} />
        <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--mn-dourado-patua)' }}>{s.categoria}</span>
      </div>
      <h3 style={{ margin: '14px 0 0', fontFamily: 'var(--mn-font-logo)', fontWeight: 700, fontSize: 20, lineHeight: 1.15, color: 'var(--mn-tinta)' }}>{s.nome}</h3>
      <p style={{ margin: '10px 0 0', fontSize: 14, lineHeight: 1.6, color: 'rgba(255,241,228,.72)' }}>{s.resumo}</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 'auto', paddingTop: 20 }}>
        <span style={{ fontSize: 12, color: 'rgba(243,178,198,.8)' }}>{s.autoria}</span>
        <a href="#saber" style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--mn-dourado-patua)', borderBottom: '1px solid rgba(229,169,60,.5)', paddingBottom: 3 }}>{s.cta}</a>
      </div>
    </article>
  );
}

export default function MirongaNeon() {
  const [filtro, setFiltro] = React.useState('Tudo');
  const [filtroLente, setFiltroLente] = React.useState('Tudo');
  const [filtroPatua, setFiltroPatua] = React.useState('Tudo');

  const eventos = filtro === 'Tudo' ? EVENTOS : EVENTOS.filter((e) => e.categoria === filtro);
  const titulos = filtroLente === 'Tudo' ? TITULOS : TITULOS.filter((t) => t.filtro === filtroLente);
  const saberes = filtroPatua === 'Tudo' ? SABERES : SABERES.filter((s) => s.filtro === filtroPatua);

  return (
    <div className="mn-page" style={{ background: 'var(--mn-roxo-abismo)', paddingBottom: 110 }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '64px 32px 12px' }}>
        <div style={{ ...eyebrow, color: 'rgba(243,178,198,.62)' }}>Mironga Neon · kit de marca v1 · frente Agenda</div>
        <h1 style={{ margin: '20px 0 0', ...displayFont, fontSize: 'clamp(38px,6.4vw,88px)', lineHeight: .92, color: 'var(--mn-tinta)' }}>Fervo<br />e feitiço</h1>
        <p style={{ margin: '22px 0 0', maxWidth: '52ch', fontSize: 17, lineHeight: 1.6, color: 'rgba(255,241,228,.72)' }}>
          Símbolo, sotaques, tipos e os componentes de tela da Agenda. Tudo em neon aceso sobre roxo profundo — pista, quadra e terreiro no mesmo veículo.
        </p>
      </div>

      {/* 01 LOGOTIPO */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '72px 32px 0' }}>
        <SectionHeader n="01" title="Logotipo" meta="M + folha/chama, halo de neon" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 20, marginTop: 28 }}>
          <LogoCard>
            <img src={ASSET('logo-mironga-neon.svg')} alt="Logotipo Mironga Neon" width={150} height={150} className="mn-logo-flicker" />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(243,178,198,.6)' }}>Principal</div>
              <div style={{ marginTop: 8, fontSize: 13, color: 'rgba(255,241,228,.62)' }}>Laranja Vibrante · núcleo #FFF6EC</div>
              <a href={ASSET('logo-mironga-neon.svg')} download className="mn-download" style={{ display: 'inline-block', marginTop: 14, fontSize: 12, letterSpacing: '.06em' }}>baixar .svg</a>
            </div>
          </LogoCard>

          <LogoCard accentBorder="rgba(0,240,255,.22)">
            <img src={ASSET('logo-mironga-agenda.svg')} alt="Logotipo Mironga Neon — sotaque Agenda" width={150} height={150} className="mn-logo-flicker" style={{ animationDuration: '9s' }} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--mn-ciano-agenda)' }}>Sotaque Agenda</div>
              <div style={{ marginTop: 8, fontSize: 13, color: 'rgba(255,241,228,.62)' }}>Azul Ciano #00F0FF · Sapataria &amp; Fervo, Vogue &amp; Baile</div>
              <a href={ASSET('logo-mironga-agenda.svg')} download className="mn-download" style={{ display: 'inline-block', marginTop: 14, fontSize: 12, letterSpacing: '.06em' }}>baixar .svg</a>
            </div>
          </LogoCard>

          <LogoCard>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 26 }}>
              <img src={ASSET('logo-mironga-neon.svg')} alt="" width={60} height={60} style={{ opacity: .85 }} />
              <img src={ASSET('logo-mironga-neon.svg')} alt="" width={34} height={34} style={{ opacity: .85 }} />
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(243,178,198,.6)' }}>Redução / 1 cor</div>
              <div style={{ marginTop: 8, fontSize: 13, color: 'rgba(255,241,228,.62)' }}>Abaixo de 60px: sem glow, sem veia, traço mais grosso</div>
            </div>
          </LogoCard>
        </div>

        <div style={{ marginTop: 20, background: 'var(--mn-roxo-profundo)', border: '1px solid var(--mn-traco)', borderRadius: 'var(--mn-raio)', padding: '32px 40px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 32 }}>
          <img src={ASSET('lockup-mironga-neon.svg')} alt="Lockup Mironga Neon" style={{ height: 64, width: 'auto' }} />
          <div style={{ width: 1, alignSelf: 'stretch', background: 'var(--mn-traco)' }} />
          <img src={ASSET('lockup-agenda.svg')} alt="Lockup Mironga Neon Agenda" style={{ height: 64, width: 'auto' }} />
        </div>
      </section>

      {/* 02 TIPOGRAFIA */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '76px 32px 0' }}>
        <SectionHeader n="02" title="Tipografia" meta="3 fontes, todas abertas" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 20, marginTop: 28 }}>
          <div style={{ background: 'var(--mn-roxo-profundo)', border: '1px solid var(--mn-traco)', borderRadius: 'var(--mn-raio)', padding: 32 }}>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--mn-laranja-vibrante)' }}>Logotipo · Syne 800</div>
            <div style={{ marginTop: 18, fontFamily: 'var(--mn-font-logo)', fontWeight: 800, fontSize: 44, lineHeight: 1, letterSpacing: '-.02em' }}>Mironga</div>
            <div style={{ marginTop: 14, fontSize: 13, lineHeight: 1.6, color: 'rgba(255,241,228,.62)' }}>Só no logotipo, selos e assinaturas. Nunca em texto corrido.</div>
          </div>

          <div style={{ background: 'var(--mn-roxo-profundo)', border: '1px solid rgba(0,240,255,.22)', borderRadius: 'var(--mn-raio)', padding: 32 }}>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--mn-ciano-agenda)' }}>Display extended · Archivo wdth 125</div>
            <div style={{ marginTop: 18, ...displayFont, fontSize: 42, lineHeight: 1 }}>Baile</div>
            <div style={{ marginTop: 14, fontSize: 13, lineHeight: 1.6, color: 'rgba(255,241,228,.62)' }}>
              A alternativa ao Monument Extended: Archivo é variável, tem eixo de largura até 125% e o mesmo desenho largo, geométrico, de placa urbana. De graça, no Google Fonts.
              <br /><span style={{ color: 'rgba(243,178,198,.7)' }}>Plano B: Anybody (wdth 150) para chamadas mais agressivas · Chivo Expanded se quiser algo mais seco.</span>
            </div>
          </div>

          <div style={{ background: 'var(--mn-roxo-profundo)', border: '1px solid var(--mn-traco)', borderRadius: 'var(--mn-raio)', padding: 32 }}>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--mn-rosa-claro)' }}>Corpo · Inter 400/600</div>
            <div style={{ marginTop: 18, fontSize: 16, lineHeight: 1.6, color: 'rgba(255,241,228,.86)' }}>Toda quarta de madrugada a agenda vira. Quem chega cedo pega a lista; quem chega tarde paga a pista.</div>
            <div style={{ marginTop: 14, fontFamily: "'Instrument Serif',serif", fontStyle: 'italic', fontSize: 22, color: 'var(--mn-rosa-claro)' }}>Fervo e feitiço — assinatura em Instrument Serif itálico</div>
          </div>
        </div>
      </section>

      {/* 03 PALETA */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '76px 32px 0' }}>
        <SectionHeader n="03" title="Paleta & tokens" meta={<a href={ASSET('tokens.css')} download>tokens.css</a>} />

        <div style={{ marginTop: 28, fontSize: 10, fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(243,178,198,.6)' }}>Base compartilhada</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 12, marginTop: 14 }}>
          {[
            ['Laranja Queimado', '#D54B1A'],
            ['Laranja Vibrante', '#FF8C38'],
            ['Rosa Claro', '#F3B2C6'],
            ['Roxo Profundo', '#2A0845 · fundo'],
            ['Tinta', '#FFF1E4 · texto'],
          ].map(([nome, hex]) => (
            <div key={nome} style={{ border: '1px solid var(--mn-traco)', borderRadius: 'var(--mn-raio)', overflow: 'hidden' }}>
              <div style={{ height: 96, background: hex.split(' ')[0] }} />
              <div style={{ padding: '14px 16px', background: 'var(--mn-roxo-profundo)' }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{nome}</div>
                <div style={{ marginTop: 4, fontFamily: 'ui-monospace,monospace', fontSize: 12, color: 'rgba(255,241,228,.55)' }}>{hex}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 34, fontSize: 10, fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(243,178,198,.6)' }}>Sotaques por frente</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: 12, marginTop: 14 }}>
          {[
            ['Agenda · Azul Ciano', '#00F0FF', 'Sapataria & Fervo, Vogue & Baile'],
            ['Lente Les · Rosa Magenta', '#E6007E', 'Cinema e séries com olhar sapatão'],
            ['Patuá · Dourado Orixá', '#E5A93C', 'Espiritualidade e saberes afro'],
          ].map(([nome, hex, desc]) => (
            <div key={nome} style={{ border: `1px solid ${hex}4d`, borderRadius: 'var(--mn-raio)', overflow: 'hidden' }}>
              <div style={{ height: 96, background: hex }} />
              <div style={{ padding: 16, background: 'var(--mn-roxo-profundo)' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: hex }}>{nome}</div>
                <div style={{ marginTop: 4, fontFamily: 'ui-monospace,monospace', fontSize: 12, color: 'rgba(255,241,228,.55)' }}>{hex}</div>
                <div style={{ marginTop: 8, fontSize: 12, color: 'rgba(255,241,228,.6)' }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>

        <pre style={{ margin: '26px 0 0', padding: 24, background: 'rgba(0,0,0,.34)', border: '1px solid var(--mn-traco)', borderRadius: 'var(--mn-raio)', fontFamily: 'ui-monospace,SFMono-Regular,monospace', fontSize: 12.5, lineHeight: 1.75, color: 'var(--mn-rosa-claro)', overflow: 'auto' }}>
{`:root {
  --mn-roxo-profundo: #2A0845;
  --mn-roxo-abismo:   #1B0530;
  --mn-laranja-queimado: #D54B1A;
  --mn-laranja-vibrante: #FF8C38;
  --mn-rosa-claro:    #F3B2C6;
  --mn-tinta:         #FFF1E4;

  --mn-ciano-agenda:  #00F0FF;
  --mn-magenta-lente: #E6007E;
  --mn-dourado-patua: #E5A93C;
  --mn-sotaque: var(--mn-ciano-agenda);

  --mn-halo-agenda: 0 0 12px rgba(0,240,255,.55), 0 0 38px rgba(0,240,255,.22);
  --mn-halo-base:   0 0 12px rgba(255,140,56,.50), 0 0 38px rgba(213,75,26,.25);

  --mn-font-logo:    'Syne', sans-serif;
  --mn-font-display: 'Archivo', sans-serif;
  --mn-font-corpo:   'Inter', system-ui, sans-serif;
  --mn-display-wdth: 'wdth' 125;

  --mn-raio: 4px;
  --mn-esp-1: 8px; --mn-esp-2: 16px; --mn-esp-3: 24px;
  --mn-esp-4: 40px; --mn-esp-5: 64px; --mn-esp-6: 96px;
}`}
        </pre>
      </section>

      {/* 04 UI AGENDA */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '76px 32px 0' }}>
        <SectionHeader n="04" title="Componentes · Agenda" meta="header/hero, pills, card de evento" />

        <div style={{ '--mn-sotaque': 'var(--mn-ciano-agenda)', marginTop: 28, border: '1px solid rgba(0,240,255,.2)', borderRadius: 'var(--mn-raio)', overflow: 'hidden', background: 'var(--mn-roxo-profundo)' }}>
          <div style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(160deg,#3A0A5C 0%,#2A0845 46%,#1B0530 100%)' }}>
            <Bokeh blobs={[
              { pos: { top: -40, left: '4%' }, size: 210, color: 'rgba(0,240,255,.55)', blur: 22 },
              { pos: { top: '14%', left: '24%' }, size: 130, color: 'rgba(255,140,56,.6)', blur: 16, drift: 'mnDrift 22s ease-in-out infinite alternate' },
              { pos: { bottom: -50, left: '40%' }, size: 280, color: 'rgba(230,0,126,.42)', blur: 30 },
              { pos: { top: '22%', right: '12%' }, size: 170, color: 'rgba(243,178,198,.45)', blur: 24, drift: 'mnDrift 30s ease-in-out infinite alternate-reverse' },
              { pos: { top: -10, right: '32%' }, size: 90, color: 'rgba(0,240,255,.5)', blur: 12 },
              { pos: { bottom: '18%', right: '4%' }, size: 120, color: 'rgba(213,75,26,.55)', blur: 18 },
              { pos: { bottom: '8%', left: '12%' }, size: 70, color: 'rgba(229,169,60,.45)', blur: 10 },
            ]} />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14, padding: '20px 32px', borderBottom: '1px solid rgba(255,241,228,.12)' }}>
              <img src={ASSET('logo-mironga-agenda.svg')} alt="" width={38} height={38} />
              <div style={{ fontFamily: 'var(--mn-font-logo)', fontWeight: 800, fontSize: 18, letterSpacing: '-.01em', color: 'var(--mn-tinta)' }}>MIRONGA <span style={{ color: 'var(--mn-ciano-agenda)' }}>NEON</span></div>
              <Nav active="agenda" />
            </div>

            <div style={{ position: 'relative', padding: '76px 32px 64px', maxWidth: 820 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '7px 14px', border: '1px solid rgba(0,240,255,.45)', borderRadius: 999, fontSize: 10, fontWeight: 600, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--mn-ciano-agenda)' }}>
                <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--mn-ciano-agenda)', boxShadow: '0 0 10px var(--mn-ciano-agenda)' }} />
                Agenda de São Paulo
              </div>
              <h2 style={{ margin: '24px 0 0', ...displayFont, fontSize: 'clamp(40px,5.6vw,76px)', lineHeight: .94, color: 'var(--mn-tinta)', textShadow: '0 0 30px rgba(0,240,255,.28)' }}>Onde a pista<br />vira terreiro</h2>
              <p style={{ margin: '22px 0 0', maxWidth: '46ch', fontSize: 17, lineHeight: 1.6, color: 'rgba(255,241,228,.78)' }}>Sapataria, baile, vogue e roda. A gente atualiza toda quarta de madrugada — se não tá aqui, é porque ainda não é da rua.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32 }}>
                <a href="#agenda" className="mn-cta-primary" style={{ padding: '15px 26px', borderRadius: 999, background: 'var(--mn-ciano-agenda)', color: 'var(--mn-roxo-abismo)', fontSize: 13, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', boxShadow: '0 0 26px rgba(0,240,255,.42)' }}>Ver o mês inteiro</a>
                <a href="#news" className="mn-cta-secondary" style={{ padding: '15px 26px', borderRadius: 999, border: '1px solid rgba(255,241,228,.34)', color: 'var(--mn-tinta)', fontSize: 13, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase' }}>Receber na quarta</a>
              </div>
            </div>
          </div>

          <div id="agenda" style={{ padding: '34px 32px 44px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
              {FILTROS_AGENDA.map((rotulo) => (
                <Pill key={rotulo} rotulo={rotulo} ativo={rotulo === filtro} accentVar="--mn-ciano-agenda" halo="0 0 22px rgba(0,240,255,.38)" onClick={() => setFiltro(rotulo)} />
              ))}
              <div style={{ marginLeft: 'auto', fontSize: 12, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(243,178,198,.6)' }}>
                {eventos.length === 1 ? '1 evento' : `${eventos.length} eventos`}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(304px,1fr))', gap: 16, marginTop: 26 }}>
              {eventos.map((ev) => <EventCard key={ev.nome} ev={ev} />)}
            </div>

            {eventos.length === 0 && (
              <div style={{ marginTop: 26, padding: 44, textAlign: 'center', border: '1px dashed rgba(243,178,198,.24)', borderRadius: 'var(--mn-raio)', color: 'rgba(255,241,228,.6)', fontSize: 14 }}>
                Nada nessa categoria por enquanto. Volta quarta.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 05 LENTE LES */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '76px 32px 0' }}>
        <SectionHeader n="05" title="Componentes · Lente Les" meta="mesmos componentes, sotaque magenta" />

        <div style={{ '--mn-sotaque': 'var(--mn-magenta-lente)', marginTop: 28, border: '1px solid rgba(230,0,126,.24)', borderRadius: 'var(--mn-raio)', overflow: 'hidden', background: 'var(--mn-roxo-profundo)' }}>
          <div style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(160deg,#3A0A5C 0%,#2A0845 46%,#1B0530 100%)' }}>
            <Bokeh blobs={[
              { pos: { top: -30, left: '8%' }, size: 190, color: 'rgba(230,0,126,.55)', blur: 22 },
              { pos: { top: '26%', left: '34%' }, size: 120, color: 'rgba(243,178,198,.5)', blur: 16, drift: 'mnDrift 26s ease-in-out infinite alternate' },
              { pos: { bottom: -60, right: '16%' }, size: 260, color: 'rgba(230,0,126,.4)', blur: 30 },
              { pos: { top: '16%', right: '8%' }, size: 110, color: 'rgba(255,140,56,.45)', blur: 14 },
            ]} />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14, padding: '20px 32px', borderBottom: '1px solid rgba(255,241,228,.12)' }}>
              <img src={ASSET('logo-mironga-lente-les.svg')} alt="" width={38} height={38} />
              <div style={{ fontFamily: 'var(--mn-font-logo)', fontWeight: 800, fontSize: 18, letterSpacing: '-.01em', color: 'var(--mn-tinta)' }}>MIRONGA <span style={{ color: 'var(--mn-magenta-lente)' }}>NEON</span></div>
              <Nav active="lente" />
            </div>

            <div style={{ position: 'relative', padding: '70px 32px 58px', maxWidth: 820 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '7px 14px', border: '1px solid rgba(230,0,126,.5)', borderRadius: 999, fontSize: 10, fontWeight: 600, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--mn-magenta-lente)' }}>
                <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--mn-magenta-lente)', boxShadow: '0 0 10px var(--mn-magenta-lente)' }} />
                Cinema e série com olhar sapatão
              </div>
              <h2 style={{ margin: '24px 0 0', ...displayFont, fontSize: 'clamp(38px,5.2vw,70px)', lineHeight: .94, color: 'var(--mn-tinta)', textShadow: '0 0 30px rgba(230,0,126,.3)' }}>Quem olha<br />de volta</h2>
              <p style={{ margin: '22px 0 0', maxWidth: '46ch', fontSize: 17, lineHeight: 1.6, color: 'rgba(255,241,228,.78)' }}>Crítica sem cerimônia: o que a câmera faz com a gente e o que a gente faz com a câmera.</p>
            </div>
          </div>

          <div id="lente" style={{ padding: '34px 32px 44px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
              {FILTROS_LENTE.map((rotulo) => (
                <Pill key={rotulo} rotulo={rotulo} ativo={rotulo === filtroLente} accentVar="--mn-magenta-lente" halo="0 0 22px rgba(230,0,126,.4)" onClick={() => setFiltroLente(rotulo)} />
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(292px,1fr))', gap: 16, marginTop: 26 }}>
              {titulos.map((t) => <TitleCard key={t.nome} t={t} />)}
            </div>
          </div>
        </div>
      </section>

      {/* 06 PATUÁ */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '76px 32px 0' }}>
        <SectionHeader n="06" title="Componentes · Patuá" meta="bokeh mais baixo, dourado, respiro maior" />

        <div style={{ '--mn-sotaque': 'var(--mn-dourado-patua)', marginTop: 28, border: '1px solid rgba(229,169,60,.24)', borderRadius: 'var(--mn-raio)', overflow: 'hidden', background: 'var(--mn-roxo-profundo)' }}>
          <div style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(165deg,#2F0A4A 0%,#26063E 50%,#1B0530 100%)' }}>
            <Bokeh blobs={[
              { pos: { top: -20, right: '14%' }, size: 200, color: 'rgba(229,169,60,.45)', blur: 26 },
              { pos: { bottom: -40, left: '10%' }, size: 220, color: 'rgba(213,75,26,.4)', blur: 30 },
              { pos: { top: '32%', left: '44%' }, size: 90, color: 'rgba(229,169,60,.4)', blur: 14, drift: 'mnDrift 34s ease-in-out infinite alternate' },
            ]} />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14, padding: '20px 32px', borderBottom: '1px solid rgba(255,241,228,.12)' }}>
              <img src={ASSET('logo-mironga-patua.svg')} alt="" width={38} height={38} />
              <div style={{ fontFamily: 'var(--mn-font-logo)', fontWeight: 800, fontSize: 18, letterSpacing: '-.01em', color: 'var(--mn-tinta)' }}>MIRONGA <span style={{ color: 'var(--mn-dourado-patua)' }}>NEON</span></div>
              <Nav active="patua" />
            </div>

            <div style={{ position: 'relative', padding: '70px 32px 58px', maxWidth: 820 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '7px 14px', border: '1px solid rgba(229,169,60,.5)', borderRadius: 999, fontSize: 10, fontWeight: 600, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--mn-dourado-patua)' }}>
                <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--mn-dourado-patua)', boxShadow: '0 0 10px var(--mn-dourado-patua)' }} />
                Espiritualidade e saberes afro
              </div>
              <h2 style={{ margin: '24px 0 0', ...displayFont, fontSize: 'clamp(38px,5.2vw,70px)', lineHeight: .94, color: 'var(--mn-tinta)', textShadow: '0 0 28px rgba(229,169,60,.26)' }}>O que se guarda<br />no pano</h2>
              <p style={{ margin: '22px 0 0', maxWidth: '46ch', fontSize: 17, lineHeight: 1.6, color: 'rgba(255,241,228,.78)' }}>Reza, erva, história e escuta. Sem exotismo, sem manual: o que se aprende de quem veio antes.</p>
            </div>
          </div>

          <div id="patua" style={{ padding: '34px 32px 44px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
              {FILTROS_PATUA.map((rotulo) => (
                <Pill key={rotulo} rotulo={rotulo} ativo={rotulo === filtroPatua} accentVar="--mn-dourado-patua" halo="0 0 22px rgba(229,169,60,.4)" onClick={() => setFiltroPatua(rotulo)} />
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(292px,1fr))', gap: 16, marginTop: 26 }}>
              {saberes.map((s) => <SaberCard key={s.nome} s={s} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ARQUIVOS */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '64px 32px 0' }}>
        <div style={{ border: '1px solid var(--mn-traco)', borderRadius: 'var(--mn-raio)', padding: 32, background: 'var(--mn-roxo-profundo)' }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(243,178,198,.6)' }}>Arquivos</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 26px', marginTop: 16, fontSize: 13 }}>
            {['logo-mironga-neon.svg', 'logo-mironga-agenda.svg', 'logo-mironga-lente-les.svg', 'logo-mironga-patua.svg', 'lockup-mironga-neon.svg', 'lockup-agenda.svg', 'lockup-lente-les.svg', 'lockup-patua.svg', 'tokens.css'].map((f) => (
              <a key={f} href={ASSET(f)} download>{f}</a>
            ))}
          </div>
          <p style={{ margin: '18px 0 0', maxWidth: '70ch', fontSize: 13, lineHeight: 1.65, color: 'rgba(255,241,228,.62)' }}>
            Os lockups trazem a palavra como texto vivo em Syne/Archivo — abra uma vez no Illustrator, Figma ou Inkscape e rode <span style={{ fontFamily: 'ui-monospace,monospace', color: 'var(--mn-rosa-claro)' }}>converter em contornos</span> para travar o desenho e não depender de fonte instalada. O símbolo (arquivos <span style={{ fontFamily: 'ui-monospace,monospace', color: 'var(--mn-rosa-claro)' }}>logo-*</span>) já é 100% curva, sem nenhuma fonte.
          </p>
        </div>
      </section>
    </div>
  );
}
