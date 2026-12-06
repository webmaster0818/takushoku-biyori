import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "YOUR MEAL（ユアミール）とは｜食事診断つき冷凍弁当の料金・送料・定期の条件を公式で確認し、送料込みの1食を計算";
const ARTICLE_DESCRIPTION =
  "ユアミールは無料の食事診断でメニューを提案する冷凍弁当の定期便です。5・8・10食の料金（1食960〜920円・税抜）と送料990〜1,210円から送料込みの1食を計算し、メニュー75件のカロリーを集計しました（2026年12月7日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/your-meal/";
const OFFICIAL_URL = "https://yourmeal.jp/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "ユアミール, YOUR MEAL, ユアミール 料金, ユアミール 口コミ, ユアミール 解約, 食事診断 宅配弁当",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-07T00:00:00+09:00",
    modifiedTime: "2026-12-07T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "ユアミールの料金はいくらですか？", answer: "定期便の1食あたりは5食で960円、8食で940円、10食で920円（いずれも税抜）で、初回は20%OFFです。別に送料が990〜1,210円（税込）かかります（2026年12月7日確認）。" },
  { question: "送料込みだと1食いくらになりますか？", answer: "当サイトの計算では、10食で約1,093〜1,115円、8食で約1,139〜1,167円、5食で約1,235〜1,279円です（北海道・沖縄の追加送料は含みません）。" },
  { question: "食事診断をしないと注文できませんか？", answer: "診断をしなくても注文できます。全メニューから自分で選ぶこともできます。" },
  { question: "解約はどうすればいいですか？", answer: "マイページの定期管理から解約できます。次回をスキップする機能もあります。" },
  { question: "キャンセルはいつまでできますか？", answer: "お届け予定日の8日前までです。発送準備中・発送後の商品はキャンセルできません。" },
];

const sections = [
  { id: "answer", label: "YOUR MEALとは" },
  { id: "ryokin", label: "料金と送料込みの1食" },
  { id: "menu", label: "メニューのカロリーと表示（当サイト集計）" },
  { id: "teiki", label: "定期便の条件（変更・キャンセル・解約）" },
  { id: "haisou", label: "配送・支払い・保存" },
  { id: "chigai", label: "公式サイト内で表記が異なる点" },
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
          <span className="text-foreground">YOUR MEAL（ユアミール）</span>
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

function OfficialButton({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 text-center">
      <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="inline-block bg-accent hover:bg-accent-dark text-white font-bold py-3 px-8 rounded-full text-sm md:text-base transition-colors shadow-md">{children}</a>
      <p className="text-[10px] text-gray-400 mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
    </div>
  );
}


export default function YourMealPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-07T00:00:00+09:00",
    dateModified: "2026-12-07T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "YOUR MEAL（ユアミール）" },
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
            <time dateTime="2026-12-07">公開: 2026年12月7日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクは公式サイトで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            YOUR MEAL（ユアミール）は、目的や好みを答える無料の食事診断をもとに、冷凍のお弁当を定期で届けるサービスです。公式サイトでは「一人ひとりの目的や好みに合わせて最適な食事をお届けするカスタムミールデリバリー」と案内されています。
          </p>
          <p className="mb-3">
            この記事では、2026年12月7日に公式サイトで確認した料金・送料・定期便の条件を整理し、送料込みの1食あたりとメニューのカロリーを当サイトで計算・集計しました。試食にもとづく評価は行っていません。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">YOUR MEALの要点</p>
          <p className="text-sm leading-relaxed mb-4">YOUR MEALの定期便は5食・8食・10食で、1食あたり960〜920円（税抜）、初回は20%OFFです。送料は990〜1,210円（税込）かかり、当サイトの計算では送料込みの1食は約1,090〜1,280円です。定期メニュー75件は1食350〜487kcalで、67件に「高たんぱく」の表示がありました。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 特徴</p>
              <ul className="space-y-1 list-disc list-inside"><li>無料の食事診断で、目的に合うメニューを提案してもらえる</li><li>購入者は管理栄養士への栄養相談・栄養セミナーを無料で使える</li><li>スキップ・配送周期の変更・解約をマイページでできる</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 注意したい点</p>
              <ul className="space-y-1 list-disc list-inside"><li>送料が1回990円〜かかる（北海道・沖縄は別途加算）</li><li>キャンセルはお届け予定日の8日前まで</li><li>アレルギーは完全対応ではない（同じラインで製造）</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
          <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition">YOUR MEAL公式サイトを見る →</a>
          <p className="text-[10px] text-gray-400 text-center mt-2">※リンク先は公式サイトです（本リンクはアフィリエイト広告ではありません）</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">YOUR MEALとは</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">YOUR MEALは、株式会社YOUR MEAL（東京都港区）が販売する冷凍弁当の定期便です。注文の前に、体や生活、食の好みについての質問に答える食事診断（無料・何回でも可）を受けると、診断タイプに合うメニューが提案されます。診断をせずに、全メニューから自分で選ぶこともできます。</p>
        <p className="text-sm mb-6 leading-relaxed">公式トップでは「管理栄養士監修」「150種類以上のメニュー」と案内されています。購入者は、管理栄養士への栄養相談（月あたりの回数制限あり）と、月1〜2回の栄養セミナーを無料で利用できます。よくある質問では、栄養セミナーは「運営会社である株式会社Muscle Deliの管理栄養士」が行うと書かれています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://yourmeal.jp/" target="_blank" rel="noopener noreferrer" className="text-accent underline">YOUR MEAL 公式トップ</a>・<a href="https://yourmeal.jp/shop/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>・<a href="https://yourmeal.jp/shop/law_info" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法に基づく表記</a>（2026年12月7日確認）</p>
        <SectionHeading id="ryokin">料金と送料込みの1食</SectionHeading>
        <ComparisonTable
          headers={["食数", "1食あたり（通常・税抜）", "初回20%OFF（税抜／税込）", "送料込みの1食（通常・当サイト計算）"]}
          rows={[
            ["5食", "960円", "768円／829円", "約1,235〜1,279円"],
            ["8食", "940円", "752円／812円", "約1,139〜1,167円"],
            ["10食", "920円", "736円／795円", "約1,093〜1,115円"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://yourmeal.jp/shop/sets/481" target="_blank" rel="noopener noreferrer" className="text-accent underline">YOUR MEAL 定期配送</a>・<a href="https://yourmeal.jp/shop/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問（配送料金）</a>（2026年12月7日確認）。送料込みの1食は、通常価格に消費税8%を加え、送料990円（下限）〜1,210円（上限）を食数で割った当サイトの計算です。北海道・沖縄の追加送料は含みません。</p>
        <p className="text-sm mb-6 leading-relaxed">送料は「配送地域と大きさ（食数やおやつがあるかないか）」で変わり、990〜1,210円（税込）と案内されています。食数が多いほど送料が分散されるため、送料込みの1食は10食がいちばん安くなります。</p>
        <p className="text-sm mb-6 leading-relaxed">冷凍弁当の送料込みの価格を各社で比べたい場合は<Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent underline">宅食の料金白書</Link>をご覧ください。</p>
        <SectionHeading id="menu">メニューのカロリーと表示（当サイト集計）</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">2026年12月7日に定期配送のメニュー一覧を当サイトで数えたところ、お弁当のセットは75件（うち売り切れ表示1件）でした。公式トップの「150種類以上」とは件数が異なります。時期によって販売するメニューが入れ替わるためとみられます。</p>
        <ComparisonTable
          headers={["項目", "集計結果"]}
          rows={[
            ["メニュー数（定期配送の一覧）", "75件"],
            ["エネルギー", "350〜487kcal（平均約380kcal）"],
            ["400kcal未満", "63件"],
            ["「高たんぱく」の表示がある", "67件"],
            ["「低糖質」の表示がある", "25件"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://yourmeal.jp/shop/sets/481" target="_blank" rel="noopener noreferrer" className="text-accent underline">YOUR MEAL 定期配送 メニュー一覧</a>（2026年12月7日確認・当サイト集計）。表示は一覧の「#高たんぱく」「#高たんぱく低糖質」「#低糖質」「#高たんぱく低脂質」の文言を数えたもので、基準値は公式に記載がありません。エネルギーが2つ書かれたメニューは1つ目の値で数えました。</p>
        <p className="text-sm mb-6 leading-relaxed">公式トップの「PICKUP MENU」では、鶏肉豆腐ハンバーグセット（397kcal・たんぱく質37.4g）、ガパオライスセット（356kcal・32.9g）などのたんぱく質量も示されています。メニュー名の末尾に「S」が付くものが56件、「M」が付くものが2件でした（当サイト集計。S・Mの量の違いは一覧に記載がありません）。</p>
        <SectionHeading id="teiki">定期便の条件（変更・キャンセル・解約）</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>配送周期：毎週・2週間ごと・30日ごと</li><li>メニュー：2回目以降は診断タイプにもとづいて自動で設定され、次回配送予定日の5日前までマイページで変更できる</li><li>お届け日・周期・住所・支払い方法の変更：次回お届け予定日の5日前まで（マイページ）</li><li>注文のキャンセル：お届け予定日の8日前まで（発送準備中・発送後は不可）</li><li>スキップ・解約：マイページの定期管理から</li><li>2回目以降の食数の変更：マイページではできず、問い合わせフォームから</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://yourmeal.jp/shop/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">YOUR MEAL よくあるご質問</a>（2026年12月7日確認）</p>
        <SectionHeading id="haisou">配送・支払い・保存</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>配送：ヤマト運輸のクール便。ヤマト運輸が配達できる国内地域ならどこでも可（離島は遅れる場合あり）</li><li>冷凍対応でない宅配ボックスには届けられない</li><li>支払い：クレジットカード・Amazon Pay・後払い（GMO後払い）</li><li>賞味期限：出荷時点で30日以上あるものを届ける</li><li>お弁当の大きさ：約20cm×15cm×5cm</li><li>製造：岩手・新潟・千葉・静岡・愛知・京都・広島・香川・愛媛・大分の工場</li><li>食材：国産ではない食材も使用（原料事情で産地が変わる場合あり）</li><li>アレルギー：特定原材料8品目と準ずるもの20品目をフィルターで除外できるが、同じラインで製造しているため完全対応ではない</li></ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://yourmeal.jp/shop/faq" target="_blank" rel="noopener noreferrer" className="text-accent underline">YOUR MEAL よくあるご質問</a>・<a href="https://yourmeal.jp/shop/law_info" target="_blank" rel="noopener noreferrer" className="text-accent underline">特定商取引法に基づく表記</a>（2026年12月7日確認）</p>
        <p className="text-sm mb-6 leading-relaxed">冷凍庫の大きさが気になる場合は<Link href="/articles/reitouko-chiisai-takuhai-bento/" className="text-accent underline">冷凍庫が小さい人向けの宅配弁当</Link>、アレルギーの対応を各社で比べたい場合は<Link href="/articles/allergy-taiou-takuhai-bento/" className="text-accent underline">アレルギー対応の宅配弁当</Link>をご覧ください。</p>
        <SectionHeading id="chigai">公式サイト内で表記が異なる点</SectionHeading>
        <ComparisonTable
          headers={["項目", "表記A", "表記B"]}
          rows={[
            ["後払い手数料", "330円（税込）＝特定商取引法に基づく表記", "370円＝よくあるご質問"],
            ["お届けまでの日数", "約1週間前後＝特定商取引法に基づく表記", "通常3〜5営業日後＝よくあるご質問"],
            ["メニュー数", "150種類以上＝公式トップ", "75件＝定期配送のメニュー一覧（当サイト確認）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※2026年12月7日確認。申し込みの際は、購入画面に表示される金額・日程をご確認ください。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">YOUR MEALは、無料の食事診断でメニューを提案する冷凍弁当の定期便です。1食960〜920円（税抜）に送料990〜1,210円がかかり、送料込みの1食は約1,090〜1,280円（当サイト計算）です。定期メニュー75件は350〜487kcalで、多くに「高たんぱく」の表示があります。</p>
        <p className="text-sm mb-6 leading-relaxed">料金や送料、手数料は変わることがあります。申し込む前に、公式サイトで最新の内容をご確認ください。</p>

        <OfficialButton>YOUR MEAL公式サイトを見る</OfficialButton>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/muscle-deli-reviews/" className="text-accent hover:text-accent-dark transition-colors">マッスルデリの口コミ・評判</Link></li>
            <li><Link href="/articles/kou-tanpaku-ranking/" className="text-accent hover:text-accent-dark transition-colors">高たんぱくの宅配弁当</Link></li>
            <li><Link href="/articles/diet-osusume/" className="text-accent hover:text-accent-dark transition-colors">ダイエット向けの宅配弁当</Link></li>
            <li><Link href="/articles/takushoku-ryokin-hakusho/" className="text-accent hover:text-accent-dark transition-colors">宅食の料金白書</Link></li>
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
