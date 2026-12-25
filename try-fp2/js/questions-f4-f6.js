window.FPApp = window.FPApp || {};
window.FPApp.questions = window.FPApp.questions || [];

(function () {
  function pick(arr, useShuffle) {
    return useShuffle ? arr[Math.floor(Math.random() * arr.length)] : arr[0];
  }
  function fmt(n) {
    return Number(n).toLocaleString("ja-JP", { maximumFractionDigits: 4 });
  }

  window.FPApp.questions.push(
    // =========================================================================
    // Field 4: タックスプランニング (4-1 .. 4-6) — 36問
    // =========================================================================

    // --- 4-1: 所得税の仕組み・令和7年税制改正 ---
    {
      id: "4-1-1",
      lessonId: "4-1",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "2026年基準（令和7年度税制改正反映）における所得税の[[給与所得控除]]および[[基礎控除]]の金額に関する記述として、最も適切なものはどれか。",
          options: [
            "給与所得控除の最低保障額は65万円、基礎控除の本則基本額は58万円である",
            "給与所得控除の最低保障額は55万円、基礎控除の本則基本額は48万円である",
            "給与所得控除の最低保障額は65万円、基礎控除の本則基本額は48万円である",
            "給与所得控除の最低保障額は55万円、基礎控除の本則基本額は58万円である"
          ],
          answerIndex: 0,
          explanation: "正解は「給与所得控除の最低保障額は65万円、基礎控除の本則基本額は58万円である」です。令和7年度税制改正により、それぞれ55万円→65万円、48万円→58万円（低所得層に特例加算あり）へ引き上げられました。",
          commonMistake: "改正前の「55万円・48万円」と混同しないよう、2026年CBT基準の65万円・58万円を確実に覚えましょう。"
        };
      }
    },
    {
      id: "4-1-2",
      lessonId: "4-1",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "所得税における10種類の所得のうち、他の所得と合算して超過累進税率を適用する「総合課税」の対象となるものはどれか。",
          options: [
            "土地・建物を売却したときの譲渡所得",
            "賃貸アパートの経営による不動産所得",
            "上場株式を売却したときの譲渡所得",
            "退職金を一時金で受け取ったときの退職所得"
          ],
          answerIndex: 1,
          explanation: "正解は「賃貸アパートの経営による不動産所得」です。不動産所得・事業所得・給与所得・一時所得・雑所得などは総合課税の対象です。",
          commonMistake: "土地・建物の譲渡所得や株式の譲渡所得は申告分離課税、退職所得も分離課税です。"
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
          question: "次のうち、所得税法上「非課税所得」に該当するものの組合せとして最も適切なものはどれか。",
          options: [
            "老齢基礎年金・雇用保険の基本手当",
            "遺族厚生年金・傷害保険の保険金",
            "会社からの退職一時金・通勤手当（非課税限度額内）",
            "懸賞の賞金・宝くじの当せん金"
          ],
          answerIndex: 1,
          explanation: "正解は「遺族厚生年金・傷害保険の保険金」です。遺族年金・障害年金、身体の傷害に起因して支払われる保険金、雇用保険の基本手当、宝くじの当せん金は非課税です。",
          commonMistake: "老齢年金は雑所得、退職一時金は退職所得、懸賞の賞金は一時所得として課税されます。"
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
          question: "給与所得者の所得税の課税関係に関する記述として、最も不適切なものはどれか。",
          options: [
            "所得税の課税期間は、原則として1月1日から12月31日までの暦年である",
            "年収190万円以下の給与所得者の給与所得控除額は一律65万円である",
            "年収2,000万円を超える給与所得者は、年末調整のみで納税を完了できる",
            "給与所得の金額は、原則として給与収入金額から給与所得控除額を控除して求める"
          ],
          answerIndex: 2,
          explanation: "正解は「年収2,000万円を超える給与所得者は、年末調整のみで納税を完了できる」です。給与収入が2,000万円を超える場合は年末調整の対象外となり、確定申告が必要です。",
          commonMistake: "給与所得控除の最低保障額65万円の適用上限は年収190万円以下です。"
        };
      }
    },
    {
      id: "4-1-5",
      lessonId: "4-1",
      stage: 4,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { salary: 180, ded: 65, otherDed: 58, taxRate: 5, quickDed: 0, income: 57, tax: 2.85 },
          { salary: 400, ded: 124, otherDed: 58, taxRate: 10, quickDed: 9.75, income: 218, tax: 12.05 },
          { salary: 500, ded: 144, otherDed: 58, taxRate: 10, quickDed: 9.75, income: 298, tax: 20.05 },
          { salary: 600, ded: 164, otherDed: 58, taxRate: 20, quickDed: 42.75, income: 378, tax: 32.85 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `給与収入が${fmt(c.salary)}万円（給与所得控除額${fmt(c.ded)}万円）の人の所得税額（復興特別所得税を除く）はいくらか。\n※所得控除は適用される基礎控除${fmt(c.otherDed)}万円のみとする。\n※速算表：税率${c.taxRate}%、控除額${c.quickDed}万円`,
          answer: c.tax,
          unit: "万円",
          explanation: `給与所得＝${fmt(c.salary)}万円−${fmt(c.ded)}万円＝${fmt(c.salary - c.ded)}万円。\n課税総所得金額＝${fmt(c.salary - c.ded)}万円−基礎控除${fmt(c.otherDed)}万円＝${fmt(c.income)}万円。\n所得税額＝${fmt(c.income)}万円×${c.taxRate}%−${c.quickDed}万円＝${c.tax}万円です。`,
          commonMistake: "収入金額からそのまま基礎控除を引かず、必ず先に給与所得控除を引いて給与所得を求めましょう。"
        };
      }
    },
    {
      id: "4-1-6",
      lessonId: "4-1",
      stage: 4,
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          {
            label: "銀行の定期預金の利子",
            opts: ["利子所得（原則20.315%の源泉分離課税）", "利子所得（総合課税）", "雑所得（総合課税）", "配当所得（申告分離課税）"],
            idx: 0,
            detail: "国内の定期預金の利子は、所得税15%・復興特別所得税0.315%・住民税5%の合計20.315%が源泉徴収されて課税関係が終了します。"
          },
          {
            label: "外貨定期預金の為替差益（満期時）",
            opts: ["利子所得（源泉分離課税）", "雑所得（総合課税）", "一時所得（総合課税）", "譲渡所得（申告分離課税）"],
            idx: 1,
            detail: "外貨預金の利子は利子所得（源泉分離課税）ですが、為替差益は雑所得として総合課税の対象となります。"
          },
          {
            label: "公社債の利子（特定公社債）",
            opts: ["利子所得（申告分離課税の対象）", "利子所得（総合課税のみ）", "配当所得（総合課税のみ）", "非課税所得"],
            idx: 0,
            detail: "特定公社債等の利子は、上場株式等の配当等と同様に申告分離課税（20.315%）の対象となり、譲渡損失との損益通算が可能です。"
          }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `次の金融商品等から生じる所得に対する所得税の課税区分として、最も適切なものはどれか。\n「${c.label}」`,
          options: c.opts,
          answerIndex: c.idx,
          explanation: `正解は「${c.opts[c.idx]}」です。${c.detail}`,
          commonMistake: "同じ金融商品でも「利子」「分配金」「為替差益」「売却益」で課税区分が異なる点に注意しましょう。"
        };
      }
    },

    // --- 4-2: 各種所得の計算・損益通算 ---
    {
      id: "4-2-1",
      lessonId: "4-2",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[退職所得]]の金額の計算に関する記述として、最も不適切なものはどれか。",
          options: [
            "勤続年数に1年未満の端数がある場合、原則として1年に切り上げる",
            "勤続年数20年以下の場合の退職所得控除額は、40万円×勤続年数（最低80万円）である",
            "勤続年数20年超の場合の退職所得控除額は、800万円＋70万円×（勤続年数−20年）である",
            "退職所得の金額は、退職収入金額から退職所得控除額を差し引いた全額である"
          ],
          answerIndex: 3,
          explanation: "正解は「退職所得の金額は、退職収入金額から退職所得控除額を差し引いた全額である」です。原則として「（収入金額−退職所得控除額）×1/2」で計算します（短期退職手当等・特定役員退職手当等を除く）。",
          commonMistake: "「×1/2」を掛け忘れないよう、退職所得の算式を正確に押さえましょう。"
        };
      }
    },
    {
      id: "4-2-2",
      lessonId: "4-2",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[一時所得]]に関する記述として、最も適切なものはどれか。",
          options: [
            "特別控除額は最高100万円である",
            "総所得金額に算入する金額は、一時所得の金額の1/2に相当する金額である",
            "他の所得と合算せず、一律20.315%の税率で分離課税される",
            "生命保険の満期保険金（契約者＝受取人）は常に雑所得となる"
          ],
          answerIndex: 1,
          explanation: "正解は「総所得金額に算入する金額は、一時所得の金額の1/2に相当する金額である」です。一時所得＝総収入金額−支出金額−特別控除額（最高50万円）で計算します。",
          commonMistake: "特別控除50万円を引いた「後」に1/2を掛けて総所得金額に算入します。"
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
          question: "所得税の[[損益通算]]において、生じた赤字（損失）を給与所得などの黒字と損益通算できる所得の組合せはどれか。",
          options: [
            "不動産所得・事業所得・山林所得・譲渡所得",
            "不動産所得・雑所得・一時所得・給与所得",
            "事業所得・配当所得・利子所得・譲渡所得",
            "不動産所得・事業所得・雑所得・一時所得"
          ],
          answerIndex: 0,
          explanation: "正解は「不動産所得・事業所得・山林所得・譲渡所得」です。「富士山譲（不・事・山・譲）」と覚える4所得の赤字が原則として損益通算の対象となります。",
          commonMistake: "雑所得や一時所得の赤字は他の所得と損益通算できません。"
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
          question: "不動産所得の金額の計算上生じた赤字のうち、給与所得と[[損益通算]]することが「できない」ものはどれか。",
          options: [
            "賃貸用建物の減価償却費に相当する金額",
            "賃貸用建物の固定資産税に相当する金額",
            "土地を取得するための借入金の利子に相当する金額",
            "建物を取得するための借入金の利子に相当する金額"
          ],
          answerIndex: 2,
          explanation: "正解は「土地を取得するための借入金の利子に相当する金額」です。不動産所得の赤字のうち、土地取得借入金の利子相当額は損益通算の対象外となります。",
          commonMistake: "建物取得の借入金利子や減価償却費による赤字は損益通算可能です。"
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
          { ret: 2000, years: 25, ded: 1150, taxInc: 425 },
          { ret: 2500, years: 30, ded: 1500, taxInc: 500 },
          { ret: 1200, years: 15, ded: 600, taxInc: 300 },
          { ret: 2800, years: 32, ded: 1640, taxInc: 580 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `勤続${c.years}年の会社員が退職一時金${fmt(c.ret)}万円を受け取った場合、[[退職所得]]の金額はいくらか。\n※特定役員退職手当等および短期退職手当等には該当しないものとする。`,
          answer: c.taxInc,
          unit: "万円",
          explanation: `退職所得控除額は${fmt(c.ded)}万円（20年以下：40万円×年数、20年超：800万円＋70万円×(年数−20)）。\n退職所得＝（${fmt(c.ret)}万円−${fmt(c.ded)}万円）×1/2＝${fmt(c.taxInc)}万円です。`,
          commonMistake: "勤続20年超の部分だけ70万円/年を掛けます。全期間に70万円を掛けないよう注意しましょう。"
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
          { salary: 600, reLoss: 120, landInt: 40, allowLoss: 80, total: 520 },
          { salary: 700, reLoss: 150, landInt: 50, allowLoss: 100, total: 600 },
          { salary: 550, reLoss: 90, landInt: 60, allowLoss: 30, total: 520 },
          { salary: 800, reLoss: 200, landInt: 70, allowLoss: 130, total: 670 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `給与所得${fmt(c.salary)}万円、不動産所得の損失${fmt(c.reLoss)}万円（うち土地取得借入金の利子${fmt(c.landInt)}万円）がある場合、[[損益通算]]後の総所得金額はいくらか。`,
          answer: c.total,
          unit: "万円",
          explanation: `損益通算できない土地取得借入金利子${fmt(c.landInt)}万円を除いた損失は、${fmt(c.reLoss)}万円−${fmt(c.landInt)}万円＝${fmt(c.allowLoss)}万円。\nしたがって、総所得金額＝${fmt(c.salary)}万円−${fmt(c.allowLoss)}万円＝${fmt(c.total)}万円です。`,
          commonMistake: `土地取得借入金利子${fmt(c.landInt)}万円は赤字から差し引いて通算対象外にします。`
        };
      }
    },

    // --- 4-3: 所得控除と税額控除 ---
    {
      id: "4-3-1",
      lessonId: "4-3",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "令和7年度税制改正で新設された[[特定親族特別控除]]の要件および最高控除額（所得税）として、最も適切なものはどれか。",
          options: [
            "19歳以上23歳未満・合計所得58万円超123万円以下・最高63万円",
            "19歳以上23歳未満・合計所得48万円超103万円以下・最高38万円",
            "16歳以上19歳未満・合計所得58万円超123万円以下・最高63万円",
            "19歳以上23歳未満・合計所得58万円超150万円以下・最高38万円"
          ],
          answerIndex: 0,
          explanation: "正解は「19歳以上23歳未満・合計所得58万円超123万円以下・最高63万円」です。大学生年代の子がアルバイト収入を増やしても段階的に控除を受けられる新制度です。",
          commonMistake: "対象年齢は「19歳以上23歳未満」、所得要件は「58万円超123万円以下」、最高控除額は「63万円」です。"
        };
      }
    },
    {
      id: "4-3-2",
      lessonId: "4-3",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "2026年基準における所得税の[[配偶者控除]]の適用要件として、最も適切なものはどれか。",
          options: [
            "納税者本人の合計所得金額が1,000万円以下であり、同一生計配偶者の合計所得金額が58万円以下であること",
            "納税者本人の合計所得金額に制限はなく、配偶者の合計所得金額が103万円以下であること",
            "納税者本人の合計所得金額が900万円以下であり、配偶者の合計所得金額が48万円以下であること",
            "納税者本人の合計所得金額が1,000万円以下であり、配偶者の給与収入が103万円以下であること"
          ],
          answerIndex: 0,
          explanation: "正解は「納税者本人の合計所得金額が1,000万円以下であり、同一生計配偶者の合計所得金額が58万円以下であること」です。令和7年度改正により配偶者の所得要件が48万円以下→58万円以下へ引き上げられました。",
          commonMistake: "合計所得金額58万円以下は、給与収入のみであれば123万円以下（給与所得控除65万円）に相当します。"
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
          question: "所得税の[[医療費控除]]に関する記述として、最も不適切なものはどれか。",
          options: [
            "控除額の最高限度額は年間200万円である",
            "総所得金額等が200万円以上の人は、支払医療費（補てん額控除後）から10万円を差し引く",
            "医療費控除とセルフメディケーション税制は、要件を満たせば両方同時に適用できる",
            "生計を一にする配偶者や親族のために支払った医療費も対象となる"
          ],
          answerIndex: 2,
          explanation: "正解は「医療費控除とセルフメディケーション税制は、要件を満たせば両方同時に適用できる」です。両制度は選択適用であり、併用できません。",
          commonMistake: "生命保険の入院給付金などは、その給付の目的となった医療費から差し引く必要があります。"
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
          question: "[[住宅ローン控除]]（住宅借入金等特別控除）に関する記述として、最も適切なものはどれか。",
          options: [
            "給与所得者は、適用初年度から年末調整のみで控除を受けられる",
            "所得控除ではなく、算出された所得税額から直接差し引く税額控除である",
            "年末の住宅ローン残高の1.0%が所得税額から控除される",
            "償還期間が5年以上の住宅ローンであれば対象となる"
          ],
          answerIndex: 1,
          explanation: "正解は「所得控除ではなく、算出された所得税額から直接差し引く税額控除である」です。控除率は年末残高の0.7%、償還期間要件は10年以上です。",
          commonMistake: "適用初年度は必ず確定申告が必要です。2年目以降から年末調整で適用できます。"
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
          { paid: 45, ins: 10, income: 400, threshold: 10, ans: 25 },
          { paid: 60, ins: 15, income: 500, threshold: 10, ans: 35 },
          { paid: 25, ins: 5, income: 160, threshold: 8, ans: 12 },
          { paid: 30, ins: 6, income: 180, threshold: 9, ans: 15 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `年間支払医療費${fmt(c.paid)}万円、生命保険からの入院給付金${fmt(c.ins)}万円、総所得金額等${fmt(c.income)}万円の人の[[医療費控除]]額はいくらか。`,
          answer: c.ans,
          unit: "万円",
          explanation: `総所得金額等${fmt(c.income)}万円の人の足切り額は${fmt(c.threshold)}万円（200万円以上なら10万円、200万円未満なら総所得金額等の5%）。\n医療費控除額＝${fmt(c.paid)}万円−${fmt(c.ins)}万円−${fmt(c.threshold)}万円＝${fmt(c.ans)}万円です。`,
          commonMistake: "総所得金額等が200万円未満のときは「10万円」ではなく「総所得金額等の5%」を差し引きます。"
        };
      }
    },
    {
      id: "4-3-6",
      lessonId: "4-3",
      stage: 4,
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { age: "20歳（大学生）", income: "75万円", ans: "特定親族特別控除（最高63万円）の対象となる" },
          { age: "21歳（大学生）", income: "110万円", ans: "特定親族特別控除（所得金額に応じた段階控除）の対象となる" },
          { age: "20歳（大学生）", income: "130万円", ans: "123万円超のため特定親族特別控除の対象外となる" }
        ];
        const c = pick(cases, useShuffle);
        const isEligible = c.income !== "130万円";
        const opts = [
          "特定親族特別控除（最高63万円）の対象となる",
          "特定親族特別控除（所得金額に応じた段階控除）の対象となる",
          "123万円超のため特定親族特別控除の対象外となる",
          "配偶者特別控除の対象となる"
        ];
        const idx = opts.indexOf(c.ans);
        return {
          question: `納税者と生計を一にする${c.age}の子（合計所得金額${c.income}）がいる場合、令和7年度税制改正後の所得税における控除の取扱いとして最も適切なものはどれか。`,
          options: opts,
          answerIndex: idx,
          explanation: `正解は「${c.ans}」です。[[特定親族特別控除]]は19歳以上23歳未満で合計所得金額が58万円超123万円以下の場合に適用され、${isEligible ? "合計所得金額に応じて控除額が決まります（85万円以下なら満額63万円）。" : "123万円を超えると控除額はゼロとなります。"}`,
          commonMistake: "特定親族特別控除の上限は合計所得金額123万円（給与収入のみなら188万円）です。"
        };
      }
    },

    // --- 4-4: 青色申告・確定申告・還付申告 ---
    {
      id: "4-4-1",
      lessonId: "4-4",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "所得税の[[青色申告]]特別控除で最高65万円の控除を受けるための要件として、最も適切なものはどれか。",
          options: [
            "簡易簿記による記帳と、期限内申告書（紙提出）の提出",
            "正規の簿記の原則（複式簿記）による記帳、期限内申告、およびe-Tax申告または優良な電子帳簿保存",
            "白色申告から変更した初年度のみ、記帳方法にかかわらず65万円控除",
            "事業所得・不動産所得・雑所得のいずれかがあること"
          ],
          answerIndex: 1,
          explanation: "正解は「正規の簿記の原則（複式簿記）による記帳、期限内申告、およびe-Tax申告または優良な電子帳簿保存」です。紙提出のみの場合は55万円控除となります。",
          commonMistake: "雑所得では青色申告はできません。青色申告ができるのは不動産・事業・山林所得です。"
        };
      }
    },
    {
      id: "4-4-2",
      lessonId: "4-4",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "青色申告者に認められる税務上の特典に関する記述として、最も不適切なものはどれか。",
          options: [
            "純損失の金額を翌年以後3年間繰り越して控除できる",
            "生計を一にする配偶者等に支払った給与を青色事業専従者給与として必要経費に算入できる（届出要）",
            "青色申告特別控除（最高65万円）は、事業的規模でない不動産所得にも適用できる",
            "青色申告承認申請書は、原則としてその年の3月15日までに提出する必要がある"
          ],
          answerIndex: 2,
          explanation: "正解は「青色申告特別控除（最高65万円）は、事業的規模でない不動産所得にも適用できる」です。事業的規模（5棟10室基準等）でない場合は最高10万円の控除までとなります。",
          commonMistake: "55万円・65万円控除は事業所得または事業的規模の不動産所得に限られます。"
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
          question: "確定申告の義務がない会社員が、医療費控除などの適用を受けて納め過ぎた所得税の還付を受けるための[[還付申告]]は、いつからいつまで提出できるか。",
          options: [
            "その年の翌年2月16日から3月15日までの1カ月間",
            "その年の翌年1月1日から3年間",
            "その年の翌年1月1日から5年間",
            "その年の翌年3月16日から5年間"
          ],
          answerIndex: 2,
          explanation: "正解は「その年の翌年1月1日から5年間」です。還付申告は確定申告期間（2月16日〜3月15日）前でも、翌年1月1日から5年間いつでも提出できます。",
          commonMistake: "3年ではなく「5年間」、起算日は「翌年1月1日」です。"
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
          question: "年の中途で死亡した納税者に係る所得税の申告（準確定申告）の提出期限として、正しいものはどれか。",
          options: [
            "相続の開始があったことを知った日の翌日から3カ月以内",
            "相続の開始があったことを知った日の翌日から4カ月以内",
            "相続の開始があったことを知った日の翌日から10カ月以内",
            "死亡した年の翌年3月15日まで"
          ],
          answerIndex: 1,
          explanation: "正解は「相続の開始があったことを知った日の翌日から4カ月以内」です。相続放棄は3カ月、準確定申告は4カ月、相続税申告は10カ月と整理して覚えましょう。",
          commonMistake: "相続税の申告期限（10カ月）と混同しないようにしましょう。"
        };
      }
    },
    {
      id: "4-4-5",
      lessonId: "4-4",
      stage: 4,
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { cond: "複式簿記＋期限内申告＋e-Taxによる電子申告（事業所得）", ans: "65万円" },
          { cond: "複式簿記＋期限内申告＋紙面で税務署へ提出（事業所得）", ans: "55万円" },
          { cond: "簡易簿記＋期限内申告＋e-Taxによる電子申告（事業所得）", ans: "10万円" },
          { cond: "複式簿記＋期限後申告＋e-Taxによる電子申告（事業所得）", ans: "10万円" }
        ];
        const c = pick(cases, useShuffle);
        const opts = ["65万円", "55万円", "10万円", "0万円（控除不可）"];
        return {
          question: `次の条件を満たす青色申告者が適用できる[[青色申告]]特別控除の最高額はいくらか。\n条件：${c.cond}`,
          options: opts,
          answerIndex: opts.indexOf(c.ans),
          explanation: `正解は「${c.ans}」です。65万円控除には「複式簿記・期限内申告・e-Taxまたは優良電子帳簿保存」のすべてが必要で、紙提出のみは55万円、簡易簿記や期限後申告は10万円となります。`,
          commonMistake: "期限後申告になると、e-Taxを使っていても最高10万円までしか控除できません。"
        };
      }
    },
    {
      id: "4-4-6",
      lessonId: "4-4",
      stage: 4,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { loss: 300, y1: 120, y2: 100, y3: 150, remainY3: 70 },
          { loss: 400, y1: 150, y2: 150, y3: 180, remainY3: 80 },
          { loss: 250, y1: 80, y2: 90, y3: 120, remainY3: 40 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `青色申告者が1年目に純損失${fmt(c.loss)}万円を生じさせた。2年目（翌年）の所得が${fmt(c.y1)}万円、3年目の所得が${fmt(c.y2)}万円、4年目の所得が${fmt(c.y3)}万円であった場合、純損失の繰越控除後の4年目の所得金額はいくらか。`,
          answer: c.remainY3,
          unit: "万円",
          explanation: `純損失の繰越控除は翌年以後3年間可能です。\n2年目控除後残：${fmt(c.loss)}−${fmt(c.y1)}＝${fmt(c.loss - c.y1)}万円。\n3年目控除後残：${fmt(c.loss - c.y1)}−${fmt(c.y2)}＝${fmt(c.loss - c.y1 - c.y2)}万円。\n4年目の所得：${fmt(c.y3)}−${fmt(c.loss - c.y1 - c.y2)}＝${fmt(c.remainY3)}万円です。`,
          commonMistake: "純損失を翌年以後に繰り越すには、連続して確定申告書を提出する必要があります。"
        };
      }
    },

    // --- 4-5: 法人税（益金・損金・交際費1万円・役員給与・法人税率） ---
    {
      id: "4-5-1",
      lessonId: "4-5",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "2024年4月以降の改正反映後における、法人の[[交際費等]]の範囲から除外できる飲食費の基準金額（1人あたり）と中小法人の損金算入限度額の組合せとして正しいものはどれか。",
          options: [
            "1人あたり5,000円以下／年800万円または接待飲食費の50%",
            "1人あたり10,000円以下／年800万円または接待飲食費の50%",
            "1人あたり10,000円以下／接待飲食費の50%のみ",
            "1人あたり15,000円以下／年800万円のみ"
          ],
          answerIndex: 1,
          explanation: "正解は「1人あたり10,000円以下／年800万円または接待飲食費の50%」です。令和6年度税制改正で除外飲食費基準が1人あたり5,000円以下から10,000円以下へ引き上げられました。",
          commonMistake: "大法人（資本金1億円超等）は年800万円の定額控除限度額を選べず、接待飲食費の50%のみ適用できます。"
        };
      }
    },
    {
      id: "4-5-2",
      lessonId: "4-5",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "法人税の所得金額の計算上、[[損金算入・不算入]]の取扱いにおいて「損金の額に算入できる」租税公課はどれか。",
          options: [
            "法人税の本税",
            "法人住民税の本税",
            "法人事業税（原則）",
            "法人税に係る延滞税"
          ],
          answerIndex: 2,
          explanation: "正解は「法人事業税（原則）」です。法人事業税・固定資産税・印紙税・都市計画税などは損金算入できますが、法人税・法人住民税の本税や延滞税は損金不算入です。",
          commonMistake: "「法人税と法人住民税は損金不算入、法人事業税は損金算入」とセットで暗記しましょう。"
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
          question: "法人税法において、原則として損金の額に算入することが認められる[[役員給与]]の類型に含まれないものはどれか。",
          options: [
            "定期同額給与",
            "事前確定届出給与",
            "業績連動給与（一定要件あり）",
            "決算期末の利益に応じて取締役会で任意に決定する臨時賞与"
          ],
          answerIndex: 3,
          explanation: "正解は「決算期末の利益に応じて取締役会で任意に決定する臨時賞与」です。定期同額給与・事前確定届出給与・業績連動給与のいずれにも該当しない役員給与は原則損金不算入です。",
          commonMistake: "事前確定届出給与は、あらかじめ税務署へ届出た時期と金額どおりに支給しなければ全額損金不算入になります。"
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
          question: "資本金1億円以下の中小法人（適用除外事業者等を除く）に適用される[[法人税率]]として、正しい組合せはどれか。",
          options: [
            "年800万円以下：15%／年800万円超：23.2%",
            "年800万円以下：19%／年800万円超：23.2%",
            "年1,000万円以下：15%／年1,000万円超：25.5%",
            "所得金額にかかわらず一律23.2%"
          ],
          answerIndex: 0,
          explanation: "正解は「年800万円以下：15%／年800万円超：23.2%」です。中小法人には年800万円以下の所得部分に対して軽減税率15%が適用されます。",
          commonMistake: "年800万円超の部分にのみ23.2%が適用される2段階構造です。"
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
          { income: 1000, tax: 166.4 },
          { income: 1200, tax: 212.8 },
          { income: 1500, tax: 282.4 },
          { income: 800, tax: 120 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `資本金5,000万円の中小法人（適用除外事業者に非該当）の課税所得金額が${fmt(c.income)}万円であった場合、[[法人税]]額はいくらか。\n※年800万円以下：15%、年800万円超：23.2%`,
          answer: c.tax,
          unit: "万円",
          explanation: `800万円以下の部分：800万円×15%＝120万円。\n800万円超の部分：${fmt(c.income - 800)}万円×23.2%＝${fmt((c.income - 800) * 0.232)}万円。\n合計法人税額＝${c.tax}万円です。`,
          commonMistake: "1,000万円全体に23.2%を掛けず、800万円までは軽減税率15%で計算しましょう。"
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
          { profit: 1000, corpTax: 200, divExcl: 50, entOver: 30, taxable: 1180 },
          { profit: 1500, corpTax: 300, divExcl: 80, entOver: 40, taxable: 1760 },
          { profit: 800, corpTax: 150, divExcl: 20, entOver: 10, taxable: 940 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `法人の税引前当期純利益が${fmt(c.profit)}万円であり、以下の税務調整項目がある場合、法人税の課税所得金額はいくらか。\n・損金経理した法人税（損金不算入）：${fmt(c.corpTax)}万円\n・受取配当金の益金不算入額：${fmt(c.divExcl)}万円\n・交際費の損金不算入額：${fmt(c.entOver)}万円`,
          answer: c.taxable,
          unit: "万円",
          explanation: `法人税の課税所得＝当期純利益＋加算調整（損金不算入）−減算調整（益金不算入）。\n${fmt(c.profit)}＋${fmt(c.corpTax)}＋${fmt(c.entOver)}−${fmt(c.divExcl)}＝${fmt(c.taxable)}万円です。`,
          commonMistake: "損金不算入は利益に「加算」、益金不算入は利益から「減算」します。"
        };
      }
    },

    // --- 4-6: 消費税（課税事業者・簡易課税・インボイス） ---
    {
      id: "4-6-1",
      lessonId: "4-6",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[消費税課税事業者]]の原則的な判定基準として、最も適切なものはどれか。",
          options: [
            "基準期間（前々事業年度等）の課税売上高が1,000万円を超える法人・個人事業主",
            "基準期間の課税売上高が5,000万円を超える法人・個人事業主",
            "当期の総売上高が1,000万円を超える法人・個人事業主",
            "資本金が100万円以上の法人すべて"
          ],
          answerIndex: 0,
          explanation: "正解は「基準期間（前々事業年度等）の課税売上高が1,000万円を超える法人・個人事業主」です。基準期間1,000万円以下でも、適格請求書発行事業者登録や特定期間要件等に該当すると課税事業者になります。",
          commonMistake: "5,000万円以下は「簡易課税制度」を選択できる上限基準です。"
        };
      }
    },
    {
      id: "4-6-2",
      lessonId: "4-6",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "消費税の[[簡易課税制度]]に関する記述として、最も不適切なものはどれか。",
          options: [
            "基準期間の課税売上高が5,000万円以下であることが適用要件の一つである",
            "適用を受けようとする課税期間の開始の日の前日までに届出書を提出する必要がある",
            "一度選択しても、翌課税期間からは毎年の有利不利に応じて自由に本則課税へ戻せる",
            "業種区分に応じたみなし仕入率を用いて仕入控除税額を計算する"
          ],
          answerIndex: 2,
          explanation: "正解は「一度選択しても、翌課税期間からは毎年の有利不利に応じて自由に本則課税へ戻せる」です。簡易課税制度を選択した場合、原則として2年間は継続して適用しなければなりません。",
          commonMistake: "2年間の継続適用義務があるため、多額の設備投資を予定しているときは注意が必要です。"
        };
      }
    },
    {
      id: "4-6-3",
      lessonId: "4-6",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "消費税法上、「非課税取引」に該当するものの組合せとして最も適切なものはどれか。",
          options: [
            "土地の譲渡代金・居住用マンションの家賃収入",
            "建物の譲渡代金・店舗用テナントの家賃収入",
            "土地の譲渡代金・不動産の仲介手数料",
            "居住用マンションの家賃収入・駐車場（アスファルト舗装済）の賃貸料"
          ],
          answerIndex: 0,
          explanation: "正解は「土地の譲渡代金・居住用マンションの家賃収入」です。土地の譲渡・貸付、居住用住宅の貸付、有価証券の譲渡、社会保険診療報酬などは非課税取引です。",
          commonMistake: "建物譲渡、事務所・店舗家賃、仲介手数料、設備のある駐車場代金は課税取引です。"
        };
      }
    },
    {
      id: "4-6-4",
      lessonId: "4-6",
      stage: 4,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "消費税の[[インボイス制度]]（適格請求書等保存方式）に関する記述として、最も適切なものはどれか。",
          options: [
            "免税事業者のまま適格請求書発行事業者の登録を受けることができる",
            "適格請求書発行事業者の登録を受けると、基準期間の課税売上高が1,000万円以下であっても課税事業者となる",
            "買手は免税事業者からの仕入れであっても、常に全額の仕入税額控除を受けられる",
            "適格請求書には登録番号の記載は不要である"
          ],
          answerIndex: 1,
          explanation: "正解は「適格請求書発行事業者の登録を受けると、基準期間の課税売上高が1,000万円以下であっても課税事業者となる」です。インボイスには登録番号や適用税率などの記載が必要です。",
          commonMistake: "インボイス登録事業者は基準期間売上高にかかわらず課税事業者となります。"
        };
      }
    },
    {
      id: "4-6-5",
      lessonId: "4-6",
      stage: 4,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { salesTax: 300, ratio: 80, label: "第2種事業（小売業）", pay: 60 },
          { salesTax: 200, ratio: 70, label: "第3種事業（製造業）", pay: 60 },
          { salesTax: 400, ratio: 50, label: "第5種事業（サービス業）", pay: 200 },
          { salesTax: 500, ratio: 90, label: "第1種事業（卸売業）", pay: 50 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `消費税の[[簡易課税制度]]を選択している${c.label}（みなし仕入率${c.ratio}%）の事業者において、課税売上高に係る消費税額が${fmt(c.salesTax)}万円の場合、納付する消費税額はいくらか。`,
          answer: c.pay,
          unit: "万円",
          explanation: `仕入控除税額＝${fmt(c.salesTax)}万円×${c.ratio}%＝${fmt(c.salesTax * c.ratio / 100)}万円。\n納付税額＝${fmt(c.salesTax)}万円−${fmt(c.salesTax * c.ratio / 100)}万円＝${fmt(c.pay)}万円です。`,
          commonMistake: "みなし仕入率を直接掛けた額は「控除税額」です。売上税額から差し引いて納付税額を求めます。"
        };
      }
    },
    {
      id: "4-6-6",
      lessonId: "4-6",
      stage: 4,
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { biz: "卸売業（第1種事業）", rate: "90%" },
          { biz: "小売業（第2種事業）", rate: "80%" },
          { biz: "サービス業（第5種事業）", rate: "50%" },
          { biz: "不動産業（第6種事業）", rate: "40%" }
        ];
        const c = pick(cases, useShuffle);
        const opts = ["90%", "80%", "50%", "40%"];
        return {
          question: `消費税の[[簡易課税制度]]における「${c.biz}」のみなし仕入率として正しいものはどれか。`,
          options: opts,
          answerIndex: opts.indexOf(c.rate),
          explanation: `正解は「${c.rate}」です。第1種（卸売）90%・第2種（小売）80%・第3種（製造等）70%・第4種（その他・飲食等）60%・第5種（サービス）50%・第6種（不動産）40%と順番に10%ずつ下がります。`,
          commonMistake: "1種90%から6種40%まで10%刻みの対応関係を確実に押さえましょう。"
        };
      }
    },

    // =========================================================================
    // Field 5: 不動産 (5-1 .. 5-6) — 36問
    // =========================================================================

    // --- 5-1: 不動産の価格と登記 ---
    {
      id: "5-1-1",
      lessonId: "5-1",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "土地の公的価格のうち、相続税・贈与税の評価基準となり、毎年7月頃に国税庁から公表されるものはどれか。",
          options: [
            "地価公示価格（公示価格）",
            "都道府県地価調査価格（基準地価格）",
            "相続税路線価",
            "固定資産税評価額"
          ],
          answerIndex: 2,
          explanation: "正解は「相続税路線価」です。国税庁が1月1日時点を評価し7月に公表、公示価格の約80%が目安とされています。",
          commonMistake: "公示価格は国土交通省（3月下旬公表）、固定資産税評価額は市町村（公示価格の約70%目安・3年ごと評価替え）です。"
        };
      }
    },
    {
      id: "5-1-2",
      lessonId: "5-1",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[固定資産税評価額]]が課税標準の算定基礎として「用いられない」税金はどれか。",
          options: [
            "固定資産税・都市計画税",
            "不動産取得税",
            "登録免許税（土地・建物）",
            "相続税・贈与税（市街地的形態の地域にある宅地）"
          ],
          answerIndex: 3,
          explanation: "正解は「相続税・贈与税（市街地的形態の地域にある宅地）」です。路線価が定められている地域の宅地は[[路線価]]方式で評価します。",
          commonMistake: "路線価のない地域（倍率地域）では、固定資産税評価額に一定倍率を掛けて相続税評価額を出します。"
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
          question: "[[不動産登記]]に関する記述として、最も不適切なものはどれか。",
          options: [
            "登記記録の表題部には、不動産の所在・面積・構造などの物理的現況が記録される",
            "登記記録の権利部（甲区）には所有権に関する事項が記録され、（乙区）には抵当権などの所有権以外の権利が記録される",
            "日本の不動産登記には「公信力」があり、登記記録を信じて取引した買主は常に真の権利者から保護される",
            "相続により不動産を取得した相続人は、原則としてその取得を知った日から3年以内に相続登記を申請する義務がある"
          ],
          answerIndex: 2,
          explanation: "正解は「日本の不動産登記には『公信力』があり…」です。不動産登記には第三者への「対抗力」はありますが、「公信力」はありません。",
          commonMistake: "登記に公信力がないため、取引時は本人確認や権利証（登記識別情報）の確認が必須です。"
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
          question: "[[公示価格]]と[[路線価]]および[[固定資産税評価額]]の水準目安の組合せとして、最も適切なものはどれか。",
          options: [
            "路線価＝公示価格の80%／固定資産税評価額＝公示価格の70%",
            "路線価＝公示価格の70%／固定資産税評価額＝公示価格の80%",
            "路線価＝公示価格の90%／固定資産税評価額＝公示価格の60%",
            "路線価＝公示価格の80%／固定資産税評価額＝公示価格の50%"
          ],
          answerIndex: 0,
          explanation: "正解は「路線価＝公示価格の80%／固定資産税評価額＝公示価格の70%」です。この比率から土地の相続税評価額等を逆算する問題も頻出です。",
          commonMistake: "80%（路線価）と70%（固定資産税評価額）を逆にしないようにしましょう。"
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
          { fixed: 2100, pub: 3000, ros: 2400 },
          { fixed: 2800, pub: 4000, ros: 3200 },
          { fixed: 3500, pub: 5000, ros: 4000 },
          { fixed: 1400, pub: 2000, ros: 1600 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `ある宅地の[[固定資産税評価額]]が${fmt(c.fixed)}万円である場合、公示価格水準（固定資産税評価額＝70%）と相続税[[路線価]]水準（公示価格＝80%）を目安とした相続税評価額（路線価ベース）はいくらか。`,
          answer: c.ros,
          unit: "万円",
          explanation: `公示価格目安＝${fmt(c.fixed)}万円÷0.7＝${fmt(c.pub)}万円。\n路線価ベース目安＝${fmt(c.pub)}万円×0.8＝${fmt(c.ros)}万円です。`,
          commonMistake: "固定資産税評価額をそのまま0.8倍せず、いったん÷0.7で公示価格に戻してから×0.8します。"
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
          { item: "抵当権の設定に関する事項", place: "権利部（乙区）" },
          { item: "所有権の移転（売買・相続）に関する事項", place: "権利部（甲区）" },
          { item: "建物の床面積・構造・種類", place: "表題部" }
        ];
        const c = pick(cases, useShuffle);
        const opts = ["表題部", "権利部（甲区）", "権利部（乙区）", "共同担保目録"];
        return {
          question: `[[不動産登記]]の登記記録において、「${c.item}」が記録される箇所はどこか。`,
          options: opts,
          answerIndex: opts.indexOf(c.place),
          explanation: `正解は「${c.place}」です。表題部＝物理的現況、甲区＝所有権、乙区＝所有権以外の権利（抵当権・賃借権等）と整理します。`,
          commonMistake: "所有権は甲区、抵当権は乙区です。"
        };
      }
    },

    // --- 5-2: 不動産取引（手付金・契約不適合責任・媒介契約） ---
    {
      id: "5-2-1",
      lessonId: "5-2",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "宅地建物取引業者が売主となる不動産売買契約における[[手付金]]の制限および解除に関する記述として、最も適切なものはどれか。",
          options: [
            "宅建業者売主が買主から受け取れる手付金の上限は、売買代金の10%である",
            "相手方が契約の履行に着手した後は、買主は手付放棄により契約を解除できる",
            "相手方が契約の履行に着手する前であれば、買主は手付放棄、売主は手付倍返しにより解除できる",
            "宅建業者売主の場合、手付金は常に証約手付となり解約手付とはみなされない"
          ],
          answerIndex: 2,
          explanation: "正解は「相手方が契約の履行に着手する前であれば、買主は手付放棄、売主は手付倍返しにより解除できる」です。宅建業者売主が受領できる手付金の上限は売買代金の20%です。",
          commonMistake: "手付金上限は20%（10%ではありません）。"
        };
      }
    },
    {
      id: "5-2-2",
      lessonId: "5-2",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "宅地建物取引業者が売主（買主は一般消費者）となる売買契約における[[契約不適合責任]]に関する記述として、正しいものはどれか。",
          options: [
            "通知期間を「引渡しから1年間」とする特約は有効である",
            "通知期間を「引渡しから2年間」以上とする特約のみ有効である",
            "契約不適合責任を一切負わないとする免責特約は有効である",
            "買主は不適合を知った時から5年以内に売主へ通知すれば足りる"
          ],
          answerIndex: 1,
          explanation: "正解は「通知期間を『引渡しから2年間』以上とする特約のみ有効である」です。2年未満の短縮特約や免責特約は買主に不利なため無効となります。",
          commonMistake: "民法の原則は「知った時から1年以内に通知」ですが、宅建業者売主の場合は「引渡しから2年以上」の特約規制があります。"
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
          question: "宅建業者と締結する[[媒介契約]]のうち、「自己発見取引（売主が自ら買主を見つけて直接契約すること）」が禁止されているものはどれか。",
          options: [
            "一般媒介契約のみ",
            "専任媒介契約のみ",
            "専属専任媒介契約のみ",
            "専任媒介契約および専属専任媒介契約"
          ],
          answerIndex: 2,
          explanation: "正解は「専属専任媒介契約のみ」です。専任媒介契約では他の宅建業者への依頼は禁止されますが、自己発見取引は可能です。",
          commonMistake: "自己発見取引不可・1週間に1回以上報告・5日以内レインズ登録が専属専任の特徴です。"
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
          question: "専任[[媒介契約]]と専属専任[[媒介契約]]の業務処理状況の報告義務およびレインズ登録期限の組合せとして正しいものはどれか。",
          options: [
            "専任：2週間に1回以上・7日以内／専属専任：1週間に1回以上・5日以内",
            "専任：1週間に1回以上・5日以内／専属専任：2週間に1回以上・7日以内",
            "専任：2週間に1回以上・5日以内／専属専任：1週間に1回以上・7日以内",
            "専任：1カ月に1回以上・10日以内／専属専任：2週間に1回以上・5日以内"
          ],
          answerIndex: 0,
          explanation: "正解は「専任：2週間に1回以上・7日以内／専属専任：1週間に1回以上・5日以内」です。なお登録日数には休業日を含めません。",
          commonMistake: "一般媒介契約には報告義務もレインズ登録義務もありません。"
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
          { price: 3000, maxDeposit: 600 },
          { price: 4500, maxDeposit: 900 },
          { price: 2500, maxDeposit: 500 },
          { price: 5000, maxDeposit: 1000 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `宅地建物取引業者が売主、一般消費者が買主となる売買代金${fmt(c.price)}万円のマンション売買契約において、売主が受け取れる[[手付金]]の上限額はいくらか。`,
          answer: c.maxDeposit,
          unit: "万円",
          explanation: `宅建業者売主が受領できる手付金の上限は売買代金の20%です。\n${fmt(c.price)}万円×20%＝${fmt(c.maxDeposit)}万円となります。`,
          commonMistake: "未完成物件の手付金等の保全措置基準（5%超かつ1,000万円超）と混同しないよう注意しましょう。"
        };
      }
    },
    {
      id: "5-2-6",
      lessonId: "5-2",
      stage: 5,
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { price: "3,000万円", desc: "税抜価格3,000万円の物件の宅建業者の仲介手数料上限額（税込・速算式）", ans: "105.6万円" },
          { price: "4,000万円", desc: "税抜価格4,000万円の物件の宅建業者の仲介手数料上限額（税込・速算式）", ans: "138.6万円" },
          { price: "2,000万円", desc: "税抜価格2,000万円の物件の宅建業者の仲介手数料上限額（税込・速算式）", ans: "72.6万円" }
        ];
        const c = pick(cases, useShuffle);
        const opts = ["72.6万円", "105.6万円", "138.6万円", "96万円"];
        return {
          question: `${c.desc}として正しいものはどれか。`,
          options: opts,
          answerIndex: opts.indexOf(c.ans),
          explanation: `正解は「${c.ans}」です。400万円超の売買物件の仲介手数料上限（税込）＝（税抜価格×3%＋6万円）×1.1で求めます。`,
          commonMistake: "最後に消費税10%（×1.1）を掛け忘れないようにしましょう。"
        };
      }
    },

    // --- 5-3: 借地借家法 ---
    {
      id: "5-3-1",
      lessonId: "5-3",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "借地借家法における[[普通借地権]]の存続期間（合意更新の場合、当初・1回目更新・2回目以降更新）の組合せとして正しいものはどれか。",
          options: [
            "当初30年／1回目更新20年／2回目以降10年",
            "当初20年／1回目更新20年／2回目以降10年",
            "当初50年／1回目更新30年／2回目以降20年",
            "当初30年／1回目更新10年／2回目以降10年"
          ],
          answerIndex: 0,
          explanation: "正解は「当初30年／1回目更新20年／2回目以降10年」です。なお、これより長い期間を定めた場合はその期間となります。",
          commonMistake: "当初30年→更新20年→以降10年の数字を順に覚えましょう。"
        };
      }
    },
    {
      id: "5-3-2",
      lessonId: "5-3",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[一般定期借地権]]と[[事業用定期借地権]]の比較として、最も適切なものはどれか。",
          options: [
            "一般定期借地権は存続期間50年以上で、契約は必ず公正証書で行わなければならない",
            "事業用定期借地権は存続期間10年以上50年未満で、契約は必ず公正証書で行わなければならない",
            "事業用定期借地権は、居住用マンションを建設する目的でも利用できる",
            "一般定期借地権では、契約終了時に借地人が建物買取請求権を行使できる"
          ],
          answerIndex: 1,
          explanation: "正解は「事業用定期借地権は存続期間10年以上50年未満で、契約は必ず公正証書で行わなければならない」です。一般定期借地権は「書面」であれば公正証書以外でも可能です。",
          commonMistake: "事業用＝公正証書が絶対必須・居住用NG・10年以上50年未満です。"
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
          question: "[[定期借家契約]]（定期建物賃貸借契約）に関する記述として、最も不適切なものはどれか。",
          options: [
            "契約の更新がなく、期間の満了により賃貸借が終了する",
            "契約は公正証書等の書面（電磁的記録含む）によって行う必要がある",
            "契約期間が1年未満であっても有効に締結できる",
            "貸主から借主への事前説明書の交付は、借主の承諾があれば口頭のみで省略できる"
          ],
          answerIndex: 3,
          explanation: "正解は「貸主から借主への事前説明書の交付は、借主の承諾があれば口頭のみで省略できる」です。更新がない旨の書面（事前説明書）を交付して説明することが必須です。",
          commonMistake: "定期借家では「1年未満もOK」「契約書とは別にあらかじめ説明書を交付して説明」が頻出ポイントです。"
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
          question: "普通建物賃貸借契約における貸主からの中途解約申入れや更新拒絶に関する記述として、最も適切なものはどれか。",
          options: [
            "正当事由がなくても、6カ月前の予告だけで貸主から更新を拒絶できる",
            "貸主からの更新拒絶には「正当の事由」が必要である",
            "借主からの中途解約申入れにも「正当の事由」が必要である",
            "普通建物賃貸借の存続期間は、最短1年以上でなければならない"
          ],
          answerIndex: 1,
          explanation: "正解は「貸主からの更新拒絶には『正当の事由』が必要である」です。なお、1年未満の期間を定めた普通借家契約は「期間の定めのない契約」とみなされます。",
          commonMistake: "1年未満の普通借家＝期間の定めなし、1年未満の定期借家＝そのまま有効です。"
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
          {
            scenario: "存続期間35年・コンビニ店舗建設目的・更新なし・公正証書で契約",
            ans: "事業用定期借地権"
          },
          {
            scenario: "存続期間55年・分譲マンション建設目的・更新なし・書面で契約",
            ans: "一般定期借地権"
          },
          {
            scenario: "存続期間2年・更新なし・事前説明書交付と書面で建物賃貸借契約",
            ans: "定期借家契約"
          },
          {
            scenario: "存続期間30年・住宅建設目的・正当事由がなければ更新拒絶不可",
            ans: "普通借地権"
          }
        ];
        const c = pick(cases, useShuffle);
        const opts = ["普通借地権", "一般定期借地権", "事業用定期借地権", "定期借家契約"];
        return {
          question: `次の契約条件に該当する借地借家法上の契約類型はどれか。\n条件：${c.scenario}`,
          options: opts,
          answerIndex: opts.indexOf(c.ans),
          explanation: `正解は「${c.ans}」です。存続期間・利用目的（事業専用か）・契約方式（公正証書必須か）の3点で判定します。`,
          commonMistake: "居住用が不可なのは事業用定期借地権だけです。"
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
          { start: 30, first: 20, totalAfter2nd: 60 },
          { start: 35, first: 20, totalAfter2nd: 65 },
          { start: 40, first: 20, totalAfter2nd: 70 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `[[普通借地権]]において、当初の存続期間を${c.start}年と定めた後、法定期間による合意更新を2回行った場合、当初契約開始から2回目更新満了までの通算年数は何年か。`,
          answer: c.totalAfter2nd,
          unit: "年",
          explanation: `当初${c.start}年＋1回目更新${c.first}年＋2回目更新10年＝${c.totalAfter2nd}年です。`,
          commonMistake: "1回目更新は20年、2回目以降更新は10年です。"
        };
      }
    },

    // --- 5-4: 法令上の制限（建ぺい率・容積率・区分所有法） ---
    {
      id: "5-4-1",
      lessonId: "5-4",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "敷地が[[建ぺい率]]・[[容積率]]・防火規制・用途制限の異なる2つの地域にまたがる場合の取扱いとして、最も適切なものはどれか。",
          options: [
            "建ぺい率・容積率は、敷地全体に厳しい方の制限が適用される",
            "建ぺい率・容積率は、それぞれの地域に属する敷地面積の加重平均で求める",
            "用途制限は、それぞれの地域に属する面積の加重平均で求める",
            "防火地域の制限は、敷地の過半を占める地域の制限が全体に適用される"
          ],
          answerIndex: 1,
          explanation: "正解は「建ぺい率・容積率は、それぞれの地域に属する敷地面積の加重平均で求める」です。用途制限＝過半主義、防火規制＝厳しい方が全体適用と整理しましょう。",
          commonMistake: "3つのルール（按分／過半／厳しい方）をごちゃ混ぜにしないのが鉄則です。"
        };
      }
    },
    {
      id: "5-4-2",
      lessonId: "5-4",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "前面道路の幅員が12m未満の敷地における[[容積率]]の計算に関する記述として、正しいものはどれか。",
          options: [
            "前面道路が2本以上ある場合、「狭い方」の幅員に法定乗数を掛ける",
            "前面道路が2本以上ある場合、「広い方」の幅員に法定乗数を掛けて、指定容積率と比較し「小さい方」を上限とする",
            "住居系用途地域の法定乗数は原則6/10、その他の用途地域は原則4/10である",
            "指定容積率と前面道路から計算した容積率のうち、「大きい方」を上限とする"
          ],
          answerIndex: 1,
          explanation: "正解は「前面道路が2本以上ある場合、『広い方』の幅員に法定乗数を掛けて、指定容積率と比較し『小さい方』を上限とする」です。住居系＝4/10、その他＝6/10です。",
          commonMistake: "道路は「広い方」を選び、最終比較は「小さい方（厳しい方）」を選びます。"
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
          question: "建築基準法における[[建ぺい率]]の緩和措置に関する記述として、最も不適切なものはどれか。",
          options: [
            "特定行政庁が指定した角地にある場合、建ぺい率に＋10%加算される",
            "防火地域内で耐火建築物等を建てる場合、建ぺい率に＋10%加算される",
            "指定建ぺい率が80%の地域で、防火地域内に耐火建築物等を建てる場合は建ぺい率の制限がない（100%）",
            "角地緩和と防火地域内耐火建築物の緩和は重複適用できず、最大＋10%までである"
          ],
          answerIndex: 3,
          explanation: "正解は「角地緩和と防火地域内耐火建築物の緩和は重複適用できず、最大＋10%までである」です。両方満たす場合は重複適用でき、合計＋20%加算されます。",
          commonMistake: "指定80%＋防火内耐火（＋10%）＋角地等＝制限なし100%（建ぺい率適用除外）になります。"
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
          question: "[[区分所有法]]におけるマンション集会の特別決議要件として、区分所有者および議決権の各「4/5以上」の賛成が必要なものはどれか。",
          options: [
            "規約の設定・変更・廃止",
            "共用部分の重大な変更（形状・効用の著しい変更）",
            "建替え決議",
            "管理者の選任・解任"
          ],
          answerIndex: 2,
          explanation: "正解は「建替え決議」です。規約変更・共用部重大変更＝3/4以上、建替え決議＝4/5以上、管理者の選任・解任＝過半数（普通決議）です。",
          commonMistake: "建替えだけが4/5以上、規約変更と重大変更は3/4以上です。"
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
          { a1: 200, k1: 60, a2: 100, k2: 80, ans: 200 },
          { a1: 150, k1: 60, a2: 150, k2: 80, ans: 210 },
          { a1: 120, k1: 50, a2: 80, k2: 60, ans: 108 },
          { a1: 100, k1: 60, a2: 200, k2: 80, ans: 220 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `敷地が次の2つの地域にまたがる場合（緩和なし）、建築基準法上の最大建築面積は何㎡か（[[異種用途地域の按分]]）。\n・地域A：面積${c.a1}㎡、指定建ぺい率${c.k1}%\n・地域B：面積${c.a2}㎡、指定建ぺい率${c.k2}%`,
          answer: c.ans,
          unit: "㎡",
          explanation: `各地域の面積×建ぺい率を合計します。\n${c.a1}㎡×${c.k1}%＋${c.a2}㎡×${c.k2}%＝${c.a1 * c.k1 / 100}㎡＋${c.a2 * c.k2 / 100}㎡＝${c.ans}㎡です。`,
          commonMistake: "単純平均（(60%+80%)÷2）ではなく、必ずそれぞれの敷地面積による加重平均で計算します。"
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
          { area: 200, roadW: 6, mult: 0.4, multLabel: "4/10", spec: 300, limitPct: 240, maxFloor: 480 },
          { area: 300, roadW: 5, mult: 0.4, multLabel: "4/10", spec: 300, limitPct: 200, maxFloor: 600 },
          { area: 250, roadW: 6, mult: 0.6, multLabel: "6/10", spec: 400, limitPct: 360, maxFloor: 900 },
          { area: 200, roadW: 8, mult: 0.6, multLabel: "6/10", spec: 400, limitPct: 400, maxFloor: 800 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `敷地面積${c.area}㎡、指定容積率${c.spec}%、前面道路幅員${c.roadW}m（法定乗数${c.multLabel}）の場合、建築可能な最大延べ面積は何㎡か。`,
          answer: c.maxFloor,
          unit: "㎡",
          explanation: `前面道路による容積率＝${c.roadW}m×${c.multLabel}＝${c.roadW * c.mult * 100}%。\n指定容積率${c.spec}%との小さい方＝${c.limitPct}%。\n最大延べ面積＝${c.area}㎡×${c.limitPct}%＝${c.maxFloor}㎡です。`,
          commonMistake: "前面道路幅員で計算した容積率が指定容積率を上回ったときは、指定容積率が上限となります。"
        };
      }
    },

    // --- 5-5: 不動産投資・利回り ---
    {
      id: "5-5-1",
      lessonId: "5-5",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "不動産投資における[[表面利回り]]と[[NOI利回り]]（実質利回り）の比較として、最も適切なものはどれか。",
          options: [
            "表面利回りは、年間家賃収入から年間諸経費を差し引いて計算する",
            "NOI利回りは、分子から年間諸経費を差し引き、分母に購入時諸経費を加えて計算する",
            "通常、同じ物件であればNOI利回りの方が表面利回りより高くなる",
            "NOI利回りの分子には、借入金の元本返済額を差し引くのが一般的である"
          ],
          answerIndex: 1,
          explanation: "正解は「NOI利回りは、分子から年間諸経費を差し引き、分母に購入時諸経費を加えて計算する」です。表面利回り＝年間家賃収入÷購入価格×100です。",
          commonMistake: "NOI（営業純収益）の計算では、原則としてローン元本返済額や減価償却費は控除しません。"
        };
      }
    },
    {
      id: "5-5-2",
      lessonId: "5-5",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "不動産投資における「レバレッジ効果」に関する記述として、最も適切なものはどれか。",
          options: [
            "借入金利が投資利回りより高い場合に、正のレバレッジ効果が発生する",
            "投資利回りが借入金利より高い場合に、借入金を活用することで自己資金収益率が上昇する",
            "自己資金100%で物件を購入すると、レバレッジ効果が最大になる",
            "借入金利が上昇しても、正のレバレッジ効果が逆レバレッジに転じることはない"
          ],
          answerIndex: 1,
          explanation: "正解は「投資利回りが借入金利より高い場合に、借入金を活用することで自己資金収益率が上昇する」です。逆の状態（借入金利＞投資利回り）は逆レバレッジとなります。",
          commonMistake: "「投資利回り ＞ 借入金利」のときに正のレバレッジ効果が働きます。"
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
          question: "不動産の投資分析手法のうち、将来生み出す純収益を現在の価値に割り引いて合算し、物件価格を求める手法はどれか。",
          options: [
            "直接還元法",
            "DCF法（ディスカウント・キャッシュフロー法）",
            "原価法",
            "取引事例比較法"
          ],
          answerIndex: 1,
          explanation: "正解は「DCF法（ディスカウント・キャッシュフロー法）」です。連続する複数の期間に発生する純収益と復帰価格を現在価値に割り引いて合計します。",
          commonMistake: "直接還元法は「1年間の純収益÷還元利回り」で求める収益還元法の一種です。"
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
          question: "不動産証券化商品であるJ-REIT（不動産投資信託）の特徴として、最も不適切なものはどれか。",
          options: [
            "証券取引所に上場されており、株式と同様に市場で売買できる",
            "利益の90%超を分配する等の要件を満たせば、実質的に法人税負担を抑えられる仕組みがある",
            "元本が保証されており、預金保険制度の対象となる",
            "少額から複数の不動産へ分散投資できる"
          ],
          answerIndex: 2,
          explanation: "正解は「元本が保証されており、預金保険制度の対象となる」です。J-REITは元本保証ではなく、預金保険制度の対象外です。",
          commonMistake: "価格変動リスクや金利変動リスクを伴います。"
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
          { price: 4600, buyCost: 400, rent: 400, opCost: 100, noiPct: 6 },
          { price: 3700, buyCost: 300, rent: 360, opCost: 80, noiPct: 7 },
          { price: 5600, buyCost: 400, rent: 480, opCost: 180, noiPct: 5 },
          { price: 2800, buyCost: 200, rent: 300, opCost: 60, noiPct: 8 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `購入価格${fmt(c.price)}万円、購入時諸経費${fmt(c.buyCost)}万円、年間家賃収入${fmt(c.rent)}万円、年間諸経費${fmt(c.opCost)}万円の物件の[[NOI利回り]]（実質利回り）は何%か。`,
          answer: c.noiPct,
          unit: "%",
          explanation: `NOI利回り＝（${fmt(c.rent)}−${fmt(c.opCost)}）÷（${fmt(c.price)}＋${fmt(c.buyCost)}）×100\n＝${fmt(c.rent - c.opCost)}÷${fmt(c.price + c.buyCost)}×100＝${c.noiPct}%です。`,
          commonMistake: "分子は「引く」、分母は「足す」です。購入時諸経費を分母に足し忘れないようにしましょう。"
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
          { rent: 240, price: 3000, pct: 8 },
          { rent: 300, price: 5000, pct: 6 },
          { rent: 360, price: 4000, pct: 9 },
          { rent: 250, price: 5000, pct: 5 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `月額家賃${fmt(c.rent / 12)}万円（年間${fmt(c.rent)}万円）、購入価格${fmt(c.price)}万円の収益物件の[[表面利回り]]は何%か。`,
          answer: c.pct,
          unit: "%",
          explanation: `表面利回り＝年間家賃収入÷物件購入価格×100。\n${fmt(c.rent)}万円÷${fmt(c.price)}万円×100＝${c.pct}%です。`,
          commonMistake: "月額家賃のまま割らず、必ず×12した年間家賃収入を使いましょう。"
        };
      }
    },

    // --- 5-6: 不動産譲渡所得の特例 ---
    {
      id: "5-6-1",
      lessonId: "5-6",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "マイホームを売却した際の[[3000万円特別控除]]の適用要件および併用関係として、最も適切なものはどれか。",
          options: [
            "売却した年の1月1日において所有期間が5年超でなければ適用できない",
            "売却した年の1月1日において所有期間が10年超であれば、10年超軽減税率の特例と併用できる",
            "売主が買主（配偶者）に売却した場合でも適用できる",
            "新居の購入で住宅ローン控除（初年度）と同時に併用できる"
          ],
          answerIndex: 1,
          explanation: "正解は「売却した年の1月1日において所有期間が10年超であれば、10年超軽減税率の特例と併用できる」です。3,000万円特別控除自体は所有期間を問いません。",
          commonMistake: "配偶者や親子など特殊関係者への売却は対象外、住宅ローン控除とも併用不可です。"
        };
      }
    },
    {
      id: "5-6-2",
      lessonId: "5-6",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "所有期間10年超のマイホームを売却したときの[[10年超軽減税率]]の特例（課税長期譲渡所得6,000万円以下の部分）の合計税率（所得税・復興特別所得税・住民税）はどれか。",
          options: [
            "10.21%",
            "14.21%",
            "20.315%",
            "39.63%"
          ],
          answerIndex: 1,
          explanation: "正解は「14.21%」です（所得税10%＋復興特別所得税0.21%＋住民税4%）。6,000万円超の部分は20.315%となります。",
          commonMistake: "通常の長期譲渡所得は20.315%、短期譲渡所得（5年以下）は39.63%です。"
        };
      }
    },
    {
      id: "5-6-3",
      lessonId: "5-6",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[特定居住用財産の買換え特例]]に関する記述として、最も不適切なものはどれか。",
          options: [
            "譲渡益に対する課税を将来に繰り延べる特例である",
            "3,000万円特別控除と併用して適用することができる",
            "売却した年の1月1日において所有期間が10年超であるなどの要件がある",
            "譲渡資産の売却対価が1億円以下であることが要件の一つである"
          ],
          answerIndex: 1,
          explanation: "正解は「3,000万円特別控除と併用して適用することができる」です。買換え特例と3,000万円特別控除（および10年超軽減税率）は併用できません。",
          commonMistake: "併用できるのは「3,000万円特別控除＋10年超軽減税率」の組合せだけです。"
        };
      }
    },
    {
      id: "5-6-4",
      lessonId: "5-6",
      stage: 5,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "不動産の譲渡所得の計算において、取得費が不明な場合に概算取得費として計上できる金額は、譲渡収入金額の何%相当額か。",
          options: [
            "3%",
            "5%",
            "10%",
            "15%"
          ],
          answerIndex: 1,
          explanation: "正解は「5%」です。取得費が不明な場合や実際の取得費が譲渡収入金額の5%未満である場合は、5%相当額を取得費とすることができます。",
          commonMistake: "譲渡費用（仲介手数料など）は別途全額差し引けます。"
        };
      }
    },
    {
      id: "5-6-5",
      lessonId: "5-6",
      stage: 5,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { sale: 6000, acq: 2000, cost: 200, taxInc: 800 },
          { sale: 7500, acq: 3000, cost: 300, taxInc: 1200 },
          { sale: 5000, acq: 1500, cost: 200, taxInc: 300 },
          { sale: 4500, acq: 2000, cost: 200, taxInc: 0 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `居住用財産を${fmt(c.sale)}万円で売却（取得費${fmt(c.acq)}万円、譲渡費用${fmt(c.cost)}万円）し、[[3000万円特別控除]]を適用した場合の課税譲渡所得金額はいくらか。`,
          answer: c.taxInc,
          unit: "万円",
          explanation: `譲渡益＝${fmt(c.sale)}−${fmt(c.acq)}−${fmt(c.cost)}＝${fmt(c.sale - c.acq - c.cost)}万円。\n特別控除3,000万円を差し引くと課税譲渡所得は${fmt(c.taxInc)}万円です（マイナスの場合は0万円）。`,
          commonMistake: "特別控除を差し引いてマイナスになっても、他の所得と損益通算はできません（0万円）。"
        };
      }
    },
    {
      id: "5-6-6",
      lessonId: "5-6",
      stage: 5,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { gain: 1000, tax: 142.1 },
          { gain: 2000, tax: 284.2 },
          { gain: 3000, tax: 426.3 },
          { gain: 4000, tax: 568.4 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `所有期間10年超のマイホームを売却し、3,000万円特別控除適用後の課税長期譲渡所得金額が${fmt(c.gain)}万円となった場合、[[10年超軽減税率]]を適用した所得税・復興特別所得税・住民税の合計税額はいくらか。`,
          answer: c.tax,
          unit: "万円",
          explanation: `6,000万円以下の部分には14.21%が適用されます。\n${fmt(c.gain)}万円×14.21%＝${c.tax}万円です。`,
          commonMistake: "通常税率20.315%ではなく、10年超軽減税率の14.21%を使います。"
        };
      }
    },

    // =========================================================================
    // Field 6: 相続・事業承継 (6-1 .. 6-6) — 36問
    // =========================================================================

    // --- 6-1: 法定相続人・法定相続分・代襲相続・放棄・遺留分 ---
    {
      id: "6-1-1",
      lessonId: "6-1",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "民法上の[[法定相続分]]の組合せとして、最も適切なものはどれか。",
          options: [
            "配偶者と子：1/2と1/2／配偶者と直系尊属：2/3と1/3／配偶者と兄弟姉妹：3/4と1/4",
            "配偶者と子：2/3と1/3／配偶者と直系尊属：3/4と1/4／配偶者と兄弟姉妹：4/5と1/5",
            "配偶者と子：1/2と1/2／配偶者と直系尊属：3/4と1/4／配偶者と兄弟姉妹：2/3と1/3",
            "配偶者と子：1/2と1/2／配偶者と直系尊属：1/2と1/2／配偶者と兄弟姉妹：3/4と1/4"
          ],
          answerIndex: 0,
          explanation: "正解は「配偶者と子：1/2と1/2／配偶者と直系尊属：2/3と1/3／配偶者と兄弟姉妹：3/4と1/4」です。",
          commonMistake: "配偶者の取り分は順位が下がるごとに 1/2 → 2/3 → 3/4 と増えます。"
        };
      }
    },
    {
      id: "6-1-2",
      lessonId: "6-1",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[代襲相続]]に関する記述として、最も不適切なものはどれか。",
          options: [
            "推定相続人である子が相続開始前に死亡していた場合、その子（孫）が代襲相続人となる",
            "推定相続人である子が「相続放棄」をした場合、その子（孫）が代襲相続人となる",
            "推定相続人である兄弟姉妹が相続開始前に死亡していた場合、その子（甥・姪）が1代限り代襲相続する",
            "推定相続人が欠格・廃除により相続権を失った場合、その子が代襲相続人となる"
          ],
          answerIndex: 1,
          explanation: "正解は「推定相続人である子が『相続放棄』をした場合、その子（孫）が代襲相続人となる」です。相続放棄では代襲相続は起こりません。",
          commonMistake: "代襲原因は「先死亡・欠格・廃除」の3つだけです。相続放棄は代襲原因になりません。"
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
          question: "[[相続放棄]]に関する記述として、最も適切なものはどれか。",
          options: [
            "相続放棄は、他の相続人全員の同意を得て口頭で宣言すれば効力を生じる",
            "相続放棄は、原則として自己のために相続開始があったことを知った時から3カ月以内に家庭裁判所へ申述する",
            "相続放棄をすると、相続税の基礎控除額の計算上も法定相続人の人数から除外される",
            "相続放棄は、3カ月以内であればいつでも撤回できる"
          ],
          answerIndex: 1,
          explanation: "正解は「相続放棄は、原則として自己のために相続開始があったことを知った時から3カ月以内に家庭裁判所へ申述する」です。相続税の基礎控除計算上は、放棄がなかったものとして人数に含めます。",
          commonMistake: "相続放棄は民法上「初めから相続人でなかった」ことになりますが、相続税の基礎控除の人数カウントには含めます。"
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
          question: "民法上の[[遺留分]]に関する記述として、最も適切なものはどれか。",
          options: [
            "被相続人の兄弟姉妹にも遺留分が認められる",
            "直系尊属のみが相続人である場合、全体の遺留分は相続財産の1/2である",
            "配偶者および子が相続人である場合、全体の遺留分は相続財産の1/2である",
            "遺留分侵害額請求権は、相続開始を知ってから3年行使しないと時効消滅する"
          ],
          answerIndex: 2,
          explanation: "正解は「配偶者および子が相続人である場合、全体の遺留分は相続財産の1/2である」です。直系尊属のみの場合は1/3、兄弟姉妹には遺留分がありません。",
          commonMistake: "遺留分侵害額請求権の時効は「知ってから1年」または「相続開始から10年」です。"
        };
      }
    },
    {
      id: "6-1-5",
      lessonId: "6-1",
      stage: 6,
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { fam: "配偶者と子2人（うち1人は放棄せず）の場合、子1人あたりの法定相続分", ans: "1/4" },
          { fam: "配偶者と被相続人の両親2人の場合、父1人あたりの法定相続分", ans: "1/6" },
          { fam: "配偶者と被相続人の弟2人の場合、弟1人あたりの法定相続分", ans: "1/8" }
        ];
        const c = pick(cases, useShuffle);
        const opts = ["1/4", "1/6", "1/8", "1/3"];
        return {
          question: `${c.fam}はどれか。`,
          options: opts,
          answerIndex: opts.indexOf(c.ans),
          explanation: `正解は「${c.ans}」です。配偶者以外全体の取り分（子1/2・直系尊属1/3・兄弟姉妹1/4）を人数で均等に割ります。`,
          commonMistake: "2人いる場合は必ず÷2をして1人あたりの分数を出しましょう。"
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
          { estate: 6000, pct: "1/4", ans: 1500, desc: "配偶者と子1人が相続人である場合の、子の遺留分の金額" },
          { estate: 9000, pct: "1/3", ans: 3000, desc: "直系尊属のみが相続人である場合の、遺留分全体の金額" },
          { estate: 8000, pct: "1/8", ans: 1000, desc: "配偶者と子2人が相続人である場合の、子1人あたりの遺留分の金額" }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `[[遺留分]]算定の基礎財産が${fmt(c.estate)}万円のとき、${c.desc}はいくらか。`,
          answer: c.ans,
          unit: "万円",
          explanation: `該当する遺留分割合は${c.pct}です。\n${fmt(c.estate)}万円×${c.pct}＝${fmt(c.ans)}万円となります。`,
          commonMistake: "直系尊属のみは全体1/3、それ以外は全体1/2に各法定相続分を掛けます。"
        };
      }
    },

    // --- 6-2: 遺言と申告・納付 ---
    {
      id: "6-2-1",
      lessonId: "6-2",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[自筆証書遺言]]に関する記述として、最も不適切なものはどれか。",
          options: [
            "遺言書本文（全文）・日付・氏名は自書し、押印する必要がある",
            "自筆証書に添付する財産目録は、パソコン等で作成し各ページに署名・押印すればよい",
            "法務局の自筆証書遺言書保管制度を利用した場合、相続開始後の家庭裁判所の検認は不要である",
            "自筆証書遺言書保管制度を利用した場合、作成時に証人2人以上の立会いが必要である"
          ],
          answerIndex: 3,
          explanation: "正解は「自筆証書遺言書保管制度を利用した場合、作成時に証人2人以上の立会いが必要である」です。証人2人以上の立会いが必要なのは[[公正証書遺言]]です。",
          commonMistake: "法務局保管制度を使えば、家庭裁判所の「検認」が不要になります。"
        };
      }
    },
    {
      id: "6-2-2",
      lessonId: "6-2",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[公正証書遺言]]に関する記述として、最も適切なものはどれか。",
          options: [
            "証人2人以上の立会いのもと、公証人が作成する",
            "相続開始後、必ず家庭裁判所の検認を受けなければならない",
            "推定相続人や配偶者であっても証人になることができる",
            "費用はかからず、秘密保持の点でも最も優れている"
          ],
          answerIndex: 0,
          explanation: "正解は「証人2人以上の立会いのもと、公証人が作成する」です。原本が公証役場に保管されるため、家庭裁判所の検認は不要です。",
          commonMistake: "未成年者・推定相続人・受遺者およびその配偶者等は証人になれません。"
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
          question: "[[相続税の申告期限]]と納付方法（[[物納・延納]]）に関する記述として、最も適切なものはどれか。",
          options: [
            "相続税の申告期限は、相続の開始があったことを知った日の翌日から6カ月以内である",
            "相続税の納付は、原則として金銭で一括納付しなければならない",
            "納税者の希望があれば、金銭納付が可能であっても直ちに不動産で物納できる",
            "延納が認められた場合、利子税は一切かからない"
          ],
          answerIndex: 1,
          explanation: "正解は「相続税の納付は、原則として金銭で一括納付しなければならない」です。申告期限は10カ月以内、困難な場合に延納（利子税あり）、それでも困難な場合に限り物納が認められます。",
          commonMistake: "物納は「延納によっても金銭納付が困難な金額」を限度として認められる最終手段です。"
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
          question: "遺言書が複数見つかり、その内容が抵触する場合の効力として、最も適切なものはどれか。",
          options: [
            "先に作成された遺言書が優先される",
            "後に作成された日付の遺言書が、抵触する部分について優先される",
            "公正証書遺言であれば、日付にかかわらず常に自筆証書遺言に優先する",
            "すべての遺言書が無効となり、法定相続分で分割する"
          ],
          answerIndex: 1,
          explanation: "正解は「後に作成された日付の遺言書が、抵触する部分について優先される」です。遺言の方式（自筆・公正証書）の違いにかかわらず、新しい日付が優先されます。",
          commonMistake: "古い公正証書遺言より、新しい自筆証書遺言のほうが優先されます。"
        };
      }
    },
    {
      id: "6-2-5",
      lessonId: "6-2",
      stage: 6,
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { event: "相続税の申告・納付期限", ans: "知った日の翌日から10カ月以内" },
          { event: "被相続人の準確定申告の期限", ans: "知った日の翌日から4カ月以内" },
          { event: "相続放棄・限定承認の申述期限", ans: "知った日から3カ月以内" },
          { event: "相続登記の申請義務期限", ans: "取得を知った日から3年以内" }
        ];
        const c = pick(cases, useShuffle);
        const opts = [
          "知った日から3カ月以内",
          "知った日の翌日から4カ月以内",
          "知った日の翌日から10カ月以内",
          "取得を知った日から3年以内"
        ];
        return {
          question: `次の相続関連手続きの法定期間・期限として正しいものはどれか。\n手続き：${c.event}`,
          options: opts,
          answerIndex: opts.indexOf(c.ans),
          explanation: `正解は「${c.ans}」です。3カ月（放棄）・4カ月（準確定申告）・10カ月（相続税申告）・3年（相続登記）をセットで記憶しましょう。`,
          commonMistake: "起算日の細かい違いも含め、数字を正確に区別しましょう。"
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
          { type: "自筆証書遺言（自宅保管）", ans: "必要" },
          { type: "自筆証書遺言（法務局保管制度利用）", ans: "不要" },
          { type: "公正証書遺言", ans: "不要" }
        ];
        const c = pick(cases, useShuffle);
        const opts = ["必要", "不要", "遺言執行者の判断による", "相続人全員の合意で決定する"];
        return {
          question: `「${c.type}」について、相続開始後の家庭裁判所の「検認」手続きは原則として必要か。`,
          options: opts,
          answerIndex: opts.indexOf(c.ans),
          explanation: `正解は「${c.ans}」です。自宅保管の自筆証書遺言のみ検認が必要で、公正証書遺言および法務局保管の自筆証書遺言は検認不要です。`,
          commonMistake: "検認は遺言書の偽造・変造を防ぐ手続きであり、遺言の有効性を判定するものではありません。"
        };
      }
    },

    // --- 6-3: 相続税の基礎控除・非課税枠・2割加算・配偶者の税額軽減 ---
    {
      id: "6-3-1",
      lessonId: "6-3",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[相続税の基礎控除]]の計算における「法定相続人の数」に算入できる養子の人数制限として正しいものはどれか。",
          options: [
            "実子がいる場合は1人まで、実子がいない場合は2人まで",
            "実子がいる場合は2人まで、実子がいない場合は1人まで",
            "実子の有無にかかわらず一律2人まで",
            "人数に制限はない"
          ],
          answerIndex: 0,
          explanation: "正解は「実子がいる場合は1人まで、実子がいない場合は2人まで」です。この上限は[[死亡保険金の非課税枠]]の計算でも共通です。",
          commonMistake: "特別養子縁組による養子などは「実子」とみなして人数制限の対象外となります。"
        };
      }
    },
    {
      id: "6-3-2",
      lessonId: "6-3",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[死亡保険金の非課税枠]]に関する記述として、最も不適切なものはどれか。",
          options: [
            "非課税限度額は「500万円×法定相続人の数」である",
            "死亡退職金にも同額の別枠（500万円×法定相続人の数）がある",
            "相続放棄をした人が受け取った死亡保険金にも、非課税枠が適用される",
            "法定相続人の数には、相続放棄をした人も含めて計算する"
          ],
          answerIndex: 2,
          explanation: "正解は「相続放棄をした人が受け取った死亡保険金にも、非課税枠が適用される」です。放棄した人は非課税枠の「人数カウント」には含めますが、自分が受け取った保険金には非課税枠を使えません。",
          commonMistake: "「カウントには含める、本人受取分には適用なし」という2段ひっかけはFP2級最頻出です。"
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
          question: "[[相続税の2割加算]]の対象と「なる」人の組合せとして、最も適切なものはどれか。",
          options: [
            "被相続人の配偶者・実子",
            "被相続人の子（実子）が先に死亡したため代襲相続人となった孫",
            "被相続人の兄弟姉妹・被相続人の養子となった孫（代襲相続人でない）",
            "被相続人の父・母"
          ],
          answerIndex: 2,
          explanation: "正解は「被相続人の兄弟姉妹・被相続人の養子となった孫（代襲相続人でない）」です。一親等の血族（代襲孫含む）および配偶者以外が取得した場合に2割加算されます。",
          commonMistake: "孫養子（代襲除く）は2割加算対象、代襲相続人の孫は対象外です。"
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
          question: "[[配偶者の税額軽減]]に関する記述として、最も適切なものはどれか。",
          options: [
            "配偶者が取得した遺産が「1億6,000万円」または「法定相続分相当額」のいずれか少ない金額まで無税となる",
            "配偶者が取得した遺産が「1億6,000万円」または「法定相続分相当額」のいずれか多い金額まで無税となる",
            "この特例を適用して納付税額がゼロになる場合、相続税の申告書を提出する必要はない",
            "婚姻期間が20年以上であることが適用要件である"
          ],
          answerIndex: 1,
          explanation: "正解は「配偶者が取得した遺産が『1億6,000万円』または『法定相続分相当額』のいずれか多い金額まで無税となる」です。納付税額がゼロでも期限内申告が必須です。",
          commonMistake: "婚姻期間20年要件は「贈与税の配偶者控除」の要件です。"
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
          { heirs: 3, desc: "配偶者、実子1人、普通養子2人（実子ありのため養子は1人まで）", ded: 4800 },
          { heirs: 4, desc: "配偶者、実子2人、放棄した実子1人（放棄も人数に含める）", ded: 5400 },
          { heirs: 3, desc: "配偶者、普通養子3人（実子なしのため養子は2人まで）", ded: 4800 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `次の親族構成における[[相続税の基礎控除]]額はいくらか。\n${c.desc}`,
          answer: c.ded,
          unit: "万円",
          explanation: `税法上の法定相続人の数は${c.heirs}人です。\n基礎控除額＝3,000万円＋600万円×${c.heirs}人＝${fmt(c.ded)}万円です。`,
          commonMistake: "養子制限（実子あり1人・実子なし2人）と放棄のカウントに注意しましょう。"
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
          { baseTax: 200, finalTax: 240 },
          { baseTax: 350, finalTax: 420 },
          { baseTax: 150, finalTax: 180 },
          { baseTax: 500, finalTax: 600 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `被相続人の孫（代襲相続人でない孫養子）が遺産を取得し、2割加算前の算出相続税額が${fmt(c.baseTax)}万円であった場合、[[相続税の2割加算]]後の税額はいくらか。`,
          answer: c.finalTax,
          unit: "万円",
          explanation: `代襲相続人でない孫養子は2割加算の対象です。\n${fmt(c.baseTax)}万円×1.2＝${fmt(c.finalTax)}万円となります。`,
          commonMistake: "2割加算を忘れて算出税額のまま答えないよう注意しましょう。"
        };
      }
    },

    // --- 6-4: 不動産の相続税評価（貸家建付地・小規模宅地等の特例） ---
    {
      id: "6-4-1",
      lessonId: "6-4",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "相続税評価における[[貸家建付地]]の評価額の計算式として正しいものはどれか。",
          options: [
            "自用地評価額 × (1 − 借地権割合 × 借家権割合 × 賃貸割合)",
            "自用地評価額 × (1 − 借地権割合)",
            "自用地評価額 × 借地権割合 × 借家権割合 × 賃貸割合",
            "自用地評価額 × (1 − 借家権割合 × 賃貸割合)"
          ],
          answerIndex: 0,
          explanation: "正解は「自用地評価額 × (1 − 借地権割合 × 借家権割合 × 賃貸割合)」です。借家権割合は全国一律30%です。",
          commonMistake: "空室がある場合は「賃貸割合」を掛けて評価減できる範囲を調整します。"
        };
      }
    },
    {
      id: "6-4-2",
      lessonId: "6-4",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[小規模宅地等の特例]]における限度面積および減額割合の組合せとして、正しいものはどれか。",
          options: [
            "特定居住用：330㎡・80%減／特定事業用：400㎡・80%減／貸付事業用：200㎡・50%減",
            "特定居住用：240㎡・80%減／特定事業用：400㎡・50%減／貸付事業用：200㎡・80%減",
            "特定居住用：330㎡・50%減／特定事業用：200㎡・80%減／貸付事業用：400㎡・50%減",
            "特定居住用：400㎡・80%減／特定事業用：330㎡・80%減／貸付事業用：200㎡・50%減"
          ],
          answerIndex: 0,
          explanation: "正解は「特定居住用：330㎡・80%減／特定事業用：400㎡・80%減／貸付事業用：200㎡・50%減」です。",
          commonMistake: "特定居住用（330㎡）と特定事業用（400㎡）は完全併用でき、最大730㎡まで80%減額できます。"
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
          question: "[[小規模宅地等の特例]]の併用に関する記述として、最も適切なものはどれか。",
          options: [
            "特定居住用宅地等（330㎡）と特定事業用宅地等（400㎡）は完全併用が可能で、最大730㎡まで80%減額できる",
            "貸付事業用宅地等と特定居住用宅地等を併用する場合でも、常に530㎡まで満額適用できる",
            "配偶者が自宅敷地を相続した場合、相続税申告前に売却すれば特例を適用できない",
            "小規模宅地等の特例を適用すると相続税がゼロになる場合、申告書提出は不要である"
          ],
          answerIndex: 0,
          explanation: "正解は「特定居住用宅地等（330㎡）と特定事業用宅地等（400㎡）は完全併用が可能で、最大730㎡まで80%減額できる」です。配偶者が自宅敷地を相続する場合は無条件で適用でき、納付税額ゼロでも期限内申告必須です。",
          commonMistake: "貸付事業用宅地等（200㎡）が絡む場合は面積調整の計算式が必要です。"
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
          question: "賃貸アパート（建物）そのものの相続税評価額の計算式として正しいものはどれか。",
          options: [
            "固定資産税評価額 × (1 − 借家権割合 × 賃貸割合)",
            "固定資産税評価額 × (1 − 借地権割合 × 借家権割合)",
            "路線価 × 延べ面積 × (1 − 借家権割合)",
            "固定資産税評価額 × 0.7"
          ],
          answerIndex: 0,
          explanation: "正解は「固定資産税評価額 × (1 − 借家権割合 × 賃貸割合)」です。建物には借地権割合は掛けません。",
          commonMistake: "土地（貸家建付地）には「借地権割合×借家権割合×賃貸割合」、建物（貸家）には「借家権割合×賃貸割合」を使います。"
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
          { self: 5000, landR: 0.7, houseR: 0.3, rentR: 1.0, ans: 3950 },
          { self: 4000, landR: 0.6, houseR: 0.3, rentR: 1.0, ans: 3280 },
          { self: 6000, landR: 0.7, houseR: 0.3, rentR: 0.8, ans: 4992 },
          { self: 5000, landR: 0.6, houseR: 0.3, rentR: 0.5, ans: 4550 }
        ];
        const c = pick(cases, useShuffle);
        const disc = Math.round(c.landR * c.houseR * c.rentR * 10000) / 100;
        return {
          question: `自用地評価額${fmt(c.self)}万円の土地（借地権割合${c.landR * 100}%、借家権割合${c.houseR * 100}%、賃貸割合${c.rentR * 100}%）に係る[[貸家建付地]]の評価額はいくらか。`,
          answer: c.ans,
          unit: "万円",
          explanation: `控除割合＝${c.landR}×${c.houseR}×${c.rentR}＝${disc}%。\n評価額＝${fmt(c.self)}万円×(1 − ${disc}%)＝${fmt(c.ans)}万円です。`,
          commonMistake: "賃貸割合が100%でないときに掛け忘れないよう注意しましょう。"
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
          { area: 330, unitP: 20, evalAfter: 1320 },
          { area: 200, unitP: 30, evalAfter: 1200 },
          { area: 400, unitP: 10, evalAfter: 800, type: "特定事業用宅地等" }
        ];
        const c = pick(cases, useShuffle);
        const label = c.type || "特定居住用宅地等";
        return {
          question: `面積${c.area}㎡（単価${c.unitP}万円/㎡）の${label}について、[[小規模宅地等の特例]]（80%減額）を適用した「後」の相続税評価額はいくらか。`,
          answer: c.evalAfter,
          unit: "万円",
          explanation: `減額前の評価額＝${c.area}㎡×${c.unitP}万円＝${fmt(c.area * c.unitP)}万円。\n80%減額後の評価額＝${fmt(c.area * c.unitP)}万円×(1 − 0.8)＝${fmt(c.evalAfter)}万円です。`,
          commonMistake: "「減額される金額（×0.8）」ではなく「減額後の評価額（×0.2）」を問う問題が多いので設問をよく読みましょう。"
        };
      }
    },

    // --- 6-5: 贈与税（暦年7年加算・相続時精算課税） ---
    {
      id: "6-5-1",
      lessonId: "6-5",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[暦年課税]]による生前贈与の相続財産への加算（持ち戻し）ルールに関する記述として、最も適切なものはどれか。",
          options: [
            "加算期間は段階的に3年から7年へ延長され、延長された4年分の贈与財産は総額100万円まで控除される",
            "加算期間は一律5年間であり、総額100万円控除はない",
            "年間110万円以下の贈与であれば、相続開始前7年以内でも一切加算されない",
            "加算対象となるのは、法定相続人以外の孫への贈与も含むすべての贈与である"
          ],
          answerIndex: 0,
          explanation: "正解は「加算期間は段階的に3年から7年へ延長され、延長された4年分の贈与財産は総額100万円まで控除される」です。",
          commonMistake: "暦年課税では基礎控除110万円以下の贈与であっても、加算対象期間内（相続・遺贈で財産取得した人）なら加算対象となります。"
        };
      }
    },
    {
      id: "6-5-2",
      lessonId: "6-5",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "改正後の[[相続時精算課税]]制度に関する記述として、最も不適切なものはどれか。",
          options: [
            "年110万円の基礎控除額が創設され、その範囲内の贈与は申告および相続財産への持戻しが不要である",
            "累計2,500万円の特別控除枠を超過した部分には、一律20%の税率で贈与税が課される",
            "一度選択して届出を提出しても、翌年以降は自由に暦年課税へ戻すことができる",
            "原則として60歳以上の父母・祖父母から18歳以上の子・孫への贈与が対象である"
          ],
          answerIndex: 2,
          explanation: "正解は「一度選択して届出を提出しても、翌年以降は自由に暦年課税へ戻すことができる」です。相続時精算課税制度は一度選択すると撤回できません。",
          commonMistake: "相続時精算課税の年110万円基礎控除分は「相続時の持戻し不要」である点が暦年課税との大きな違いです。"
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
          question: "贈与税の配偶者控除（いわゆるおしどり贈与）の適用要件として、最も適切なものはどれか。",
          options: [
            "婚姻期間が10年以上で、最高1,000万円まで控除できる",
            "婚姻期間が20年以上で、基礎控除110万円と合わせて最高2,110万円まで控除できる",
            "婚姻期間を問わず、居住用不動産であれば最高2,000万円まで控除できる",
            "贈与税がゼロになる場合、贈与税の申告は不要である"
          ],
          answerIndex: 1,
          explanation: "正解は「婚姻期間が20年以上で、基礎控除110万円と合わせて最高2,110万円まで控除できる」です。税額ゼロでも申告が必須です。",
          commonMistake: "贈与税の配偶者控除を受けた部分は、相続開始前7年以内であっても生前贈与加算の対象外です。"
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
          question: "贈与税の計算における「特例税率」が適用される贈与はどれか。",
          options: [
            "夫から妻への贈与（500万円）",
            "祖父から18歳以上の孫への贈与（500万円）",
            "兄から弟への贈与（500万円）",
            "叔父から甥への贈与（500万円）"
          ],
          answerIndex: 1,
          explanation: "正解は「祖父から18歳以上の孫への贈与（500万円）」です。直系尊属から18歳以上（その年1月1日時点）の直系卑属への贈与に、税負担の軽い特例税率が適用されます。",
          commonMistake: "夫婦間・兄弟間・未成年（18歳未満）への贈与は一般税率が適用されます。"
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
          { gift: 3000, prevUsed: 0, base: 110, spec: 2500, tax: 78 },
          { gift: 1200, prevUsed: 1800, base: 110, spec: 700, tax: 78 },
          { gift: 3110, prevUsed: 0, base: 110, spec: 2500, tax: 100 },
          { gift: 2810, prevUsed: 0, base: 110, spec: 2500, tax: 40 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `[[相続時精算課税]]制度を選択している子が、父から本年中に${fmt(c.gift)}万円の贈与を受けた（前年までの特別控除使用済額：${fmt(c.prevUsed)}万円）。本年分の贈与税額はいくらか。`,
          answer: c.tax,
          unit: "万円",
          explanation: `基礎控除110万円と残りの特別控除${fmt(c.spec)}万円を差し引きます。\n（${fmt(c.gift)}−${fmt(c.base)}−${fmt(c.spec)}）×20%＝${fmt(c.tax)}万円です。`,
          commonMistake: "先に年110万円の基礎控除を引き、その後で特別控除累計2,500万円を引いて超過分に20%を掛けます。"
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
          { last3: 300, ext4: 250, addTotal: 450 },
          { last3: 400, ext4: 180, addTotal: 480 },
          { last3: 200, ext4: 80, addTotal: 200 },
          { last3: 500, ext4: 400, addTotal: 800 }
        ];
        const c = pick(cases, useShuffle);
        const extAfter = Math.max(0, c.ext4 - 100);
        return {
          question: `[[暦年課税]]による生前贈与の7年加算において、相続開始前3年以内の贈与額が${fmt(c.last3)}万円、延長4年分（相続開始前4〜7年目）の贈与総額が${fmt(c.ext4)}万円である場合、相続財産に加算される合計額はいくらか。`,
          answer: c.addTotal,
          unit: "万円",
          explanation: `延長4年分は総額100万円まで控除されるため、${fmt(c.ext4)}−100万円（最低0）＝${fmt(extAfter)}万円。\n加算合計額＝${fmt(c.last3)}＋${fmt(extAfter)}＝${fmt(c.addTotal)}万円です。`,
          commonMistake: "100万円控除は「毎年」ではなく延長4年分の「総額」で1回だけ引きます。"
        };
      }
    },

    // --- 6-6: 事業承継と非上場株式の評価 ---
    {
      id: "6-6-1",
      lessonId: "6-6",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "非上場株式の評価における「[[類似業種比準方式]]」で比準する3要素の組合せとして正しいものはどれか。",
          options: [
            "1株当たりの「配当金額」「利益金額」「純資産価額」",
            "1株当たりの「売上高」「営業利益」「総資産額」",
            "1株当たりの「配当利回り」「PER」「PBR」",
            "1株当たりの「資本金額」「自己資本比率」「ROE」"
          ],
          answerIndex: 0,
          explanation: "正解は「1株当たりの『配当金額』『利益金額』『純資産価額』」です。この3要素が低いほど株価評価を引き下げやすくなります。",
          commonMistake: "3要素は「配当・利益・純資産」で、ウェイトは1：1：1です。"
        };
      }
    },
    {
      id: "6-6-2",
      lessonId: "6-6",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "非上場株式の評価方式において、同族株主「以外」の少数株主が取得した株式に適用される特例的評価方式はどれか。",
          options: [
            "類似業種比準方式",
            "純資産価額方式",
            "併用方式",
            "配当還元方式"
          ],
          answerIndex: 3,
          explanation: "正解は「配当還元方式」です。会社経営権のない少数株主は配当を受ける権利が主であるため、過去の配当金額をベースに評価します。",
          commonMistake: "大会社＝類似業種、小会社＝純資産、中会社＝併用方式（同族株主の原則的評価）です。"
        };
      }
    },
    {
      id: "6-6-3",
      lessonId: "6-6",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "[[純資産価額方式]]における「評価差額に対する法人税額等相当額の控除率」として正しいものはどれか。",
          options: [
            "20%",
            "30%",
            "37%",
            "42%"
          ],
          answerIndex: 2,
          explanation: "正解は「37%」です。相続税評価額に洗い替えた純資産と帳簿価額との評価差額（含み益）に対して37%相当額を控除して計算します。",
          commonMistake: "帳簿価額を下回る場合（含み損）には37%控除は適用されません。"
        };
      }
    },
    {
      id: "6-6-4",
      lessonId: "6-6",
      stage: 6,
      level: 1,
      type: "choice",
      hasShuffle: false,
      generator: function () {
        return {
          question: "中小企業の事業承継対策に関する記述として、最も不適切なものはどれか。",
          options: [
            "役員退職金を支給すると、会社の利益および純資産を引き下げて自社株評価を下げる効果が見込める",
            "生前贈与を行う際は、配当の引き下げや役員退職金の支給等により評価を下げたタイミングで行うことがある",
            "法人版事業承継税制（特例措置）を利用する場合、要件を満たせば株式に係る相続税・贈与税の納税猶予が受けられる",
            "類似業種比準方式のみを適用する大会社では、資本金を増資すればするほど1株当たり評価額が必ず上昇する"
          ],
          answerIndex: 3,
          explanation: "正解は「類似業種比準方式のみを適用する大会社では、資本金を増資すればするほど1株当たり評価額が必ず上昇する」です。比準要素（配当・利益・純資産）で評価します。",
          commonMistake: "事業承継対策は、納税資金対策・自社株評価引下げ・後継者への議決権集中の3本柱です。"
        };
      }
    },
    {
      id: "6-6-5",
      lessonId: "6-6",
      stage: 6,
      level: 2,
      type: "choice",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { size: "大会社（同族株主）", ans: "類似業種比準方式（純資産価額方式の選択可）" },
          { size: "中会社（同族株主）", ans: "類似業種比準方式と純資産価額方式の併用方式" },
          { size: "小会社（同族株主）", ans: "純資産価額方式（L=0.5の併用方式の選択可）" },
          { size: "同族株主以外の少数株主", ans: "配当還元方式" }
        ];
        const c = pick(cases, useShuffle);
        const opts = [
          "類似業種比準方式（純資産価額方式の選択可）",
          "類似業種比準方式と純資産価額方式の併用方式",
          "純資産価額方式（L=0.5の併用方式の選択可）",
          "配当還元方式"
        ];
        return {
          question: `非上場株式の評価において、「${c.size}」に原則として適用される評価方式はどれか。`,
          options: opts,
          answerIndex: opts.indexOf(c.ans),
          explanation: `正解は「${c.ans}」です。株主区分（同族株主か少数株主か）と会社規模（大・中・小）で評価方式が決まります。`,
          commonMistake: "純資産価額方式の方が低い場合は、大会社・中会社でも選択可能です。"
        };
      }
    },
    {
      id: "6-6-6",
      lessonId: "6-6",
      stage: 6,
      level: 2,
      type: "number",
      hasShuffle: true,
      generator: function (useShuffle) {
        const cases = [
          { inhAsset: 5000, bookAsset: 4000, taxAdj: 370, net: 4630 },
          { inhAsset: 8000, bookAsset: 6000, taxAdj: 740, net: 7260 },
          { inhAsset: 3000, bookAsset: 2000, taxAdj: 370, net: 2630 }
        ];
        const c = pick(cases, useShuffle);
        return {
          question: `[[純資産価額方式]]の計算において、相続税評価額ベースの正味資産が${fmt(c.inhAsset)}万円、帳簿価額ベースの正味資産が${fmt(c.bookAsset)}万円である場合、法人税額等相当額（37%）控除後の純資産価額はいくらか。`,
          answer: c.net,
          unit: "万円",
          explanation: `評価差額＝${fmt(c.inhAsset)}−${fmt(c.bookAsset)}＝${fmt(c.inhAsset - c.bookAsset)}万円。\n法人税額等相当額＝${fmt(c.inhAsset - c.bookAsset)}×37%＝${fmt(c.taxAdj)}万円。\n控除後の純資産価額＝${fmt(c.inhAsset)}−${fmt(c.taxAdj)}＝${fmt(c.net)}万円です。`,
          commonMistake: "37%を掛けるのは評価額全体ではなく「相続税評価額 − 帳簿価額」の評価差額だけです。"
        };
      }
    }
  );
})();
