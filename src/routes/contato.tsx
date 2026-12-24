import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_PHONE, formatPhone } from "@/lib/whatsapp";

const TITLE = "Contato Quick Player — Fale conosco no WhatsApp";
const DESCRIPTION =
  "Fale pelo WhatsApp sobre teste de 4 horas, planos com 2 telas, instalação, código de acesso, lista, EPG e erros de reprodução.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        url: `${SITE_URL}/contato`,
        mainEntity: {
          "@type": "Organization",
          name: "Quick Player",
          contactPoint: {
            "@type": "ContactPoint",
            telephone: `+${WHATSAPP_PHONE}`,
            contactType: "customer support",
            availableLanguage: ["Portuguese"],
            areaServed: "BR",
          },
        },
      }),
    }],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Contato"
          title={<>Fale com a <span className="gradient-text">equipe Quick Player</span></>}
          description="Escolha o assunto e, no suporte, envie modelo do aparelho, sistema e a mensagem de erro."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            { icon: MessageCircle, t: "Assinatura e Teste", d: "Quer contratar ou experimentar antes? Peça seu teste pelo WhatsApp.", k: "Assinatura Quick Player" },
            { icon: Clock, t: "Renovação", d: "Próximo do vencimento? Confira vencimento, prazo e condições antes de renovar.", k: "Renovação Quick Player" },
            { icon: Shield, t: "Suporte Técnico", d: "Envie modelo, sistema, foto do erro e o que já tentou.", k: "Suporte Quick Player" },
          ].map(({ icon: Icon, t, d, k }) => (
            <article key={t} className="glass-card rounded-2xl p-7 flex flex-col">
              <div className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold">{t}</h2>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{d}</p>
              <div className="mt-5"><WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" /></div>
            </article>
          ))}
        </div>

        <div className="mt-14 glass-card rounded-2xl p-10 text-center">
          <p className="text-sm text-muted-foreground">Atendimento pelo WhatsApp</p>
          <p className="mt-2 font-display text-2xl font-bold">WhatsApp: {formatPhone(WHATSAPP_PHONE)}</p>
        </div>
      </section>
    </div>
  );
}
