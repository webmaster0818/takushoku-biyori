# 宅食 1ヶ月 いくら（kwexp 2026-12-04 深夜02時の回「宅食 1ヶ月 いくら」24）
# 各社の料金は data/ryokin-hakusho-2026-07.json（各社公式で確認済み・verified_at つき）から機械計算。
# 送料の前提は lib/hakusho-ship.ts と同じ（つるかめ・メディミール・ウェルネスは定期送料0円）。
# 初回限定・長期継続の約束が要るプラン・まとめ買いは使わない（毎月続けたときの通常の定期価格で計算）
import json
from pathlib import Path

from kwexp_util import table, src, p, h2, h3, a, ul, yen

H = json.load(open(Path(__file__).resolve().parents[2] / "data" / "ryokin-hakusho-2026-07.json", encoding="utf-8"))
B = {b["slug"]: b for b in H["brands"]}
SUB_SHIP = {"tsurukame-kitchen": 0, "medimeal": 0, "wellness-dining": 0}


def plan(slug, name):
    for pl in B[slug]["plans"]:
        if pl["plan_name"] == name:
            return pl
    raise KeyError((slug, name))


def jdate(iso):
    y, m, d = iso.split("-")
    return f"{int(m)}/{int(d)}"


# 冷凍弁当の宅配（1回にまとめて届く型）：通常の定期プラン
FROZEN = [
    ("magokoro-care-shoku", "まごころケア食", "健康バランス食（まごころお得便）21食", "/articles/magokoro-care-reviews/"),
    ("lifemeal", "ライフミール", "定期購入 20食セット", "/articles/lifemeal-kuchikomi/"),
    ("medimeal", "メディミール", "カロリー制限食 21食", "/articles/medimeal-kuchikomi/"),
    ("tsurukame-kitchen", "Dr.つるかめキッチン", "糖質制限気づかい御膳 21食", "/articles/tsurukame-reviews/"),
    ("nosh", "nosh（ナッシュ）", "12食プラン", "/articles/nosh-reviews/"),
    ("wellness-dining", "ウェルネスダイニング", "栄養バランス気配り宅配食 21食", "/articles/wellness-dining-reviews/"),
    ("mitsuboshi-farm", "三ツ星ファーム", "よりどりプラン 21食コース", "/articles/mitsuboshi-farm-reviews/"),
    ("shokutakubin", "食宅便", "おまかせコース 7食（らくらく定期便）", "/articles/shokutakubin-reviews/"),
]
F = []
for slug, name, pname, url in FROZEN:
    pl = plan(slug, pname)
    ship = SUB_SHIP.get(slug, B[slug]["shipping"]["representative_jpy"])
    if slug == "wellness-dining" and pl["meals"] == 7:
        ship = 440
    unit = (pl["price_jpy"] + ship) / pl["meals"]
    F.append(dict(slug=slug, name=name, pname=pname, url=url, meals=pl["meals"], price=pl["price_jpy"], ship=ship, unit=unit, m30=unit * 30, m60=unit * 60, chk=B[slug]["verified_at"]))
F.sort(key=lambda r: r["unit"])
FROZEN_ROWS = [
    [r["name"], f"{r['pname']}（{yen(r['price'])}＋送料{yen(r['ship']) if r['ship'] else '0円'}）", f"約{yen(r['unit'])}", f"約{yen(r['m30'])}", f"約{yen(r['m60'])}", jdate(r["chk"])]
    for r in F
]
LO, HI = F[0], F[-1]

# 冷蔵弁当を地域で届ける型：平日（週5日）×4週＝20食
CHILLED = [
    ("watami-takushoku", "ワタミの宅食", "まごころ小箱（小） 週5日", 5),
    ("watami-takushoku", "ワタミの宅食", "まごころ手鞠 週5日（日替わり5日間コース）", 5),
    ("watami-takushoku", "ワタミの宅食", "まごころおかず 週5日", 5),
    ("coopdeli", "コープデリ（夕食宅配）", "舞菜ミニ弁当", 1),
    ("coopdeli", "コープデリ（夕食宅配）", "舞菜弁当", 1),
    ("ouchi-coop", "おうちコープ（マイシィ）", "きらくコース", 1),
]
C = []
for slug, name, pname, per in CHILLED:
    pl = plan(slug, pname)
    month = pl["price_jpy"] * (4 if per == 5 else 20)
    C.append([name, pname.split("（")[0] if "手鞠" in pname else pname, f"{yen(pl['price_jpy'] / pl['meals'])}", f"約{yen(month)}", jdate(B[slug]["verified_at"])])
C.sort(key=lambda r: int(r[3].replace("約", "").replace("円", "").replace(",", "")))

ARTICLE = {
    "slug": "takushoku-1kagetsu-ikura",
    "component": "Takushoku1KagetsuIkuraPage",
    "name": "宅食の1ヶ月の料金",
    "published": "2026-12-04",
    "title": "宅食は1ヶ月いくら？1日1食・月30食の目安を冷凍弁当8社と冷蔵の毎日配達3社の公式料金で計算",
    "description": f"宅食を1ヶ月続けるといくらかかるかを、各社公式の定期料金と送料から計算しました。冷凍弁当8社は1日1食（月30食）で約{yen(LO['m30'])}〜{yen(HI['m30'])}、冷蔵の毎日配達は平日夕食（月20食）で約9,280円からです。",
    "keywords": "宅食 1ヶ月 いくら, 宅食 月額, 宅配弁当 1ヶ月 料金, 冷凍弁当 月額, 宅食 毎日 料金, 宅食 1日1食 月",
    "cat": "比較・料金データ",
    "cat_id": "hikaku",
    "crumb": "宅食は1ヶ月いくら",
    "toc": [
        ("answer", "宅食の1ヶ月の料金の目安"),
        ("frozen", "冷凍弁当8社：1日1食・2食の月額"),
        ("chilled", "冷蔵の毎日配達：平日夕食の月額"),
        ("keisan", "月額を自分で計算するときの注意"),
        ("faq", "よくある質問（FAQ）"),
        ("summary", "まとめ"),
    ],
    "lead": f'''          <p className="mb-3">
            宅食（宅配弁当）の料金は1食あたりや1セットあたりで表示されることが多く、<strong>1ヶ月続けたらいくらになるか</strong>はすぐにはわかりません。送料が毎回かかるサービスと、定期なら送料無料のサービスがあるため、1食の値段だけでは比べられないこともあります。
          </p>
          <p className="mb-3">
            この記事では、当サイトの{a('/articles/takushoku-ryokin-hakusho/', '宅食料金白書')}で各社の公式サイトから確認した定期料金・送料をもとに、1日1食（月30食）と1日2食（月60食）、平日の夕食だけ（月20食）の場合の月額を計算しました。確認日は表にサービスごとに記載しています。
          </p>''',
    "summary_title": "宅食の1ヶ月の料金（要点）",
    "summary_box": f"冷凍弁当を1日1食（月30食）頼むと、当サイトが計算した8社で送料込み約{yen(LO['m30'])}（{LO['name']}）〜約{yen(HI['m30'])}（{HI['name']}）でした。1日2食なら約2倍です。冷蔵のお弁当を平日の夕食だけ届けてもらう場合は、月20食で約9,280〜14,800円でした。",
    "point_labels": ("◎ 月額を抑えやすい頼み方", "△ 月額が上がりやすい頼み方"),
    "good_points": [
        "1回に届く食数が多いプランを選ぶ",
        "定期で送料が無料になるサービスを選ぶ",
        "平日だけ・夕食だけなど必要な分だけ頼む",
    ],
    "caution_points": [
        "少ない食数のプランを毎週頼む（送料が毎回かかる）",
        "北海道・沖縄など送料が高い地域",
        "都度購入（定期より高いサービスがある）",
    ],
    "body_before_reviews": "\n".join([
        h2("answer", "宅食の1ヶ月の料金の目安"),
        p(f"冷凍弁当の宅配で1日1食を毎日（月30食）頼んだ場合、当サイトが計算した8社の月額は送料込みで約{yen(LO['m30'])}〜{yen(HI['m30'])}でした。もっとも安いのは{LO['name']}、もっとも高いのは{HI['name']}です。1日2食（月60食）にすると、それぞれ約2倍になります。"),
        p("冷蔵のお弁当を地域の配達員が届けるワタミの宅食・コープの夕食宅配は、平日の夕食だけ（週5日×4週＝20食）で約9,280〜14,800円でした。こちらは価格に配達料が含まれています。"),

        h2("frozen", "冷凍弁当8社：1日1食・2食の月額"),
        p("各社の通常の定期プランのうち、1回に届く食数が多いプラン（21食・20食。nosh は12食、食宅便は7食）で計算しました。送料は関東の代表的な料金で、定期の送料が無料のサービスは0円です。1食あたりの安い順に並べています。"),
        table(["サービス", "計算に使ったプラン", "1食（送料込み）", "1日1食・月30食", "1日2食・月60食", "公式確認日"], FROZEN_ROWS),
        src("※当サイト計算: 1食（送料込み）＝（プラン料金＋1回の送料）÷食数、月額＝1食（送料込み）×30食または60食。料金は税込。初回限定価格・長期継続の約束が必要なプラン・まとめ買いは含めていません。月30食はプランの食数で割り切れないため、実際の支払いは届く回数によって前後します。公式確認日は" + a("/articles/takushoku-ryokin-hakusho/", "宅食料金白書") + "の確認日です。"),
        h3("安い順の上位と下位で何が違うか"),
        p(f"{LO['name']}は21食で{yen(LO['price'])}と1セットの価格が安く、送料を足しても1食{yen(LO['unit'])}前後です。一方、上位の価格帯のサービスは、1食あたりの料金が700〜800円台になります。差は月30食でおよそ{yen(HI['m30'] - LO['m30'])}です。"),
        p("同じサービスでも、食数の少ないプランを選ぶと1食あたりの料金が上がり、送料の回数も増えます。たとえば三ツ星ファームのよりどりプランは、21食コースが1食711円、7食コースが1食927円（いずれも送料別・公式表示）です。"),

        h2("chilled", "冷蔵の毎日配達：平日夕食の月額"),
        p("ワタミの宅食・コープデリ（夕食宅配）・おうちコープ（マイシィ）は、冷蔵のお弁当やおかずを平日に届けるサービスです。平日の夕食だけ（週5日×4週＝20食）頼んだ場合で計算しました。"),
        table(["サービス", "商品・コース", "1食", "平日夕食・月20食", "公式確認日"], C),
        src("※当サイト計算: ワタミの宅食は週5日コースの料金×4週、コープデリ・マイシィは1食の料金×20食。いずれも税込・配達料込み（公式表記）。コープデリは2食以上の注文で一部商品が1食24円引、マイシィは2食以上で1食20円引になります（1日1食の計算には含めていません）。お届け地域によって商品・価格が異なる場合があります。"),
        p("冷蔵の毎日配達は、届いたその日に食べるため冷凍庫の空きがいらない一方、配達エリアが限られます。エリアの調べ方は" + a("/articles/chikaku-takuhai-bento/", "近くの宅配弁当の探し方") + "で扱っています。"),

        h2("keisan", "月額を自分で計算するときの注意"),
        ul([
            "送料は1回のお届けごとにかかる。少ない食数を毎週頼むと、月の送料が大きくなる",
            "北海道・沖縄・離島は送料が高い（三ツ星ファームは2,500円など）",
            "初回だけ安いお試し価格は、2回目以降の月額には含まれない",
            "後払いや代金引換を選ぶと、1回ごとに手数料がかかることがある",
            "定期の送料無料や割引は、定期便で続けることが条件",
        ]),
        p("送料の地域差は" + a("/articles/souryou-yasui-ranking/", "送料が安い宅配弁当") + "、後払いの手数料は" + a("/articles/takushoku-atobarai/", "後払いできる宅食") + "、初回のお試し価格は" + a("/articles/otameshi-set-osusume/", "お試しセットの比較") + "で扱っています。"),
    ]),
    "faq": [
        ("宅食は1ヶ月いくらかかりますか？", f"冷凍弁当を1日1食（月30食）頼むと、当サイトが計算した8社で送料込み約{yen(LO['m30'])}〜{yen(HI['m30'])}でした。冷蔵のお弁当を平日の夕食だけ（月20食）頼む場合は約9,280〜14,800円です。"),
        ("1ヶ月でいちばん安い宅食はどこですか？", f"当サイトの計算（通常の定期プラン・関東の送料）では、冷凍弁当は{LO['name']}の21食プランが1食約{yen(LO['unit'])}・月30食で約{yen(LO['m30'])}でした。冷蔵の毎日配達では、コープデリの舞菜ミニ弁当（1食464円）が平日20食で約9,280円でした。"),
        ("1日2食・3食を宅食にするといくらですか？", "1日2食なら月60食で、1日1食の月額の約2倍です。1日3食は月90食になり、冷凍庫に入る量や配送回数も考える必要があります。"),
        ("月額を安くするコツはありますか？", "1回に届く食数が多いプランを選ぶこと、定期で送料が無料になるサービスを選ぶことで、1食あたりの料金が下がります。ただし冷凍庫の空きが必要になるため、保存できる量も確認してください。"),
    ],
    "summary": "\n".join([
        h2("summary", "まとめ"),
        p(f"宅食を1ヶ月続けたときの料金は、冷凍弁当を1日1食（月30食）で約{yen(LO['m30'])}〜{yen(HI['m30'])}、冷蔵のお弁当を平日夕食（月20食）で約9,280〜14,800円でした（当サイト計算）。プランの食数と送料で月額が大きく変わります。"),
        p("料金・送料は改定されることがあります。申し込む前に、各社の公式サイトで最新の料金をご確認ください。"),
    ]),
    "related": [
        ("/articles/takushoku-ryokin-hakusho/", "宅食料金白書"),
        ("/articles/souryou-yasui-ranking/", "送料が安い宅配弁当"),
        ("/articles/1shoku-200yen-dai/", "1食200円台の宅配弁当"),
        ("/articles/takushoku-atobarai/", "後払いできる宅食"),
        ("/articles/chikaku-takuhai-bento/", "近くの宅配弁当の探し方"),
        ("/articles/takushoku-towa/", "宅食とは"),
    ],
}
