import Link from "next/link";
import { localizedPath } from "../lib/site";
import { StructuredData, breadcrumbJsonLd } from "./StructuredData";

const rows = [
  ["Pricing model", "Company-based pricing with included users", "Per user / plan"],
  ["Arabic and French UI", "Yes", "Check"],
  ["Field service and repair orders", "Included in ERP source", "Check"],
  ["POS", "Olympus and Elysium", "Check"],
  ["On-premise option", "Contact us", "Check"],
  ["AI agents with approval", "Designed around approval", "Check"]
];

const localizedRows = {
  ar: [
    ["نموذج التسعير", "تسعير حسب الشركة مع مستخدمين مشمولين", "لكل مستخدم / خطة"],
    ["واجهة بالعربية والفرنسية", "نعم", "تحقق"],
    ["الخدمة الميدانية وأوامر الإصلاح", "مضمنة في مصدر ERP", "تحقق"],
    ["نقاط البيع", "Olympus و Elysium", "تحقق"],
    ["خيار النشر المحلي", "تواصل معنا", "تحقق"],
    ["وكلاء ذكاء اصطناعي مع موافقة", "مصمم حول الموافقة", "تحقق"]
  ],
  fr: [
    ["Modèle tarifaire", "Tarification par entreprise avec utilisateurs inclus", "Par utilisateur / offre"],
    ["Interface arabe et française", "Oui", "Vérifier"],
    ["Service terrain et ordres de réparation", "Inclus dans le code ERP", "Vérifier"],
    ["Caisse", "Olympus et Elysium", "Vérifier"],
    ["Option sur site", "Contactez-nous", "Vérifier"],
    ["Agents IA avec validation", "Conçu autour de la validation", "Vérifier"]
  ]
} as const;

const sourceLinks = {
  odoo: "https://www.odoo.com/pricing"
};

export function ComparePage({ locale }: { locale: string }) {
  const copy = locale === "ar" ? { eyebrow: "مقارنة", title: "بديل Odoo في لبنان والخليج.", lead: "قارن نموذج التسعير والمنتج، لا عدد الميزات فقط. نذكر فقط حقائق Helixium التي يؤكدها مصدر ERP؛ أما خانات تحقق فتحتاج إلى مراجعة السوق والإصدار الحالي.", matters: "ما يهم", helixium: "Helixium ERP", summaryTitle: "Helixium في لمحة", summary: ["تسعير حسب الشركة مع مستخدمين مشمولين.", "واجهة ERP بالإنجليزية والعربية والفرنسية.", "الخدمة الميدانية وأوامر الإصلاح ضمن ERP."], note: "تعني «تحقق» أن السوق أو الإصدار أو الإعداد يحتاج إلى تأكيد. لا تعني أن المنافس يفتقد القدرة.", scrollHint: "مرر أفقياً للمقارنة", sources: "المصدر", sourceTitle: "حقائق من كود المنتج", competitorTitle: "تحقق قبل الانتقال", cta: "شاهد كيف سيبدو عملك في Helixium.", demo: "احجز عرضاً", pricing: "شاهد الأسعار", sourceHelixium: "واجهة ERP المترجمة، ومسارات أوامر العمل والإصلاح، ومصفوفة الحزم والأسعار المنشورة.", sourceCompetitors: "O1: صفحات أسعار وميزات Odoo." } : locale === "fr" ? { eyebrow: "Comparer", title: "Une alternative à Odoo au Liban et dans le Golfe.", lead: "Comparez le modèle tarifaire et le produit, pas seulement le nombre de fonctionnalités. Nous indiquons uniquement les faits Helixium vérifiés dans le code ERP; les cellules « Vérifier » demandent une confirmation selon le marché et l'édition.", matters: "Ce qui compte", helixium: "Helixium ERP", summaryTitle: "Helixium en bref", summary: ["Tarification par entreprise avec utilisateurs inclus.", "Interface ERP en anglais, arabe et français.", "Service terrain et ordres de réparation dans l'ERP."], note: "« Vérifier » signifie que le marché, l'édition ou la configuration doit être confirmé. Cela ne signifie pas que le concurrent ne possède pas la capacité.", scrollHint: "Faites défiler horizontalement pour comparer", sources: "Référence", sourceTitle: "Faits issus du produit", competitorTitle: "Vérifier avant de changer", cta: "Voyez votre travail dans Helixium.", demo: "Réserver une démo", pricing: "Voir les tarifs", sourceHelixium: "Interface ERP localisée, parcours d'ordres de travail et de réparation, et matrice publiée des offres et tarifs.", sourceCompetitors: "O1 : pages de prix et fonctionnalités Odoo." } : { eyebrow: "Compare", title: "An Odoo alternative for Lebanon and the Gulf.", lead: "Compare the pricing and product model, not just the feature count. We only state Helixium facts verified in the ERP source; the Odoo comparison is the only competitor comparison backed by a cited published price.", matters: "What matters", helixium: "Helixium ERP", summaryTitle: "Helixium at a glance", summary: ["Company-based pricing with included users.", "ERP interface in English, Arabic, and French.", "Field service and repair orders inside the ERP."], note: "Check means the current Odoo market, edition, or configuration needs confirmation. It is not a claim that Odoo lacks the capability.", scrollHint: "Swipe horizontally to compare", sources: "Source", sourceTitle: "Facts from the product", competitorTitle: "Verify before switching", cta: "See how your work would look in Helixium.", demo: "Book a demo", pricing: "See pricing", sourceHelixium: "Localized ERP interface, work-order and repair-order workflows, and the published bundle and pricing matrix.", sourceCompetitors: "O1: Odoo pricing and feature pages." };
  const tableRows = locale === "ar" ? localizedRows.ar : locale === "fr" ? localizedRows.fr : rows;
  return <><StructuredData data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Compare", path: "/compare/" }], locale)} /><section className="page-hero"><div className="shell"><span className="eyebrow">{copy.eyebrow}</span><h1>{copy.title}</h1><p>{copy.lead}</p></div></section><section className="section-tight"><div className="shell"><div className="compare-summary surface-card"><span className="card-kicker">{copy.helixium}</span><h2>{copy.summaryTitle}</h2><ul>{copy.summary.map((item) => <li key={item}>{item}</li>)}</ul></div><p className="compare-scroll-hint">{copy.scrollHint}</p><div className="compare-wrap"><table className="compare-table"><thead><tr><th>{copy.matters}</th><th>{copy.helixium}</th><th>Odoo <sup><a href={sourceLinks.odoo}>[O1]</a></sup></th></tr></thead><tbody>{tableRows.map(([label, helixium, odoo]) => <tr key={label}><th scope="row">{label}</th><td>{helixium}</td><td>{odoo}<sup><a href={sourceLinks.odoo}>[O1]</a></sup></td></tr>)}</tbody></table></div><p className="compare-note">{copy.note}</p></div></section><section className="section"><div className="shell source-grid"><article className="surface-card"><span className="card-kicker">Helixium</span><h2>{copy.sourceTitle}</h2><p>{copy.sourceHelixium}</p></article><article className="surface-card"><span className="card-kicker">{copy.sources}</span><h2>{copy.competitorTitle}</h2><p>{copy.sourceCompetitors}</p></article></div></section><section className="cta"><span className="eyebrow">{copy.sources}</span><h2>{copy.cta}</h2><div className="hero-actions"><Link className="button button-primary" href={localizedPath(locale, "/contact/")}>{copy.demo} →</Link><Link className="button button-secondary" href={localizedPath(locale, "/plans/")}>{copy.pricing}</Link></div></section></>;
}
