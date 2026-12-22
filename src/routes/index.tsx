import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

const MICROLOTES = [
  { id: "mantiqueira", nome: "Serra da Mantiqueira", regiao: "Carmo de Minas · MG", torra: "Torra clara", notas: "Jasmim, pêssego maduro e mel de laranjeira.", preco: 64 },
  { id: "caparao", nome: "Alto Caparaó", regiao: "Dores do Rio Preto · ES", torra: "Torra média-clara", notas: "Cacau fino, ameixa roxa e finalização doce.", preco: 68 },
  { id: "mogiana", nome: "Alta Mogiana", regiao: "Pedregulho · SP", torra: "Torra média", notas: "Caramelo tostado, avelã e chocolate 70%.", preco: 58 },
  { id: "cerrado", nome: "Cerrado Mineiro", regiao: "Patrocínio · MG", torra: "Torra média", notas: "Doce de leite, amêndoa e acidez equilibrada.", preco: 56 },
];

const BRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Torra Viva — Torrefação Artesanal de Cafés Especiais" },
      {
        name: "description",
        content: "Microlotes brasileiros torrados semanalmente em São Paulo. Conheça os grãos da safra e agende uma degustação.",
      },
      { property: "og:title", content: "Torra Viva — Torrefação Artesanal de Cafés Especiais" },
      {
        property: "og:description",
        content: "Microlotes brasileiros torrados semanalmente em São Paulo. Conheça os grãos da safra e agende uma degustação.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [data, setData] = useState("");
  const [pessoas, setPessoas] = useState("2");
  const [erro, setErro] = useState<string | null>(null);
  const [confirmado, setConfirmado] = useState<{ nome: string; data: string; pessoas: number } | null>(null);

  function agendar(e: FormEvent) {
    e.preventDefault();
    const nomeLimpo = nome.trim();
    const emailLimpo = email.trim();
    const qtd = Number(pessoas);
    const hoje = new Date().toISOString().slice(0, 10);

    if (!nomeLimpo) return setErro("Informe seu nome para reservar.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpo)) return setErro("Informe um e-mail válido.");
    if (!data || data < hoje) return setErro("Escolha uma data a partir de hoje.");
    if (!Number.isInteger(qtd) || qtd < 1 || qtd > 8) return setErro("A degustação recebe de 1 a 8 pessoas.");

    setErro(null);
    setConfirmado({ nome: nomeLimpo, data, pessoas: qtd });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="relative min-h-[82vh] w-full overflow-hidden bg-hero-surface text-hero-foreground">
        <img
          src="/hero-torra-viva.png"
          alt="Café especial sendo coado em jarra de cerâmica sobre bancada de madeira"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-hero-surface/90 via-hero-surface/65 to-hero-surface/20" />

        <div className="relative mx-auto flex min-h-[82vh] max-w-6xl flex-col justify-between px-6 py-8 md:px-10">
          <nav className="flex items-center justify-between">
            <span className="font-display text-xl font-semibold tracking-tight">Torra Viva</span>
            <div className="flex items-center gap-6 text-sm text-hero-muted">
              <a href="#microlotes" className="transition-colors hover:text-hero-foreground">Microlotes</a>
              <a href="#degustacao" className="transition-colors hover:text-hero-foreground">Degustação</a>
            </div>
          </nav>

          <div className="max-w-2xl py-16 md:py-24">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-hero-muted">
              Torrefação artesanal · São Paulo
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl md:text-7xl">
              Café brasileiro torrado na semana.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-hero-muted sm:text-lg">
              Grãos de pequenos produtores, torrados em pequenos lotes toda terça-feira para preservar doçura e aroma natural.
            </p>
            <a
              href="#microlotes"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Ver safra atual
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="microlotes" className="mx-auto max-w-6xl px-6 py-20 md:px-10">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Microlotes da safra
          </h2>
          <p className="mt-2 max-w-xl text-base text-muted-foreground">
            Pacotes de 250 g em grão ou moído na hora, enviados logo após o descanso da torra.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MICROLOTES.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {item.regiao}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-card-foreground">
                    {item.nome}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.notas}</p>
                </div>
                <div className="mt-6 flex items-baseline justify-between border-t border-border pt-4">
                  <span className="text-xs text-muted-foreground">{item.torra}</span>
                  <span className="font-display text-lg font-semibold text-card-foreground">
                    {BRL.format(item.preco)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="degustacao" className="bg-band py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-start md:px-10">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Agende uma degustação
              </h2>
              <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
                Toda sexta e sábado abrimos a mesa de prova na nossa torrefação em Pinheiros. Provamos três métodos diferentes da safra atual, sem custo.
              </p>
              <p className="mt-6 text-sm text-muted-foreground">
                Rua dos Pinheiros, 412 · Sextas e sábados, às 10h e às 15h
              </p>
            </div>

            {confirmado ? (
              <div className="rounded-2xl border border-border bg-card p-8">
                <h3 className="font-display text-2xl font-semibold text-card-foreground">
                  Reserva confirmada
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Esperamos você, {confirmado.nome}, em {confirmado.data.split("-").reverse().join("/")} para {confirmado.pessoas}{" "}
                  {confirmado.pessoas === 1 ? "pessoa" : "pessoas"}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmado(null);
                    setNome("");
                    setEmail("");
                    setData("");
                    setPessoas("2");
                  }}
                  className="mt-6 rounded-full border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                >
                  Fazer outra reserva
                </button>
              </div>
            ) : (
              <form onSubmit={agendar} noValidate className="space-y-4 rounded-2xl border border-border bg-card p-6 sm:p-8">
                <div>
                  <label htmlFor="nome" className="block text-sm font-medium text-card-foreground">Nome</label>
                  <input id="nome" type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome completo" className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-card-foreground">E-mail</label>
                  <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@exemplo.com" className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="data" className="block text-sm font-medium text-card-foreground">Data desejada</label>
                    <input id="data" type="date" value={data} onChange={(e) => setData(e.target.value)} className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring" />
                  </div>
                  <div>
                    <label htmlFor="pessoas" className="block text-sm font-medium text-card-foreground">Pessoas (1 a 8)</label>
                    <input id="pessoas" type="number" min={1} max={8} value={pessoas} onChange={(e) => setPessoas(e.target.value)} className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring" />
                  </div>
                </div>
                {erro ? <p role="alert" className="text-sm font-medium text-destructive">{erro}</p> : null}
                <button
                  type="submit"
                  className="w-full rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Reservar mesa de prova
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        Torra Viva · Torrefação Artesanal de Cafés Especiais
      </footer>
    </div>
  );
}
