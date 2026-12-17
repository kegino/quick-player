import { createFileRoute, Link } from "@tanstack/react-router";
import { Zap, ShieldCheck, Tv, Film, Trophy, Headphones, Sparkles, ArrowRight } from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "Quick Player — Troca de Canal Instantânea em 4K";
const DESCRIPTION =
  "Quick Player é o player feito para zapear: canal abre em segundos, sem tela preta entre um e outro. 30.000+ canais em 4K e teste grátis de 4h.";

const BENEFITS = [
  { icon: Zap, title: "Zapping sem espera", desc: "Aperte o botão e o próximo canal já entra com imagem, sem aqueles segundos de tela preta." },
  { icon: Tv, title: "Abertura em segundos", desc: "Do clique no ícone ao primeiro canal em instantes, mesmo em TV Box mais simples." },
  { icon: Film, title: "Busca que responde rápido", desc: "Digite duas letras e o filme aparece: nada de rolar catálogo por minutos procurando." },
  { icon: Trophy, title: "Dois jogos ao mesmo tempo", desc: "Alterne entre partidas no intervalo e volte a tempo do lance, sem perder o ritmo." },
  { icon: ShieldCheck, title: "Retoma onde parou", desc: "Fechou no meio do episódio? Ao abrir de novo, a reprodução continua do mesmo ponto." },
  { icon: Headphones, title: "Leve no aparelho", desc: "Interface enxuta que não pesa na memória da TV e mantém o controle respondendo na hora." },
];

const STEPS = [
  { n: "01", title: "Peça o acesso", desc: "Chame no WhatsApp e receba o teste de 4h para medir a velocidade você mesmo." },
  { n: "02", title: "Abra e zapeie", desc: "Entre no player e passe pelos canais: sinta a troca rápida já nos primeiros minutos." },
  { n: "03", title: "Assine sem sair da tela", desc: "Gostou da agilidade? Escolha o período e continue assistindo sem reconfigurar nada." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp"
        }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: "Quick Player — IPTV Premium",
            category: "Streaming IPTV",
            brand: { "@type": "Brand", name: "Quick Player" },
            description: DESCRIPTION,
            image: `${SITE_URL}/og-image.webp`,
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "BRL",
              lowPrice: "35",
              highPrice: "300",
              offerCount: PLANS.length,
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
              offers: PLANS.map((p) => ({
                "@type": "Offer",
                name: `Quick Player ${p.name}`,
                price: p.price.replace(/[^\d]/g, ""),
                priceCurrency: "BRL",
                url: `${SITE_URL}/planos`,
                availability: "https://schema.org/InStock"
        }))
        }
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Últimos artigos do blog Quick Player",
          itemListElement: POSTS.slice(0, 6).map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title
        }))
        })
        },
    ]
        }),
  component: Index
        });

function Index() {
  return (
    <>
      <Hero />

      {/* Benefits */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Velocidade em tudo"
            title={<>Feito para quem <span className="gradient-text">não espera</span></>}
            description="Canal que abre rápido, busca que responde e controle que obedece: o Quick Player corta cada segundo de espera."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="glass-card rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-primary/30">
                <div className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="planos" className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Assinatura rápida"
            title="Mesma velocidade, você escolhe o prazo"
            description="Mensal por R$35 ou anual por R$300, sempre com 2 telas e a grade inteira em 4K liberada."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => <PlanCard key={p.id} plan={p} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/planos" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              Ver prazos e valores <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Comece em minutos"
            title="Três passos e já está zapeando"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="relative glass-card rounded-2xl p-7">
                <span className="font-display text-4xl font-bold gradient-text">{s.n}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <div className="glass-card rounded-3xl overflow-hidden relative p-10 sm:p-16 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" aria-hidden="true" />
            <div className="relative">
              <Sparkles className="mx-auto size-8 text-accent" aria-hidden="true" />
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">
                Cronometre você mesmo: <span className="gradient-text">4h grátis</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Abra o Quick Player, troque de canal dez vezes seguidas e compare com o player que você usa hoje.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton keyword="Teste Grátis Quick Player" label="Testar a velocidade grátis" variant="whatsapp" size="lg" />
                <WhatsAppButton href={CHECKOUT_URL} keyword="Assinatura Quick Player" label="Assinar e zapear" variant="primary" size="lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Antes de zapear"
            title="Dúvidas sobre velocidade e acesso"
          />
          <div className="mt-14">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Sua pergunta ficou de fora?{" "}
              <Link to="/faq" className="text-primary hover:underline">Abrir o FAQ inteiro</Link> ou{" "}
              <Link to="/contato" className="text-primary hover:underline">pergunte no WhatsApp</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
