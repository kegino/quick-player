import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Quick Player de 4 Horas — Grátis pelo WhatsApp";
const DESCRIPTION =
  "Solicite o teste grátis de 4 horas do Quick Player, sem cartão, para conferir instalação, código de acesso, lista, EPG e estabilidade no seu aparelho.";

const INCLUDES = [
  "Teste de 4 horas, sem cartão",
  "2 telas simultâneas nos planos",
  "Áudio e legenda conforme o título",
  "Confira canais, filmes, séries e esportes disponíveis",
  "Instalação no aparelho compatível indicado",
  "Suporte pelo WhatsApp",
];

export const Route = createFileRoute("/teste")({
  head: () => pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>
      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              as="h1"
              eyebrow="Teste Quick Player"
              title={<>Teste o Quick Player por <span className="gradient-text">4 horas grátis</span></>}
              description="Use as 4 horas para instalar, entrar com o código, atualizar a lista e o EPG e ver como funciona na sua internet. Sem cartão e sem compromisso."
              center={false}
            />
            <ul className="mt-8 space-y-3">
              {INCLUDES.map((i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton keyword="Teste Grátis Quick Player" label="Solicitar teste de 4 horas" variant="whatsapp" size="lg" />
              <WhatsAppButton href={CHECKOUT_URL} keyword="Assinatura Quick Player" label="Assinar Agora" variant="primary" size="lg" />
            </div>
          </div>

          <aside className="glass-card rounded-3xl p-8 sm:p-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/10" aria-hidden="true" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Como funciona o teste</p>
              <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">3 passos e você já está assistindo</h2>
              <ol className="mt-6 space-y-4 text-sm">
                <li><strong className="text-foreground">1.</strong> Toque em "Solicitar teste de 4 horas" para abrir o WhatsApp com a mensagem pronta.</li>
                <li><strong className="text-foreground">2.</strong> Em seguida você recebe os dados de acesso e o link do aplicativo indicado.</li>
                <li><strong className="text-foreground">3.</strong> Instale, importe a lista e teste canais, lista e EPG durante as 4 horas.</li>
              </ol>
            </div>
          </aside>
        </div>
        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="font-display text-3xl font-bold">Roteiro de conferência</h2>
          <ol className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {[
              ["Acesso", "Entre com servidor, usuário e senha sem espaços. Anote a mensagem se o código for recusado."],
              ["Lista e EPG", "Atualize os dois, confira data/hora do aparelho e abra categorias diferentes."],
              ["Reprodução", "Compare qualidades e decodificadores; tela preta com som é um sintoma diferente de buffering."],
              ["Horário real", "Assista quando pretende usar, com a rede da casa em uso normal."],
              ["Segunda tela", "Abra o segundo aparelho e confirme o uso simultâneo antes de assinar."],
            ].map(([title, text]) => (
              <li key={title} className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <strong className="font-display">{title}</strong>
                <span className="leading-relaxed text-muted-foreground">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
