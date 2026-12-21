/*
 * MIU ARCHIVE 内容数据
 * 本文件只维护行程列表、活动封面/来源/趋势标签。
 * 每个活动的物料单独放在 schedule/<eventId>.js，构建时自动汇总。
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
  ],
  "vananava-splash-of-love-2026-12-12": [
    { tag: "#LENAMIUxVANANAVA", url: "https://x.com/hashtag/LENAMIUxVANANAVA?src=hashtag_click" }
  ],
  "black-magic-coven-2026-12-15": [
    { tag: "#LenaMiuxTheCovenHasChosen", url: "https://x.com/hashtag/LenaMiuxTheCovenHasChosen?src=hashtag_click" }
  ],
  "lena-miu-hong-kong-fanmeeting-day1-2026-12-19": [
    { tag: "#LenaMiuFanMeetinginHKD1", url: "https://x.com/hashtag/LenaMiuFanMeetinginHKD1?src=hashtag_click" }
  ],
  "lena-miu-hong-kong-fanmeeting-day2-2026-12-20": [
    { tag: "#LenaMiuFanMeetinginHKD2", url: "https://x.com/hashtag/LenaMiuFanMeetinginHKD2?src=hashtag_click" }
  ]
};

// 活动封面先通过 npm run media:build 生成 WebP，再在这里填写无扩展名的媒体 key。
const MIU_EVENT_COVER_KEYS = {
  "black-magic-coven-2026-12-15": "events/2026-12-15_blackmagic-coven/blackmagic-coven-black-square-neck-top-dinner-table-purple-light",
  "lena-miu-hong-kong-fanmeeting-day2-2026-12-20": "events/2026-12-20_hongkong-fm-day2/hongkong-fanmeeting-day2-red-one-shoulder-ruched-dress-holding-microphone",
  "lena-miu-hong-kong-fanmeeting-day1-2026-12-19": "events/2026-12-19_hongkong-fm-day1/hongkong-fanmeeting-day1-black-velvet-puff-sleeve-sequin-skirt-arms-crossed",
  "vananava-splash-of-love-2026-12-12": "events/2026-12-12_vananava/vananava-splash-of-love-white-floral-dress-pearl-necklace-smiling",
  "lena-miu-wuhan-fansign-2026-11-14": "events/2026-11-14_wuhan-fansign/2026-11-14_wuhan-fansign",
  "ch3-calendar-signing-2026-11-17": "events/2026-11-17_calendar/2026-11-17_calendar",
  "xiaomi-haus-2026-11-18": "events/2026-11-18_xiaomi/2026-11-18_xiaomi",
  "longchamp-green-popup-2026-11-18": "events/2026-11-18_longchamp-02/2026-11-18_longchamp-02",
  "lena-miu-birthday-party-2026-11-22": "events/2026-11-22_birthday-party-02/2026-11-22_birthday-party-02",
  "dreamy-loy-krathong-2026-11-23": "events/2026-11-23_dreamy/2026-11-23_dreamy",
  "iconsiam-loy-krathong-2026-11-24": "events/2026-11-24_iconsiam/2026-11-24_iconsiam",
  "pls-love-promotion-2026-10-30": "events/2026-10-30_plslovefinalEP/2026-10-30_plslovefinalEP",
  "purra-first-serve-2026-10-29": "events/2026-10-29_purra-first-serve/purra-first-serve-silver-halter-gown-logo-wall-portrait",
  "eveandboy-underground-2026-10-26": "events/2026-10-26_eveandboy/2026-10-26_eveandboy",
  "lena-miu-taipei-fanmeeting-2026-10-23": "events/2026-10-23_taipei2ndfm/2026-10-23_taipei2ndfm",
  "keb-dao-caltex-2026-10-19": "events/2026-10-19_CALTEXKEBDAO/2026-10-19_CALTEXKEBDAO",
  "y-entertain-awards-2026-09-03": "events/2026-09-03_YEntertainAwards/2026-09-03_YEntertainAwards",
  "salisa-miu-launch-2026-09-04": "events/2026-09-04_salisa/2026-09-04_salisa",
  "pls-love-blessing-2026-09-09": "events/2026-09-09_plsloveqifu/2026-09-09_plsloveqifu",
  "pls-love-premiere-2026-09-11": "events/2026-09-11_ep1/2026-09-11_ep1",
  "fan-scene-tee-yod-2026-10-15": "events/2026-10-15_fanscene/2026-10-15_fanscene",
  "onitsuka-tiger-popup-2026-10-15": "events/2026-10-15_onitsukatiger/2026-10-15_onitsukatiger",
  "chanel-paris-fashion-week-2026-10-05": "events/2026-10-05_chanel/2026-10-05_chanel",
  "flex-1045-2026-10-02": "events/2026-10-02_flex/2026-10-02_flex",
  "amr-de-saison-2026-09-30": "events/2026-09-29_AMR/2026-09-29_AMR",
  "snatch-launch-2026-09-24": "events/2026-09-24_snatch/2026-09-24_snatch",
  "head-shoulders-plus-2026-09-14": "events/2026-09-14_headandshoulders/2026-09-14_headandshoulders",
  "central-beauty-awards-2026-08-27": "events/2026-08-27_centralbeauty/2026-08-27_centralbeauty",
  "aura-no10-2026-08-28": "events/2026-08-28_aurano10/2026-08-28_aurano10",
  "lena-miu-singapore-fanmeeting-2026-08-22": "events/2026-08-22_LenaMiu1stFMinSingapore/2026-08-22_LenaMiu1stFMinSingapore",
  "legacy-2026-08-13": "events/2026-08-13_legacyfasion/2026-08-13_legacyfasion",
  "weibo-gala-2026-08-08": "events/2026-08-08_weibogala/2026-08-08_weibogala",
  "vaseline-pro-derma-2026-08-07": "events/2026-08-07_vaseline/2026-08-07_vaseline",
  "girls-cup-2026-08-01": "events/2026-08-01_girlscup/2026-08-01_girlscup",
  "aurabangkok-2026-07-18": "events/2026-07-18_AuraBangkokClinic/2026-07-18_AuraBangkokClinic",
  "wear-your-safe-zone-2026-07-15": "events/2026-07-15_littlemiracle/2026-07-15_littlemiracle",
  "bobbi-brown-2026-07-09": "events/2026-07-09_bobbobrown/2026-07-09_bobbobrown",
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
  "salisa-miu-launch-2026-09-04": "https://www.instagram.com/p/Dc5vNElE58w",
  "y-entertain-awards-2026-09-03": "https://x.com/miunatsha_fans/status/2095467395574100154?s=12",
  "pls-love-blessing-2026-09-09": "https://x.com/weed_ent/status/2097535107288715742?s=12",
  "pls-love-premiere-2026-09-11": "https://x.com/weed_ent/status/2098357085134295062?s=12",
  "head-shoulders-plus-2026-09-14": "https://x.com/miunatsha_fans/status/2099429293545898178?s=12",
  "snatch-launch-2026-09-24": "https://x.com/lenamiu_ch3/status/2103081375763226786?s=12",
  "flex-1045-2026-10-02": "https://x.com/miunatsha_fans/status/2106004500016451668?s=12",
  "fan-scene-tee-yod-2026-10-15": "https://x.com/_09jannn/status/2110758388594536876?s=12",
  "onitsuka-tiger-popup-2026-10-15": "https://x.com/miunatsha_fans/status/2110665204124270855?s=12",
  "keb-dao-caltex-2026-10-19": "https://x.com/lenamiu_ch3/status/2112212176299823289?s=12",
  "lena-miu-taipei-fanmeeting-2026-10-23": "https://x.com/beefclenamiu/status/2113556577747923383?s=12",
  "eveandboy-underground-2026-10-26": "https://x.com/healjaient/status/2114658549465039271?s=12",
  "pls-love-promotion-2026-10-30": "https://x.com/gaschill/status/2116200692851589582?s=12",
  "purra-first-serve-2026-10-29": "https://www.instagram.com/p/DfjhxOSgUGI",
  "lena-miu-wuhan-fansign-2026-11-14": "https://x.com/bears1ans/status/2121692621009768502?s=12",
  "ch3-calendar-signing-2026-11-17": "https://x.com/saowhyy_/status/2122952437573300593?s=12",
  "longchamp-green-popup-2026-11-18": "https://weibo.com/8404280456/RrXrLr1nc",
  "xiaomi-haus-2026-11-18": "https://weibo.com/8404280456/RrYYFnXHZ",
  "lena-miu-birthday-party-2026-11-22": "https://x.com/gaschill/status/2124467219317018694?s=12",
  "dreamy-loy-krathong-2026-11-23": "https://x.com/miunatsha_fans/status/2124828496212164792?s=12",
  "iconsiam-loy-krathong-2026-11-24": "https://x.com/iconsiam/status/2125161982668284151?s=12",
  "vananava-splash-of-love-2026-12-12": "https://x.com/Kauw_Brotchen/status/2131766038245384508?s=12",
  "lena-miu-hong-kong-fanmeeting-day1-2026-12-19": "https://x.com/Timeless_ver/status/2134302381282341127?s=12",
  "lena-miu-hong-kong-fanmeeting-day2-2026-12-20": "https://weibo.com/8312724583/5378237313056834",
  "black-magic-coven-2026-12-15": "https://x.com/ggamm91/status/2133030900799836487?s=12"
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
    coverMediaKey: MIU_EVENT_COVER_KEYS[id] || "",
    coverSourceUrl: MIU_EVENT_COVER_SOURCES[id] || "",
    trends: MIU_EVENT_TRENDS[id] || [],
    noteZh: `${timeZh}${conditionZh}根据 LenaMiu 行程页整理，具体信息以主办方或艺人官方公告为准。`,
    noteEn: `${timeEn}${conditionEn}Compiled from the LenaMiu schedule page; defer to official artist or organizer announcements.`
  };
}

/* 行程页。各活动物料见 schedule/<eventId>.js，本文件不再混合存放物料。 */
window.MIU_ARCHIVE_CONTENT.pages.schedule = {
  events: [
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
    miuSchedule("salisa-miu-launch-2026-09-04", "SALISA × Miu Natsha 系列发布", "SALISA × Miu Natsha Collection Launch", "2026-09-04", "待公布", "待公布", "", "closed"),
    miuSchedule("y-entertain-awards-2026-09-03", "Y Entertain Awards 2026", "Y Entertain Awards 2026", "2026-09-03", "Thailand", "TRUE ICON HALL, 7F ICONSIAM", "16:00", "open-no-follow"),
    miuSchedule("pls-love-blessing-2026-09-09", "《PLS Love รักได้ไหม》开机祈福仪式", "PLS Love รักได้ไหม Blessing Ceremony", "2026-09-09", "Thailand", "Channel 3 Nong Khaem", "10:39", "open-no-follow"),
    miuSchedule("pls-love-premiere-2026-09-11", "《PLS Love รักได้ไหม》首映之夜", "PLS Love Premiere Night with LenaMiu", "2026-09-11", "Thailand", "Cinema 13, Major Cineplex Ratchayothin", "", "closed"),
    miuSchedule("head-shoulders-plus-2026-09-14", "Head & Shoulders Plus 活动", "Head & Shoulders Plus Event", "2026-09-14", "Thailand", "Eden 1, 1F CentralWorld", "15:30", "open-no-follow"),
    miuSchedule("snatch-launch-2026-09-24", "Snatch The New Standard 发布活动", "Snatch The New Standard Launch Event", "2026-09-24", "Thailand", "The Corner House", "18:00", "open-no-follow"),
    miuSchedule("amr-de-saison-2026-09-30", "ÁMR DE SAÍSON 快闪活动", "ÁMR DE SAÍSON Pop-up at Lane Crawford", "2026-09-30", "Hong Kong", "Lane Crawford, Canton Road", "15:00", "open-no-follow"),
    miuSchedule("flex-1045-2026-10-02", "Flex 104.5 FM 节目", "Flex 104.5 FM", "2026-10-02", "Thailand", "Lido Connect, Siam Square", "19:00", "open-no-follow"),
    miuSchedule("chanel-paris-fashion-week-2026-10-05", "CHANEL 巴黎时装周活动", "CHANEL Paris Fashion Week", "2026-10-05", "Paris, France", "待公布", "19:00", "open-no-follow"),
    miuSchedule("onitsuka-tiger-popup-2026-10-15", "Onitsuka Tiger YELLOW CONCEPT 快闪店开幕", "Onitsuka Tiger YELLOW CONCEPT Pop-up Store Opening", "2026-10-15", "Thailand", "G Floor, Central Embassy", "13:00", "open-no-follow"),
    miuSchedule("fan-scene-tee-yod-2026-10-15", "Fan Scene Tee Yod 活动", "Fan Scene Tee Yod Event", "2026-10-15", "Thailand", "Siam Pavalai, Paragon Cineplex", "17:00", "closed"),
    miuSchedule("keb-dao-caltex-2026-10-19", "KEB DAO by CALTEX 盛大开幕", "KEB DAO by CALTEX Grand Opening", "2026-10-19", "Thailand", "Glass Elevator Plaza, CentralWorld", "18:00", "open-no-follow"),
    miuSchedule("lena-miu-taipei-fanmeeting-2026-10-23", "LenaMiu 台北粉丝见面会", "LenaMiu Love Meets You Fan Meeting in Taipei", "2026-10-23", "Taipei", "待公布", "16:30", "closed"),
    miuSchedule("eveandboy-underground-2026-10-26", "EVEANDBOY THE NEW UNDERGROUND 活动", "EVEANDBOY THE NEW UNDERGROUND", "2026-10-26", "Thailand", "BTS Plaza, Siam Square One", "", "open-no-follow"),
    miuSchedule("purra-first-serve-2026-10-29", "PURRA THE FIRST SERVE 活动", "PURRA THE FIRST SERVE", "2026-10-29", "待公布", "待公布", "", ""),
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
    miuSchedule("lena-miu-hong-kong-fanmeeting-day1-2026-12-19", "LENAMIU 香港首次粉丝见面会 Day 1", "LENAMIU 1st Fan Meeting in Hong Kong Day 1", "2026-12-19", "Hong Kong", "待公布", "", "closed"),
    miuSchedule("lena-miu-hong-kong-fanmeeting-day2-2026-12-20", "LENAMIU 香港首次粉丝见面会 Day 2", "LENAMIU 1st Fan Meeting in Hong Kong Day 2", "2026-12-20", "Hong Kong", "待公布", "", "closed"),
    miuSchedule("build-your-healthy-shape-2026-12-23", "BUILD YOUR HEALTHY SHAPE 活动", "BUILD YOUR HEALTHY SHAPE", "2026-12-23", "Thailand", "待公布", "", "closed"),
    miuSchedule("lena-miu-tokyo-2026-12-26", "A FIRST SPECIAL MOMENT IN TOKYO WITH LENA & MIU", "A FIRST SPECIAL MOMENT IN TOKYO WITH LENA & MIU", "2026-12-26", "Tokyo, Japan", "待公布", "", "closed"),
    miuSchedule("saming-thi-soeng-sang-gala-2026-12-28", "《สมิงที่เสิงสาง》电影首映礼", "สมิงที่เสิงสาง Movie Gala Premiere", "2026-12-28", "Thailand", "Major Avenue Ratchayothin Event Plaza", "17:00", "open-no-follow"),
    miuSchedule("amazing-thailand-countdown-2027", "Amazing Thailand Countdown 2027", "Amazing Thailand Countdown 2027", "2026-12-31", "Thailand", "River Park, ICONSIAM", "18:30", "open-no-follow")
  ]
};
