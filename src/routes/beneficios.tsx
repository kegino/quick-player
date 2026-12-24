import { createFileRoute } from "@tanstack/react-router";
import { Zap, ShieldCheck, Tv, Film, Trophy, Headphones, Wifi, MonitorPlay, Globe, Sparkles } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "O que conferir no Quick Player antes de assinar";
const DESCRIPTION =
  "Veja o que conferir no Quick Player: planos com 2 telas, teste de 4 horas, instalação, código de acesso, EPG e suporte pelo WhatsApp.";

const BENEFITS = [
  { icon: Zap, t: "Teste antes de assinar", d: "Use 4 horas para conferir instalação, lista, EPG e estabilidade na sua internet." },
  { icon: Tv, t: "Canais, filmes e séries", d: "Confira no teste quais canais e títulos estão disponíveis para o seu aparelho." },
  { icon: Film, t: "Filmes e séries", d: "Opções dubladas e legendadas conforme o título disponível." },
  { icon: Trophy, t: "Esportes ao vivo", d: "Acompanhe a programação esportiva disponível e teste em horário de jogo." },
  { icon: MonitorPlay, t: "Aparelhos compatíveis", d: "Smart TV, Android, iOS, Fire Stick, TV Box e PC, conforme o aplicativo indicado." },
  { icon: Globe, t: "Formato de acesso", d: "Confirme se o aplicativo indicado usa código, Xtream Codes ou M3U e se o EPG atualiza." },
  { icon: Wifi, t: "Confira sua rede", d: "Cabo ou Wi-Fi 5 GHz e internet estável ajudam em canais ao vivo e 4K." },
  { icon: ShieldCheck, t: "Condições claras", d: "Confira preço, prazo, telas e forma de pagamento no checkout antes de concluir." },
  { icon: Headphones, t: "Suporte pelo WhatsApp", d: "Envie modelo do aparelho, sistema e foto do erro para facilitar o diagnóstico." },
];

export const Route = createFileRoute("/beneficios")({
  head: () => pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Benefícios Quick Player"
          title={<>Checklist antes de <span className="gradient-text">assinar</span></>}
          description="Use o teste de 4 horas para conferir instalação, acesso, lista, EPG, áudio, segunda tela e reprodução na sua rede."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article key={t} className="glass-card rounded-2xl p-6 hover:-translate-y-1 transition-all hover:border-primary/30">
              <div className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold">{t}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 glass-card rounded-2xl p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" aria-hidden="true" />
          <div className="relative">
            <Sparkles className="mx-auto size-8 text-accent" aria-hidden="true" />
            <h2 className="mt-4 font-display text-3xl font-bold">Faça a conferência no seu aparelho</h2>
            <p className="mt-3 text-muted-foreground">Teste de 4 horas, sem cartão, solicitado pelo WhatsApp.</p>
            <div className="mt-6"><WhatsAppButton keyword="Teste Quick Player" label="Solicitar Teste Grátis" variant="whatsapp" size="lg" /></div>
          </div>
        </div>
      </section>
    </div>
  );
}
