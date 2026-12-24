import type { Metadata } from "next";
import Link from "next/link";
import ServiceCaptureGrid from "@/components/ServiceCaptureGrid";

const ARTICLE_TITLE =
  "冷凍弁当がまずい・美味しくない原因は？加熱しすぎ・冷凍焼けの直し方【2026年11月】";
const ARTICLE_DESCRIPTION =
  "冷凍弁当がまずい・美味しくないと感じる主な原因は、加熱のしすぎ、溶けてからの加熱、冷凍焼け、薄味の設計です。日本冷凍食品協会の資料と各社公式の温め方をもとに、症状別の直し方と、味の評判の調べ方を解説します。";
const ARTICLE_URL =
  "https://takushoku-biyori.com/articles/reitou-bento-mazui/";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords:
    "冷凍弁当 まずい, 冷凍弁当 美味しくない, 冷凍弁当 美味しく食べる, 冷凍弁当 解凍方法, 冷凍弁当 レンジ, 冷凍弁当 おすすめ, 宅配弁当 まずい",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "article",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    publishedTime: "2026-04-21T00:00:00+09:00",
    modifiedTime: "2026-11-18T00:00:00+09:00",
    authors: ["宅食・栄養食編集部"],
  },
};

const faqData = [
  {
    question: "冷凍弁当はどのくらいの期間保存できる？",
    answer:
      "賞味期限は商品ごとに違うため、パッケージのラベルで確認します（食宅便の公式FAQも「商品パッケージに貼ってあるラベルに記載」「お届け後はお早めに」と案内しています）。日本冷凍食品協会は、家庭の冷凍室ではドアの開閉などで温度が上下するため、未開封でも2〜3か月で食べることをすすめています。開封後は密閉して-18℃以下で保存します（いずれも2026年11月18日確認）。",
  },
  {
    question: "冷凍弁当を一度解凍してから再冷凍しても大丈夫？",
    answer:
      "再冷凍はおすすめしません。一度解凍すると細菌が繁殖しやすくなり、食品の安全性が低下します。また、再冷凍すると細胞が壊れて水分が抜け、味や食感が大幅に劣化します。解凍後はその日のうちに食べきるようにしてください。",
  },
  {
    question: "電子レンジのワット数による加熱時間の目安は？",
    answer:
      "パッケージに記載された時間で加熱します。日本冷凍食品協会は、自動ボタンを使わず手動で表示どおりに加熱すること、出力は500Wまたは600Wを推奨しています。時間はサービスごとに違い、たとえば食宅便の公式FAQはお弁当を500Wで約5分・600Wで約4分と案内しています（2026年11月7日確認）。",
  },
  {
    question: "冷凍弁当をお弁当として持参することはできる？",
    answer:
      "冷凍のまま持ち歩いて昼に温める方法は、味の面でもおすすめしにくい方法です。日本冷凍食品協会は、解凍された状態で電子レンジ加熱すると過加熱の原因になり味や食感が悪くなるとして、冷凍された状態で加熱するよう案内しています。持参するなら職場の冷凍庫で保管し、食べる直前に表示どおり加熱してください。宅配の冷凍弁当は電子レンジで温める前提の商品です（食宅便は公式FAQで電子レンジでの温め方を案内し、オーブン・湯せんは不可としています）。",
  },
  {
    question: "一番美味しい冷凍弁当サービスはどれ？",
    answer:
      "味の好みは個人差がありますが、口コミ評価が特に高いのは三ツ星ファーム（一流シェフ監修）、nosh（100種類以上の豊富なメニュー）、わんまいる（国産食材100%・手作り）の3サービスです。三ツ星ファームはレストラン品質の味、noshは飽きにくいバリエーション、わんまいるは家庭料理の温かみが特徴です。",
  },
];

function Breadcrumbs() {
  return (
    <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
      <ol className="flex flex-wrap items-center gap-1">
        <li><Link href="/" className="hover:text-accent transition-colors">ホーム</Link></li>
        <li className="breadcrumb-sep" />
        <li><Link href="/articles/#guide" className="text-foreground/70 hover:text-accent transition-colors">選び方・使い方・サービス紹介</Link></li>
        <li className="breadcrumb-sep" />
        <li><span className="text-foreground">冷凍弁当 まずい？美味しく食べるコツ</span></li>
      </ol>
    </nav>
  );
}

function TableOfContents() {
  const sections = [
    { id: "reasons", label: "冷凍弁当がまずいと感じる5つの原因" },
    { id: "tips", label: "美味しく食べる7つのコツ" },
    { id: "ng", label: "やりがちなNG行為3つ" },
    { id: "ranking", label: "美味しいと評判の冷凍弁当サービスTOP5" },
    { id: "choose", label: "失敗しない冷凍弁当の選び方" },
    { id: "faq", label: "よくある質問（FAQ）" },
    { id: "summary", label: "まとめ" },
  ];
  return (
    <nav aria-label="目次" className="bg-cream border border-warm-border rounded-xl p-5 mb-10">
      <p className="font-bold text-sm mb-3">この記事の目次</p>
      <ol className="space-y-1.5 text-sm">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="text-accent hover:text-accent-dark transition-colors">{i + 1}. {s.label}</a>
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
  return <h2 id={id} className="text-xl md:text-2xl font-bold mt-12 mb-6 pb-2 border-b-2 border-accent/30 scroll-mt-20">{children}</h2>;
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-bold mt-8 mb-4 pl-3 border-l-4 border-accent">{children}</h3>;
}

export default function ReitouBentoMazuiPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    datePublished: "2026-04-21T00:00:00+09:00",
    dateModified: "2026-11-18T00:00:00+09:00",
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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"\u30db\u30fc\u30e0\", \"item\": \"https://takushoku-biyori.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"\u9078\u3073\u65b9\u30fb\u4f7f\u3044\u65b9\u30fb\u30b5\u30fc\u30d3\u30b9\u7d39\u4ecb\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"\u51b7\u51cd\u5f01\u5f53 \u307e\u305a\u3044\uff1f\u7f8e\u5473\u3057\u304f\u98df\u3079\u308b\u30b3\u30c4\"}]}" }}
      />
      

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <div className="subhead" style={{ ["--subhero" as string]: "url(/images/subhero/topic-mazui.webp)", ["--subhero-m" as string]: "url(/images/subhero/topic-mazui-m.webp)" }}>
        <Breadcrumbs />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4"><span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">選び方・使い方・サービス紹介</span><span className="text-[10px] text-gray-400">PR掲載も含みます</span></div>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{ARTICLE_TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-warm-gray">
            <time dateTime="2026-04-21">公開: 2026年4月21日</time>
            <time dateTime="2026-11-18">更新: 2026年11月18日</time>
            <span>編集: <Link href="/editorial/" className="text-accent hover:underline">宅食びより編集部</Link> / <Link href="/author/" className="text-accent hover:underline">編集部メンバー</Link></span>
          </div>
        </header>
        </div>{/* /subhead */}

        <div className="bg-cream rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="font-bold mb-2">結論：まず温め方と保管を確かめる（それでも合わなければ味の好みの問題）</p>
          <p className="mb-3">
            冷凍弁当がまずい・美味しくないと感じるとき、日本冷凍食品協会の資料が調理不良の原因に挙げているのは<strong>加熱のしすぎ・溶けてからの加熱・冷凍焼け</strong>です。薄味の設計が合わないこともあります。症状別に確かめる点は次のとおりです。
          </p>
          <ComparisonTable
            headers={["感じ方", "考えられる原因", "試すこと"]}
            rows={[
              ["硬い・パサパサ・焦げた", "加熱のしすぎ（自動ボタン、表示より長い時間、1000Wなどの高出力）", "自動ボタンを使わず、手動で表示どおりに加熱する（推奨は500Wか600W）"],
              ["味や食感が落ちている", "溶けた状態で加熱した／冷凍庫の温度変化で乾燥した（冷凍焼け）", "冷凍のまま加熱する。家庭の冷凍室では未開封でも2〜3か月で食べるのが協会の目安"],
              ["一部が冷たい", "加熱の不足・ムラ", "公式の案内を確認する。食宅便は底がまだ冷たければ10秒ずつ追加と案内"],
              ["味が薄い・物足りない", "塩分を抑えた設計（例: ワタミの宅食ダイレクト いつでも三菜は食塩相当量2.0g以下）", "メニューを選べるサービスに替える。味の好みは温め方では変わらない"],
            ]}
          />
          <p className="text-xs text-warm-gray mb-3">
            出典: <a href="https://reishokukyo.or.jp/wp-content/uploads/pdf/claim_06.pdf" target="_blank" rel="noopener noreferrer nofollow" className="underline">日本冷凍食品協会「電子レンジで調理した冷凍食品の調理不良について」</a>／<a href="https://shokutakubin.com/shop/pages/faq.aspx" target="_blank" rel="noopener noreferrer nofollow" className="underline">食宅便 よくあるご質問</a>／<a href="https://www.watami-takushoku-direct.jp/" target="_blank" rel="noopener noreferrer nofollow" className="underline">ワタミの宅食ダイレクト公式</a>（いずれも2026年11月7日確認）。協会の資料は冷凍食品全般についてのもので、冷凍弁当に限りません。
          </p>
          <p>
            味の評判で選ぶなら、調査の例として<Link href="/articles/mitsuboshi-farm-reviews/#mazui" className="text-accent hover:underline">三ツ星ファーム</Link>はGMO顧客満足度ランキング（2025年・宅食利用者2,078名）の「商品のおいしさ」が8社中1位でした。当サイトは実食していません。この記事では、原因と直し方、サービスの選び方を紹介します。
          </p>
        </div>

        <TableOfContents />

        {/* ===== まずいと感じる原因 ===== */}
        <SectionHeading id="reasons">冷凍弁当がまずいと感じる5つの原因</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          冷凍弁当がまずいと感じるときに確かめたい原因を5つ紹介します。<strong>保存や温め方</strong>は自分で直せるので、サービスを替える前に確認してみてください。
        </p>

        <div className="space-y-4 mb-6">
          {[
            {
              num: "1",
              title: "加熱ムラ（一部が冷たい・一部が熱すぎる）",
              text: "電子レンジは中心部より端のほうが温まりやすいため、容器の中で温度差が生じます。特に大きな容器や具材が重なっている部分は温まりにくく、「一部が冷たいのに一部は過加熱」という状態になりがちです。",
            },
            {
              num: "2",
              title: "水っぽい・べちゃべちゃ",
              text: "冷凍時に食品内の水分が氷結晶になり、解凍時にその水分が一気に溶け出すことで水っぽくなります。特にラップを外さずに加熱すると、蒸気がこもって水滴が溜まり、べちゃべちゃになります。",
            },
            {
              num: "3",
              title: "パサパサ・食感が悪い",
              text: "過加熱が主な原因です。レンジで温めすぎると食品の水分が飛んでしまい、肉はパサパサ、野菜はしなしなになります。また、冷凍庫の温度変化（ドアの開閉が多い等）で霜がつき、品質が劣化することもあります。",
            },
            {
              num: "4",
              title: "味が薄い・物足りない",
              text: "宅配弁当は健康を意識して塩分を2.0〜2.5g以下に抑えているサービスが多いため、普段コンビニ弁当や外食に慣れている方は最初は薄く感じることがあります。味の好みは人によって異なるため、合わなければメニューを選べるサービスも検討してください。",
            },
            {
              num: "5",
              title: "冷凍庫の匂い移り",
              text: "冷凍庫内に他の食品の匂いが強いと、弁当に匂いが移ることがあります。密封されていてもパッケージの隙間から微量の匂いが入ることがあり、特に長期保存した場合に起こりやすくなります。",
            },
          ].map((item) => (
            <div key={item.num} className="bg-white border border-warm-border rounded-lg p-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-100 text-red-600 font-bold text-sm flex-shrink-0">{item.num}</span>
                <div>
                  <p className="font-bold text-sm mb-1">{item.title}</p>
                  <p className="text-sm text-foreground/80 leading-relaxed">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ===== 美味しく食べるコツ ===== */}
        <SectionHeading id="tips">美味しく食べる7つのコツ</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          温め方と保管で試せるコツを7つ紹介します。どれも今日からできます。
        </p>

        <div className="space-y-4 mb-6">
          {[
            {
              num: "1",
              title: "パッケージ記載のワット数・時間を守る",
              text: "各サービスが推奨するワット数と加熱時間は、テストを重ねて最適化された数値です。記載より高い出力や長い時間で温めると過加熱になります。自動ボタンは使わず、手動で設定してください（日本冷凍食品協会の推奨は500Wまたは600W）。",
            },
            {
              num: "2",
              title: "フタ（フィルム）を少し開けてから温める",
              text: "蒸気の逃げ道を作ることで、水滴が溜まってべちゃべちゃになるのを防げます。多くのサービスでは「フタを少し開けてから」と記載されていますが、見落としがちなポイントです。角を1〜2cm開けるだけでOKです。",
            },
            {
              num: "3",
              title: "途中で一度取り出して混ぜる・位置を変える",
              text: "加熱時間の半分が経ったところで一度取り出し、容器の向きを180度回転させるか、可能であれば具材を軽く混ぜましょう。加熱ムラが大幅に改善されます。",
            },
            {
              num: "4",
              title: "加熱後1〜2分蒸らす",
              text: "レンジから取り出した直後ではなく、1〜2分置いてから食べましょう。余熱で全体の温度が均一になり、食感も落ち着きます。肉類は蒸らすことでジューシーさが増します。",
            },
            {
              num: "5",
              title: "冷凍庫から出してすぐに加熱する（室温放置しない）",
              text: "「先に少し自然解凍してからレンジ」はNGです。中途半端に溶けた状態で加熱すると、溶けた部分だけが過加熱になり、加熱ムラがひどくなります。冷凍庫から出したらすぐにレンジに入れてください。",
            },
            {
              num: "6",
              title: "冷凍庫の温度を-18℃以下に保つ",
              text: "家庭用冷凍庫の設定温度が高すぎると、食品の品質劣化が早まります。冷凍庫の温度は-18℃以下が理想です。ドアの開閉を最小限にし、弁当は奥のほうに保管してください。匂い移りが気になる場合は、弁当をジップロック等の保存袋に入れて保管するのが効果的です。",
            },
            {
              num: "7",
              title: "賞味期限内でも早めに食べきる",
              text: "賞味期限はパッケージのラベルで確認します。家庭用冷凍庫ではドアの開閉で温度が上下するため、日本冷凍食品協会は未開封でも2〜3か月で食べることをすすめています。配送の間隔に合わせて、次の配送前に食べきれる食数で頼むと、冷凍焼けを防ぎやすくなります。",
            },
          ].map((item) => (
            <div key={item.num} className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-green-100 text-green-700 font-bold text-sm flex-shrink-0">{item.num}</span>
                <div>
                  <p className="font-bold text-sm mb-1">{item.title}</p>
                  <p className="text-sm text-foreground/80 leading-relaxed">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ===== NG行為 ===== */}
        <SectionHeading id="ng">やりがちなNG行為3つ</SectionHeading>

        <div className="space-y-3 mb-6">
          {[
            { title: "自然解凍だけで食べる", text: "冷凍弁当は電子レンジ加熱を前提に作られています。自然解凍だけでは中心部が十分に温まらず、食感も悪くなります。必ず電子レンジで加熱してください（一部の自然解凍対応商品を除く）。" },
            { title: "一度解凍したものを再冷凍する", text: "再冷凍すると食品の細胞が破壊され、水分が大量に流出します。味・食感が大幅に劣化するだけでなく、食中毒のリスクも高まるため、絶対に避けてください。" },
            { title: "オーブンやトースターで直接温める", text: "冷凍弁当の容器はプラスチック製が多く、オーブンやトースターで加熱すると容器が溶ける危険があります。電子レンジ以外の加熱方法を使いたい場合は、必ず耐熱容器に移し替えてください。" },
          ].map((item) => (
            <div key={item.title} className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="font-bold text-sm mb-1">{item.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* ===== ランキング ===== */}
        <SectionHeading id="ranking">美味しいと評判の冷凍弁当サービスTOP5</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          解凍方法を工夫しても限界がある場合、そもそもサービスを見直すのも手です。口コミで「美味しい」と特に評価の高いサービスをランキングで紹介します。
        </p>

        <div className="space-y-4 mb-6">
          {[
            {
              rank: "1位",
              name: "三ツ星ファーム",
              desc: "一流シェフが監修したレストラン品質の冷凍弁当です。350kcal以下・糖質25g以下で栄養管理もバッチリです。味の満足度が非常に高く、「これが冷凍弁当？」という驚きの声が多いサービスです。",
              price: "1食711〜927円",
              color: "bg-amber-50 border-amber-300",
            },
            {
              rank: "2位",
              name: "nosh（ナッシュ）",
              desc: "100種類以上の豊富なメニューから自分で選べるのが魅力です。毎週新メニューが追加されるため飽きにくく、アプリで手軽に管理できます。全メニュー糖質30g以下。",
              price: "1食612〜719円（club最高ランク492円）",
              color: "bg-gray-50 border-gray-300",
            },
            {
              rank: "3位",
              name: "わんまいる",
              desc: "国産食材100%・手作りにこだわった冷凍おかずです。湯煎解凍で出来立ての味を再現。家庭料理の温かみを感じられる味わいで、特に40〜60代の方から高評価です。",
              price: "1食約900〜1,256円",
              color: "bg-orange-50 border-orange-300",
            },
            {
              rank: "4位",
              name: "食宅便",
              desc: "日清医療食品が手がけるサービスで、管理栄養士約1万人のノウハウが詰まった味です。和食中心のやさしい味付けが特徴で、高齢者にも食べやすいと評判です。",
              price: "1食約690〜740円（7食セット・送料別）",
              color: "bg-blue-50 border-blue-300",
            },
            {
              rank: "5位",
              name: "ウェルネスダイニング",
              desc: "制限食の専門サービス。塩分・カロリー・糖質などの制限食でありながら、しっかりとした味付けで「制限食とは思えない美味しさ」と好評です。",
              price: "1食約660〜740円",
              color: "bg-green-50 border-green-300",
            },
          ].map((item) => (
            <div key={item.rank} className={`${item.color} border rounded-lg p-4`}>
              <div className="flex items-start gap-3">
                <span className="font-bold text-accent text-lg flex-shrink-0">{item.rank}</span>
                <div>
                  <p className="font-bold text-sm mb-1">{item.name}（{item.price}）</p>
                  <p className="text-sm text-foreground/80 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ===== 選び方 ===== */}
        <SectionHeading id="choose">失敗しない冷凍弁当の選び方</SectionHeading>

        <p className="text-sm mb-6 leading-relaxed">
          「まずい」を避けるためには、自分の好みに合ったサービスを選ぶことも重要です。以下のポイントをチェックしてみてください。
        </p>

        <ComparisonTable
          headers={["重視するポイント", "おすすめサービス", "理由"]}
          rows={[
            ["味の美味しさ", "三ツ星ファーム", "一流シェフ監修でレストラン品質"],
            ["メニューの豊富さ", "nosh", "100種類以上＋毎週新メニュー追加"],
            ["価格の安さ", "ヨシケイ（夕食ネット）シンプルミール", "1食450円（3食1,350円）・配達料原則無料"],
            ["国産食材のこだわり", "わんまいる", "国産食材100%・手作り"],
            ["制限食", "ウェルネスダイニング / Dr.つるかめキッチン", "専門医・管理栄養士監修"],
            ["和食・やさしい味", "食宅便", "日清医療食品のノウハウ"],
          ]}
        />

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
          <p className="font-bold text-sm mb-2">初回お試しの活用</p>
          <p className="text-sm text-foreground/80 leading-relaxed">
            多くの冷凍弁当サービスでは初回限定の割引やお試しセットを用意しています。いきなり定期購入するのではなく、まずはお試しで味を確認してから本契約するのがおすすめです。noshは1回目1,500円・2回目1,000円・3回目500円OFF（合計3,000円・2026年11月27日公式確認）、三ツ星ファームは14食・21食の初回送料無料（2026年10月9日公式確認）、ヨシケイ（夕食ネット）のシンプルミールは初回10セットまで半額（1食約225円）で試せます（2026年10月24日・公式確認）。
          </p>
        </div>

        {/* ===== 関連記事 ===== */}
        <SubHeading>関連記事</SubHeading>
        <div className="space-y-2 mb-6">
          {[
            { href: "/articles/nosh-reviews/", label: "nosh(ナッシュ)の口コミ・評判を徹底調査" },
            { href: "/articles/takuhai-bento-akiru/", label: "宅配弁当に飽きるのを防ぐには（メニュー数・入れ替えを3社で確認）" },
            { href: "/articles/mitsuboshi-farm-reviews/#mazui", label: "三ツ星ファームはまずい？出典別に見た味の評価と口コミ" },
            { href: "/articles/wellness-dining-reviews/#mazui", label: "ウェルネスダイニング（制限食）はまずい？口コミの中身と公式の栄養価" },
            { href: "/articles/wanmairu-reviews/", label: "わんまいるの口コミ・評判を徹底調査" },
            { href: "/articles/takuhai-vs-conveni/", label: "宅配弁当 vs コンビニ弁当 どっちがお得？" },
            { href: "/articles/souryou-yasui-ranking/", label: "送料が安い宅配弁当ランキング" },
            { href: "/articles/yoshikei-reviews/", label: "ヨシケイの弁当はまずい？口コミ・評判（ミールキット・冷凍弁当）" },
            { href: "/articles/coopdeli-kuchikomi/", label: "コープ（生協）の宅配弁当はまずい？コープデリ夕食宅配の口コミ" },
          ].map((link) => (
            <div key={link.href}>
              <Link href={link.href} className="text-accent hover:text-accent-dark text-sm transition-colors">→ {link.label}</Link>
            </div>
          ))}
        </div>

        {/* ===== FAQ ===== */}
        <SectionHeading id="faq">よくある質問（FAQ）</SectionHeading>
        {faqData.map((faq) => (
          <FAQ key={faq.question} question={faq.question} answer={faq.answer} />
        ))}

        {/* ===== まとめ ===== */}
        <SectionHeading id="summary">まとめ</SectionHeading>

        <div className="bg-cream rounded-xl p-5 mb-6">
          <p className="font-bold text-sm mb-3">冷凍弁当を美味しく食べるポイント</p>
          <div className="space-y-2 text-sm leading-relaxed">
            <p>
              冷凍弁当がまずいと感じる原因の多くは<strong>加熱ムラ・水っぽさ・過加熱</strong>の3つです。パッケージ記載のワット数・時間を守り、フタを少し開けてから加熱し、途中で位置を変え、加熱後に1〜2分蒸らすだけで味は劇的に改善します。
            </p>
            <p>
              それでも満足できない場合は、サービスの見直しもご検討ください。三ツ星ファーム・nosh・わんまいるは味の評価が特に高く、初回お試しで気軽に味を確認できます。
            </p>
            <p>
              冷凍弁当は正しい方法で解凍すれば、<strong>レストランに負けない美味しさ</strong>を楽しめるサービスです。ぜひこの記事のコツを試してみてください。
            </p>
          </div>
        </div>
      
        <section className="my-12">
          <h2 className="font-display text-2xl font-bold mb-3 text-foreground">主要15社の数値比較表（1食あたり）</h2>
          <p className="text-warm-gray text-sm mb-4">
            主要宅食サービスのカロリー・糖質・タンパク質・塩分・価格を公式公開データから集約しています。1食あたりの栄養基準を公式に明記している社はその基準値（「以下」「以上」・コース別の場合は範囲）、メニューごとの値だけを公開している社（nosh・FIT FOOD HOME）は公式メニュー一覧の主菜の中央50%（四分位）の範囲を記載しています。
            最新情報は各公式サイトでご確認ください。
            <Link href="/methodology/" className="text-accent hover:underline">評価方法・データ源</Link>をご参照ください。
          </p>
          <p className="text-xs text-warm-gray mb-3">※ヨシケイ・コープデリの行は2026年10月16日に公式サイトで再確認した値です（表の下の注記にある両社の栄養値の記述より新しい情報です）。ヨシケイの1食はヨシケイ東京の冷凍弁当（シンプルミール3食1,290円＝430円・ベジミール2食1,490円＝745円）と、2025年9月のコース刷新後のミールキット等（2人用5日分の通常価格目安6,830〜9,200円÷10食＝約683〜920円）の範囲です。kcalの基準はバランスミール（1食400kcal以下）のみ公表されており、糖質・タンパク質・塩分は1食あたりの公表がないため「−」としています。コープデリは夕食宅配（舞菜）6コースの税込価格（舞菜ミニ弁当464円〜舞菜御膳・エネルギー塩分調整食842円）で、2食以上の同時注文で1食24円（税抜）引きになるのは舞菜弁当・舞菜おかず・舞菜しっかりおかず・舞菜御膳の4コースのみです。kcal・塩分は公式の献立表サンプル（2026年3月の1週間）の範囲で、糖質・タンパク質は公表がないため「−」としています。</p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-warm-border bg-white rounded-lg overflow-hidden">
              <thead className="bg-cream">
                <tr>
                  <th className="border-b border-warm-border px-3 py-2 text-left text-xs font-bold text-foreground">サービス</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">kcal</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">糖質(g)</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">タンパク質(g)</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">塩分(g)</th>
                  <th className="border-b border-warm-border px-3 py-2 text-center text-xs font-bold text-foreground">1食(円)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=B6814F.1.5108619M.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent hover:underline">nosh（ナッシュ）</a><img src="https://t.felmat.net/fmimp/B6814F.5108619M.B1357443" width={1} height={1} alt="" style={{ border: "none" }} /></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">260-400</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">30以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">14-20</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">612-719</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://mitsuboshifarm.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">三ツ星ファーム</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">350以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">25以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15以上</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">711-927</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=W3533K.1.T697112.B1357443" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ウェルネスダイニング</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">233-307（平均）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">14-24（平均）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">9-13（平均）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0-2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">752-1,165</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://magokoro-care-shoku.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">まごころケア食</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">300以下（たんぱく調整食は300以上）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15以下（糖質制限食のみ）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">10以下（たんぱく調整食のみ）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0-2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">394-426</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://www.watami-takushoku.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">ワタミの宅食</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">250-500</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">20-35以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15-20以上</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">1.5-4.0以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">470-790</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://shokutakubin.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">食宅便</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">245-310</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">10-50</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">9-24</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0未満（ケア系）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">690-740</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://muscledeli.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">Muscle Deli</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">350-750</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15-75以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">20-50以上</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">1,109-1,557</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=G5087Q.1.X89994P.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent hover:underline">ヨシケイ</a><img src="https://t.felmat.net/fmimp/G5087Q.X89994P.B1357443" width={1} height={1} alt="" style={{ border: "none" }} /></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">400以下（バランスミールのみ）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">430-920</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://www.coopdeli.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">コープデリ</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">229-496</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">−</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">1.2-3.8</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">464-842</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://www.pal-system.co.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">パルシステム</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">300-500</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">30-50</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15-25</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">580-720</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://t.felmat.net/fmcl?ak=B6814F.1.5108619M.B1357443" target="_blank" rel="nofollow noopener sponsored" className="text-accent hover:underline">ナッシュclub（割引）</a><img src="https://t.felmat.net/fmimp/B6814F.5108619M.B1357443" width={1} height={1} alt="" style={{ border: "none" }} /></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">260-400</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">30以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">14-20</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">492〜（最高ランク）</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://tsurukame-kitchen.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">つるかめキッチン</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">240-300</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">15以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">13</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.0-2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">663-787</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://store.tavenal.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">FIT FOOD HOME</a></td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">310-420</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">16-27</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">18-28</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">1.4-2.1</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">1,188-1,308</td></tr>
<tr><td className="border-b border-warm-border px-3 py-2 font-medium text-sm whitespace-nowrap"><a href="https://gofood.jp/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">GOFOOD</a>（2025年6月30日にサービス終了）</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">200-400</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">10-20</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">20-40</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center">2.5以下</td><td className="border-b border-warm-border px-3 py-2 text-sm text-center font-semibold">サービス終了</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray mt-2">※表の値は、以下の日付に各社の公式サイトで再確認したものです（再確認できなかった値は、後述のとおり2026年5月時点の公開データのままです）。1食価格のMuscle Deli・FIT FOOD HOME・つるかめキッチンは2026年10月14日に再確認しました（Muscle Deliは4プランの単品価格（税込）÷食数（LEAN 15食〜GAIN 5食）、FIT FOOD HOMEは1人前の単品価格（税込1,188円・角煮など一部1,308円。10個まとめ割は1,129円〜）、つるかめキッチンは定期コースの税込価格÷食数（送料無料・バランス栄養御膳21食663円〜たんぱく＆塩分制限7食787円））。栄養値は2026年10月14日に再確認しました（noshは公式基準「糖質30g・塩分2.5g以下」と公式メニュー一覧の主菜88品、まごころケア食は全6コースの基準（健康バランス300kcal以下・カロリー調整240kcal±10%ほか。たんぱく調整食のみ300kcal以上）、ワタミの宅食は各商品の基準（熱量250〜500kcal基準・糖質は手鞠20g/おかず30g/ダブル35g以下・食塩相当量1.5〜4.0g以下）、Muscle Deliは4プランの基準（LOW CARB〜GAIN）、つるかめキッチンは5コースの基準（糖質15g以下は糖質制限気づかい御膳）、FIT FOOD HOMEは公式ストアの主菜19品（複数人前のパックを除く））。2026年10月15日には、ウェルネスダイニングの糖質・たんぱく質（各コースの公式公表の平均値の範囲。基準があるのは糖質＆カロリー制限の糖質15g以下、たんぱく＆塩分調整のたんぱく質10g以下、脂質制限の糖質27g以下・たんぱく質9g以上。厳選栄養バランスは糖質の公表なし）と塩分（6コースの基準：2.0〜2.5g以下）、まごころケア食の塩分（6コースの基準。健康バランス・カロリー調整は2.5g以下、ほかは2.0g以下）を再確認しました。2026年10月16日に公式サイト（6コースの商品ページの栄養表示）で再確認したところ、まごころケア食は1食あたりの平均値を公表しておらず、コース別の基準のみを公表しています。糖質の基準があるのは糖質制限食（15g以下）、たんぱく質の基準があるのはたんぱく調整食（10g以下）のみで、ほかのコースは公表がないため、この2つのみをコース名付きで記載しています（以前の「30-40」「15-20」は公式で確認できない値のため削除しました）。食宅便の塩分の基準はケア系（塩分&カロリーケア・たんぱくケア）の2.0g未満のみで、おまかせコースには基準がありません（10月15日掲載の7品で1.5〜2.4g）。食宅便の糖質（公式の基準は低糖質セレクトの糖質10g以下のみ）、Muscle Deliの塩分、つるかめキッチンのたんぱく質、パルシステム・GOFOODの栄養値は公式で確認できず、5月時点の値のままです。2026年10月19日には、食宅便のkcal・たんぱく質を公式の定期便メニュー一覧（6コース・39品の栄養成分。kcalの基準を公表しているコースはなく、たんぱく質の基準はたんぱくケアの10.2g程度のみ）の最小〜最大に、ワタミの宅食のたんぱく質を各商品の公表値（まごころおかず15g基準・ワタミdeおいしい健康16.2g以上・まごころダブル20g以上。まごころ御膳・まごころ手鞠・まごころ小箱は公表なし）に更新しました。ワタミの宅食の1食価格は2026年10月13日に再確認しました（冷蔵7商品の5日間コースで宅配料込み470〜790円）。食宅便とまごころケア食の1食価格は2026年10月12日に再確認しました（食宅便は7食セット690〜740円、まごころケア食はお得便394〜426円、いずれも送料別）。三ツ星ファームの行は2026年10月9日に再確認し、kcal・糖質・タンパク質を三ツ星基準に、価格を通常の定期便の1食単価に更新しました。塩分は公式に基準の記載が見当たらないため「−」としています。nosh・ナッシュclub・ウェルネスダイニングの価格は2026年10月10日に再確認しました。noshは公式表記の1食単価、ウェルネスダイニングは全6コース・7〜21食の税込価格÷食数で算出し、塩分は各コースの公式基準に更新しています。ウェルネスダイニングのkcalは2026年12月24日に、各コースの公式公表の平均値の範囲（脂質制限は300kcal以下の基準のみ）に更新しました。2026年10月21日には、noshの1食価格（6食719円〜12食612円）、ナッシュclubの最安価格（税込492円）、公式メニュー一覧の主菜85品のkcal・タンパク質（中央50%：259〜396kcal・13.6〜19.3g）を再確認し、表の値と一致しています。最新情報は各公式サイトでご確認ください。</p>
        </section>

        <ServiceCaptureGrid ids={["nosh", "shokutakubin", "mitsuboshi", "yoshikei"]} label="この記事で取り上げている主なサービスの公式サイト" />{/* svc-cap-202610 */}
                {/* eeat-links-202607 */}
        <div className="mt-10 rounded-lg border p-4 text-xs leading-relaxed" style={{ borderColor: "#dde3eb", color: "#6b7785" }}>
          この記事は宅食びより編集部が「<Link href="/methodology/" className="underline">評価方法・データ源</Link>」に基づき、各社公式サイトの一次確認と出典付きの口コミ集約のみで作成しています（編集部による実食レビューは現在未実施・導入準備中）。編集体制は「<Link href="/author/" className="underline">編集部の体制と役割</Link>」をご覧ください。内容の誤りにお気づきの場合は<Link href="/editorial/" className="underline">編集部</Link>までご指摘ください。
        </div>

      </article>
    </>
  );
}
