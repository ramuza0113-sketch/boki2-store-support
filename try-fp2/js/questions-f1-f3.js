window.FPApp = window.FPApp || {};
window.FPApp.questions = window.FPApp.questions || [];
(function () {
  function pick(arr, useShuffle) { return useShuffle ? arr[Math.floor(Math.random() * arr.length)] : arr[0]; }
  function fmt(n) { return Number(n).toLocaleString("ja-JP"); }

  window.FPApp.questions.push(
    // =========================================================================
    // Stage 1: ライフプランニングと資金計画 (1-1 〜 1-6)
    // =========================================================================

    // --- 1-1: 関連法規・キャッシュフロー表・個人バランスシート ---
    {
      id: "q-1-1-1", lessonId: "1-1", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "関連法規"], prerequisiteLessons: ["1-1"],
      question: "税理士資格を持たないファイナンシャル・プランナー（FP）が、顧客に対して行う行為のうち、[[関連法規]]（税理士法）に抵触しないものはどれか。",
      options: [
        "顧客の源泉徴収票をもとに確定申告書を代理で作成する",
        "顧客の具体的な所得額を用いて、最も節税効果が高い医療費控除の申告額を算定する",
        "仮定の数値と公的な税率表を用いて、所得税の計算の仕組みを一般的に解説する",
        "税務署の調査に立ち会い、顧客に代わって税務上の主張を行う"
      ],
      answerIndex: 2,
      explanation: "仮定の事例による一般的な税制の仕組みの説明であれば、無資格のFPでも行うことができます。個別具体的な税務相談・税務書類の作成・税務代理は税理士の独占業務です。",
      commonMistake: "無償であっても、個別具体的な税務相談や申告書作成を行うと税理士法違反になります。"
    },
    {
      id: "q-1-1-2", lessonId: "1-1", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "関連法規"], prerequisiteLessons: ["1-1"],
      question: "FPの業務と[[関連法規]]に関する記述として、最も不適切なものはどれか。",
      options: [
        "弁護士資格を有しないFPは、報酬を得る目的で顧客の遺産分割協議の代理を行ってはならない",
        "生命保険募集人の登録を受けていないFPは、生命保険商品の募集・勧誘を行ってはならない",
        "金融商品取引業の登録を受けていないFPは、有料で特定の個別株式の売買タイミングを助言してはならない",
        "社会保険労務士資格を有しないFPは、公的年金の一般的な受給要件についても顧客に説明してはならない"
      ],
      answerIndex: 3,
      explanation: "公的年金の一般的な受給要件や制度の説明は、社労士資格がないFPでも可能です。個別の裁定請求書の作成や提出代行などが社会保険労務士法の独占業務にあたります。",
      commonMistake: "すべての独占業務において「一般的な制度解説＝可」「個別具体的な手続・代理・助言＝不可」が原則です。"
    },
    {
      id: "q-1-1-3", lessonId: "1-1", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "キャッシュフロー表"], prerequisiteLessons: ["1-1"],
      question: "[[キャッシュフロー表]]の作成ルールに関する記述として、最も適切なものはどれか。",
      options: [
        "収入欄には、源泉徴収前の額面給与（税込年収）を記入する",
        "変動率を加味する金額は、通常、基準年の現在価値に（1＋変動率）の経過年数乗を掛けて算出する",
        "住宅ローン返済額は、毎年の年間収支に含めず個人バランスシートのみで管理する",
        "貯蓄残高は、前年末の貯蓄残高にその年の年間収支を加減算するだけで、運用利回りは一切考慮しない"
      ],
      answerIndex: 1,
      explanation: "[[キャッシュフロー表]]で将来の金額を予測する際は、現在価値×（1＋変動率）のn乗で複利計算します。収入は[[可処分所得]]（手取り）を用い、貯蓄残高には運用利回りも反映します。",
      commonMistake: "貯蓄残高の計算式は「前年末残高×（1＋運用利率）±当年収支」です。"
    },
    {
      id: "q-1-1-4", lessonId: "1-1", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "個人バランスシート"], prerequisiteLessons: ["1-1"],
      question: "[[個人バランスシート]]の作成に関する記述として、最も不適切なものはどれか。",
      options: [
        "保有する上場株式や投資信託は、取得価額ではなく作成時点の時価で計上する",
        "自宅不動産の価額は、購入価格ではなく作成時点の時価評価額を計上する",
        "生命保険の解約返戻金相当額は、資産の部に計上することができる",
        "住宅ローンの残高は、当初借入額を負債の部に計上する"
      ],
      answerIndex: 3,
      explanation: "[[個人バランスシート]]の負債の部には、当初借入額ではなく作成時点の「元金残高」を計上します。資産も負債も時価（現在残高）ベースで把握するのが原則です。",
      commonMistake: "純資産＝資産合計−負債合計で算出されます。"
    },
    {
      id: "q-1-1-5", lessonId: "1-1", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "可処分所得"], prerequisiteLessons: ["1-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { income: 680, shotoku: 32, jumin: 38, social: 98, lifeIns: 24 },
          { income: 750, shotoku: 40, jumin: 45, social: 108, lifeIns: 30 },
          { income: 560, shotoku: 20, jumin: 28, social: 82, lifeIns: 18 }
        ], useShuffle);
        const ans = s.income - (s.shotoku + s.jumin + s.social);
        return {
          question: `年間給与収入${s.income}万円、所得税${s.shotoku}万円、住民税${s.jumin}万円、社会保険料${s.social}万円、生命保険料支払額${s.lifeIns}万円の会社員の[[可処分所得]]（万円）を求めなさい。`,
          fields: [{ label: "可処分所得", answer: ans, unit: "万円" }],
          explanation: `[[可処分所得]]＝年収−(所得税＋住民税＋社会保険料)＝${s.income}−(${s.shotoku}＋${s.jumin}＋${s.social})＝${ans}万円です。生命保険料は支出であり差し引きません。`,
          commonMistake: "生命保険料や住宅ローン返済額は控除項目ではなく家計支出として扱います。"
        };
      }
    },
    {
      id: "q-1-1-6", lessonId: "1-1", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "個人バランスシート"], prerequisiteLessons: ["1-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { deposit: 450, stock: 300, ins: 150, house: 3200, loan: 2100, car: 120 },
          { deposit: 600, stock: 450, ins: 200, house: 3800, loan: 2400, car: 150 },
          { deposit: 350, stock: 250, ins: 100, house: 2800, loan: 1900, car: 80 }
        ], useShuffle);
        const assets = s.deposit + s.stock + s.ins + s.house;
        const debts = s.loan + s.car;
        const ans = assets - debts;
        return {
          question: `預貯金${s.deposit}万円、株式（時価）${s.stock}万円、生命保険解約返戻金${s.ins}万円、自宅（時価）${s.house}万円、住宅ローン残高${s.loan}万円、自動車ローン残高${s.car}万円の家庭における[[個人バランスシート]]の純資産（万円）を求めなさい。`,
          fields: [{ label: "純資産", answer: ans, unit: "万円" }],
          explanation: `資産合計は${s.deposit}＋${s.stock}＋${s.ins}＋${s.house}＝${fmt(assets)}万円、負債合計は${s.loan}＋${s.car}＝${fmt(debts)}万円です。よって純資産＝${fmt(assets)}−${fmt(debts)}＝${fmt(ans)}万円（${ans}万円）となります。`,
          commonMistake: "生命保険の解約返戻金相当額は資産に含めます。"
        };
      }
    },

    // --- 1-2: 6つの係数と複合係数 ---
    {
      id: "q-1-2-1", lessonId: "1-2", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "終価係数", "現価係数"], prerequisiteLessons: ["1-2"],
      question: "10年後に500万円を準備するために、年利2%で複利運用した場合に「現時点でまとめて用意すべき元本」を求める際に用いる係数はどれか。",
      options: [
        "[[終価係数]]",
        "[[現価係数]]",
        "[[減債基金係数]]",
        "[[年金現価係数]]"
      ],
      answerIndex: 1,
      explanation: "将来の目標額を達成するために「今いくら一括で必要か」を求めるには[[現価係数]]を掛けます。現在の元本から将来の金額を求めるのが[[終価係数]]です。",
      commonMistake: "毎年の積立額を求める[[減債基金係数]]と混同しないよう注意しましょう。"
    },
    {
      id: "q-1-2-2", lessonId: "1-2", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "年金終価係数", "減債基金係数"], prerequisiteLessons: ["1-2"],
      question: "毎年年末に一定額を積み立てて年利3%で15年間複利運用した場合の「将来の積立合計額」を求める係数はどれか。",
      options: [
        "[[年金終価係数]]",
        "[[年金現価係数]]",
        "[[減債基金係数]]",
        "[[資本回収係数]]"
      ],
      answerIndex: 0,
      explanation: "毎年一定額を積み立てたときの将来の合計額を求めるには[[年金終価係数]]を使います。将来の目標額から毎年の積立額を逆算するのが[[減債基金係数]]です。",
      commonMistake: "「毎年積立→将来合計」は[[年金終価係数]]、「将来目標→毎年積立」は[[減債基金係数]]です。"
    },
    {
      id: "q-1-2-3", lessonId: "1-2", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "資本回収係数", "年金現価係数"], prerequisiteLessons: ["1-2"],
      question: "65歳から20年間にわたり毎年120万円の老後資金を年利2%で複利運用しながら受け取るため、65歳時点で必要な原資を求める係数はどれか。",
      options: [
        "[[資本回収係数]]",
        "[[終価係数]]",
        "[[年金現価係数]]",
        "[[減債基金係数]]"
      ],
      answerIndex: 2,
      explanation: "将来にわたって毎年一定額を受け取るために「今（取り崩し開始時点に）いくら原資が必要か」を求めるには[[年金現価係数]]を用います。",
      commonMistake: "逆に手元の原資から毎年の受取額（または借入金の年間返済額）を求めるのが[[資本回収係数]]です。"
    },
    {
      id: "q-1-2-4", lessonId: "1-2", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "資本回収係数"], prerequisiteLessons: ["1-2"],
      question: "2,000万円を年利2%・返済期間25年（元利均等・年1回返済）で借り入れた場合の「毎年の返済額」を求めるために用いる係数はどれか。",
      options: [
        "[[現価係数]]",
        "[[年金終価係数]]",
        "[[年金現価係数]]",
        "[[資本回収係数]]"
      ],
      answerIndex: 3,
      explanation: "借入金の元利均等返済における毎年の返済額を求める際も、元本を取り崩す場合と同様に[[資本回収係数]]を用います。",
      commonMistake: "「取崩額」「返済額」ときたら[[資本回収係数]]と即答できるようにしましょう。"
    },
    {
      id: "q-1-2-5", lessonId: "1-2", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "終価係数", "年金終価係数"], prerequisiteLessons: ["1-2"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { lump: 300, shuka: 1.219, yearly: 50, nenkinShuka: 10.95 },
          { lump: 200, shuka: 1.219, yearly: 60, nenkinShuka: 10.95 },
          { lump: 400, shuka: 1.219, yearly: 40, nenkinShuka: 10.95 }
        ], useShuffle);
        const part1 = Math.round(s.lump * s.shuka * 10) / 10;
        const part2 = Math.round(s.yearly * s.nenkinShuka * 10) / 10;
        const ans = Math.round(part1 + part2);
        return {
          question: `現在手元にある${s.lump}万円を年利2%で10年間複利運用しつつ、毎年年末に${s.yearly}万円を同じく年利2%で10年間積み立てたときの10年後の合計額を求めなさい（1万円未満四捨五入）。【年利2%・10年：[[終価係数]]1.219、[[年金終価係数]]10.950】`,
          fields: [{ label: "10年後の合計額", answer: ans, unit: "万円" }],
          explanation: `一括運用分：${s.lump}×1.219＝${part1}万円、積立運用分：${s.yearly}×10.950＝${part2}万円。合計${(part1 + part2).toFixed(1)}万円を四捨五入して${ans}万円です。`,
          commonMistake: "一括元本には[[終価係数]]、毎年の積立額には[[年金終価係数]]と別々の係数を掛けます。"
        };
      }
    },
    {
      id: "q-1-2-6", lessonId: "1-2", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "年金現価係数", "減債基金係数"], prerequisiteLessons: ["1-2"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { annual: 100, nenkinGenka: 8.983, gensai: 0.0913 },
          { annual: 150, nenkinGenka: 8.983, gensai: 0.0913 },
          { annual: 200, nenkinGenka: 8.983, gensai: 0.0913 }
        ], useShuffle);
        const needed = Math.round(s.annual * s.nenkinGenka * 10) / 10;
        const ans = Math.round(needed * s.gensai);
        return {
          question: `65歳から10年間、毎年${s.annual}万円を受け取るために必要な原資を65歳までに積み立てる場合、55歳から10年間（年利2%）の毎年の積立額を求めなさい（1万円未満四捨五入）。【年利2%・10年：[[年金現価係数]]8.983、[[減債基金係数]]0.0913】`,
          fields: [{ label: "毎年の積立額", answer: ans, unit: "万円" }],
          explanation: `まず65歳時点で必要な原資は${s.annual}×8.983＝${needed}万円（[[年金現価係数]]）。次に10年間でその金額を作る毎年の積立額は${needed}×0.0913＝${(needed * s.gensai).toFixed(2)}万円（[[減債基金係数]]）となり、四捨五入して${ans}万円です。`,
          commonMistake: "2段階の複合係数の問題では、「原資を求める→毎年の積立額を求める」の順で整理します。"
        };
      }
    },

    // --- 1-3: 公的医療保険 ---
    {
      id: "q-1-3-1", lessonId: "1-3", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "任意継続被保険者"], prerequisiteLessons: ["1-3"],
      question: "健康保険の[[任意継続被保険者]]制度に関する記述として、最も適切なものはどれか。",
      options: [
        "資格喪失日の前日まで継続して6カ月以上の被保険者期間が必要である",
        "資格喪失日（退職日の翌日）から20日以内に申請手続きを行う必要がある",
        "任意継続期間中の保険料は、退職前と同様に事業主が半額を負担する",
        "任意継続被保険者でいられる期間は、最長で1年間である"
      ],
      answerIndex: 1,
      explanation: "[[任意継続被保険者]]になるには、資格喪失日の前日まで継続2カ月以上の加入があり、資格喪失日から20日以内に申請します。最長2年間継続可能で、保険料は全額自己負担（上限あり）です。",
      commonMistake: "申請期限の起算日は「退職日」ではなく「資格喪失日（退職日の翌日）」です。"
    },
    {
      id: "q-1-3-2", lessonId: "1-3", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "傷病手当金"], prerequisiteLessons: ["1-3"],
      question: "全国健康保険協会（協会けんぽ）の[[傷病手当金]]に関する記述として、最も不適切なものはどれか。",
      options: [
        "業務外の事由による病気やケガのため労務不能となったことが支給要件である",
        "連続する3日間の待期期間を経た後、4日目から支給される",
        "支給期間は、同一の傷病について支給開始日から「通算」して1年6カ月間である",
        "支給額は、1日あたり直近12カ月間の標準報酬月額平均÷30の1/2相当額である"
      ],
      answerIndex: 3,
      explanation: "[[傷病手当金]]の1日あたりの支給額は、支給開始日以前12カ月間の標準報酬月額平均÷30の「2/3相当額」です。1/2ではありません。",
      commonMistake: "2022年改正により、支給期間は「起算して1年6カ月」から「通算して1年6カ月」に変わりました。"
    },
    {
      id: "q-1-3-3", lessonId: "1-3", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "高額療養費制度"], prerequisiteLessons: ["1-3"],
      question: "[[高額療養費制度]]に関する記述として、最も適切なものはどれか。",
      options: [
        "入院時の食事代（食費標準負担額）や差額ベッド代も、高額療養費の対象に含まれる",
        "同一世帯で同月に同じ医療保険に加入する70歳未満の家族の場合、自己負担額が1人21,000円以上であれば合算できる",
        "過去24カ月間に3回以上高額療養費の支給を受けると、4回目から多数回該当として上限額が引き下げられる",
        "あらかじめマイナ保険証や限度額適用認定証を提示しても、窓口負担は必ず3割の全額を支払う必要がある"
      ],
      answerIndex: 1,
      explanation: "70歳未満の世帯合算は、同月・同一医療保険で1人あたり21,000円以上の自己負担が対象です。差額ベッド代・食事代は対象外で、多数回該当は直近12カ月間に3回以上（4回目から）です。",
      commonMistake: "「過去12カ月間に3回以上→4回目から軽減」の数字は頻出です。"
    },
    {
      id: "q-1-3-4", lessonId: "1-3", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "任意継続被保険者", "傷病手当金"], prerequisiteLessons: ["1-3"],
      question: "公的医療保険の各種給付に関する記述として、最も適切なものはどれか。",
      options: [
        "国民健康保険には、被保険者が病気で仕事を休んだ際の傷病手当金が法定給付として必ず含まれている",
        "被保険者が出産した際の出産手当金は、国民健康保険の被保険者にも支給される",
        "出産育児一時金の支給額は、産科医療補償制度加算対象出産の場合、原則として1児につき50万円である",
        "任意継続被保険者は、資格取得後に新たに発症した病気についても傷病手当金を受給できる"
      ],
      answerIndex: 2,
      explanation: "出産育児一時金は原則1児につき50万円（2023年4月以降）です。国民健康保険には法定の傷病手当金・出産手当金はなく、[[任意継続被保険者]]も新規の傷病手当金は対象外です。",
      commonMistake: "出産育児一時金（50万円）と出産手当金（賃金日額の2/3）を混同しないようにしましょう。"
    },
    {
      id: "q-1-3-5", lessonId: "1-3", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "高額療養費制度"], prerequisiteLessons: ["1-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { total: 1000000 },
          { total: 1200000 },
          { total: 800000 }
        ], useShuffle);
        const ans = 80100 + Math.round((s.total - 267000) * 0.01);
        return {
          question: `70歳未満の会社員（年収約370万〜約770万円区分）の同月の総医療費が${fmt(s.total)}円（自己負担3割）だった場合、[[高額療養費制度]]適用後の自己負担限度額（円）を求めなさい。【計算式：80,100円＋(総医療費−267,000円)×1%】`,
          fields: [{ label: "自己負担限度額", answer: ans, unit: "円" }],
          explanation: `80,100円＋(${fmt(s.total)}−267,000円)×1%＝80,100＋${fmt((s.total - 267000) * 0.01)}＝${fmt(ans)}円（${ans}円）となります。窓口負担3割との差額が払い戻されます。`,
          commonMistake: "式に代入するのは窓口負担（3割）ではなく「総医療費（10割）」です。"
        };
      }
    },
    {
      id: "q-1-3-6", lessonId: "1-3", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "傷病手当金"], prerequisiteLessons: ["1-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { avgMonthly: 360000, days: 15 },
          { avgMonthly: 300000, days: 20 },
          { avgMonthly: 450000, days: 12 }
        ], useShuffle);
        const daily = Math.round((s.avgMonthly / 30) * (2 / 3));
        const ans = daily * s.days;
        return {
          question: `直近12カ月間の標準報酬月額平均が${fmt(s.avgMonthly)}円の会社員が、待期期間3日を経て${s.days}日間労務不能となり給与が支給されなかった場合、受け取れる[[傷病手当金]]の合計額（円）を求めなさい。`,
          fields: [{ label: "傷病手当金合計", answer: ans, unit: "円" }],
          explanation: `1日あたりの[[傷病手当金]]は${fmt(s.avgMonthly)}÷30×2/3＝${fmt(daily)}円です。${s.days}日分では${fmt(daily)}×${s.days}＝${fmt(ans)}円（${ans}円）となります。`,
          commonMistake: "最初の連続3日間（待期期間）は支給日数に含まれません。"
        };
      }
    },

    // --- 1-4: 雇用保険・労災保険 ---
    {
      id: "q-1-4-1", lessonId: "1-4", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "育児休業給付金"], prerequisiteLessons: ["1-4"],
      question: "雇用保険の[[育児休業給付金]]に関する記述として、最も適切なものはどれか。",
      options: [
        "支給額は、育児休業開始から終了までの全期間にわたり休業開始時賃金日額×支給日数の67%である",
        "育児休業期間中の健康保険料および厚生年金保険料は、原則として本人負担分・事業主負担分ともに免除される",
        "支給期間は原則として子が3歳に達する日までである",
        "育児休業給付金は、所得税の雑所得として課税対象となる"
      ],
      answerIndex: 1,
      explanation: "育休期間中の社会保険料は、本人分・会社分ともに免除されます。支給率は開始から180日まで67%、181日以降50%で、給付金自体は非課税です。",
      commonMistake: "雇用保険から支給される給付金（基本手当・育休給付金・教育訓練給付金）は原則すべて非課税です。"
    },
    {
      id: "q-1-4-2", lessonId: "1-4", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "教育訓練給付金"], prerequisiteLessons: ["1-4"],
      question: "雇用保険の[[教育訓練給付金]]における各区分の組合せとして、最も適切なものはどれか。",
      options: [
        "一般教育訓練給付金：受講費用の20%（上限10万円）",
        "一般教育訓練給付金：受講費用の40%（上限20万円）",
        "特定一般教育訓練給付金：受講費用の20%（上限10万円）",
        "特定一般教育訓練給付金：受講費用の70%（上限56万円）"
      ],
      answerIndex: 0,
      explanation: "[[教育訓練給付金]]は、一般が経費の20%（上限10万円）、特定一般が40%（上限20万円）、専門実践が段階的加算を含め最大80%相当です。",
      commonMistake: "一般（20%・10万）と特定一般（40%・20万）を2倍の関係で覚えましょう。"
    },
    {
      id: "q-1-4-3", lessonId: "1-4", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "育児休業給付金"], prerequisiteLessons: ["1-4"],
      question: "雇用保険の基本手当（失業手当）に関する記述として、最も不適切なものはどれか。",
      options: [
        "受給期間は原則として離職日の翌日から1年間である",
        "自己都合退職の場合、原則として離職の日以前2年間に被保険者期間が通算12カ月以上必要である",
        "会社都合（特定受給資格者）の場合、離職の日以前1年間に被保険者期間が通算6カ月以上であれば受給できる",
        "雇用保険の基本手当には、所得税・住民税が源泉徴収される"
      ],
      answerIndex: 3,
      explanation: "雇用保険の基本手当は非課税であり、所得税・住民税はかかりません。",
      commonMistake: "「自己都合＝2年で12カ月以上」「特定受給資格者＝1年で6カ月以上」の要件は頻出です。"
    },
    {
      id: "q-1-4-4", lessonId: "1-4", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "教育訓練給付金"], prerequisiteLessons: ["1-4"],
      question: "労働者災害補償保険（労災保険）に関する記述として、最も適切なものはどれか。",
      options: [
        "保険料は労働者と事業主が折半して負担する",
        "アルバイトやパートタイマーは原則として労災保険の適用対象外である",
        "業務上の事由による傷病だけでなく、合理的な経路による通勤途上の災害も対象となる",
        "休業補償給付は、待期期間3日を経て4日目から給付基礎日額の60%のみが支給され、特別支給金はない"
      ],
      answerIndex: 2,
      explanation: "労災保険は業務災害と通勤災害が対象で、保険料は全額事業主負担です。雇用形態を問わず原則すべての労働者が適用対象で、休業4日目から60%＋特別支給金20%（計80%）が支給されます。",
      commonMistake: "労災保険の保険料は全額事業主負担（労働者負担0円）です。"
    },
    {
      id: "q-1-4-5", lessonId: "1-4", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "育児休業給付金"], prerequisiteLessons: ["1-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { daily: 10000, period: "first" },
          { daily: 12000, period: "second" },
          { daily: 9000, period: "first" }
        ], useShuffle);
        const rate = s.period === "first" ? 0.67 : 0.5;
        const rateLabel = s.period === "first" ? "67%" : "50%";
        const periodLabel = s.period === "first" ? "開始から180日以内" : "開始から181日以降";
        const ans = Math.round(s.daily * 30 * rate);
        return {
          question: `休業開始時賃金日額が${fmt(s.daily)}円の労働者が育児休業を取得した場合、${periodLabel}における1支給単位期間（30日分）の[[育児休業給付金]]の支給額（円）を求めなさい。`,
          fields: [{ label: "給付金支給額", answer: ans, unit: "円" }],
          explanation: `${periodLabel}の給付率は${rateLabel}です。${fmt(s.daily)}円×30日×${rateLabel}＝${fmt(ans)}円（${ans}円）となります。`,
          commonMistake: "180日までは67%、181日以降は50%の2段階率を正確に使い分けましょう。"
        };
      }
    },
    {
      id: "q-1-4-6", lessonId: "1-4", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "教育訓練給付金"], prerequisiteLessons: ["1-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { type: "一般", cost: 600000, rate: 0.2, cap: 100000 },
          { type: "一般", cost: 350000, rate: 0.2, cap: 100000 },
          { type: "特定一般", cost: 600000, rate: 0.4, cap: 200000 }
        ], useShuffle);
        const raw = Math.round(s.cost * s.rate);
        const ans = Math.min(raw, s.cap);
        return {
          question: `雇用保険の${s.type}教育訓練講座を受講し、教育訓練経費として${fmt(s.cost)}円を支払った場合に支給される[[教育訓練給付金]]（円）を求めなさい。`,
          fields: [{ label: "教育訓練給付金", answer: ans, unit: "円" }],
          explanation: `${s.type}教育訓練給付金は経費の${s.rate * 100}%（上限${fmt(s.cap)}円）です。${fmt(s.cost)}円×${s.rate * 100}%＝${fmt(raw)}円となり、上限を適用すると${fmt(ans)}円（${ans}円）です。`,
          commonMistake: "上限額（一般10万円・特定一般20万円）を超える部分は支給されません。"
        };
      }
    },

    // --- 1-5: 公的年金 ---
    {
      id: "q-1-5-1", lessonId: "1-5", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "加給年金", "振替加算"], prerequisiteLessons: ["1-5"],
      question: "[[加給年金]]および[[振替加算]]に関する記述として、最も不適切なものはどれか。",
      options: [
        "加給年金を受け取るには、原則として厚生年金保険の被保険者期間が20年以上あることが必要である",
        "加給年金の対象となる配偶者は、原則として65歳未満で生計維持要件を満たす必要がある",
        "加給年金の対象配偶者が65歳に達すると、加給年金は終了し配偶者自身の老齢基礎年金に振替加算が加算されることがある",
        "振替加算は、配偶者が自身の老齢厚生年金を受給する権利を取得したときに加算される"
      ],
      answerIndex: 3,
      explanation: "[[振替加算]]は、[[加給年金]]の対象だった配偶者が65歳になって自身の「老齢基礎年金」を受給するときに加算されます。老齢厚生年金ではありません。",
      commonMistake: "[[加給年金]]は「厚生年金20年以上」の人に加算、[[振替加算]]は配偶者の「老齢基礎年金」に加算と整理しましょう。"
    },
    {
      id: "q-1-5-2", lessonId: "1-5", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "在職老齢年金"], prerequisiteLessons: ["1-5"],
      question: "[[在職老齢年金]]の仕組みに関する記述として、最も適切なものはどれか。",
      options: [
        "基本月額と総報酬月額相当額の合計が支給停止調整額を超えた場合、老齢基礎年金から支給停止される",
        "基本月額と総報酬月額相当額の合計が支給停止調整額を超えた場合、超過分の全額相当が支給停止される",
        "基本月額と総報酬月額相当額の合計が支給停止調整額を超えた場合、超過分の2分の1相当額の老齢厚生年金が支給停止される",
        "総報酬月額相当額には、直近1年間の賞与は含まれない"
      ],
      answerIndex: 2,
      explanation: "[[在職老齢年金]]は、基本月額＋総報酬月額相当額が支給停止調整額を超えると、超過分の1/2相当額の「老齢厚生年金」が支給停止されます。老齢基礎年金は減額されません。",
      commonMistake: "総報酬月額相当額＝その月の標準報酬月額＋その月以前1年間の標準賞与額合計÷12です。"
    },
    {
      id: "q-1-5-3", lessonId: "1-5", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "繰上げ・繰下げ受給"], prerequisiteLessons: ["1-5"],
      question: "老齢年金の[[繰上げ・繰下げ受給]]に関する記述として、最も適切なものはどれか。",
      options: [
        "繰上げ受給をすると、1カ月あたり0.7%減額され、60歳から受給した場合は42%減額される",
        "繰下げ受給をすると、1カ月あたり0.7%増額され、75歳まで繰り下げた場合は最大84%増額される",
        "繰上げ受給は、老齢基礎年金と老齢厚生年金を別々の時期に請求することができる",
        "繰下げ受給は、老齢基礎年金と老齢厚生年金を必ず同時に請求しなければならない"
      ],
      answerIndex: 1,
      explanation: "繰下げ受給は1カ月あたり0.7%増額（65歳から75歳までの120カ月で最大84%増）。繰上げは1カ月あたり0.4%減額（最大24%減）です。",
      commonMistake: "「繰上げ＝原則同時」「繰下げ＝別々に選択可」の対比は鉄板ひっかけです。"
    },
    {
      id: "q-1-5-4", lessonId: "1-5", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "加給年金"], prerequisiteLessons: ["1-5"],
      question: "遺族厚生年金の受給要件および支給内容に関する記述として、最も不適切なものはどれか。",
      options: [
        "遺族厚生年金の額は、原則として死亡した人の老齢厚生年金の報酬比例部分の4分の3相当額である",
        "夫が死亡した当時、30歳未満の子のない妻に支給される遺族厚生年金は、5年間の有期給付となる",
        "中高齢寡婦加算は、夫死亡時に40歳以上65歳未満の子のない妻（または子が18歳年度末等で遺族基礎年金終了時に40歳以上65歳未満の妻）に支給される",
        "遺族基礎年金は、子のいない妻であっても夫の死亡時に40歳以上であれば支給される"
      ],
      answerIndex: 3,
      explanation: "遺族基礎年金は「子のある配偶者」または「子」が対象であり、子のいない妻には支給されません（40歳以上65歳未満なら遺族厚生年金に中高齢寡婦加算がつく場合はあります）。",
      commonMistake: "遺族厚生年金＝報酬比例部分の3/4、30歳未満の子なし妻＝5年間有期給付は頻出論点です。"
    },
    {
      id: "q-1-5-5", lessonId: "1-5", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "在職老齢年金"], prerequisiteLessons: ["1-5"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { basic: 14, salary: 40, bonusYear: 120, threshold: 51 },
          { basic: 15, salary: 45, bonusYear: 60, threshold: 51 },
          { basic: 16, salary: 38, bonusYear: 108, threshold: 51 }
        ], useShuffle);
        const totalMonthly = s.salary + s.bonusYear / 12;
        const ans = (s.basic + totalMonthly - s.threshold) / 2;
        return {
          question: `老齢厚生年金の基本月額が${s.basic}万円、標準報酬月額が${s.salary}万円、直近1年間の標準賞与額の合計が${s.bonusYear}万円の人が在職する場合、[[在職老齢年金]]の支給停止月額（万円）を求めなさい。【支給停止調整額：${s.threshold}万円】`,
          fields: [{ label: "支給停止月額", answer: ans, unit: "万円" }],
          explanation: `総報酬月額相当額は${s.salary}＋${s.bonusYear}÷12＝${totalMonthly}万円。(${s.basic}＋${totalMonthly}−${s.threshold})÷2＝${ans}万円が支給停止となります。`,
          commonMistake: "賞与は必ず12で割って1カ月あたりに直してから足します。"
        };
      }
    },
    {
      id: "q-1-5-6", lessonId: "1-5", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "繰上げ・繰下げ受給"], prerequisiteLessons: ["1-5"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { base: 80, months: 30, mode: "defer" },
          { base: 80, months: 25, mode: "early" },
          { base: 100, months: 60, mode: "defer" }
        ], useShuffle);
        const rate = s.mode === "defer" ? 0.007 : -0.004;
        const pct = Math.round(rate * s.months * 1000) / 10;
        const ans = Math.round(s.base * (1 + rate * s.months) * 10) / 10;
        const label = s.mode === "defer" ? "繰下げ受給" : "繰上げ受給";
        return {
          question: `65歳からの老齢基礎年金（年額${s.base}万円）を${s.months}カ月間[[繰上げ・繰下げ受給]]（${label}）した場合の、変更後の年金額（万円）を求めなさい。`,
          fields: [{ label: "変更後の年金額", answer: ans, unit: "万円" }],
          explanation: `${label}は1カ月あたり${s.mode === "defer" ? "＋0.7%" : "−0.4%"}なので、${s.months}カ月では${pct > 0 ? "＋" : ""}${pct}%となります。${s.base}×(1${pct >= 0 ? "＋" : "−"}${Math.abs(pct) / 100})＝${ans}万円です。`,
          commonMistake: "繰上げ＝月0.4%減、繰下げ＝月0.7%増を絶対に逆転させないこと。"
        };
      }
    },

    // --- 1-6: 確定拠出年金・小規模企業共済・住宅ローン ---
    {
      id: "q-1-6-1", lessonId: "1-6", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "確定拠出年金"], prerequisiteLessons: ["1-6"],
      question: "[[確定拠出年金]]（企業型DC・iDeCo）の税制優遇に関する記述として、最も不適切なものはどれか。",
      options: [
        "個人型確定拠出年金（iDeCo）の掛金は、その全額が小規模企業共済等掛金控除として所得控除の対象となる",
        "運用期間中に生じた運用益（分配金や売却益）は非課税である",
        "老齢給付金を一時金で受け取る場合は、退職所得として退職所得控除の対象となる",
        "老齢給付金を年金で受け取る場合は、全額非課税となり雑所得にはならない"
      ],
      answerIndex: 3,
      explanation: "[[確定拠出年金]]を年金形式で受け取る場合は、公的年金等の雑所得として「公的年金等控除」の対象となります（全額非課税ではありません）。",
      commonMistake: "「掛金＝全額控除」「運用益＝非課税」「受取時＝一時金は退職所得・年金は公的年金等控除」の3点を押さえましょう。"
    },
    {
      id: "q-1-6-2", lessonId: "1-6", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "確定拠出年金"], prerequisiteLessons: ["1-6"],
      question: "[[確定拠出年金]]（iDeCo）の加入および掛金に関する記述として、最も適切なものはどれか。",
      options: [
        "原則として、運用資産はいつでも自由に途中引き出し（解約）ができる",
        "国民年金の第1号被保険者（付加保険料納付者を除く自営業者等）の月額拠出限度額は68,000円である",
        "専業主婦（夫）である国民年金の第3号被保険者は、iDeCoに加入できない",
        "掛金の配分変更やスイッチング（預け替え）には、毎回20.315%の譲渡益課税が行われる"
      ],
      answerIndex: 1,
      explanation: "国民年金第1号被保険者のiDeCo拠出限度額は月額68,000円（年額81.6万円、国民年金基金と合算）です。原則60歳まで引き出せず、第3号被保険者も月23,000円まで加入可能です。",
      commonMistake: "運用期間中のスイッチング（預け替え）で利益が確定しても非課税です。"
    },
    {
      id: "q-1-6-3", lessonId: "1-6", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン", "確定拠出年金"], prerequisiteLessons: ["1-6"],
      question: "小規模企業共済制度に関する記述として、最も適切なものはどれか。",
      options: [
        "会社員や公務員も個人で自由に加入できる",
        "掛金の上限は月額10万円である",
        "支払った掛金は、その全額が小規模企業共済等掛金控除の対象となる",
        "共済金を一時金で受け取る場合は、一時所得として課税される"
      ],
      answerIndex: 2,
      explanation: "小規模企業共済の掛金（月額1,000円〜7万円）は全額が小規模企業共済等掛金控除の対象です。会社員は加入できず、共済金の一時金受取は退職所得となります。",
      commonMistake: "掛金上限は「月額7万円」、受取時の一時金は「退職所得」です。"
    },
    {
      id: "q-1-6-4", lessonId: "1-6", stage: 1, level: 1, type: "choice",
      tags: ["ライフプラン"], prerequisiteLessons: ["1-6"],
      question: "住宅ローンの返済方法および繰上返済に関する記述として、最も適切なものはどれか。",
      options: [
        "元利均等返済と元金均等返済を同条件（借入額・金利・期間が同一）で比べた場合、総返済額が少ないのは元利均等返済である",
        "繰上返済を同額行う場合、返済額軽減型よりも期間短縮型の方が利息軽減効果は大きい",
        "元金均等返済では、返済開始当初よりも返済後半の方が毎月の返済額は多くなる",
        "フラット35は、借入期間中に市場金利が上昇すると返済額も増加する変動金利型ローンである"
      ],
      answerIndex: 1,
      explanation: "同じ金額を繰上返済するなら、返済期間を短くする「期間短縮型」の方が利息軽減効果は大きくなります。総返済額は元金均等返済の方が少なくなります。",
      commonMistake: "「元金均等＝総返済額少・当初負担大」「期間短縮型＝利息軽減効果大」が鉄板です。"
    },
    {
      id: "q-1-6-5", lessonId: "1-6", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン", "確定拠出年金"], prerequisiteLessons: ["1-6"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { monthly: 20000, taxRate: 30 },
          { monthly: 23000, taxRate: 20 },
          { monthly: 68000, taxRate: 30 }
        ], useShuffle);
        const annual = s.monthly * 12;
        const ans = Math.round(annual * (s.taxRate / 100));
        return {
          question: `[[確定拠出年金]]（iDeCo）に毎月${fmt(s.monthly)}円を1年間拠出した場合、所得税と住民税の合計税率を${s.taxRate}%とすると、年間で軽減される税額の目安（円）を求めなさい。`,
          fields: [{ label: "年間軽減税額", answer: ans, unit: "円" }],
          explanation: `年間掛金合計は${fmt(s.monthly)}円×12カ月＝${fmt(annual)}円です。全額が所得控除となるため、${fmt(annual)}円×${s.taxRate}%＝${fmt(ans)}円（${ans}円）の税額軽減となります。`,
          commonMistake: "生命保険料控除と異なり、上限枠ではなく掛金「全額」が所得控除されます。"
        };
      }
    },
    {
      id: "q-1-6-6", lessonId: "1-6", stage: 1, level: 2, type: "number",
      tags: ["ライフプラン"], prerequisiteLessons: ["1-6"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { deposit: 150, rate: 4 },
          { deposit: 200, rate: 4 },
          { deposit: 100, rate: 3.5 }
        ], useShuffle);
        const base = s.deposit * 10000;
        const ans = Math.round(base * (s.rate / 100));
        return {
          question: `教育資金として財形貯蓄等の利用とは別に、児童手当や積立を元手に${s.deposit}万円の教育ローン（固定金利・年${s.rate}%）を借り入れた場合、元利均等返済の初年度（返済1年間）の利息概算額（元本減少前の年利計算・円）を求めなさい。`,
          fields: [{ label: "年間利息概算", answer: ans, unit: "円" }],
          explanation: `借入元本${fmt(base)}円×年利${s.rate}%＝${fmt(ans)}円（${ans}円）となります。実際の元利均等返済では毎月元本が減るため、年間利息合計はこれよりやや少なくなります。`,
          commonMistake: "万円単位を円単位に換算（×10,000）する際、ゼロの個数に注意しましょう。"
        };
      }
    },

    // =========================================================================
    // Stage 2: リスク管理（保険・法人経理） (2-1 〜 2-6)
    // =========================================================================

    // --- 2-1: 保険法・クーリング・オフ・保護機構・配当 ---
    {
      id: "q-2-1-1", lessonId: "2-1", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "クーリング・オフ"], prerequisiteLessons: ["2-1"],
      question: "生命保険の[[クーリング・オフ]]制度に関する記述として、最も不適切なものはどれか。",
      options: [
        "申込日またはクーリング・オフに関する書面交付日のいずれか遅い日を含めて8日以内であれば撤回できる",
        "保険期間が1年以下の契約はクーリング・オフの対象外である",
        "保険会社が指定した医師の診査を受けた後の契約はクーリング・オフの対象外である",
        "保険会社の営業所や代理店の事務所で申し込んだ場合でも、8日以内であればクーリング・オフできる"
      ],
      answerIndex: 3,
      explanation: "保険会社の営業所や代理店事務所など、顧客が自ら出向いて申し込んだ契約は[[クーリング・オフ]]の対象外です。",
      commonMistake: "対象外：営業所申込／医師の診査済／期間1年以下／法人契約／自賠責など。"
    },
    {
      id: "q-2-1-2", lessonId: "2-1", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "保険契約者保護機構"], prerequisiteLessons: ["2-1"],
      question: "[[保険契約者保護機構]]による破綻時の補償内容として、最も適切なものはどれか。",
      options: [
        "生命保険会社が破綻した場合、高予定利率契約を除き、破綻時点の責任準備金の80%まで補償される",
        "損害保険会社が破綻した場合、自賠責保険および地震保険は破綻後も100%補償される",
        "損害保険会社が破綻した場合、火災保険および自動車保険は破綻後1年間100%補償される",
        "少額短期保険業者（ミニ保険）は、生命保険契約者保護機構の補償対象に含まれる"
      ],
      answerIndex: 1,
      explanation: "損保の自賠責保険・地震保険は100%補償されます。生保は原則責任準備金の90%、損保の火災・自動車は破綻後3カ月以内100%・その後80%です。",
      commonMistake: "少額短期保険業者や共済は[[保険契約者保護機構]]の対象外です。"
    },
    {
      id: "q-2-1-3", lessonId: "2-1", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "契約者配当金"], prerequisiteLessons: ["2-1"],
      question: "生命保険の保険料構成および[[契約者配当金]]の3利源に関する記述として、最も適切なものはどれか。",
      options: [
        "予定死亡率より実際の死亡率が低かった場合に生じる利益を利差益という",
        "予定利率より実際の運用利回りが高かった場合に生じる利益を利差益という",
        "予定事業費率より実際の事業費が多かった場合に生じる利益を費差益という",
        "個人契約の生命保険で受け取る契約者配当金は、原則として雑所得として課税される"
      ],
      answerIndex: 1,
      explanation: "利差益は予定利率より運用利回りが上回ったときに生じます。死亡率が低いと死差益、事業費が少ないと費差益。個人契約の[[契約者配当金]]は原則非課税です。",
      commonMistake: "保険料の割引とみなされるため、個人受取の配当金は原則非課税です。"
    },
    {
      id: "q-2-1-4", lessonId: "2-1", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理"], prerequisiteLessons: ["2-1"],
      question: "保険法における告知義務違反および解除権に関する記述として、最も不適切なものはどれか。",
      options: [
        "保険契約者または被保険者が故意または重大な過失により告知義務違反をした場合、保険会社は契約を解除できる",
        "保険会社が解除原因を知った時から1カ月間行使しないときは、解除権は消滅する",
        "契約締結の時から5年を経過したときは、原則として解除権は消滅する",
        "告知義務違反による解除が認められた場合、告知義務違反と全く因果関係のない死亡であっても保険金は支払われない"
      ],
      answerIndex: 3,
      explanation: "告知義務違反と保険事故との間に「因果関係がない」ことを契約者等が証明できれば、解除された場合であっても保険金は支払われます。",
      commonMistake: "「知ってから1カ月」「契約から5年」の解除権消滅期間は頻出です。"
    },
    {
      id: "q-2-1-5", lessonId: "2-1", stage: 2, level: 2, type: "choice",
      tags: ["リスク管理", "クーリング・オフ"], prerequisiteLessons: ["2-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          {
            q: "次の4つの生命保険契約の申込事例のうち、[[クーリング・オフ]]制度を利用して申込みを撤回できるものはどれか。",
            opts: [
              "A社（法人）が役員を被保険者として申し込んだ定期保険",
              "Bさんが保険期間10年の終身医療保険を自宅で募集人から説明を受け、書面交付日の翌日から5日目に書面で撤回通知を出した契約（診査なし）",
              "Cさんが保険会社の指定医師による診査を受けた後に申し込んだ終身保険",
              "Dさんが保険会社の営業所に自ら来店して申し込んだ個人年金保険"
            ],
            ans: 1,
            exp: "Bさんの事例は、自宅での申込・期間1年超・医師診査なし・8日以内の書面撤回という要件をすべて満たすため[[クーリング・オフ]]が可能です。"
          },
          {
            q: "[[クーリング・オフ]]の起算日と手続に関する次の事例のうち、適切なものはどれか。",
            opts: [
              "申込日が4月1日、書面交付日が4月3日の場合、遅い方の4月3日を含めて8日以内（4月10日まで）に書面等で撤回できる",
              "申込日が4月1日、書面交付日が4月3日の場合、早い方の4月1日を含めて8日以内に撤回する必要がある",
              "保険期間1年の定期保険であっても、自宅での申込であれば撤回できる",
              "電話で口頭により撤回の意思を伝えるだけで、書面や電磁的記録は不要である"
            ],
            ans: 0,
            exp: "申込日と書面交付日の「いずれか遅い日」を含めて8日以内に、書面または電磁的記録で通知する必要があります。"
          }
        ], useShuffle);
        return {
          question: s.q,
          options: s.opts,
          answerIndex: s.ans,
          explanation: s.exp,
          commonMistake: "遅い日を含めて8日以内（初日算入）というカウント方法に注意しましょう。"
        };
      }
    },
    {
      id: "q-2-1-6", lessonId: "2-1", stage: 2, level: 2, type: "choice",
      tags: ["リスク管理", "保険契約者保護機構"], prerequisiteLessons: ["2-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          {
            q: "契約している保険会社が破綻した場合、[[保険契約者保護機構]]により破綻後も100%補償される契約の組合せはどれか。",
            opts: [
              "個人契約の終身保険と自動車保険",
              "自賠責保険と地震保険",
              "火災保険と傷害保険",
              "変額個人年金保険と海外旅行保険"
            ],
            ans: 1,
            exp: "損害保険のうち公共性の高い自賠責保険と地震保険は、破綻後も100%補償されます。"
          },
          {
            q: "自動車保険（任意）に加入していた損害保険会社が破綻し、破綻から6カ月後に事故を起こした場合、[[保険契約者保護機構]]による補償割合は原則として何%か。",
            opts: [
              "100%",
              "90%",
              "80%",
              "70%"
            ],
            ans: 2,
            exp: "火災保険や自動車保険は破綻後3カ月以内の事故は100%、3カ月経過後は原則80%まで補償されます。"
          }
        ], useShuffle);
        return {
          question: s.q,
          options: s.opts,
          answerIndex: s.ans,
          explanation: s.exp,
          commonMistake: "生保90%、損保（火災・自動車）は3カ月以内100%・その後80%、自賠責・地震は100%です。"
        };
      }
    },

    // --- 2-2: 生命保険の種類・払済/延長保険 ---
    {
      id: "q-2-2-1", lessonId: "2-2", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "定期保険", "終身保険", "養老保険"], prerequisiteLessons: ["2-2"],
      question: "[[定期保険]]・[[終身保険]]・[[養老保険]]の特徴に関する記述として、最も不適切なものはどれか。",
      options: [
        "定期保険は一定期間のみ保障する掛け捨て型で、満期保険金はない",
        "終身保険は保障が一生涯続き、解約時には解約返戻金を受け取ることができる",
        "養老保険は、死亡保険金と満期保険金が同額の貯蓄性の高い保険である",
        "同年齢・同性別・同一保険金額で比較した場合、一般に定期保険の保険料が最も高い"
      ],
      answerIndex: 3,
      explanation: "同一条件で保険料を比較すると、貯蓄性が高い[[養老保険]]が最も高く、掛け捨ての[[定期保険]]が最も安くなります。",
      commonMistake: "保険料の安さ：定期 ＜ 終身 ＜ 養老。"
    },
    {
      id: "q-2-2-2", lessonId: "2-2", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "収入保障保険"], prerequisiteLessons: ["2-2"],
      question: "[[収入保障保険]]に関する記述として、最も適切なものはどれか。",
      options: [
        "被保険者が死亡した場合、経過年数にかかわらず必ず定額の一時金のみが支払われる",
        "保険期間の経過とともに受取総額が減少していくため、通常の定期保険に比べて保険料が割安である",
        "満期まで生存した場合、払込保険料相当額の満期保険金が受け取れる",
        "被保険者が死亡して年金形式で受け取る場合、受取額は全額非課税となる"
      ],
      answerIndex: 1,
      explanation: "[[収入保障保険]]は死亡後から満期まで年金形式で支払われる掛け捨て型保険で、時間経過とともに受取総額が減るため割安です。年金受取時には相続税（権利評価）と毎年の雑所得（運用益部分）が問題となります。",
      commonMistake: "一時金受取よりも年金受取の方が受取総額は多くなるのが一般的です。"
    },
    {
      id: "q-2-2-3", lessonId: "2-2", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "払済保険"], prerequisiteLessons: ["2-2"],
      question: "生命保険の保険料払込みを中止し、[[払済保険]]へ変更した場合の特徴として、最も適切なものはどれか。",
      options: [
        "元の契約の保険金額を変えずに、保険期間を短くする",
        "元の契約の保険期間を変えずに、保険金額を小さくする",
        "元の契約に付加していた医療特約や災害割増特約はすべてそのまま継続する",
        "変更後であっても、元の契約と全く同じ金額の保険料を毎月支払う"
      ],
      answerIndex: 1,
      explanation: "[[払済保険]]は解約返戻金をもとに「保険期間を変えず、保険金額を減らした」一時払の保険に変更する方法です。特約は原則消滅します。",
      commonMistake: "[[延長保険]]は「保険金額を変えず、保険期間を短くする」変更です。"
    },
    {
      id: "q-2-2-4", lessonId: "2-2", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "延長保険"], prerequisiteLessons: ["2-2"],
      question: "生命保険の[[延長保険]]への変更に関する記述として、最も不適切なものはどれか。",
      options: [
        "元の契約の死亡保険金額を変えずに、定期保険に変更する",
        "変更手続き後は、原則として元の保険料の払込みは不要となる",
        "解約返戻金が不足し保険期間が元の期間より長くなる場合は、生存保険金がつくことがある",
        "元の契約に付加していた入院特約などの特約は、変更後も原則としてそのまま継続する"
      ],
      answerIndex: 3,
      explanation: "[[延長保険]]でも[[払済保険]]でも、元の契約に付加されていた特約は原則として消滅します。",
      commonMistake: "「期間そのまま＝[[払済保険]]」「金額そのまま＝[[延長保険]]」、どちらも特約は消滅！"
    },
    {
      id: "q-2-2-5", lessonId: "2-2", stage: 2, level: 2, type: "choice",
      tags: ["リスク管理", "払済保険", "延長保険"], prerequisiteLessons: ["2-2"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          {
            q: "Aさんは終身保険（死亡保険金1,000万円・入院特約付）の保険料払込が厳しくなり、「特約は消滅してもよいので、保険金額1,000万円は維持したまま一定期間保障を残したい」と考えている。最も適した見直し方法はどれか。",
            opts: ["[[払済保険]]への変更", "[[延長保険]]への変更", "契約者貸付の利用", "自動振替貸付の利用"],
            ans: 1,
            exp: "「保険金額を変えずに保険期間を短くした定期保険」へ変更するのが[[延長保険]]です。"
          },
          {
            q: "Bさんは養老保険（保険期間20年・保険金1,000万円）の払込を停止したいが、「満期までの期間はそのまま維持し、減額されても構わないので保障を残したい」と考えている。最も適した見直し方法はどれか。",
            opts: ["[[延長保険]]への変更", "[[払済保険]]への変更", "クーリング・オフの利用", "減額（特約のみ解約）"],
            ans: 1,
            exp: "「保険期間を変えずに保険金額を減らした」一時払の保険へ変更するのが[[払済保険]]です。"
          }
        ], useShuffle);
        return {
          question: s.q,
          options: s.opts,
          answerIndex: s.ans,
          explanation: s.exp,
          commonMistake: "キーワード「金額維持→延長」「期間維持→払済」で見抜きます。"
        };
      }
    },
    {
      id: "q-2-2-6", lessonId: "2-2", stage: 2, level: 2, type: "choice",
      tags: ["リスク管理", "終身保険", "定期保険"], prerequisiteLessons: ["2-2"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          {
            q: "契約者＝夫、被保険者＝夫、死亡保険金受取人＝妻とする[[終身保険]]において、夫が死亡し妻が受け取った死亡保険金にかかる税金はどれか。",
            opts: ["所得税（一時所得）", "相続税", "贈与税", "非課税"],
            ans: 1,
            exp: "契約者＝被保険者（夫）、受取人＝妻の場合、死亡保険金は「相続税」の課税対象となります（500万円×法定相続人の数の非課税枠あり）。"
          },
          {
            q: "契約者＝夫、被保険者＝妻、死亡保険金受取人＝子とする[[定期保険]]において、妻が死亡し子が受け取った死亡保険金にかかる税金はどれか。",
            opts: ["所得税（一時所得）", "相続税", "贈与税", "非課税"],
            ans: 2,
            exp: "契約者・被保険者・受取人の3者がすべて異なる場合は「贈与税」の課税対象となります。"
          }
        ], useShuffle);
        return {
          question: s.q,
          options: s.opts,
          answerIndex: s.ans,
          explanation: s.exp,
          commonMistake: "契約者＝被保険者→相続税、契約者＝受取人→一時所得、3者バラバラ→贈与税。"
        };
      }
    },

    // --- 2-3: 法人契約の生命保険 ---
    {
      id: "q-2-3-1", lessonId: "2-3", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "ハーフタックスプラン"], prerequisiteLessons: ["2-3"],
      question: "法人契約の[[養老保険]]で[[ハーフタックスプラン]]（福利厚生プラン）が適用される要件として、最も適切なものはどれか。",
      options: [
        "満期保険金受取人＝被保険者、死亡保険金受取人＝法人、全役員・従業員を被保険者とする",
        "満期保険金受取人＝法人、死亡保険金受取人＝被保険者の遺族、原則として全役員・従業員を被保険者とする",
        "満期保険金受取人＝法人、死亡保険金受取人＝法人、役員のみを被保険者とする",
        "満期保険金受取人＝被保険者の遺族、死亡保険金受取人＝法人、希望者のみを被保険者とする"
      ],
      answerIndex: 1,
      explanation: "[[ハーフタックスプラン]]は「満期＝法人、死亡＝被保険者の遺族、原則全員加入」の要件を満たすことで、保険料の1/2を資産計上、1/2を福利厚生費として損金算入できます。",
      commonMistake: "受取人が「満期＝法人、死亡＝遺族」です。逆になると適用できません。"
    },
    {
      id: "q-2-3-2", lessonId: "2-3", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "最高解約返戻率"], prerequisiteLessons: ["2-3"],
      question: "法人契約の定期保険・第三分野保険（2019年7月以降契約）において、[[最高解約返戻率]]が50%以下の場合の原則的な経理処理はどれか。",
      options: [
        "支払保険料の全額を損金算入できる",
        "支払保険料の40%を資産計上し、60%を損金算入する",
        "支払保険料の60%を資産計上し、40%を損金算入する",
        "支払保険料の全額を資産計上する"
      ],
      answerIndex: 0,
      explanation: "[[最高解約返戻率]]50%以下は原則全額損金算入。50%超70%以下は40%資産/60%損金、70%超85%以下は60%資産/40%損金です。",
      commonMistake: "50%・70%・85%の区切りと資産計上割合（0%→40%→60%→段階）を押さえましょう。"
    },
    {
      id: "q-2-3-3", lessonId: "2-3", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "最高解約返戻率"], prerequisiteLessons: ["2-3"],
      question: "法人契約の定期保険で[[最高解約返戻率]]が50%超70%以下（年換算保険料30万円超）の場合、原則的な資産計上期間における経理処理はどれか。",
      options: [
        "20%資産計上・80%損金算入",
        "40%資産計上・60%損金算入",
        "50%資産計上・50%損金算入",
        "60%資産計上・40%損金算入"
      ],
      answerIndex: 1,
      explanation: "[[最高解約返戻率]]50%超70%以下は、保険期間当初4割の期間において支払保険料の「40%資産計上・60%損金算入」です。",
      commonMistake: "50%超70%以下＝40%資産／70%超85%以下＝60%資産とペアで覚えましょう。"
    },
    {
      id: "q-2-3-4", lessonId: "2-3", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "終身保険"], prerequisiteLessons: ["2-3"],
      question: "法人が契約者および保険金受取人、役員を被保険者とする[[終身保険]]の保険料の経理処理として、最も適切なものはどれか。",
      options: [
        "全額を福利厚生費として損金算入する",
        "全額を保険料積立金として資産計上する",
        "2分の1を資産計上し、2分の1を損金算入する",
        "全額を役員給与として損金算入する"
      ],
      answerIndex: 1,
      explanation: "法人契約・法人受取の[[終身保険]]は、将来必ず保険金または解約返戻金が法人に戻るため、支払保険料の「全額を資産計上（保険料積立金）」します。",
      commonMistake: "満期・死亡ともに法人受取の養老保険も同様に全額資産計上です。"
    },
    {
      id: "q-2-3-5", lessonId: "2-3", stage: 2, level: 2, type: "number",
      tags: ["リスク管理", "最高解約返戻率"], prerequisiteLessons: ["2-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { premium: 400, returnRate: 65, sonkinRatio: 0.6 },
          { premium: 500, returnRate: 80, sonkinRatio: 0.4 },
          { premium: 300, returnRate: 45, sonkinRatio: 1.0 }
        ], useShuffle);
        const ans = Math.round(s.premium * s.sonkinRatio);
        return {
          question: `法人が[[最高解約返戻率]]${s.returnRate}%の定期保険に加入し、年間保険料${s.premium}万円を支払った場合（資産計上期間・年換算30万円超の原則ルール）、当期に損金算入できる金額（万円）を求めなさい。`,
          fields: [{ label: "損金算入額", answer: ans, unit: "万円" }],
          explanation: `[[最高解約返戻率]]${s.returnRate}%のため、損金算入割合は${s.sonkinRatio * 100}%です。${s.premium}万円×${s.sonkinRatio * 100}%＝${ans}万円となります。`,
          commonMistake: "50%以下→全額損金、50%超70%以下→60%損金、70%超85%以下→40%損金です。"
        };
      }
    },
    {
      id: "q-2-3-6", lessonId: "2-3", stage: 2, level: 2, type: "number",
      tags: ["リスク管理", "ハーフタックスプラン"], prerequisiteLessons: ["2-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { refund: 1200, assetTotal: 800 },
          { refund: 950, assetTotal: 700 },
          { refund: 1500, assetTotal: 1100 }
        ], useShuffle);
        const ans = s.refund - s.assetTotal;
        return {
          question: `法人が契約していた保険（これまでの資産計上額（保険料積立金）累計${fmt(s.assetTotal)}万円）を解約し、解約返戻金${fmt(s.refund)}万円を受け取った場合に計上する「雑収入」の金額（万円）を求めなさい。`,
          fields: [{ label: "雑収入の金額", answer: ans, unit: "万円" }],
          explanation: `解約返戻金${fmt(s.refund)}万円−資産計上額累計${fmt(s.assetTotal)}万円＝${fmt(ans)}万円（${ans}万円）を雑収入（益金）として計上します。`,
          commonMistake: "解約返戻金が資産計上額を下回った場合は、差額を「雑損失（損金）」に計上します。"
        };
      }
    },

    // --- 2-4: 生命保険料控除・個人契約課税 ---
    {
      id: "q-2-4-1", lessonId: "2-4", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "生命保険料控除"], prerequisiteLessons: ["2-4"],
      question: "新契約（2012年1月1日以降契約）における[[生命保険料控除]]の所得税・住民税の合計上限額の組合せとして、最も適切なものはどれか。",
      options: [
        "所得税：最高10万円、住民税：最高7万円",
        "所得税：最高12万円、住民税：最高7万円",
        "所得税：最高12万円、住民税：最高8.4万円",
        "所得税：最高15万円、住民税：最高10万円"
      ],
      answerIndex: 1,
      explanation: "新契約の[[生命保険料控除]]は、一般・介護医療・個人年金の3枠それぞれ所得税最高4万円（合計12万円）、住民税各2.8万円（合計上限7万円）です。",
      commonMistake: "住民税は2.8万×3＝8.4万ではなく、3枠合計上限が「7万円」で頭打ちになります。"
    },
    {
      id: "q-2-4-2", lessonId: "2-4", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "生命保険料控除"], prerequisiteLessons: ["2-4"],
      question: "個人年金保険料税制適格特約を付加して、個人年金保険料控除の対象とするための要件として、最も不適切なものはどれか。",
      options: [
        "年金の受取人は、契約者またはその配偶者のいずれかであること",
        "年金受取人は、被保険者と同一人であること",
        "保険料の払込期間は10年以上であること",
        "保険料は一時払いでも適用を受けることができる"
      ],
      answerIndex: 3,
      explanation: "個人年金保険料控除の税制適格特約の要件では、保険料払込期間が10年以上（定期払）である必要があり、一時払いは対象外です。",
      commonMistake: "一時払いの場合は「一般生命保険料控除」の対象となります。"
    },
    {
      id: "q-2-4-3", lessonId: "2-4", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "養老保険"], prerequisiteLessons: ["2-4"],
      question: "個人契約（契約者＝満期保険金受取人）の一時払養老保険で、保険期間が5年以下のものが満期を迎えた場合の差益に対する課税方法はどれか。",
      options: [
        "一時所得（総合課税）",
        "雑所得（総合課税）",
        "源泉分離課税（20.315%）",
        "非課税"
      ],
      answerIndex: 2,
      explanation: "保険期間5年以下の一時払養老保険等（金融類似商品）の満期差益は、一時所得ではなく20.315%の「源泉分離課税」となります。",
      commonMistake: "保険期間5年超の一時払養老保険であれば通常どおり一時所得です。"
    },
    {
      id: "q-2-4-4", lessonId: "2-4", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "生命保険料控除"], prerequisiteLessons: ["2-4"],
      question: "次の保険金・給付金のうち、個人が受け取った場合に原則として所得税が「非課税」となるものはどれか。",
      options: [
        "満期保険金（契約者＝受取人）",
        "入院給付金・手術給付金（被保険者またはその配偶者等が受取人）",
        "個人年金保険の年金（契約者＝受取人）",
        "解約返戻金（契約者＝受取人）"
      ],
      answerIndex: 1,
      explanation: "身体の傷害・疾病を基因として支払われる入院給付金や手術給付金、リビング・ニーズ特約による生前給付金は非課税です。",
      commonMistake: "死亡保険金・満期保険金・解約返戻金・個人年金はいずれも課税対象となります。"
    },
    {
      id: "q-2-4-5", lessonId: "2-4", stage: 2, level: 2, type: "number",
      tags: ["リスク管理", "生命保険料控除"], prerequisiteLessons: ["2-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { general: 60000, medical: 90000, pension: 50000 },
          { general: 100000, medical: 40000, pension: 70000 },
          { general: 50000, medical: 120000, pension: 30000 }
        ], useShuffle);
        function calcNew(p) {
          if (p <= 20000) return p;
          if (p <= 40000) return Math.round(p * 0.5 + 10000);
          if (p <= 80000) return Math.round(p * 0.25 + 20000);
          return 40000;
        }
        const g = calcNew(s.general), m = calcNew(s.medical), pen = calcNew(s.pension);
        const ans = g + m + pen;
        return {
          question: `新契約のみで年間支払保険料が一般${fmt(s.general)}円、介護医療${fmt(s.medical)}円、個人年金（適格）${fmt(s.pension)}円の場合、所得税の[[生命保険料控除]]額の合計（円）を求めなさい。【速算表：2万超4万以下＝×1/2＋1万、4万超8万以下＝×1/4＋2万、8万超＝4万】`,
          fields: [{ label: "控除額合計", answer: ans, unit: "円" }],
          explanation: `一般：${fmt(g)}円、介護医療：${fmt(m)}円、個人年金：${fmt(pen)}円。合計＝${fmt(g)}＋${fmt(m)}＋${fmt(pen)}＝${fmt(ans)}円（${ans}円）です。`,
          commonMistake: "各枠の最高額は4万円（8万円超の支払は一律4万円）です。"
        };
      }
    },
    {
      id: "q-2-4-6", lessonId: "2-4", stage: 2, level: 2, type: "number",
      tags: ["リスク管理", "養老保険"], prerequisiteLessons: ["2-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { received: 800, paid: 550 },
          { received: 1000, paid: 720 },
          { received: 600, paid: 430 }
        ], useShuffle);
        const ichiji = s.received - s.paid - 50;
        const ans = ichiji / 2;
        return {
          question: `契約者および満期保険金受取人を本人とする[[養老保険]]（保険期間20年）が満期となり、満期保険金${s.received}万円を受け取った（既払込保険料総額${s.paid}万円・他に一時所得なし）。総所得金額に算入される金額（万円）を求めなさい。`,
          fields: [{ label: "総所得算入額", answer: ans, unit: "万円" }],
          explanation: `一時所得＝${s.received}−${s.paid}−特別控除50＝${ichiji}万円。総所得金額への算入額はその1/2なので${ichiji}÷2＝${ans}万円となります。`,
          commonMistake: "最後に「1/2」を掛け忘れないよう注意しましょう。"
        };
      }
    },

    // --- 2-5: 火災保険・地震保険・地震保険料控除 ---
    {
      id: "q-2-5-1", lessonId: "2-5", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "火災保険"], prerequisiteLessons: ["2-5"],
      question: "住宅用の[[火災保険]]の補償範囲に関する記述として、最も適切なものはどれか。",
      options: [
        "地震を原因とする火災で自宅が全焼した場合、通常の火災保険のみで満額補償される",
        "落雷や風災・水災による損害は、契約タイプによって補償対象となる",
        "津波による流失被害は、火災保険の水災補償で補償される",
        "建物の火災保険に加入していれば、特に家財を契約しなくても建物内の家具・家電は全額補償される"
      ],
      answerIndex: 1,
      explanation: "[[火災保険]]は火災・落雷・風災・水災等を補償しますが、地震・噴火・津波が原因の火災や損害は対象外です（[[地震保険]]への付帯加入が必要）。",
      commonMistake: "建物と家財は別々に契約する必要があります。"
    },
    {
      id: "q-2-5-2", lessonId: "2-5", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "地震保険"], prerequisiteLessons: ["2-5"],
      question: "[[地震保険]]の加入・割引制度に関する記述として、最も不適切なものはどれか。",
      options: [
        "地震保険は単独で加入することはできず、原則として火災保険に付帯して加入する",
        "保険金額は、付帯する火災保険の保険金額の30%〜50%の範囲内で設定する",
        "保険金額の上限は、建物5,000万円、家財1,000万円である",
        "耐震等級割引と建築年割引の両方に該当する場合、双方の割引率を重複して適用できる"
      ],
      answerIndex: 3,
      explanation: "[[地震保険]]の4種類の割引制度（免震建築物・耐震等級・耐震診断・建築年）は重複適用できず、最も高い1つだけを選択します（最大50%割引）。",
      commonMistake: "上限額は建物5,000万円・家財1,000万円、割引は最大50%・重複不可です。"
    },
    {
      id: "q-2-5-3", lessonId: "2-5", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "地震保険料控除"], prerequisiteLessons: ["2-5"],
      question: "[[地震保険料控除]]に関する記述として、最も適切なものはどれか。",
      options: [
        "所得税は最高5万円、住民税は最高2.5万円の控除を受けることができる",
        "所得税は最高4万円、住民税は最高2.8万円の控除を受けることができる",
        "所得税・住民税ともに、支払保険料の2分の1相当額が控除される",
        "火災保険の保険料も、地震保険料控除の対象に含まれる"
      ],
      answerIndex: 0,
      explanation: "[[地震保険料控除]]は、所得税で支払保険料の全額（最高5万円）、住民税で支払保険料の1/2（最高2.5万円）が控除されます。火災保険料は対象外です。",
      commonMistake: "「所得税＝全額・上限5万円」「住民税＝1/2・上限2.5万円」です。"
    },
    {
      id: "q-2-5-4", lessonId: "2-5", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "地震保険"], prerequisiteLessons: ["2-5"],
      question: "[[地震保険]]の損害認定および保険金支払割合に関する記述として、最も不適切なものはどれか。",
      options: [
        "全損と認定された場合、保険金額の100%（時価額が限度）が支払われる",
        "大半損と認定された場合、保険金額の60%（時価額の60%が限度）が支払われる",
        "小半損と認定された場合、保険金額の30%（時価額の30%が限度）が支払われる",
        "一部損と認定された場合、保険金額の10%（時価額の10%が限度）が支払われる"
      ],
      answerIndex: 3,
      explanation: "[[地震保険]]の支払割合は、全損100%・大半損60%・小半損30%・一部損「5%」です。10%ではありません。",
      commonMistake: "100%・60%・30%・5%の4段階区分は2級頻出です。"
    },
    {
      id: "q-2-5-5", lessonId: "2-5", stage: 2, level: 2, type: "number",
      tags: ["リスク管理", "地震保険"], prerequisiteLessons: ["2-5"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { buildingFire: 12000, goodsFire: 3000 },
          { buildingFire: 8000, goodsFire: 1500 },
          { buildingFire: 15000, goodsFire: 2500 }
        ], useShuffle);
        const bMax = Math.min(s.buildingFire * 0.5, 5000);
        const gMax = Math.min(s.goodsFire * 0.5, 1000);
        const ans = bMax + gMax;
        return {
          question: `建物に${fmt(s.buildingFire)}万円、家財に${fmt(s.goodsFire)}万円の[[火災保険]]を契約する場合、付帯できる[[地震保険]]の保険金額の合計上限（万円）を求めなさい。`,
          fields: [{ label: "地震保険上限合計", answer: ans, unit: "万円" }],
          explanation: `建物：${fmt(s.buildingFire)}×50%＝${fmt(s.buildingFire * 0.5)}万円ですが上限5,000万円のため${fmt(bMax)}万円。家財：${fmt(s.goodsFire)}×50%＝${fmt(s.goodsFire * 0.5)}万円ですが上限1,000万円のため${fmt(gMax)}万円。合計${fmt(ans)}万円（${ans}万円）です。`,
          commonMistake: "50%の計算だけでなく、建物5,000万・家財1,000万の上限キャップを必ず確認します。"
        };
      }
    },
    {
      id: "q-2-5-6", lessonId: "2-5", stage: 2, level: 2, type: "number",
      tags: ["リスク管理", "地震保険料控除"], prerequisiteLessons: ["2-5"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { eqPremium: 36000, firePremium: 24000 },
          { eqPremium: 62000, firePremium: 30000 },
          { eqPremium: 44000, firePremium: 18000 }
        ], useShuffle);
        const ans = Math.min(Math.round(s.eqPremium / 2), 25000);
        return {
          question: `年間の火災保険料${fmt(s.firePremium)}円、地震保険料${fmt(s.eqPremium)}円を支払った場合の、住民税における[[地震保険料控除]]額（円）を求めなさい（旧長期損害保険なし）。`,
          fields: [{ label: "住民税控除額", answer: ans, unit: "円" }],
          explanation: `火災保険料は対象外です。住民税の[[地震保険料控除]]は支払額の1/2（上限25,000円）なので、${fmt(s.eqPremium)}÷2＝${fmt(s.eqPremium / 2)}円、上限適用後で${fmt(ans)}円（${ans}円）となります。`,
          commonMistake: "所得税（全額・上限5万円）と住民税（1/2・上限2.5万円）を混同しないようにしましょう。"
        };
      }
    },

    // --- 2-6: 自賠責・個人賠償・普通傷害・法人向け賠償 ---
    {
      id: "q-2-6-1", lessonId: "2-6", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "自賠責保険"], prerequisiteLessons: ["2-6"],
      question: "自動車損害賠償責任保険（[[自賠責保険]]）の被害者1人あたりの支払限度額として、最も不適切なものはどれか。",
      options: [
        "死亡による損害：3,000万円",
        "後遺障害による損害：最大4,000万円（常時介護を要する場合）",
        "傷害による損害：120万円",
        "対物賠償による損害：500万円"
      ],
      answerIndex: 3,
      explanation: "[[自賠責保険]]は対人賠償のみを補償する強制保険であり、対物賠償（相手の車や塀の修理費等）は一切対象外です。",
      commonMistake: "死亡3,000万・後遺障害最大4,000万・傷害120万・対物はなし！"
    },
    {
      id: "q-2-6-2", lessonId: "2-6", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "個人賠償責任保険"], prerequisiteLessons: ["2-6"],
      question: "[[個人賠償責任保険]]の補償対象となる事故として、最も適切なものはどれか。",
      options: [
        "自分の業務遂行中に誤って顧客のパソコンを壊してしまった",
        "自宅で同居している父親の高価な花瓶を割ってしまった",
        "買い物中に自転車で歩行者に接触し、ケガをさせて法律上の損害賠償責任を負った",
        "自動車の運転中に他人の車に追突し、修理費の賠償責任を負った"
      ],
      answerIndex: 2,
      explanation: "[[個人賠償責任保険]]は日常生活での第三者への賠償責任を補償します。業務中・同居親族への損害・自動車運転中の事故はいずれも対象外です。",
      commonMistake: "自転車事故は日常生活の範囲なので[[個人賠償責任保険]]の対象です。"
    },
    {
      id: "q-2-6-3", lessonId: "2-6", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "普通傷害保険"], prerequisiteLessons: ["2-6"],
      question: "[[普通傷害保険]]の補償対象となる事故として、最も適切なものはどれか。",
      options: [
        "海外旅行中にホテルの階段から転落して骨折した",
        "地震による建物の倒壊に巻き込まれてケガをした",
        "飲食店での食事が原因で細菌性食中毒にかかった",
        "日頃の疲労により靴擦れが悪化して通院した"
      ],
      answerIndex: 0,
      explanation: "[[普通傷害保険]]は「急激・偶然・外来」の事故によるケガを国内外24時間補償します。地震・噴火・津波、細菌性食中毒、靴擦れ等は対象外です。",
      commonMistake: "海外でのケガも補償される点は[[普通傷害保険]]の重要特徴です。"
    },
    {
      id: "q-2-6-4", lessonId: "2-6", stage: 2, level: 1, type: "choice",
      tags: ["リスク管理", "施設所有管理者賠償責任保険", "生産物賠償責任保険"], prerequisiteLessons: ["2-6"],
      question: "法人向けの賠償責任保険に関する記述として、最も適切なものはどれか。",
      options: [
        "店舗の床が濡れていて来店客が転倒した場合の賠償は、生産物賠償責任保険で補償される",
        "自社が製造・販売した電気製品の欠陥で顧客が火傷した場合の賠償は、生産物賠償責任保険で補償される",
        "施設所有管理者賠償責任保険は、製品を顧客へ引き渡した後の欠陥事故も対象とする",
        "生産物賠償責任保険（PL保険）は、製品自体の修理費・回収費用を常に全額補償する"
      ],
      answerIndex: 1,
      explanation: "引き渡し後の製品欠陥や仕事の結果による第三者損害は[[生産物賠償責任保険]]（PL保険）が対象です。店舗・施設の管理不備は[[施設所有管理者賠償責任保険]]です。",
      commonMistake: "PL保険は第三者の身体・財物損害を補償するものであり、欠陥製品自体の修理費は原則対象外です。"
    },
    {
      id: "q-2-6-5", lessonId: "2-6", stage: 2, level: 2, type: "choice",
      tags: ["リスク管理", "自賠責保険", "普通傷害保険"], prerequisiteLessons: ["2-6"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          {
            q: "Aさんが運転する自家用車がガードレールに衝突し、Aさん自身が負傷するとともにガードレールを破損させた。[[自賠責保険]]から支払われる保険金はあるか。",
            opts: [
              "Aさんのケガとガードレール修理費の両方が支払われる",
              "Aさんのケガのみ傷害120万円を上限に支払われる",
              "ガードレールの修理費のみ支払われる",
              "自賠責保険からは一切支払われない"
            ],
            ans: 3,
            exp: "[[自賠責保険]]は「他人」に対する人身事故のみ補償します。運転者自身のケガ（自損）もガードレール（対物）も対象外です。"
          },
          {
            q: "飲食店を経営するB社が、提供した弁当が原因で食中毒が発生し客への損害賠償責任を負った場合、補償される保険はどれか。",
            opts: [
              "[[施設所有管理者賠償責任保険]]",
              "[[生産物賠償責任保険]]（PL保険）",
              "[[普通傷害保険]]",
              "[[個人賠償責任保険]]"
            ],
            ans: 1,
            exp: "提供・販売した食品（生産物）の欠陥による第三者損害は、[[生産物賠償責任保険]]（PL保険）の対象となります。"
          }
        ], useShuffle);
        return {
          question: s.q,
          options: s.opts,
          answerIndex: s.ans,
          explanation: s.exp,
          commonMistake: "補償対象「誰の・どの事故」かを切り分けて判断しましょう。"
        };
      }
    },
    {
      id: "q-2-6-6", lessonId: "2-6", stage: 2, level: 2, type: "choice",
      tags: ["リスク管理", "施設所有管理者賠償責任保険", "個人賠償責任保険"], prerequisiteLessons: ["2-6"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          {
            q: "次の損害事故のうち、法人が加入する[[施設所有管理者賠償責任保険]]の対象となる事例はどれか。",
            opts: [
              "自社工場で製造し出荷した家電が発火し、購入者の自宅を損傷させた",
              "自社運営のフィットネスクラブで、管理不備により機器が落下し利用客にケガをさせた",
              "従業員が休日に私用の自転車で歩行者と接触し負傷させた",
              "自社商品のデザインに瑕疵があり、商品そのものをすべて廃棄することになった"
            ],
            ans: 1,
            exp: "施設そのものの管理不備や業務遂行中の事故による第三者損害は[[施設所有管理者賠償責任保険]]の補償対象です。"
          },
          {
            q: "次のうち、[[個人賠償責任保険]]が適用「されない」事例はどれか。",
            opts: [
              "飼っている犬が散歩中に他人に噛みついてケガをさせた",
              "マンションの上階から水漏れを起こし、階下の住人の家具を汚損させた",
              "アルバイト先の業務中に、誤って高価なワインボトルを割ってしまった",
              "子どもが友人の家の窓ガラスをボールで割ってしまった"
            ],
            ans: 2,
            exp: "職務（業務）の遂行に直接起因する賠償責任は[[個人賠償責任保険]]の免責事由であり補償されません。"
          }
        ], useShuffle);
        return {
          question: s.q,
          options: s.opts,
          answerIndex: s.ans,
          explanation: s.exp,
          commonMistake: "業務中の事故は個人契約ではなく法人・事業用の賠償責任保険の範囲です。"
        };
      }
    },

    // =========================================================================
    // Stage 3: 金融資産運用 (3-1 〜 3-6)
    // =========================================================================

    // --- 3-1: 経済指標・金融政策・預金保険制度 ---
    {
      id: "q-3-1-1", lessonId: "3-1", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "GDP"], prerequisiteLessons: ["3-1"],
      question: "国内総生産（[[GDP]]）に関する記述として、最も適切なものはどれか。",
      options: [
        "日本企業が海外の現地法人で生み出した付加価値も日本のGDPに含まれる",
        "内閣府が四半期ごと（年4回）に速報値を公表している",
        "実質GDPには物価変動の影響が含まれており、名目GDPは物価変動を取り除いた値である",
        "GDPの支出項目の中で最も構成比が大きいのは、政府最終消費支出である"
      ],
      answerIndex: 1,
      explanation: "[[GDP]]は「国内」で一定期間に生み出された付加価値の合計で、内閣府が年4回（四半期ごと）公表します。物価変動を除いたのが実質GDP、最大の構成項目は民間最終消費支出です。",
      commonMistake: "名目（そのまま）vs 実質（物価変動を除去）を確実に区別しましょう。"
    },
    {
      id: "q-3-1-2", lessonId: "3-1", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "景気動向指数"], prerequisiteLessons: ["3-1"],
      question: "内閣府が公表する[[景気動向指数]]（CI・DI）において、先行系列に分類される指標はどれか。",
      options: [
        "完全失業率",
        "有効求人倍率（除学卒）",
        "日経平均株価（東証株価指数）",
        "消費者物価指数（生鮮食品を除く総合）"
      ],
      answerIndex: 2,
      explanation: "[[景気動向指数]]の先行系列は新規求人数・日経平均株価・新設住宅着工床面積など。有効求人倍率は一致系列、完全失業率と消費者物価指数は遅行系列です。",
      commonMistake: "新規求人数＝先行、有効求人倍率＝一致、完全失業率＝遅行の雇用3兄弟は鉄板です。"
    },
    {
      id: "q-3-1-3", lessonId: "3-1", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "金融政策"], prerequisiteLessons: ["3-1"],
      question: "日本銀行が行う[[金融政策]]のうち、金融緩和策として市中金利の低下を促す操作はどれか。",
      options: [
        "公開市場操作における売りオペレーション（国債等の売却）",
        "公開市場操作における買いオペレーション（国債等の買入れ）",
        "預金準備率の引き上げ",
        "基準割引率および基準貸付利率の引き上げ"
      ],
      answerIndex: 1,
      explanation: "日銀が金融機関から国債等を買い入れる「買いオペレーション」により市中に資金が供給され、金利低下・景気刺激（金融緩和）につながります。",
      commonMistake: "「買いオペ＝緩和（資金供給増・金利低下）」「売りオペ＝引き締め」です。"
    },
    {
      id: "q-3-1-4", lessonId: "3-1", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "預金保険制度"], prerequisiteLessons: ["3-1"],
      question: "[[預金保険制度]]による保護対象および保護限度額に関する記述として、最も適切なものはどれか。",
      options: [
        "決済用預金（無利息・要求払い・決済サービス提供）は、全額が保護される",
        "一般預金等（円普通・円定期）は、預金者1人・1金融機関あたり元本1,000万円まで保護され、利息は保護されない",
        "外貨普通預金・外貨定期預金は、円換算額1,000万円まで保護される",
        "金融機関から購入した投資信託や個人向け国債は、預金保険制度の保護対象である"
      ],
      answerIndex: 0,
      explanation: "決済用預金は全額保護、一般預金等は「元本1,000万円とその利息」まで保護されます。外貨預金・投資信託・譲渡性預金は対象外です。",
      commonMistake: "一般預金等は「元本1,000万円＋破綻日までの利息」が保護されます。"
    },
    {
      id: "q-3-1-5", lessonId: "3-1", stage: 3, level: 2, type: "choice",
      tags: ["金融資産運用", "景気動向指数"], prerequisiteLessons: ["3-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          {
            q: "[[景気動向指数]]の先行・一致・遅行の組合せとして、すべて正しいものはどれか。",
            opts: [
              "先行：新規求人数 ／ 一致：有効求人倍率 ／ 遅行：完全失業率",
              "先行：有効求人倍率 ／ 一致：新規求人数 ／ 遅行：完全失業率",
              "先行：完全失業率 ／ 一致：日経平均株価 ／ 遅行：有効求人倍率",
              "先行：消費者物価指数 ／ 一致：鉱工業生産指数 ／ 遅行：東証株価指数"
            ],
            ans: 0,
            exp: "雇用指標は「新規求人数（先行）→有効求人倍率（一致）→完全失業率（遅行）」の順に動きます。"
          },
          {
            q: "[[景気動向指数]]のCI（コンポジット・インデックス）において、一致指数が前月より上昇している場合の景気判断はどれか。",
            opts: [
              "景気は後退局面にあり、下降スピードが速まっている",
              "景気は拡張局面にあると判断される",
              "必ず50%を基準として景気の拡大・後退を判定する",
              "景気の「変化の方向・量」ではなく、拡張指標の割合のみを示す"
            ],
            ans: 1,
            exp: "CIは景気変動の大きさやテンポを捉える指標で、一致指数の上昇は景気拡張局面を示します（50%基準はDIです）。"
          }
        ], useShuffle);
        return {
          question: s.q,
          options: s.opts,
          answerIndex: s.ans,
          explanation: s.exp,
          commonMistake: "CI＝量・テンポ（現在の主流）、DI＝方向・広がり（50%が分岐点）。"
        };
      }
    },
    {
      id: "q-3-1-6", lessonId: "3-1", stage: 3, level: 2, type: "choice",
      tags: ["金融資産運用", "預金保険制度"], prerequisiteLessons: ["3-1"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          {
            q: "Aさんが同一のX銀行に「決済用普通預金700万円」「円定期預金1,200万円」「米ドル定期預金（円換算500万円）」を預けていた場合、X銀行破綻時に[[預金保険制度]]で保護される元本合計はいくらか。",
            opts: ["1,000万円", "1,700万円", "1,900万円", "2,400万円"],
            ans: 1,
            exp: "決済用預金は全額保護（700万円）、円定期預金は1,000万円まで保護、外貨預金は対象外。合計700＋1,000＝1,700万円となります。"
          },
          {
            q: "BさんがY銀行に「円普通預金600万円」「円定期預金800万円」「投資信託（時価400万円）」を保有していた場合、[[預金保険制度]]で保護される元本合計はいくらか。",
            opts: ["1,000万円", "1,400万円", "1,800万円", "600万円"],
            ans: 0,
            exp: "円普通預金600万円＋円定期預金800万円は一般預金として名寄せ合算され、元本1,000万円（＋利息）まで保護されます。投資信託は対象外（分別管理）です。"
          }
        ], useShuffle);
        return {
          question: s.q,
          options: s.opts,
          answerIndex: s.ans,
          explanation: s.exp,
          commonMistake: "同一金融機関の一般預金等はすべて合算（名寄せ）して元本1,000万円上限です。"
        };
      }
    },

    // --- 3-2: 投資信託・新NISA ---
    {
      id: "q-3-2-1", lessonId: "3-2", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "投資信託"], prerequisiteLessons: ["3-2"],
      question: "契約型[[投資信託]]における3つの関係機関の役割分担として、最も適切なものはどれか。",
      options: [
        "委託会社（運用会社）：信託財産を自己の固有財産と分別して保管・管理する",
        "受託会社（信託銀行等）：信託財産の運用指図を行う",
        "販売会社（証券会社・銀行等）：投資家への募集・販売や分配金・償還金の支払い窓口を担う",
        "委託会社が破綻した場合、投資信託の信託財産は委託会社の債権者への返済に充てられる"
      ],
      answerIndex: 2,
      explanation: "委託会社＝運用指図、受託会社＝信託財産の分別管理・保管、販売会社＝募集・販売・換金窓口です。分別管理されているため委託・受託会社が破綻しても財産は守られます。",
      commonMistake: "「運用の指図は委託」「資産の保管は受託」を逆転させないようにしましょう。"
    },
    {
      id: "q-3-2-2", lessonId: "3-2", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "普通分配金", "元本払戻金"], prerequisiteLessons: ["3-2"],
      question: "追加型株式[[投資信託]]の収益分配金のうち、[[元本払戻金]]（特別分配金）に関する記述として、最も適切なものはどれか。",
      options: [
        "個別元本を上回る部分から支払われる分配金で、20.315%の課税対象となる",
        "個別元本を下回る部分からの払い戻しであり、非課税となる",
        "元本払戻金を受け取った場合、受益者の個別元本は変動しない",
        "普通分配金と元本払戻金が混在する分配は行われない"
      ],
      answerIndex: 1,
      explanation: "[[元本払戻金]]（特別分配金）は元本の一部払い戻しであるため非課税です。受取後は、その金額だけ受益者の個別元本が引き下げられます。",
      commonMistake: "[[普通分配金]]＝課税（20.315%）、[[元本払戻金]]＝非課税・個別元本が下がる。"
    },
    {
      id: "q-3-2-3", lessonId: "3-2", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "新NISA"], prerequisiteLessons: ["3-2"],
      question: "[[新NISA]]制度に関する記述として、最も不適切なものはどれか。",
      options: [
        "非課税保有期間は無期限であり、口座開設期間も恒久化されている",
        "年間投資枠は、つみたて投資枠120万円・成長投資枠240万円の合計360万円まで併用可能である",
        "非課税保有限度額（生涯投資枠）は総枠1,800万円で、うち成長投資枠は1,200万円まで利用可能である",
        "保有商品を売却した場合、売却した時点の「時価」分の非課税投資枠が翌年以降に再利用できる"
      ],
      answerIndex: 3,
      explanation: "[[新NISA]]の再利用枠は売却時の「時価」ではなく、購入時の「簿価（取得価額）」ベースで翌年以降に復活します。",
      commonMistake: "値上がりして売っても、復活するのは買ったときの元本分だけです。"
    },
    {
      id: "q-3-2-4", lessonId: "3-2", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "新NISA", "投資信託"], prerequisiteLessons: ["3-2"],
      question: "[[新NISA]]口座における損益通算および配当金等の扱いに関する記述として、最も適切なものはどれか。",
      options: [
        "NISA口座で生じた譲渡損失は、特定口座（課税口座）の譲渡益と損益通算できる",
        "NISA口座で生じた譲渡損失は、翌年以降3年間繰越控除できる",
        "NISA口座で保有する国内上場株式の配当金を非課税にするには、原則として株式数比例配分方式を選択する必要がある",
        "NISA口座のつみたて投資枠では、個別上場株式も自由に購入できる"
      ],
      answerIndex: 2,
      explanation: "[[新NISA]]口座の損失は税務上ないものとされ、損益通算も3年間繰越控除も不可です。国内株式の配当金を非課税にするには「株式数比例配分方式」の選択が必要です。",
      commonMistake: "つみたて投資枠は金融庁基準の長期・積立・分散に適した投資信託のみが対象です。"
    },
    {
      id: "q-3-2-5", lessonId: "3-2", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "普通分配金", "元本払戻金"], prerequisiteLessons: ["3-2"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { basis: 10000, preNav: 10400, dist: 600 },
          { basis: 11000, preNav: 11300, dist: 500 },
          { basis: 10500, preNav: 10900, dist: 700 }
        ], useShuffle);
        const postNav = s.preNav - s.dist;
        const ordinary = s.preNav - s.basis;
        const special = s.dist - ordinary;
        const newBasis = s.basis - special;
        return {
          question: `個別元本${fmt(s.basis)}円、分配金落ち前の基準価額${fmt(s.preNav)}円の[[投資信託]]が${fmt(s.dist)}円の分配金を支払った。分配後の新しい個別元本（円）を求めなさい。`,
          fields: [{ label: "分配後の個別元本", answer: newBasis, unit: "円" }],
          explanation: `分配落ち後の基準価額は${fmt(s.preNav)}−${fmt(s.dist)}＝${fmt(postNav)}円。[[普通分配金]]は${fmt(ordinary)}円（課税）、[[元本払戻金]]（特別分配金）は${fmt(special)}円（非課税）。よって新個別元本は${fmt(s.basis)}−${fmt(special)}＝${fmt(newBasis)}円（${newBasis}円）です。`,
          commonMistake: "[[元本払戻金]]の分だけ個別元本が下がる（落ち後基準価額と一致する）のがポイントです。"
        };
      }
    },
    {
      id: "q-3-2-6", lessonId: "3-2", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "新NISA"], prerequisiteLessons: ["3-2"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { usedTotal: 1000, soldBook: 200, soldMarket: 320 },
          { usedTotal: 1200, soldBook: 300, soldMarket: 240 },
          { usedTotal: 800, soldBook: 150, soldMarket: 250 }
        ], useShuffle);
        const ans = 1800 - (s.usedTotal - s.soldBook);
        return {
          question: `[[新NISA]]（生涯非課税保有限度額1,800万円）でこれまでに簿価合計${s.usedTotal}万円を購入し、そのうち簿価${s.soldBook}万円（売却時価${s.soldMarket}万円）の商品を売却した。翌年以降に利用できる生涯投資枠の残額（万円）を求めなさい。`,
          fields: [{ label: "翌年の生涯投資枠残額", answer: ans, unit: "万円" }],
          explanation: `復活するのは売却時の時価（${s.soldMarket}万円）ではなく「簿価（${s.soldBook}万円）」です。使用中簿価は${s.usedTotal}−${s.soldBook}＝${s.usedTotal - s.soldBook}万円、残額＝1,800−${s.usedTotal - s.soldBook}＝${ans}万円です。`,
          commonMistake: "売却益が出ていても損が出ていても、復活するのは必ず取得価額（簿価）です。"
        };
      }
    },

    // --- 3-3: 債券利回り・デュレーション ---
    {
      id: "q-3-3-1", lessonId: "3-3", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "応募者利回り", "所有期間利回り", "最終利回り"], prerequisiteLessons: ["3-3"],
      question: "債券の利回りの名称と定義の組合せとして、最も適切なものはどれか。",
      options: [
        "応募者利回り：既発債を購入し、償還まで保有した場合の利回り",
        "最終利回り：新発債を発行時に購入し、償還前に途中売却した場合の利回り",
        "所有期間利回り：債券を購入し、償還前に途中売却した場合の利回り",
        "直接利回り：償還差益を所有年数で割った額を投資元本で割った利回り"
      ],
      answerIndex: 2,
      explanation: "新発債→償還＝[[応募者利回り]]、既発債→償還＝[[最終利回り]]、途中売却＝[[所有期間利回り]]です。",
      commonMistake: "直接利回り＝表面利率÷購入価格×100（償還差益・売却差益は含みません）。"
    },
    {
      id: "q-3-3-2", lessonId: "3-3", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "デュレーション"], prerequisiteLessons: ["3-3"],
      question: "固定利付債券の[[デュレーション]]に関する記述として、最も適切なものはどれか。",
      options: [
        "他の条件が同じであれば、残存期間が長い債券ほどデュレーションは小さくなる",
        "他の条件が同じであれば、表面利率（クーポンレート）が低い債券ほどデュレーションは大きくなる",
        "デュレーションが大きい債券ほど、市場金利変動に対する価格変動リスクは小さい",
        "ゼロクーポン債（割引債）のデュレーションは、常にゼロである"
      ],
      answerIndex: 1,
      explanation: "[[デュレーション]]は、残存期間が長いほど・表面利率が低いほど大きくなり、金利感応度（価格変動リスク）も高まります。割引債のデュレーションは残存期間と等しくなります。",
      commonMistake: "「期間長い・利率低い＝デュレーション大＝価格変動リスク大」と覚えましょう。"
    },
    {
      id: "q-3-3-3", lessonId: "3-3", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "デュレーション"], prerequisiteLessons: ["3-3"],
      question: "市場金利と既発の固定利付債券の価格の関係として、最も適切なものはどれか。",
      options: [
        "市場金利が上昇すると、一般に債券価格は上昇する",
        "市場金利が低下すると、一般に債券価格は上昇する",
        "市場金利が変動しても、償還前の債券価格は額面100円のまま変わらない",
        "市場金利が上昇すると、新規発行債券よりも既発の低利率債券の人気が高まる"
      ],
      answerIndex: 1,
      explanation: "市場金利が低下すると、相対的に利率の高い既発債券の魅力が増すため債券価格は上昇します（シーソーの逆関係）。",
      commonMistake: "「金利上昇→債券価格下落」「金利低下→債券価格上昇」は絶対鉄板です。"
    },
    {
      id: "q-3-3-4", lessonId: "3-3", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "最終利回り"], prerequisiteLessons: ["3-3"],
      question: "債券の信用リスク（デフォルトリスク）と格付けに関する記述として、最も不適切なものはどれか。",
      options: [
        "一般にBBB（Baa）格以上の債券を投資適格債、BB（Ba）格以下を投機的格付債と呼ぶ",
        "格付けが低い債券ほど、一般に発行時の利回りは高く設定される傾向がある",
        "格付けが引き下げられた場合、その債券の価格は下落する傾向にある",
        "格付投資情報センター等の格付けがAAAの債券は、元本・利息の支払いが国の預金保険制度で全額保証されている"
      ],
      answerIndex: 3,
      explanation: "格付けは信用力を示す目安にすぎず、最高格付け（AAA）であっても元本保証や[[預金保険制度]]の保護はありません。",
      commonMistake: "信用リスク低い＝利回り低い、信用リスク高い＝利回り高い。"
    },
    {
      id: "q-3-3-5", lessonId: "3-3", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "最終利回り"], prerequisiteLessons: ["3-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { coupon: 1.5, price: 98, years: 4 },
          { coupon: 1.2, price: 96, years: 5 },
          { coupon: 2.0, price: 102, years: 4 }
        ], useShuffle);
        const raw = ((s.coupon + (100 - s.price) / s.years) / s.price) * 100;
        const ans = Math.round(raw * 100) / 100;
        return {
          question: `額面100円、表面利率${s.coupon}%、残存期間${s.years}年の既発債券を${s.price}円で購入し償還まで保有した場合の[[最終利回り]]（単利・%・小数第3位四捨五入）を求めなさい。`,
          fields: [{ label: "最終利回り", answer: ans, unit: "%" }],
          explanation: `{表面利率${s.coupon}＋(100−${s.price})÷${s.years}}÷${s.price}×100＝${raw.toFixed(4)}%となり、小数第3位を四捨五入すると${ans}%です。`,
          commonMistake: "償還価格（100）から購入価格を引くので、オーバーパー購入（102円等）では分子がマイナスになります。"
        };
      }
    },
    {
      id: "q-3-3-6", lessonId: "3-3", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "所有期間利回り"], prerequisiteLessons: ["3-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { coupon: 1.0, buy: 99, sell: 101, years: 2 },
          { coupon: 1.5, buy: 100, sell: 102, years: 4 },
          { coupon: 0.8, buy: 98, sell: 99, years: 2 }
        ], useShuffle);
        const raw = ((s.coupon + (s.sell - s.buy) / s.years) / s.buy) * 100;
        const ans = Math.round(raw * 100) / 100;
        return {
          question: `表面利率${s.coupon}%の債券を${s.buy}円で購入し、${s.years}年後に${s.sell}円で売却した場合の[[所有期間利回り]]（単利・%・小数第3位四捨五入）を求めなさい。`,
          fields: [{ label: "所有期間利回り", answer: ans, unit: "%" }],
          explanation: `{${s.coupon}＋(${s.sell}−${s.buy})÷${s.years}}÷${s.buy}×100＝${raw.toFixed(4)}%となり、小数第3位を四捨五入して${ans}%です。`,
          commonMistake: "分母は売却価格ではなく必ず「購入価格」です。"
        };
      }
    },

    // --- 3-4: 株式投資指標 ---
    {
      id: "q-3-4-1", lessonId: "3-4", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "PER", "PBR", "ROE"], prerequisiteLessons: ["3-4"],
      question: "株式投資指標である[[PER]]・[[PBR]]・[[ROE]]の関係式として、最も適切なものはどれか。",
      options: [
        "PER ＝ PBR × ROE",
        "PBR ＝ PER × ROE",
        "ROE ＝ PER × PBR",
        "PBR ＝ PER ÷ ROE"
      ],
      answerIndex: 1,
      explanation: "[[PBR]]（株価÷BPS）＝[[PER]]（株価÷EPS）×[[ROE]]（EPS÷BPS）が成り立ちます。FP2級最重要の公式です。",
      commonMistake: "ROEは小数（例：10%＝0.1）で掛け算する点に注意しましょう。"
    },
    {
      id: "q-3-4-2", lessonId: "3-4", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "PBR"], prerequisiteLessons: ["3-4"],
      question: "[[PBR]]（株価純資産倍率）の解釈に関する記述として、最も適切なものはどれか。",
      options: [
        "PBRが1倍を下回ることは、株価が1株当たり純資産（解散価値）を下回っていることを意味する",
        "PBRは、株価を1株当たり当期純利益（EPS）で割って算出される",
        "PBRが低いほど、常に株価が割高であると判断される",
        "PBRは配当性向と完全に一致する指標である"
      ],
      answerIndex: 0,
      explanation: "[[PBR]]＝株価÷1株当たり純資産（BPS）。1倍割れは理論上の解散価値を株価が下回っている目安です。",
      commonMistake: "株価÷EPSは[[PER]]、株価÷BPSは[[PBR]]です。"
    },
    {
      id: "q-3-4-3", lessonId: "3-4", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "ROE"], prerequisiteLessons: ["3-4"],
      question: "[[ROE]]（自己資本利益率）に関する記述として、最も適切なものはどれか。",
      options: [
        "ROE＝売上高÷総資産×100で求められる",
        "他の条件が同じであれば、財務レバレッジ（負債比率）が高くなるとROEは上昇しやすくなる",
        "ROEは配当利回りと常に等しくなる",
        "自己資本が増資によって増加し当期純利益が変わらない場合、ROEは上昇する"
      ],
      answerIndex: 1,
      explanation: "[[ROE]]＝当期純利益÷自己資本×100。デュポン分解により「売上高純利益率×総資産回転率×財務レバレッジ」で表せるため、借入活用でレバレッジが上がるとROEも上昇しやすくなります。",
      commonMistake: "ROEが高い＝借入が多く財務健全性が低い可能性もある点に留意します。"
    },
    {
      id: "q-3-4-4", lessonId: "3-4", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "サステナブル成長率"], prerequisiteLessons: ["3-4"],
      question: "企業が外部からの資金調達を行わずに維持できる利益成長率を示す[[サステナブル成長率]]の計算式はどれか。",
      options: [
        "ROE × 配当性向",
        "ROE × (1 − 配当性向)",
        "PER × (1 − 配当性向)",
        "PBR × 配当利回り"
      ],
      answerIndex: 1,
      explanation: "[[サステナブル成長率]]＝[[ROE]]×内部留保率＝[[ROE]]×(1−配当性向)で算出されます。",
      commonMistake: "「配当性向」ではなく「(1−配当性向)＝内部留保率」を掛けます。"
    },
    {
      id: "q-3-4-5", lessonId: "3-4", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "PER", "PBR", "ROE"], prerequisiteLessons: ["3-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { per: 15, roePct: 10 },
          { per: 12, roePct: 15 },
          { per: 20, roePct: 8 }
        ], useShuffle);
        const ans = Math.round(s.per * (s.roePct / 100) * 100) / 100;
        return {
          question: `[[PER]]が${s.per}倍、[[ROE]]が${s.roePct}%の企業の[[PBR]]（倍）を求めなさい。`,
          fields: [{ label: "PBR", answer: ans, unit: "倍" }],
          explanation: `[[PBR]]＝[[PER]]×[[ROE]]＝${s.per}倍×${s.roePct}%（${s.roePct / 100}）＝${ans}倍となります。`,
          commonMistake: "パーセントを小数に変換（10%→0.1）して掛け算しましょう。"
        };
      }
    },
    {
      id: "q-3-4-6", lessonId: "3-4", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "サステナブル成長率"], prerequisiteLessons: ["3-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { roePct: 12, payoutPct: 25 },
          { roePct: 10, payoutPct: 40 },
          { roePct: 15, payoutPct: 20 }
        ], useShuffle);
        const ans = Math.round(s.roePct * (1 - s.payoutPct / 100) * 10) / 10;
        return {
          question: `[[ROE]]が${s.roePct}%、配当性向が${s.payoutPct}%の企業の[[サステナブル成長率]]（%）を求めなさい。`,
          fields: [{ label: "サステナブル成長率", answer: ans, unit: "%" }],
          explanation: `[[サステナブル成長率]]＝[[ROE]]×(1−配当性向)＝${s.roePct}%×(1−${s.payoutPct / 100})＝${s.roePct}%×${(100 - s.payoutPct) / 100}＝${ans}%です。`,
          commonMistake: "配当性向をそのまま掛けてしまわないように注意しましょう。"
        };
      }
    },

    // --- 3-5: ポートフォリオ理論 ---
    {
      id: "q-3-5-1", lessonId: "3-5", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "相関係数"], prerequisiteLessons: ["3-5"],
      question: "2つの異なる資産の値動きの連動性を示す[[相関係数]]に関する記述として、最も適切なものはどれか。",
      options: [
        "相関係数が「＋1」の2資産を組み合わせた場合、分散投資によるリスク低減効果が最も大きい",
        "相関係数が「−1」の2資産を組み合わせた場合、分散投資によるリスク低減効果が最も大きい",
        "相関係数が「0」の場合、2つの資産は完全に同じ方向に値動きする",
        "相関係数は0〜100の範囲で数値が示される"
      ],
      answerIndex: 1,
      explanation: "[[相関係数]]は−1〜＋1の範囲をとり、−1に近い（逆方向に動く）ほど分散投資によるリスク低減効果が高くなります。",
      commonMistake: "＋1＝全く同じ動き（分散効果ゼロ）、0＝無相関、−1＝完全逆動き（分散効果最大）。"
    },
    {
      id: "q-3-5-2", lessonId: "3-5", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "期待収益率"], prerequisiteLessons: ["3-5"],
      question: "ポートフォリオ全体の[[期待収益率]]の求め方として、最も適切なものはどれか。",
      options: [
        "各資産の期待収益率を単純に合計する",
        "各資産の期待収益率と組入比率を掛け合わせた値の合計（加重平均）で求める",
        "組入比率が最も大きい資産の期待収益率だけをそのまま採用する",
        "各資産の標準偏差を期待収益率で割って合計する"
      ],
      answerIndex: 1,
      explanation: "ポートフォリオ全体の[[期待収益率]]は、相関係数にかかわらず各資産の「期待収益率×組入比率」の合計（加重平均）で求めます。",
      commonMistake: "リスク（標準偏差）は相関係数で低減できますが、期待収益率は単純な加重平均です。"
    },
    {
      id: "q-3-5-3", lessonId: "3-5", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "シャープレシオ"], prerequisiteLessons: ["3-5"],
      question: "投資信託やポートフォリオの運用効率を測る[[シャープレシオ]]に関する記述として、最も適切なものはどれか。",
      options: [
        "（無リスク資産利子率 − ポートフォリオ収益率）÷ 標準偏差 で計算される",
        "（ポートフォリオ収益率 − 無リスク資産利子率）÷ 標準偏差 で計算される",
        "シャープレシオの値が小さいほど、リスクに対する超過リターンが高く優秀な運用である",
        "投資対象や運用期間が大きく異なるファンド同士の将来リターンを保証する指標である"
      ],
      answerIndex: 1,
      explanation: "[[シャープレシオ]]＝(ポートフォリオ収益率−無リスク資産利子率)÷標準偏差。数値が大きいほど、リスク1単位あたりの超過リターンが高く運用効率に優れます。",
      commonMistake: "分母は「分散」ではなく「標準偏差」です。"
    },
    {
      id: "q-3-5-4", lessonId: "3-5", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "相関係数"], prerequisiteLessons: ["3-5"],
      question: "システマティック・リスク（市場リスク）とアンシステマティック・リスク（非市場リスク）に関する記述として、最も適切なものはどれか。",
      options: [
        "個別企業固有の不祥事や業績悪化によるリスクは、システマティック・リスクと呼ばれる",
        "金利変動や為替変動など市場全体に及ぶリスクは、分散投資によって完全に消滅させることができる",
        "アンシステマティック・リスク（個別リスク）は、銘柄数を増やす分散投資によって低減できる",
        "ポートフォリオの組入銘柄数を増やせば増やすほど、すべてのリスクは最終的にゼロになる"
      ],
      answerIndex: 2,
      explanation: "銘柄固有のアンシステマティック・リスクは分散投資で低減できますが、市場全体に影響するシステマティック・リスクは分散投資では完全には消せません。",
      commonMistake: "「分散で減らせる＝非市場リスク（個別）」「減らせない＝市場リスク」。"
    },
    {
      id: "q-3-5-5", lessonId: "3-5", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "期待収益率"], prerequisiteLessons: ["3-5"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { rA: 8, wA: 60, rB: 3, wB: 40 },
          { rA: 10, wA: 30, rB: 2, wB: 70 },
          { rA: 6, wA: 50, rB: 2, wB: 50 }
        ], useShuffle);
        const ans = Math.round(((s.rA * s.wA + s.rB * s.wB) / 100) * 10) / 10;
        return {
          question: `資産A（期待収益率${s.rA}%・組入比率${s.wA}%）と資産B（期待収益率${s.rB}%・組入比率${s.wB}%）で構成されるポートフォリオの[[期待収益率]]（%）を求めなさい。`,
          fields: [{ label: "期待収益率", answer: ans, unit: "%" }],
          explanation: `${s.rA}%×${s.wA}%＋${s.rB}%×${s.wB}%＝${(s.rA * s.wA) / 100}%＋${(s.rB * s.wB) / 100}%＝${ans}%となります。`,
          commonMistake: "比率を足すと100%になることを確認し、それぞれの収益率に掛けて足します。"
        };
      }
    },
    {
      id: "q-3-5-6", lessonId: "3-5", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "シャープレシオ"], prerequisiteLessons: ["3-5"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { rp: 6.5, rf: 0.5, sd: 12 },
          { rp: 8.5, rf: 0.5, sd: 10 },
          { rp: 5.0, rf: 1.0, sd: 8 }
        ], useShuffle);
        const ans = Math.round(((s.rp - s.rf) / s.sd) * 100) / 100;
        return {
          question: `年間収益率${s.rp}%、標準偏差${s.sd}%の投資信託について、無リスク資産利子率が${s.rf}%の場合の[[シャープレシオ]]（小数第3位四捨五入）を求めなさい。`,
          fields: [{ label: "シャープレシオ", answer: ans, unit: "" }],
          explanation: `(${s.rp}−${s.rf})÷${s.sd}＝${s.rp - s.rf}÷${s.sd}＝${ans}となります。`,
          commonMistake: "無リスク資産利子率を分子から引き忘れないよう注意しましょう。"
        };
      }
    },

    // --- 3-6: 外貨建て金融商品・オプション取引 ---
    {
      id: "q-3-6-1", lessonId: "3-6", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "オプション取引"], prerequisiteLessons: ["3-6"],
      question: "[[オプション取引]]における権利と損益構造に関する記述として、最も適切なものはどれか。",
      options: [
        "コールオプションとは、特定の商品をあらかじめ決めた価格で「売る権利」のことである",
        "プットオプションとは、特定の商品をあらかじめ決めた価格で「買う権利」のことである",
        "オプションの買い手の最大損失は、支払ったオプション料（プレミアム）に限定される",
        "コールオプションの売り手の最大損失は、受け取ったプレミアムの範囲に限定される"
      ],
      answerIndex: 2,
      explanation: "コール＝買う権利、プット＝売る権利。買い手は不利なら権利放棄できるため最大損失はプレミアム限定。売り手の損失は大きくなり得ます（コール売りは理論上無限大）。",
      commonMistake: "「コール＝買う権利」「プット＝売る権利」「買い手損失限定」。"
    },
    {
      id: "q-3-6-2", lessonId: "3-6", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "預金保険制度"], prerequisiteLessons: ["3-6"],
      question: "外貨預金の為替レート（TTS・TTB）および税制に関する記述として、最も適切なものはどれか。",
      options: [
        "顧客が円を外貨に換えて預入する際にはTTB、外貨を円に戻す際にはTTSが適用される",
        "満期時に円へ換算した際に生じた為替差益は、原則として雑所得（総合課税）の対象となる",
        "外貨定期預金の利息には、為替差益と同様に総合課税が適用される",
        "外貨預金は、1金融機関・預金者1人につき元本1,000万円まで預金保険制度で保護される"
      ],
      answerIndex: 1,
      explanation: "円→外貨はTTS（銀行が売る）、外貨→円はTTB（銀行が買う）。利息は20.315%源泉分離課税、為替差益は「雑所得（総合課税）」です。",
      commonMistake: "TTS/TTBは常に「銀行の視点（Selling／Buying）」で判断します。"
    },
    {
      id: "q-3-6-3", lessonId: "3-6", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用", "オプション取引"], prerequisiteLessons: ["3-6"],
      question: "[[オプション取引]]の買い手が権利行使することで利益を得られる局面として、最も適切なものはどれか。",
      options: [
        "コールオプションの買い手は、対象商品の市場価格が権利行使価格を大きく下回ったときに利益が出る",
        "プットオプションの買い手は、対象商品の市場価格が権利行使価格を大きく下回ったときに利益が出る",
        "プットオプションの買い手は、対象商品の市場価格が権利行使価格を上回っているときに権利行使する",
        "オプションの売り手は、買い手が権利行使をしない場合に最大損失を被る"
      ],
      answerIndex: 1,
      explanation: "プットは「売る権利」なので、市場価格が行使価格より大きく値下がりしたときに高く売れて利益が出ます。",
      commonMistake: "「値上がり狙い＝コール買い」「値下がり狙い＝プット買い」。"
    },
    {
      id: "q-3-6-4", lessonId: "3-6", stage: 3, level: 1, type: "choice",
      tags: ["金融資産運用"], prerequisiteLessons: ["3-6"],
      question: "デリバティブ取引における「先物取引」と「[[オプション取引]]」の違いに関する記述として、最も適切なものはどれか。",
      options: [
        "先物取引は、満期日や決済日にあらかじめ決めた価格で売買する「義務」がある",
        "先物取引の買い手は、相場が不利に動いた場合に取引そのものを自由に放棄できる",
        "オプション取引の買い手には、必ず売買を実行する法的義務がある",
        "先物取引は店頭取引のみであり、金融商品取引所では一切取引されていない"
      ],
      answerIndex: 0,
      explanation: "先物取引は売買の「義務」がある取引、[[オプション取引]]は買い手が「権利（放棄可能）」を持つ取引です。",
      commonMistake: "「先物＝義務」「オプション＝権利」の基本構造を押さえましょう。"
    },
    {
      id: "q-3-6-5", lessonId: "3-6", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用"], prerequisiteLessons: ["3-6"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { usd: 10000, tts: 150, ttb: 148, rate: 4 },
          { usd: 5000, tts: 155, ttb: 153, rate: 4 },
          { usd: 10000, tts: 145, ttb: 143, rate: 5 }
        ], useShuffle);
        const startYen = s.usd * s.tts;
        const endUsd = s.usd * (1 + s.rate / 100);
        const endYen = Math.round(endUsd * s.ttb);
        return {
          question: `1米ドル＝TTS ${s.tts}円、TTB ${s.ttb}円の時点で、${fmt(s.usd)}米ドルを年利${s.rate}%・1年の外貨定期預金に預入した。満期時も同じ為替レート（TTB ${s.ttb}円）で円に戻した場合の受取額（税引前・円）を求めなさい。`,
          fields: [{ label: "満期円換算受取額", answer: endYen, unit: "円" }],
          explanation: `預入時の円貨は${fmt(s.usd)}×${s.tts}＝${fmt(startYen)}円。1年後の外貨元利合計は${fmt(s.usd)}×(1＋${s.rate / 100})＝${fmt(endUsd)}米ドル。円転時はTTBを掛けるため${fmt(endUsd)}×${s.ttb}＝${fmt(endYen)}円（${endYen}円）となります。`,
          commonMistake: "外貨→円の交換では必ずTTB（TTSより安いレート）を使います。"
        };
      }
    },
    {
      id: "q-3-6-6", lessonId: "3-6", stage: 3, level: 2, type: "number",
      tags: ["金融資産運用", "オプション取引"], prerequisiteLessons: ["3-6"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const s = pick([
          { strike: 38000, market: 39500, premium: 500, type: "call" },
          { strike: 38000, market: 36500, premium: 400, type: "put" },
          { strike: 39000, market: 38200, premium: 350, type: "call" }
        ], useShuffle);
        let gross = 0;
        if (s.type === "call") gross = Math.max(0, s.market - s.strike);
        else gross = Math.max(0, s.strike - s.market);
        const ans = gross - s.premium;
        const typeLabel = s.type === "call" ? "コール" : "プット";
        return {
          question: `権利行使価格${fmt(s.strike)}円の${typeLabel}[[オプション取引]]をプレミアム${fmt(s.premium)}円で買った。満期日の市場価格が${fmt(s.market)}円となった場合の、買い手の損益（円・損失はマイナス）を求めなさい。`,
          fields: [{ label: "オプション買い手損益", answer: ans, unit: "円" }],
          explanation: `権利行使による受取差額は${fmt(gross)}円（不利なら権利放棄で0円）。そこから支払プレミアム${fmt(s.premium)}円を引くと、${fmt(gross)}−${fmt(s.premium)}＝${fmt(ans)}円（${ans}円）となります。`,
          commonMistake: "権利行使が不利なときは「放棄」するため、最大損失は−プレミアムになります。"
        };
      }
    }
  );
})();
