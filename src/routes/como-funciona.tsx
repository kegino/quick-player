import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "Como funciona o acesso ao Quick Player";
const DESCRIPTION =
  "Entenda os dados de acesso, a instalação no aparelho compatível, a atualização de lista e EPG e o que conferir no teste de 4 horas.";

const STEPS = [
  { n: "01", t: "Compare os prazos", d: "Compare mensal, trimestral, semestral e anual. Todos os prazos anunciados incluem 2 telas." },
  { n: "02", t: "Fale conosco no WhatsApp", d: "Peça primeiro o teste de 4 horas ou siga para o checkout e confira as condições finais." },
  { n: "03", t: "Receba seus dados de acesso", d: "Guarde servidor/URL, usuário e senha exatamente como recebidos, sem espaços no início ou no fim." },
  { n: "04", t: "Instale o app compatível", d: "Instale somente o aplicativo indicado para o modelo e sistema do seu aparelho." },
  { n: "05", t: "Ative sua lista", d: "Entre com os dados, atualize lista e EPG e abra canais de categorias diferentes." },
  { n: "06", t: "Se falhar, envie o diagnóstico", d: "Se algo falhar, envie modelo do aparelho, sistema e a mensagem de erro pelo WhatsApp." },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Como Funciona"
          title={<>Do teste à <span className="gradient-text">segunda tela</span></>}
          description="Do pedido do teste à conferência da segunda tela, sem presumir que todo aparelho usa o mesmo aplicativo."
        />
        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="glass-card rounded-2xl p-7">
              <span className="font-display text-4xl font-bold gradient-text">{s.n}</span>
              <h2 className="mt-3 font-display text-xl font-semibold">{s.t}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 text-center">
          <WhatsAppButton keyword="Ativação Quick Player" label="Começar agora" variant="whatsapp" size="lg" />
        </div>
      </section>
    </div>
  );
}
