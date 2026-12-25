window.BokiApp = window.BokiApp || {};
window.BokiApp.questions = window.BokiApp.questions || [];

(function () {
  function pick(arr, useShuffle) {
    if (!useShuffle) return arr[0];
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function fmt(n) {
    return Number(n).toLocaleString("ja-JP");
  }

  window.BokiApp.questions.push(
    /* ==================== 3-1 固定資産の購入 ==================== */
    {
      id: "q-3-1-1",
      lessonId: "3-1",
      level: 1,
      type: "choice",
      prompt: "建物や備品などの固定資産を購入した際、仲介手数料や引取運賃などの付随費用はどのように処理しますか？",
      options: [
        "固定資産の取得原価に含める",
        "支払手数料や発送費として費用処理する",
        "雑損として処理する",
        "前払費用として処理する"
      ],
      answer: 0,
      hint: "その資産を「使える状態にするまで」にかかったコストはどう扱うでしょう？",
      explanation: "購入時の仲介手数料・引取運賃・据付費・整地費用などの付随費用は、その固定資産の<strong>取得原価</strong>に含めて資産計上します。"
    },
    {
      id: "q-3-1-2",
      lessonId: "3-1",
      level: 1,
      type: "choice",
      prompt: "次の固定資産のうち、原則として減価償却を<strong>行わない</strong>ものはどれですか？",
      options: [
        "土地",
        "建物",
        "備品",
        "車両運搬具"
      ],
      answer: 0,
      hint: "時間がたっても価値がすり減らない資産です。",
      explanation: "<strong>土地</strong>は使用や時間の経過によって価値が減少しないため、減価償却を行わない非償却資産です。"
    },
    {
      id: "q-3-1-3",
      lessonId: "3-1",
      level: 1,
      type: "choice",
      prompt: "車両運搬具を購入したときの支払項目のうち、取得原価に<strong>含めない</strong>（費用処理する）ものはどれですか？",
      options: [
        "自動車税・保険料",
        "車両本体価格",
        "納車費用（引取運賃）",
        "購入時の登録手数料"
      ],
      answer: 0,
      hint: "税金や保険料は車両本体を使い始めてからの維持コストにあたります。",
      explanation: "自動車税や自賠責保険料・任意保険料は取得原価に含めず、<strong>租税公課</strong>や<strong>保険料</strong>として費用処理します。"
    },
    {
      id: "q-3-1-4",
      lessonId: "3-1",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["土地", "建物", "支払手数料", "当座預金", "普通預金", "現金", "未払金"],
      generator(useShuffle) {
        const price = pick([5000000, 8000000, 12000000], useShuffle);
        const fee = pick([150000, 200000, 300000], useShuffle);
        const total = price + fee;
        return {
          prompt: `店舗用の土地 ${fmt(price)}円 を購入し、代金は小切手を振り出して支払った。また、仲介手数料 ${fmt(fee)}円 は現金で支払った。`,
          hint: "仲介手数料は「支払手数料」ではなく「土地」の取得原価に含めます。",
          answer: {
            debit: [{ account: "土地", amount: total }],
            credit: [
              { account: "当座預金", amount: price },
              { account: "現金", amount: fee }
            ]
          },
          explanation: `土地の取得原価は ${fmt(price)} ＋ ${fmt(fee)} ＝ <strong>${fmt(total)}円</strong>。借方「土地 ${fmt(total)}」、貸方「当座預金 ${fmt(price)}」「現金 ${fmt(fee)}」です。`
        };
      }
    },
    {
      id: "q-3-1-5",
      lessonId: "3-1",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["備品", "消耗品費", "発送費", "未払金", "買掛金", "現金", "普通預金"],
      generator(useShuffle) {
        const price = pick([300000, 450000, 600000], useShuffle);
        const fee = pick([10000, 15000, 20000], useShuffle);
        const total = price + fee;
        return {
          prompt: `事務用コピー機 ${fmt(price)}円 を購入し、代金は翌月末払いとした。また、搬入・据付費用 ${fmt(fee)}円 は現金で支払った。`,
          hint: "商品以外の代金後払いは「買掛金」ではなく「未払金」です。",
          answer: {
            debit: [{ account: "備品", amount: total }],
            credit: [
              { account: "未払金", amount: price },
              { account: "現金", amount: fee }
            ]
          },
          explanation: `搬入・据付費用は備品の取得原価に含めます（${fmt(price)} ＋ ${fmt(fee)} ＝ ${fmt(total)}円）。商品以外のツケなので貸方は<strong>未払金</strong>です。`
        };
      }
    },
    {
      id: "q-3-1-6",
      lessonId: "3-1",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["車両運搬具", "租税公課", "支払手数料", "普通預金", "当座預金", "現金", "未払金"],
      generator(useShuffle) {
        const price = pick([1200000, 1500000, 2000000], useShuffle);
        const regFee = pick([40000, 50000, 60000], useShuffle);
        const tax = pick([30000, 35000, 45000], useShuffle);
        const assetCost = price + regFee;
        const totalPay = assetCost + tax;
        return {
          prompt: `営業用車両 ${fmt(price)}円 を購入し、登録手数料 ${fmt(regFee)}円 および自動車税 ${fmt(tax)}円 とあわせて普通預金から支払った。`,
          hint: "登録手数料は取得原価に含め、自動車税は「租税公課」で処理します。",
          answer: {
            debit: [
              { account: "車両運搬具", amount: assetCost },
              { account: "租税公課", amount: tax }
            ],
            credit: [{ account: "普通預金", amount: totalPay }]
          },
          explanation: `車両運搬具＝ ${fmt(price)} ＋ ${fmt(regFee)} ＝ <strong>${fmt(assetCost)}円</strong>。自動車税 ${fmt(tax)}円 は<strong>租税公課</strong>として費用処理します。`
        };
      }
    },

    /* ==================== 3-2 固定資産の売却 ==================== */
    {
      id: "q-3-2-1",
      lessonId: "3-2",
      level: 1,
      type: "choice",
      prompt: "間接法で記帳している固定資産の「帳簿価額」を求める式はどれですか？",
      options: [
        "取得原価 − 減価償却累計額",
        "取得原価 ＋ 減価償却累計額",
        "売却価額 − 減価償却費",
        "取得原価 ÷ 耐用年数"
      ],
      answer: 0,
      hint: "減価償却累計額は資産のマイナス（評価勘定）です。",
      explanation: "帳簿価額は、<strong>取得原価 − 減価償却累計額</strong>で計算します。売却損益は「売却価額 − 帳簿価額」で求めます。"
    },
    {
      id: "q-3-2-2",
      lessonId: "3-2",
      level: 1,
      type: "choice",
      prompt: "帳簿価額が 150,000円 の備品を 120,000円 で売却した場合、発生する勘定科目と金額はどれですか？",
      options: [
        "借方：固定資産売却損 30,000円",
        "貸方：固定資産売却益 30,000円",
        "借方：固定資産売却益 30,000円",
        "貸方：固定資産売却損 30,000円"
      ],
      answer: 0,
      hint: "帳簿価額より安く売れたら、得でしょうか損でしょうか？",
      explanation: "120,000円 − 150,000円 ＝ −30,000円。帳簿価額より安く売れたので、借方に<strong>固定資産売却損 30,000円</strong>を計上します。"
    },
    {
      id: "q-3-2-3",
      lessonId: "3-2",
      level: 1,
      type: "choice",
      prompt: "期の途中で固定資産を売却した場合（定額法・間接法）、売却時に必要な処理はどれですか？",
      options: [
        "期首から売却日までの月数分の減価償却費を計上する",
        "当期1年分の減価償却費を計上する",
        "当期の減価償却費は計上しない",
        "前期の減価償却累計額を取り消す"
      ],
      answer: 0,
      hint: "当期に実際に使った期間だけ費用配分します。",
      explanation: "期中売却では、当期首から売却日までの<strong>月割計算</strong>で「減価償却費」を借方に計上したうえで、売却損益を計算します。"
    },
    {
      id: "q-3-2-4",
      lessonId: "3-2",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["備品", "備品減価償却累計額", "未収金", "普通預金", "固定資産売却益", "固定資産売却損", "減価償却費"],
      generator(useShuffle) {
        const scenario = pick([
          { cost: 500000, accum: 300000, sale: 170000 },
          { cost: 600000, accum: 420000, sale: 210000 },
          { cost: 400000, accum: 240000, sale: 120000 }
        ], useShuffle);
        const bookVal = scenario.cost - scenario.accum;
        const diff = scenario.sale - bookVal;
        const debit = [
          { account: "備品減価償却累計額", amount: scenario.accum },
          { account: "未収金", amount: scenario.sale }
        ];
        const credit = [{ account: "備品", amount: scenario.cost }];
        if (diff < 0) {
          debit.push({ account: "固定資産売却損", amount: -diff });
        } else {
          credit.push({ account: "固定資産売却益", amount: diff });
        }
        return {
          prompt: `期首に、備品（取得原価 ${fmt(scenario.cost)}円、備品減価償却累計額 ${fmt(scenario.accum)}円、間接法）を ${fmt(scenario.sale)}円 で売却し、代金は翌月末に受け取ることとした。`,
          hint: `帳簿価額は ${fmt(scenario.cost)} − ${fmt(scenario.accum)} ＝ ${fmt(bookVal)}円。売却価額との差額が売却損益です。`,
          answer: { debit, credit },
          explanation: `帳簿価額 ${fmt(bookVal)}円 に対し売却価額 ${fmt(scenario.sale)}円。差額 ${fmt(Math.abs(diff))}円 は${diff < 0 ? "<strong>固定資産売却損</strong>（借方）" : "<strong>固定資産売却益</strong>（貸方）"}になります。`
        };
      }
    },
    {
      id: "q-3-2-5",
      lessonId: "3-2",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["車両運搬具", "車両運搬具減価償却累計額", "減価償却費", "普通預金", "未収金", "固定資産売却益", "固定資産売却損"],
      generator(useShuffle) {
        const scenario = pick([
          { cost: 1200000, life: 5, accum: 480000, months: 6, sale: 550000, dateLabel: "9月30日" },
          { cost: 1800000, life: 5, accum: 720000, months: 4, sale: 1000000, dateLabel: "7月31日" },
          { cost: 1500000, life: 5, accum: 600000, months: 9, sale: 620000, dateLabel: "12月31日" }
        ], useShuffle);
        const annualDep = scenario.cost / scenario.life;
        const currentDep = (annualDep * scenario.months) / 12;
        const bookVal = scenario.cost - scenario.accum - currentDep;
        const diff = scenario.sale - bookVal;
        const debit = [
          { account: "車両運搬具減価償却累計額", amount: scenario.accum },
          { account: "減価償却費", amount: currentDep },
          { account: "普通預金", amount: scenario.sale }
        ];
        const credit = [{ account: "車両運搬具", amount: scenario.cost }];
        if (diff < 0) {
          debit.push({ account: "固定資産売却損", amount: -diff });
        } else {
          credit.push({ account: "固定資産売却益", amount: diff });
        }
        return {
          prompt: `当期（決算日3月31日）の${scenario.dateLabel}に、車両運搬具（取得原価 ${fmt(scenario.cost)}円、期首減価償却累計額 ${fmt(scenario.accum)}円、定額法・耐用年数${scenario.life}年・残存価額0円・間接法）を ${fmt(scenario.sale)}円 で売却し、代金は普通預金に振り込まれた。`,
          hint: `当期の減価償却費は年間 ${fmt(annualDep)}円 の ${scenario.months}/12 ＝ ${fmt(currentDep)}円 です。`,
          answer: { debit, credit },
          explanation: `当期償却費＝${fmt(annualDep)}×${scenario.months}/12＝<strong>${fmt(currentDep)}円</strong>。売却時の帳簿価額＝${fmt(scenario.cost)}−${fmt(scenario.accum)}−${fmt(currentDep)}＝${fmt(bookVal)}円。売却価額 ${fmt(scenario.sale)}円 との差額 ${fmt(Math.abs(diff))}円 は${diff < 0 ? "<strong>固定資産売却損</strong>（借方）" : "<strong>固定資産売却益</strong>（貸方）"}です。`
        };
      }
    },
    {
      id: "q-3-2-6",
      lessonId: "3-2",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator(useShuffle) {
        const scenario = pick([
          { cost: 900000, life: 5, accum: 360000, months: 6, dateLabel: "9月30日" },
          { cost: 1200000, life: 4, accum: 300000, months: 4, dateLabel: "7月31日" },
          { cost: 600000, life: 5, accum: 240000, months: 9, dateLabel: "12月31日" }
        ], useShuffle);
        const annualDep = scenario.cost / scenario.life;
        const currentDep = (annualDep * scenario.months) / 12;
        const bookVal = scenario.cost - scenario.accum - currentDep;
        return {
          prompt: `取得原価 ${fmt(scenario.cost)}円、期首減価償却累計額 ${fmt(scenario.accum)}円 の備品（定額法・耐用年数${scenario.life}年・残存価額0円・間接法）を、当期${scenario.dateLabel}（決算日3月31日）に売却した。売却時点の帳簿価額はいくらですか？`,
          hint: `期首から${scenario.months}か月分の減価償却費をさらに差し引きます。`,
          unit: "円",
          answer: bookVal,
          explanation: `年間償却費＝${fmt(scenario.cost)}÷${scenario.life}＝${fmt(annualDep)}円。${scenario.months}か月分＝${fmt(currentDep)}円。帳簿価額＝${fmt(scenario.cost)}−${fmt(scenario.accum)}−${fmt(currentDep)}＝<strong>${fmt(bookVal)}円</strong>です。`
        };
      }
    },

    /* ==================== 3-3 給料と源泉所得税・社会保険料 ==================== */
    {
      id: "q-3-3-1",
      lessonId: "3-3",
      level: 1,
      type: "choice",
      prompt: "従業員の給料から天引きした源泉所得税を処理する勘定科目と要素の区分はどれですか？",
      options: [
        "所得税預り金（負債）",
        "租税公課（費用）",
        "仮払金（資産）",
        "立替金（資産）"
      ],
      answer: 0,
      hint: "あとで税務署へ代わりに納付する義務です。",
      explanation: "給料から源泉徴収した所得税は、会社が一時的に預かっている負債なので<strong>所得税預り金</strong>（または預り金）で処理します。"
    },
    {
      id: "q-3-3-2",
      lessonId: "3-3",
      level: 1,
      type: "choice",
      prompt: "社会保険料のうち、会社が負担する分の勘定科目はどれですか？",
      options: [
        "法定福利費",
        "社会保険料預り金",
        "給料",
        "租税公課"
      ],
      answer: 0,
      hint: "法律で定められた福利厚生のための費用です。",
      explanation: "社会保険料の会社負担分は<strong>法定福利費</strong>（費用）、従業員負担分は<strong>社会保険料預り金</strong>（負債）で処理します。"
    },
    {
      id: "q-3-3-3",
      lessonId: "3-3",
      level: 1,
      type: "choice",
      prompt: "給料から天引きして預かっていた社会保険料を年金事務所へ納付したとき、借方に記入する勘定科目はどれですか？（会社負担分を除く）",
      options: [
        "社会保険料預り金",
        "給料",
        "未払金",
        "立替金"
      ],
      answer: 0,
      hint: "預かっていた負債を納付して消滅させます。",
      explanation: "納付することで負債がなくなるため、借方に<strong>社会保険料預り金</strong>を記入して取り崩します。"
    },
    {
      id: "q-3-3-4",
      lessonId: "3-3",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["給料", "所得税預り金", "社会保険料預り金", "法定福利費", "普通預金", "当座預金", "現金"],
      generator(useShuffle) {
        const gross = pick([300000, 400000, 500000], useShuffle);
        const tax = pick([12000, 15000, 20000], useShuffle);
        const social = pick([40000, 50000, 60000], useShuffle);
        const net = gross - tax - social;
        return {
          prompt: `従業員の給料 ${fmt(gross)}円 から、源泉所得税 ${fmt(tax)}円 と社会保険料の従業員負担分 ${fmt(social)}円 を差し引き、残額を普通預金から振り込んで支払った。`,
          hint: "借方は「給料」の総額、貸方は天引きした2つの預り金と振込額です。",
          answer: {
            debit: [{ account: "給料", amount: gross }],
            credit: [
              { account: "所得税預り金", amount: tax },
              { account: "社会保険料預り金", amount: social },
              { account: "普通預金", amount: net }
            ]
          },
          explanation: `差引支給額は ${fmt(gross)} − ${fmt(tax)} − ${fmt(social)} ＝ <strong>${fmt(net)}円</strong>。天引き分はそれぞれ預り金（負債）に計上します。`
        };
      }
    },
    {
      id: "q-3-3-5",
      lessonId: "3-3",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["社会保険料預り金", "法定福利費", "所得税預り金", "租税公課", "普通預金", "当座預金", "現金"],
      generator(useShuffle) {
        const half = pick([45000, 60000, 75000], useShuffle);
        const total = half * 2;
        return {
          prompt: `社会保険料の従業員負担分（預り金計上済み） ${fmt(half)}円 と会社負担分 ${fmt(half)}円 の合計 ${fmt(total)}円 を、普通預金から納付した。`,
          hint: "会社負担分は「法定福利費」で費用計上します。",
          answer: {
            debit: [
              { account: "社会保険料預り金", amount: half },
              { account: "法定福利費", amount: half }
            ],
            credit: [{ account: "普通預金", amount: total }]
          },
          explanation: `従業員負担分は<strong>社会保険料預り金</strong>の減少、会社負担分は<strong>法定福利費</strong>の発生として借方に並べます。`
        };
      }
    },
    {
      id: "q-3-3-6",
      lessonId: "3-3",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator(useShuffle) {
        const gross = pick([280000, 320000, 360000], useShuffle);
        const tax = pick([8000, 10000, 12000], useShuffle);
        const social = pick([42000, 48000, 54000], useShuffle);
        const net = gross - tax - social;
        return {
          prompt: `今月の給料総額は ${fmt(gross)}円 で、源泉所得税 ${fmt(tax)}円 と社会保険料の従業員負担分 ${fmt(social)}円 を天引きする。従業員へ振り込む差引支給額（手取り額）はいくらですか？`,
          hint: "給料総額から天引きする税金と社会保険料を引きます。",
          unit: "円",
          answer: net,
          explanation: `${fmt(gross)} − ${fmt(tax)} − ${fmt(social)} ＝ <strong>${fmt(net)}円</strong>。会社負担分の社会保険料は手取り額には影響しません。`
        };
      }
    },

    /* ==================== 3-4 未収金・未払金・立替金・預り金・仮払金・仮受金 ==================== */
    {
      id: "q-3-4-1",
      lessonId: "3-4",
      level: 1,
      type: "choice",
      prompt: "商品<strong>以外</strong>の備品を売却して代金を後で受け取ることになったとき、使う勘定科目はどれですか？",
      options: [
        "未収金",
        "売掛金",
        "未払金",
        "前受金"
      ],
      answer: 0,
      hint: "商品なら売掛金ですが、商品以外の場合は？",
      explanation: "商品以外の売却による債権は<strong>未収金</strong>（資産）を使います。商品以外の購入による債務は<strong>未払金</strong>（負債）です。"
    },
    {
      id: "q-3-4-2",
      lessonId: "3-4",
      level: 1,
      type: "choice",
      prompt: "従業員の出張にあたり概算で現金を渡したとき、借方に記入する勘定科目はどれですか？",
      options: [
        "仮払金",
        "旅費交通費",
        "立替金",
        "仮受金"
      ],
      answer: 0,
      hint: "金額や内訳がまだ確定していない支出を一時的に記録する資産科目です。",
      explanation: "金額が未確定の概算渡しは<strong>仮払金</strong>（資産）で処理し、帰社後の精算時に旅費交通費へ振り替えます。"
    },
    {
      id: "q-3-4-3",
      lessonId: "3-4",
      level: 1,
      type: "choice",
      prompt: "内容不明の振込入金があったとき、貸方に一時的に計上する勘定科目はどれですか？",
      options: [
        "仮受金",
        "仮払金",
        "前受金",
        "預り金"
      ],
      answer: 0,
      hint: "内容が判明するまで一時的に預かる「仮の負債」です。",
      explanation: "入金の内容や金額の理由が不明なときは<strong>仮受金</strong>（負債）で処理し、判明したら売掛金や前受金などに振り替えます。"
    },
    {
      id: "q-3-4-4",
      lessonId: "3-4",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["旅費交通費", "仮払金", "現金", "立替金", "預り金", "仮受金"],
      generator(useShuffle) {
        const scenario = pick([
          { advance: 50000, actual: 42000 },
          { advance: 60000, actual: 68000 },
          { advance: 40000, actual: 35000 }
        ], useShuffle);
        const diff = scenario.advance - scenario.actual;
        const debit = [{ account: "旅費交通費", amount: scenario.actual }];
        const credit = [{ account: "仮払金", amount: scenario.advance }];
        let detailText;
        if (diff > 0) {
          debit.push({ account: "現金", amount: diff });
          detailText = `残額 ${fmt(diff)}円 は現金で返金を受けた。`;
        } else {
          credit.push({ account: "現金", amount: -diff });
          detailText = `不足額 ${fmt(-diff)}円 は現金で追加支給した。`;
        }
        return {
          prompt: `出張から帰社した従業員から、先に概算渡ししていた ${fmt(scenario.advance)}円 について精算を受け、実際の旅費は ${fmt(scenario.actual)}円 であった。${detailText}`,
          hint: "まず貸方で「仮払金」を全額取り消し、借方に実際の「旅費交通費」を記入します。",
          answer: { debit, credit },
          explanation: `仮払金 ${fmt(scenario.advance)}円 を貸方で精算し、実際の旅費 ${fmt(scenario.actual)}円 を借方に計上します。差額 ${fmt(Math.abs(diff))}円 は${diff > 0 ? "借方「現金」（返金）" : "貸方「現金」（追加支給）"}です。`
        };
      }
    },
    {
      id: "q-3-4-5",
      lessonId: "3-4",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["仮受金", "売掛金", "前受金", "売上", "普通預金", "買掛金"],
      generator(useShuffle) {
        const ar = pick([100000, 120000, 150000], useShuffle);
        const adv = pick([30000, 50000, 60000], useShuffle);
        const total = ar + adv;
        return {
          prompt: `先に普通預金口座へ振り込まれ「仮受金」として処理していた ${fmt(total)}円 について、売掛金の回収 ${fmt(ar)}円 と商品注文の手付金 ${fmt(adv)}円 であることが判明した。`,
          hint: "借方で仮受金を取り消し、貸方に売掛金と前受金を記入します。",
          answer: {
            debit: [{ account: "仮受金", amount: total }],
            credit: [
              { account: "売掛金", amount: ar },
              { account: "前受金", amount: adv }
            ]
          },
          explanation: `内容が判明したら借方「仮受金 ${fmt(total)}」、貸方「売掛金 ${fmt(ar)}」「前受金 ${fmt(adv)}」へ振り替えます。`
        };
      }
    },
    {
      id: "q-3-4-6",
      lessonId: "3-4",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["立替金", "預り金", "発送費", "仮払金", "現金", "普通預金"],
      generator(useShuffle) {
        const amount = pick([3000, 4500, 6000], useShuffle);
        return {
          prompt: `得意先へ商品を発送する際、先方が負担すべき送料 ${fmt(amount)}円 を現金で立て替えて支払った。（なお、売掛金とは別に処理する）`,
          hint: "先方負担の送料を一時的に肩代わりした資産科目を使います。",
          answer: {
            debit: [{ account: "立替金", amount: amount }],
            credit: [{ account: "現金", amount: amount }]
          },
          explanation: `あとで先方から返してもらう権利なので、借方は発送費ではなく<strong>立替金</strong>（資産）で処理します。`
        };
      }
    },

    /* ==================== 3-5 貸付金・借入金と利息 ==================== */
    {
      id: "q-3-5-1",
      lessonId: "3-5",
      level: 1,
      type: "choice",
      prompt: "約束手形を振り出して銀行からお金を借り入れたとき、貸方に使う勘定科目はどれですか？",
      options: [
        "手形借入金",
        "支払手形",
        "手形貸付金",
        "未払金"
      ],
      answer: 0,
      hint: "商品仕入の手形ではなく、お金を借りたための手形です。",
      explanation: "借入のために手形を振り出した場合は<strong>手形借入金</strong>（負債）を使います。貸し付けた側は<strong>手形貸付金</strong>（資産）です。"
    },
    {
      id: "q-3-5-2",
      lessonId: "3-5",
      level: 1,
      type: "choice",
      prompt: "年利率3%、借入期間4か月の利息を月割計算するとき、元本に掛ける分数はどれですか？",
      options: [
        "0.03 × 4 ÷ 12",
        "0.03 × 4 ÷ 365",
        "0.03 × 12 ÷ 4",
        "0.3 × 4 ÷ 12"
      ],
      answer: 0,
      hint: "年利率は「12か月分」の利率です。",
      explanation: "月割計算は<strong>元本 × 年利率 × 月数 ÷ 12</strong>で求めます。"
    },
    {
      id: "q-3-5-3",
      lessonId: "3-5",
      level: 1,
      type: "choice",
      prompt: "簿記3級の利息の日割計算では、原則として1年を何日として計算しますか？",
      options: [
        "365日",
        "360日",
        "300日",
        "366日"
      ],
      answer: 0,
      hint: "通常の1年の日数です。",
      explanation: "日割計算は原則として<strong>1年＝365日</strong>として「元本 × 年利率 × 日数 ÷ 365」で計算します。"
    },
    {
      id: "q-3-5-4",
      lessonId: "3-5",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["普通預金", "当座預金", "貸付金", "受取利息", "借入金", "支払利息"],
      generator(useShuffle) {
        const scenario = pick([
          { principal: 1000000, rate: 3, months: 6 },
          { principal: 2000000, rate: 3, months: 4 },
          { principal: 1200000, rate: 2, months: 6 }
        ], useShuffle);
        const interest = (scenario.principal * scenario.rate * scenario.months) / (100 * 12);
        const total = scenario.principal + interest;
        return {
          prompt: `取引先への貸付金 ${fmt(scenario.principal)}円（年利率${scenario.rate}%、期間${scenario.months}か月）が満期となり、元金と利息が普通預金口座に振り込まれた。`,
          hint: `利息は ${fmt(scenario.principal)} × ${scenario.rate}% × ${scenario.months}/12 ＝ ${fmt(interest)}円 です。`,
          answer: {
            debit: [{ account: "普通預金", amount: total }],
            credit: [
              { account: "貸付金", amount: scenario.principal },
              { account: "受取利息", amount: interest }
            ]
          },
          explanation: `受取利息は ${fmt(interest)}円。普通預金に元金＋利息の合計 <strong>${fmt(total)}円</strong> が入金されます。`
        };
      }
    },
    {
      id: "q-3-5-5",
      lessonId: "3-5",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["借入金", "支払利息", "当座預金", "普通預金", "貸付金", "受取利息"],
      generator(useShuffle) {
        const scenario = pick([
          { principal: 1000000, rate: 2, months: 6 },
          { principal: 1500000, rate: 4, months: 3 },
          { principal: 2400000, rate: 2.5, months: 6 }
        ], useShuffle);
        const interest = (scenario.principal * scenario.rate * scenario.months) / (100 * 12);
        const total = scenario.principal + interest;
        return {
          prompt: `銀行からの借入金 ${fmt(scenario.principal)}円（年利率${scenario.rate}%、期間${scenario.months}か月）の返済期日が到来し、元金と利息を当座預金から引き落として支払った。`,
          hint: `支払利息は ${fmt(scenario.principal)} × ${scenario.rate}% × ${scenario.months}/12 ＝ ${fmt(interest)}円 です。`,
          answer: {
            debit: [
              { account: "借入金", amount: scenario.principal },
              { account: "支払利息", amount: interest }
            ],
            credit: [{ account: "当座預金", amount: total }]
          },
          explanation: `支払利息は ${fmt(interest)}円。元金 ${fmt(scenario.principal)}円 とあわせて合計 <strong>${fmt(total)}円</strong> を当座預金から支払います。`
        };
      }
    },
    {
      id: "q-3-5-6",
      lessonId: "3-5",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator(useShuffle) {
        const scenario = pick([
          { principal: 1000000, rate: 5, days: 73 },
          { principal: 1500000, rate: 4, days: 73 },
          { principal: 500000, rate: 5, days: 146 }
        ], useShuffle);
        const interest = (scenario.principal * scenario.rate * scenario.days) / (100 * 365);
        return {
          prompt: `元本 ${fmt(scenario.principal)}円、年利率${scenario.rate}%、借入日数${scenario.days}日（1年＝365日）のときの支払利息はいくらですか？`,
          hint: `${scenario.days}÷365 を約分すると計算がラクになります（73×5＝365）。`,
          unit: "円",
          answer: interest,
          explanation: `${fmt(scenario.principal)} × ${scenario.rate}% × ${scenario.days}/365 ＝ <strong>${fmt(interest)}円</strong>です。`
        };
      }
    },

    /* ==================== 3-6 消費税（税抜方式） ==================== */
    {
      id: "q-3-6-1",
      lessonId: "3-6",
      level: 1,
      type: "choice",
      prompt: "税抜方式において、商品の仕入時に支払った消費税を処理する勘定科目はどれですか？",
      options: [
        "仮払消費税",
        "仮受消費税",
        "未払消費税",
        "租税公課"
      ],
      answer: 0,
      hint: "あとで売上で預かった消費税から差し引ける資産です。",
      explanation: "税抜方式で支払った消費税は<strong>仮払消費税</strong>（資産）として仕入本体とは分けて記録します。"
    },
    {
      id: "q-3-6-2",
      lessonId: "3-6",
      level: 1,
      type: "choice",
      prompt: "税抜方式において、商品の売上時に顧客から受け取った消費税を処理する勘定科目はどれですか？",
      options: [
        "仮受消費税",
        "仮払消費税",
        "売上",
        "前受金"
      ],
      answer: 0,
      hint: "あとで税務署へ納めるために預かった負債です。",
      explanation: "税抜方式で売上とともに受け取った消費税は<strong>仮受消費税</strong>（負債）として貸方に記録します。"
    },
    {
      id: "q-3-6-3",
      lessonId: "3-6",
      level: 1,
      type: "choice",
      prompt: "決算時、仮受消費税が 500,000円、仮払消費税が 320,000円 のとき、差額 180,000円 はどの勘定科目に計上しますか？",
      options: [
        "未払消費税（貸方）",
        "未収消費税（借方）",
        "租税公課（借方）",
        "仮払消費税（借方）"
      ],
      answer: 0,
      hint: "預かった消費税の方が支払った消費税より多いので、税務署へ納付する義務が残ります。",
      explanation: "仮受消費税 − 仮払消費税 ＝ <strong>未払消費税 180,000円</strong>（負債・貸方）を計上します。"
    },
    {
      id: "q-3-6-4",
      lessonId: "3-6",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["仕入", "仮払消費税", "買掛金", "仮受消費税", "売上", "現金"],
      generator(useShuffle) {
        const net = pick([100000, 200000, 350000], useShuffle);
        const tax = net * 0.1;
        const total = net + tax;
        return {
          prompt: `商品 ${fmt(net)}円（税抜）を掛けで仕入れた。消費税率は10%で、税抜方式により処理する。`,
          hint: "仕入は税抜金額、10%分は借方に「仮払消費税」です。",
          answer: {
            debit: [
              { account: "仕入", amount: net },
              { account: "仮払消費税", amount: tax }
            ],
            credit: [{ account: "買掛金", amount: total }]
          },
          explanation: `消費税は ${fmt(net)} × 10% ＝ ${fmt(tax)}円。買掛金は税込合計の <strong>${fmt(total)}円</strong> です。`
        };
      }
    },
    {
      id: "q-3-6-5",
      lessonId: "3-6",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["売掛金", "売上", "仮受消費税", "仮払消費税", "仕入", "現金"],
      generator(useShuffle) {
        const net = pick([150000, 250000, 400000], useShuffle);
        const tax = net * 0.1;
        const total = net + tax;
        return {
          prompt: `商品 ${fmt(net)}円（税抜）を掛けで販売した。消費税率は10%で、税抜方式により処理する。`,
          hint: "売掛金は税込金額、貸方に「売上」と「仮受消費税」を分けます。",
          answer: {
            debit: [{ account: "売掛金", amount: total }],
            credit: [
              { account: "売上", amount: net },
              { account: "仮受消費税", amount: tax }
            ]
          },
          explanation: `消費税は ${fmt(tax)}円。借方「売掛金 ${fmt(total)}」、貸方「売上 ${fmt(net)}」「仮受消費税 ${fmt(tax)}」です。`
        };
      }
    },
    {
      id: "q-3-6-6",
      lessonId: "3-6",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["仮受消費税", "仮払消費税", "未払消費税", "租税公課", "普通預金", "法人税等"],
      generator(useShuffle) {
        const scenario = pick([
          { received: 500000, paid: 320000 },
          { received: 650000, paid: 410000 },
          { received: 800000, paid: 520000 }
        ], useShuffle);
        const payable = scenario.received - scenario.paid;
        return {
          prompt: `決算にあたり、仮受消費税の残高 ${fmt(scenario.received)}円 と仮払消費税の残高 ${fmt(scenario.paid)}円 を相殺し、納付すべき消費税額を確定させた。`,
          hint: "仮受消費税を借方、仮払消費税を貸方に書いて相殺し、差額を「未払消費税」にします。",
          answer: {
            debit: [{ account: "仮受消費税", amount: scenario.received }],
            credit: [
              { account: "仮払消費税", amount: scenario.paid },
              { account: "未払消費税", amount: payable }
            ]
          },
          explanation: `納付予定額＝${fmt(scenario.received)} − ${fmt(scenario.paid)} ＝ <strong>${fmt(payable)}円</strong>。貸方に<strong>未払消費税</strong>を計上します。`
        };
      }
    },

    /* ==================== 3-7 株式会社の資本金・配当・法人税等 ==================== */
    {
      id: "q-3-7-1",
      lessonId: "3-7",
      level: 1,
      type: "choice",
      prompt: "株式会社が株式を発行して株主から出資を受け、普通預金に払い込まれたときの貸方科目はどれですか？",
      options: [
        "資本金",
        "繰越利益剰余金",
        "借入金",
        "売上"
      ],
      answer: 0,
      hint: "返済不要の会社設立・増資の元手（純資産）です。",
      explanation: "株主からの払込額は純資産の<strong>資本金</strong>（貸方）に計上します。"
    },
    {
      id: "q-3-7-2",
      lessonId: "3-7",
      level: 1,
      type: "choice",
      prompt: "剰余金の配当を行う際、会社法で義務づけられている「利益準備金」の積立ルールとして正しいものはどれですか？",
      options: [
        "資本準備金とあわせて資本金の1/4に達するまで、配当額の1/10を積み立てる",
        "資本金の1/2に達するまで、配当額の1/10を積み立てる",
        "常に配当額の1/4を積み立てる",
        "利益準備金の積立は任意である"
      ],
      answer: 0,
      hint: "「1/4ルール」と「1/10ルール」の組み合わせです。",
      explanation: "<strong>資本準備金＋利益準備金が資本金の1/4に達するまで、配当額の1/10</strong>を利益準備金として積み立てます。"
    },
    {
      id: "q-3-7-3",
      lessonId: "3-7",
      level: 1,
      type: "choice",
      prompt: "期中に法人税等の中間納付を行ったときに使う勘定科目はどれですか？",
      options: [
        "仮払法人税等",
        "法人税等",
        "未払法人税等",
        "租税公課"
      ],
      answer: 0,
      hint: "決算で年税額が確定するまでの仮の支払いです。",
      explanation: "中間納付時は<strong>仮払法人税等</strong>（資産）で処理し、決算時に「法人税等」へ振り替えて差額を「未払法人税等」とします。"
    },
    {
      id: "q-3-7-4",
      lessonId: "3-7",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["繰越利益剰余金", "未払配当金", "利益準備金", "資本金", "普通預金", "法人税等"],
      generator(useShuffle) {
        const dividend = pick([500000, 800000, 1000000], useShuffle);
        const reserve = dividend / 10;
        const total = dividend + reserve;
        return {
          prompt: `株主総会において、繰越利益剰余金から株主配当金 ${fmt(dividend)}円 の支払いと、会社法が定める金額の利益準備金の積立が決議された。（資本準備金と利益準備金の合計は資本金の1/4未満とする）`,
          hint: "準備金は上限未満なので配当額の1/10をそのまま積み立てます。借方合計＝配当金＋利益準備金です。",
          answer: {
            debit: [{ account: "繰越利益剰余金", amount: total }],
            credit: [
              { account: "未払配当金", amount: dividend },
              { account: "利益準備金", amount: reserve }
            ]
          },
          explanation: `利益準備金＝${fmt(dividend)}×1/10＝<strong>${fmt(reserve)}円</strong>。合計 <strong>${fmt(total)}円</strong> を繰越利益剰余金から減らします。`
        };
      }
    },
    {
      id: "q-3-7-5",
      lessonId: "3-7",
      level: 2,
      type: "journal",
      hasShuffle: true,
      accountChoices: ["法人税等", "仮払法人税等", "未払法人税等", "租税公課", "普通預金", "未払消費税"],
      generator(useShuffle) {
        const totalTax = pick([450000, 600000, 850000], useShuffle);
        const interim = pick([150000, 200000, 300000], useShuffle);
        const unpaid = totalTax - interim;
        return {
          prompt: `決算にあたり、当期の法人税・住民税および事業税の年税額が ${fmt(totalTax)}円 と確定した。なお、期中に中間納付として「仮払法人税等」を ${fmt(interim)}円 計上している。`,
          hint: "借方は確定した年税額の「法人税等」。貸方は中間納付の取消しと残りの未払分です。",
          answer: {
            debit: [{ account: "法人税等", amount: totalTax }],
            credit: [
              { account: "仮払法人税等", amount: interim },
              { account: "未払法人税等", amount: unpaid }
            ]
          },
          explanation: `未払額＝${fmt(totalTax)} − ${fmt(interim)} ＝ <strong>${fmt(unpaid)}円</strong>。確定額を借方「法人税等」に計上します。`
        };
      }
    },
    {
      id: "q-3-7-6",
      lessonId: "3-7",
      level: 2,
      type: "number",
      hasShuffle: true,
      generator(useShuffle) {
        const scenario = pick([
          { capital: 10000000, capRes: 1500000, profRes: 950000, div: 1000000 },
          { capital: 8000000, capRes: 1200000, profRes: 760000, div: 600000 },
          { capital: 20000000, capRes: 3000000, profRes: 1800000, div: 1200000 }
        ], useShuffle);
        const limit = scenario.capital / 4;
        const remaining = limit - (scenario.capRes + scenario.profRes);
        const oneTenth = scenario.div / 10;
        const answer = Math.min(remaining, oneTenth);
        return {
          prompt: `資本金 ${fmt(scenario.capital)}円、資本準備金 ${fmt(scenario.capRes)}円、利益準備金 ${fmt(scenario.profRes)}円 の会社が、繰越利益剰余金から ${fmt(scenario.div)}円 を配当する。今回積み立てるべき利益準備金はいくらですか？`,
          hint: `①資本金の1/4（${fmt(limit)}円）までの残額 と ②配当額の1/10（${fmt(oneTenth)}円） の小さい方です。`,
          unit: "円",
          answer,
          explanation: `上限額＝${fmt(limit)}円、現在の準備金合計＝${fmt(scenario.capRes + scenario.profRes)}円、残枠＝${fmt(remaining)}円。配当額の1/10＝${fmt(oneTenth)}円。いずれか小さい方なので <strong>${fmt(answer)}円</strong> です。`
        };
      }
    }
  );
  // Normalize Stage 3 question schema for BokiApp runner
  window.BokiApp.questions.forEach(function (q) {
    if (!q.lessonId || !q.lessonId.startsWith("3-")) return;
    if (!q.stage) q.stage = 3;
    if (!q.tags) q.tags = ["Stage 3", q.lessonId];
    if (!q.prerequisiteLessons) q.prerequisiteLessons = [q.lessonId];
    if (q.prompt && !q.question) q.question = q.prompt;
    if (q.hint && !q.commonMistake) q.commonMistake = q.hint;
    if (q.type === "choice" && q.answerIndex === undefined && typeof q.answer === "number") {
      q.answerIndex = q.answer;
    }
    if (q.type === "journal" && !q.maxRows) q.maxRows = 3;
    if (q.generator && !q._normalized) {
      const origGen = q.generator;
      q._normalized = true;
      q.generator = function (useShuffle) {
        const res = origGen.call(this, useShuffle) || {};
        const out = Object.assign({}, res);
        if (out.prompt && !out.question) out.question = out.prompt;
        if (out.hint && !out.commonMistake) out.commonMistake = out.hint;
        if (q.type === "journal" && out.answer && out.answer.debit && out.answer.credit) {
          out.debit = out.answer.debit;
          out.credit = out.answer.credit;
        }
        if (q.type === "number" && !out.fields && typeof out.answer === "number") {
          out.fields = [{ label: out.label || "解答金額", answer: out.answer, unit: out.unit || "円" }];
        }
        return out;
      };
    }
  });
})();
