import type { Metadata } from "next";
import Link from "next/link";
import ServiceCaptureGrid from "@/components/ServiceCaptureGrid";

const ARTICLE_TITLE =
  "置き配対応の冷凍宅配弁当 — 不在時受け取りの方法と各社対応一覧【2026年版】";
const ARTICLE_DESCRIPTION =
  "冷凍宅配弁当の置き配対応状況を調査しました。冷凍便（クール宅急便）の置き配可否、不在票・再配達の対応、宅配ボックスや指定場所での受け取り方法まで、各社公式情報をもとに解説します。";
const ARTICLE_URL =
  "https://takushoku-biyori.com/articles/okihai-taiou-takuhai-bento/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "宅配弁当 置き配, 冷凍弁当 置き配, 宅食 置き配 対応, クール便 置き配, 宅配ボックス 冷凍, nosh 置き配, 三ツ星ファーム 置き配, 不在 宅配弁当",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-05-28T00:00:00+09:00",
    modifiedTime: "2026-12-28T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  {
    question: "冷凍宅配弁当は置き配できる？",
    answer:
      "原則としてできません。ヤマト運輸は、クール宅急便では置き配サービスを利用できないと案内しています。佐川急便も、飛脚クール便（冷蔵・冷凍）を置き配サービスの対象外としています。例外として、まごころケア食のお得便7食セットは、対象エリアに限り注文時に置き配を選べます（いずれも2026年12月28日に公式サイトで確認）。",
  },
  {
    question: "不在時はどう受け取ればいい？",
    answer:
      "不在連絡票の案内にしたがって再配達を依頼します。ヤマト運輸のクール宅急便は、不在日を含め最大3日間、営業所の冷蔵冷凍庫で保管されます（一部の品物は3日より短い場合があります）。常温の荷物より短いため、早めの依頼が必要です。届く前であれば、受け取り日時の変更や、ヤマト運輸営業所での受け取りへの変更ができます。コンビニと宅配便ロッカー（PUDOステーション）は、クール宅急便では利用できません。",
  },
  {
    question: "宅配ボックスに冷凍便は入れてもらえる？",
    answer:
      "通常の宅配ボックスには入れてもらえません。noshは宅配ボックスへの配送に対応せず、対面での受け取りを求めています。ウェルネスダイニング、DELIPICKS、まごころケア食（宅配便で届く場合）も、宅配ボックスへの配達はできないと案内しています。三ツ星ファームは、不在時は冷凍対応の宅配ボックス以外では受け取れないとしています。",
  },
  {
    question: "配送日時の変更はできる？",
    answer:
      "できます。発送前の変更は各サービスのマイページで行います。締切はサービスごとに異なり、DELIPICKSはお届け予定週の前週月曜日0時より前までです。発送後は配送業者に依頼します。ヤマト運輸で指定できる時間帯は、午前中（8〜12時）、14〜16時、16〜18時、18〜20時、19〜21時です。",
  },
  {
    question: "再配達の依頼方法は？",
    answer:
      "ヤマト運輸の場合、インターネット、24時間受付の自動受付電話、担当ドライバーまたはサービスセンターへの電話で依頼できます。自動受付電話で当日中の再配達を依頼できるのは、17時40分までに受付が完了した荷物です。クール便は保管期間が短く、期間を過ぎると発送元に返送されます。noshとDELIPICKSは、返送された商品を廃棄し、返金は行わないと案内しています。三ツ星ファームも、返送された商品は廃棄となり、商品代金と送料がかかるとしています。",
  },
];

function Breadcrumbs() {
  return (
    <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/" className="hover:text-accent transition-colors">
            ホーム
          </Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <Link href="/articles/#guide" className="text-foreground/70 hover:text-accent transition-colors">選び方・使い方・サービス紹介</Link>
        </li>
        <li className="breadcrumb-sep" />
        <li>
          <span className="text-foreground">置き配・不在時受け取り</span>
        </li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "intro", label: "冷凍宅配弁当と置き配の関係" },
    { id: "rule", label: "冷凍便（クール宅急便）の基本ルール" },
    { id: "services", label: "主要サービスの置き配・不在時対応一覧" },
    { id: "receive-tips", label: "不在時でも確実に受け取る5つの方法" },
    { id: "delivery-box", label: "宅配ボックス・指定場所配達の活用" },
    { id: "redelivery", label: "再配達の依頼手順と期限" },
    { id: "faq", label: "よくある質問（FAQ）" },
    { id: "summary", label: "まとめ" },
  ];
  return (
    <nav
      aria-label="目次"
      className="bg-cream border border-warm-border rounded-xl p-5 mb-10"
    >
      <p className="font-bold text-sm mb-3">この記事の目次</p>
      <ol className="space-y-1.5 text-sm">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="text-accent hover:text-accent-dark transition-colors"
            >
              {i + 1}. {s.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function ComparisonTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="table-wrapper mb-6">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-accent/10">
            {headers.map((h) => (
              <th
                key={h}
                className="border border-warm-border px-3 py-2 text-left font-bold text-foreground whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 1 ? "bg-cream/50" : ""}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`border border-warm-border px-3 py-2 ${j === 0 ? "font-medium whitespace-nowrap" : ""}`}
                >
                  {cell}
                </td>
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
      <div className="px-4 pb-4 text-sm text-foreground/80 leading-relaxed">
        {answer}
      </div>
    </details>
  );
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="text-xl md:text-2xl font-bold mt-12 mb-6 pb-2 border-b-2 border-accent/30 scroll-mt-20"
    >
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent">
      {children}
    </h3>
  );
}

export default function OkihaiTaiouTakuhaiBentoPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-05-28T00:00:00+09:00",
    dateModified: "2026-12-28T00:00:00+09:00",
    author: { "@type": "Organization", name: "宅食・栄養食編集部" },
    publisher: {
      "@type": "Organization",
      name: "宅食びより",
      url: "https://takushoku-biyori.com",
    },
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
      { "@type": "ListItem", position: 3, name: "置き配・不在時受け取り" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-okihai.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-okihai-m.webp)" }}>
        <Breadcrumbs />

        <header className="mb-8">
          <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
            使い方ガイド
          </span>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-05-28">公開: 2026年5月28日</time>
            <time dateTime="2026-12-28">更新: 2026年12月28日（ヤマト運輸・佐川急便と7社の公式サイトで確認）</time>
            <span>
              編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link>
            </span>
          </div>
        </header>
        </div>{/* /subhead */}

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-xs leading-relaxed">
          <p className="font-bold mb-1">本記事の注意点</p>
          <p>
            置き配対応・配送方針は各社・各配送業者により異なります。本記事は2026年12月28日に各社と配送業者の公式サイトで確認した内容です。最新の方針は<strong>必ず各サービス公式サイトおよびヤマト運輸など配送業者の公式ページで確認</strong>してください。
          </p>
        </div>

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="mb-3">
            冷凍の宅配弁当は、ヤマト運輸のクール宅急便や佐川急便の飛脚クール便などで届きます。<strong>両社とも、クール便を置き配の対象外</strong>としています。
          </p>
          <p className="mb-3">
            当サイトが確認した7社のうち、置き配を選べるのは<strong>まごころケア食のお得便7食セット（対象エリアのみ）</strong>です。ほかのサービスでは、受け取り日時の指定・変更や、ヤマト運輸営業所での受け取りを利用します。コンビニ受け取りは、クール宅急便では利用できません。
          </p>
          <p>
            この記事では、各社と配送業者の公式情報（2026年12月28日確認）をもとに、置き配への対応、不在時の保管期間、再配達の依頼方法をご説明します。
          </p>
        </div>

        <TableOfContents />

        <SectionHeading id="intro">冷凍宅配弁当と置き配の関係</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          常温の荷物は置き配を選べる場合がありますが、冷凍便には別の決まりがあります。
        </p>

        <SubHeading>そもそも置き配とは？</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          置き配とは「指定の場所（玄関・宅配ボックス・物置など）に商品を置いて配達を完了する」配送方法です。常温の荷物と、冷蔵・冷凍のクール便では扱いが異なります。
        </p>

        <SubHeading>なぜ冷凍便は置き配が難しいのか</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          冷凍便は、<strong>ヤマト運輸が−15℃以下、佐川急便が−18℃以下</strong>の温度帯で輸送しています。玄関先や通常の宅配ボックスでは、この温度を保てません。佐川急便は、品質を損なう懸念があるため、飛脚クール便を置き配サービスの対象外としています。
        </p>

        <SectionHeading id="rule">冷凍便（クール宅急便）の基本ルール</SectionHeading>

        <SubHeading>ヤマト運輸のクール宅急便</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          ヤマト運輸は、<strong>クール宅急便では置き配サービスを利用できない</strong>と案内しています。受け取り方法ごとの可否は以下のとおりです。
        </p>

        <ComparisonTable
          headers={["受け取り方法", "クール宅急便", "補足"]}
          rows={[
            ["置き配", "利用不可", "玄関前・宅配ボックス・物置などへの置き配は対象外"],
            ["ヤマト運輸営業所", "利用可", "本人確認証・印鑑・送り状番号がわかるものを持参"],
            ["コンビニ・取扱店", "利用不可", "受け取り場所の変更先として選べない"],
            ["宅配便ロッカー（PUDOステーション）", "利用不可", "受け取り場所の変更先として選べない"],
            ["受け取り日時の変更", "利用可", "変更は3回まで"],
            ["不在時の保管", "不在日を含め最大3日間", "営業所の冷蔵冷凍庫で保管（一部の品物は3日より短い場合あり）"],
          ]}
        />
        <p className="text-xs text-warm-gray mb-6">※出典: ヤマト運輸公式サイト「<a href="https://www.kuronekoyamato.co.jp/ytc/customer/send/services/cool/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">クール宅急便</a>」「<a href="https://www.kuronekoyamato.co.jp/ytc/customer/redelivery/members/drop-off/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">置き配サービス</a>」「<a href="https://www.kuronekoyamato.co.jp/ytc/customer/redelivery/change/place/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">受け取り場所を変更する</a>」「<a href="https://www.kuronekoyamato.co.jp/ytc/customer/redelivery/change/date/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">受け取り日時を変更する</a>」（2026年12月28日確認）</p>

        <SubHeading>佐川急便の飛脚クール便</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          佐川急便も、<strong>飛脚クール便（冷蔵・冷凍）を置き配サービスの対象外</strong>としています（公式サイト「<a href="https://www.sagawa-exp.co.jp/okihai/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">置き配</a>」・2026年12月28日確認）。飛脚クール便には営業所受取サービスがありますが、利用できるかどうかは宅食サービスによって異なります。ワタミの宅食ダイレクトは、コンビニや営業所などの店舗での受け取りを行っていません。
        </p>

        <SubHeading>例外：冷凍対応の宅配ボックス</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          三ツ星ファームは、不在時は「冷凍対応宅配ボックス以外でのお受け取りはできません」と案内しています。冷凍に対応していない宅配ボックスは利用できません。冷凍対応の設備がある場合も、利用できるかどうかを配送業者にご確認ください。
        </p>

        <SectionHeading id="services">主要サービスの置き配・不在時対応一覧</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          以下は、2026年12月28日に各社の公式サイトで確認した内容です。7社のうち、置き配を選べるのはまごころケア食（お得便7食セット・対象エリアのみ）です。
        </p>

        <ComparisonTable
          headers={["サービス", "配送業者", "置き配・宅配ボックス", "不在時の扱い"]}
          rows={[
            ["nosh", "ヤマト運輸のクール宅配便（一部地域は佐川急便）", "不可。置き配・宅配ボックスとも対応せず、対面で受け取る", "保管期限を過ぎて返送された商品は廃棄。返金・再送は不可。ヤマト運輸の営業所止めは、支払い方法がクレジットカードかd払いの場合に利用可"],
            ["三ツ星ファーム", "ヤマト運輸のクール宅急便", "不可。不在時は冷凍対応の宅配ボックス以外では受け取れない", "クール便の預かり期限は3日間。返送された商品は廃棄となり、商品代金と送料がかかる"],
            ["食宅便", "ヤマト運輸のクール宅急便（常温商品の一部は佐川急便・日本郵便）", "よくある質問・ご利用ガイドに置き配の記載なし", "不在連絡票から再配達を依頼。保管期間は「商品出荷後、約1週間」と案内（ヤマト運輸の案内は不在日を含め最大3日間）"],
            ["ワタミの宅食ダイレクト", "佐川急便の冷凍宅配便", "よくある質問に置き配の記載なし。コンビニ・営業所での受け取りは不可", "不在日を含め最大3日間保管。再配達の依頼は3回まで。返品されても商品代金がかかる"],
            ["DELIPICKS", "ヤマト運輸のクール便", "不可。宅配ボックスには届けられず、対面で受け取る", "初回配達日を含む3日間保管。返送された商品は廃棄となり、返金は不可"],
            ["ウェルネスダイニング", "ヤマト運輸", "宅配ボックスへの配達は不可。置き配の記載なし", "不在票から再配達を依頼"],
            ["まごころケア食", "佐川急便またはヤマト運輸のクール冷凍便", "お得便7食セットのみ、対象エリアで置き配を選べる。宅配便で届く場合は宅配ボックス不可", "宅配便は不在票から再配達を依頼。置き配は配達完了を写真付きのメールで通知"],
          ]}
        />

        <p className="text-xs text-warm-gray mb-6">※出典（2026年12月28日確認）: <a href="https://nosh.jp/faq/answer/37" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">nosh よくあるご質問</a>／<a href="https://faq.mitsuboshifarm.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">三ツ星ファーム よくある質問</a>（「宅配ボックスでの受け取りはできますか？」「配送業者について」「商品が返送されてしまった」）／<a href="https://shokutakubin.com/shop/pages/faq.aspx" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">食宅便 よくある質問</a>／<a href="https://www.watami-takushoku-direct.jp/shop/faq" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ワタミの宅食ダイレクト よくある質問</a>／<a href="https://delipicks.zendesk.com/hc/ja/articles/16364536029081" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">DELIPICKS 配送について</a>／<a href="https://www.wellness-dining.com/faq/kikubari/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ウェルネスダイニング よくある質問</a>／まごころケア食 <a href="https://magokoro-care-shoku.com/faq.html" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">よくある質問</a>・<a href="https://magokoro-care-shoku.com/help/guide.html" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ご利用ガイド</a></p>

        <SubHeading>まごころケア食の置き配の条件</SubHeading>
        <ul className="list-disc list-inside space-y-1 text-sm mb-6">
          <li>対象は「お得便7食セット」のみで、配達可能エリアの郵便番号の地域に限られます</li>
          <li>火曜日までの注文分が、土曜日20時から日曜日8時までに届きます</li>
          <li>置き場所は、玄関ドア前・宅配BOX・車庫・物置・建物内受付／管理人・その他から選べます</li>
          <li>保冷剤を入れたクーラーボックスで届きます。配達日の午前10時までに冷凍庫へ移すよう案内されています</li>
          <li>支払い方法はクレジットカードで、代金引換は利用できません</li>
          <li>健康バランス食・糖質制限食・カロリー調整食・塩分制限食の置き配価格は税込2,482円です</li>
        </ul>
        <p className="text-xs text-warm-gray mb-6">※出典: <a href="https://magokoro-care-shoku.com/help/guide.html" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">まごころケア食 ご利用ガイド</a>「置き配について」（2026年12月28日確認）。サービスの詳細は<Link href="/articles/magokoro-care-reviews/" className="text-accent hover:underline">まごころケア食の口コミ記事</Link>をご覧ください。</p>

        <SectionHeading id="receive-tips">不在時でも確実に受け取る5つの方法</SectionHeading>

        <SubHeading>方法1: 配送時間帯を細かく指定する</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          ヤマト運輸で指定できる時間帯は、午前中（8〜12時）、14〜16時、16〜18時、18〜20時、19〜21時です。在宅している時間に合わせて指定します。一部の地域では時間帯を指定できません。
        </p>

        <SubHeading>方法2: クロネコメンバーズの「お届け予定通知」を活用</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          ヤマト運輸の<strong>クロネコメンバーズ</strong>に登録すると、お届け予定日時の通知をメール、公式アプリ、LINE、Yahoo! JAPANサービスで受け取れます。都合が悪い場合は、通知から受け取り日や時間帯を変更できます。利用には本人認証が必要です。
        </p>

        <SubHeading>方法3: ヤマト運輸営業所での受け取りに変更する</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          ヤマト運輸の荷物は、受け取り場所を変更できます。ただし、<strong>クール宅急便で選べるのは営業所のみ</strong>で、コンビニと宅配便ロッカー（PUDOステーション）は対象外です。営業所では、本人確認証、印鑑、送り状番号がわかるものを提示して受け取ります。
        </p>

        <SubHeading>方法4: 配送日を在宅日に指定する</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          次回の配送日は、各サービスのマイページで変更できます。DELIPICKSの変更期限は、お届け予定週の前週月曜日0時より前です。それ以降は、発送後に送り状番号を確認し、配送業者へ依頼します。
        </p>

        <SubHeading>方法5: 配送スキップを活用する</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          出張や旅行で長く不在にする場合は、次回配送のスキップ機能をご利用ください。食宅便の定期便は、次回お届け予定日の5日前までに手続きが必要です。詳しくは<Link href="/articles/hitorigurashi-osusume/" className="text-accent hover:text-accent-dark underline">一人暮らしにおすすめの宅食ランキング</Link>でも解説しています。
        </p>

        <SectionHeading id="delivery-box">宅配ボックス・指定場所配達の活用</SectionHeading>

        <SubHeading>常温の荷物の場合</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          ヤマト運輸と佐川急便の置き配では、玄関前や宅配ボックスなどを受け取り場所に指定できます。対象は常温の荷物で、<strong>冷凍の宅配弁当は指定できません</strong>。荷送人の意向により、常温の荷物でも置き配を選べない場合があります。
        </p>

        <SubHeading>冷凍対応宅配ボックス（保冷タイプ）</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          確認した公式ページのうち、冷凍対応の宅配ボックスに触れているのは三ツ星ファームのみです。noshは、置き配と宅配ボックスのどちらにも対応せず、必ず対面で受け取るよう求めています。設備の有無だけで判断せず、申し込み前に各サービスの案内をご確認ください。
        </p>

        <SubHeading>置き配を利用したい場合の選択肢</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          冷凍便ではなく、自社のスタッフが届けるサービスでは、不在時の受け取りに対応している場合があります。ヨシケイは、クールBOXでの置き配に対応しています。詳細は<Link href="/articles/yoshikei-reviews/" className="text-accent hover:underline">ヨシケイの口コミ記事</Link>をご覧ください。
        </p>

        <SectionHeading id="redelivery">再配達の依頼手順と期限</SectionHeading>

        <SubHeading>不在票が入っていた場合の対応</SubHeading>
        <ol className="list-decimal list-inside space-y-1 text-sm mb-6">
          <li>不在連絡票で、配送業者と送り状番号を確認する</li>
          <li>インターネット、自動受付電話（24時間受付）、担当ドライバーまたはサービスセンターへの電話のいずれかで依頼する（ヤマト運輸の場合）</li>
          <li>希望する日と時間帯を指定する</li>
        </ol>
        <p className="text-sm mb-6 leading-relaxed">
          ヤマト運輸の自動受付電話では、当日の再配達を依頼できるのは17時40分までです。希望する時間帯によって、受付の締切は早くなります（午前中は当日7時、14〜18時は12時40分まで）。
        </p>
        <p className="text-xs text-warm-gray mb-6">※出典: ヤマト運輸公式サイト「<a href="https://www.kuronekoyamato.co.jp/ytc/customer/redelivery/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">受け取る</a>」「<a href="https://www.kuronekoyamato.co.jp/ytc/customer/redelivery/redelivery/auto.html" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">自動受付で再配達依頼</a>」（2026年12月28日確認）</p>

        <SubHeading>再配達依頼の期限</SubHeading>
        <p className="text-sm mb-6 leading-relaxed">
          クール便の保管期間は、常温の荷物より短く設定されています。ヤマト運輸のクール宅急便は、<strong>不在日を含め最大3日間</strong>です。ワタミの宅食ダイレクトが利用する佐川急便の冷凍宅配便も、不在日を含め最大3日間です。期間を過ぎると、商品は発送元に返送されます。noshとDELIPICKSは、返送された商品を廃棄し、返金は行わないと案内しています。三ツ星ファームも、返送された商品は廃棄となり、商品代金と送料がかかるとしています。
        </p>

        <SubHeading>確実に受け取るための事前対策</SubHeading>
        <ul className="list-disc list-inside space-y-1 text-sm mb-6">
          <li>クロネコメンバーズに登録し、お届け予定通知を設定する</li>
          <li>マイページから配送日時を在宅日に変更する</li>
          <li>長期不在時はスキップ機能を使う</li>
          <li>不在連絡票が入った場合は、当日中に再配達を依頼する</li>
        </ul>

        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        <div className="mb-6">
          {faqData.map((faq, i) => (
            <FAQ key={i} question={`Q${i + 1}. ${faq.question}`} answer={faq.answer} />
          ))}
        </div>

        <SectionHeading id="summary">まとめ：冷凍便は置き配より時間帯指定で対応</SectionHeading>

        <div className="bg-cream rounded-xl p-6 mb-8">
          <p className="text-sm leading-relaxed mb-4">
            ヤマト運輸のクール宅急便と佐川急便の飛脚クール便は、いずれも<strong>置き配の対象外</strong>です。確認した7社のうち、置き配を選べるのは、まごころケア食のお得便7食セット（対象エリアのみ）です。
          </p>
          <p className="text-sm leading-relaxed mb-4">
            不在が多い場合は、<strong>(1)時間帯の指定、(2)お届け予定通知の設定、(3)ヤマト運輸営業所での受け取り、(4)在宅日への配送日の変更、(5)スキップ機能</strong>の5つをご利用ください。コンビニ受け取りは、クール宅急便では利用できません。
          </p>
          <p className="text-sm leading-relaxed">
            クール便の保管期間は、不在日を含めて最大3日間です。申し込み前に、<strong>各サービスの配送に関するよくある質問</strong>で、受け取れなかった場合の扱いをご確認ください。
          </p>
        </div>

        <div className="bg-accent/10 rounded-xl p-5 mb-8 text-center">
          <p className="font-bold mb-2">関連記事</p>
          <Link href="/articles/hitorigurashi-osusume/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            一人暮らしにおすすめの宅食ランキング
          </Link>
          <span className="text-warm-gray text-sm mx-2">|</span>
          <Link href="/articles/souryou-yasui-ranking/" className="text-accent hover:text-accent-dark underline font-medium text-sm">
            送料が安い宅配弁当ランキング
          </Link>
        </div>

        <div className="border-t border-warm-border pt-6 mt-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold text-lg">
              編
            </div>
            <div>
              <p className="font-bold text-sm">宅食・栄養食編集部</p>
              <p className="text-xs text-warm-gray">
                宅配弁当・栄養食を専門とする編集チームです。各社公式情報をもとに、公平な比較情報の提供に努めます。
              </p>
            </div>
          </div>
        </div>
        <ServiceCaptureGrid ids={["nosh", "mitsuboshi", "wellness", "magokoro"]} label="この記事で取り上げている主なサービスの公式サイト" />{/* svc-cap-202610 */}
              {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（編集部による実食レビューは現在未実施・導入準備中）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>

      </article>
    </>
  );
}
