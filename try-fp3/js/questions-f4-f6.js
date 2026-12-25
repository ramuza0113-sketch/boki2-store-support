window.FPApp = window.FPApp || {};
window.FPApp.questions = window.FPApp.questions || [];

(function () {
  function pick(arr, useShuffle) {
    return useShuffle ? arr[Math.floor(Math.random() * arr.length)] : arr[0];
  }
  function fmt(n) {
    return Number(n).toLocaleString("ja-JP");
  }

  window.FPApp.questions.push(
    // =========================================================================
    // Field 4: タックスプランニング (4-1 .. 4-5) — 30問
    // =========================================================================

    // --- 4-1: 所得税の仕組みと10種類の所得 ---
    {
      id: "4-1-1",
      lessonId: "4-1",
      stage: 4,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[所得税]]は、原則として1月1日から12月31日までの1年間に生じた所得に対して課税される。",
          answer: true,
          explanation: "正しい記述です。[[所得税]]は暦年（1月1日〜12月31日）を課税期間として計算し、翌年に確定申告・納付を行います。",
          commonMistake: "法人の事業年度（決算期）と混同して「4月1日〜翌年3月31日」と誤解しないようにしましょう。"
        };
      }
    },
    {
      id: "4-1-2",
      lessonId: "4-1",
      stage: 4,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "土地や建物を売却したときの譲渡所得は、給与所得などと合算して[[総合課税]]される。",
          answer: false,
          explanation: "誤りです。土地・建物の譲渡所得は、他の所得と合算せず独立した税率で計算する「申告[[分離課税]]」の対象です。",
          commonMistake: "ゴルフ会員権や金地金などの譲渡所得は総合課税ですが、土地・建物・株式の譲渡所得は分離課税です。"
        };
      }
    },
    {
      id: "4-1-3",
      lessonId: "4-1",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[所得税]]の課税方式のうち、超過累進税率（5%〜45%）が適用される[[総合課税]]の対象となる所得はどれか。",
          options: [
            "土地や建物を譲渡したことによる譲渡所得",
            "株式を譲渡したことによる譲渡所得",
            "アパートの賃貸による不動産所得"
          ],
          answerIndex: 2,
          explanation: "正解は「アパートの賃貸による不動産所得」です。不動産所得・事業所得・給与所得・一時所得・雑所得などは[[総合課税]]の対象です。",
          commonMistake: "土地・建物や株式の譲渡所得は申告[[分離課税]]であり、給与所得などと合算しません。"
        };
      }
    },
    {
      id: "4-1-4",
      lessonId: "4-1",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "次のうち、[[所得税]]が「非課税」となるものはどれか。",
          options: [
            "遺族基礎年金・遺族厚生年金",
            "老齢基礎年金・老齢厚生年金",
            "会社から受け取った退職金"
          ],
          answerIndex: 0,
          explanation: "正解は「遺族基礎年金・遺族厚生年金」です。遺族年金や障害年金、雇用保険の基本手当、通勤手当（一定上限内）は非課税所得です。",
          commonMistake: "老齢年金は雑所得（公的年金等）、退職金は[[退職所得]]として課税対象となります。"
        };
      }
    },
    {
      id: "4-1-5",
      lessonId: "4-1",
      stage: 4,
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { label: "上場株式の売却益", cat: "申告分離課税（譲渡所得）", opts: ["総合課税（雑所得）", "申告分離課税（譲渡所得）", "非課税所得"], idx: 1 },
          { label: "会社員が受け取る通勤手当（非課税限度額内）", cat: "非課税所得", opts: ["総合課税（給与所得）", "申告分離課税", "非課税所得"], idx: 2 },
          { label: "懸賞金や生命保険の満期保険金（一時金受取）", cat: "総合課税（一時所得）", opts: ["総合課税（一時所得）", "申告分離課税（利子所得）", "源泉分離課税"], idx: 0 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `次の収入に対する[[所得税]]の課税区分として最も適切なものはどれか。\n「${c.label}」`,
          options: c.opts,
          answerIndex: c.idx,
          explanation: `「${c.label}」は「${c.cat}」に区分されます。[[総合課税]]・[[分離課税]]・非課税の3パターンを整理しておきましょう。`,
          commonMistake: "所得の種類ごとに課税方式が決まっているため、収入名と課税区分をセットで覚えましょう。"
        };
      }
    },
    {
      id: "4-1-6",
      lessonId: "4-1",
      stage: 4,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { income: 150, rate: 5, ded: 0, tax: 7.5 },
          { income: 300, rate: 10, ded: 9.75, tax: 20.25 },
          { income: 400, rate: 20, ded: 42.75, tax: 37.25 },
          { income: 500, rate: 20, ded: 42.75, tax: 57.25 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `課税総所得金額が${fmt(c.income)}万円の人の[[所得税]]額（復興特別所得税を除く）はいくらか。\n※速算表：税率${c.rate}%、控除額${c.ded}万円`,
          answer: c.tax,
          unit: "万円",
          explanation: `[[所得税]]額（速算表）＝課税総所得金額×税率−控除額です。\n${fmt(c.income)}万円×${c.rate}%−${c.ded}万円＝${c.tax}万円となります。`,
          commonMistake: "課税所得金額全体に単純に税率を掛けるだけで、控除額を引き忘れないよう注意しましょう。"
        };
      }
    },

    // --- 4-2: 給与所得・退職所得・一時所得 ---
    {
      id: "4-2-1",
      lessonId: "4-2",
      stage: 4,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "2026年基準（令和7年度税制改正反映）において、[[給与所得控除]]の最低保障額は65万円である。",
          answer: true,
          explanation: "正しい記述です。令和7年度税制改正により、[[給与所得控除]]の最低保障額は従来の55万円から65万円へ引き上げられました。",
          commonMistake: "改正前の「55万円」のまま記憶している受験生が多いため、必ず65万円にアップデートしましょう。"
        };
      }
    },
    {
      id: "4-2-2",
      lessonId: "4-2",
      stage: 4,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[一時所得]]の金額は、総所得金額に算入する際にその金額の全額が加算される。",
          answer: false,
          explanation: "誤りです。[[一時所得]]は「総収入金額−支出金額−特別控除額（最高50万円）」で計算し、総所得金額に算入するのはその「1/2」です。",
          commonMistake: "1/2にするのは総所得金額へ算入するときです。特別控除（最高50万円）を引いた後に1/2します。"
        };
      }
    },
    {
      id: "4-2-3",
      lessonId: "4-2",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[退職所得]]控除額の計算において、勤続年数が20年を超える場合の正しい計算式はどれか（1年未満の端数は切り上げ）。",
          options: [
            "40万円×勤続年数",
            "800万円＋70万円×（勤続年数−20年）",
            "1,000万円＋60万円×（勤続年数−20年）"
          ],
          answerIndex: 1,
          explanation: "正解は「800万円＋70万円×（勤続年数−20年）」です。勤続20年以下は「40万円×勤続年数（最低80万円）」です。",
          commonMistake: "勤続年数の1年未満の端数は「切り捨て」ではなく「切り上げ」て計算します。"
        };
      }
    },
    {
      id: "4-2-4",
      lessonId: "4-2",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "2026年基準で、給与等の収入金額が150万円の会社員の給与所得の金額はいくらか。",
          options: [
            "85万円",
            "95万円",
            "102万円"
          ],
          answerIndex: 0,
          explanation: "正解は「85万円」です。給与収入190万円以下は[[給与所得控除]]が最低保障額65万円となるため、150万円−65万円＝85万円です。",
          commonMistake: "改正前の控除額55万円で引いて95万円と答えてしまうのが典型的なひっかけです。"
        };
      }
    },
    {
      id: "4-2-5",
      lessonId: "4-2",
      stage: 4,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { ret: 2000, yrs: 25, ded: 1150, ans: 425 },
          { ret: 2400, yrs: 30, ded: 1500, ans: 450 },
          { ret: 1500, yrs: 18, ded: 720, ans: 390 },
          { ret: 2600, yrs: 28, ded: 1360, ans: 620 }
        ];
        const c = pick(cases, useShuffle);
        const formula = c.yrs <= 20
          ? `40万円×${c.yrs}年＝${fmt(c.ded)}万円`
          : `800万円＋70万円×(${c.yrs}年−20年)＝${fmt(c.ded)}万円`;
        return {
          question: `勤続年数${c.yrs}年の会社員（役員以外）が退職金${fmt(c.ret)}万円を受け取った場合、[[退職所得]]の金額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `退職所得控除額：${formula}\n[[退職所得]]＝(${fmt(c.ret)}万円−${fmt(c.ded)}万円)×1/2＝${fmt(c.ans)}万円です。`,
          commonMistake: "退職所得控除を引いた後、最後に1/2を掛け忘れないように注意しましょう。"
        };
      }
    },
    {
      id: "4-2-6",
      lessonId: "4-2",
      stage: 4,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { rev: 300, cost: 150, ans: 50 },
          { rev: 400, cost: 210, ans: 70 },
          { rev: 500, cost: 290, ans: 80 },
          { rev: 350, cost: 180, ans: 60 }
        ];
        const c = pick(cases, useShuffle);
        const raw = c.rev - c.cost - 50;
        return {
          question: `生命保険の満期保険金${fmt(c.rev)}万円（払込保険料総額${fmt(c.cost)}万円）を一時金で受け取った場合、総所得金額に算入される[[一時所得]]の金額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `[[一時所得]]の金額＝${fmt(c.rev)}万円−${fmt(c.cost)}万円−特別控除50万円＝${fmt(raw)}万円。\n総所得金額への算入額＝${fmt(raw)}万円×1/2＝${fmt(c.ans)}万円です。`,
          commonMistake: "「一時所得の金額」と「総所得金額に算入される金額（1/2）」のどちらを問われているか必ず確認しましょう。"
        };
      }
    },

    // --- 4-3: 損益通算と損失の繰越控除 ---
    {
      id: "4-3-1",
      lessonId: "4-3",
      stage: 4,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "不動産所得の金額の計算上生じた赤字（土地等取得のための負債利子を除く）は、給与所得と[[損益通算]]できる。",
          answer: true,
          explanation: "正しい記述です。[[損益通算]]できるのは「不動産所得・事業所得・山林所得・譲渡所得（富士山上）」の4つの赤字です。",
          commonMistake: "ただし不動産所得の赤字のうち「土地取得のための借入金利子」に相当する部分は通算できません。"
        };
      }
    },
    {
      id: "4-3-2",
      lessonId: "4-3",
      stage: 4,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "上場株式の譲渡によって生じた損失は、給与所得と[[損益通算]]することができる。",
          answer: false,
          explanation: "誤りです。上場株式の譲渡損は申告[[分離課税]]のため、給与所得（[[総合課税]]）とは[[損益通算]]できません。上場株式の配当等となら通算できます。",
          commonMistake: "「同じ上場株式等の配当・利子」となら通算OKですが、給与所得や不動産所得とは通算不可です。"
        };
      }
    },
    {
      id: "4-3-3",
      lessonId: "4-3",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[所得税]]の[[損益通算]]について、他の黒字所得から差し引くことが「できない」赤字はどれか。",
          options: [
            "事業所得の損失",
            "山林所得の損失",
            "一時所得の損失"
          ],
          answerIndex: 2,
          explanation: "正解は「一時所得の損失」です。[[損益通算]]の対象は「不動産・事業・山林・譲渡」の4所得のみであり、一時所得・雑所得・配当所得の赤字は通算できません。",
          commonMistake: "「ふじさんじょう（不・事・山・譲）」の語呂合わせで4所得を確実に覚えましょう。"
        };
      }
    },
    {
      id: "4-3-4",
      lessonId: "4-3",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[青色申告]]者が事業所得で生じた純損失（赤字）を翌年以降に繰り越して控除できる期間は最長何年か。",
          options: [
            "2年",
            "3年",
            "5年"
          ],
          answerIndex: 1,
          explanation: "正解は「3年」です。[[青色申告]]の特典として、純損失を翌年以降3年間にわたって繰り越し、各年の所得から控除できます。",
          commonMistake: "法人の繰越欠損金（10年）や還付申告期限（5年）と混同しないようにしましょう。"
        };
      }
    },
    {
      id: "4-3-5",
      lessonId: "4-3",
      stage: 4,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { sal: 500, prop: -80, temp: -30, ans: 420 },
          { sal: 620, prop: -120, temp: -40, ans: 500 },
          { sal: 480, prop: -50, temp: -20, ans: 430 },
          { sal: 700, prop: -150, temp: -50, ans: 550 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `給与所得${fmt(c.sal)}万円、不動産所得${c.prop}万円（土地取得負債利子なし）、一時所得${c.temp}万円の人の総所得金額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `不動産所得の赤字（${c.prop}万円）は[[損益通算]]できますが、一時所得の赤字（${c.temp}万円）は通算できません（0円扱い）。\nよって総所得金額＝${fmt(c.sal)}万円${c.prop}万円＝${fmt(c.ans)}万円です。`,
          commonMistake: "一時所得の赤字までうっかり引かないことが最大のポイントです。"
        };
      }
    },
    {
      id: "4-3-6",
      lessonId: "4-3",
      stage: 4,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { sal: 600, biz: -100, debtInt: 30, ans: 530 },
          { sal: 550, biz: -90, debtInt: 20, ans: 480 },
          { sal: 720, biz: -120, debtInt: 40, ans: 640 },
          { sal: 480, biz: -80, debtInt: 15, ans: 415 }
        ];
        const c = pick(cases, useShuffle);
        const usable = c.biz + c.debtInt;
        return {
          question: `給与所得${fmt(c.sal)}万円、不動産所得${c.biz}万円（うち土地取得のための負債利子${c.debtInt}万円を含む）の人の総所得金額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `不動産所得の赤字のうち、土地取得のための負債利子${c.debtInt}万円は[[損益通算]]できません。\n通算できる赤字は${c.biz}万円＋${c.debtInt}万円＝${usable}万円。\n総所得金額＝${fmt(c.sal)}万円${usable}万円＝${fmt(c.ans)}万円です。`,
          commonMistake: "建物取得の負債利子は通算できますが、土地取得の負債利子は通算できません。"
        };
      }
    },

    // --- 4-4: 所得控除（令和7年度改正対応） ---
    {
      id: "4-4-1",
      lessonId: "4-4",
      stage: 4,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "2026年基準（令和7年度税制改正反映）において、[[配偶者控除]]の対象となる配偶者の合計所得金額要件は58万円以下である。",
          answer: true,
          explanation: "正しい記述です。令和7年度税制改正により、[[配偶者控除]]や扶養控除の合計所得金額要件は48万円以下から58万円以下へ引き上げられました。",
          commonMistake: "給与収入のみの場合は「123万円以下」（123万円−[[給与所得控除]]65万円＝58万円）となります。"
        };
      }
    },
    {
      id: "4-4-2",
      lessonId: "4-4",
      stage: 4,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[医療費控除]]とセルフメディケーション税制は、確定申告により同時に併用して適用を受けることができる。",
          answer: false,
          explanation: "誤りです。通常の[[医療費控除]]とセルフメディケーション税制（特定一般用医薬品等購入費の特例）は選択適用であり、併用できません。",
          commonMistake: "どちらか有利な方1つを選んで確定申告します。"
        };
      }
    },
    {
      id: "4-4-3",
      lessonId: "4-4",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "令和7年度税制改正で新設された[[特定親族特別控除]]の「最高控除額」はいくらか。",
          options: [
            "38万円",
            "58万円",
            "63万円"
          ],
          answerIndex: 2,
          explanation: "正解は「63万円」です。生計を一にする19歳以上23歳未満の親族で、合計所得金額が58万円超123万円以下の場合に段階的に最高63万円が控除されます。",
          commonMistake: "特定扶養控除（合計所得58万円以下）と同額の最高63万円で、合計所得58万円超でも急にゼロにならない仕組みです。"
        };
      }
    },
    {
      id: "4-4-4",
      lessonId: "4-4",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "2026年基準において、[[所得税]]の[[基礎控除]]の「本則（基本額）」はいくらか。",
          options: [
            "48万円",
            "58万円",
            "65万円"
          ],
          answerIndex: 1,
          explanation: "正解は「58万円」です。令和7年度税制改正により本則が48万円から58万円へ引き上げられました（低所得層向けの特例加算あり）。",
          commonMistake: "65万円は[[給与所得控除]]の最低保障額および青色申告特別控除（e-Tax等）の上限額です。"
        };
      }
    },
    {
      id: "4-4-5",
      lessonId: "4-4",
      stage: 4,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { med: 35, ins: 10, ans: 15 },
          { med: 48, ins: 12, ans: 26 },
          { med: 28, ins: 5, ans: 13 },
          { med: 52, ins: 20, ans: 22 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `総所得金額が400万円の人が、1年間に支払った医療費${c.med}万円（うち生命保険会社から入院給付金${c.ins}万円を受領）の場合、[[医療費控除]]額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `総所得金額が200万円以上のため、足切り額は10万円です。\n[[医療費控除]]額＝${c.med}万円−${c.ins}万円−10万円＝${c.ans}万円（上限200万円）です。`,
          commonMistake: "総所得金額が200万円未満の場合は10万円ではなく「総所得金額等の5%」を差し引きます。"
        };
      }
    },
    {
      id: "4-4-6",
      lessonId: "4-4",
      stage: 4,
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { sal: 120, income: 55, label: "19歳の子（給与収入120万円・合計所得55万円）", ans: "特定扶養控除（63万円）が適用可能", opts: ["特定扶養控除（63万円）が適用可能", "特定親族特別控除のみ適用可能", "扶養関係の対象外"], idx: 0 },
          { sal: 150, income: 85, label: "20歳の子（給与収入150万円・合計所得85万円）", ans: "特定親族特別控除の対象（最高63万円）", opts: ["特定扶養控除（63万円）が適用可能", "特定親族特別控除の対象（最高63万円）", "基礎控除のみ適用可能"], idx: 1 },
          { sal: 190, income: 125, label: "21歳の子（給与収入190万円・合計所得125万円）", ans: "特定親族特別控除の対象外", opts: ["特定扶養控除（63万円）が適用可能", "特定親族特別控除の対象（最高63万円）", "特定親族特別控除の対象外"], idx: 2 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `2026年基準で、納税者と生計を一にする${c.label}について、最も適切な記述はどれか。`,
          options: c.opts,
          answerIndex: c.idx,
          explanation: `正解は「${c.ans}」です。19歳以上23歳未満の親族は、合計所得58万円以下なら特定扶養控除、58万円超123万円以下なら[[特定親族特別控除]]の対象となります。`,
          commonMistake: "合計所得123万円（給与収入のみ188万円）を超えると[[特定親族特別控除]]も適用できません。"
        };
      }
    },

    // --- 4-5: 税額控除・確定申告・年末調整・青色申告 ---
    {
      id: "4-5-1",
      lessonId: "4-5",
      stage: 4,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "会社員が[[医療費控除]]の適用を受ける場合、[[年末調整]]で手続きを完了させることができる。",
          answer: false,
          explanation: "誤りです。[[医療費控除]]・雑損控除・寄附金控除（ワンストップ特例除く）は[[年末調整]]の対象外のため、[[確定申告]]が必要です。",
          commonMistake: "[[住宅ローン控除]]も1年目は[[確定申告]]が必須です（2年目以降は[[年末調整]]で適用可能）。"
        };
      }
    },
    {
      id: "4-5-2",
      lessonId: "4-5",
      stage: 4,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[所得税]]の還付申告書は、その年の翌年1月1日から5年間提出することができる。",
          answer: true,
          explanation: "正しい記述です。納めすぎた税金を取り戻す還付申告は、通常の確定申告期間（2月16日〜3月15日）前でも翌年1月1日から5年間提出できます。",
          commonMistake: "通常の納税義務がある確定申告期限（翌年2月16日〜3月15日）と混同しないようにしましょう。"
        };
      }
    },
    {
      id: "4-5-3",
      lessonId: "4-5",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[青色申告]]特別控除で最高「65万円」の控除を受けるために必要な要件として、誤っているものはどれか。",
          options: [
            "複式簿記による記帳と貸借対照表・損益計算書の添付",
            "期限内にe-Taxで電子申告すること（または電子帳簿保存）",
            "簡易簿記（現金出納帳のみ）で紙の申告書を提出すること"
          ],
          answerIndex: 2,
          explanation: "正解は「簡易簿記で紙提出」です。簡易簿記の場合は10万円控除、複式簿記で紙提出の場合は55万円控除となります。",
          commonMistake: "65万円／55万円／10万円の3段階の違いを確実に区別して覚えましょう。"
        };
      }
    },
    {
      id: "4-5-4",
      lessonId: "4-5",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[所得税]]の[[確定申告]]における原則的な申告・納付期限はどれか。",
          options: [
            "翌年1月1日から2月15日まで",
            "翌年2月16日から3月15日まで",
            "翌年3月16日から4月15日まで"
          ],
          answerIndex: 1,
          explanation: "正解は「翌年2月16日から3月15日まで」です。期限日が土日祝日にあたる場合は翌平日が期限となります。",
          commonMistake: "贈与税の申告期限は「翌年2月1日から3月15日まで」と開始日が少し異なります。"
        };
      }
    },
    {
      id: "4-5-5",
      lessonId: "4-5",
      stage: 4,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { bal: 2000, ans: 14 },
          { bal: 3000, ans: 21 },
          { bal: 2500, ans: 17.5 },
          { bal: 1800, ans: 12.6 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `[[住宅ローン控除]]の対象となる年末ローン残高が${fmt(c.bal)}万円（控除率0.7%・借入限度額内）の場合、年間の所得税額から控除できる最大額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `[[住宅ローン控除]]は年末ローン残高×0.7%を税額から直接差し引く税額控除です。\n${fmt(c.bal)}万円×0.7%＝${c.ans}万円となります。`,
          commonMistake: "所得から引く「所得控除」ではなく、税額から直接引く「税額控除」である点がポイントです。"
        };
      }
    },
    {
      id: "4-5-6",
      lessonId: "4-5",
      stage: 4,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { inc: 300, soc: 40, basic: 58, ans: 202 },
          { inc: 420, soc: 60, basic: 58, ans: 302 },
          { inc: 280, soc: 35, basic: 58, ans: 187 },
          { inc: 500, soc: 72, basic: 58, ans: 370 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `総所得金額が${fmt(c.inc)}万円、社会保険料控除が${c.soc}万円の人の課税総所得金額は何万円か。\n※他の所得控除はなく、[[所得税]]の[[基礎控除]]額は58万円とする。`,
          answer: c.ans,
          unit: "万円",
          explanation: `課税総所得金額＝総所得金額−所得控除合計です。\n${fmt(c.inc)}万円−（社会保険料控除${c.soc}万円＋[[基礎控除]]${c.basic}万円）＝${fmt(c.ans)}万円となります。`,
          commonMistake: "令和7年度改正後の本則58万円（問題文の明記額）を使って正確に差し引きましょう。"
        };
      }
    },

    // =========================================================================
    // Field 5: 不動産 (5-1 .. 5-5) — 30問
    // =========================================================================

    // --- 5-1: 不動産の価格と登記 ---
    {
      id: "5-1-1",
      lessonId: "5-1",
      stage: 5,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "日本の[[不動産登記]]には「公信力」があるため、登記簿の内容を信じて取引した買主は常に保護される。",
          answer: false,
          explanation: "誤りです。日本の[[不動産登記]]には公信力がありません。登記を信じて取引しても、真の所有者に所有権を主張できない場合があります。",
          commonMistake: "第三者に対する「対抗力」はありますが、「公信力」はないと正確に覚えましょう。"
        };
      }
    },
    {
      id: "5-1-2",
      lessonId: "5-1",
      stage: 5,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "相続により不動産を取得した者は、自己のために相続の開始があったことを知り、かつその所有権を取得したことを知った日から3年以内に相続登記を申請する義務がある。",
          answer: true,
          explanation: "正しい記述です。2024年4月から相続登記の申請が義務化され、正当な理由なく怠ると10万円以下の過料の対象となる場合があります。",
          commonMistake: "「10カ月以内（相続税の申告期限）」や「3カ月以内（[[相続放棄]]）」と混同しないよう注意しましょう。"
        };
      }
    },
    {
      id: "5-1-3",
      lessonId: "5-1",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[不動産登記]]簿の構成において、所有権の移転や抵当権の設定などが記録される区分の組合せはどれか。",
          options: [
            "表題部＝所有権、権利部（甲区）＝抵当権",
            "権利部（甲区）＝所有権、権利部（乙区）＝抵当権",
            "権利部（甲区）＝抵当権、権利部（乙区）＝所有権"
          ],
          answerIndex: 1,
          explanation: "正解は「甲区＝所有権、乙区＝抵当権」です。表題部には所在・地番・地目・地積など物理的状況が記録されます。",
          commonMistake: "「甲（こう）＝所有権、乙（おつ）＝所有権以外（抵当権・賃借権など）」と覚えましょう。"
        };
      }
    },
    {
      id: "5-1-4",
      lessonId: "5-1",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "国土交通省が毎年1月1日時点を価格判定の基準日として評価し、3月下旬に公表する土地の価格はどれか。",
          options: [
            "[[公示価格]]",
            "[[路線価]]",
            "[[固定資産税評価額]]"
          ],
          answerIndex: 0,
          explanation: "正解は「[[公示価格]]」です。[[路線価]]は国税庁が7月に公表（公示の約80%）、[[固定資産税評価額]]は市町村が3年ごとに評価替え（公示の約70%）します。",
          commonMistake: "「いつ・誰が・何のために」公表するかを表形式で整理しておくと得点源になります。"
        };
      }
    },
    {
      id: "5-1-5",
      lessonId: "5-1",
      stage: 5,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { pub: 5000, ans: 4000 },
          { pub: 4000, ans: 3200 },
          { pub: 3500, ans: 2800 },
          { pub: 6000, ans: 4800 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `[[公示価格]]が${fmt(c.pub)}万円の土地について、一般的な目安（公示価格の80%）で計算した[[路線価]]ベースの相続税評価額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `相続税[[路線価]]の目安は[[公示価格]]の約80%です。\n${fmt(c.pub)}万円×80%＝${fmt(c.ans)}万円となります。`,
          commonMistake: "70%は[[固定資産税評価額]]の目安です。80%と取り違えないよう注意しましょう。"
        };
      }
    },
    {
      id: "5-1-6",
      lessonId: "5-1",
      stage: 5,
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { item: "固定資産税・不動産取得税・登録免許税", ans: "固定資産税評価額", opts: ["公示価格", "路線価", "固定資産税評価額"], idx: 2 },
          { item: "相続税・贈与税の土地評価", ans: "路線価", opts: ["公示価格", "路線価", "基準地標準価格"], idx: 1 },
          { item: "一般の土地取引の指標・公共事業用地の取得価格算定", ans: "公示価格", opts: ["公示価格", "路線価", "固定資産税評価額"], idx: 0 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `主に「${c.item}」の基準として用いられる土地の公的評価額はどれか。`,
          options: c.opts,
          answerIndex: c.idx,
          explanation: `正解は「${c.ans}」です。それぞれの公的価格の用途（取引指標＝[[公示価格]]、相続税＝[[路線価]]、固定資産税等＝[[固定資産税評価額]]）を押さえましょう。`,
          commonMistake: "登録免許税や不動産取得税も[[固定資産税評価額]]を使う点は頻出です。"
        };
      }
    },

    // --- 5-2: 不動産取引と宅建業法 ---
    {
      id: "5-2-1",
      lessonId: "5-2",
      stage: 5,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "宅地建物取引業者が売主となり、宅建業者でない個人を買主とする売買契約では、代金の20%を超える[[手付金]]を受領することはできない。",
          answer: true,
          explanation: "正しい記述です。宅建業者が売主の場合、受領できる[[手付金]]の上限は売買代金の20%（2割）までと法律で制限されています。",
          commonMistake: "売主が個人の場合（個人間売買）は、この20%制限は適用されません。"
        };
      }
    },
    {
      id: "5-2-2",
      lessonId: "5-2",
      stage: 5,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "不動産の売買契約において、解約手付による契約解除（買主の手付放棄・売主の倍返し）は、相手方が契約の履行に着手した後でも行うことができる。",
          answer: false,
          explanation: "誤りです。手付解除ができるのは「相手方が契約の履行に着手するまで」です。着手した後は原則として手付解除できません。",
          commonMistake: "「自分が」ではなく「相手方が」履行に着手するまで、という点がポイントです。"
        };
      }
    },
    {
      id: "5-2-3",
      lessonId: "5-2",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "民法上の[[契約不適合責任]]において、引き渡された目的物に契約内容に適合しない箇所があった場合、買主が原則として売主に通知すべき期限はどれか。",
          options: [
            "引渡しから3カ月以内",
            "不適合を知った時から1年以内",
            "不適合を知った時から3年以内"
          ],
          answerIndex: 1,
          explanation: "正解は「不適合を知った時から1年以内」です。期間内に通知すれば、追完請求・代金減額請求・損害賠償請求・契約解除を求めることができます。",
          commonMistake: "「引渡しから1年」ではなく「知った時から1年以内」という起算点に注意しましょう。"
        };
      }
    },
    {
      id: "5-2-4",
      lessonId: "5-2",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "不動産の売買契約における媒介契約のうち、依頼者が「自分で買主を見つけて直接契約すること（自己発見取引）」が禁止されているものはどれか。",
          options: [
            "一般媒介契約",
            "専任媒介契約",
            "専属専任媒介契約"
          ],
          answerIndex: 2,
          explanation: "正解は「専属専任媒介契約」です。専属専任媒介は自己発見取引が禁止され、依頼者への業務報告義務は「1週間に1回以上」となります。",
          commonMistake: "専任媒介は自己発見取引OK（報告義務は2週間に1回以上）です。"
        };
      }
    },
    {
      id: "5-2-5",
      lessonId: "5-2",
      stage: 5,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { price: 3000, ans: 600 },
          { price: 4500, ans: 900 },
          { price: 2800, ans: 560 },
          { price: 5000, ans: 1000 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `宅建業者が売主、個人が買主となる新築住宅（売買代金${fmt(c.price)}万円）の売買契約において、売主が受領できる[[手付金]]の上限額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `宅建業者が売主の場合の[[手付金]]上限は売買代金の20%です。\n${fmt(c.price)}万円×20%＝${fmt(c.ans)}万円となります。`,
          commonMistake: "10%や30%と誤認しないよう「2割（20%）」を確実に覚えておきましょう。"
        };
      }
    },
    {
      id: "5-2-6",
      lessonId: "5-2",
      stage: 5,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { price: 4000, ans: 138.6 },
          { price: 3000, ans: 105.6 },
          { price: 2000, ans: 72.6 },
          { price: 5000, ans: 171.6 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `売買代金（税抜）${fmt(c.price)}万円の中古マンションを仲介した場合、宅建業者が依頼者の一方から受け取れる仲介手数料の上限額（消費税10%込）は何万円か。\n※速算式：（売買代金×3%＋6万円）×1.1`,
          answer: c.ans,
          unit: "万円",
          explanation: `売買代金400万円超の速算式を使います。\n（${fmt(c.price)}万円×3%＋6万円）×1.1＝${c.ans}万円となります。`,
          commonMistake: "速算式で出た金額に消費税10%（×1.1）を掛け忘れないよう注意しましょう。"
        };
      }
    },

    // --- 5-3: 借地借家法 ---
    {
      id: "5-3-1",
      lessonId: "5-3",
      stage: 5,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[普通借家契約]]で契約期間を「6カ月」と定めた場合、その契約は「期間の定めのない契約」とみなされる。",
          answer: true,
          explanation: "正しい記述です。[[普通借家契約]]で期間を1年未満とした場合、期間の定めのない賃貸借契約とみなされます。",
          commonMistake: "なお[[定期借家契約]]であれば、期間1年未満の契約も有効に結ぶことができます。"
        };
      }
    },
    {
      id: "5-3-2",
      lessonId: "5-3",
      stage: 5,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[定期借家契約]]は、口頭による合意のみで有効に成立し、事前説明書面の交付も不要である。",
          answer: false,
          explanation: "誤りです。[[定期借家契約]]は公正証書等の「書面」で締結する必要があり、さらに更新がない旨を記載した事前説明書を交付・説明しなければなりません。",
          commonMistake: "[[普通借家契約]]は口頭でも成立しますが、[[定期借家契約]]は必ず書面契約＋事前説明が必要です。"
        };
      }
    },
    {
      id: "5-3-3",
      lessonId: "5-3",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[普通借家契約]]において、貸主から更新を拒絶するために原則として必要な条件はどれか。",
          options: [
            "期間満了の1年前から6カ月前までの通知と「正当な事由」",
            "借主の年収が一定の基準を下回ったことの確認",
            "期間満了の1カ月前までの口頭通知"
          ],
          answerIndex: 0,
          explanation: "正解は「1年前〜6カ月前の通知と正当な事由」です。[[普通借家契約]]は借主保護が強く、貸主都合だけでは更新拒絶できません。",
          commonMistake: "更新拒絶や解約申入れには必ず「正当事由」が求められます。"
        };
      }
    },
    {
      id: "5-3-4",
      lessonId: "5-3",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "借地借家法における「普通借地権」の当初の存続期間として、期間の定めがない場合または30年未満で定めた場合の期間はどれか。",
          options: [
            "20年",
            "30年",
            "50年"
          ],
          answerIndex: 1,
          explanation: "正解は「30年」です。普通借地権の存続期間は最低30年（1回目の更新は20年、2回目以降は10年）です。",
          commonMistake: "30年→20年→10年という段階的な期間をセットで覚えましょう。"
        };
      }
    },
    {
      id: "5-3-5",
      lessonId: "5-3",
      stage: 5,
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { type: "普通借家契約", feature: "貸主が更新を拒絶するには「正当な事由」が必要", opts: ["契約期間1年未満も有効", "貸主が更新を拒絶するには「正当な事由」が必要", "必ず公正証書等の書面が必要"], idx: 1 },
          { type: "定期借家契約", feature: "契約期間満了により更新なく確実に終了する", opts: ["契約期間満了により更新なく確実に終了する", "口頭契約でも有効に成立する", "借主は期間満了時に更新を請求できる"], idx: 0 },
          { type: "一般定期借地権", feature: "存続期間は50年以上で、更新なし・建物買取請求なし", opts: ["存続期間は30年固定", "存続期間は50年以上で、更新なし・建物買取請求なし", "事業用のみに限定される"], idx: 1 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `借地借家法上の「${c.type}」の特徴として最も適切なものはどれか。`,
          options: c.opts,
          answerIndex: c.idx,
          explanation: `正解は「${c.feature}」です。[[普通借家契約]]と[[定期借家契約]]の違いはFP3級実技・学科ともに超頻出です。`,
          commonMistake: "普通＝更新あり・口頭OK、定期＝更新なし・書面必須と対比して覚えましょう。"
        };
      }
    },
    {
      id: "5-3-6",
      lessonId: "5-3",
      stage: 5,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { months: 6, rent: 10, ans: 60 },
          { months: 6, rent: 12, ans: 72 },
          { months: 6, rent: 8, ans: 48 },
          { months: 6, rent: 15, ans: 90 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `期間の定めのない[[普通借家契約]]（月額家賃${c.rent}万円）において、貸主から正当事由をもって解約を申入れた場合、原則として申入れの日から${c.months}カ月経過で終了する。この間に発生する家賃総額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `貸主からの解約申入れは、原則として申入れから6カ月経過後に終了します。\n月額${c.rent}万円×${c.months}カ月＝${c.ans}万円となります。`,
          commonMistake: "借主からの解約予告期間は特約がなければ原則3カ月です（貸主からは6カ月）。"
        };
      }
    },

    // --- 5-4: 建築基準法（建ぺい率・容積率） ---
    {
      id: "5-4-1",
      lessonId: "5-4",
      stage: 5,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[建ぺい率]]の指定が80%の地域で、防火地域内に耐火建築物を建てる場合、[[建ぺい率]]の制限は適用されない（100%）。",
          answer: true,
          explanation: "正しい記述です。指定[[建ぺい率]]80%の地域で、防火地域内の耐火建築物等（準防火地域の耐火・準耐火等含む）を建てる場合、[[建ぺい率]]は100%（制限なし）となります。",
          commonMistake: "角地緩和（＋10%）だけでは100%にならず90%止まりである点に注意しましょう。"
        };
      }
    },
    {
      id: "5-4-2",
      lessonId: "5-4",
      stage: 5,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "前面道路の幅員が12m未満の場合の[[容積率]]は、指定[[容積率]]と法定乗数計算値のうち「大きい方」が上限となる。",
          answer: false,
          explanation: "誤りです。指定[[容積率]]と「前面道路幅員×法定乗数（住居系4/10・その他6/10）」のうち、どちらか「小さい方（厳しい方）」が上限となります。",
          commonMistake: "建築制限の判定は安全側＝「小さい方（厳しい方）」を採用します。"
        };
      }
    },
    {
      id: "5-4-3",
      lessonId: "5-4",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "敷地面積に対する「建築面積」の割合を表す指標と、「延べ面積」の割合を表す指標の正しい組合せはどれか。",
          options: [
            "建ぺい率＝建築面積÷敷地面積、容積率＝延べ面積÷敷地面積",
            "建ぺい率＝延べ面積÷敷地面積、容積率＝建築面積÷敷地面積",
            "両方とも建築面積÷敷地面積で求める"
          ],
          answerIndex: 0,
          explanation: "正解は「[[建ぺい率]]＝建築面積÷敷地面積、[[容積率]]＝延べ面積÷敷地面積」です。",
          commonMistake: "建ぺい率は「真上から見た大きさ（1階等の面積）」、容積率は「各階の床面積の合計（ボリューム）」です。"
        };
      }
    },
    {
      id: "5-4-4",
      lessonId: "5-4",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "都市計画区域のうち、すでに市街地を形成している区域およびおおむね10年以内に優先的かつ計画的に市街化を図るべき区域はどれか。",
          options: [
            "市街化区域",
            "市街化調整区域",
            "非線引き区域"
          ],
          answerIndex: 0,
          explanation: "正解は「市街化区域」です。反対に市街化を抑制すべき区域が「市街化調整区域」です。",
          commonMistake: "市街化区域では原則として一定規模以上（通常1,000㎡以上等）の開発行為に都道府県知事の許可が必要です。"
        };
      }
    },
    {
      id: "5-4-5",
      lessonId: "5-4",
      stage: 5,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { area: 200, base: 60, corner: true, fire: true, rate: 80, ans: 160 },
          { area: 150, base: 60, corner: true, fire: false, rate: 70, ans: 105 },
          { area: 200, base: 50, corner: false, fire: true, rate: 60, ans: 120 },
          { area: 180, base: 80, corner: false, fire: true, rate: 100, ans: 180 }
        ];
        const c = pick(cases, useShuffle);
        const cond = [
          c.corner ? "特定行政庁指定の角地" : "",
          c.fire ? "防火地域内の耐火建築物" : ""
        ].filter(Boolean).join("・");
        return {
          question: `敷地面積${c.area}㎡、指定[[建ぺい率]]${c.base}%の土地（${cond}）に建築できる最大の建築面積は何㎡か。`,
          answer: c.ans,
          unit: "㎡",
          explanation: `${c.base === 80 && c.fire ? "指定建ぺい率80%かつ防火地域内の耐火建築物のため、上限は100%（制限なし）です。" : `緩和後の建ぺい率上限は${c.rate}%です（角地＋10%、防火内耐火＋10%）。`}\n最大建築面積＝${c.area}㎡×${c.rate}%＝${c.ans}㎡となります。`,
          commonMistake: "角地と防火耐火の両方を満たせば＋20%まで緩和されます。"
        };
      }
    },
    {
      id: "5-4-6",
      lessonId: "5-4",
      stage: 5,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { area: 200, spec: 200, road: 4, mult: 4, eff: 160, zone: "住居系", ans: 320 },
          { area: 150, spec: 300, road: 6, mult: 4, eff: 240, zone: "住居系", ans: 360 },
          { area: 200, spec: 400, road: 6, mult: 6, eff: 360, zone: "商業系", ans: 720 },
          { area: 250, spec: 200, road: 6, mult: 4, eff: 200, zone: "住居系", ans: 500 }
        ];
        const c = pick(cases, useShuffle);
        const calc = c.road * c.mult * 10;
        return {
          question: `敷地面積${c.area}㎡、指定[[容積率]]${c.spec}%、用途地域が${c.zone}、前面道路の幅員が${c.road}mの土地に建築できる最大の延べ面積は何㎡か。`,
          answer: c.ans,
          unit: "㎡",
          explanation: `前面道路が12m未満のため、道路幅員${c.road}m×${c.mult}/10＝${calc}%と指定[[容積率]]${c.spec}%の小さい方（${c.eff}%）を採用します。\n最大延べ面積＝${c.area}㎡×${c.eff}%＝${c.ans}㎡です。`,
          commonMistake: "住居系は4/10、その他（商業・工業系）は6/10で計算します。"
        };
      }
    },

    // --- 5-5: 不動産の税金・区分所有法 ---
    {
      id: "5-5-1",
      lessonId: "5-5",
      stage: 5,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "マイホームを売却して[[3000万円特別控除]]の適用を受けた場合、所有期間が5年以下であっても適用を受けることができる。",
          answer: true,
          explanation: "正しい記述です。居住用財産の[[3000万円特別控除]]には所有期間の要件がありません。ただし住宅ローン控除とは原則併用できません。",
          commonMistake: "「所有期間10年超」が必要なのは「軽減税率の特例」です。特別控除と混同しないようにしましょう。"
        };
      }
    },
    {
      id: "5-5-2",
      lessonId: "5-5",
      stage: 5,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[区分所有法]]において、分譲マンションの「建替え決議」を行うには、区分所有者および議決権の各3/4以上の賛成が必要である。",
          answer: false,
          explanation: "誤りです。建替え決議には「区分所有者および議決権の各4/5以上」の賛成が必要です。3/4以上は規約の変更や共用部分の重大変更です。",
          commonMistake: "「建替え＝4/5以上」「規約変更・重大変更＝3/4以上」と数字を正確に分けましょう。"
        };
      }
    },
    {
      id: "5-5-3",
      lessonId: "5-5",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[不動産の譲渡所得税]]において、長期譲渡所得（税率約20.315%）と短期譲渡所得（税率約39.63%）を判定する基準時点はいつか。",
          options: [
            "譲渡契約を締結した日",
            "譲渡した年の1月1日時点",
            "物件を引き渡した日"
          ],
          answerIndex: 1,
          explanation: "正解は「譲渡した年の1月1日時点」です。その時点で所有期間が5年超なら長期、5年以下なら短期と判定されます。",
          commonMistake: "実際に売却した日時点で5年を超えていても、その年の1月1日時点で5年以下なら「短期」になります。"
        };
      }
    },
    {
      id: "5-5-4",
      lessonId: "5-5",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "次のうち、居住用財産の売却における[[3000万円特別控除]]と原則として併用が「できない」制度はどれか。",
          options: [
            "所有期間10年超の軽減税率の特例",
            "新居での住宅ローン控除",
            "相続登記の義務化に伴う申請"
          ],
          answerIndex: 1,
          explanation: "正解は「新居での[[住宅ローン控除]]」です。[[3000万円特別控除]]と[[住宅ローン控除]]は原則として併用できないため、どちらか有利な方を選択します。",
          commonMistake: "10年超の軽減税率の特例と[[3000万円特別控除]]は併用可能です。"
        };
      }
    },
    {
      id: "5-5-5",
      lessonId: "5-5",
      stage: 5,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { sell: 5000, buy: 1000, exp: 200, ans: 800 },
          { sell: 6000, buy: 1500, exp: 300, ans: 1200 },
          { sell: 4500, buy: 1000, exp: 100, ans: 400 },
          { sell: 5500, buy: 1800, exp: 200, ans: 500 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `居住用財産（マイホーム）を${fmt(c.sell)}万円で売却した（取得費${fmt(c.buy)}万円、譲渡費用${c.exp}万円）。[[3000万円特別控除]]を適用した場合の課税譲渡所得金額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `課税譲渡所得金額＝譲渡収入−(取得費＋譲渡費用)−3,000万円です。\n${fmt(c.sell)}万円−(${fmt(c.buy)}万円＋${c.exp}万円)−3,000万円＝${fmt(c.ans)}万円となります。`,
          commonMistake: "譲渡費用（仲介手数料や印紙代等）を足し忘れないようにしましょう。"
        };
      }
    },
    {
      id: "5-5-6",
      lessonId: "5-5",
      stage: 5,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { gain: 1000, long: true, ans: 203.15 },
          { gain: 1000, long: false, ans: 396.3 },
          { gain: 2000, long: true, ans: 406.3 },
          { gain: 500, long: false, ans: 198.15 }
        ];
        const c = pick(cases, useShuffle);
        const rate = c.long ? "20.315" : "39.63";
        const kind = c.long ? "長期譲渡所得（5年超）" : "短期譲渡所得（5年以下）";
        return {
          question: `不動産の譲渡所得が${fmt(c.gain)}万円、譲渡した年の1月1日時点での所有期間が${c.long ? "8年" : "3年"}の場合、[[不動産の譲渡所得税]]（所得税・復興特別所得税・住民税の合計）は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `${kind}に該当するため、合計税率は${rate}%です。\n${fmt(c.gain)}万円×${rate}%＝${c.ans}万円となります。`,
          commonMistake: "長期（約20.315%）と短期（約39.63%）の税率差は約2倍あるため超重要です。"
        };
      }
    },

    // =========================================================================
    // Field 6: 相続・事業承継 (6-1 .. 6-5) — 30問
    // =========================================================================

    // --- 6-1: 法定相続人・法定相続分・代襲相続 ---
    {
      id: "6-1-1",
      lessonId: "6-1",
      stage: 6,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "子が[[相続放棄]]をした場合、その子の子（被相続人の孫）が代わりに相続人となる（[[代襲相続]]）。",
          answer: false,
          explanation: "誤りです。[[相続放棄]]では[[代襲相続]]は発生しません。代襲相続の原因となるのは「相続開始前の死亡・欠格・廃除」の3つだけです。",
          commonMistake: "「放棄は代襲なし」と鉄板ルールとして覚えましょう。"
        };
      }
    },
    {
      id: "6-1-2",
      lessonId: "6-1",
      stage: 6,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[法定相続人]]が配偶者と被相続人の兄の2人である場合、配偶者の[[法定相続分]]は3/4、兄は1/4である。",
          answer: true,
          explanation: "正しい記述です。配偶者と兄弟姉妹が相続人の場合、[[法定相続分]]は配偶者3/4・兄弟姉妹1/4となります。",
          commonMistake: "配偶者と子＝1/2：1/2、配偶者と直系尊属＝2/3：1/3、配偶者と兄弟姉妹＝3/4：1/4です。"
        };
      }
    },
    {
      id: "6-1-3",
      lessonId: "6-1",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "被相続人に配偶者と子2人、さらに存命の両親がいる場合、民法上の[[法定相続人]]となる組合せはどれか。",
          options: [
            "配偶者と子2人",
            "配偶者と子2人と両親",
            "配偶者と両親"
          ],
          answerIndex: 0,
          explanation: "正解は「配偶者と子2人」です。配偶者は常に相続人となり、第1順位（子）がいるため第2順位（直系尊属＝両親）は相続人になりません。",
          commonMistake: "上位の順位の相続人が1人でもいると、下位の順位の人は相続人になりません。"
        };
      }
    },
    {
      id: "6-1-4",
      lessonId: "6-1",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "被相続人に配偶者と両親（父・母）がいる場合（子なし）、父1人あたりの[[法定相続分]]はどれか。",
          options: [
            "1/3",
            "1/4",
            "1/6"
          ],
          answerIndex: 2,
          explanation: "正解は「1/6」です。配偶者2/3・直系尊属全体で1/3となるため、両親2人で均等に分けると1/3×1/2＝1/6ずつです。",
          commonMistake: "「直系尊属全体」の1/3を人数分で割るのを忘れないようにしましょう。"
        };
      }
    },
    {
      id: "6-1-5",
      lessonId: "6-1",
      stage: 6,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { estate: 4000, heirs: "配偶者と子2人", frac: "1/2×1/2＝1/4", ans: 1000 },
          { estate: 6000, heirs: "配偶者と子2人", frac: "1/2×1/2＝1/4", ans: 1500 },
          { estate: 6000, heirs: "配偶者と直系尊属1人（父のみ）", frac: "1/3", ans: 2000 },
          { estate: 4800, heirs: "配偶者と兄弟2人", frac: "1/4×1/2＝1/8", ans: 600 }
        ];
        const c = pick(cases, useShuffle);
        const target = c.heirs.includes("子") ? "子1人" : (c.heirs.includes("父") ? "父" : "兄弟1人");
        return {
          question: `遺産総額が${fmt(c.estate)}万円、[[法定相続人]]が「${c.heirs}」のとき、${target}の[[法定相続分]]相当額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `このケースにおける${target}の[[法定相続分]]は「${c.frac}」です。\nよって${fmt(c.estate)}万円×（${c.frac.split("＝").pop()}）＝${fmt(c.ans)}万円となります。`,
          commonMistake: "問題文で問われているのが配偶者か、子・親・兄弟1人分かを確認してから計算しましょう。"
        };
      }
    },
    {
      id: "6-1-6",
      lessonId: "6-1",
      stage: 6,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { estate: 4800, sub: 2, ans: 600 },
          { estate: 6400, sub: 2, ans: 800 },
          { estate: 7200, sub: 3, ans: 600 },
          { estate: 3600, sub: 2, ans: 450 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `遺産総額が${fmt(c.estate)}万円。[[法定相続人]]は配偶者と長男・次男（次男は相続開始前に死亡しており、次男には子＝孫が${c.sub}人いる）。[[代襲相続]]する孫1人あたりの[[法定相続分]]相当額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `配偶者1/2、子全体1/2（長男1/4・死亡した次男の枠1/4）です。\n孫${c.sub}人が次男の枠1/4を均等に[[代襲相続]]するため、孫1人は${fmt(c.estate)}万円×1/4÷${c.sub}＝${fmt(c.ans)}万円となります。`,
          commonMistake: "孫が複数いても、親（次男）が本来受け取るはずだった1/4を頭割りで分けます。"
        };
      }
    },

    // --- 6-2: 相続放棄・遺言・遺留分 ---
    {
      id: "6-2-1",
      lessonId: "6-2",
      stage: 6,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "被相続人の兄弟姉妹が[[法定相続人]]である場合、兄弟姉妹にも最低限の取り分である[[遺留分]]が認められる。",
          answer: false,
          explanation: "誤りです。兄弟姉妹には[[遺留分]]は一切認められていません。",
          commonMistake: "遺留分があるのは「配偶者・子（代襲者含む）・直系尊属」のみです。"
        };
      }
    },
    {
      id: "6-2-2",
      lessonId: "6-2",
      stage: 6,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "公正証書[[遺言]]は、相続開始後に家庭裁判所での「検認」を受ける必要がない。",
          answer: true,
          explanation: "正しい記述です。公正証書[[遺言]]や、法務局の保管制度を利用した自筆証書[[遺言]]は家庭裁判所の検認が不要です。",
          commonMistake: "自宅で保管していた通常の自筆証書[[遺言]]や秘密証書[[遺言]]は検認が必要です。"
        };
      }
    },
    {
      id: "6-2-3",
      lessonId: "6-2",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[相続放棄]]や限定承認の手続きを家庭裁判所に申述する期限はどれか。",
          options: [
            "自己のために相続開始があったことを知った時から3カ月以内",
            "被相続人が死亡した日の翌日から10カ月以内",
            "相続を知った日から3年以内"
          ],
          answerIndex: 0,
          explanation: "正解は「知った時から3カ月以内」です。10カ月以内は[[相続税の申告期限]]、3年以内は相続登記の申請期限です。",
          commonMistake: "相続に関する3つの期限（3カ月・10カ月・3年）を必ず並べて覚えましょう。"
        };
      }
    },
    {
      id: "6-2-4",
      lessonId: "6-2",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "直系尊属（親）のみが[[法定相続人]]である場合、全体の[[遺留分]]の割合はどれか。",
          options: [
            "1/2",
            "1/3",
            "1/4"
          ],
          answerIndex: 1,
          explanation: "正解は「1/3」です。[[遺留分]]は、直系尊属のみが相続人の場合が「1/3」、それ以外（配偶者や子がいる場合）は「1/2」です。",
          commonMistake: "配偶者と直系尊属が相続人の場合は、直系尊属「のみ」ではないため全体1/2になります。"
        };
      }
    },
    {
      id: "6-2-5",
      lessonId: "6-2",
      stage: 6,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { estate: 6000, who: "配偶者と子1人", target: "子", ratio: "1/2×1/2＝1/4", ans: 1500 },
          { estate: 8000, who: "配偶者と子2人", target: "配偶者", ratio: "1/2×1/2＝1/4", ans: 2000 },
          { estate: 6000, who: "父のみ（直系尊属のみ）", target: "父", ratio: "1/3", ans: 2000 },
          { estate: 9000, who: "配偶者と母1人", target: "母", ratio: "1/3×1/2＝1/6", ans: 1500 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `遺産総額${fmt(c.estate)}万円、[[法定相続人]]が「${c.who}」のとき、${c.target}の[[遺留分]]の金額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `このケースの${c.target}の[[遺留分]]割合は「${c.ratio}」です。\n${fmt(c.estate)}万円×（${c.ratio.split("＝").pop()}）＝${fmt(c.ans)}万円となります。`,
          commonMistake: "直系尊属「のみ」か、それ以外（全体1/2）かを最初に必ず確認しましょう。"
        };
      }
    },
    {
      id: "6-2-6",
      lessonId: "6-2",
      stage: 6,
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { type: "自筆証書遺言（法務局保管なし）", needWitness: "証人は不要", check: "検認が必要", opts: ["証人2人以上が必要・検認不要", "証人は不要・検認が必要", "証人2人以上が必要・検認が必要"], idx: 1 },
          { type: "公正証書遺言", needWitness: "証人2人以上が必要", check: "検認不要", opts: ["証人2人以上が必要・検認不要", "証人は不要・検認が必要", "証人は不要・検認不要"], idx: 0 },
          { type: "自筆証書遺言（法務局保管制度利用）", needWitness: "証人は不要", check: "検認不要", opts: ["証人2人以上が必要・検認不要", "証人は不要・検認が必要", "証人は不要・検認不要"], idx: 2 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `「${c.type}」の要件として正しい組合せはどれか。`,
          options: c.opts,
          answerIndex: c.idx,
          explanation: `「${c.type}」は、${c.needWitness}・家庭裁判所の${c.check}です。`,
          commonMistake: "自筆証書[[遺言]]でも、財産目録はパソコン作成でき、法務局保管制度を使えば検認が不要になります。"
        };
      }
    },

    // --- 6-3: 相続税の基礎控除・非課税枠・申告期限 ---
    {
      id: "6-3-1",
      lessonId: "6-3",
      stage: 6,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[相続税の基礎控除]]の計算において、[[相続放棄]]をした者は[[法定相続人]]の数に含めない。",
          answer: false,
          explanation: "誤りです。[[相続税の基礎控除]]や[[死亡保険金の非課税枠]]の計算では、[[相続放棄]]がなかったものとして人数に含めます。",
          commonMistake: "ただし、放棄した人が実際に受け取った死亡保険金には非課税枠が適用されません。"
        };
      }
    },
    {
      id: "6-3-2",
      lessonId: "6-3",
      stage: 6,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[相続税の申告期限]]は、相続の開始があったことを知った日の翌日から10カ月以内である。",
          answer: true,
          explanation: "正しい記述です。申告・納付ともに10カ月以内に、被相続人の住所地を管轄する税務署へ行います。",
          commonMistake: "「相続人の住所地」ではなく「被相続人の住所地」の税務署へ申告します。"
        };
      }
    },
    {
      id: "6-3-3",
      lessonId: "6-3",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "相続人が受け取る「死亡保険金」と「死亡退職金」の相続税非課税限度額の合計はいくらか（[[法定相続人]]の数をN人とする）。",
          options: [
            "合計で 500万円×N人",
            "それぞれ 500万円×N人（合計 1,000万円×N人）",
            "それぞれ 600万円×N人"
          ],
          answerIndex: 1,
          explanation: "正解は「それぞれ500万円×N人」です。[[死亡保険金の非課税枠]]と死亡退職金の非課税枠は別枠で適用されます。",
          commonMistake: "600万円は基礎控除の加算額（3,000万円＋600万円×N人）です。"
        };
      }
    },
    {
      id: "6-3-4",
      lessonId: "6-3",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[相続税の申告期限]]における納付方法の原則はどれか。",
          options: [
            "金銭による一括納付",
            "10年間の分割延納",
            "不動産等による物納"
          ],
          answerIndex: 0,
          explanation: "正解は「金銭による一括納付」です。それが困難な場合に限り、要件を満たせば延納や物納が認められます。",
          commonMistake: "物納は延納によっても金銭で納付することが困難な場合の最終手段です。"
        };
      }
    },
    {
      id: "6-3-5",
      lessonId: "6-3",
      stage: 6,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { n: 3, drop: 1, ans: 4800 },
          { n: 2, drop: 0, ans: 4200 },
          { n: 4, drop: 1, ans: 5400 },
          { n: 5, drop: 2, ans: 6000 }
        ];
        const c = pick(cases, useShuffle);
        const dropText = c.drop > 0 ? `（うち${c.drop}人が相続放棄）` : "";
        return {
          question: `[[法定相続人]]が${c.n}人${dropText}である場合の、[[相続税の基礎控除]]額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `基礎控除計算では[[相続放棄]]した人も人数に含めます。\n3,000万円＋600万円×${c.n}人＝${fmt(c.ans)}万円です。`,
          commonMistake: "放棄した人数を引いて計算するのが最も多い失点パターンです。"
        };
      }
    },
    {
      id: "6-3-6",
      lessonId: "6-3",
      stage: 6,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { ins: 2000, n: 3, ans: 500 },
          { ins: 2500, n: 2, ans: 1500 },
          { ins: 1800, n: 3, ans: 300 },
          { ins: 3000, n: 4, ans: 1000 }
        ];
        const c = pick(cases, useShuffle);
        const exempt = 500 * c.n;
        return {
          question: `相続人（[[法定相続人]]${c.n}人・放棄なし）が受け取った死亡保険金が合計${fmt(c.ins)}万円のとき、[[死亡保険金の非課税枠]]を超え、相続税の課税対象となる金額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `非課税限度額＝500万円×${c.n}人＝${fmt(exempt)}万円。\n課税対象額＝${fmt(c.ins)}万円−${fmt(exempt)}万円＝${fmt(c.ans)}万円です。`,
          commonMistake: "非課税枠そのもの（500万円×N）ではなく、超えた「課税対象額」を問われている点に注意しましょう。"
        };
      }
    },

    // --- 6-4: 相続税の財産評価・特例 ---
    {
      id: "6-4-1",
      lessonId: "6-4",
      stage: 6,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[配偶者の税額軽減]]を適用すれば、配偶者が取得した正味遺産額が「1億6,000万円」または「配偶者の[[法定相続分]]相当額」のどちらか多い金額まで相続税は課されない。",
          answer: true,
          explanation: "正しい記述です。ただし、この特例を適用するためには税額がゼロであっても必ず期限内に相続税の申告書を提出する必要があります。",
          commonMistake: "「税金0円だから申告不要」と思い込まないよう注意しましょう。申告必須です。"
        };
      }
    },
    {
      id: "6-4-2",
      lessonId: "6-4",
      stage: 6,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[小規模宅地等の特例]]（特定居住用宅地等）では、被相続人の自宅敷地について330㎡までの部分を50%減額して評価することができる。",
          answer: false,
          explanation: "誤りです。特定居住用宅地等は330㎡まで「80%」減額して評価できます（つまり評価額が20%になります）。",
          commonMistake: "50%減額は貸付事業用宅地等（200㎡まで）です。自宅は330㎡・80%減額です。"
        };
      }
    },
    {
      id: "6-4-3",
      lessonId: "6-4",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "相続税の課税価格の計算において、遺産から控除できる「債務控除」の対象に含まれないものはどれか。",
          options: [
            "被相続人の葬式費用",
            "被相続人の未納の所得税・住民税",
            "香典返しの費用・墓石購入代金"
          ],
          answerIndex: 2,
          explanation: "正解は「香典返しの費用・墓石購入代金」です。葬式費用や被相続人の借入金・未払税金は控除できますが、香典返しや墓石・仏壇の購入費は対象外です。",
          commonMistake: "生前に購入したお墓や仏壇は非課税財産ですが、死後に購入した墓石代は債務控除できません。"
        };
      }
    },
    {
      id: "6-4-4",
      lessonId: "6-4",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "相続財産の評価における「[[小規模宅地等の特例]]」（特定居住用宅地等）の限度面積と減額割合の正しい組合せはどれか。",
          options: [
            "200㎡まで ／ 50%減額",
            "330㎡まで ／ 80%減額",
            "400㎡まで ／ 80%減額"
          ],
          answerIndex: 1,
          explanation: "正解は「330㎡まで ／ 80%減額」です。なお400㎡まで80%減額は特定事業用宅地等、200㎡まで50%減額は貸付事業用宅地等です。",
          commonMistake: "自宅（居住用）＝330㎡・80%、事業用＝400㎡・80%、貸付＝200㎡・50%と整理しましょう。"
        };
      }
    },
    {
      id: "6-4-5",
      lessonId: "6-4",
      stage: 6,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { val: 5000, area: 300, ans: 1000 },
          { val: 4000, area: 250, ans: 800 },
          { val: 6000, area: 330, ans: 1200 },
          { val: 3500, area: 200, ans: 700 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `被相続人の自宅敷地（面積${c.area}㎡・通常評価額${fmt(c.val)}万円）に[[小規模宅地等の特例]]（特定居住用宅地等）を適用した場合、減額後の相続税評価額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `330㎡以内のため全体を80%減額（評価額20%）します。\n${fmt(c.val)}万円×(1−0.8)＝${fmt(c.ans)}万円です。`,
          commonMistake: "「減額される金額（80%）」ではなく「減額後の評価額（20%）」を問われているかよく読みましょう。"
        };
      }
    },
    {
      id: "6-4-6",
      lessonId: "6-4",
      stage: 6,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { road: 200, area: 200, ans: 4000 },
          { road: 150, area: 180, ans: 2700 },
          { road: 250, area: 160, ans: 4000 },
          { road: 180, area: 250, ans: 4500 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `[[路線価]]${c.road}千円/㎡の道路に面する自用地（地積${c.area}㎡・各種補正率1.00）の相続税評価額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `評価額＝${c.road}千円×${c.area}㎡＝${fmt(c.road * c.area)}千円＝${fmt(c.ans)}万円となります。`,
          commonMistake: "[[路線価]]の単位は「千円/㎡」です。万円への単位換算（1/10）を忘れないようにしましょう。"
        };
      }
    },

    // --- 6-5: 贈与税（暦年課税・相続時精算課税） ---
    {
      id: "6-5-1",
      lessonId: "6-5",
      stage: 6,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[暦年課税]]における生前贈与の相続財産への持ち戻し加算期間は、改正により相続開始前3年以内から7年以内へ延長されている。",
          answer: true,
          explanation: "正しい記述です。令和5年度税制改正により、2024年以降の贈与から持ち戻し期間が3年から段階的に7年へ延長されました（延長された4年間分は総額100万円まで控除）。",
          commonMistake: "なお、[[相続時精算課税]]の年110万円基礎控除分は、持ち戻し（加算）不要です。"
        };
      }
    },
    {
      id: "6-5-2",
      lessonId: "6-5",
      stage: 6,
      level: 1,
      type: "ox",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[相続時精算課税]]を選択した場合、年間110万円の基礎控除額以内の贈与であっても、毎年必ず贈与税の申告が必要である。",
          answer: false,
          explanation: "誤りです。改正後の[[相続時精算課税]]では、年110万円の基礎控除が創設され、基礎控除内の贈与であれば申告不要かつ相続財産への持ち戻しも不要です。",
          commonMistake: "ただし「最初に選択する際」は、選択届出書を税務署に提出する必要があります。"
        };
      }
    },
    {
      id: "6-5-3",
      lessonId: "6-5",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[相続時精算課税]]制度において、年110万円の基礎控除を超える贈与について適用できる「累計特別控除額」と、特別控除を超えた部分にかかる税率はどれか。",
          options: [
            "累計2,000万円 ／ 一律15%",
            "累計2,500万円 ／ 一律20%",
            "累計3,000万円 ／ 一律20%"
          ],
          answerIndex: 1,
          explanation: "正解は「累計2,500万円 ／ 一律20%」です。超えた分に一律20%の贈与税がかかりますが、相続時に精算されます。",
          commonMistake: "贈与税の配偶者控除（おしどり贈与）は2,000万円（＋基礎控除110万円）です。"
        };
      }
    },
    {
      id: "6-5-4",
      lessonId: "6-5",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[暦年課税]]における贈与税の申告・納付期限として正しいものはどれか。",
          options: [
            "贈与を受けた年の翌年2月1日から3月15日まで",
            "贈与を受けた年の翌年2月16日から3月15日まで",
            "贈与を受けた日の翌日から10カ月以内"
          ],
          answerIndex: 0,
          explanation: "正解は「翌年2月1日から3月15日まで」です。[[所得税]]の確定申告（2月16日開始）より半月早く始まります。",
          commonMistake: "終了日は所得税と同じ3月15日ですが、開始日は2月1日です。"
        };
      }
    },
    {
      id: "6-5-5",
      lessonId: "6-5",
      stage: 6,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { gift: 310, rate: 10, ded: 0, ans: 20 },
          { gift: 410, rate: 15, ded: 10, ans: 35 },
          { gift: 510, rate: 15, ded: 10, ans: 50 },
          { gift: 610, rate: 20, ded: 30, ans: 70 }
        ];
        const c = pick(cases, useShuffle);
        const taxable = c.gift - 110;
        return {
          question: `20歳の子が父から現金${c.gift}万円の贈与を受けた（[[暦年課税]]・特例税率）。贈与税額は何万円か。\n※基礎控除110万円、基礎控除後の課税価格${taxable}万円に対して税率${c.rate}%・控除額${c.ded}万円とする。`,
          answer: c.ans,
          unit: "万円",
          explanation: `基礎控除後の課税価格＝${c.gift}万円−110万円＝${taxable}万円。\n贈与税額＝${taxable}万円×${c.rate}%−${c.ded}万円＝${c.ans}万円となります。`,
          commonMistake: "贈与額そのものではなく、基礎控除110万円を引いた「課税価格」に税率を掛けます。"
        };
      }
    },
    {
      id: "6-5-6",
      lessonId: "6-5",
      stage: 6,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { gift: 3110, ans: 100 },
          { gift: 2910, ans: 60 },
          { gift: 3610, ans: 200 },
          { gift: 2710, ans: 20 }
        ];
        const c = pick(cases, useShuffle);
        const over = c.gift - 110 - 2500;
        return {
          question: `初めて[[相続時精算課税]]を選択した子（25歳）が、父（65歳）から同年中に現金${fmt(c.gift)}万円の贈与を受けた場合、この年に納付する贈与税額は何万円か。`,
          answer: c.ans,
          unit: "万円",
          explanation: `課税対象額＝${fmt(c.gift)}万円−基礎控除110万円−特別控除2,500万円＝${fmt(over)}万円。\n超過分に一律20%がかかるため、${fmt(over)}万円×20%＝${fmt(c.ans)}万円です。`,
          commonMistake: "改正後は年110万円の基礎控除と累計2,500万円の特別控除の両方を差し引いてから20%を掛けます。"
        };
      }
    }
  );
})();
