import { createFileRoute, Link } from "@tanstack/react-router";
import { KeyRound, ListX, CalendarClock, MonitorX, Wifi, ArrowRight, ClipboardCheck } from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import heroBg from "@/assets/blog/smart-tv.webp";

const TITLE = "Quick Player — 2 Telas, Código de Acesso e Teste de 4 Horas";
const DESCRIPTION =
  "Quick Player com mais de 35 mil canais e conteúdos, feito para assistir sem travar, dependendo da internet e do aparelho. Planos de 2 telas e teste de 4 horas.";

const DIAGNOSTICS = [
  { icon: KeyRound, title: "Código recusado", desc: "Confira servidor, usuário, senha, espaços invisíveis e validade antes de apagar o aplicativo.", slug: "o-que-e-quick-player-iptv", label: "Conferir dados de acesso" },
  { icon: ListX, title: "Lista vazia ou incompleta", desc: "Atualize a lista, libere espaço, limpe o cache e compare M3U com Xtream Codes.", slug: "m3u-vs-xtream-codes-no-quick-player", label: "Entender M3U e Xtream" },
  { icon: CalendarClock, title: "EPG vazio ou atrasado", desc: "Ajuste data, hora e fuso do aparelho, force a atualização do guia e reinicie o player.", slug: "como-configurar-quick-player-smart-tv", label: "Revisar a configuração da TV" },
  { icon: MonitorX, title: "Tela preta com som", desc: "Alterne o decodificador, baixe a qualidade e teste outro canal para separar codec de rede.", slug: "iptv-travando-como-resolver-no-quick-player", label: "Diagnosticar reprodução" },
  { icon: Wifi, title: "Trava em horário de jogo", desc: "Meça estabilidade, perda de pacotes e uso simultâneo da rede, não só a velocidade contratada.", slug: "requisitos-internet-iptv-4k-quick-player", label: "Conferir a rede" },
  { icon: ClipboardCheck, title: "Antes de assinar", desc: "Use as 4 horas no aparelho e no horário reais: instalação, código, lista, EPG, áudio e 2 telas.", slug: "como-fazer-teste-gratis-quick-player", label: "Seguir o protocolo de teste" },
];

const TEST_PROTOCOL = [
  ["Primeiros 15 min", "Instale o aplicativo indicado e entre com servidor, usuário e senha. Anote qualquer erro exatamente como aparece."],
  ["Até 1 hora", "Atualize lista e EPG, abra canais de categorias diferentes e confira áudio, legenda e favoritos."],
  ["Horário de uso real", "Assista no horário em que pretende usar, com os outros aparelhos da casa ligados."],
  ["Segunda tela", "Abra o segundo aparelho e confirme se as 2 telas funcionam ao mesmo tempo na sua rede."],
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
            "@type": "Service",
            name: "Planos Quick Player com 2 telas",
            serviceType: "Acesso a serviço de streaming",
            provider: { "@type": "Organization", name: "Quick Player", url: SITE_URL },
            areaServed: "BR",
            description: DESCRIPTION,
            image: `${SITE_URL}/og-image.webp`,
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "BRL",
              lowPrice: "35",
              highPrice: "300",
              offerCount: PLANS.length,
              url: `${SITE_URL}/planos`,
              offers: PLANS.map((p) => ({
                "@type": "Offer",
                name: `Quick Player ${p.name}`,
                price: p.price.replace(/[^\d]/g, ""),
                priceCurrency: "BRL",
                url: `${SITE_URL}/planos`,
        }))
        }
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

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Diagnóstico por sintoma"
            title={<>O que está acontecendo no <span className="gradient-text">seu aparelho?</span></>}
            description="Comece pelo erro que você vê. Cada caminho separa acesso, lista, guia, codec e rede sem trocar tudo de uma vez."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DIAGNOSTICS.map(({ icon: Icon, title, desc, slug, label }) => (
              <article key={title} className="glass-card rounded-2xl p-6">
                <div className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-lg font-semibold">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                <Link to="/blog/$slug" params={{ slug }} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                  {label} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 py-20 sm:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Protocolo das 4 horas</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Teste como você realmente assiste</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Um teste curto em horário vazio diz pouco. Use o período para reproduzir sua rotina e só assine se código, lista, EPG, áudio e segunda tela passarem no seu aparelho.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton keyword="Teste Grátis Quick Player" label="Pedir teste de 4 horas" variant="whatsapp" size="lg" />
              <Link to="/teste" className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 px-6 py-3.5 font-semibold hover:bg-white/5">
                Ver o roteiro completo <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ol className="divide-y divide-white/10 border-y border-white/10">
            {TEST_PROTOCOL.map(([when, what]) => (
              <li key={when} className="grid gap-2 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <strong className="font-display">{when}</strong>
                <span className="leading-relaxed text-muted-foreground">{what}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="planos" className="border-t border-white/5 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Prazos e valores"
            title="Quatro prazos, sempre com 2 telas"
            description="Mensal por R$35, trimestral por R$100, semestral por R$170 ou anual por R$300. Confira as condições finais no checkout."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => <PlanCard key={p.id} plan={p} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/planos" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              Comparar prazos e valores <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Acesso e instalação"
            title="Dúvidas sobre código, lista e acesso"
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
