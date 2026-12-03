# SEO-CHANGELOG — takehomepal.com

每次 SEO 调整记一条：做了什么、为什么、预期、复查日 + 看什么指标。到复查日补结果（✅ / ❌ / ➖ + 原因）。

## 基线（2026-11-18，GSC 10-21 ～ 11-17 共 28 天）

- 曝光 2,354、点击 0、平均排名约 48
- 有曝光的页只有 8 个：奖金 564 / $65k 时薪 554 / NY 工资 448 / 加班 446 / 加班免税 238 / 1099 72 / 工资主页 14
- 收录：sitemap 35 个网址里**只收录 11 个**；16 个「已发现 - 尚未编入索引」（TX/FL/WA/NV/NH/WY/AK 工资页、TX 奖金页、加州加班页、时薪换算 hub + 6 个子页）；8 个「Google 不知道这个网址」（CA/TN/SD 工资页、NY 奖金页、$20/$35/hr、$50k 子页、terms）
- 离第一页最近：奖金页 bonus tax rate 2026 calculator 10.6 名（27 曝光）、bonus calculator 15.9、relocation bonus tax calculator 16.3（17 曝光）、bonus withholding calculator 10.8
- 泛词落到 NY 页：take home pay calculator 19.2 名、pay after tax calculator 15.5 名——全国工资页和首页标题 / H1 都没带这些词

## 2026-11-18 · 首页链到全部页 + 标题对准大词 + 奖金页补搬家费 / 签约奖金

- **首页**（`/`）
  - title 从「takehomepal — See your real take-home pay」改成「Take-Home Pay Calculator 2026 — Paycheck, Bonus & 1099 Tax | takehomepal」；H1 前面加「Take-home pay calculator:」
  - 新增两组入口：NY / TX 奖金页 + 加州加班页、10 个时薪换算子页（之前首页没链到它们）
  - 加 Organization + WebSite JSON-LD；免责声明写上税数核对日期
  - 为什么：没收录的 24 页大多只有深层入链；首页是谷歌最常抓的页。泛词 take home pay calculator 现在落在 NY 页
- **全国工资页**（`/paycheck-calculator/`）：title「Paycheck Calculator 2026 — Take-Home Pay After Taxes」，H1「Paycheck calculator 2026: your take-home pay after taxes.」（原 H1「What you earn, minus what they take.」不含关键词）
- **奖金页**（`/bonus-tax-calculator/`）：新增「Relocation bonus tax calculator」「Signing bonus and commission tax」两节 + 2 条 FAQ。搬家费按补充工资、OBBBA 后搬家报销免税永久取消（只剩现役军人 / 情报机构）——来源 IRS Pub 15（2026）补充工资定义、Pub 15-B（2026）。示例数字从 federal.json 算
- 预期：未收录页 2–3 周内开始收录；奖金页 relocation bonus 词进前 10；take home pay calculator 改由首页或工资主页接
- 复查 📅 2026-12-02：跑 GSC 搜索词 × 页面 + 对 sitemap 全量 URL Inspection，看收录数（基线 11/35）、relocation bonus tax calculator 排名（基线 16.3）、take home pay calculator 落哪页 / 排名（基线 NY 页 19.2）
- **结果**（12-03 复查，GSC 11-18～12-01 共 14 天 + sitemap 35 个网址全量 URL Inspection）：**没起色，反而更差**。收录仍 11/35（20 个「Discovered - not indexed」、4 个「URL is unknown」：加州加班页、TX 工资页、NY 奖金页、$40/hr）；14 天 491 曝光 / 1 点击（还是 /contact/）/ 平均第 64.7 名（基线 28 天 2,354 曝光、第 48 名，按天算曝光掉了约六成）；relocation bonus tax calculator 只剩 2 曝光、第 36.5（基线 16.3）；take home pay calculator 0 曝光，首页只接到「1099 take home pay calculator」第 33.7。奖金页 175 / 40.9、加班页 182 / 78.7。判断：首页改链没让 Google 来抓深层页，站没权重（外链只核实上线 5 个目录），且 11 月起 Google 核心更新期整体被压。下一步不再改页面，等 12 月核心更新结束再看一次；不加新页
