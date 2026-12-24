import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_PHONE, formatPhone } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — Quick Player";
const DESCRIPTION = "Política de Privacidade do Quick Player: como tratamos seus dados pessoais, conforme a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]} />
      </div>
      <article className="container-page pb-20 prose-content mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">Política de Privacidade</h1>
        <p className="mt-4 text-sm text-muted-foreground">Última atualização: 24 de dezembro de 2026</p>

        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">1. Informações que coletamos</h2>
            <p className="mt-2">Para atendimento, teste e assinatura, podem ser tratados nome, contato, dados do aparelho informados por você e confirmações de pagamento. Não envie senha de outros serviços pelo WhatsApp.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">2. Uso das informações</h2>
            <p className="mt-2">Seus dados servem apenas para ativação, renovação, suporte técnico e avisos sobre o funcionamento do Quick Player. Não comercializamos nem repassamos informações a terceiros para publicidade.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">3. Cookies</h2>
            <p className="mt-2">O site pode usar recursos técnicos e de medição para funcionamento e análise de acesso. Cookies e identificadores podem ser controlados nas configurações do navegador.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">4. Seus direitos (LGPD)</h2>
            <p className="mt-2">Nos termos da LGPD, você pode pedir acesso, correção ou anonimização/exclusão de dados a qualquer momento — basta solicitar pelo canal de atendimento no WhatsApp.</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground">5. Contato</h2>
            <p className="mt-2">Em caso de dúvidas sobre este documento, fale pelo WhatsApp {formatPhone(WHATSAPP_PHONE)}.</p>
          </section>
        </div>
      </article>
    </div>
  );
}
