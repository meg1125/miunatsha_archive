/*
 * MIU ARCHIVE 内容数据
 * 添加物料时复制 materials 中的一条记录并修改；本文件不依赖数据库或接口。
 * 本地视频/图片请放到 dist/assets/media/，src 写成 ./assets/media/文件名。
 */

const MIU_SCHEDULE_SOURCE = "https://lenamiu.com/en/schedule";
const MIU_SCHEDULE_CONDITION_ZH = {
  open: "公开活动",
  "open-no-follow": "公开活动；不可跟随艺人",
  closed: "限制入场活动"
};
const MIU_SCHEDULE_CONDITION_EN = {
  open: "Open event",
  "open-no-follow": "Open event; following the artist is not permitted",
  closed: "Restricted-entry event"
};

const MIU_PLS_LOVE_TREND = {
  tag: "#PlsLoveรักได้ไหม",
  url: "https://x.com/hashtag/PlsLove%E0%B8%A3%E0%B8%B1%E0%B8%81%E0%B9%84%E0%B8%94%E0%B9%89%E0%B9%84%E0%B8%AB%E0%B8%A1"
};
const MIU_EVENT_TRENDS = {
  "pls-love-filming-2026-06-01": [
    MIU_PLS_LOVE_TREND,
    { tag: "#ShootingPlsLove", url: "https://x.com/hashtag/ShootingPlsLove?src=hashtag_click" }
  ],
  "pls-love-filming-2026-07-01": [MIU_PLS_LOVE_TREND],
  "bobbi-brown-2026-07-09": [
    { tag: "#BobbiBrownxMiuNatsha", url: "https://x.com/hashtag/BobbiBrownxMiuNatsha" }
  ],
  "wear-your-safe-zone-2026-07-15": [
    { tag: "#LMLenaMiuXLittleMiracle", url: "https://x.com/hashtag/LMLenaMiuXLittleMiracle" }
  ],
  "aurabangkok-2026-07-18": [
    { tag: "#ลีน่าหมิวหน้าผิวออร่า", url: "https://x.com/hashtag/%E0%B8%A5%E0%B8%B5%E0%B8%99%E0%B9%88%E0%B8%B2%E0%B8%AB%E0%B8%A1%E0%B8%B4%E0%B8%A7%E0%B8%AB%E0%B8%99%E0%B9%89%E0%B8%B2%E0%B8%9C%E0%B8%B4%E0%B8%A7%E0%B8%AD%E0%B8%AD%E0%B8%A3%E0%B9%88%E0%B8%B2" },
    { tag: "#AuraBangkokClinicxLenaMiu", url: "https://x.com/hashtag/AuraBangkokClinicxLenaMiu" }
  ],
  "girls-cup-2026-08-01": [
    { tag: "#CH3GirlsCup2026", url: "https://x.com/hashtag/CH3GirlsCup2026" }
  ],
  "pls-love-filming-2026-08-02": [MIU_PLS_LOVE_TREND],
  "vaseline-pro-derma-2026-08-07": [
    { tag: "#VaselineGlycoxomeXMiu", url: "https://x.com/hashtag/VaselineGlycoxomeXMiu" }
  ],
  "weibo-gala-2026-08-08": [
    { tag: "#WeiboGala2026xMiuNatsha", url: "https://x.com/hashtag/WeiboGala2026xMiuNatsha" }
  ],
  "legacy-2026-08-13": [
    { tag: "#LegacyFashionXLenaMiu", url: "https://x.com/hashtag/LegacyFashionXLenaMiu" }
  ],
  "lena-miu-singapore-fanmeeting-2026-08-22": [
    { tag: "#LenaMiu1stFMinSingapore", url: "https://x.com/hashtag/LenaMiu1stFMinSingapore" }
  ],
  "central-beauty-awards-2026-08-27": [
    { tag: "#CentralBeautyAwards26xMiu", url: "https://x.com/hashtag/CentralBeautyAwards26xMiu" }
  ],
  "aura-no10-2026-08-28": [
    { tag: "#AuraNo10xLenaMiu", url: "https://x.com/hashtag/AuraNo10xLenaMiu" }
  ],
  "y-entertain-awards-2026-09-03": [
    { tag: "#YEntertainAwardsxLenaMiu", url: "https://x.com/hashtag/YEntertainAwardsxLenaMiu" }
  ],
  "pls-love-blessing-2026-09-09": [
    MIU_PLS_LOVE_TREND,
    { tag: "#บวงสรวงPlsLoveรักได้ไหม", url: "https://x.com/hashtag/%E0%B8%9A%E0%B8%A7%E0%B8%87%E0%B8%AA%E0%B8%A3%E0%B8%A7%E0%B8%87PlsLove%E0%B8%A3%E0%B8%B1%E0%B8%81%E0%B9%84%E0%B8%94%E0%B9%89%E0%B9%84%E0%B8%AB%E0%B8%A1" }
  ],
  "pls-love-premiere-2026-09-11": [
    MIU_PLS_LOVE_TREND,
    { tag: "#PlsLoveรักได้ไหมEP1", url: "https://x.com/hashtag/PlsLove%E0%B8%A3%E0%B8%B1%E0%B8%81%E0%B9%84%E0%B8%94%E0%B9%89%E0%B9%84%E0%B8%AB%E0%B8%A1EP1" }
  ],
  "head-shoulders-plus-2026-09-14": [
    { tag: "#HeadandShouldersPlusxLenaMiu", url: "https://x.com/hashtag/HeadandShouldersPlusxLenaMiu" }
  ],
  "snatch-launch-2026-09-24": [
    { tag: "#MiuXSnatchTH", url: "https://x.com/hashtag/MiuXSnatchTH" }
  ],
  "pls-love-promotion-2026-09-25": [
    MIU_PLS_LOVE_TREND,
    { tag: "#PlsLoveรักได้ไหมEP3", url: "https://x.com/hashtag/PlsLove%E0%B8%A3%E0%B8%B1%E0%B8%81%E0%B9%84%E0%B8%94%E0%B9%89%E0%B9%84%E0%B8%AB%E0%B8%A1EP3" }
  ],
  "amr-de-saison-2026-09-30": [
    { tag: "#AMRDeSaisonXMiu", url: "https://x.com/hashtag/AMRDeSaisonXMiu" }
  ],
  "flex-1045-2026-10-02": [
    { tag: "#Flex1045xPLSLoveรักได้ไหม", url: "https://x.com/hashtag/Flex1045xPLSLove%E0%B8%A3%E0%B8%B1%E0%B8%81%E0%B9%84%E0%B8%94%E0%B9%89%E0%B9%84%E0%B8%AB%E0%B8%A1" }
  ],
  "chanel-paris-fashion-week-2026-10-05": [
    { tag: "#CHANELSS27xLenaMiu", url: "https://x.com/hashtag/CHANELSS27xLenaMiu" }
  ],
  "pls-love-promotion-2026-10-14": [MIU_PLS_LOVE_TREND],
  "onitsuka-tiger-popup-2026-10-15": [
    { tag: "#LenaMiuXOnitsukaTiger", url: "https://x.com/hashtag/LenaMiuXOnitsukaTiger" }
  ],
  "fan-scene-tee-yod-2026-10-15": [
    { tag: "#ธี่หยดสมิงเขาขวางxลีน่าหมิว", url: "https://x.com/hashtag/%E0%B8%98%E0%B8%B5%E0%B9%88%E0%B8%AB%E0%B8%A2%E0%B8%94%E0%B8%AA%E0%B8%A1%E0%B8%B4%E0%B8%87%E0%B9%80%E0%B8%82%E0%B8%B2%E0%B8%82%E0%B8%A7%E0%B8%B2%E0%B8%87x%E0%B8%A5%E0%B8%B5%E0%B8%99%E0%B9%88%E0%B8%B2%E0%B8%AB%E0%B8%A1%E0%B8%B4%E0%B8%A7" }
  ],
  "keb-dao-caltex-2026-10-19": [
    { tag: "#CALTEXKEBDAOxMIU", url: "https://x.com/hashtag/CALTEXKEBDAOxMIU?src=hashtag_click" }
  ],
  "lena-miu-taipei-fanmeeting-2026-10-23": [
    { tag: "#LenaMiu2ndFMinTaipei", url: "https://x.com/hashtag/LenaMiu2ndFMinTaipei?src=hashtag_click" }
  ],
  "eveandboy-underground-2026-10-26": [
    { tag: "#EVEANDBOYxLenaMiu", url: "https://x.com/hashtag/EVEANDBOYxLenaMiu?src=hashtag_click" }
  ],
  "pls-love-promotion-2026-10-30": [
    { tag: "#PlsLoveรักได้ไหมFinalEP", url: "https://x.com/hashtag/PlsLove%E0%B8%A3%E0%B8%B1%E0%B8%81%E0%B9%84%E0%B8%94%E0%B9%89%E0%B9%84%E0%B8%AB%E0%B8%A1FinalEP?src=hashtag_click"}
  ],
  "ch3-calendar-signing-2026-11-17": [
    { tag: "#LenaMiuCalendar2027", url: "https://x.com/hashtag/LenaMiuCalendar2027?src=hashtag_click" }
  ],
  "longchamp-green-popup-2026-11-18": [
    { tag: "#MiuxLongchampSiamParagon", url: "https://x.com/hashtag/MiuxLongchampSiamParagon?src=hashtag_click" }
  ],
  "xiaomi-haus-2026-11-18": [
    { tag: "#Xiaomi18ProSeriesxLenaMiu", url: "https://x.com/hashtag/Xiaomi18ProSeriesxLenaMiu?src=hashtag_click" }
  ],
  "lena-miu-birthday-party-2026-11-22": [
    { tag: "#LENAMIUBDParty", url: "https://x.com/hashtag/LENAMIUBDParty?src=hashtag_click" }
  ],
  "dreamy-loy-krathong-2026-11-23": [
    { tag: "#DreamyFruitTeaXLenaMiu", url: "https://x.com/hashtag/DreamyFruitTeaXLenaMiu?src=hashtag_click" }
  ],
  "iconsiam-loy-krathong-2026-11-24": [
    { tag: "#LoyKrathongICONSIAMxLenaMiu", url: "https://x.com/hashtag/LoyKrathongICONSIAMxLenaMiu?src=hashtag_click" }
  ]
};

// 活动照片放到 dist/assets/media/events/，再在这里填写相对路径。
// 例如："flex-1045-2026-02-10": "./assets/media/events/flex-1045.jpg"
const MIU_EVENT_COVERS = {
  "lena-miu-wuhan-fansign-2026-11-14": "./assets/media/events/2026-11-14_wuhan-fansign.png",
  "ch3-calendar-signing-2026-11-17": "./assets/media/events/2026-11-17_calendar.jpg",
  "xiaomi-haus-2026-11-18": "./assets/media/events/2026-11-18_xiaomi.png",
  "longchamp-green-popup-2026-11-18": "./assets/media/events/2026-11-18_longchamp-02.png",
  "lena-miu-birthday-party-2026-11-22": "./assets/media/events/2026-11-22_birthday-party-02.png",
  "dreamy-loy-krathong-2026-11-23": "./assets/media/events/2026-11-23_dreamy.jpg",
  "iconsiam-loy-krathong-2026-11-24": "./assets/media/events/2026-11-24_iconsiam.jpg",
  "pls-love-promotion-2026-10-30": "./assets/media/events/2026-10-30_plslovefinalEP.jpeg",
  "eveandboy-underground-2026-10-26": "./assets/media/events/2026-10-26_eveandboy.jpeg",
  "lena-miu-taipei-fanmeeting-2026-10-23": "./assets/media/events/2026-10-23_taipei2ndfm.jpeg",
  "keb-dao-caltex-2026-10-19": "./assets/media/events/2026-10-19_CALTEXKEBDAO.jpeg",
  "y-entertain-awards-2026-09-03": "./assets/media/events/2026-09-03_YEntertainAwards.jpeg",
  "salisa-miu-launch-2026-09-02": "./assets/media/events/2026-09-02_salisa.jpeg",
  "pls-love-blessing-2026-09-09": "./assets/media/events/2026-09-09_plsloveqifu.jpeg",
  "pls-love-premiere-2026-09-11": "./assets/media/events/2026-09-11_ep1.jpeg",
  "fan-scene-tee-yod-2026-10-15": "./assets/media/events/2026-10-15_fanscene.jpeg",
  "onitsuka-tiger-popup-2026-10-15": "./assets/media/events/2026-10-15_onitsukatiger.jpeg",
  "pls-love-promotion-2026-10-14": "./assets/media/events/2026-10-14_dianming.JPG",
  "chanel-paris-fashion-week-2026-10-05": "./assets/media/events/2026-10-05_chanel.jpeg",
  "flex-1045-2026-10-02": "./assets/media/events/2026-10-02_flex.jpeg",
  "amr-de-saison-2026-09-30": "./assets/media/events/2026-09-29_AMR.jpeg",
  "snatch-launch-2026-09-24": "./assets/media/events/2026-09-24_snatch.jpeg",
  "head-shoulders-plus-2026-09-14": "./assets/media/events/2026-09-14_headandshoulders.jpeg",
  "central-beauty-awards-2026-08-27": "./assets/media/events/2026-08-27_centralbeauty.jpeg",
  "aura-no10-2026-08-28": "./assets/media/events/2026-08-28_aurano10.jpeg",
  "lena-miu-singapore-fanmeeting-2026-08-22": "./assets/media/events/2026-08-22_LenaMiu1stFMinSingapore.jpeg",
  "legacy-2026-08-13": "./assets/media/events/2026-08-13_legacyfasion.jpeg",
  "weibo-gala-2026-08-08": "./assets/media/events/2026-08-08_weibogala.jpeg",
  "vaseline-pro-derma-2026-08-07": "./assets/media/events/2026-08-07_vaseline.jpeg",
  "girls-cup-2026-08-01": "./assets/media/events/2026-08-01_girlscup.JPG",
  "aurabangkok-2026-07-18": "./assets/media/events/2026-07-18_AuraBangkokClinic.jpeg",
  "wear-your-safe-zone-2026-07-15": "./assets/media/events/2026-07-15_littlemiracle.jpeg",
  "bobbi-brown-2026-07-09": "./assets/media/events/2026-07-09_bobbobrown.jpeg",
};

// 封面图片原始发布链接。收到来源后按活动 id 逐条填写。
const MIU_EVENT_COVER_SOURCES = {
  "bobbi-brown-2026-07-09": "https://x.com/lenamiu_ch3/status/2075189721006047590?s=12",
  "wear-your-safe-zone-2026-07-15": "https://x.com/miunatsha_fans/status/2077367879226503636?s=12",
  "aurabangkok-2026-07-18": "https://x.com/lenamiu_ch3/status/2078495466296394224?s=12",
  "girls-cup-2026-08-01": "https://www.instagram.com/p/DbkrtT0iUEI/?evlk=MW5rZm1mOW5uajR5aQ==",
  "vaseline-pro-derma-2026-08-07": "https://x.com/lenamiu_ch3/status/2085757539967479933?s=12",
  "weibo-gala-2026-08-08": "https://x.com/lenamiu_ch3/status/2086025793206202795?s=12",
  "legacy-2026-08-13": "https://x.com/miunatsha_fans/status/2087866905222840324?s=12",
  "lena-miu-singapore-fanmeeting-2026-08-22": "https://x.com/vivivivianx_x/status/2091115583802941644?s=12",
  "central-beauty-awards-2026-08-27": "https://x.com/lenamiu_ch3/status/2092997643647770738?s=12",
  "aura-no10-2026-08-28": "https://x.com/miunatsha_fans/status/2093287820068815201?s=12",
  "salisa-miu-launch-2026-09-02": "https://www.instagram.com/p/Dc5vNElE58w",
  "y-entertain-awards-2026-09-03": "https://x.com/miunatsha_fans/status/2095467395574100154?s=12",
  "pls-love-blessing-2026-09-09": "https://x.com/weed_ent/status/2097535107288715742?s=12",
  "pls-love-premiere-2026-09-11": "https://x.com/weed_ent/status/2098357085134295062?s=12",
  "head-shoulders-plus-2026-09-14": "https://x.com/miunatsha_fans/status/2099429293545898178?s=12",
  "snatch-launch-2026-09-24": "https://x.com/lenamiu_ch3/status/2103081375763226786?s=12",
  "flex-1045-2026-10-02": "https://x.com/miunatsha_fans/status/2106004500016451668?s=12",
  "pls-love-promotion-2026-10-14": "https://x.com/miuhouse_th/status/2110536220715647163?s=12",
  "fan-scene-tee-yod-2026-10-15": "https://x.com/_09jannn/status/2110758388594536876?s=12",
  "onitsuka-tiger-popup-2026-10-15": "https://x.com/miunatsha_fans/status/2110665204124270855?s=12",
  "keb-dao-caltex-2026-10-19": "https://x.com/lenamiu_ch3/status/2112212176299823289?s=12",
  "lena-miu-taipei-fanmeeting-2026-10-23": "https://x.com/beefclenamiu/status/2113556577747923383?s=12",
  "eveandboy-underground-2026-10-26": "https://x.com/healjaient/status/2114658549465039271?s=12",
  "pls-love-promotion-2026-10-30": "https://x.com/gaschill/status/2116200692851589582?s=12",
  "lena-miu-wuhan-fansign-2026-11-14": "https://x.com/bears1ans/status/2121692621009768502?s=12",
  "ch3-calendar-signing-2026-11-17": "https://x.com/saowhyy_/status/2122952437573300593?s=12",
  "longchamp-green-popup-2026-11-18": "https://weibo.com/8404280456/RrXrLr1nc",
  "xiaomi-haus-2026-11-18": "https://weibo.com/8404280456/RrYYFnXHZ",
  "lena-miu-birthday-party-2026-11-22": "https://x.com/gaschill/status/2124467219317018694?s=12",
  "dreamy-loy-krathong-2026-11-23": "https://x.com/miunatsha_fans/status/2124828496212164792?s=12",
  "iconsiam-loy-krathong-2026-11-24": "https://x.com/iconsiam/status/2125161982668284151?s=12"
};

function miuSchedule(id, titleZh, titleEn, date, city, venue, time = "", condition = "") {
  const eventTime = time || "23:59:59";
  const isCompleted = new Date(`${date}T${eventTime.length === 5 ? `${eventTime}:00` : eventTime}+07:00`) < new Date();
  const timeZh = time ? `时间：${time}（当地时间）。` : "";
  const timeEn = time ? `Time: ${time} (local time). ` : "";
  const conditionZh = MIU_SCHEDULE_CONDITION_ZH[condition]
    ? `${MIU_SCHEDULE_CONDITION_ZH[condition]}。`
    : "";
  const conditionEn = MIU_SCHEDULE_CONDITION_EN[condition]
    ? `${MIU_SCHEDULE_CONDITION_EN[condition]}. `
    : "";

  return {
    id,
    titleZh,
    titleEn,
    date,
    time,
    city,
    venue,
    status: isCompleted ? "completed" : "upcoming",
    isDemo: false,
    officialOnly: false,
    sourceUrl: MIU_SCHEDULE_SOURCE,
    coverImage: MIU_EVENT_COVERS[id] || "",
    coverSourceUrl: MIU_EVENT_COVER_SOURCES[id] || "",
    trends: MIU_EVENT_TRENDS[id] || [],
    noteZh: `${timeZh}${conditionZh}根据 LenaMiu 行程页整理，具体信息以主办方或艺人官方公告为准。`,
    noteEn: `${timeEn}${conditionEn}Compiled from the LenaMiu schedule page; defer to official artist or organizer announcements.`
  };
}

window.MIU_ARCHIVE_DATA = {
  updatedAt: "2026-12-02",
  brandPartners: [
    {
      id: "cezanne",
      zh: "CEZANNE",
      en: "CEZANNE",
      coverImage: "./assets/media/brands/cezanne-cover.png",
      coverPosition: "center",
      roleZh: "品牌合作",
      roleEn: "Brand Collaboration",
      slogan: "FEEL LIKE หมิว",
      positioningZh: "CEZANNE Poreless Fix Powder · 轻盈柔焦，适配每天不同的妆容与状态",
      positioningEn: "CEZANNE Poreless Fix Powder · a lightweight, soft-focus finish for every look and every day",
      announcementZh: "CEZANNE 以 SWEET DAY、WORKING DAY、FREE DAY 三种日常妆容呈现产品特点，强调细腻柔焦、轻盈舒适与控油表现，并以“FEEL LIKE Miu”表达每天不同的自我风格。",
      announcementEn: "CEZANNE presents SWEET DAY, WORKING DAY and FREE DAY looks, highlighting a smooth soft-focus finish, lightweight comfort and oil control under the message “FEEL LIKE Miu.”",
      announcementImage: "./assets/media/brands/cezanne-announcement.png",
      officialUrl: "https://x.com/CezanneThailand"
    },
    {
      id: "purra",
      zh: "PURRA",
      en: "PURRA",
      coverImage: "./assets/media/brands/purra-cover.png",
      coverPosition: "center 22%",
      roleZh: "品牌大使",
      roleEn: "Brand Ambassador",
      since: "2026-10-15",
      slogan: "The Finest From Within",
      positioningZh: "Stylish Wellness · 从内而外的自然、自信与风格",
      positioningEn: "Stylish Wellness · authenticity, confidence and style from within",
      officialUrl: "https://x.com/purraofficial",
      campaigns: [
        {
          id: "purra-ambassador-2026",
          date: "2026-10-15",
          titleZh: "品牌大使官宣",
          titleEn: "Brand Ambassador Announcement",
          summaryZh: "PURRA 正式宣布 Miu Natsha 成为品牌大使，开启双方长期合作。",
          summaryEn: "PURRA officially welcomes Miu Natsha as Brand Ambassador, marking the start of their long-term partnership."
        },
        {
          id: "purra-first-serve-2026",
          date: "2026-10-29",
          titleZh: "PURRA THE FIRST SERVE",
          titleEn: "PURRA THE FIRST SERVE",
          summaryZh: "以网球、时尚与健康生活为核心的品牌活动，连接 Fashion、Lifestyle 与 Wellness。",
          summaryEn: "A tennis-led brand event connecting fashion, lifestyle and wellness."
        },
        {
          id: "purra-finest-within-2026",
          date: "2026-11-26",
          titleZh: "The Finest From Within",
          titleEn: "The Finest From Within",
          summaryZh: "以 Miu 的自然、自信与优雅诠释 PURRA 的长期品牌主张。",
          summaryEn: "PURRA's long-term brand story, embodied through Miu's authenticity, confidence and effortless elegance."
        }
      ]
    },
    { zh: "salisa", en: "salisa", coverImage: "" },
    { zh: "vaseline", en: "vaseline", coverImage: "" },
    { zh: "HandandShoulders", en: "HandandShoulders", coverImage: "" }
  ],
  artist: {
    name: "Miu Natsha",
    coverImage: "./assets/media/home_page.JPG",
    thaiName: "หมิว ณัชชา",
    fullName: "Natsha Taechamongkalapiwat",
    birthday: "2001-11-25",
    height: "170 cm",
    blood: "A",
    mbti: "ENFJ",
    introZh: "欢迎来到咪乌的世界",
    introEn: "Welcome to Miu's world",
    socials: [
      { label: "Weibo", handle: "@MiuNatsha", url: "https://weibo.com/n/MiuNatsha" },
      { label: "Instagram", handle: "@mmiunatshaa", url: "https://instagram.com/mmiunatshaa" },
      { label: "X", handle: "@miunatshaa", url: "https://twitter.com/miunatshaa" },
      { label: "TikTok", handle: "@miunatsha", url: "https://tiktok.com/@miunatsha" },
      { label: "YouTube", handle: "@MIUNATSHAA", url: "https://youtube.com/@MIUNATSHAA" }
    ]
  },
  events: [
    miuSchedule("flex-1045-2026-02-10", "Flex 104.5 FM 节目", "Flex 104.5 FM", "2026-02-10", "Bangkok", "Lido Connect, Siam Square", "19:00", "open-no-follow"),
    miuSchedule("midsummer-dream-fansign-2026-06-20", "LenaMiu Midsummer Dream 广东签售会", "LenaMiu Midsummer Dream FanSign in Guangdong", "2026-06-20", "Guangdong, China", "待确认", "18:00", "closed"),
    miuSchedule("bobbi-brown-2026-07-09", "Bobbi Brown Vitamin Enriched Face Base 活动", "Bobbi Brown Vitamin Enriched Face Base", "2026-07-09", "Thailand", "Hall of Fame, M Floor, Siam Paragon", "18:30", "open"),
    miuSchedule("wear-your-safe-zone-2026-07-15", "WEAR YOUR SAFE ZONE 活动", "WEAR YOUR SAFE ZONE", "2026-07-15", "待公布", "待公布", "16:00", "closed"),
    miuSchedule("aurabangkok-2026-07-18", "AuraBangkok 见面会", "Lena-Miu Meet & Greet", "2026-07-18", "Bangkok", "One Bangkok, Parade Square, G Floor", "", "open-no-follow"),
    miuSchedule("girls-cup-2026-08-01", "Girls Cup presented by มาม่า", "Girls Cup Presented by มาม่า", "2026-08-01", "Thailand", "BITEC Live", "", "closed"),
    miuSchedule("vaseline-pro-derma-2026-08-07", "Vaseline Pro Derma Glycoxome Pop-Up Lab", "Vaseline Pro Derma Glycoxome Pop-Up Lab", "2026-08-07", "Thailand", "Sphere Gallery 1, M Floor, EMSPHERE", "19:00", "open-no-follow"),
    miuSchedule("weibo-gala-2026-08-08", "Weibo Gala 2026", "Weibo Gala 2026", "2026-08-08", "Bangkok, Thailand", "Paragon Hall, 5th Floor, Siam Paragon", "", "closed"),
    miuSchedule("legacy-2026-08-13", "LEGACY 活动", "LEGACY", "2026-08-13", "Thailand", "Charoen Nakhon Hall & Thara Hall, M Floor, ICONSIAM", "17:00", "open-no-follow"),
    miuSchedule("lena-miu-singapore-fanmeeting-2026-08-22", "LenaMiu 新加坡首次粉丝见面会", "LenaMiu 1st Fan Meeting in Singapore", "2026-08-22", "Singapore", "Capitol Theatre", "16:00", "closed"),
    miuSchedule("central-beauty-awards-2026-08-27", "CENTRAL BEAUTY AWARDS 2026", "CENTRAL BEAUTY AWARDS 2026", "2026-08-27", "Thailand", "G Floor, Central Chidlom", "17:30", "open-no-follow"),
    miuSchedule("aura-no10-2026-08-28", "Aura No.10 活动", "Aura No.10 Event", "2026-08-28", "Thailand", "Central Post Office Bang Rak", "", "open-no-follow"),
    miuSchedule("salisa-miu-launch-2026-09-02", "SALISA × Miu Natsha 系列发布", "SALISA × Miu Natsha Collection Launch", "2026-09-02", "待公布", "待公布", "", "closed"),
    miuSchedule("y-entertain-awards-2026-09-03", "Y Entertain Awards 2026", "Y Entertain Awards 2026", "2026-09-03", "Thailand", "TRUE ICON HALL, 7F ICONSIAM", "16:00", "open-no-follow"),
    miuSchedule("pls-love-blessing-2026-09-09", "《PLS Love รักได้ไหม》开机祈福仪式", "PLS Love รักได้ไหม Blessing Ceremony", "2026-09-09", "Thailand", "Channel 3 Nong Khaem", "10:39", "open-no-follow"),
    miuSchedule("pls-love-premiere-2026-09-11", "《PLS Love รักได้ไหม》首映之夜", "PLS Love Premiere Night with LenaMiu", "2026-09-11", "Thailand", "Cinema 13, Major Cineplex Ratchayothin", "", "closed"),
    miuSchedule("head-shoulders-plus-2026-09-14", "Head & Shoulders Plus 活动", "Head & Shoulders Plus Event", "2026-09-14", "Thailand", "Eden 1, 1F CentralWorld", "15:30", "open-no-follow"),
    miuSchedule("snatch-launch-2026-09-24", "Snatch The New Standard 发布活动", "Snatch The New Standard Launch Event", "2026-09-24", "Thailand", "The Corner House", "18:00", "open-no-follow"),
    miuSchedule("amr-de-saison-2026-09-30", "ÁMR DE SAÍSON 快闪活动", "ÁMR DE SAÍSON Pop-up at Lane Crawford", "2026-09-30", "Hong Kong", "Lane Crawford, Canton Road", "15:00", "open-no-follow"),
    miuSchedule("flex-1045-2026-10-02", "Flex 104.5 FM 节目", "Flex 104.5 FM", "2026-10-02", "Thailand", "Lido Connect, Siam Square", "19:00", "open-no-follow"),
    miuSchedule("chanel-paris-fashion-week-2026-10-05", "CHANEL 巴黎时装周活动", "CHANEL Paris Fashion Week", "2026-10-05", "Paris, France", "待公布", "19:00", "open-no-follow"),
    miuSchedule("pls-love-promotion-2026-10-14", "《PLS Love รักได้ไหม》宣传活动", "PLS Love Promotion", "2026-10-14", "Thailand", "Maleenont Tower", "", "open-no-follow"),
    miuSchedule("onitsuka-tiger-popup-2026-10-15", "Onitsuka Tiger YELLOW CONCEPT 快闪店开幕", "Onitsuka Tiger YELLOW CONCEPT Pop-up Store Opening", "2026-10-15", "Thailand", "G Floor, Central Embassy", "13:00", "open-no-follow"),
    miuSchedule("fan-scene-tee-yod-2026-10-15", "Fan Scene Tee Yod 活动", "Fan Scene Tee Yod Event", "2026-10-15", "Thailand", "Siam Pavalai, Paragon Cineplex", "17:00", "closed"),
    miuSchedule("keb-dao-caltex-2026-10-19", "KEB DAO by CALTEX 盛大开幕", "KEB DAO by CALTEX Grand Opening", "2026-10-19", "Thailand", "Glass Elevator Plaza, CentralWorld", "18:00", "open-no-follow"),
    miuSchedule("lena-miu-taipei-fanmeeting-2026-10-23", "LenaMiu 台北粉丝见面会", "LenaMiu Love Meets You Fan Meeting in Taipei", "2026-10-23", "Taipei, Taiwan", "待公布", "16:30", "closed"),
    miuSchedule("eveandboy-underground-2026-10-26", "EVEANDBOY THE NEW UNDERGROUND 活动", "EVEANDBOY THE NEW UNDERGROUND", "2026-10-26", "Thailand", "BTS Plaza, Siam Square One", "", "open-no-follow"),
    miuSchedule("pls-love-promotion-2026-10-30", "《PLS Love รักได้ไหม》终映会", "PLS Love Promotion", "2026-10-30", "Thailand", "Maleenont Tower", "", "open-no-follow"),
    miuSchedule("lena-miu-wuhan-fansign-2026-11-14", "LenaMiu 武汉签售会", "LenaMiu Fan Signing Event in Wuhan", "2026-11-14", "Wuhan, China", "待公布", "", "closed"),
    miuSchedule("ch3-calendar-signing-2026-11-17", "Channel 3 2027 台历签售活动", "Channel 3 Calendar 2027 Signing Event", "2026-11-17", "Thailand", "Maleenont Tower Side Plaza", "16:00", "open-no-follow"),
    miuSchedule("longchamp-green-popup-2026-11-18", "LONGCHAMP GREEN POP-UP 活动", "LONGCHAMP GREEN POP-UP", "2026-11-18", "Thailand", "Fashion Hall, Siam Paragon", "14:00", "open-no-follow"),
    miuSchedule("xiaomi-haus-2026-11-18", "Xiaomi HAUS 活动", "Xiaomi HAUS", "2026-11-18", "Thailand", "EM Gallery, M Floor, EMSPHERE", "18:30", "open-no-follow"),
    miuSchedule("lena-miu-birthday-party-2026-11-22", "Lena & Miu Girls Night Out 生日派对", "Lena & Miu Girls Night Out Birthday Party", "2026-11-22", "Thailand", "Union Hall, Union Mall", "", "closed"),
    miuSchedule("dreamy-loy-krathong-2026-11-23", "DREAMY LOY KRATHONG WITH LENA MIU 水灯节活动", "DREAMY LOY KRATHONG WITH LENA MIU", "2026-11-23", "Thailand", "待公布", "", "closed"),
    miuSchedule("iconsiam-loy-krathong-2026-11-24", "ICONSIAM THAICONIC LOY KRATHONG 2026", "ICONSIAM THAICONIC LOY KRATHONG 2026", "2026-11-24", "Thailand", "River Park, ICONSIAM", "18:00", "open-no-follow"),
    miuSchedule("vananava-splash-of-love-2026-12-12", "Lena-Miu × VANANAVA Splash of Love Mission", "Lena-Miu × VANANAVA Splash of Love Mission", "2026-12-12", "Thailand", "待公布", "", "closed"),
    miuSchedule("black-magic-coven-2026-12-15", "LenaMiu × Black Magic The Coven Has Chosen", "LenaMiu × Black Magic The Coven Has Chosen", "2026-12-15", "Thailand", "待公布", "", "closed"),
    miuSchedule("lena-miu-hong-kong-fanmeeting-2026-12-19", "LENAMIU 香港首次粉丝见面会（12月19–20日）", "LENAMIU 1st Fan Meeting in Hong Kong (Dec 19–20)", "2026-12-19", "Hong Kong", "待公布", "", "closed"),
    miuSchedule("lena-miu-tokyo-2026-12-26", "A FIRST SPECIAL MOMENT IN TOKYO WITH LENA & MIU", "A FIRST SPECIAL MOMENT IN TOKYO WITH LENA & MIU", "2026-12-26", "Tokyo, Japan", "待公布", "", "closed"),
    miuSchedule("saming-thi-soeng-sang-gala-2026-12-28", "《สมิงที่เสิงสาง》电影首映礼", "สมิงที่เสิงสาง Movie Gala Premiere", "2026-12-28", "Thailand", "Major Avenue Ratchayothin Event Plaza", "17:00", "open-no-follow"),
    miuSchedule("amazing-thailand-countdown-2027", "Amazing Thailand Countdown 2027", "Amazing Thailand Countdown 2027", "2026-12-31", "Thailand", "River Park, ICONSIAM", "18:30", "open-no-follow")
  ],
  materials: [
    {
      id: "purra-brand-ambassador-2026-10-15",
      titleZh: "Miu Natsha 成为 PURRA 品牌大使",
      titleEn: "Miu Natsha Named PURRA Brand Ambassador",
      date: "2026-10-15",
      type: "link",
      category: "brands",
      brandZh: "PURRA",
      brandEn: "PURRA",
      campaignId: "purra-ambassador-2026",
      eventId: "",
      summaryZh: "An exceptional presence. A reflection of The Finest From Within. 精确单帖链接待补。",
      summaryEn: "An exceptional presence. A reflection of The Finest From Within. Exact post URL to be added.",
      tags: ["PurraxMiuNatsha", "PurraMineralWater", "BrandAmbassador"],
      sourceUrl: "https://x.com/purraofficial",
      linkZh: "前往 PURRA 官方账号",
      linkEn: "Open PURRA Official",
      src: ""
    },
    {
      id: "purra-first-serve-2026-10-29",
      titleZh: "PURRA THE FIRST SERVE 品牌活动",
      titleEn: "PURRA THE FIRST SERVE Brand Event",
      date: "2026-10-29",
      type: "link",
      category: "brands",
      brandZh: "PURRA",
      brandEn: "PURRA",
      campaignId: "purra-first-serve-2026",
      eventId: "",
      summaryZh: "网球体验、自然晚宴与夜间活动共同呈现 Stylish Wellness 概念。精确单帖链接待补。",
      summaryEn: "Tennis, an outdoor dinner and evening programming bring the Stylish Wellness concept to life. Exact post URL to be added.",
      tags: ["PurraTheFirstServe", "PurraRacquetClub", "StylishWellness"],
      sourceUrl: "https://x.com/purraofficial",
      linkZh: "前往 PURRA 官方账号",
      linkEn: "Open PURRA Official",
      src: ""
    },
    {
      id: "purra-finest-from-within-2026-11-26",
      titleZh: "Purra, The Finest From Within",
      titleEn: "Purra, The Finest From Within",
      date: "2026-11-26",
      type: "link",
      category: "brands",
      brandZh: "PURRA",
      brandEn: "PURRA",
      campaignId: "purra-finest-within-2026",
      eventId: "",
      summaryZh: "由 Miu Natsha 演绎内在光芒、自然优雅与真实自我的品牌主视觉。",
      summaryEn: "Miu Natsha embodies inner brilliance, effortless elegance and authenticity in PURRA's hero campaign.",
      tags: ["TheFinestFromWithin", "PurraxMiuNatsha", "MiuNatsha"],
      sourceUrl: "https://x.com/PurraOfficial/status/2125788544119845162",
      linkZh: "查看官方发布",
      linkEn: "Open official post",
      src: ""
    },
    {
      id: "sample-video",
      titleZh: "活动现场视频 · 示例",
      titleEn: "Event Video · Sample",
      date: "2026-09-18",
      type: "video",
      category: "brands",
      brandZh: "其他品牌",
      brandEn: "Other Brands",
      eventId: "",
      summaryZh: "视频可直接放在本站，同时保留原发布页面链接。替换 src 后即可播放。",
      summaryEn: "Videos can be hosted locally while retaining the original post URL. Replace src to enable playback.",
      tags: ["品牌活动", "现场", "视频"],
      sourceUrl: "https://twitter.com/miunatshaa",
      src: "",
      poster: ""
    },
    {
      id: "sample-gallery",
      titleZh: "活动高清图集 · 示例",
      titleEn: "Event Photo Set · Sample",
      date: "2026-09-18",
      type: "image",
      category: "albums",
      eventId: "",
      summaryZh: "同一行程下可以放入多条图片、视频、文字和链接物料。",
      summaryEn: "An event folder can contain multiple photo, video, text and link entries.",
      tags: ["图集", "高清", "原始链接"],
      sourceUrl: "https://instagram.com/mmiunatshaa",
      src: ""
    },
    {
      id: "sample-interview",
      titleZh: "媒体采访整理 · 示例",
      titleEn: "Media Interview · Sample",
      date: "2026-08-28",
      type: "text",
      category: "news",
      eventId: "",
      summaryZh: "可以整理采访摘要、发布日期和原文链接，避免复制整篇受版权保护的内容。",
      summaryEn: "Archive a short summary, publication date and original URL without reproducing copyrighted articles.",
      tags: ["采访", "媒体", "文字"],
      sourceUrl: "https://weibo.com/n/MiuNatsha",
      src: ""
    },
    {
      id: "sample-show",
      titleZh: "节目片段与播出信息 · 示例",
      titleEn: "Show Clip & Airing Info · Sample",
      date: "2026-07-12",
      type: "link",
      category: "shows",
      eventId: "",
      summaryZh: "适合收录综艺、访谈、直播回放与官方观看地址。",
      summaryEn: "For variety shows, interviews, livestream replays and official viewing links.",
      tags: ["节目", "回放", "链接"],
      sourceUrl: "https://youtube.com/@MIUNATSHAA",
      src: ""
    },
    {
      id: "sample-work",
      titleZh: "影视作品条目 · 示例",
      titleEn: "Screen Work · Sample",
      date: "2026-06-01",
      type: "image",
      category: "works",
      eventId: "",
      summaryZh: "作品条目可记录角色、上线平台、播出年份和官方观看入口。",
      summaryEn: "A work entry may include role, platform, release year and official viewing link.",
      tags: ["作品", "角色", "剧集"],
      sourceUrl: "https://lenamiu.com/en/showcase",
      src: ""
    },
    {
      id: "sample-merch",
      titleZh: "官方周边信息 · 示例",
      titleEn: "Official Merchandise · Sample",
      date: "2026-05-20",
      type: "link",
      category: "merch",
      eventId: "",
      summaryZh: "本站只记录官方周边信息和购买来源，不直接提供交易功能。",
      summaryEn: "This archive only lists official merchandise and purchase sources; it does not process sales.",
      tags: ["周边", "官方", "购买链接"],
      sourceUrl: "https://instagram.com/mmiunatshaa",
      src: ""
    }
  ],
  upcoming: [
    { type: "OFFICIAL EVENT", date: "2026.12", titleZh: "待确认的新行程", titleEn: "New Schedule Awaiting Confirmation", noteZh: "确认公开信息后再展示具体时间与地点。", noteEn: "Publish exact time and location after the details are confirmed." },
    { type: "NEW WORK", date: "TBA", titleZh: "待公布的新作品", titleEn: "Upcoming Work To Be Announced", noteZh: "可补充角色、平台与首播日期。", noteEn: "Add role, platform and premiere date when announced." }
  ],
  hashtags: ["#MiuNatsha", "#มิ้วณัชชา", "#MIUARCHIVE", "#MiuNatshaUpdates"]
};
