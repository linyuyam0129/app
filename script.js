const options = {
  themes: [
    { value: "coast", label: "海景放鬆" },
    { value: "family", label: "親子慢遊" },
    { value: "culture", label: "文青美食" }
  ],
  paces: [
    { value: "slow", label: "輕鬆慢遊" },
    { value: "balanced", label: "經典平衡" },
    { value: "active", label: "充實趴趴走" }
  ],
  stays: [
    { value: "homestay", label: "特色民宿" },
    { value: "hotel", label: "舒適飯店" },
    { value: "resort", label: "渡假感住宿" }
  ]
};

const plans = {
  coast: {
    title: "海風療癒路線｜墾丁、恆春、東港",
    subtitle: "適合想看海、吃海鮮、用慢節奏放鬆的旅人。",
    baseBudget: "每人約 NT$7,500 - 11,000",
    summary: [
      "主打海景、夕陽與南國度假感。",
      "第一晚住恆春或墾丁，第二晚可回東港或繼續住海邊。",
      "建議自駕或包車，移動最彈性。"
    ],
    highlights: ["龍磐草原", "白砂灣", "恆春老街", "東港華僑市場"],
    tips: [
      "夏季日照強，帽子、防曬與補水要準備足。",
      "熱門海景餐廳建議先訂位。",
      "若遇天候不佳，可替換成海生館或恆春古城散策。"
    ],
    days: [
      {
        title: "Day 1｜東港暖身 + 前進恆春",
        note: "海鮮開場，晚上住進南國小鎮",
        items: [
          ["上午", "抵達東港，先到華僑市場享用生魚片、櫻花蝦與旗魚黑輪。"],
          ["下午", "前往大鵬灣散步或搭船，再開往恆春老街喝咖啡、逛古城門。"],
          ["晚上", "入住恆春特色民宿，晚餐可吃在地熱炒或南洋風料理。"]
        ]
      },
      {
        title: "Day 2｜墾丁海岸線一日",
        note: "整天看海、拍景、放空",
        items: [
          ["上午", "船帆石、砂島、鵝鑾鼻燈塔一路順遊。"],
          ["下午", "到龍磐草原看海景，接著轉往白砂灣或小巴里島岩戲水踏浪。"],
          ["晚上", "墾丁大街覓食，回住宿休息；想安靜可挑海景酒吧看夜色。"]
        ]
      },
      {
        title: "Day 3｜睡晚一點 + 回程收尾",
        note: "保留鬆弛感，不趕景點",
        items: [
          ["上午", "悠閒早餐後可去萬里桐看海，或找間甜點店坐坐。"],
          ["下午", "北返途中可停潮州吃燒冷冰、冷熱冰，作為屏東收尾。"],
          ["傍晚", "返回出發地，結束三天兩夜。"]
        ]
      }
    ]
  },
  family: {
    title: "親子慢遊路線｜海生館、農場、可愛動物",
    subtitle: "安排節奏溫和、移動不過度，讓大人小孩都能輕鬆玩。",
    baseBudget: "每人約 NT$6,500 - 9,500",
    summary: [
      "適合有小孩或長輩同行的家庭旅遊。",
      "以室內外兼具的景點搭配，降低天氣風險。",
      "住宿可優先考慮親子友善飯店或包棟民宿。"
    ],
    highlights: ["國立海洋生物博物館", "鹿境梅花鹿生態園區", "潮州鐵道園區", "勝利星村"],
    tips: [
      "海生館建議預留半天以上，孩子會待比較久。",
      "備好替換衣物與簡單零食，旅程更順。",
      "若不想太累，第二天可刪減一個戶外點。"
    ],
    days: [
      {
        title: "Day 1｜勝利星村 + 潮州小旅行",
        note: "用寬鬆節奏開啟家庭旅遊",
        items: [
          ["上午", "先到屏東市勝利星村散步，逛文創小店、吃早午餐。"],
          ["下午", "前往潮州鐵道園區，適合親子拍照與放電。"],
          ["晚上", "入住潮州或車城周邊住宿，晚餐可安排在地小吃。"]
        ]
      },
      {
        title: "Day 2｜海生館重點日",
        note: "小朋友最有記憶點的一天",
        items: [
          ["上午", "早點進海生館，先逛熱門館區與海底隧道。"],
          ["下午", "館內繼續參觀，或轉往車城福安宮附近吃點心。"],
          ["晚上", "回住宿休息，安排輕鬆晚餐，避免行程太滿。"]
        ]
      },
      {
        title: "Day 3｜鹿境互動 + 回程",
        note: "溫柔收尾，孩子也不容易累",
        items: [
          ["上午", "到鹿境梅花鹿生態園區與梅花鹿互動拍照。"],
          ["下午", "回程前在恆春吃午餐，買洋蔥、港口茶或伴手禮。"],
          ["傍晚", "結束行程返家。"]
        ]
      }
    ]
  },
  culture: {
    title: "文青美食路線｜老街散策、咖啡選店、在地風味",
    subtitle: "適合喜歡慢慢逛、拍照、吃特色餐廳與感受城鎮氣氛的人。",
    baseBudget: "每人約 NT$6,000 - 10,000",
    summary: [
      "以街區散步、甜點咖啡、設計選物與市場美食為主。",
      "行程可彈性微調，非常適合情侶或朋友出遊。",
      "住宿建議選老屋民宿或設計旅店，整體氛圍更完整。"
    ],
    highlights: ["勝利星村", "恆春老街", "潮州燒冷冰", "東港漁市美食"],
    tips: [
      "不少特色咖啡館週二或週三公休，出發前可再確認。",
      "若喜歡拍照，建議安排下午 4 點前後戶外街景。",
      "可預留一點伴手禮預算給洋蔥製品、櫻花蝦與可可。"
    ],
    days: [
      {
        title: "Day 1｜屏東市區文創散步",
        note: "從市區開始感受屏東生活感",
        items: [
          ["上午", "到勝利星村吃早午餐，順逛品牌選物與老屋街區。"],
          ["下午", "安排屏東市咖啡店或可可巧克力店，輕鬆拍照聊天。"],
          ["晚上", "晚餐後前往潮州入住，夜晚可逛圓環周邊小吃。"]
        ]
      },
      {
        title: "Day 2｜潮州甜點 + 恆春老街",
        note: "甜食與古城一次收下",
        items: [
          ["上午", "先吃潮州燒冷冰，再慢慢南下前往恆春。"],
          ["下午", "逛恆春老街、古城門，找老宅咖啡店與在地甜點。"],
          ["晚上", "住恆春設計民宿，晚餐選特色餐酒館或南洋菜。"]
        ]
      },
      {
        title: "Day 3｜東港市場美食收尾",
        note: "最後以漁港美食畫下句點",
        items: [
          ["上午", "北上到東港華僑市場，享受新鮮海味與採買伴手禮。"],
          ["下午", "若時間許可，可到大鵬灣走走再返回。"],
          ["傍晚", "結束這趟偏美食與氛圍感的屏東小旅行。"]
        ]
      }
    ]
  }
};

const paceAdjustments = {
  slow: {
    label: "輕鬆慢遊",
    subtitle: "每日景點較少、保留更多休息與拍照時間。",
    budgetSuffix: "（適合放鬆、家庭或情侶）"
  },
  balanced: {
    label: "經典平衡",
    subtitle: "景點與休息時間平均，是最通用的安排。",
    budgetSuffix: "（適合第一次玩屏東）"
  },
  active: {
    label: "充實趴趴走",
    subtitle: "同一天安排較多停留點，適合行動力高的旅伴。",
    budgetSuffix: "（交通安排要更有效率）"
  }
};

const stayAdjustments = {
  homestay: "住宿建議：選恆春老屋民宿、潮州包棟或在地特色小旅店，旅程氛圍更濃。",
  hotel: "住宿建議：選市區或恆春舒適飯店，設備穩定、停車與早餐通常更方便。",
  resort: "住宿建議：可挑墾丁渡假型飯店或海景住宿，把住宿本身也當成行程重點。"
};

const themeSelect = document.getElementById("themeSelect");
const paceSelect = document.getElementById("paceSelect");
const staySelect = document.getElementById("staySelect");
const summaryCard = document.getElementById("summaryCard");
const planTitle = document.getElementById("planTitle");
const planSubtitle = document.getElementById("planSubtitle");
const budgetBox = document.getElementById("budgetBox");
const highlights = document.getElementById("highlights");
const itinerary = document.getElementById("itinerary");
const tips = document.getElementById("tips");

function populateSelect(select, items) {
  select.innerHTML = items
    .map((item) => `<option value="${item.value}">${item.label}</option>`)
    .join("");
}

function renderPlan() {
  const theme = themeSelect.value;
  const pace = paceSelect.value;
  const stay = staySelect.value;

  const plan = plans[theme];
  const paceInfo = paceAdjustments[pace];
  const stayInfo = stayAdjustments[stay];

  planTitle.textContent = plan.title;
  planSubtitle.textContent = `${plan.subtitle}｜${paceInfo.subtitle}`;
  budgetBox.innerHTML = `預算參考<br>${plan.baseBudget}<br><span>${paceInfo.budgetSuffix}</span>`;

  summaryCard.innerHTML = `
    <h3>這組合適合誰？</h3>
    <ul class="summary-list">
      ${plan.summary.map((item) => `<li>${item}</li>`).join("")}
      <li>${stayInfo}</li>
    </ul>
  `;

  highlights.innerHTML = plan.highlights
    .map((item) => `<span class="chip">${item}</span>`)
    .join("");

  itinerary.innerHTML = plan.days
    .map(
      (day) => `
        <article class="day-card">
          <h3>${day.title}</h3>
          <div class="meta">${day.note}</div>
          <div class="timeline">
            ${day.items
              .map(
                ([time, text]) => `
                  <div class="timeline-item">
                    <strong>${time}</strong>
                    <span>${text}</span>
                  </div>
                `
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");

  tips.innerHTML = `
    <h3>出發前小提醒</h3>
    <ul>
      ${plan.tips.map((tip) => `<li>${tip}</li>`).join("")}
    </ul>
  `;

  const borderColor = pace === "slow" ? "#bae6fd" : pace === "active" ? "#fdba74" : "#d9e3e8";
  itinerary.querySelectorAll(".day-card").forEach((card) => {
    card.style.borderColor = borderColor;
  });
}

populateSelect(themeSelect, options.themes);
populateSelect(paceSelect, options.paces);
populateSelect(staySelect, options.stays);

themeSelect.value = "coast";
paceSelect.value = "balanced";
staySelect.value = "homestay";

themeSelect.addEventListener("change", renderPlan);
paceSelect.addEventListener("change", renderPlan);
staySelect.addEventListener("change", renderPlan);

renderPlan();
