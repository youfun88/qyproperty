import PageShell, { PageHero } from "@/components/PageShell";
import JsonLd, { servicesLd } from "@/components/JsonLd";
import Services from "@/components/Services";
import TrustPillars from "@/components/TrustPillars";
import Process from "@/components/Process";
import PricingTiers from "@/components/PricingTiers";
import FinalCTA from "@/components/FinalCTA";
import { PageFAQ } from "@/components/FAQ";
import { servicesFaqs } from "@/content/pageFaqs";
import { href, type Lang } from "@/lib/site";

export default function ServicesView({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  return (
    <PageShell lang={lang} page="services">
      <JsonLd data={servicesLd(lang)} />
      <PageHero
        lang={lang}
        page="services"
        title={zh ? "跨境房地產投資顧問服務" : "Cross-Border Real Estate Advisory Services"}
        intro={
          zh
            ? "從投資策略、精選房源、購置過戶、增值翻修到物業管理，為投資聖地牙哥住宅的台灣家庭提供一站式服務。"
            : "End-to-end support for Taiwanese families investing in San Diego residential property: investment strategy, property sourcing, acquisition, renovation and property management."
        }
      />
      <Services
        lang={lang}
        title={zh ? "QY Property 提供哪些服務？" : "What services does QY Property offer?"}
        subtitle="核心服務範圍"
      />
      <TrustPillars lang={lang} title={zh ? "為什麼選擇 QY Property？" : "Why work with QY Property?"} />
      <Process lang={lang} title={zh ? "投資流程如何進行？" : "How does the investment process work?"} />
      <section className="px-6 md:px-16 pb-16 bg-surface">
        <div className="max-w-3xl mx-auto bg-surface-container-low rounded-xl p-6 md:p-8">
          <h2 className="text-lg font-bold text-primary mb-2">{zh ? "延伸閱讀" : "Further reading"}</h2>
          <a href={href(lang, "buyFromTaiwan")} className="text-secondary font-semibold underline">
            {zh
              ? "人在台灣，怎麼遠端買聖地牙哥的房子？流程與分工"
              : "Buying a San Diego home from Taiwan: steps and who does what"}
          </a>
        </div>
      </section>
      <PricingTiers lang={lang} title={zh ? "哪一種方案適合您？" : "Which investment tier fits you?"} />
      <PageFAQ lang={lang} items={servicesFaqs} />
      <FinalCTA lang={lang} />
    </PageShell>
  );
}
