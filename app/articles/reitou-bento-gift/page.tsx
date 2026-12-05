import type { Metadata } from "next";
import Link from "next/link";

const ARTICLE_TITLE =
  "冷凍弁当はギフトに使える？のし・包装・メッセージカード・請求書の扱いを3社の公式で比較";
const ARTICLE_DESCRIPTION =
  "冷凍弁当・冷凍おかずを贈り物にするときの条件を公式で確認しました。わんまいるのギフト専用セット（6,780円・のし・包装）、ウェルネスダイニングのお歳暮・お年賀（1/5まで）、食宅便の贈り方の違いをまとめています（2026年12月6日確認）。";
const ARTICLE_URL = "https://takushoku-biyori.com/articles/reitou-bento-gift/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: "冷凍弁当 ギフト, 冷凍弁当 贈り物, 宅配弁当 ギフト, 冷凍おかず ギフト, お歳暮 冷凍弁当, わんまいる ギフト, ウェルネスダイニング ギフト",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-12-06T00:00:00+09:00",
    modifiedTime: "2026-12-06T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  { question: "冷凍弁当をのし付きで贈れるサービスはありますか？", answer: "わんまいるのギフト専用セット（6,780円・税込）は、ギフトボックスと包装紙でのラッピングとのしに対応しています。表書きは注文画面の備考欄に書きます（2026年12月6日確認）。" },
  { question: "お歳暮に冷凍弁当を贈れますか？", answer: "ウェルネスダイニングが2027年1月5日（火）までお歳暮・お年賀の注文を受け付けています。定型文のメッセージカードを同梱し、金額がわかる書類は同梱しません。" },
  { question: "相手に代金の請求が届かないようにできますか？", answer: "食宅便はクレジットカード決済なら相手に請求が届きません（代金引換は届け先での支払い）。ウェルネスダイニングは請求書送付先とお届け先を分けて入力でき、わんまいるは金額の入った書類を同梱しません。" },
  { question: "食宅便はのしや包装をしてもらえますか？", answer: "食宅便はギフト用の包装・のし・メッセージカードに対応していないと公式FAQに記載しています。" },
  { question: "冷凍弁当のギフトは注文から何日で届きますか？", answer: "わんまいるのギフトは最短で7日後の発送、食宅便は注文日の最短4日後から最長7日後までのお届け日を指定できます。" },
];

const sections = [
  { id: "answer", label: "冷凍弁当をギフトにできるサービス" },
  { id: "hikaku", label: "3社のギフト対応の比較" },
  { id: "onemile", label: "わんまいるのギフト" },
  { id: "wellness", label: "ウェルネスダイニングのお歳暮・お年賀" },
  { id: "shokutakubin", label: "食宅便で贈る場合" },
  { id: "chuui", label: "贈る前に確かめたいこと" },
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
          <span className="text-foreground">冷凍弁当のギフト</span>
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



export default function ReitouBentoGiftPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-12-06T00:00:00+09:00",
    dateModified: "2026-12-06T00:00:00+09:00",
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
      { "@type": "ListItem", position: 3, name: "冷凍弁当のギフト" },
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
            <time dateTime="2026-12-06">公開: 2026年12月6日（公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
          <p className="mt-3 text-xs text-warm-gray">※本記事のリンクはすべて各社の公式サイトで、アフィリエイト広告ではありません。</p>
        </header>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            冷凍弁当は温めるだけで食べられるため、離れて暮らす親への仕送りや、お祝い・お歳暮の品として選ばれることがあります。ただし、宅食サービスによって<strong>のし・包装・メッセージカードへの対応</strong>や、相手に請求書が届かない支払い方法の条件が異なります。
          </p>
          <p className="mb-3">
            この記事では、2026年12月6日に公式サイトで贈り物の条件を確認できたわんまいる・ウェルネスダイニング・食宅便の3社について、ギフト対応の範囲を同じ項目で比較しました。
          </p>
        </div>

        <div className="border-2 border-accent/30 rounded-xl p-5 mb-8 bg-white">
          <p className="font-bold text-base mb-3">冷凍弁当をギフトにするときの要点</p>
          <p className="text-sm leading-relaxed mb-4">のし・包装まで任せたい場合は、わんまいるのギフト専用セット（6,780円・税込）が公式で対応を明記しています。ウェルネスダイニングは2027年1月5日までお歳暮・お年賀の注文を受け付けており、定型のメッセージカードを同梱します。食宅便は包装・のしに対応していませんが、クレジットカード決済なら相手に請求が届かない形で送れます。</p>
          <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-accent mb-2">◎ 冷凍弁当ギフトのよいところ</p>
              <ul className="space-y-1 list-disc list-inside"><li>温めるだけで食べられ、日持ちする</li><li>3社とも金額のわかる書類を相手に届けない形で送れる</li><li>食事制限のある人向けのセットも選べる</li></ul>
            </div>
            <div className="bg-cream rounded-lg p-3">
              <p className="font-bold text-warm-gray mb-2">△ 冷凍弁当ギフトの注意点</p>
              <ul className="space-y-1 list-disc list-inside"><li>相手の冷凍庫に入るかを先に確かめる必要がある</li><li>のし・包装に対応するのは一部の商品だけ</li><li>お届けまで4〜7日ほどかかる場合がある</li></ul>
            </div>
          </div>
          <p className="text-xs text-warm-gray">※料金・送料・商品は時期により変わります。最新の情報は公式サイトでご確認ください。</p>
        </div>

        <TableOfContents />

        <SectionHeading id="answer">冷凍弁当をギフトにできるサービス</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">冷凍弁当の宅配サービスの多くは、注文者と別の住所へ届けることができます。ただし、贈答用の包装やのしまで用意しているサービスは限られます。当サイトが公式サイトで確認した範囲では、ギフト専用の商品があるのはわんまいる、季節のギフト（お歳暮・お年賀）を受け付けているのはウェルネスダイニング、通常の商品を贈り物として送る方法をFAQで案内しているのが食宅便でした。</p>
        <p className="text-sm mb-6 leading-relaxed">贈り物で気になるのは「相手に代金の請求や金額のわかる書類が届かないか」です。3社とも、注文時の支払い方法や入力のしかたによって、相手に請求が届かない形で送れることを公式に記載しています。</p>
        <SectionHeading id="hikaku">3社のギフト対応の比較</SectionHeading>
        <ComparisonTable
          headers={["項目", "わんまいる", "ウェルネスダイニング", "食宅便"]}
          rows={[
            ["ギフトの形", "ギフト専用セット（通年）", "お歳暮・お年賀（期間限定）", "通常商品を別住所へ送る"],
            ["価格（公式表示）", "6,780円（税込）", "7食セット 5,120円〜（税抜）ほか", "通常の商品価格"],
            ["包装", "ギフトボックス＋包装紙", "記載なし", "対応なし"],
            ["のし", "対応（表書きは備考欄に記入）", "常温の2商品のみ「のし対応」", "対応なし"],
            ["メッセージカード", "記載なし（風呂敷は対応）", "定型文のカードを同梱", "対応なし"],
            ["金額のわかる書類", "同梱しない", "同梱しない（請求書は別送可）", "カード決済なら相手に請求なし"],
            ["送料（税込）", "本州・四国・九州 1,080円／北海道・沖縄 2,645円", "各商品の条件による", "各商品の条件による"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.onemile.jp/product/754" target="_blank" rel="noopener noreferrer" className="text-accent underline">わんまいる 【贈答用】健幸ディナー</a>・<a href="https://www.onemile.jp/fs/q_a" target="_blank" rel="noopener noreferrer" className="text-accent underline">わんまいる よくあるご質問</a>、<a href="https://www.wellness-dining.com/event/yearendgift/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ウェルネスダイニング お歳暮・お年賀ギフト</a>、<a href="https://www.shokutakubin.com/shop/pages/faq.aspx" target="_blank" rel="noopener noreferrer" className="text-accent underline">食宅便 よくあるご質問</a>（いずれも2026年12月6日確認）。ウェルネスダイニングの価格は特集ページの税抜表示です。</p>
        <SectionHeading id="onemile">わんまいるのギフト</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">わんまいるのギフトのカテゴリには、仕送り・定年退職祝い・米寿祝い・新築祝い・古希祝い・結婚祝い・喜寿祝い・快気祝い・出産祝い・誕生日祝い・贈答用の11商品が並び、いずれも6,780円（税込）です（当サイトが一覧ページで件数と価格を確認）。中身は冷凍おかずの「健幸ディナー」で、主菜1品と副菜2品の組み合わせが5種類、合計15袋です。</p>
        <SubHeading>包装・のし・届け方</SubHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>ギフトボックスに入れ、包装紙でラッピングする</li><li>のしに対応。表書き（御誕生日祝・出産祝・祝還暦など）と、のしの名前は注文画面の備考欄に書く（書かない場合は注文者の氏名）</li><li>風呂敷も備考欄に書けば対応（デザインは変わる場合あり）</li><li>領収書・納品書など金額の入ったものは同梱しない</li><li>最短で7日後の発送。同じ注文にほかの商品が入っている場合も最短7日後</li></ul>
        <p className="text-sm mb-6 leading-relaxed">化粧箱は縦32.3cm×横22.5cm×高さ9.5cm、配送の段ボールは縦38cm×横27cm×高さ13cmです。わんまいるのよくあるご質問では、のしや包装は専用商品のみの対応で、通常商品では提供していないと案内しています。通常の定期便の料金・送料は<Link href="/articles/wanmairu-reviews/" className="text-accent underline">わんまいるの口コミ・評判</Link>で扱っています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.onemile.jp/product/list/64" target="_blank" rel="noopener noreferrer" className="text-accent underline">わんまいる ギフト一覧</a>・<a href="https://www.onemile.jp/product/754" target="_blank" rel="noopener noreferrer" className="text-accent underline">【贈答用】健幸ディナー</a>・<a href="https://www.onemile.jp/fs/q_a" target="_blank" rel="noopener noreferrer" className="text-accent underline">よくあるご質問</a>（2026年12月6日確認）</p>
        <SectionHeading id="wellness">ウェルネスダイニングのお歳暮・お年賀</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">ウェルネスダイニングは2026年11月16日のお知らせで、お歳暮・お年賀ギフトの受付を案内しています。特集ページの受付期間は11月16日（月）から1月5日（火）までで、日時指定もできます。</p>
        <ComparisonTable
          headers={["商品", "セットと価格（税抜）", "温度帯"]}
          rows={[
            ["気配り宅配食", "7食セット 5,120円〜", "冷凍"],
            ["やわらか宅配食", "7食セット 5,980円〜", "冷凍"],
            ["おもいで彩り宅配食", "7食セット 7,550円〜", "冷凍"],
            ["フレイルケア宅配食", "7食セット 6,600円〜", "冷凍"],
            ["野菜を楽しむおみおつけ（のし対応）", "14食セット 2,750円〜", "常温"],
            ["カリウム＆塩分制限調味料セット（のし対応）", "4品セット 4,980円", "常温"],
          ]}
        />
        <p className="text-sm mb-6 leading-relaxed">お歳暮用・お年賀用の定型文のメッセージカード（縦55mm×横91mm）を同梱し、金額がわかる書類は同梱しないと記載されています。請求書を別の住所に送りたい場合は、注文時に請求書送付先とお届け先を分けて入力します。特集ページで「のし対応」と書かれているのは常温の2商品で、冷凍の宅配食にはのしの記載がありません。各コースの栄養基準は<Link href="/articles/wellness-dining-reviews/" className="text-accent underline">ウェルネスダイニングの口コミ・評判</Link>で扱っています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.wellness-dining.com/event/yearendgift/" target="_blank" rel="noopener noreferrer" className="text-accent underline">ウェルネスダイニング お歳暮・お年賀ギフト</a>（2026年12月6日確認）</p>
        <SectionHeading id="shokutakubin">食宅便で贈る場合</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">食宅便のよくあるご質問には「贈り物について」の項目があります。クレジットカード決済で注文すれば、お届け先の相手に請求は発生しません。代金引換を選ぶとお届け先での支払いになるため、贈り物にはクレジットカード決済を使うよう案内しています。</p>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>ギフト用の包装・のし・メッセージカードのサービスは行っていない</li><li>WEB注文では1回の注文で複数のお届け先を指定できない（電話注文はコールセンターに相談）</li><li>お届け日は注文日から最短4日後〜最長7日後の範囲で指定できる</li></ul>
        <p className="text-sm mb-6 leading-relaxed">包装やのしが不要で、ふだんの食事として送りたい場合に向いた方法です。コースや料金は<Link href="/articles/shokutakubin-reviews/" className="text-accent underline">食宅便の口コミ・評判</Link>で扱っています。</p>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://www.shokutakubin.com/shop/pages/faq.aspx" target="_blank" rel="noopener noreferrer" className="text-accent underline">食宅便 よくあるご質問</a>（2026年12月6日確認）</p>
        <SectionHeading id="chuui">贈る前に確かめたいこと</SectionHeading>
        <ul className="text-sm mb-6 leading-relaxed list-disc list-inside space-y-1"><li>相手の冷凍庫の空き（わんまいるのギフトは化粧箱で縦32.3cm×横22.5cm）</li><li>受け取れる日時（クール便のため、不在が続くと品質に影響する）</li><li>食事制限の有無（塩分・たんぱく質などの制限がある場合は、制限食のコースを選ぶ）</li><li>のし・包装・メッセージカードが必要か</li><li>相手に請求や金額のわかる書類が届かない支払い方法か</li></ul>
        <p className="text-sm mb-6 leading-relaxed">冷凍弁当の保存期間は<Link href="/articles/reitou-bento-shoumi-kigen/" className="text-accent underline">冷凍弁当は何日もつ？</Link>、冷凍庫が小さい家庭向けのサービスは<Link href="/articles/reitouko-chiisai-takuhai-bento/" className="text-accent underline">冷凍庫が小さい人向けの宅配弁当</Link>で扱っています。高齢の家族に続けて届けたい場合は<Link href="/articles/koureisha-osusume/" className="text-accent underline">高齢者向け宅配弁当のおすすめ</Link>も参考になります。</p>



        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ</SectionHeading>
        <p className="text-sm mb-6 leading-relaxed">冷凍弁当を贈るとき、のし・包装まで任せたい場合はわんまいるのギフト専用セット、年末年始の贈答ならウェルネスダイニングのお歳暮・お年賀（1月5日まで）、包装なしで日々の食事として送るなら食宅便のクレジットカード決済、という使い分けができます。</p>
        <p className="text-sm mb-6 leading-relaxed">価格・受付期間・対応の範囲は変わることがあります。注文する前に、各社の公式サイトで最新の内容をご確認ください。</p>

        <div className="border-t border-warm-border pt-6 mt-8">
          <p className="font-bold text-sm mb-3">関連記事</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/articles/wanmairu-reviews/" className="text-accent hover:text-accent-dark transition-colors">わんまいるの口コミ・評判</Link></li>
            <li><Link href="/articles/wellness-dining-reviews/" className="text-accent hover:text-accent-dark transition-colors">ウェルネスダイニングの口コミ・評判</Link></li>
            <li><Link href="/articles/shokutakubin-reviews/" className="text-accent hover:text-accent-dark transition-colors">食宅便の口コミ・評判</Link></li>
            <li><Link href="/articles/reitou-bento-shoumi-kigen/" className="text-accent hover:text-accent-dark transition-colors">冷凍弁当は何日もつ？</Link></li>
            <li><Link href="/articles/reitouko-chiisai-takuhai-bento/" className="text-accent hover:text-accent-dark transition-colors">冷凍庫が小さい人向けの宅配弁当</Link></li>
            <li><Link href="/articles/koureisha-osusume/" className="text-accent hover:text-accent-dark transition-colors">高齢者向け宅配弁当のおすすめ</Link></li>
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
