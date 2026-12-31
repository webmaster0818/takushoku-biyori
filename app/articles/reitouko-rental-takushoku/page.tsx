import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "冷凍庫をレンタル・プレゼントしてくれる宅食は？ライフミールの無料レンタルと三ツ星ファームの冷凍庫プレゼントプランの条件を公式で比較";
const ARTICLE_DESCRIPTION =
  "冷凍弁当の置き場所がないときに使える、冷凍庫つきの宅食プランを公式で確認しました。ライフミールの冷凍庫無料レンタル（12か月未満の解約で手数料 上限6,600円）と、三ツ星ファームの冷凍庫プレゼントプラン（12回・途中解約16,500円）の条件・サイズ・注意点をまとめています（2026年12月確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/reitouko-rental-takushoku/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "冷凍庫 レンタル 宅食, 宅食 冷凍庫 無料, 冷凍庫 レンタル 冷凍弁当, ライフミール 冷凍庫 レンタル, 三ツ星ファーム 冷凍庫 プレゼント, 宅配弁当 冷凍庫",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-04T00:00:00+09:00",
    modifiedTime: "2026-12-31T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "冷凍庫を無料で貸してくれる宅食はありますか？", answer: "ライフミールが冷凍庫無料レンタルを案内しています（2026年12月4日確認）。定期の10食・20食セットをクレジットカード決済で申し込み、毎月1回以上受け取ることが条件で、購入している間は借りられます。" },
  { question: "冷凍庫がもらえる宅食はありますか？", answer: "三ツ星ファームの冷凍庫プレゼントプランは、14食・21食コースを合計12回受け取ると冷凍庫がもらえます。12回の前に解約すると16,500円（税込）がかかります。" },
  { question: "レンタルの冷凍庫は途中で返せますか？", answer: "ライフミールでは、7食プランへの変更・停止・解約のときに冷凍庫を返却します。返送料は利用者負担で、申込月の翌月から12か月未満の停止・解約は、別に手数料（上限6,600円・税込）がかかります。初回限定割引を使った場合は差額（10食は3,200円）の精算もあります（2026年12月31日確認）。" },
  { question: "冷凍庫にはお弁当が何食入りますか？", answer: "ライフミールは公式で「20食がラクラク入る大容量」、三ツ星ファームは「最大16食分のお弁当が入る」と案内しています。" },
  { question: "後払いでも冷凍庫レンタルは使えますか？", answer: "ライフミールの冷凍庫レンタルはクレジットカード決済のみが条件です。三ツ星ファームの冷凍庫プレゼントプランはNP後払い（1回248円）の案内があります。" },
];

const sections = [
  { id: "answer", label: "冷凍庫を借りられる・もらえる宅食" },
  { id: "hikaku", label: "2社の条件の比較" },
  { id: "lifemeal", label: "ライフミールの冷凍庫無料レンタル" },
  { id: "mitsuboshi", label: "三ツ星ファームの冷凍庫プレゼントプラン" },
  { id: "chuui", label: "申し込む前に確かめたいこと" },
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
          <Link href="/articles/#guide" className="text-foreground/70 hover:text-accent transition-colors">選び方・使い方・サービス紹介</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <span className="text-foreground">冷凍庫レンタルのある宅食</span>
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



export default function ReitoukoRentalTakushokuPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-04T00:00:00+09:00",
    dateModified: "2026-12-31T00:00:00+09:00",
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
      { "@type": "ListItem", position: 2, name: "選び方・使い方・サービス紹介" },
      { "@type": "ListItem", position: 3, name: "冷凍庫レンタルのある宅食" },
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
            <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">選び方・使い方・サービス紹介</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-12-04">公開: 2026年12月4日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事で紹介するサービスとは提携しておらず、記事内のリンクは広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            冷凍弁当の宅配は、1回に7〜21食ほどがまとめて届くため、<strong>冷凍庫の空き</strong>がいちばんの悩みになりがちです。宅食サービスの中には、専用の冷凍庫を無料で貸し出したり、条件つきでプレゼントしたりするプランがあります。
          </p>
          <p className="mb-3">
            この記事では、2026年12月4日に公式サイトで条件を確認できたライフミールの「冷凍庫無料レンタル」と、三ツ星ファームの「冷凍庫プレゼントプラン」について、続ける回数・支払い方法・途中でやめたときの費用を比べました。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">冷凍庫つきの宅食（要点）</p>
          <p className="text-sm leading-relaxed mb-4">ライフミールは10食・20食の定期をクレジットカードで毎月1回以上受け取ると冷凍庫を無料で借りられ、12か月未満で停止・解約すると、返送の送料に加えて手数料（上限6,600円）がかかります。初回限定割引を使った場合は、差額（10食は3,200円）の精算もあります。三ツ星ファームは14食・21食を合計12回受け取る約束で冷凍庫がもらえ、12回の前に解約すると16,500円かかります。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 冷凍庫つきプランのよいところ</p>
              <ul className="space-y-1 list-disc list-inside"><li>自宅の冷凍庫が小さくても大容量で頼める</li><li>ライフミールはレンタル料0円</li><li>三ツ星ファームは12回後に冷凍庫が自分のものになる</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 冷凍庫つきプランの注意点</p>
              <ul className="space-y-1 list-disc list-inside"><li>続ける回数・期間の約束がある</li><li>途中でやめると費用がかかる</li><li>冷凍庫を置く場所とコンセントが必要</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">冷凍庫を借りられる・もらえる宅食</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">冷凍庫つきのプランには、使っている間だけ借りる「レンタル」と、一定回数を続けると自分のものになる「プレゼント」の2つの形があります。どちらも、冷凍庫の費用をサービス側が持つ代わりに、一定期間続けることが条件になっています。</p>
        <p className="text-sm mb-6 leading-relaxed">当サイトが公式サイトで条件を確認できたのは、ライフミール（レンタル）と三ツ星ファーム（プレゼント）の2社です。GREEN SPOONにも冷凍庫プレゼントプランがあり、途中解約の精算金を<Link href="/articles/green-spoon-kaiyaku/" className="text-accent underline">GREEN SPOONの解約方法</Link>で扱っています（2026年11月15日に公式で確認）。</p>
        <SectionHeading id="hikaku">2社の条件の比較</SectionHeading>
        <ComparisonTable
          headers={["項目", "ライフミール（冷凍庫無料レンタル）", "三ツ星ファーム（冷凍庫プレゼントプラン）"]}
          rows={[
            ["形", "レンタル（購入期間中は借りられる）", "プレゼント（12回目の決済完了で自分のものに）"],
            ["対象のプラン", "定期の10食・20食セット", "14食・21食コース"],
            ["続ける条件", "毎月1回以上の受け取り（12か月に2回までスキップ可）", "合計12回の受け取り"],
            ["料金（税込）", "通常の定期と同じ（20食9,800円・10食5,100円）＋送料", "14食9,946円・21食12,650円＋送料（初回から送料あり）"],
            ["支払い方法", "クレジットカードのみ", "公式に記載の方法（NP後払いは1回248円）"],
            ["途中でやめたとき", "冷凍庫を返送（送料は自己負担）＋12か月未満は手数料 上限6,600円（初回割引を使った場合は差額も精算。10食は3,200円）", "16,500円（冷凍庫の回収・処分はなし）"],
            ["冷凍庫の大きさ", "幅480×奥行450×高さ525mm", "最大16食分のお弁当が入る（公式表記）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://l-meal.com/freezer-rental" target="_blank" rel="noopener noreferrer" className="text-accent underline">ライフミール 冷凍庫無料レンタル</a>・<a href="https://l-meal.com/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくある質問</a>、<a href="https://mitsuboshifarm.jp/page/freezer/02/" target="_blank" rel="noopener noreferrer" className="text-accent underline">三ツ星ファーム 冷凍庫プレゼントプラン</a>（三ツ星ファームは2026年12月4日、ライフミールは2026年12月31日確認）。料金はライフミールの定期価格（当サイトの白書）と三ツ星ファームのプランページの表示です。</p>
        <SectionHeading id="lifemeal">ライフミールの冷凍庫無料レンタル</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ライフミールの公式ページは、専用冷凍庫を無料でレンタルできるキャンペーンとして案内しています。レンタル中の支払いはお弁当代のみで、ライフミールを購入している間はずっと借りられます。</p>
        <SubHeading>申し込みの条件</SubHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>定期購入をクレジットカード決済で申し込むこと（GMO後払い・Amazon Payでは申し込めない）</li><li>10食または20食セットのプランを注文すること</li><li>申し込み日の翌月から、毎月1回以上お届けがあること（12か月間に2回までスキップできる）</li></ul>
        <SubHeading>届くまでの日数と冷凍庫の仕様</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">公式Q&Aでは、申し込みから5日以内に発送し、地域によりますが概ね1週間から10日で届くことが多いとしています。自宅に冷凍庫がない場合は、お弁当のお届け希望日を2週間ほど先にすると、お弁当より先に冷凍庫が届くと案内しています。冷凍庫はノンフロンの家庭用電気冷凍庫で、本体は幅480mm・奥行450mm・高さ525mm、電源コードは1.8mです。</p>
        <SubHeading>やめるとき・壊れたとき</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">7食プランへの変更・停止・解約をすると、冷凍庫は返却が必要です。申し出から2週間以内に、元払い（送料は利用者負担）で返送します。公式は返送料の目安を、発送元が東京都の場合2,500〜3,000円程度、沖縄県の場合4,500〜5,000円程度としています。さらに申込月の翌月から12か月未満で停止・解約した場合は、発送時の送料・回収連絡・清掃等の手数料として上限6,600円（税込）がかかります。初回限定の10食（1,900円）は冷凍庫レンタルの同時申し込みが条件で、12か月未満でやめると通常価格との差額3,200円の精算もあります。</p>
        <p className="text-sm mb-6 leading-relaxed">使用中の故障・破損は無料で交換されますが、利用者の故意や重過失による場合は20,000円を上限に修理代金がかかります。ライフミールの料金や口コミは<Link href="/articles/lifemeal-kuchikomi/" className="text-accent underline">ライフミールの口コミ・評判</Link>で扱っています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://l-meal.com/freezer-rental" target="_blank" rel="noopener noreferrer" className="text-accent underline">ライフミール 冷凍庫無料レンタル（Q&A・約款）</a>（2026年12月31日確認）</p>
        <SectionHeading id="mitsuboshi">三ツ星ファームの冷凍庫プレゼントプラン</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">三ツ星ファームの冷凍庫プレゼントプランは、14食・21食コースのお届けを合計12回約束する代わりに、通常より安い価格で買え、冷凍庫が無料でプレゼントされるプランです。12回目の商品代金の決済が終わった時点で冷凍庫は利用者のものになり、返却は不要です。12回のあとも同じ1食あたりの価格で続けられると公式に書かれています。</p>
        <ComparisonTable
          headers={["項目", "公式の表示"]}
          rows={[
            ["1回の支払い（税込）", "14食コース 9,946円＋送料／21食コース 12,650円＋送料"],
            ["送料（税込）", "初回から加算。全国一律990円（北海道・沖縄等は2,500円）"],
            ["停止・解約", "次回出荷予定日の4日前までに電話（0120-39-3244・9:00〜18:00）"],
            ["途中解約", "12回の前に解約すると16,500円。解約後の冷凍庫の回収・処分はなし"],
            ["故障", "冷凍庫のお届けから1か月以内の初期不良は無償で交換。故意・過失の故障は利用者負担"],
            ["届き方", "冷凍庫とお弁当は別配送で、届く時間が前後することがある"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://mitsuboshifarm.jp/page/freezer/02/" target="_blank" rel="noopener noreferrer" className="text-accent underline">三ツ星ファーム 冷凍庫プレゼントプラン</a>（「必ずご一読ください」・よくある質問・2026年12月4日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">通常のよりどりプラン（21食14,918円）と比べると、21食コースは1回あたり2,268円安くなります（当サイト計算）。一方で、合計12回を受け取る前にやめると16,500円がかかるため、続けられるかを先に試してから切り替えるのが安心です。三ツ星ファームの料金・解約の詳細は<Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent underline">三ツ星ファームの口コミ・評判</Link>で扱っています。</p>
        <SectionHeading id="chuui">申し込む前に確かめたいこと</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>冷凍庫を置く場所（ライフミールの冷凍庫は幅48cm・奥行45cm・高さ52.5cm）とコンセントがあるか</li><li>毎月（または合計12回）続けられる食数・ペースか</li><li>支払い方法の条件（ライフミールはクレジットカードのみ）</li><li>途中でやめたときの費用（ライフミール 手数料 上限6,600円＋返送料＋初回割引の差額／三ツ星ファーム 16,500円）</li><li>引っ越しや入院などで受け取れなくなる可能性</li></ul>
        <p className="text-sm mb-6 leading-relaxed">冷凍庫を増やさずに続けたい場合は、<Link href="/articles/reitouko-chiisai-takuhai-bento/" className="text-accent underline">冷凍庫が小さい人向けの宅配弁当</Link>で容器の小さいサービスや少ない食数のプランを、冷蔵で毎日届くサービスは<Link href="/articles/chikaku-takuhai-bento/" className="text-accent underline">近くの宅配弁当の探し方</Link>で扱っています。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">冷凍庫つきの宅食は、ライフミールの無料レンタル（10食・20食の定期・カード決済・毎月1回以上）と、三ツ星ファームの冷凍庫プレゼントプラン（14食・21食を合計12回）が公式で条件を確認できました。どちらも続ける約束があり、途中でやめると、ライフミールは手数料（上限6,600円）と返送料、三ツ星ファームは16,500円がかかります。</p>
        <p className="text-sm mb-6 leading-relaxed">条件や費用は変わることがあります。申し込む前に、各社の公式サイトと約款で最新の内容をご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/reitouko-chiisai-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">冷凍庫が小さい人向けの宅配弁当</Link></li>
            <li><Link href="/articles/lifemeal-kuchikomi/" className="text-accent hover:text-accent-dark transition-colors">ライフミールの口コミ・評判</Link></li>
            <li><Link href="/articles/mitsuboshi-farm-reviews/" className="text-accent hover:text-accent-dark transition-colors">三ツ星ファームの口コミ・評判</Link></li>
            <li><Link href="/articles/green-spoon-kaiyaku/" className="text-accent hover:text-accent-dark transition-colors">GREEN SPOONの解約方法</Link></li>
            <li><Link href="/articles/reitou-bento-shoumi-kigen/" className="text-accent hover:text-accent-dark transition-colors">冷凍弁当は何日もつ？</Link></li>
            <li><Link href="/articles/takushoku-1kagetsu-ikura/" className="text-accent hover:text-accent-dark transition-colors">宅食は1ヶ月いくら</Link></li>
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
