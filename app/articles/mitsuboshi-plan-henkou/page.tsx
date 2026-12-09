import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "三ツ星ファームのコース変更（プラン・食数の変更）の手順｜手数料がかかる組み合わせと締切を公式FAQで確認【2026年12月】";
const ARTICLE_DESCRIPTION =
  "三ツ星ファームの定期便でプランや食数（7・14・21食）を変える手順を公式FAQで確認しました。よりどりプランからの変更は「停止して新しいプランを追加」、長期継続応援・冷凍庫プレゼントプラン中は電話・メールでの連絡が必要です。解約手数料がかかる組み合わせと、差額を当サイトで計算しました（2026年12月10日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/mitsuboshi-plan-henkou/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "三ツ星ファーム コース変更, 三ツ星ファーム プラン変更, 三ツ星ファーム 食数変更, 三ツ星ファーム 長期継続応援プラン 変更, 三ツ星ファーム 冷凍庫プレゼントプラン 変更, 三ツ星ファーム お届け周期 変更",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-10T00:00:00+09:00",
    modifiedTime: "2026-12-10T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "三ツ星ファームのコース（プラン）はマイページで変えられますか？", answer: "よりどりプランなら、いまの定期便を停止してから、マイページの「プラン追加」で新しいプラン・食数を選ぶ形で変えられます。長期継続応援プラン・冷凍庫プレゼントプランで約束の回数に届いていない場合は、マイページでは変えられず、変更締切日までに電話かメールで連絡します（公式FAQ・2026年12月10日確認）。" },
  { question: "食数を14食から21食に変えると手数料はかかりますか？", answer: "長期継続応援プラン・冷凍庫プレゼントプランの中で14食と21食を入れ替える場合、解約手数料はかからず、受け取り回数も引き継がれます。手続きはお客様センターへの連絡で行います。" },
  { question: "冷凍庫プレゼントプランから通常のプランに戻せますか？", answer: "戻せますが、解約手数料がかかります。冷凍庫プレゼントプランの途中解約は16,500円（税込）で、冷凍庫を買い取る形です。長期継続応援プランからよりどりプランへの変更も解約手数料7,700円（税込）がかかります。" },
  { question: "プランを変えるといつから反映されますか？", answer: "新しいプランは新しい定期便として注文され、最初の注文は「初回」扱いになります。初回分はマイページから内容変更・キャンセルができないため、申し込む前に食数・メニュー・お届け日を確認してください。お届け周期だけを変える場合は、次々回のお届けから反映されます。" },
  { question: "7食プランで長期継続応援プランに変えられますか？", answer: "長期継続応援プラン・冷凍庫プレゼントプランは14食・21食のプランで、7食はありません（公式の各プランのページ・2026年12月10日確認）。" },
];

const sections = [
  { id: "answer", label: "コース変更でできること・できないこと" },
  { id: "plans", label: "変更先になるプランと料金" },
  { id: "yoridori", label: "よりどりプランから変更する手順" },
  { id: "toku", label: "長期継続応援・冷凍庫プレゼントプランの変更条件" },
  { id: "sagaku", label: "よりどりプランとの差額（当サイト計算）" },
  { id: "other", label: "周期・お届け日・メニューの変更" },
  { id: "chuui", label: "変更前に確認したい点" },
  { id: "faq", label: "よくある質問（FAQ）" },
  { id: "summary", label: "まとめ" },
];

function Breadcrumbs() {
  return (
    <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/" className="hover:text-accent transition-colors">ホーム</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <Link href="/articles/#kuchikomi" className="text-foreground/70 hover:text-accent transition-colors">口コミ・評判</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <span className="text-foreground">三ツ星ファームのコース変更</span>
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  return (
    <nav aria-label="目次" className="bg-cream border border-warm-border rounded-xl p-5 mb-10">
      <p className="font-bold text-sm mb-3">この記事の目次</p>
      <ol className="space-y-1.5 text-sm">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="text-accent hover:text-accent-dark transition-colors">
              {i + 1}. {s.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function ComparisonTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="table-wrapper mb-6">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-accent/10">
            {headers.map((h) => (
              <th key={h} className="border border-warm-border px-3 py-2 text-left font-bold text-foreground whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 1 ? "bg-cream/50" : ""}>
              {row.map((cell, j) => (
                <td key={j} className={`border border-warm-border px-3 py-2 ${j === 0 ? "font-medium whitespace-nowrap" : ""}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FAQ({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="border border-warm-border rounded-lg mb-3 group">
      <summary className="flex items-center justify-between p-4 font-medium text-sm hover:bg-cream/50 transition-colors">
        <span>{question}</span>
        <span className="faq-arrow text-warm-gray ml-2">&#9660;</span>
      </summary>
      <div className="px-4 pb-4 text-sm text-foreground/80 leading-relaxed">{answer}</div>
    </details>
  );
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-xl md:text-2xl font-bold mt-12 mb-6 pb-2 border-b-2 border-accent/30 scroll-mt-20">{children}</h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent">{children}</h3>;
}



export default function MitsuboshiPlanHenkouPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-10T00:00:00+09:00",
    dateModified: "2026-12-10T00:00:00+09:00",
    author: { "@type": "Organization", name: "宅食・栄養食編集部" },
    publisher: { "@type": "Organization", name: "宅食びより", url: "https://takushoku-biyori.com" },
    mainEntityOfPage: { "@type": "WebPage", "@id": ARTICLE_URL },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://takushoku-biyori.com/" },
      { "@type": "ListItem", position: 2, name: "口コミ・評判" },
      { "@type": "ListItem", position: 3, name: "三ツ星ファームのコース変更" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <Breadcrumbs />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">口コミ・評判</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-12-10">公開: 2026年12月10日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクはすべて三ツ星ファームの公式サイト・公式FAQで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            三ツ星ファームでは、定期便の「プラン」（よりどりプラン・長期継続応援プラン・冷凍庫プレゼントプラン）と「食数」（7食・14食・21食）を途中で変えられます。ただし公式FAQでは、プランの変更は<strong>いまのプランを停止して、新しいプランを契約し直す形</strong>と案内されており、契約中のプランによって手続きの窓口や手数料が変わります。
          </p>
          <p className="mb-3">
            この記事では、2026年12月10日に公式よくある質問・料金ページ・各プランのページを確認し、変更の手順と、解約手数料がかかる組み合わせを整理しました。1食あたりと差額は当サイトの計算です。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">三ツ星ファームのコース変更の要点</p>
          <p className="text-sm leading-relaxed mb-4">よりどりプランを使っている場合は、いまの定期便を停止してから、マイページの「プラン追加」で新しいプラン・食数を選びます。長期継続応援プラン・冷凍庫プレゼントプランで約束の回数に届いていない場合は、マイページからは変えられず、変更締切日までにお客様センターへ電話かメールで連絡します。同じプランのまま14食と21食を入れ替える場合は手数料がかからず、受け取り回数も引き継がれます。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 手数料なしで変えられる</p>
              <ul className="space-y-1 list-disc list-inside"><li>よりどりプランから長期継続応援・冷凍庫プレゼントプランへの変更</li><li>長期継続応援プランから冷凍庫プレゼントプランへの変更（回数はリセット）</li><li>同じお得なプランの中での14食⇔21食の変更（回数は引き継ぎ）</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>冷凍庫プレゼント・長期継続応援からよりどりへ戻すと解約手数料がかかる</li><li>プラン変更後の最初の注文は「初回」扱いで、変更・キャンセルできない</li><li>お届け周期の変更は次々回のお届けから反映</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">コース変更でできること・できないこと</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">三ツ星ファームで「コース変更」と呼ばれる手続きは、公式FAQでは「プラン変更」と「食数変更」に分かれています。どちらも、いま契約しているプランの種類と受け取り回数で手続きの方法が決まります。</p>
        <ComparisonTable
          headers={["いまのプラン", "変更の方法（公式FAQ）", "窓口"]}
          rows={[
            ["よりどりプラン", "いまの定期プランを停止し、希望のプランを追加する", "マイページ（アプリ・Web）。停止はアプリ・公式LINE・電話"],
            ["長期継続応援プラン・冷凍庫プレゼントプラン（約束の回数に届いていない）", "マイページからはプラン・食数の変更ができない", "変更締切日までにお客様センターへ電話・メール"],
            ["その他のプラン", "プランによって案内が異なる", "変更締切日までにお客様センターへ連絡"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://faq.mitsuboshifarm.jp/%E3%83%97%E3%83%A9%E3%83%B3%E5%A4%89%E6%9B%B4%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-6706a8e37f842e001d370e68" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式FAQ「プラン変更について」</a>・<a href="https://faq.mitsuboshifarm.jp/%E3%81%8A%E5%BE%97%E3%81%AA%E3%83%97%E3%83%A9%E3%83%B3%E3%81%AB%E5%A4%89%E6%9B%B4%E3%81%99%E3%82%8B%E9%9A%9B%E3%81%AE%E5%88%A9%E7%94%A8%E6%9D%A1%E4%BB%B6%E3%81%AF%E3%81%A9%E3%81%86%E3%81%AA%E3%82%8A%E3%81%BE%E3%81%99%E3%81%8B%EF%BC%9F-67d7b1c5271e04706430a18f" target="_blank" rel="noopener noreferrer" className="text-accent underline">「お得なプランに変更する際の利用条件はどうなりますか？」</a>（2026年12月10日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">いまのプラン（契約食数・お届け周期・支払い方法）は、アプリなら下のメニューの「お届け」→「あなたの設定」の「設定を変更」、Webならトップページの「マイページへ」→「お届け設定の確認・変更」で確認できます（<a href="https://faq.mitsuboshifarm.jp/%E8%87%AA%E5%88%86%E3%81%AE%E3%83%97%E3%83%A9%E3%83%B3%E3%82%92%E7%A2%BA%E8%AA%8D%E3%81%97%E3%81%9F%E3%81%84-69a032270c45b44751d4926b" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式FAQ「自分のプランを確認したい」</a>）。</p>
        <SectionHeading id="plans">変更先になるプランと料金</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">変更先として選べる主なプランは次の3つです。長期継続応援プランと冷凍庫プレゼントプランは14食・21食だけで、7食はありません。2つのお得なプランの商品代金は同じ金額です。</p>
        <ComparisonTable
          headers={["プラン", "食数", "各回の商品代金（税込）", "1食あたり（当サイト計算）", "回数の条件", "送料（北海道・沖縄以外）"]}
          rows={[
            ["よりどりプラン（通常の定期便）", "7食・14食・21食", "6,485円／11,458円／14,918円", "約926円／約818円／約710円", "なし（停止・解約に手数料なし）", "14食・21食は初回のみ無料、7食と2回目以降は990円"],
            ["長期継続応援プラン", "14食・21食", "9,946円／12,650円", "約710円／約602円", "合計6回の受け取り（途中解約は7,700円）", "初回から990円"],
            ["冷凍庫プレゼントプラン", "14食・21食", "9,946円／12,650円", "約710円／約602円", "合計12回の受け取り（途中解約は16,500円）", "初回から990円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://mitsuboshifarm.jp/plans" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式「料金プラン」</a>・<a href="https://mitsuboshifarm.jp/page/longtermplan/04/" target="_blank" rel="noopener noreferrer" className="text-accent underline">長期継続応援プラン</a>・<a href="https://mitsuboshifarm.jp/page/freezer/02/" target="_blank" rel="noopener noreferrer" className="text-accent underline">冷凍庫プレゼントプラン</a>（2026年12月10日確認）。送料は990円（税込）、北海道・沖縄は2,500円（税込）。1食あたりは各回の商品代金を食数で割った当サイトの計算で、送料を含みません。</p>
        <p className="text-sm mb-6 leading-relaxed">どちらのお得なプランも、約束の回数（6回・12回）を受け取ったあとは同じ1食あたりの価格のまま続けられ、好きなときに停止できると各プランのページで案内されています。冷凍庫プレゼントプランは、12回目の商品代金の決済が済んだ時点で冷凍庫がそのまま利用者のものになります。</p>
        <SectionHeading id="yoridori">よりどりプランから変更する手順</SectionHeading>
        <SubHeading>1. いまの定期便を停止する</SubHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>アプリ（24時間）：マイページの「登録情報変更」→「プラン停止」</li><li>公式LINE（24時間）：ID連携後に「プランを停止したい」と送信</li><li>電話（0120-39-3244・9:00〜18:00・年末年始を除く）</li></ul>
        <p className="text-sm mb-6 leading-relaxed">公式LINEでは、定期プランを複数持っている方、次回のお届けが7日以内の方、お届け頻度が毎週・2週間・3週間・4週間以外の方などは停止の手続きができないと案内されています。初回購入分と、出荷が確定したお届け分は停止・キャンセルできません。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://faq.mitsuboshifarm.jp/%E5%AE%9A%E6%9C%9F%E3%83%97%E3%83%A9%E3%83%B3%E3%81%AE%E5%81%9C%E6%AD%A2%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-6706a8e37f842e001d370e77" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式FAQ「定期プランの停止について」</a>（2026年12月10日確認）</p>
        <SubHeading>2. 新しいプランを追加する</SubHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>アプリ：マイページ→「プラン追加」→「食数プラン」「お届け周期の設定」を選ぶ→メニューを選ぶ→お届け先・お届け日時・支払い方法を入力→「注文を確定する」</li><li>Web：マイページの「配送スケジュール」→右上の「プラン追加」→プランとメニューを選んで「この内容ですすむ」→お届け日時・周期・支払い・住所を入力して「申し込む」</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://faq.mitsuboshifarm.jp/%E3%83%97%E3%83%A9%E3%83%B3%E3%81%AE%E8%BF%BD%E5%8A%A0%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-6706a8e3435256001d51674f" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式FAQ「プランの追加について」</a>（2026年12月10日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">長期継続応援プラン・冷凍庫プレゼントプランへ切り替える場合は、各プランのページの手順（動画あり）で手続きします。このとき「継続する」を選ぶと、いまのよりどりプランと新しいプランの<strong>2つを契約した状態</strong>になると公式FAQが注意しています（<a href="https://faq.mitsuboshifarm.jp/%E9%95%B7%E6%9C%9F%E7%B6%99%E7%B6%9A%E5%BF%9C%E6%8F%B4%E3%83%97%E3%83%A9%E3%83%B3%E3%82%84%E5%86%B7%E5%87%8D%E5%BA%AB%E3%83%97%E3%83%AC%E3%82%BC%E3%83%B3%E3%83%88%E3%83%97%E3%83%A9%E3%83%B3%E3%81%AB%E5%A4%89%E6%9B%B4%E3%81%97%E3%81%9F%E3%81%84-697994370e196e9160724385" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式FAQ「長期継続応援プランや冷凍庫プレゼントプランに変更したい」</a>）。よりどりプランからお得なプランへの変更には、解約手数料はかかりません。</p>
        <SectionHeading id="toku">長期継続応援・冷凍庫プレゼントプランの変更条件</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">お得なプランを契約している途中でプランや食数を変える場合の扱いは、公式FAQの条件表で次のように案内されています。</p>
        <SubHeading>プランを変える場合</SubHeading>
        <ComparisonTable
          headers={["変更前", "変更後", "解約手数料", "変更後の受け取り回数"]}
          rows={[
            ["冷凍庫プレゼントプラン", "よりどりプラン", "かかる", "回数の条件はなくなる"],
            ["長期継続応援プラン", "よりどりプラン", "かかる", "回数の条件はなくなる"],
            ["冷凍庫プレゼントプラン", "長期継続応援プラン", "かかる", "リセット"],
            ["長期継続応援プラン", "冷凍庫プレゼントプラン", "かからない", "リセット"],
          ]}
        />
        <SubHeading>食数を変える場合</SubHeading>
        <ComparisonTable
          headers={["プラン", "変更", "解約手数料", "変更後の受け取り回数"]}
          rows={[
            ["冷凍庫プレゼントプラン", "14食⇔21食", "かからない", "引き継がれる"],
            ["長期継続応援プラン", "14食⇔21食", "かからない", "引き継がれる"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://faq.mitsuboshifarm.jp/%E3%81%8A%E5%BE%97%E3%81%AA%E3%83%97%E3%83%A9%E3%83%B3%E3%81%AB%E5%A4%89%E6%9B%B4%E3%81%99%E3%82%8B%E9%9A%9B%E3%81%AE%E5%88%A9%E7%94%A8%E6%9D%A1%E4%BB%B6%E3%81%AF%E3%81%A9%E3%81%86%E3%81%AA%E3%82%8A%E3%81%BE%E3%81%99%E3%81%8B%EF%BC%9F-67d7b1c5271e04706430a18f" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式FAQ「お得なプランに変更する際の利用条件はどうなりますか？」</a>の条件表（2026年12月10日確認）。表にない食数・プランもあり、その場合はお客様センターへ問い合わせるよう案内されています。途中解約の手数料は、長期継続応援プランが7,700円、冷凍庫プレゼントプランが16,500円（冷凍庫の買い取り）です（各プランのページ）。</p>
        <p className="text-sm mb-6 leading-relaxed">約束の回数に届いていない間は、食数の変更もマイページではできません。FAQは「次回出荷予定日の4日前にはご注文が確定します」としたうえで、プランや食数を変えたい場合は<strong>マイページに記載の変更締切日までに電話かメール</strong>で連絡するよう案内しています。長期継続応援プランから冷凍庫プレゼントプランへの変更も、各プランのページではお客様センターへの問い合わせ先が示されています。</p>
        <SectionHeading id="sagaku">よりどりプランとの差額（当サイト計算）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">よりどりプランからお得なプランに変えると、各回の商品代金は14食で1,512円、21食で2,268円安くなります（いずれも税込・送料別）。受け取り回数ごとの差額の合計は次のとおりです。</p>
        <ComparisonTable
          headers={["受け取り回数", "14食の差額の合計", "21食の差額の合計"]}
          rows={[
            ["1回", "1,512円", "2,268円"],
            ["3回", "4,536円", "6,804円"],
            ["5回", "7,560円", "11,340円"],
            ["6回", "9,072円", "13,608円"],
            ["12回", "18,144円", "27,216円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※公式の各回のお支払い総額（よりどりプラン 14食11,458円・21食14,918円、お得なプラン 14食9,946円・21食12,650円）から当サイトが計算しました。送料はどちらも2回目以降990円ですが、よりどりプランの14食・21食は初回送料無料、お得なプランは初回から送料がかかります。</p>
        <p className="text-sm mb-6 leading-relaxed">長期継続応援プランを14食で5回受け取って途中解約した場合、5回分の差額7,560円より解約手数料7,700円のほうが大きくなります。21食なら5回分の差額は11,340円です。途中で食数や周期を変えたくなる可能性がある方は、まず通常のよりどりプランで量と周期を決めてから切り替えると、手数料のかかる変更を避けやすくなります。</p>
        <SectionHeading id="other">周期・お届け日・メニューの変更</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">プランや食数を変えなくても、お届けの間隔・日付・メニューはマイページから変えられます。</p>
        <ComparisonTable
          headers={["変更したいこと", "方法と注意点（公式FAQ）"]}
          rows={[
            ["お届け周期", "1週間・2週間・3週間・4週間に1回から選ぶ（プランによってはほかの周期もある）。変更は次々回のお届けから反映。出荷待ちの注文があると変更できない"],
            ["次回のお届け日", "変更締切日（お届け日の7日前）まで。マイページ・アプリで延ばせるのは一度に最大2週間先まで（4週間に1回の方は受け取り日から最大42日先まで）"],
            ["メニュー", "お届け予定日の7日前まで。選んだあと「メニューを保存する」を押さないと前回と同じメニューが届く"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://faq.mitsuboshifarm.jp/%E3%81%8A%E5%B1%8A%E3%81%91%E5%91%A8%E6%9C%9F%E3%81%AE%E5%A4%89%E6%9B%B4%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-69a928be7ebb583edfae3209" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式FAQ「お届け周期の変更について」</a>・<a href="https://faq.mitsuboshifarm.jp/%E6%AC%A1%E5%9B%9E%E3%81%8A%E5%B1%8A%E3%81%91%E6%97%A5%E6%99%82%E3%81%AE%E7%A2%BA%E8%AA%8D%E3%83%BB%E5%A4%89%E6%9B%B4%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-69a016b66ecbd4643f9a1b6b" target="_blank" rel="noopener noreferrer" className="text-accent underline">「次回お届け日時の確認・変更について」</a>・<a href="https://faq.mitsuboshifarm.jp/%E3%83%A1%E3%83%8B%E3%83%A5%E3%83%BC%E3%81%AE%E5%A4%89%E6%9B%B4%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-6706a8e3435256001d516752" target="_blank" rel="noopener noreferrer" className="text-accent underline">「メニューの変更について」</a>（2026年12月10日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">冷凍庫に入りきらない、食べきれないという理由なら、食数を減らす前に周期を延ばす方法もあります。メニューの選び方は<Link href="/articles/mitsuboshi-osusume-menu/" className="text-accent underline">三ツ星ファームのおすすめメニュー</Link>、アプリの操作は<Link href="/articles/mitsuboshi-app/" className="text-accent underline">三ツ星ファームのアプリでできること</Link>で整理しています。</p>
        <SectionHeading id="chuui">変更前に確認したい点</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>変更締切日：原則お届け予定日の7日前（遠方地域は8日前）に注文が確定し、以降はマイページから変更できない。締切日はアプリの「お届け」、Webの「配送スケジュール」のカレンダーで確認できる</li><li>プラン変更後の最初の注文は「初回」扱い：注文後すぐ準備に入るため、マイページからの内容変更・キャンセル・お届け日の変更はできない</li><li>締切の前倒し：お届け日を早めると締切も早まるため、メニューなどを先に変えてから最後にお届け日を変える</li><li>料金ページの注意書きには、12回の受け取りを約束する長期継続応援プランの記載もある。自分の契約の回数は「自分のプランを確認したい」の手順で確認する</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://faq.mitsuboshifarm.jp/%E6%B3%A8%E6%96%87%E6%83%85%E5%A0%B1%E3%81%AE%E5%A4%89%E6%9B%B4%E6%9C%9F%E9%99%90%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-69a004366ef15bdf37963e4b" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式FAQ「注文情報の変更期限について」</a>・<a href="https://mitsuboshifarm.jp/plans" target="_blank" rel="noopener noreferrer" className="text-accent underline">公式「料金プラン」の注意書き</a>（2026年12月10日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">定期便そのものをやめたい場合の手順と年末年始の受付は、<Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent underline">三ツ星ファームの口コミ・評判</Link>の解約・停止の節で確認できます。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">三ツ星ファームのコース変更は、よりどりプランなら「停止してから新しいプランを追加」、長期継続応援プラン・冷凍庫プレゼントプランの途中なら「変更締切日までにお客様センターへ連絡」です。お得なプラン同士・食数の入れ替えは手数料がかからない組み合わせが多い一方、よりどりプランへ戻す変更と、冷凍庫プレゼントから長期継続応援への変更は解約手数料がかかります。</p>
        <p className="text-sm mb-6 leading-relaxed">料金・条件は変わることがあります。手続きの前に、公式サイトとマイページで最新の内容をご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark transition-colors">三ツ星ファームの口コミ・評判</Link></li>
            <li><Link href="/articles/mitsuboshi-app/" className="text-accent hover:text-accent-dark transition-colors">三ツ星ファームのアプリでできること</Link></li>
            <li><Link href="/articles/mitsuboshi-coupon/" className="text-accent hover:text-accent-dark transition-colors">三ツ星ファームのクーポン</Link></li>
            <li><Link href="/articles/mitsuboshi-rank/" className="text-accent hover:text-accent-dark transition-colors">三ツ星ファームのランク</Link></li>
            <li><Link href="/articles/reitouko-rental-takushoku/" className="text-accent hover:text-accent-dark transition-colors">冷凍庫レンタルができる宅食</Link></li>
          </ul>
        </div>

        {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（試食にもとづくレビューは現在行っておらず、導入を準備しています）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>

      </article>
    </>
  );
}
