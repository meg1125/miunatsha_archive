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
  "gala-teeyod3-x-lenamiu-2025-09-25": [{ tag: "#ธี่หยด3xลีน่าหมิว", url: "https://x.com/hashtag/%E0%B8%98%E0%B8%B5%E0%B9%88%E0%B8%AB%E0%B8%A2%E0%B8%943x%E0%B8%A5%E0%B8%B5%E0%B8%99%E0%B9%88%E0%B8%B2%E0%B8%AB%E0%B8%A1%E0%B8%B4%E0%B8%A7" }],
  "chinese-costume-exhibition-2026-01-14": [{ tag: "ชุดไทยพระราชนิยมXลีน่าหมิว", url: "https://x.com/hashtag/%E0%B8%8A%E0%B8%B8%E0%B8%94%E0%B9%84%E0%B8%97%E0%B8%A2%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%99%E0%B8%B4%E0%B8%A2%E0%B8%A1X%E0%B8%A5%E0%B8%B5%E0%B8%99%E0%B9%88%E0%B8%B2%E0%B8%AB%E0%B8%A1%E0%B8%B4%E0%B8%A7?src=hashtag_click" }],
  "lena-miu-born-to-shine-fanmeeting-2026-02-01": [{ tag: "#LENAMIUBorn2Shine", url: "https://x.com/hashtag/LENAMIUBorn2Shine?src=hashtag_click" }],
  "chanel-coco-crush-popup-2026-02-03": [{ tag: "#CHANELxLenaMiu", url: "https://x.com/hashtag/CHANELxLenaMiu?src=hashtag_click" }],
  "beautrium-house-of-perfume-2026-02-14": [{ tag: "#BTHOPxLENAMIU", url: "https://x.com/hashtag/BTHOPxLENAMIU?src=hashtag_click" }, { tag: "#BEAUTRIUMHouseofPerfume2026", url: "https://x.com/hashtag/BEAUTRIUMHouseofPerfume2026?src=hashtag_click" }],
  "makro-lucky-fans-cny-2026-02-25": [{ tag: "#makroCNY2026xLenaMiu", url: "https://x.com/hashtag/makroCNY2026xLenaMiu?src=hashtag_click" }],
  "chanel-fall-winter-2026-03-09": [{ tag: "#CHANELFW26xLenaMiu", url: "https://x.com/hashtag/CHANELFW26xLenaMiu?src=hashtag_click" }],
  "lena-miu-1st-fanmeeting-taipei-2026-03-14": [{ tag: "#LenaMiu1stFMinTaipei", url: "https://x.com/hashtag/LenaMiu1stFMinTaipei?src=hashtag_click" }],
  "lena-miu-1st-fanmeeting-macau-2026-03-21": [{ tag: "#LenaMiu1stFMinMacau", url: "https://x.com/hashtag/LenaMiu1stFMinMacau?src=hashtag_click" }],
  "vaseline-gluta-hya-2026-03-29": [{ tag: "#VaselinexLenaMiu", url: "https://x.com/hashtag/VaselinexLenaMiu?src=hashtag_click" }],
  "maison-keeps-2026-03-31": [{ tag: "#MaisonKEEPSxMiu", url: "https://x.com/hashtag/MaisonKEEPSxMiu?src=hashtag_click" }],
  "ch3-56th-anniversary-land-dom-2026-04-04": [{ tag: "#LenaMiuTwilightStand", url: "https://x.com/hashtag/LenaMiuTwilightStand?src=hashtag_click" }, { tag: "#56ปีCh3LandDomDDay", url: "https://x.com/hashtag/56%E0%B8%9B%E0%B8%B5Ch3LandDomDDay?src=hashtag_click" }],
  "a-fair-asooy-grade-a-2026-04-09": [{ tag: "#AfairxLenamiu", url: "https://x.com/hashtag/AfairxLenamiu?src=hashtag_click" }],
  "lena-miu-1st-fansign-chongqing-2026-04-18": [{ tag: "#LenaMiu1STinChongqing", url: "https://x.com/hashtag/LenaMiu1STinChongqing?src=hashtag_click" }],
  "lenamiu-at-chanel-cruise-2026-04-28": [{ tag: "#LenaMiuxChanelCruise", url: "https://x.com/hashtag/LenaMiuxChanelCruise?src=hashtag_click" }],
  "may-in-love-with-lenamiu-2026-05-02": [{ tag: "#ChapterxLenaMiu", url: "https://x.com/hashtag/ChapterxLenaMiu?src=hashtag_click" }],
  "lena-miu-photobook-fansign-2026-05-08": [{ tag: "#LenaMiuPhotobookFansign", url: "https://x.com/hashtag/LenaMiuPhotobookFansign?src=hashtag_click" }, { tag: "#AlwaysCloseThenCloser", url: "https://x.com/hashtag/AlwaysCloseThenCloser?src=hashtag_click" }],
  "tres-cherie-poem-x-cherry-khemupsorn-2026-05-14": [{ tag: "#poemxcherrykhemupsorn", url: "https://x.com/hashtag/poemxcherrykhemupsorn?src=hashtag_click" }],
  "lena-miu-fanmeeting-manila-day1-2026-05-23": [{ tag: "#LenaMiuFMinManilaDay1", url: "https://x.com/hashtag/LenaMiuFMinManilaDay1?src=hashtag_click" }],
  "lena-miu-fanmeeting-manila-day2-2026-05-24": [{ tag: "#LenaMiuFMinManilaDay2", url: "https://x.com/hashtag/LenaMiuFMinManilaDay2?src=hashtag_click" }],
  "central-grand-grand-sale-2026-05-28": [{ tag: "#CentralPattanaxLenaMiu", url: "https://x.com/hashtag/CentralPattanaxLenaMiu?src=hashtag_click" }],
  "confidence-at-first-sight-2026-05-31": [{ tag: "#ConfidenceAtFirstSightXLenaMiu", url: "https://x.com/hashtag/ConfidenceAtFirstSightXLenaMiu?src=hashtag_click" }],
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
  ],
  "lena-miu-tokyo-2026-12-26": [
    { tag: "#LenaMiuFBTinTokyo2026", url: "https://x.com/hashtag/LenaMiuFBTinTokyo2026?src=hashtag_click" }
  ],
  "saming-thi-soeng-sang-gala-2026-12-28": [
    { tag: "#สมิงที่เสิงสางGALA", url: "https://x.com/hashtag/%E0%B8%AA%E0%B8%A1%E0%B8%B4%E0%B8%87%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%80%E0%B8%AA%E0%B8%B4%E0%B8%87%E0%B8%AA%E0%B8%B2%E0%B8%87GALA?src=hashtag_click" }
  ],
  "hbd-lenamiu-our-destiny-2025-11-25": [
    { tag: "#LenaMiuBDCharity2025", url: "https://x.com/hashtag/LenaMiuBDCharity2025?src=hashtag_click" }
  ],
  "siam-paragon-x-praew-2025-11-29": [
    { tag: "#SiamParagon20thAnniversaryxLenaMiu", url: "https://x.com/hashtag/SiamParagon20thAnniversaryxLenaMiu?src=hashtag_click" }
  ],
  "miu-natsha-at-wacay-2025-12-02": [
    { tag: "#WacayHolidayScenexMiu", url: "https://x.com/hashtag/WacayHolidayScenexMiu?src=hashtag_click" }
  ],
  "lena-miu-x-fandom-live-2025-12-18": [
    { tag: "#LenaMiuxFANDOMLIVE", url: "https://x.com/hashtag/LenaMiuxFANDOMLIVE?src=hashtag_click" }
  ],
  "dreamy-santy-with-lenamiu-2025-12-24": [
    { tag: "#DreamyFruitTeaXLenaMiu", url: "https://x.com/hashtag/DreamyFruitTeaXLenaMiu?src=hashtag_click" }
  ],
  "hbd-fan-screening-ep5-2025-11-21": [
    { tag: "#รักสุดท้ายEP5", url: "https://x.com/hashtag/%E0%B8%A3%E0%B8%B1%E0%B8%81%E0%B8%AA%E0%B8%B8%E0%B8%94%E0%B8%97%E0%B9%89%E0%B8%B2%E0%B8%A2EP5?src=hashtag_click" }
  ],
  "lenamiu-with-laka-2025-11-21": [
    { tag: "#LakaxLenaMiu", url: "https://x.com/hashtag/LakaxLenaMiu?src=hashtag_click" }
  ],
  "lenamiu-x-ch3-calendar-2025-11-20": [
    { tag: "#ลีน่าหมิวปฏิทินช่อง3ปี69", url: "https://x.com/hashtag/%E0%B8%A5%E0%B8%B5%E0%B8%99%E0%B9%88%E0%B8%B2%E0%B8%AB%E0%B8%A1%E0%B8%B4%E0%B8%A7%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%97%E0%B8%B4%E0%B8%99%E0%B8%8A%E0%B9%88%E0%B8%AD%E0%B8%873%E0%B8%9B%E0%B8%B569?src=hashtag_click" }
  ],
  "lenamiu-x-efw2025-2025-11-15": [
    { tag: "#EFW2025xLenaMiu", url: "https://x.com/hashtag/EFW2025xLenaMiu?src=hashtag_click" }
  ]
};

// 活动封面先通过 npm run media:build 生成 WebP，再在这里填写无扩展名的媒体 key。
const MIU_EVENT_COVER_KEYS = {
  "chinese-costume-exhibition-2026-01-14": "events/2026-01-14_chinese-costume-exhibition/chinese-costume-exhibition-pink-thai-dress-gold-jewelry-hair-bun-side-smile",
  "lena-miu-born-to-shine-fanmeeting-2026-02-01": "events/2026-02-01_born-to-shine-fanmeeting/born-to-shine-black-red-rose-strapless-dress-heart-necklace-front-smile",
  "chanel-coco-crush-popup-2026-02-03": "events/2026-02-03_chanel-coco-crush/chanel-coco-crush-grey-tee-jeans-holding-telephone-side-glance",
  "beautrium-house-of-perfume-2026-02-14": "events/2026-02-14_beautrium-house-of-perfume/beautrium-house-of-perfume-red-white-off-shoulder-dress-smiling",
  "makro-lucky-fans-cny-2026-02-25": "events/2026-02-25_makro-cny/makro-cny-gold-satin-dress-ponytail-leaning-over-beads",
  "chanel-fall-winter-2026-03-09": "events/2026-03-09_chanel-fall-winter/chanel-fall-winter-red-trim-tweed-white-earrings-close-up",
  "lena-miu-1st-fanmeeting-taipei-2026-03-14": "events/2026-03-14_taipei-fanmeeting/taipei-fanmeeting-yellow-sleeveless-dress-seated-pouting-side-glance",
  "lena-miu-1st-fanmeeting-macau-2026-03-21": "events/2026-03-21_macau-fanmeeting/macau-fanmeeting-sparkling-lilac-shirt-seated-hands-clasped",
  "vaseline-gluta-hya-2026-03-29": "events/2026-03-29_vaseline-gluta-hya/vaseline-gluta-hya-pink-strapless-dress-updo-escalator-side-smile",
  "maison-keeps-2026-03-31": "events/2026-03-31_maison-keeps/maison-keeps-camel-blazer-blue-striped-shirt-outdoor-portrait",
  "ch3-56th-anniversary-land-dom-2026-04-04": "events/2026-04-04_ch3-56th-anniversary-land-dom/ch3-land-dom-yellow-blue-ari-jersey-smiling",
  "a-fair-asooy-grade-a-2026-04-09": "events/2026-04-09_a-fair-asooy-grade-a/a-fair-pink-floral-puff-sleeve-dress-touching-hair-looking-up",
  "lena-miu-1st-fansign-chongqing-2026-04-18": "events/2026-04-18_chongqing-fansign/chongqing-fansign-blue-striped-shirt-led-backdrop-smiling",
  "lenamiu-at-chanel-cruise-2026-04-28": "events/2026-04-28_chanel-cruise/chanel-cruise-photocall-gold-drop-earring-close-up-white-background",
  "may-in-love-with-lenamiu-2026-05-02": "events/2026-05-02_may-in-love/may-in-love-blue-striped-shirt-close-up",
  "lena-miu-photobook-fansign-2026-05-08": "events/2026-05-08_photobook-fansign/photobook-fansign-white-v-neck-long-hair-close-up",
  "lena-miu-midsummer-dream-fansign-guangdong-2026-06-20": "events/2026-06-20_midsummer-dream-guangdong/midsummer-dream-black-off-shoulder-top-framed-portrait",
  "tres-cherie-poem-x-cherry-khemupsorn-2026-05-14": "events/2026-05-14_tres-cherie-poem-x-cherry/tres-cherie-camel-sleeveless-vest-trousers-hand-on-hip",
  "lena-miu-fanmeeting-manila-day1-2026-05-23": "events/2026-05-23_manila-fm-day1/manila-fanmeeting-day1-white-lace-cami-close-up-tilted-head",
  "lena-miu-fanmeeting-manila-day2-2026-05-24": "events/2026-05-24_manila-fm-day2/manila-fanmeeting-day2-black-polka-dot-cami-geometric-skirt-seated",
  "central-grand-grand-sale-2026-05-28": "events/2026-05-28_central-grand-grand-sale/central-grand-grand-sale-white-england-jersey-lace-skirt-hand-on-hip",
  "confidence-at-first-sight-2026-05-31": "events/2026-05-31_confidence-at-first-sight/confidence-at-first-sight-mint-green-shirt-dress-white-backdrop",
  "black-magic-coven-2026-12-15": "events/2026-12-15_blackmagic-coven/blackmagic-coven-black-square-neck-top-dinner-table-purple-light",
  "lena-miu-tokyo-2026-12-26": "events/2026-12-26_tokyo-fan-benefit-tour/tokyo-fan-benefit-tour-mint-petal-strapless-gown-ponytail-smiling",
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
  "salisa-miu-launch-2026-09-02": "events/2026-09-02_salisa/salisa-collection-launch-navy-vest-pink-shirt-hand-on-chin",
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
  "saming-thi-soeng-sang-gala-2026-12-28": "events/2026-12-28_saming-gala/saming-gala-tiger-stripe-strapless-dress-slicked-bun-smiling-close-up-blue-backdrop",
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
  "salisa-miu-launch-2026-09-02": "https://x.com/LenaMiu_CH3/status/2095100463448481831",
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
  "black-magic-coven-2026-12-15": "https://x.com/ggamm91/status/2133030900799836487?s=12",
  "lena-miu-tokyo-2026-12-26": "https://x.com/Kauw_Brotchen/status/2136712655612359037?s=12",
  "confidence-at-first-sight-2026-05-31": "https://www.instagram.com/p/DZAGn1bklID/?avpt=cWMzMWQzdjg4MHdv&img_index=5",
  "central-grand-grand-sale-2026-05-28": "https://x.com/LenaMiu_CH3/status/2059990449239273686?s=12",
  "lena-miu-fanmeeting-manila-day2-2026-05-24": "https://x.com/miunatsha_fans/status/2058742598567911586?s=12",
  "lena-miu-fanmeeting-manila-day1-2026-05-23": "https://www.instagram.com/p/DYrueO-k2ho",
  "tres-cherie-poem-x-cherry-khemupsorn-2026-05-14": "https://x.com/LenaMiu_CH3OA/status/2054946049656332621?s=12",
  "lena-miu-midsummer-dream-fansign-guangdong-2026-06-20": "https://www.instagram.com/p/DZ4Toy9gV_r",
  "lena-miu-photobook-fansign-2026-05-08": "https://x.com/rushhour39/status/2052727741594931204?s=12",
  "may-in-love-with-lenamiu-2026-05-02": "https://x.com/LenaMiu_CH3OA/status/2050596030102790185?s=12",
  "lena-miu-1st-fansign-chongqing-2026-04-18": "https://x.com/Strawberrymmu/status/2046188987421999231?s=12",
  "a-fair-asooy-grade-a-2026-04-09": "https://x.com/SaoWhyy_/status/2042251279314145429?s=12",
  "ch3-56th-anniversary-land-dom-2026-04-04": "https://x.com/1125percent_/status/2040690235726852109?s=12",
  "maison-keeps-2026-03-31": "https://x.com/GasChill/status/2038885154584990010?s=12",
  "vaseline-gluta-hya-2026-03-29": "https://x.com/ibyibii/status/2038170884478050321?s=12",
  "lena-miu-1st-fanmeeting-macau-2026-03-21": "https://x.com/_09jannn/status/2035404348591878441?s=12",
  "lena-miu-1st-fanmeeting-taipei-2026-03-14": "https://x.com/1125percent_/status/2032848602641608766?s=12",
  "makro-lucky-fans-cny-2026-02-25": "https://x.com/rushhour39/status/2026512315492036989?s=12",
  "beautrium-house-of-perfume-2026-02-14": "https://x.com/GasChill/status/2022631082936647688?s=12",
  "chanel-coco-crush-popup-2026-02-03": "https://x.com/GasChill/status/2018668366920347792?s=12",
  "lena-miu-born-to-shine-fanmeeting-2026-02-01": "https://x.com/rushhour39/status/2017912562789257441?s=12",
  "chinese-costume-exhibition-2026-01-14": "https://x.com/SapphicGardenTH/status/2011422802906321347?s=12",
  "saming-thi-soeng-sang-gala-2026-12-28": "https://x.com/mstarnewsth/status/2137719492516139485"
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
    miuSchedule("gala-teeyod3-x-lenamiu-2025-09-25", "GALA TEEYOD3 X LENAMIU", "GALA TEEYOD3 X LENAMIU", "2025-09-25", "待公布", "待公布", "", ""),
    miuSchedule("lenamiu-x-efw2025-2025-11-15", "LENAMIU X EFW2025", "LENAMIU X EFW2025", "2025-11-15", "待公布", "待公布", "", ""),
    miuSchedule("lenamiu-x-ch3-calendar-2025-11-20", "LENAMIU X CH3 CALENDAR", "LENAMIU X CH3 CALENDAR", "2025-11-20", "待公布", "待公布", "", ""),
    miuSchedule("hbd-fan-screening-ep5-2025-11-21", "HBD FAN SCREENING EP5", "HBD FAN SCREENING EP5", "2025-11-21", "待公布", "待公布", "", ""),
    miuSchedule("lenamiu-with-laka-2025-11-21", "LENAMIU WITH LAKA", "LENAMIU WITH LAKA", "2025-11-21", "待公布", "待公布", "", ""),
    miuSchedule("hbd-lenamiu-our-destiny-2025-11-25", "HBD LENAMIU OUR DESTINY", "HBD LENAMIU OUR DESTINY", "2025-11-25", "待公布", "待公布", "", ""),
    miuSchedule("siam-paragon-x-praew-2025-11-29", "SIAM PARAGON X PRAEW", "SIAM PARAGON X PRAEW", "2025-11-29", "待公布", "待公布", "", ""),
    miuSchedule("miu-natsha-at-wacay-2025-12-02", "MIU NATSHA AT WACAY", "MIU NATSHA AT WACAY", "2025-12-02", "待公布", "待公布", "", ""),
    miuSchedule("lena-miu-x-fandom-live-2025-12-18", "LENA MIU x FANDOM LIVE", "LENA MIU x FANDOM LIVE", "2025-12-18", "待公布", "待公布", "", ""),
    miuSchedule("dreamy-santy-with-lenamiu-2025-12-24", "DREAMY SANTY WITH LENAMIU", "DREAMY SANTY WITH LENAMIU", "2025-12-24", "待公布", "待公布", "", ""),
    miuSchedule("chinese-costume-exhibition-2026-01-14", "นิทรรศการชุดไทยพระราชนิยมเทิดพระเกียรติ สมเด็จพระนางเจ้าสิริกิติ์พระบรมราชินีนาถ พระบรมราชชนนี้พันปีหลวง", "นิทรรศการชุดไทยพระราชนิยมเทิดพระเกียรติ สมเด็จพระนางเจ้าสิริกิติ์พระบรมราชินีนาถ พระบรมราชชนนี้พันปีหลวง", "2026-01-14", "待公布", "Thara Hall ชั้น M ไอคอนสยาม", "", ""),
    miuSchedule("lena-miu-born-to-shine-fanmeeting-2026-02-01", "LENA & MIU Born to Shine Fan Meeting", "LENA & MIU Born to Shine Fan Meeting", "2026-02-01", "待公布", "Phenix Grand Ballroom ชั้น 5", "", ""),
    miuSchedule("chanel-coco-crush-popup-2026-02-03", "CHANEL Coco Crush Pop-up Event", "CHANEL Coco Crush Pop-up Event", "2026-02-03", "待公布", "Siam Paragon", "", ""),
    miuSchedule("beautrium-house-of-perfume-2026-02-14", "BEAUTRIUM HOUSE OF PERFUME", "BEAUTRIUM HOUSE OF PERFUME", "2026-02-14", "待公布", "待公布", "", ""),
    miuSchedule("makro-lucky-fans-cny-2026-02-25", "Lucky Fans Exclusive Moment เสริมเฮงรับปีม้ากับแม็คโคร", "Lucky Fans Exclusive Moment เสริมเฮงรับปีม้ากับแม็คโคร", "2026-02-25", "待公布", "แม็คโคร.ศรีนครินทร์", "", ""),
    miuSchedule("chanel-fall-winter-2026-03-09", "CHANEL Fall-Winter 2026", "CHANEL Fall-Winter 2026", "2026-03-09", "Paris, France", "Grand Palais", "", ""),
    miuSchedule("lena-miu-1st-fanmeeting-taipei-2026-03-14", "LenaMiu 1st Fan Meeting in Taipei", "LenaMiu 1st Fan Meeting in Taipei", "2026-03-14", "待公布", "待公布", "", ""),
    miuSchedule("lena-miu-1st-fanmeeting-macau-2026-03-21", "LenaMiu 1st Fan Meeting in Macau", "LenaMiu 1st Fan Meeting in Macau", "2026-03-21", "待公布", "Macau Tower", "", ""),
    miuSchedule("vaseline-gluta-hya-2026-03-29", "Vaseline Gluta-Hya Event with LenaMiu", "Vaseline Gluta-Hya Event with LenaMiu", "2026-03-29", "待公布", "G Floor, Gaysorn Amarin Forum", "", ""),
    miuSchedule("maison-keeps-2026-03-31", "Maison keeps", "Maison keeps", "2026-03-31", "待公布", "Chanintr pop-up market", "", ""),
    miuSchedule("ch3-56th-anniversary-land-dom-2026-04-04", "มหกรรมฉลองครบรอบ 56 ปี ช่อง 3 Land Dom", "มหกรรมฉลองครบรอบ 56 ปี ช่อง 3 Land Dom", "2026-04-04", "待公布", "สนามกีฬาแห่งชาติ(ศุภชลาศัย)", "", ""),
    miuSchedule("a-fair-asooy-grade-a-2026-04-09", "A Fair əs่อยเกรดเอ by A Supachai", "A Fair əs่อยเกรดเอ by A Supachai", "2026-04-09", "待公布", "ซีคอนสแควร์'ศรีนครินทร์", "", ""),
    miuSchedule("lena-miu-1st-fansign-chongqing-2026-04-18", "LenaMiu 1st Fansign in Chongqing", "LenaMiu 1st Fansign in Chongqing", "2026-04-18", "Chongqing, China", "待公布", "", ""),
    miuSchedule("lenamiu-at-chanel-cruise-2026-04-28", "LENAMIU AT CHANEL CRUISE", "LENAMIU AT CHANEL CRUISE", "2026-04-28", "待公布", "待公布", "", ""),
    miuSchedule("may-in-love-with-lenamiu-2026-05-02", "May in Love with LenaMiu", "May in Love with LenaMiu", "2026-05-02", "待公布", "Chapter Market", "", ""),
    miuSchedule("lena-miu-photobook-fansign-2026-05-08", "LENA & MIU Always Close, Then Closer The Official Photobook Fansign", "LENA & MIU Always Close, Then Closer The Official Photobook Fansign", "2026-05-08", "待公布", "Maleenont Tower", "", ""),
    miuSchedule("tres-cherie-poem-x-cherry-khemupsorn-2026-05-14", "TRÈS CHERIE, POEM X CHERRY KHEMUPSORN", "TRÈS CHERIE, POEM X CHERRY KHEMUPSORN", "2026-05-14", "待公布", "待公布", "", ""),
    miuSchedule("lena-miu-fanmeeting-manila-day1-2026-05-23", "LENAMIU FAN MEETING IN MANILA Day 1", "LENAMIU FAN MEETING IN MANILA Day 1", "2026-05-23", "manila, Philippines", "待公布", "", ""),
    miuSchedule("lena-miu-fanmeeting-manila-day2-2026-05-24", "LENAMIU FAN MEETING IN MANILA Day 2", "LENAMIU FAN MEETING IN MANILA Day 2", "2026-05-24", "manila, Philippines", "待公布", "", ""),
    miuSchedule("central-grand-grand-sale-2026-05-28", "Central Grand Grand Sale", "Central Grand Grand Sale", "2026-05-28", "待公布", "1st Floor, Eden Zone, centralwOrld", "", ""),
    miuSchedule("confidence-at-first-sight-2026-05-31", "Confidence at first Sight X LenaMiu (Tops Home & Baby Fair 2026)", "Confidence at first Sight X LenaMiu (Tops Home & Baby Fair 2026)", "2026-05-31", "待公布", "Central Westgate", "", ""),
    miuSchedule("lena-miu-midsummer-dream-fansign-guangdong-2026-06-20", "LenaMiu Midsummer Dream FanSign in Guangdong", "LenaMiu Midsummer Dream FanSign in Guangdong", "2026-06-20", "Guangdong, China", "待公布", "", ""),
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
    miuSchedule("lena-miu-tokyo-2026-12-26", "A FIRST SPECIAL MOMENT IN TOKYO WITH LENA & MIU", "A FIRST SPECIAL MOMENT IN TOKYO WITH LENA & MIU", "2026-12-26", "Tokyo, Japan", "待公布", "", "closed"),
    miuSchedule("saming-thi-soeng-sang-gala-2026-12-28", "《สมิงที่เสิงสาง》电影首映礼", "สมิงที่เสิงสาง Movie Gala Premiere", "2026-12-28", "Thailand", "Major Avenue Ratchayothin Event Plaza", "17:00", "open-no-follow"),
    miuSchedule("amazing-thailand-countdown-2027", "Amazing Thailand Countdown 2027", "Amazing Thailand Countdown 2027", "2026-12-31", "Thailand", "River Park, ICONSIAM", "18:30", "open-no-follow")
  ]
};
