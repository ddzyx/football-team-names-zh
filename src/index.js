/**
 * football-team-names-zh (NPM Edition)
 * Fast, zero-dependency Chinese & English normalization and alias matching for global football clubs and leagues.
 *
 * Data Source: QiuXiaoCe (https://www.qiuxiaoce.com)
 * Synced At: 2027-01-01 20:30:51 UTC (264 leagues / 5136 clubs)
 */

const LEAGUES_DATA = [
  {
    "id": 39,
    "name": "Premier League",
    "zh_name": "英超",
    "country": "England",
    "aliases": [
      "英超",
      "Premier League"
    ]
  },
  {
    "id": 140,
    "name": "La Liga",
    "zh_name": "西甲",
    "country": "Spain",
    "aliases": [
      "西甲",
      "La Liga"
    ]
  },
  {
    "id": 135,
    "name": "Serie A",
    "zh_name": "意甲",
    "country": "Italy",
    "aliases": [
      "意甲",
      "Serie A"
    ]
  },
  {
    "id": 78,
    "name": "Bundesliga",
    "zh_name": "德甲",
    "country": "Germany",
    "aliases": [
      "德甲",
      "Bundesliga"
    ]
  },
  {
    "id": 61,
    "name": "Ligue 1",
    "zh_name": "法甲",
    "country": "France",
    "aliases": [
      "法甲",
      "Ligue 1"
    ]
  },
  {
    "id": 2,
    "name": "UEFA Champions League",
    "zh_name": "欧冠",
    "country": "World",
    "aliases": [
      "欧冠",
      "UEFA Champions League"
    ]
  },
  {
    "id": 3,
    "name": "UEFA Europa League",
    "zh_name": "欧联",
    "country": "World",
    "aliases": [
      "欧联",
      "UEFA Europa League"
    ]
  },
  {
    "id": 848,
    "name": "UEFA Europa Conference League",
    "zh_name": "欧协",
    "country": "World",
    "aliases": [
      "欧协",
      "UEFA Europa Conference League"
    ]
  },
  {
    "id": 1,
    "name": "World Cup",
    "zh_name": "世界杯",
    "country": "World",
    "aliases": [
      "世界杯",
      "World Cup"
    ]
  },
  {
    "id": 4,
    "name": "Euro Championship",
    "zh_name": "欧洲杯",
    "country": "World",
    "aliases": [
      "欧洲杯",
      "Euro Championship"
    ]
  },
  {
    "id": 5,
    "name": "UEFA Nations League",
    "zh_name": "欧国联",
    "country": "World",
    "aliases": [
      "欧国联",
      "UEFA Nations League"
    ]
  },
  {
    "id": 9,
    "name": "Copa America",
    "zh_name": "美洲杯",
    "country": "World",
    "aliases": [
      "美洲杯",
      "Copa America"
    ]
  },
  {
    "id": 6,
    "name": "Africa Cup of Nations",
    "zh_name": "非洲杯",
    "country": "World",
    "aliases": [
      "非洲杯",
      "Africa Cup of Nations"
    ]
  },
  {
    "id": 40,
    "name": "Championship",
    "zh_name": "英冠",
    "country": "England",
    "aliases": [
      "英冠",
      "Championship"
    ]
  },
  {
    "id": 41,
    "name": "League One",
    "zh_name": "英甲",
    "country": "England",
    "aliases": [
      "英甲",
      "League One"
    ]
  },
  {
    "id": 141,
    "name": "Segunda División",
    "zh_name": "西乙",
    "country": "Spain",
    "aliases": [
      "西乙",
      "Segunda División"
    ]
  },
  {
    "id": 136,
    "name": "Serie B",
    "zh_name": "意乙",
    "country": "Italy",
    "aliases": [
      "意乙",
      "Serie B"
    ]
  },
  {
    "id": 79,
    "name": "2. Bundesliga",
    "zh_name": "德乙",
    "country": "Germany",
    "aliases": [
      "德乙",
      "2. Bundesliga"
    ]
  },
  {
    "id": 62,
    "name": "Ligue 2",
    "zh_name": "法乙",
    "country": "France",
    "aliases": [
      "法乙",
      "Ligue 2"
    ]
  },
  {
    "id": 88,
    "name": "Eredivisie",
    "zh_name": "荷甲",
    "country": "Netherlands",
    "aliases": [
      "荷甲",
      "Eredivisie"
    ]
  },
  {
    "id": 94,
    "name": "Primeira Liga",
    "zh_name": "葡超",
    "country": "Portugal",
    "aliases": [
      "葡超",
      "Primeira Liga"
    ]
  },
  {
    "id": 144,
    "name": "Jupiler Pro League",
    "zh_name": "比甲",
    "country": "Belgium",
    "aliases": [
      "比甲",
      "Jupiler Pro League"
    ]
  },
  {
    "id": 203,
    "name": "Süper Lig",
    "zh_name": "土超",
    "country": "Turkey",
    "aliases": [
      "土超",
      "Süper Lig",
      "土耳其超",
      "土耳其超级联赛"
    ]
  },
  {
    "id": 179,
    "name": "Premiership",
    "zh_name": "苏超",
    "country": "Scotland",
    "aliases": [
      "苏超",
      "Premiership",
      "苏格兰超"
    ]
  },
  {
    "id": 103,
    "name": "Eliteserien",
    "zh_name": "挪超",
    "country": "Norway",
    "aliases": [
      "挪超",
      "Eliteserien"
    ]
  },
  {
    "id": 113,
    "name": "Allsvenskan",
    "zh_name": "瑞典超",
    "country": "Sweden",
    "aliases": [
      "瑞典超",
      "Allsvenskan"
    ]
  },
  {
    "id": 218,
    "name": "Bundesliga",
    "zh_name": "奥超",
    "country": "Austria",
    "aliases": [
      "奥超",
      "Bundesliga",
      "奥甲",
      "奥地利甲",
      "奥地利超级联赛"
    ]
  },
  {
    "id": 207,
    "name": "Super League",
    "zh_name": "瑞士超",
    "country": "Switzerland",
    "aliases": [
      "瑞士超",
      "Super League"
    ]
  },
  {
    "id": 197,
    "name": "Super League 1",
    "zh_name": "希腊超",
    "country": "Greece",
    "aliases": [
      "希腊超",
      "Super League 1"
    ]
  },
  {
    "id": 345,
    "name": "Czech Liga",
    "zh_name": "捷甲",
    "country": "Czech-Republic",
    "aliases": [
      "捷甲",
      "Czech Liga"
    ]
  },
  {
    "id": 98,
    "name": "J1 League",
    "zh_name": "日职联",
    "country": "Japan",
    "aliases": [
      "日职联",
      "J1 League"
    ]
  },
  {
    "id": 99,
    "name": "J2 League",
    "zh_name": "日职乙",
    "country": "Japan",
    "aliases": [
      "日职乙",
      "J2 League"
    ]
  },
  {
    "id": 292,
    "name": "K League 1",
    "zh_name": "韩K联",
    "country": "South-Korea",
    "aliases": [
      "韩K联",
      "K League 1"
    ]
  },
  {
    "id": 169,
    "name": "Super League",
    "zh_name": "中超",
    "country": "China",
    "aliases": [
      "中超",
      "Super League"
    ]
  },
  {
    "id": 307,
    "name": "Pro League",
    "zh_name": "沙特联",
    "country": "Saudi-Arabia",
    "aliases": [
      "沙特联",
      "Pro League"
    ]
  },
  {
    "id": 188,
    "name": "A-League",
    "zh_name": "澳超",
    "country": "Australia",
    "aliases": [
      "澳超",
      "A-League"
    ]
  },
  {
    "id": 71,
    "name": "Serie A",
    "zh_name": "巴甲",
    "country": "Brazil",
    "aliases": [
      "巴甲",
      "Serie A"
    ]
  },
  {
    "id": 128,
    "name": "Liga Profesional Argentina",
    "zh_name": "阿甲",
    "country": "Argentina",
    "aliases": [
      "阿甲",
      "Liga Profesional Argentina",
      "阿职联"
    ]
  },
  {
    "id": 253,
    "name": "Major League Soccer",
    "zh_name": "美职联",
    "country": "USA",
    "aliases": [
      "美职联",
      "Major League Soccer"
    ]
  },
  {
    "id": 262,
    "name": "Liga MX",
    "zh_name": "墨超",
    "country": "Mexico",
    "aliases": [
      "墨超",
      "Liga MX"
    ]
  },
  {
    "id": 13,
    "name": "CONMEBOL Libertadores",
    "zh_name": "解放者杯",
    "country": "World",
    "aliases": [
      "解放者杯",
      "CONMEBOL Libertadores"
    ]
  },
  {
    "id": 11,
    "name": "CONMEBOL Sudamericana",
    "zh_name": "南俱杯",
    "country": "World",
    "aliases": [
      "南俱杯",
      "CONMEBOL Sudamericana"
    ]
  },
  {
    "id": 10,
    "name": "Friendlies",
    "zh_name": "友谊赛",
    "country": "World",
    "aliases": [
      "友谊赛",
      "Friendlies",
      "麒麟挑战杯",
      "CFA友谊赛",
      "足球友谊赛"
    ]
  },
  {
    "id": 15,
    "name": "FIFA Club World Cup",
    "zh_name": "世俱杯",
    "country": "World",
    "aliases": [
      "世俱杯",
      "FIFA Club World Cup"
    ]
  },
  {
    "id": 16,
    "name": "CONCACAF Champions League",
    "zh_name": "美冠杯",
    "country": "World",
    "aliases": [
      "美冠杯",
      "CONCACAF Champions League"
    ]
  },
  {
    "id": 17,
    "name": "AFC Champions League Elite",
    "zh_name": "亚冠",
    "country": "World",
    "aliases": [
      "亚冠",
      "AFC Champions League Elite"
    ]
  },
  {
    "id": 18,
    "name": "AFC Champions League Two",
    "zh_name": "亚冠二级",
    "country": "World",
    "aliases": [
      "亚冠二级",
      "AFC Champions League Two"
    ]
  },
  {
    "id": 24,
    "name": "ASEAN Championship",
    "zh_name": "东南亚锦标赛",
    "country": "World",
    "aliases": [
      "东南亚锦标赛",
      "ASEAN Championship"
    ]
  },
  {
    "id": 25,
    "name": "Gulf Cup of Nations",
    "zh_name": "海湾国家杯",
    "country": "World",
    "aliases": [
      "海湾国家杯",
      "Gulf Cup of Nations"
    ]
  },
  {
    "id": 29,
    "name": "World Cup - Qualification Africa",
    "zh_name": "世界杯非洲区预选赛",
    "country": "World",
    "aliases": [
      "世界杯非洲区预选赛",
      "World Cup - Qualification Africa"
    ]
  },
  {
    "id": 32,
    "name": "World Cup - Qualification Europe",
    "zh_name": "世欧预",
    "country": "World",
    "aliases": [
      "世欧预",
      "World Cup - Qualification Europe",
      "世外欧洲"
    ]
  },
  {
    "id": 35,
    "name": "Asian Cup - Qualification",
    "zh_name": "亚洲杯预选赛",
    "country": "World",
    "aliases": [
      "亚洲杯预选赛",
      "Asian Cup - Qualification"
    ]
  },
  {
    "id": 36,
    "name": "Africa Cup of Nations - Qualification",
    "zh_name": "非洲杯预选赛",
    "country": "World",
    "aliases": [
      "非洲杯预选赛",
      "Africa Cup of Nations - Qualification"
    ]
  },
  {
    "id": 37,
    "name": "World Cup - Qualification Intercontinental Play-offs",
    "zh_name": "世预附加",
    "country": "World",
    "aliases": [
      "世预附加",
      "World Cup - Qualification Intercontinental Play-offs"
    ]
  },
  {
    "id": 42,
    "name": "League Two",
    "zh_name": "英乙",
    "country": "England",
    "aliases": [
      "英乙",
      "League Two"
    ]
  },
  {
    "id": 45,
    "name": "FA Cup",
    "zh_name": "英足总杯",
    "country": "England",
    "aliases": [
      "英足总杯",
      "FA Cup"
    ]
  },
  {
    "id": 46,
    "name": "EFL Trophy",
    "zh_name": "英锦赛",
    "country": "England",
    "aliases": [
      "英锦赛",
      "EFL Trophy",
      "英锦标赛"
    ]
  },
  {
    "id": 47,
    "name": "FA Trophy",
    "zh_name": "英格兰足总锦标",
    "country": "England",
    "aliases": [
      "英格兰足总锦标",
      "FA Trophy"
    ]
  },
  {
    "id": 48,
    "name": "League Cup",
    "zh_name": "英联杯",
    "country": "England",
    "aliases": [
      "英联杯",
      "League Cup"
    ]
  },
  {
    "id": 51,
    "name": "National League - South",
    "zh_name": "英格兰全国联赛南区",
    "country": "England",
    "aliases": [
      "英格兰全国联赛南区",
      "National League - South"
    ]
  },
  {
    "id": 53,
    "name": "Non League Div One - Isthmian South Central",
    "zh_name": "英格兰依斯米安甲级联赛",
    "country": "England",
    "aliases": [
      "英格兰依斯米安甲级联赛",
      "Non League Div One - Isthmian South Central"
    ]
  },
  {
    "id": 58,
    "name": "Non League Premier - Isthmian",
    "zh_name": "英格兰依斯米安超级联赛",
    "country": "England",
    "aliases": [
      "英格兰依斯米安超级联赛",
      "Non League Premier - Isthmian"
    ]
  },
  {
    "id": 60,
    "name": "Non League Premier - Southern South",
    "zh_name": "英格兰南部超级联赛南区",
    "country": "England",
    "aliases": [
      "英格兰南部超级联赛南区",
      "Non League Premier - Southern South"
    ]
  },
  {
    "id": 66,
    "name": "Coupe de France",
    "zh_name": "法国杯",
    "country": "France",
    "aliases": [
      "法国杯",
      "Coupe de France"
    ]
  },
  {
    "id": 72,
    "name": "Serie B",
    "zh_name": "巴乙",
    "country": "Brazil",
    "aliases": [
      "巴乙",
      "Serie B"
    ]
  },
  {
    "id": 73,
    "name": "Copa Do Brasil",
    "zh_name": "巴西杯",
    "country": "Brazil",
    "aliases": [
      "巴西杯",
      "Copa Do Brasil"
    ]
  },
  {
    "id": 80,
    "name": "3. Liga",
    "zh_name": "德国丙级联赛",
    "country": "Germany",
    "aliases": [
      "德国丙级联赛",
      "3. Liga"
    ]
  },
  {
    "id": 81,
    "name": "DFB Pokal",
    "zh_name": "德国杯",
    "country": "Germany",
    "aliases": [
      "德国杯",
      "DFB Pokal"
    ]
  },
  {
    "id": 89,
    "name": "Eerste Divisie",
    "zh_name": "荷乙",
    "country": "Netherlands",
    "aliases": [
      "荷乙",
      "Eerste Divisie"
    ]
  },
  {
    "id": 90,
    "name": "KNVB Beker",
    "zh_name": "荷兰杯",
    "country": "Netherlands",
    "aliases": [
      "荷兰杯",
      "KNVB Beker"
    ]
  },
  {
    "id": 92,
    "name": "Derde Divisie",
    "zh_name": "荷兰丁级联赛",
    "country": "Netherlands",
    "aliases": [
      "荷兰丁级联赛",
      "Derde Divisie"
    ]
  },
  {
    "id": 95,
    "name": "Segunda Liga",
    "zh_name": "葡甲",
    "country": "Portugal",
    "aliases": [
      "葡甲",
      "Segunda Liga"
    ]
  },
  {
    "id": 96,
    "name": "Taça de Portugal",
    "zh_name": "葡萄牙杯",
    "country": "Portugal",
    "aliases": [
      "葡萄牙杯",
      "Taça de Portugal"
    ]
  },
  {
    "id": 97,
    "name": "Taça da Liga",
    "zh_name": "葡萄牙联赛杯",
    "country": "Portugal",
    "aliases": [
      "葡萄牙联赛杯",
      "Taça da Liga"
    ]
  },
  {
    "id": 100,
    "name": "J3 League",
    "zh_name": "日丙联赛",
    "country": "Japan",
    "aliases": [
      "日丙联赛",
      "J3 League"
    ]
  },
  {
    "id": 101,
    "name": "J-League Cup",
    "zh_name": "日联杯",
    "country": "Japan",
    "aliases": [
      "日联杯",
      "J-League Cup",
      "J联赛杯",
      "日本联赛杯"
    ]
  },
  {
    "id": 102,
    "name": "Emperor Cup",
    "zh_name": "天皇杯",
    "country": "Japan",
    "aliases": [
      "天皇杯",
      "Emperor Cup"
    ]
  },
  {
    "id": 105,
    "name": "NM Cupen",
    "zh_name": "挪威杯",
    "country": "Norway",
    "aliases": [
      "挪威杯",
      "NM Cupen"
    ]
  },
  {
    "id": 106,
    "name": "Ekstraklasa",
    "zh_name": "波兰超",
    "country": "Poland",
    "aliases": [
      "波兰超",
      "Ekstraklasa",
      "波兰甲"
    ]
  },
  {
    "id": 108,
    "name": "Cup",
    "zh_name": "波兰杯",
    "country": "Poland",
    "aliases": [
      "波兰杯",
      "Cup"
    ]
  },
  {
    "id": 110,
    "name": "Premier League",
    "zh_name": "威尔士超级联赛",
    "country": "Wales",
    "aliases": [
      "威尔士超级联赛",
      "Premier League"
    ]
  },
  {
    "id": 112,
    "name": "Welsh Cup",
    "zh_name": "威尔士杯",
    "country": "Wales",
    "aliases": [
      "威尔士杯",
      "Welsh Cup"
    ]
  },
  {
    "id": 115,
    "name": "Svenska Cupen",
    "zh_name": "瑞典杯",
    "country": "Sweden",
    "aliases": [
      "瑞典杯",
      "Svenska Cupen"
    ]
  },
  {
    "id": 119,
    "name": "Superliga",
    "zh_name": "丹麦超",
    "country": "Denmark",
    "aliases": [
      "丹麦超",
      "Superliga",
      "丹超"
    ]
  },
  {
    "id": 120,
    "name": "1. Division",
    "zh_name": "丹甲",
    "country": "Denmark",
    "aliases": [
      "丹甲",
      "1. Division"
    ]
  },
  {
    "id": 121,
    "name": "DBU Pokalen",
    "zh_name": "丹麦杯",
    "country": "Denmark",
    "aliases": [
      "丹麦杯",
      "DBU Pokalen"
    ]
  },
  {
    "id": 130,
    "name": "Copa Argentina",
    "zh_name": "阿根廷杯",
    "country": "Argentina",
    "aliases": [
      "阿根廷杯",
      "Copa Argentina"
    ]
  },
  {
    "id": 137,
    "name": "Coppa Italia",
    "zh_name": "意大利杯",
    "country": "Italy",
    "aliases": [
      "意大利杯",
      "Coppa Italia"
    ]
  },
  {
    "id": 143,
    "name": "Copa del Rey",
    "zh_name": "国王杯",
    "country": "Spain",
    "aliases": [
      "国王杯",
      "Copa del Rey"
    ]
  },
  {
    "id": 145,
    "name": "Challenger Pro League",
    "zh_name": "比乙",
    "country": "Belgium",
    "aliases": [
      "比乙",
      "Challenger Pro League"
    ]
  },
  {
    "id": 147,
    "name": "Cup",
    "zh_name": "比利时杯",
    "country": "Belgium",
    "aliases": [
      "比利时杯",
      "Cup"
    ]
  },
  {
    "id": 164,
    "name": "Úrvalsdeild",
    "zh_name": "冰岛超",
    "country": "Iceland",
    "aliases": [
      "冰岛超",
      "Úrvalsdeild"
    ]
  },
  {
    "id": 167,
    "name": "Cup",
    "zh_name": "冰岛杯",
    "country": "Iceland",
    "aliases": [
      "冰岛杯",
      "Cup"
    ]
  },
  {
    "id": 171,
    "name": "FA Cup",
    "zh_name": "中国足协杯",
    "country": "China",
    "aliases": [
      "中国足协杯",
      "FA Cup"
    ]
  },
  {
    "id": 172,
    "name": "First League",
    "zh_name": "保加利亚甲级联赛",
    "country": "Bulgaria",
    "aliases": [
      "保加利亚甲级联赛",
      "First League"
    ]
  },
  {
    "id": 174,
    "name": "Cup",
    "zh_name": "保加利亚杯",
    "country": "Bulgaria",
    "aliases": [
      "保加利亚杯",
      "Cup"
    ]
  },
  {
    "id": 180,
    "name": "Championship",
    "zh_name": "苏冠",
    "country": "Scotland",
    "aliases": [
      "苏冠",
      "Championship"
    ]
  },
  {
    "id": 185,
    "name": "League Cup",
    "zh_name": "苏格兰联赛杯",
    "country": "Scotland",
    "aliases": [
      "苏格兰联赛杯",
      "League Cup"
    ]
  },
  {
    "id": 199,
    "name": "Cup",
    "zh_name": "希腊杯",
    "country": "Greece",
    "aliases": [
      "希腊杯",
      "Cup"
    ]
  },
  {
    "id": 206,
    "name": "Türkiye Kupası",
    "zh_name": "土耳其杯",
    "country": "Turkey",
    "aliases": [
      "土耳其杯",
      "Türkiye Kupası"
    ]
  },
  {
    "id": 208,
    "name": "Challenge League",
    "zh_name": "瑞士甲",
    "country": "Switzerland",
    "aliases": [
      "瑞士甲",
      "Challenge League"
    ]
  },
  {
    "id": 209,
    "name": "Schweizer Cup",
    "zh_name": "瑞士杯",
    "country": "Switzerland",
    "aliases": [
      "瑞士杯",
      "Schweizer Cup"
    ]
  },
  {
    "id": 210,
    "name": "HNL",
    "zh_name": "克罗地亚甲级联赛",
    "country": "Croatia",
    "aliases": [
      "克罗地亚甲级联赛",
      "HNL"
    ]
  },
  {
    "id": 212,
    "name": "Cup",
    "zh_name": "克罗地亚杯",
    "country": "Croatia",
    "aliases": [
      "克罗地亚杯",
      "Cup"
    ]
  },
  {
    "id": 220,
    "name": "Cup",
    "zh_name": "奥地利杯",
    "country": "Austria",
    "aliases": [
      "奥地利杯",
      "Cup"
    ]
  },
  {
    "id": 239,
    "name": "Primera A",
    "zh_name": "哥伦比亚甲级联赛",
    "country": "Colombia",
    "aliases": [
      "哥伦比亚甲级联赛",
      "Primera A"
    ]
  },
  {
    "id": 241,
    "name": "Copa Colombia",
    "zh_name": "哥伦比亚杯",
    "country": "Colombia",
    "aliases": [
      "哥伦比亚杯",
      "Copa Colombia"
    ]
  },
  {
    "id": 242,
    "name": "Liga Pro",
    "zh_name": "厄瓜多尔甲级联赛",
    "country": "Ecuador",
    "aliases": [
      "厄瓜多尔甲级联赛",
      "Liga Pro"
    ]
  },
  {
    "id": 244,
    "name": "Veikkausliiga",
    "zh_name": "芬超",
    "country": "Finland",
    "aliases": [
      "芬超",
      "Veikkausliiga"
    ]
  },
  {
    "id": 246,
    "name": "Suomen Cup",
    "zh_name": "芬兰杯",
    "country": "Finland",
    "aliases": [
      "芬兰杯",
      "Suomen Cup"
    ]
  },
  {
    "id": 252,
    "name": "Division Profesional - Clausura",
    "zh_name": "巴拉圭甲级联赛",
    "country": "Paraguay",
    "aliases": [
      "巴拉圭甲级联赛",
      "Division Profesional - Clausura"
    ]
  },
  {
    "id": 257,
    "name": "US Open Cup",
    "zh_name": "美国公开杯",
    "country": "USA",
    "aliases": [
      "美国公开杯",
      "US Open Cup"
    ]
  },
  {
    "id": 259,
    "name": "Canadian Championship",
    "zh_name": "加拿大锦标赛",
    "country": "Canada",
    "aliases": [
      "加拿大锦标赛",
      "Canadian Championship"
    ]
  },
  {
    "id": 261,
    "name": "National Division",
    "zh_name": "卢森堡国家联赛",
    "country": "Luxembourg",
    "aliases": [
      "卢森堡国家联赛",
      "National Division"
    ]
  },
  {
    "id": 265,
    "name": "Primera División",
    "zh_name": "智利甲",
    "country": "Chile",
    "aliases": [
      "智利甲",
      "Primera División"
    ]
  },
  {
    "id": 266,
    "name": "Primera B",
    "zh_name": "智利乙级联赛",
    "country": "Chile",
    "aliases": [
      "智利乙级联赛",
      "Primera B"
    ]
  },
  {
    "id": 267,
    "name": "Copa Chile",
    "zh_name": "智利杯",
    "country": "Chile",
    "aliases": [
      "智利杯",
      "Copa Chile"
    ]
  },
  {
    "id": 268,
    "name": "Primera División",
    "zh_name": "乌拉圭甲级联赛",
    "country": "Uruguay",
    "aliases": [
      "乌拉圭甲级联赛",
      "Primera División"
    ]
  },
  {
    "id": 271,
    "name": "NB I",
    "zh_name": "匈牙利甲级联赛",
    "country": "Hungary",
    "aliases": [
      "匈牙利甲级联赛",
      "NB I"
    ]
  },
  {
    "id": 273,
    "name": "Magyar Kupa",
    "zh_name": "匈牙利杯",
    "country": "Hungary",
    "aliases": [
      "匈牙利杯",
      "Magyar Kupa"
    ]
  },
  {
    "id": 274,
    "name": "Liga 1",
    "zh_name": "印尼甲级联赛",
    "country": "Indonesia",
    "aliases": [
      "印尼甲级联赛",
      "Liga 1"
    ]
  },
  {
    "id": 278,
    "name": "Super League",
    "zh_name": "马来西亚超级联赛",
    "country": "Malaysia",
    "aliases": [
      "马来西亚超级联赛",
      "Super League"
    ]
  },
  {
    "id": 281,
    "name": "Primera División",
    "zh_name": "秘鲁甲级联赛",
    "country": "Peru",
    "aliases": [
      "秘鲁甲级联赛",
      "Primera División"
    ]
  },
  {
    "id": 283,
    "name": "Liga I",
    "zh_name": "罗甲",
    "country": "Romania",
    "aliases": [
      "罗甲",
      "Liga I"
    ]
  },
  {
    "id": 285,
    "name": "Cupa României",
    "zh_name": "罗马尼亚杯",
    "country": "Romania",
    "aliases": [
      "罗马尼亚杯",
      "Cupa României"
    ]
  },
  {
    "id": 286,
    "name": "Super Liga",
    "zh_name": "塞尔维亚超级联赛",
    "country": "Serbia",
    "aliases": [
      "塞尔维亚超级联赛",
      "Super Liga"
    ]
  },
  {
    "id": 288,
    "name": "Premier Soccer League",
    "zh_name": "南非超级联赛",
    "country": "South-Africa",
    "aliases": [
      "南非超级联赛",
      "Premier Soccer League"
    ]
  },
  {
    "id": 290,
    "name": "Persian Gulf Pro League",
    "zh_name": "伊朗波斯湾职业联赛",
    "country": "Iran",
    "aliases": [
      "伊朗波斯湾职业联赛",
      "Persian Gulf Pro League"
    ]
  },
  {
    "id": 293,
    "name": "K League 2",
    "zh_name": "韩K2",
    "country": "South-Korea",
    "aliases": [
      "韩K2",
      "K League 2",
      "K2联赛"
    ]
  },
  {
    "id": 294,
    "name": "FA Cup",
    "zh_name": "韩国杯",
    "country": "South-Korea",
    "aliases": [
      "韩国杯",
      "FA Cup",
      "韩足总杯",
      "韩国足总杯"
    ]
  },
  {
    "id": 296,
    "name": "Thai League 1",
    "zh_name": "泰国超级联赛",
    "country": "Thailand",
    "aliases": [
      "泰国超级联赛",
      "Thai League 1"
    ]
  },
  {
    "id": 298,
    "name": "FA Cup",
    "zh_name": "泰国足总杯",
    "country": "Thailand",
    "aliases": [
      "泰国足总杯",
      "FA Cup"
    ]
  },
  {
    "id": 299,
    "name": "Primera División",
    "zh_name": "委内瑞拉甲级联赛",
    "country": "Venezuela",
    "aliases": [
      "委内瑞拉甲级联赛",
      "Primera División"
    ]
  },
  {
    "id": 301,
    "name": "Pro League",
    "zh_name": "阿联酋职业联赛",
    "country": "United-Arab-Emirates",
    "aliases": [
      "阿联酋职业联赛",
      "Pro League"
    ]
  },
  {
    "id": 302,
    "name": "League Cup",
    "zh_name": "阿联酋联赛杯",
    "country": "United-Arab-Emirates",
    "aliases": [
      "阿联酋联赛杯",
      "League Cup"
    ]
  },
  {
    "id": 305,
    "name": "Stars League",
    "zh_name": "卡塔尔星联赛",
    "country": "Qatar",
    "aliases": [
      "卡塔尔星联赛",
      "Stars League"
    ]
  },
  {
    "id": 306,
    "name": "Second Division",
    "zh_name": "卡塔尔乙级联赛",
    "country": "Qatar",
    "aliases": [
      "卡塔尔乙级联赛",
      "Second Division"
    ]
  },
  {
    "id": 308,
    "name": "Division 1",
    "zh_name": "沙特甲级联赛",
    "country": "Saudi-Arabia",
    "aliases": [
      "沙特甲级联赛",
      "Division 1"
    ]
  },
  {
    "id": 312,
    "name": "1a Divisió",
    "zh_name": "安道尔甲级联赛",
    "country": "Andorra",
    "aliases": [
      "安道尔甲级联赛",
      "1a Divisió"
    ]
  },
  {
    "id": 314,
    "name": "Cup",
    "zh_name": "波黑杯",
    "country": "Bosnia",
    "aliases": [
      "波黑杯",
      "Cup"
    ]
  },
  {
    "id": 315,
    "name": "Premijer Liga",
    "zh_name": "波黑超级联赛",
    "country": "Bosnia",
    "aliases": [
      "波黑超级联赛",
      "Premijer Liga"
    ]
  },
  {
    "id": 318,
    "name": "1. Division",
    "zh_name": "塞浦路斯甲级联赛",
    "country": "Cyprus",
    "aliases": [
      "塞浦路斯甲级联赛",
      "1. Division"
    ]
  },
  {
    "id": 323,
    "name": "Indian Super League",
    "zh_name": "印度超级联赛",
    "country": "India",
    "aliases": [
      "印度超级联赛",
      "Indian Super League"
    ]
  },
  {
    "id": 330,
    "name": "Premier League",
    "zh_name": "科威特超级联赛",
    "country": "Kuwait",
    "aliases": [
      "科威特超级联赛",
      "Premier League"
    ]
  },
  {
    "id": 332,
    "name": "Super Liga",
    "zh_name": "斯洛伐克超级联赛",
    "country": "Slovakia",
    "aliases": [
      "斯洛伐克超级联赛",
      "Super Liga"
    ]
  },
  {
    "id": 333,
    "name": "Premier League",
    "zh_name": "乌克兰超级联赛",
    "country": "Ukraine",
    "aliases": [
      "乌克兰超级联赛",
      "Premier League"
    ]
  },
  {
    "id": 335,
    "name": "Cup",
    "zh_name": "乌克兰杯",
    "country": "Ukraine",
    "aliases": [
      "乌克兰杯",
      "Cup"
    ]
  },
  {
    "id": 340,
    "name": "V.League 1",
    "zh_name": "越南超级联赛",
    "country": "Vietnam",
    "aliases": [
      "越南超级联赛",
      "V.League 1"
    ]
  },
  {
    "id": 342,
    "name": "Premier League",
    "zh_name": "亚美尼亚超级联赛",
    "country": "Armenia",
    "aliases": [
      "亚美尼亚超级联赛",
      "Premier League"
    ]
  },
  {
    "id": 344,
    "name": "Primera División",
    "zh_name": "玻利维亚甲级联赛",
    "country": "Bolivia",
    "aliases": [
      "玻利维亚甲级联赛",
      "Primera División"
    ]
  },
  {
    "id": 347,
    "name": "Cup",
    "zh_name": "捷克杯",
    "country": "Czech-Republic",
    "aliases": [
      "捷克杯",
      "Cup"
    ]
  },
  {
    "id": 355,
    "name": "First League",
    "zh_name": "黑山甲级联赛",
    "country": "Montenegro",
    "aliases": [
      "黑山甲级联赛",
      "First League"
    ]
  },
  {
    "id": 357,
    "name": "Premier Division",
    "zh_name": "爱超",
    "country": "Ireland",
    "aliases": [
      "爱超",
      "Premier Division"
    ]
  },
  {
    "id": 358,
    "name": "First Division",
    "zh_name": "爱甲",
    "country": "Ireland",
    "aliases": [
      "爱甲",
      "First Division"
    ]
  },
  {
    "id": 359,
    "name": "FAI Cup",
    "zh_name": "爱尔兰足总杯",
    "country": "Ireland",
    "aliases": [
      "爱尔兰足总杯",
      "FAI Cup"
    ]
  },
  {
    "id": 362,
    "name": "A Lyga",
    "zh_name": "立陶宛甲级联赛",
    "country": "Lithuania",
    "aliases": [
      "立陶宛甲级联赛",
      "A Lyga"
    ]
  },
  {
    "id": 365,
    "name": "Virsliga",
    "zh_name": "拉脱维亚超级联赛",
    "country": "Latvia",
    "aliases": [
      "拉脱维亚超级联赛",
      "Virsliga"
    ]
  },
  {
    "id": 367,
    "name": "Meistaradeildin",
    "zh_name": "法罗群岛超级联赛",
    "country": "Faroe-Islands",
    "aliases": [
      "法罗群岛超级联赛",
      "Meistaradeildin"
    ]
  },
  {
    "id": 368,
    "name": "Premier League",
    "zh_name": "新加坡超级联赛",
    "country": "Singapore",
    "aliases": [
      "新加坡超级联赛",
      "Premier League"
    ]
  },
  {
    "id": 369,
    "name": "Super League",
    "zh_name": "乌兹别克斯坦超级联赛",
    "country": "Uzbekistan",
    "aliases": [
      "乌兹别克斯坦超级联赛",
      "Super League"
    ]
  },
  {
    "id": 373,
    "name": "1. SNL",
    "zh_name": "斯洛文尼亚甲级联赛",
    "country": "Slovenia",
    "aliases": [
      "斯洛文尼亚甲级联赛",
      "1. SNL"
    ]
  },
  {
    "id": 375,
    "name": "Cup",
    "zh_name": "斯洛文尼亚杯",
    "country": "Slovenia",
    "aliases": [
      "斯洛文尼亚杯",
      "Cup"
    ]
  },
  {
    "id": 380,
    "name": "Premier League",
    "zh_name": "香港超级联赛",
    "country": "Hong-Kong",
    "aliases": [
      "香港超级联赛",
      "Premier League"
    ]
  },
  {
    "id": 383,
    "name": "Ligat Ha'al",
    "zh_name": "以色列超级联赛",
    "country": "Israel",
    "aliases": [
      "以色列超级联赛",
      "Ligat Ha'al"
    ]
  },
  {
    "id": 387,
    "name": "League",
    "zh_name": "约旦联赛",
    "country": "Jordan",
    "aliases": [
      "约旦联赛",
      "League"
    ]
  },
  {
    "id": 389,
    "name": "Premier League",
    "zh_name": "哈萨克斯坦超级联赛",
    "country": "Kazakhstan",
    "aliases": [
      "哈萨克斯坦超级联赛",
      "Premier League"
    ]
  },
  {
    "id": 394,
    "name": "Super Liga",
    "zh_name": "摩尔多瓦超级联赛",
    "country": "Moldova",
    "aliases": [
      "摩尔多瓦超级联赛",
      "Super Liga"
    ]
  },
  {
    "id": 406,
    "name": "Professional League",
    "zh_name": "阿曼职业联赛",
    "country": "Oman",
    "aliases": [
      "阿曼职业联赛",
      "Professional League"
    ]
  },
  {
    "id": 410,
    "name": "C-League",
    "zh_name": "柬埔寨联赛",
    "country": "Cambodia",
    "aliases": [
      "柬埔寨联赛",
      "C-League"
    ]
  },
  {
    "id": 417,
    "name": "Premier League",
    "zh_name": "巴林超级联赛",
    "country": "Bahrain",
    "aliases": [
      "巴林超级联赛",
      "Premier League"
    ]
  },
  {
    "id": 419,
    "name": "Premyer Liqa",
    "zh_name": "阿塞拜疆超级联赛",
    "country": "Azerbaijan",
    "aliases": [
      "阿塞拜疆超级联赛",
      "Premyer Liqa"
    ]
  },
  {
    "id": 435,
    "name": "Primera División RFEF - Group 1",
    "zh_name": "西班牙足协甲级联赛第1组",
    "country": "Spain",
    "aliases": [
      "西班牙足协甲级联赛第1组",
      "Primera División RFEF - Group 1"
    ]
  },
  {
    "id": 436,
    "name": "Primera División RFEF - Group 2",
    "zh_name": "西班牙足协甲级联赛第2组",
    "country": "Spain",
    "aliases": [
      "西班牙足协甲级联赛第2组",
      "Primera División RFEF - Group 2"
    ]
  },
  {
    "id": 441,
    "name": "Tercera División RFEF - Group 3",
    "zh_name": "西班牙足协丙级联赛第3组",
    "country": "Spain",
    "aliases": [
      "西班牙足协丙级联赛第3组",
      "Tercera División RFEF - Group 3"
    ]
  },
  {
    "id": 442,
    "name": "Tercera División RFEF - Group 4",
    "zh_name": "西班牙足协丙级联赛第4组",
    "country": "Spain",
    "aliases": [
      "西班牙足协丙级联赛第4组",
      "Tercera División RFEF - Group 4"
    ]
  },
  {
    "id": 447,
    "name": "Tercera División RFEF - Group 9",
    "zh_name": "西班牙足协丙级联赛第9组",
    "country": "Spain",
    "aliases": [
      "西班牙足协丙级联赛第9组",
      "Tercera División RFEF - Group 9"
    ]
  },
  {
    "id": 448,
    "name": "Tercera División RFEF - Group 10",
    "zh_name": "西班牙足协丙级联赛第10组",
    "country": "Spain",
    "aliases": [
      "西班牙足协丙级联赛第10组",
      "Tercera División RFEF - Group 10"
    ]
  },
  {
    "id": 450,
    "name": "Tercera División RFEF - Group 12",
    "zh_name": "西班牙足协丙级联赛第12组",
    "country": "Spain",
    "aliases": [
      "西班牙足协丙级联赛第12组",
      "Tercera División RFEF - Group 12"
    ]
  },
  {
    "id": 453,
    "name": "Tercera División RFEF - Group 15",
    "zh_name": "西班牙足协丙级联赛第15组",
    "country": "Spain",
    "aliases": [
      "西班牙足协丙级联赛第15组",
      "Tercera División RFEF - Group 15"
    ]
  },
  {
    "id": 454,
    "name": "Tercera División RFEF - Group 16",
    "zh_name": "西班牙足协丙级联赛第16组",
    "country": "Spain",
    "aliases": [
      "西班牙足协丙级联赛第16组",
      "Tercera División RFEF - Group 16"
    ]
  },
  {
    "id": 455,
    "name": "Tercera División RFEF - Group 17",
    "zh_name": "西班牙足协丙级联赛第17组",
    "country": "Spain",
    "aliases": [
      "西班牙足协丙级联赛第17组",
      "Tercera División RFEF - Group 17"
    ]
  },
  {
    "id": 474,
    "name": "2. Division - Group 2",
    "zh_name": "挪威乙级联赛第2组",
    "country": "Norway",
    "aliases": [
      "挪威乙级联赛第2组",
      "2. Division - Group 2"
    ]
  },
  {
    "id": 491,
    "name": "Løgmanssteypid",
    "zh_name": "法罗群岛杯",
    "country": "Faroe-Islands",
    "aliases": [
      "法罗群岛杯",
      "Løgmanssteypid"
    ]
  },
  {
    "id": 492,
    "name": "Tweede Divisie",
    "zh_name": "荷兰丙级联赛",
    "country": "Netherlands",
    "aliases": [
      "荷兰丙级联赛",
      "Tweede Divisie"
    ]
  },
  {
    "id": 493,
    "name": "UEFA U19 Championship",
    "zh_name": "欧洲U19锦标赛",
    "country": "World",
    "aliases": [
      "欧洲U19锦标赛",
      "UEFA U19 Championship"
    ]
  },
  {
    "id": 494,
    "name": "Super League 2",
    "zh_name": "希腊超级联赛2",
    "country": "Greece",
    "aliases": [
      "希腊超级联赛2",
      "Super League 2"
    ]
  },
  {
    "id": 500,
    "name": "FA Cup",
    "zh_name": "马来西亚足总杯",
    "country": "Malaysia",
    "aliases": [
      "马来西亚足总杯",
      "FA Cup"
    ]
  },
  {
    "id": 501,
    "name": "Copa Paraguay",
    "zh_name": "巴拉圭杯",
    "country": "Paraguay",
    "aliases": [
      "巴拉圭杯",
      "Copa Paraguay"
    ]
  },
  {
    "id": 504,
    "name": "King's Cup",
    "zh_name": "沙特国王杯",
    "country": "Saudi-Arabia",
    "aliases": [
      "沙特国王杯",
      "King's Cup"
    ]
  },
  {
    "id": 509,
    "name": "8 Cup",
    "zh_name": "南非八强杯",
    "country": "South-Africa",
    "aliases": [
      "南非八强杯",
      "8 Cup"
    ]
  },
  {
    "id": 526,
    "name": "Trophée des Champions",
    "zh_name": "法国超级杯",
    "country": "France",
    "aliases": [
      "法国超级杯",
      "Trophée des Champions"
    ]
  },
  {
    "id": 528,
    "name": "Community Shield",
    "zh_name": "社区盾",
    "country": "England",
    "aliases": [
      "社区盾",
      "Community Shield",
      "英社区盾",
      "英格兰社区盾"
    ]
  },
  {
    "id": 529,
    "name": "Super Cup",
    "zh_name": "德超杯",
    "country": "Germany",
    "aliases": [
      "德超杯",
      "Super Cup",
      "德国超级杯"
    ]
  },
  {
    "id": 531,
    "name": "UEFA Super Cup",
    "zh_name": "欧超杯",
    "country": "World",
    "aliases": [
      "欧超杯",
      "UEFA Super Cup",
      "欧洲超级杯"
    ]
  },
  {
    "id": 532,
    "name": "AFC U23 Asian Cup",
    "zh_name": "U23亚洲杯",
    "country": "World",
    "aliases": [
      "U23亚洲杯",
      "AFC U23 Asian Cup"
    ]
  },
  {
    "id": 536,
    "name": "CONCACAF Nations League",
    "zh_name": "中北美国家联赛",
    "country": "World",
    "aliases": [
      "中北美国家联赛",
      "CONCACAF Nations League"
    ]
  },
  {
    "id": 542,
    "name": "Iraqi League",
    "zh_name": "伊拉克联赛",
    "country": "Iraq",
    "aliases": [
      "伊拉克联赛",
      "Iraqi League"
    ]
  },
  {
    "id": 543,
    "name": "Super Cup",
    "zh_name": "荷兰超级杯",
    "country": "Netherlands",
    "aliases": [
      "荷兰超级杯",
      "Super Cup"
    ]
  },
  {
    "id": 547,
    "name": "Super Cup",
    "zh_name": "意大利超级杯",
    "country": "Italy",
    "aliases": [
      "意大利超级杯",
      "Super Cup",
      "意超杯"
    ]
  },
  {
    "id": 550,
    "name": "Super Cup",
    "zh_name": "葡萄牙超级杯",
    "country": "Portugal",
    "aliases": [
      "葡萄牙超级杯",
      "Super Cup"
    ]
  },
  {
    "id": 556,
    "name": "Super Cup",
    "zh_name": "西班牙超级杯",
    "country": "Spain",
    "aliases": [
      "西班牙超级杯",
      "Super Cup"
    ]
  },
  {
    "id": 560,
    "name": "Presidents Cup",
    "zh_name": "阿联酋总统杯",
    "country": "United-Arab-Emirates",
    "aliases": [
      "阿联酋总统杯",
      "Presidents Cup"
    ]
  },
  {
    "id": 587,
    "name": "World Cup - U17",
    "zh_name": "U17世界杯",
    "country": "World",
    "aliases": [
      "U17世界杯",
      "World Cup - U17"
    ]
  },
  {
    "id": 656,
    "name": "Super Cup",
    "zh_name": "保加利亚超级杯",
    "country": "Bulgaria",
    "aliases": [
      "保加利亚超级杯",
      "Super Cup"
    ]
  },
  {
    "id": 661,
    "name": "Cup",
    "zh_name": "立陶宛杯",
    "country": "Lithuania",
    "aliases": [
      "立陶宛杯",
      "Cup"
    ]
  },
  {
    "id": 666,
    "name": "Friendlies Women",
    "zh_name": "女足国际友谊赛",
    "country": "World",
    "aliases": [
      "女足国际友谊赛",
      "Friendlies Women"
    ]
  },
  {
    "id": 667,
    "name": "Friendlies Clubs",
    "zh_name": "俱乐部友谊赛",
    "country": "World",
    "aliases": [
      "俱乐部友谊赛",
      "Friendlies Clubs"
    ]
  },
  {
    "id": 677,
    "name": "QSL Cup",
    "zh_name": "卡塔尔星联赛杯",
    "country": "Qatar",
    "aliases": [
      "卡塔尔星联赛杯",
      "QSL Cup"
    ]
  },
  {
    "id": 680,
    "name": "Cup",
    "zh_name": "斯洛伐克杯",
    "country": "Slovakia",
    "aliases": [
      "斯洛伐克杯",
      "Cup"
    ]
  },
  {
    "id": 702,
    "name": "Premier League 2 Division One",
    "zh_name": "英超U21联赛",
    "country": "England",
    "aliases": [
      "英超U21联赛",
      "Premier League 2 Division One"
    ]
  },
  {
    "id": 716,
    "name": "Senior Shield",
    "zh_name": "香港高级组银牌",
    "country": "Hong-Kong",
    "aliases": [
      "香港高级组银牌",
      "Senior Shield"
    ]
  },
  {
    "id": 727,
    "name": "Super Cup",
    "zh_name": "波兰超级杯",
    "country": "Poland",
    "aliases": [
      "波兰超级杯",
      "Super Cup"
    ]
  },
  {
    "id": 732,
    "name": "Cup",
    "zh_name": "塞尔维亚杯",
    "country": "Serbia",
    "aliases": [
      "塞尔维亚杯",
      "Cup"
    ]
  },
  {
    "id": 735,
    "name": "Copa Federacion",
    "zh_name": "西班牙足协杯",
    "country": "Spain",
    "aliases": [
      "西班牙足协杯",
      "Copa Federacion"
    ]
  },
  {
    "id": 754,
    "name": "Oberliga - Nordost-Nord",
    "zh_name": "德国东北高级联赛",
    "country": "Germany",
    "aliases": [
      "德国东北高级联赛",
      "Oberliga - Nordost-Nord"
    ]
  },
  {
    "id": 758,
    "name": "Premier Division",
    "zh_name": "直布罗陀超级联赛",
    "country": "Gibraltar",
    "aliases": [
      "直布罗陀超级联赛",
      "Premier Division"
    ]
  },
  {
    "id": 761,
    "name": "Cup",
    "zh_name": "列支敦士登杯",
    "country": "Liechtenstein",
    "aliases": [
      "列支敦士登杯",
      "Cup"
    ]
  },
  {
    "id": 772,
    "name": "Leagues Cup",
    "zh_name": "美墨联赛杯",
    "country": "World",
    "aliases": [
      "美墨联赛杯",
      "Leagues Cup"
    ]
  },
  {
    "id": 779,
    "name": "3. Division - Girone 6",
    "zh_name": "挪威丙级联赛第6组",
    "country": "Norway",
    "aliases": [
      "挪威丙级联赛第6组",
      "3. Division - Girone 6"
    ]
  },
  {
    "id": 802,
    "name": "Cup",
    "zh_name": "乌兹别克斯坦杯",
    "country": "Uzbekistan",
    "aliases": [
      "乌兹别克斯坦杯",
      "Cup"
    ]
  },
  {
    "id": 803,
    "name": "Asian Games",
    "zh_name": "亚运男足",
    "country": "World",
    "aliases": [
      "亚运男足",
      "Asian Games",
      "亚运会男足",
      "亚洲运动会男足",
      "亚运男足U23",
      "亚运会足球"
    ]
  },
  {
    "id": 825,
    "name": "Qatar Cup",
    "zh_name": "卡塔尔杯",
    "country": "Qatar",
    "aliases": [
      "卡塔尔杯",
      "Qatar Cup"
    ]
  },
  {
    "id": 831,
    "name": "Super Cup",
    "zh_name": "越南超级杯",
    "country": "Vietnam",
    "aliases": [
      "越南超级杯",
      "Super Cup"
    ]
  },
  {
    "id": 838,
    "name": "Super Cup",
    "zh_name": "约旦超级杯",
    "country": "Jordan",
    "aliases": [
      "约旦超级杯",
      "Super Cup"
    ]
  },
  {
    "id": 849,
    "name": "Baltic Cup",
    "zh_name": "波罗的海杯",
    "country": "World",
    "aliases": [
      "波罗的海杯",
      "Baltic Cup"
    ]
  },
  {
    "id": 850,
    "name": "UEFA U21 Championship - Qualification",
    "zh_name": "U21欧预赛",
    "country": "World",
    "aliases": [
      "U21欧预赛",
      "UEFA U21 Championship - Qualification"
    ]
  },
  {
    "id": 852,
    "name": "Super Cup",
    "zh_name": "塞浦路斯超级杯",
    "country": "Cyprus",
    "aliases": [
      "塞浦路斯超级杯",
      "Super Cup"
    ]
  },
  {
    "id": 857,
    "name": "Campeón de Campeones",
    "zh_name": "墨西哥冠军杯",
    "country": "Mexico",
    "aliases": [
      "墨西哥冠军杯",
      "Campeón de Campeones"
    ]
  },
  {
    "id": 860,
    "name": "Arab Cup",
    "zh_name": "阿拉伯杯",
    "country": "World",
    "aliases": [
      "阿拉伯杯",
      "Arab Cup"
    ]
  },
  {
    "id": 865,
    "name": "Liga 3",
    "zh_name": "葡萄牙丙级联赛",
    "country": "Portugal",
    "aliases": [
      "葡萄牙丙级联赛",
      "Liga 3"
    ]
  },
  {
    "id": 871,
    "name": "Premier League Cup",
    "zh_name": "英超联赛杯",
    "country": "England",
    "aliases": [
      "英超联赛杯",
      "Premier League Cup"
    ]
  },
  {
    "id": 874,
    "name": "Australia Cup",
    "zh_name": "澳大利亚杯",
    "country": "Australia",
    "aliases": [
      "澳大利亚杯",
      "Australia Cup"
    ]
  },
  {
    "id": 875,
    "name": "Segunda División RFEF - Group 1",
    "zh_name": "西班牙足协乙级联赛第1组",
    "country": "Spain",
    "aliases": [
      "西班牙足协乙级联赛第1组",
      "Segunda División RFEF - Group 1"
    ]
  },
  {
    "id": 876,
    "name": "Segunda División RFEF - Group 2",
    "zh_name": "西班牙足协乙级联赛第2组",
    "country": "Spain",
    "aliases": [
      "西班牙足协乙级联赛第2组",
      "Segunda División RFEF - Group 2"
    ]
  },
  {
    "id": 885,
    "name": "Campeones Cup",
    "zh_name": "美墨冠军杯",
    "country": "World",
    "aliases": [
      "美墨冠军杯",
      "Campeones Cup"
    ]
  },
  {
    "id": 886,
    "name": "UEFA U17 Championship - Qualification",
    "zh_name": "欧洲U17锦标赛预选赛",
    "country": "World",
    "aliases": [
      "欧洲U17锦标赛预选赛",
      "UEFA U17 Championship - Qualification"
    ]
  },
  {
    "id": 893,
    "name": "UEFA U19 Championship - Qualification",
    "zh_name": "欧洲U19锦标赛预选赛",
    "country": "World",
    "aliases": [
      "欧洲U19锦标赛预选赛",
      "UEFA U19 Championship - Qualification"
    ]
  },
  {
    "id": 897,
    "name": "Asian Cup Women",
    "zh_name": "女足亚洲杯",
    "country": "World",
    "aliases": [
      "女足亚洲杯",
      "Asian Cup Women"
    ]
  },
  {
    "id": 916,
    "name": "Kirin Cup",
    "zh_name": "麒麟杯",
    "country": "World",
    "aliases": [
      "麒麟杯",
      "Kirin Cup"
    ]
  },
  {
    "id": 917,
    "name": "Copa Ecuador",
    "zh_name": "厄瓜多尔杯",
    "country": "Ecuador",
    "aliases": [
      "厄瓜多尔杯",
      "Copa Ecuador"
    ]
  },
  {
    "id": 919,
    "name": "Mediterranean Games",
    "zh_name": "地中海运动会足球赛",
    "country": "World",
    "aliases": [
      "地中海运动会足球赛",
      "Mediterranean Games"
    ]
  },
  {
    "id": 924,
    "name": "Piala Presiden",
    "zh_name": "印尼总统杯",
    "country": "Indonesia",
    "aliases": [
      "印尼总统杯",
      "Piala Presiden"
    ]
  },
  {
    "id": 930,
    "name": "Copa Uruguay",
    "zh_name": "乌拉圭杯",
    "country": "Uruguay",
    "aliases": [
      "乌拉圭杯",
      "Copa Uruguay"
    ]
  },
  {
    "id": 931,
    "name": "Non League Premier - Southern Central",
    "zh_name": "英格兰南部超级联赛中区",
    "country": "England",
    "aliases": [
      "英格兰南部超级联赛中区",
      "Non League Premier - Southern Central"
    ]
  },
  {
    "id": 937,
    "name": "Emirates Cup",
    "zh_name": "酋长杯",
    "country": "World",
    "aliases": [
      "酋长杯",
      "Emirates Cup"
    ]
  },
  {
    "id": 943,
    "name": "Serie C - Girone C",
    "zh_name": "意丙联赛C组",
    "country": "Italy",
    "aliases": [
      "意丙联赛C组",
      "Serie C - Girone C"
    ]
  },
  {
    "id": 952,
    "name": "AFC U23 Asian Cup - Qualification",
    "zh_name": "U23亚洲杯预选赛",
    "country": "World",
    "aliases": [
      "U23亚洲杯预选赛",
      "AFC U23 Asian Cup - Qualification"
    ]
  },
  {
    "id": 964,
    "name": "Copa de la División Profesional",
    "zh_name": "玻利维亚职业联赛杯",
    "country": "Bolivia",
    "aliases": [
      "玻利维亚职业联赛杯",
      "Copa de la División Profesional"
    ]
  },
  {
    "id": 1022,
    "name": "Premier League - Summer Series",
    "zh_name": "英超夏季系列赛",
    "country": "England",
    "aliases": [
      "英超夏季系列赛",
      "Premier League - Summer Series"
    ]
  },
  {
    "id": 1039,
    "name": "Premier League International Cup",
    "zh_name": "英超国际杯",
    "country": "World",
    "aliases": [
      "英超国际杯",
      "Premier League International Cup"
    ]
  },
  {
    "id": 1129,
    "name": "ASEAN Club Championship",
    "zh_name": "东盟俱乐部锦标赛",
    "country": "World",
    "aliases": [
      "东盟俱乐部锦标赛",
      "ASEAN Club Championship"
    ]
  },
  {
    "id": 1156,
    "name": "National League Cup",
    "zh_name": "英格兰全国联赛杯",
    "country": "England",
    "aliases": [
      "英格兰全国联赛杯",
      "National League Cup"
    ]
  },
  {
    "id": 1168,
    "name": "FIFA Intercontinental Cup",
    "zh_name": "洲际杯",
    "country": "World",
    "aliases": [
      "洲际杯",
      "FIFA Intercontinental Cup",
      "FIFA洲际杯"
    ]
  },
  {
    "id": 1178,
    "name": "Super Copa International",
    "zh_name": "阿根廷超级杯",
    "country": "Argentina",
    "aliases": [
      "阿根廷超级杯",
      "Super Copa International"
    ]
  },
  {
    "id": 1197,
    "name": "FA Cup",
    "zh_name": "阿曼杯",
    "country": "Oman",
    "aliases": [
      "阿曼杯",
      "FA Cup"
    ]
  },
  {
    "id": 1199,
    "name": "League Cup",
    "zh_name": "香港联赛杯",
    "country": "Hong-Kong",
    "aliases": [
      "香港联赛杯",
      "League Cup"
    ]
  },
  {
    "id": 1201,
    "name": "IFA Shield",
    "zh_name": "印度IFA盾",
    "country": "India",
    "aliases": [
      "印度IFA盾",
      "IFA Shield"
    ]
  },
  {
    "id": 1208,
    "name": "Arabian Gulf Cup U23",
    "zh_name": "海湾U23杯",
    "country": "World",
    "aliases": [
      "海湾U23杯",
      "Arabian Gulf Cup U23"
    ]
  },
  {
    "id": 1220,
    "name": "Copa De La Liga",
    "zh_name": "智利联赛杯",
    "country": "Chile",
    "aliases": [
      "智利联赛杯",
      "Copa De La Liga"
    ]
  },
  {
    "id": 1222,
    "name": "FIFA Series",
    "zh_name": "FIFA系列",
    "country": "World",
    "aliases": [
      "FIFA系列",
      "FIFA Series"
    ]
  },
  {
    "id": 1235,
    "name": "J2/J3 League",
    "zh_name": "日乙丙联赛",
    "country": "Japan",
    "aliases": [
      "日乙丙联赛",
      "J2/J3 League"
    ]
  },
  {
    "id": 1236,
    "name": "Como Cup",
    "zh_name": "科莫杯",
    "country": "World",
    "aliases": [
      "科莫杯",
      "Como Cup"
    ]
  },
  {
    "id": 1245,
    "name": "Asian Games Women",
    "zh_name": "亚运女足",
    "country": "World",
    "aliases": [
      "亚运女足",
      "Asian Games Women",
      "亚运会女足",
      "亚洲运动会女足"
    ]
  },
  {
    "id": 1247,
    "name": "FIFA Asean Cup",
    "zh_name": "FIFA东南亚杯",
    "country": "World",
    "aliases": [
      "FIFA东南亚杯",
      "FIFA Asean Cup"
    ]
  }
];

const TEAMS_DATA = [
  {
    "id": 1062,
    "name": "Atletico-MG",
    "zh_name": "米内罗竞技",
    "country": "Brazil",
    "aliases": [
      "米内罗竞技",
      "Atletico-MG",
      "米竞技"
    ]
  },
  {
    "id": 121,
    "name": "Palmeiras",
    "zh_name": "帕尔梅拉斯",
    "country": "Brazil",
    "aliases": [
      "帕尔梅拉斯",
      "Palmeiras",
      "帕梅拉斯"
    ]
  },
  {
    "id": 124,
    "name": "Fluminense",
    "zh_name": "弗鲁米嫩塞",
    "country": "Brazil",
    "aliases": [
      "弗鲁米嫩塞",
      "Fluminense",
      "弗鲁米嫩"
    ]
  },
  {
    "id": 327,
    "name": "Bodo/Glimt",
    "zh_name": "博德闪耀",
    "country": "Norway",
    "aliases": [
      "博德闪耀",
      "Bodo/Glimt"
    ]
  },
  {
    "id": 127,
    "name": "Flamengo",
    "zh_name": "弗拉门戈",
    "country": "Brazil",
    "aliases": [
      "弗拉门戈",
      "Flamengo"
    ]
  },
  {
    "id": 126,
    "name": "Sao Paulo",
    "zh_name": "圣保罗",
    "country": "Brazil",
    "aliases": [
      "圣保罗",
      "Sao Paulo"
    ]
  },
  {
    "id": 131,
    "name": "Corinthians",
    "zh_name": "科林蒂安",
    "country": "Brazil",
    "aliases": [
      "科林蒂安",
      "Corinthians"
    ]
  },
  {
    "id": 130,
    "name": "Gremio",
    "zh_name": "格雷米奥",
    "country": "Brazil",
    "aliases": [
      "格雷米奥",
      "Gremio"
    ]
  },
  {
    "id": 794,
    "name": "RB Bragantino",
    "zh_name": "布拉干蒂诺红牛",
    "country": "Brazil",
    "aliases": [
      "布拉干蒂诺红牛",
      "RB Bragantino",
      "布拉干蒂诺RB",
      "布拉甘蒂诺红牛",
      "瑞模贝雷"
    ]
  },
  {
    "id": 42,
    "name": "Arsenal",
    "zh_name": "阿森纳",
    "country": "England",
    "aliases": [
      "阿森纳",
      "Arsenal"
    ]
  },
  {
    "id": 543,
    "name": "Real Betis",
    "zh_name": "皇家贝蒂斯",
    "country": "Spain",
    "aliases": [
      "皇家贝蒂斯",
      "Real Betis",
      "贝蒂斯"
    ]
  },
  {
    "id": 541,
    "name": "Real Madrid",
    "zh_name": "皇家马德里",
    "country": "Spain",
    "aliases": [
      "皇家马德里",
      "Real Madrid",
      "皇马"
    ]
  },
  {
    "id": 66,
    "name": "Aston Villa",
    "zh_name": "维拉",
    "country": "England",
    "aliases": [
      "维拉",
      "Aston Villa",
      "阿斯顿维拉"
    ]
  },
  {
    "id": 529,
    "name": "Barcelona",
    "zh_name": "巴塞罗那",
    "country": "Spain",
    "aliases": [
      "巴塞罗那",
      "Barcelona",
      "巴萨"
    ]
  },
  {
    "id": 530,
    "name": "Atletico Madrid",
    "zh_name": "马德里竞技",
    "country": "Spain",
    "aliases": [
      "马德里竞技",
      "Atletico Madrid",
      "马竞"
    ]
  },
  {
    "id": 217,
    "name": "SC Braga",
    "zh_name": "布拉加",
    "country": "Portugal",
    "aliases": [
      "布拉加",
      "SC Braga"
    ]
  },
  {
    "id": 569,
    "name": "Club Brugge KV",
    "zh_name": "布鲁日",
    "country": "Belgium",
    "aliases": [
      "布鲁日",
      "Club Brugge KV"
    ]
  },
  {
    "id": 505,
    "name": "Inter",
    "zh_name": "国际米兰",
    "country": "Italy",
    "aliases": [
      "国际米兰",
      "Inter",
      "国际"
    ]
  },
  {
    "id": 133,
    "name": "Vasco DA Gama",
    "zh_name": "瓦斯科达伽马",
    "country": "Brazil",
    "aliases": [
      "瓦斯科达伽马",
      "Vasco DA Gama",
      "达伽马"
    ]
  },
  {
    "id": 554,
    "name": "Anderlecht",
    "zh_name": "安德莱赫特",
    "country": "Belgium",
    "aliases": [
      "安德莱赫特",
      "Anderlecht",
      "安德莱"
    ]
  },
  {
    "id": 135,
    "name": "Cruzeiro",
    "zh_name": "克鲁塞罗",
    "country": "Brazil",
    "aliases": [
      "克鲁塞罗",
      "Cruzeiro"
    ]
  },
  {
    "id": 85,
    "name": "Paris Saint Germain",
    "zh_name": "巴黎圣日耳曼",
    "country": "France",
    "aliases": [
      "巴黎圣日耳曼",
      "Paris Saint Germain",
      "巴黎圣曼"
    ]
  },
  {
    "id": 40,
    "name": "Liverpool",
    "zh_name": "利物浦",
    "country": "England",
    "aliases": [
      "利物浦",
      "Liverpool"
    ]
  },
  {
    "id": 497,
    "name": "AS Roma",
    "zh_name": "罗马",
    "country": "Italy",
    "aliases": [
      "罗马",
      "AS Roma"
    ]
  },
  {
    "id": 499,
    "name": "Atalanta",
    "zh_name": "亚特兰大",
    "country": "Italy",
    "aliases": [
      "亚特兰大",
      "Atalanta"
    ]
  },
  {
    "id": 1393,
    "name": "Union St. Gilloise",
    "zh_name": "圣吉罗斯",
    "country": "Belgium",
    "aliases": [
      "圣吉罗斯",
      "Union St. Gilloise",
      "圣吉联合",
      "圣吉罗斯联合"
    ]
  },
  {
    "id": 435,
    "name": "River Plate",
    "zh_name": "河床",
    "country": "Argentina",
    "aliases": [
      "河床",
      "River Plate"
    ]
  },
  {
    "id": 50,
    "name": "Manchester City",
    "zh_name": "曼城",
    "country": "England",
    "aliases": [
      "曼城",
      "Manchester City",
      "曼彻斯特城"
    ]
  },
  {
    "id": 496,
    "name": "Juventus",
    "zh_name": "尤文图斯",
    "country": "Italy",
    "aliases": [
      "尤文图斯",
      "Juventus",
      "尤文"
    ]
  },
  {
    "id": 502,
    "name": "Fiorentina",
    "zh_name": "佛罗伦萨",
    "country": "Italy",
    "aliases": [
      "佛罗伦萨",
      "Fiorentina"
    ]
  },
  {
    "id": 194,
    "name": "Ajax",
    "zh_name": "阿贾克斯",
    "country": "Netherlands",
    "aliases": [
      "阿贾克斯",
      "Ajax"
    ]
  },
  {
    "id": 211,
    "name": "Benfica",
    "zh_name": "本菲卡",
    "country": "Portugal",
    "aliases": [
      "本菲卡",
      "Benfica"
    ]
  },
  {
    "id": 201,
    "name": "AZ Alkmaar",
    "zh_name": "阿尔克马尔",
    "country": "Netherlands",
    "aliases": [
      "阿尔克马尔",
      "AZ Alkmaar",
      "阿尔克马"
    ]
  },
  {
    "id": 257,
    "name": "Rangers",
    "zh_name": "格拉斯哥流浪者",
    "country": "Scotland",
    "aliases": [
      "格拉斯哥流浪者",
      "Rangers",
      "流浪者"
    ]
  },
  {
    "id": 118,
    "name": "Bahia",
    "zh_name": "巴伊亚",
    "country": "Brazil",
    "aliases": [
      "巴伊亚",
      "Bahia"
    ]
  },
  {
    "id": 247,
    "name": "Celtic",
    "zh_name": "凯尔特人",
    "country": "Scotland",
    "aliases": [
      "凯尔特人",
      "Celtic"
    ]
  },
  {
    "id": 631,
    "name": "Gent",
    "zh_name": "根特",
    "country": "Belgium",
    "aliases": [
      "根特",
      "Gent"
    ]
  },
  {
    "id": 450,
    "name": "Estudiantes L.P.",
    "zh_name": "拉普拉塔大学生",
    "country": "Argentina",
    "aliases": [
      "拉普拉塔大学生",
      "Estudiantes L.P.",
      "拉普大学"
    ]
  },
  {
    "id": 436,
    "name": "Racing Club",
    "zh_name": "竞技",
    "country": "Argentina",
    "aliases": [
      "竞技",
      "Racing Club",
      "竞技俱乐部"
    ]
  },
  {
    "id": 49,
    "name": "Chelsea",
    "zh_name": "切尔西",
    "country": "England",
    "aliases": [
      "切尔西",
      "Chelsea"
    ]
  },
  {
    "id": 47,
    "name": "Tottenham",
    "zh_name": "托特纳姆热刺",
    "country": "England",
    "aliases": [
      "托特纳姆热刺",
      "Tottenham",
      "热刺"
    ]
  },
  {
    "id": 52,
    "name": "Crystal Palace",
    "zh_name": "水晶宫",
    "country": "England",
    "aliases": [
      "水晶宫",
      "Crystal Palace"
    ]
  },
  {
    "id": 446,
    "name": "Lanus",
    "zh_name": "拉努斯",
    "country": "Argentina",
    "aliases": [
      "拉努斯",
      "Lanus"
    ]
  },
  {
    "id": 157,
    "name": "Bayern München",
    "zh_name": "拜仁",
    "country": "Germany",
    "aliases": [
      "拜仁",
      "Bayern München",
      "拜仁慕尼黑"
    ]
  },
  {
    "id": 319,
    "name": "Brann",
    "zh_name": "布兰",
    "country": "Norway",
    "aliases": [
      "布兰",
      "Brann"
    ]
  },
  {
    "id": 33,
    "name": "Manchester United",
    "zh_name": "曼联",
    "country": "England",
    "aliases": [
      "曼联",
      "Manchester United",
      "曼彻斯特联"
    ]
  },
  {
    "id": 451,
    "name": "Boca Juniors",
    "zh_name": "博卡青年",
    "country": "Argentina",
    "aliases": [
      "博卡青年",
      "Boca Juniors"
    ]
  },
  {
    "id": 80,
    "name": "Lyon",
    "zh_name": "里昂",
    "country": "France",
    "aliases": [
      "里昂",
      "Lyon"
    ]
  },
  {
    "id": 79,
    "name": "Lille",
    "zh_name": "里尔",
    "country": "France",
    "aliases": [
      "里尔",
      "Lille"
    ]
  },
  {
    "id": 531,
    "name": "Athletic Club",
    "zh_name": "毕尔巴鄂",
    "country": "Spain",
    "aliases": [
      "毕尔巴鄂",
      "Athletic Club",
      "毕尔巴鄂竞技"
    ]
  },
  {
    "id": 500,
    "name": "Bologna",
    "zh_name": "博洛尼亚",
    "country": "Italy",
    "aliases": [
      "博洛尼亚",
      "Bologna"
    ]
  },
  {
    "id": 538,
    "name": "Celta Vigo",
    "zh_name": "塞尔塔",
    "country": "Spain",
    "aliases": [
      "塞尔塔",
      "Celta Vigo",
      "维戈塞尔塔"
    ]
  },
  {
    "id": 375,
    "name": "Malmo FF",
    "zh_name": "马尔默",
    "country": "Sweden",
    "aliases": [
      "马尔默",
      "Malmo FF"
    ]
  },
  {
    "id": 165,
    "name": "Borussia Dortmund",
    "zh_name": "多特蒙德",
    "country": "Germany",
    "aliases": [
      "多特蒙德",
      "Borussia Dortmund",
      "多特"
    ]
  },
  {
    "id": 548,
    "name": "Real Sociedad",
    "zh_name": "皇家社会",
    "country": "Spain",
    "aliases": [
      "皇家社会",
      "Real Sociedad"
    ]
  },
  {
    "id": 41,
    "name": "Southampton",
    "zh_name": "南安普敦",
    "country": "England",
    "aliases": [
      "南安普敦",
      "Southampton",
      "南安普顿"
    ]
  },
  {
    "id": 489,
    "name": "AC Milan",
    "zh_name": "AC米兰",
    "country": "Italy",
    "aliases": [
      "AC米兰",
      "AC Milan",
      "米兰"
    ]
  },
  {
    "id": 168,
    "name": "Bayer Leverkusen",
    "zh_name": "勒沃库森",
    "country": "Germany",
    "aliases": [
      "勒沃库森",
      "Bayer Leverkusen"
    ]
  },
  {
    "id": 209,
    "name": "Feyenoord",
    "zh_name": "费耶诺德",
    "country": "Netherlands",
    "aliases": [
      "费耶诺德",
      "Feyenoord"
    ]
  },
  {
    "id": 212,
    "name": "FC Porto",
    "zh_name": "波尔图",
    "country": "Portugal",
    "aliases": [
      "波尔图",
      "FC Porto"
    ]
  },
  {
    "id": 228,
    "name": "Sporting CP",
    "zh_name": "葡萄牙体育",
    "country": "Portugal",
    "aliases": [
      "葡萄牙体育",
      "Sporting CP",
      "里斯本",
      "里斯本竞技"
    ]
  },
  {
    "id": 136,
    "name": "Vitoria",
    "zh_name": "维多利亚",
    "country": "Brazil",
    "aliases": [
      "维多利亚",
      "Vitoria"
    ]
  },
  {
    "id": 492,
    "name": "Napoli",
    "zh_name": "那不勒斯",
    "country": "Italy",
    "aliases": [
      "那不勒斯",
      "Napoli"
    ]
  },
  {
    "id": 533,
    "name": "Villarreal",
    "zh_name": "比利亚雷",
    "country": "Spain",
    "aliases": [
      "比利亚雷",
      "Villarreal",
      "比利亚雷亚尔"
    ]
  },
  {
    "id": 91,
    "name": "Monaco",
    "zh_name": "摩纳哥",
    "country": "France",
    "aliases": [
      "摩纳哥",
      "Monaco"
    ]
  },
  {
    "id": 172,
    "name": "VfB Stuttgart",
    "zh_name": "斯图加特",
    "country": "Germany",
    "aliases": [
      "斯图加特",
      "VfB Stuttgart"
    ]
  },
  {
    "id": 46,
    "name": "Leicester",
    "zh_name": "莱斯特城",
    "country": "England",
    "aliases": [
      "莱斯特城",
      "Leicester",
      "莱切斯特"
    ]
  },
  {
    "id": 197,
    "name": "PSV Eindhoven",
    "zh_name": "埃因霍温",
    "country": "Netherlands",
    "aliases": [
      "埃因霍温",
      "PSV Eindhoven",
      "PSV埃因霍温"
    ]
  },
  {
    "id": 65,
    "name": "Nottingham Forest",
    "zh_name": "诺丁汉",
    "country": "England",
    "aliases": [
      "诺丁汉",
      "Nottingham Forest",
      "诺丁汉森林"
    ]
  },
  {
    "id": 1603,
    "name": "Vancouver Whitecaps",
    "zh_name": "温哥华白浪",
    "country": "Canada",
    "aliases": [
      "温哥华白浪",
      "Vancouver Whitecaps",
      "温哥华"
    ]
  },
  {
    "id": 728,
    "name": "Rayo Vallecano",
    "zh_name": "巴列卡诺",
    "country": "Spain",
    "aliases": [
      "巴列卡诺",
      "Rayo Vallecano"
    ]
  },
  {
    "id": 120,
    "name": "Botafogo",
    "zh_name": "博塔弗戈",
    "country": "Brazil",
    "aliases": [
      "博塔弗戈",
      "Botafogo"
    ]
  },
  {
    "id": 742,
    "name": "Genk",
    "zh_name": "亨克",
    "country": "Belgium",
    "aliases": [
      "亨克",
      "Genk"
    ]
  },
  {
    "id": 254,
    "name": "Heart Of Midlothian",
    "zh_name": "哈茨",
    "country": "Scotland",
    "aliases": [
      "哈茨",
      "Heart Of Midlothian"
    ]
  },
  {
    "id": 415,
    "name": "Twente",
    "zh_name": "特温特",
    "country": "Netherlands",
    "aliases": [
      "特温特",
      "Twente"
    ]
  },
  {
    "id": 128,
    "name": "Santos",
    "zh_name": "桑托斯",
    "country": "Brazil",
    "aliases": [
      "桑托斯",
      "Santos"
    ]
  },
  {
    "id": 9568,
    "name": "Inter Miami",
    "zh_name": "迈阿密国际",
    "country": "USA",
    "aliases": [
      "迈阿密国际",
      "Inter Miami",
      "国际迈阿密"
    ]
  },
  {
    "id": 2242,
    "name": "FC Cincinnati",
    "zh_name": "FC辛辛那提",
    "country": "USA",
    "aliases": [
      "FC辛辛那提",
      "FC Cincinnati",
      "辛辛那提",
      "辛辛那提FC"
    ]
  },
  {
    "id": 437,
    "name": "Rosario Central",
    "zh_name": "罗萨里奥中央",
    "country": "Argentina",
    "aliases": [
      "罗萨里奥中央",
      "Rosario Central",
      "罗萨里奥"
    ]
  },
  {
    "id": 487,
    "name": "Lazio",
    "zh_name": "拉齐奥",
    "country": "Italy",
    "aliases": [
      "拉齐奥",
      "Lazio"
    ]
  },
  {
    "id": 34,
    "name": "Newcastle",
    "zh_name": "纽卡斯尔",
    "country": "England",
    "aliases": [
      "纽卡斯尔",
      "Newcastle",
      "纽卡斯尔联"
    ]
  },
  {
    "id": 547,
    "name": "Girona",
    "zh_name": "赫罗纳",
    "country": "Spain",
    "aliases": [
      "赫罗纳",
      "Girona"
    ]
  },
  {
    "id": 1616,
    "name": "Los Angeles FC",
    "zh_name": "洛杉矶FC",
    "country": "USA",
    "aliases": [
      "洛杉矶FC",
      "Los Angeles FC"
    ]
  },
  {
    "id": 18310,
    "name": "Charlotte",
    "zh_name": "夏洛特FC",
    "country": "USA",
    "aliases": [
      "夏洛特FC",
      "Charlotte"
    ]
  },
  {
    "id": 160,
    "name": "SC Freiburg",
    "zh_name": "弗赖堡",
    "country": "Germany",
    "aliases": [
      "弗赖堡",
      "SC Freiburg"
    ]
  },
  {
    "id": 1595,
    "name": "Seattle Sounders",
    "zh_name": "西雅图海湾人",
    "country": "USA",
    "aliases": [
      "西雅图海湾人",
      "Seattle Sounders",
      "西雅图"
    ]
  },
  {
    "id": 1613,
    "name": "Columbus Crew",
    "zh_name": "哥伦布机员",
    "country": "USA",
    "aliases": [
      "哥伦布机员",
      "Columbus Crew",
      "哥伦布"
    ]
  },
  {
    "id": 1604,
    "name": "New York City FC",
    "zh_name": "纽约城",
    "country": "USA",
    "aliases": [
      "纽约城",
      "New York City FC"
    ]
  },
  {
    "id": 534,
    "name": "Las Palmas",
    "zh_name": "拉斯帕尔马斯",
    "country": "Spain",
    "aliases": [
      "拉斯帕尔马斯",
      "Las Palmas"
    ]
  },
  {
    "id": 1612,
    "name": "Minnesota United FC",
    "zh_name": "明尼苏达联",
    "country": "USA",
    "aliases": [
      "明尼苏达联",
      "Minnesota United FC",
      "明尼苏达"
    ]
  },
  {
    "id": 70,
    "name": "Middlesbrough",
    "zh_name": "米堡",
    "country": "England",
    "aliases": [
      "米堡",
      "Middlesbrough",
      "米德尔斯堡"
    ]
  },
  {
    "id": 1617,
    "name": "Portland Timbers",
    "zh_name": "波特兰伐木者",
    "country": "USA",
    "aliases": [
      "波特兰伐木者",
      "Portland Timbers",
      "波特兰",
      "波特兰伐木工"
    ]
  },
  {
    "id": 1606,
    "name": "Real Salt Lake",
    "zh_name": "皇家盐湖城",
    "country": "USA",
    "aliases": [
      "皇家盐湖城",
      "Real Salt Lake",
      "盐湖城"
    ]
  },
  {
    "id": 329,
    "name": "Molde",
    "zh_name": "莫尔德",
    "country": "Norway",
    "aliases": [
      "莫尔德",
      "Molde"
    ]
  },
  {
    "id": 1598,
    "name": "Orlando City SC",
    "zh_name": "奥兰多城",
    "country": "USA",
    "aliases": [
      "奥兰多城",
      "Orlando City SC",
      "奥兰多"
    ]
  },
  {
    "id": 84,
    "name": "Nice",
    "zh_name": "尼斯",
    "country": "France",
    "aliases": [
      "尼斯",
      "Nice"
    ]
  },
  {
    "id": 48,
    "name": "West Ham",
    "zh_name": "西汉姆联",
    "country": "England",
    "aliases": [
      "西汉姆联",
      "West Ham"
    ]
  },
  {
    "id": 546,
    "name": "Getafe",
    "zh_name": "赫塔费",
    "country": "Spain",
    "aliases": [
      "赫塔费",
      "Getafe"
    ]
  },
  {
    "id": 169,
    "name": "Eintracht Frankfurt",
    "zh_name": "法兰克福",
    "country": "Germany",
    "aliases": [
      "法兰克福",
      "Eintracht Frankfurt"
    ]
  },
  {
    "id": 76,
    "name": "Swansea",
    "zh_name": "斯旺西",
    "country": "Wales",
    "aliases": [
      "斯旺西",
      "Swansea"
    ]
  },
  {
    "id": 39,
    "name": "Wolves",
    "zh_name": "狼队",
    "country": "England",
    "aliases": [
      "狼队",
      "Wolves",
      "伍尔弗汉普顿"
    ]
  },
  {
    "id": 35,
    "name": "Bournemouth",
    "zh_name": "伯恩茅斯",
    "country": "England",
    "aliases": [
      "伯恩茅斯",
      "Bournemouth",
      "AFC伯恩茅斯"
    ]
  },
  {
    "id": 51,
    "name": "Brighton",
    "zh_name": "布莱顿",
    "country": "England",
    "aliases": [
      "布莱顿",
      "Brighton"
    ]
  },
  {
    "id": 720,
    "name": "Valladolid",
    "zh_name": "巴利亚多利德",
    "country": "Spain",
    "aliases": [
      "巴利亚多利德",
      "Valladolid",
      "巴拉多利德"
    ]
  },
  {
    "id": 537,
    "name": "Leganes",
    "zh_name": "莱加内斯",
    "country": "Spain",
    "aliases": [
      "莱加内斯",
      "Leganes"
    ]
  },
  {
    "id": 1605,
    "name": "Los Angeles Galaxy",
    "zh_name": "洛杉矶银河",
    "country": "USA",
    "aliases": [
      "洛杉矶银河",
      "Los Angeles Galaxy",
      "洛城银河"
    ]
  },
  {
    "id": 57,
    "name": "Ipswich",
    "zh_name": "伊普斯",
    "country": "England",
    "aliases": [
      "伊普斯",
      "Ipswich",
      "伊普斯维奇"
    ]
  },
  {
    "id": 1602,
    "name": "New York Red Bulls",
    "zh_name": "纽约红牛",
    "country": "USA",
    "aliases": [
      "纽约红牛",
      "New York Red Bulls"
    ]
  },
  {
    "id": 741,
    "name": "Cercle Brugge",
    "zh_name": "色格拉布鲁日",
    "country": "Belgium",
    "aliases": [
      "色格拉布鲁日",
      "Cercle Brugge"
    ]
  },
  {
    "id": 1600,
    "name": "Houston Dynamo",
    "zh_name": "休斯敦迪纳摩",
    "country": "USA",
    "aliases": [
      "休斯敦迪纳摩",
      "Houston Dynamo",
      "休斯顿迪纳摩",
      "休斯敦"
    ]
  },
  {
    "id": 1599,
    "name": "Philadelphia Union",
    "zh_name": "费城联合",
    "country": "USA",
    "aliases": [
      "费城联合",
      "Philadelphia Union",
      "费城"
    ]
  },
  {
    "id": 1609,
    "name": "New England Revolution",
    "zh_name": "新英格兰革命",
    "country": "USA",
    "aliases": [
      "新英格兰革命",
      "New England Revolution",
      "新英格兰"
    ]
  },
  {
    "id": 895,
    "name": "Como",
    "zh_name": "科莫",
    "country": "Italy",
    "aliases": [
      "科莫",
      "Como"
    ]
  },
  {
    "id": 7848,
    "name": "Mirassol",
    "zh_name": "米拉索尔",
    "country": "Brazil",
    "aliases": [
      "米拉索尔",
      "Mirassol"
    ]
  },
  {
    "id": 1597,
    "name": "FC Dallas",
    "zh_name": "FC达拉斯",
    "country": "USA",
    "aliases": [
      "FC达拉斯",
      "FC Dallas",
      "达拉斯",
      "达拉斯FC"
    ]
  },
  {
    "id": 249,
    "name": "Hibernian",
    "zh_name": "希伯尼安",
    "country": "Scotland",
    "aliases": [
      "希伯尼安",
      "Hibernian"
    ]
  },
  {
    "id": 1608,
    "name": "Atlanta United FC",
    "zh_name": "亚特兰大联",
    "country": "USA",
    "aliases": [
      "亚特兰大联",
      "Atlanta United FC",
      "亚特联"
    ]
  },
  {
    "id": 1607,
    "name": "Chicago Fire",
    "zh_name": "芝加哥火焰",
    "country": "USA",
    "aliases": [
      "芝加哥火焰",
      "Chicago Fire",
      "芝加哥"
    ]
  },
  {
    "id": 9569,
    "name": "Nashville SC",
    "zh_name": "纳什维尔SC",
    "country": "USA",
    "aliases": [
      "纳什维尔SC",
      "Nashville SC",
      "纳什维尔"
    ]
  },
  {
    "id": 20787,
    "name": "St. Louis City",
    "zh_name": "圣路易斯城",
    "country": "USA",
    "aliases": [
      "圣路易斯城",
      "St. Louis City",
      "圣路易斯"
    ]
  },
  {
    "id": 58,
    "name": "Millwall",
    "zh_name": "米尔沃尔",
    "country": "England",
    "aliases": [
      "米尔沃尔",
      "Millwall"
    ]
  },
  {
    "id": 1596,
    "name": "San Jose Earthquakes",
    "zh_name": "圣何塞地震",
    "country": "USA",
    "aliases": [
      "圣何塞地震",
      "San Jose Earthquakes",
      "圣何塞"
    ]
  },
  {
    "id": 1610,
    "name": "Colorado Rapids",
    "zh_name": "科罗拉多急流",
    "country": "USA",
    "aliases": [
      "科罗拉多急流",
      "Colorado Rapids",
      "科罗拉多"
    ]
  },
  {
    "id": 456,
    "name": "Talleres Cordoba",
    "zh_name": "塔勒瑞斯",
    "country": "Argentina",
    "aliases": [
      "塔勒瑞斯",
      "Talleres Cordoba"
    ]
  },
  {
    "id": 460,
    "name": "San Lorenzo",
    "zh_name": "圣洛伦索",
    "country": "Argentina",
    "aliases": [
      "圣洛伦索",
      "San Lorenzo"
    ]
  },
  {
    "id": 81,
    "name": "Marseille",
    "zh_name": "马赛",
    "country": "France",
    "aliases": [
      "马赛",
      "Marseille"
    ]
  },
  {
    "id": 167,
    "name": "1899 Hoffenheim",
    "zh_name": "霍芬海姆",
    "country": "Germany",
    "aliases": [
      "霍芬海姆",
      "1899 Hoffenheim"
    ]
  },
  {
    "id": 71,
    "name": "Norwich",
    "zh_name": "诺维奇",
    "country": "England",
    "aliases": [
      "诺维奇",
      "Norwich"
    ]
  },
  {
    "id": 207,
    "name": "Utrecht",
    "zh_name": "乌得勒支",
    "country": "Netherlands",
    "aliases": [
      "乌得勒支",
      "Utrecht",
      "乌德勒支"
    ]
  },
  {
    "id": 173,
    "name": "RB Leipzig",
    "zh_name": "莱红牛",
    "country": "Germany",
    "aliases": [
      "莱红牛",
      "RB Leipzig",
      "RB莱比锡",
      "莱比锡RB",
      "莱比锡红牛"
    ]
  },
  {
    "id": 798,
    "name": "Mallorca",
    "zh_name": "马洛卡",
    "country": "Spain",
    "aliases": [
      "马洛卡",
      "Mallorca",
      "马略卡"
    ]
  },
  {
    "id": 252,
    "name": "Aberdeen",
    "zh_name": "阿伯丁",
    "country": "Scotland",
    "aliases": [
      "阿伯丁",
      "Aberdeen"
    ]
  },
  {
    "id": 372,
    "name": "IF Elfsborg",
    "zh_name": "埃尔夫斯堡",
    "country": "Sweden",
    "aliases": [
      "埃尔夫斯堡",
      "IF Elfsborg",
      "埃夫斯堡",
      "埃尔维斯"
    ]
  },
  {
    "id": 735,
    "name": "St. Truiden",
    "zh_name": "圣图尔登",
    "country": "Belgium",
    "aliases": [
      "圣图尔登",
      "St. Truiden",
      "圣特赖登",
      "圣雷登"
    ]
  },
  {
    "id": 759,
    "name": "Viking",
    "zh_name": "维京",
    "country": "Norway",
    "aliases": [
      "维京",
      "Viking"
    ]
  },
  {
    "id": 1579,
    "name": "Monza",
    "zh_name": "蒙扎",
    "country": "Italy",
    "aliases": [
      "蒙扎",
      "Monza"
    ]
  },
  {
    "id": 16489,
    "name": "Austin",
    "zh_name": "奥斯汀FC",
    "country": "USA",
    "aliases": [
      "奥斯汀FC",
      "Austin"
    ]
  },
  {
    "id": 1614,
    "name": "CF Montreal",
    "zh_name": "CF蒙特利尔",
    "country": "Canada",
    "aliases": [
      "CF蒙特利尔",
      "CF Montreal",
      "蒙特利尔CF"
    ]
  },
  {
    "id": 736,
    "name": "Charleroi",
    "zh_name": "沙勒罗瓦",
    "country": "Belgium",
    "aliases": [
      "沙勒罗瓦",
      "Charleroi",
      "夏勒罗瓦"
    ]
  },
  {
    "id": 1064,
    "name": "Platense",
    "zh_name": "普拉滕斯",
    "country": "Argentina",
    "aliases": [
      "普拉滕斯",
      "Platense",
      "普拉腾斯"
    ]
  },
  {
    "id": 473,
    "name": "Independ. Rivadavia",
    "zh_name": "独立里瓦达维亚",
    "country": "Argentina",
    "aliases": [
      "独立里瓦达维亚",
      "Independ. Rivadavia",
      "里瓦达维亚独立"
    ]
  },
  {
    "id": 60,
    "name": "West Brom",
    "zh_name": "西布朗",
    "country": "England",
    "aliases": [
      "西布朗",
      "West Brom",
      "西布罗姆",
      "西布朗维奇"
    ]
  },
  {
    "id": 38,
    "name": "Watford",
    "zh_name": "沃特福德",
    "country": "England",
    "aliases": [
      "沃特福德",
      "Watford"
    ]
  },
  {
    "id": 95,
    "name": "Strasbourg",
    "zh_name": "斯特拉斯",
    "country": "France",
    "aliases": [
      "斯特拉斯",
      "Strasbourg",
      "斯特拉斯堡"
    ]
  },
  {
    "id": 224,
    "name": "Guimaraes",
    "zh_name": "吉马良斯",
    "country": "Portugal",
    "aliases": [
      "吉马良斯",
      "Guimaraes"
    ]
  },
  {
    "id": 2762,
    "name": "Jeonbuk Motors",
    "zh_name": "全北现代",
    "country": "South-Korea",
    "aliases": [
      "全北现代",
      "Jeonbuk Motors"
    ]
  },
  {
    "id": 69,
    "name": "Derby",
    "zh_name": "德比郡",
    "country": "England",
    "aliases": [
      "德比郡",
      "Derby"
    ]
  },
  {
    "id": 2761,
    "name": "Jeju United FC",
    "zh_name": "济州SK",
    "country": "South-Korea",
    "aliases": [
      "济州SK",
      "Jeju United FC",
      "济州联"
    ]
  },
  {
    "id": 1611,
    "name": "Sporting Kansas City",
    "zh_name": "堪萨斯城体育",
    "country": "USA",
    "aliases": [
      "堪萨斯城体育",
      "Sporting Kansas City",
      "堪萨斯城",
      "堪萨斯城竞技"
    ]
  },
  {
    "id": 1601,
    "name": "Toronto FC",
    "zh_name": "多伦多FC",
    "country": "Canada",
    "aliases": [
      "多伦多FC",
      "Toronto FC",
      "多伦多"
    ]
  },
  {
    "id": 1615,
    "name": "DC United",
    "zh_name": "华盛顿联",
    "country": "USA",
    "aliases": [
      "华盛顿联",
      "DC United",
      "华盛顿",
      "华盛顿特区联"
    ]
  },
  {
    "id": 2759,
    "name": "Gwangju FC",
    "zh_name": "光州FC",
    "country": "South-Korea",
    "aliases": [
      "光州FC",
      "Gwangju FC"
    ]
  },
  {
    "id": 367,
    "name": "BK Hacken",
    "zh_name": "赫根",
    "country": "Sweden",
    "aliases": [
      "赫根",
      "BK Hacken"
    ]
  },
  {
    "id": 364,
    "name": "Djurgardens IF",
    "zh_name": "佐加顿斯",
    "country": "Sweden",
    "aliases": [
      "佐加顿斯",
      "Djurgardens IF",
      "迪格弗斯"
    ]
  },
  {
    "id": 1355,
    "name": "Portsmouth",
    "zh_name": "朴次茅斯",
    "country": "England",
    "aliases": [
      "朴次茅斯",
      "Portsmouth",
      "朴茨茅斯"
    ]
  },
  {
    "id": 1065,
    "name": "Central Cordoba de Santiago",
    "zh_name": "中央科尔多瓦",
    "country": "Argentina",
    "aliases": [
      "中央科尔多瓦",
      "Central Cordoba de Santiago",
      "圣地亚哥-科尔多瓦中央",
      "科尔多瓦中央"
    ]
  },
  {
    "id": 413,
    "name": "NEC Nijmegen",
    "zh_name": "奈梅亨",
    "country": "Netherlands",
    "aliases": [
      "奈梅亨",
      "NEC Nijmegen"
    ]
  },
  {
    "id": 250,
    "name": "Kilmarnock",
    "zh_name": "基尔马诺克",
    "country": "Scotland",
    "aliases": [
      "基尔马诺克",
      "Kilmarnock"
    ]
  },
  {
    "id": 251,
    "name": "ST Mirren",
    "zh_name": "圣米伦",
    "country": "Scotland",
    "aliases": [
      "圣米伦",
      "ST Mirren"
    ]
  },
  {
    "id": 256,
    "name": "Motherwell",
    "zh_name": "马瑟韦尔",
    "country": "Scotland",
    "aliases": [
      "马瑟韦尔",
      "Motherwell"
    ]
  },
  {
    "id": 740,
    "name": "Antwerp",
    "zh_name": "安特卫普",
    "country": "Belgium",
    "aliases": [
      "安特卫普",
      "Antwerp"
    ]
  },
  {
    "id": 438,
    "name": "Velez Sarsfield",
    "zh_name": "萨斯菲尔德",
    "country": "Argentina",
    "aliases": [
      "萨斯菲尔德",
      "Velez Sarsfield"
    ]
  },
  {
    "id": 453,
    "name": "Independiente",
    "zh_name": "独立",
    "country": "Argentina",
    "aliases": [
      "独立",
      "Independiente",
      "独立队",
      "阿根廷独立"
    ]
  },
  {
    "id": 445,
    "name": "Huracan",
    "zh_name": "飓风",
    "country": "Argentina",
    "aliases": [
      "飓风",
      "Huracan",
      "飓风队"
    ]
  },
  {
    "id": 452,
    "name": "Tigre",
    "zh_name": "蒂格雷",
    "country": "Argentina",
    "aliases": [
      "蒂格雷",
      "Tigre"
    ]
  },
  {
    "id": 536,
    "name": "Sevilla",
    "zh_name": "塞维利亚",
    "country": "Spain",
    "aliases": [
      "塞维利亚",
      "Sevilla"
    ]
  },
  {
    "id": 532,
    "name": "Valencia",
    "zh_name": "巴伦西亚",
    "country": "Spain",
    "aliases": [
      "巴伦西亚",
      "Valencia",
      "瓦伦西亚"
    ]
  },
  {
    "id": 45,
    "name": "Everton",
    "zh_name": "埃弗顿",
    "country": "England",
    "aliases": [
      "埃弗顿",
      "Everton"
    ]
  },
  {
    "id": 494,
    "name": "Udinese",
    "zh_name": "乌迪内斯",
    "country": "Italy",
    "aliases": [
      "乌迪内斯",
      "Udinese"
    ]
  },
  {
    "id": 495,
    "name": "Genoa",
    "zh_name": "热那亚",
    "country": "Italy",
    "aliases": [
      "热那亚",
      "Genoa"
    ]
  },
  {
    "id": 164,
    "name": "FSV Mainz 05",
    "zh_name": "美因茨",
    "country": "Germany",
    "aliases": [
      "美因茨",
      "FSV Mainz 05"
    ]
  },
  {
    "id": 540,
    "name": "Espanyol",
    "zh_name": "西班牙人",
    "country": "Spain",
    "aliases": [
      "西班牙人",
      "Espanyol"
    ]
  },
  {
    "id": 490,
    "name": "Cagliari",
    "zh_name": "卡利亚里",
    "country": "Italy",
    "aliases": [
      "卡利亚里",
      "Cagliari"
    ]
  },
  {
    "id": 503,
    "name": "Torino",
    "zh_name": "都灵",
    "country": "Italy",
    "aliases": [
      "都灵",
      "Torino"
    ]
  },
  {
    "id": 727,
    "name": "Osasuna",
    "zh_name": "奥萨苏纳",
    "country": "Spain",
    "aliases": [
      "奥萨苏纳",
      "Osasuna"
    ]
  },
  {
    "id": 36,
    "name": "Fulham",
    "zh_name": "富勒姆",
    "country": "England",
    "aliases": [
      "富勒姆",
      "Fulham"
    ]
  },
  {
    "id": 504,
    "name": "Hellas Verona",
    "zh_name": "维罗纳",
    "country": "Italy",
    "aliases": [
      "维罗纳",
      "Hellas Verona"
    ]
  },
  {
    "id": 523,
    "name": "Parma",
    "zh_name": "帕尔马",
    "country": "Italy",
    "aliases": [
      "帕尔马",
      "Parma"
    ]
  },
  {
    "id": 542,
    "name": "Alaves",
    "zh_name": "阿拉维斯",
    "country": "Spain",
    "aliases": [
      "阿拉维斯",
      "Alaves"
    ]
  },
  {
    "id": 511,
    "name": "Empoli",
    "zh_name": "恩波利",
    "country": "Italy",
    "aliases": [
      "恩波利",
      "Empoli"
    ]
  },
  {
    "id": 289,
    "name": "Vissel Kobe",
    "zh_name": "神户胜利船",
    "country": "Japan",
    "aliases": [
      "神户胜利船",
      "Vissel Kobe",
      "神户胜利"
    ]
  },
  {
    "id": 282,
    "name": "Sanfrecce Hiroshima",
    "zh_name": "广岛三箭",
    "country": "Japan",
    "aliases": [
      "广岛三箭",
      "Sanfrecce Hiroshima"
    ]
  },
  {
    "id": 294,
    "name": "Kawasaki Frontale",
    "zh_name": "川崎前锋",
    "country": "Japan",
    "aliases": [
      "川崎前锋",
      "Kawasaki Frontale"
    ]
  },
  {
    "id": 296,
    "name": "Yokohama F. Marinos",
    "zh_name": "横滨水手",
    "country": "Japan",
    "aliases": [
      "横滨水手",
      "Yokohama F. Marinos"
    ]
  },
  {
    "id": 290,
    "name": "Kashima",
    "zh_name": "鹿岛鹿角",
    "country": "Japan",
    "aliases": [
      "鹿岛鹿角",
      "Kashima"
    ]
  },
  {
    "id": 287,
    "name": "Urawa",
    "zh_name": "浦和红钻",
    "country": "Japan",
    "aliases": [
      "浦和红钻",
      "Urawa"
    ]
  },
  {
    "id": 867,
    "name": "Lecce",
    "zh_name": "莱切",
    "country": "Italy",
    "aliases": [
      "莱切",
      "Lecce"
    ]
  },
  {
    "id": 2764,
    "name": "Pohang Steelers",
    "zh_name": "浦项制铁",
    "country": "South-Korea",
    "aliases": [
      "浦项制铁",
      "Pohang Steelers",
      "浦项铁人"
    ]
  },
  {
    "id": 2767,
    "name": "Ulsan Hyundai FC",
    "zh_name": "蔚山现代",
    "country": "South-Korea",
    "aliases": [
      "蔚山现代",
      "Ulsan Hyundai FC",
      "蔚山HD"
    ]
  },
  {
    "id": 55,
    "name": "Brentford",
    "zh_name": "布伦特",
    "country": "England",
    "aliases": [
      "布伦特",
      "Brentford",
      "布伦特福德"
    ]
  },
  {
    "id": 293,
    "name": "Gamba Osaka",
    "zh_name": "大阪钢巴",
    "country": "Japan",
    "aliases": [
      "大阪钢巴",
      "Gamba Osaka"
    ]
  },
  {
    "id": 281,
    "name": "Kashiwa Reysol",
    "zh_name": "柏太阳神",
    "country": "Japan",
    "aliases": [
      "柏太阳神",
      "Kashiwa Reysol"
    ]
  },
  {
    "id": 2746,
    "name": "Gangwon FC",
    "zh_name": "江原FC",
    "country": "South-Korea",
    "aliases": [
      "江原FC",
      "Gangwon FC"
    ]
  },
  {
    "id": 288,
    "name": "Nagoya Grampus",
    "zh_name": "名古屋鲸",
    "country": "Japan",
    "aliases": [
      "名古屋鲸",
      "Nagoya Grampus",
      "名古屋鲸八"
    ]
  },
  {
    "id": 2766,
    "name": "FC Seoul",
    "zh_name": "FC首尔",
    "country": "South-Korea",
    "aliases": [
      "FC首尔",
      "FC Seoul",
      "首尔FC"
    ]
  },
  {
    "id": 291,
    "name": "Cerezo Osaka",
    "zh_name": "大阪樱花",
    "country": "Japan",
    "aliases": [
      "大阪樱花",
      "Cerezo Osaka"
    ]
  },
  {
    "id": 733,
    "name": "Standard Liege",
    "zh_name": "标准列日",
    "country": "Belgium",
    "aliases": [
      "标准列日",
      "Standard Liege"
    ]
  },
  {
    "id": 292,
    "name": "FC Tokyo",
    "zh_name": "FC东京",
    "country": "Japan",
    "aliases": [
      "FC东京",
      "FC Tokyo",
      "东京FC"
    ]
  },
  {
    "id": 180,
    "name": "1. FC Heidenheim",
    "zh_name": "海登海姆",
    "country": "Germany",
    "aliases": [
      "海登海姆",
      "1. FC Heidenheim"
    ]
  },
  {
    "id": 260,
    "name": "OH Leuven",
    "zh_name": "奥哈瓦里",
    "country": "Belgium",
    "aliases": [
      "奥哈瓦里",
      "OH Leuven",
      "奥德赫维里鲁汶",
      "鲁文"
    ]
  },
  {
    "id": 2768,
    "name": "Gimcheon Sangmu FC",
    "zh_name": "金泉尚武",
    "country": "South-Korea",
    "aliases": [
      "金泉尚武",
      "Gimcheon Sangmu FC"
    ]
  },
  {
    "id": 2750,
    "name": "Daejeon Citizen",
    "zh_name": "大田韩亚市民",
    "country": "South-Korea",
    "aliases": [
      "大田韩亚市民",
      "Daejeon Citizen",
      "大田市民"
    ]
  },
  {
    "id": 316,
    "name": "Avispa Fukuoka",
    "zh_name": "福冈黄蜂",
    "country": "Japan",
    "aliases": [
      "福冈黄蜂",
      "Avispa Fukuoka"
    ]
  },
  {
    "id": 302,
    "name": "Kyoto Sanga",
    "zh_name": "京都",
    "country": "Japan",
    "aliases": [
      "京都",
      "Kyoto Sanga",
      "京都不死鸟",
      "京都Sanga"
    ]
  },
  {
    "id": 284,
    "name": "Shonan Bellmare",
    "zh_name": "湘南比马",
    "country": "Japan",
    "aliases": [
      "湘南比马",
      "Shonan Bellmare",
      "湘南海洋"
    ]
  },
  {
    "id": 266,
    "name": "KV Mechelen",
    "zh_name": "梅赫伦",
    "country": "Belgium",
    "aliases": [
      "梅赫伦",
      "KV Mechelen"
    ]
  },
  {
    "id": 1338,
    "name": "Oxford United",
    "zh_name": "牛津联",
    "country": "England",
    "aliases": [
      "牛津联",
      "Oxford United"
    ]
  },
  {
    "id": 517,
    "name": "Venezia",
    "zh_name": "威尼斯",
    "country": "Italy",
    "aliases": [
      "威尼斯",
      "Venezia"
    ]
  },
  {
    "id": 261,
    "name": "KVC Westerlo",
    "zh_name": "韦斯特洛",
    "country": "Belgium",
    "aliases": [
      "韦斯特洛",
      "KVC Westerlo"
    ]
  },
  {
    "id": 303,
    "name": "Machida Zelvia",
    "zh_name": "町田泽维亚",
    "country": "Japan",
    "aliases": [
      "町田泽维亚",
      "Machida Zelvia",
      "町田泽维"
    ]
  },
  {
    "id": 311,
    "name": "Albirex Niigata",
    "zh_name": "新泻天鹅",
    "country": "Japan",
    "aliases": [
      "新泻天鹅",
      "Albirex Niigata",
      "新潟天鹅"
    ]
  },
  {
    "id": 306,
    "name": "Tokyo Verdy",
    "zh_name": "东京绿茵",
    "country": "Japan",
    "aliases": [
      "东京绿茵",
      "Tokyo Verdy"
    ]
  },
  {
    "id": 2432,
    "name": "Barracas Central",
    "zh_name": "巴拉卡斯中央",
    "country": "Argentina",
    "aliases": [
      "巴拉卡斯中央",
      "Barracas Central"
    ]
  },
  {
    "id": 331,
    "name": "Rosenborg",
    "zh_name": "罗森博格",
    "country": "Norway",
    "aliases": [
      "罗森博格",
      "Rosenborg"
    ]
  },
  {
    "id": 1386,
    "name": "Dundee Utd",
    "zh_name": "邓迪联",
    "country": "Scotland",
    "aliases": [
      "邓迪联",
      "Dundee Utd"
    ]
  },
  {
    "id": 458,
    "name": "Argentinos JRS",
    "zh_name": "阿根廷青年人",
    "country": "Argentina",
    "aliases": [
      "阿根廷青年人",
      "Argentinos JRS",
      "青年人"
    ]
  },
  {
    "id": 75,
    "name": "Stoke City",
    "zh_name": "斯托克城",
    "country": "England",
    "aliases": [
      "斯托克城",
      "Stoke City"
    ]
  },
  {
    "id": 106,
    "name": "Stade Brestois 29",
    "zh_name": "布雷斯特",
    "country": "France",
    "aliases": [
      "布雷斯特",
      "Stade Brestois 29"
    ]
  },
  {
    "id": 116,
    "name": "Lens",
    "zh_name": "朗斯",
    "country": "France",
    "aliases": [
      "朗斯",
      "Lens"
    ]
  },
  {
    "id": 72,
    "name": "QPR",
    "zh_name": "女王公园巡游者",
    "country": "England",
    "aliases": [
      "女王公园巡游者",
      "QPR",
      "女王巡游"
    ]
  },
  {
    "id": 56,
    "name": "Bristol City",
    "zh_name": "布城",
    "country": "England",
    "aliases": [
      "布城",
      "Bristol City",
      "布里斯托尔城"
    ]
  },
  {
    "id": 410,
    "name": "GO Ahead Eagles",
    "zh_name": "前进之鹰",
    "country": "Netherlands",
    "aliases": [
      "前进之鹰",
      "GO Ahead Eagles"
    ]
  },
  {
    "id": 59,
    "name": "Preston",
    "zh_name": "普雷斯顿",
    "country": "England",
    "aliases": [
      "普雷斯顿",
      "Preston"
    ]
  },
  {
    "id": 325,
    "name": "Tromso",
    "zh_name": "特罗姆瑟",
    "country": "Norway",
    "aliases": [
      "特罗姆瑟",
      "Tromso"
    ]
  },
  {
    "id": 442,
    "name": "Defensa Y Justicia",
    "zh_name": "国防与司法",
    "country": "Argentina",
    "aliases": [
      "国防与司法",
      "Defensa Y Justicia",
      "防卫与正义",
      "防御与正义"
    ]
  },
  {
    "id": 440,
    "name": "Belgrano Cordoba",
    "zh_name": "贝尔格拉诺",
    "country": "Argentina",
    "aliases": [
      "贝尔格拉诺",
      "Belgrano Cordoba"
    ]
  },
  {
    "id": 476,
    "name": "Deportivo Riestra",
    "zh_name": "列斯特拉体育",
    "country": "Argentina",
    "aliases": [
      "列斯特拉体育",
      "Deportivo Riestra",
      "利斯特雷",
      "里斯特拉"
    ]
  },
  {
    "id": 606,
    "name": "FC Lugano",
    "zh_name": "卢加诺",
    "country": "Switzerland",
    "aliases": [
      "卢加诺",
      "FC Lugano"
    ]
  },
  {
    "id": 4686,
    "name": "Stockport County",
    "zh_name": "斯托克港",
    "country": "England",
    "aliases": [
      "斯托克港",
      "Stockport County",
      "斯托克波特郡"
    ]
  },
  {
    "id": 94,
    "name": "Rennes",
    "zh_name": "雷恩",
    "country": "France",
    "aliases": [
      "雷恩",
      "Rennes"
    ]
  },
  {
    "id": 67,
    "name": "Blackburn",
    "zh_name": "布莱克本",
    "country": "England",
    "aliases": [
      "布莱克本",
      "Blackburn"
    ]
  },
  {
    "id": 62,
    "name": "Sheffield Utd",
    "zh_name": "谢菲尔德联",
    "country": "England",
    "aliases": [
      "谢菲尔德联",
      "Sheffield Utd",
      "谢菲联"
    ]
  },
  {
    "id": 370,
    "name": "Sirius",
    "zh_name": "天狼星",
    "country": "Sweden",
    "aliases": [
      "天狼星",
      "Sirius",
      "锡里尤斯"
    ]
  },
  {
    "id": 567,
    "name": "Plzen",
    "zh_name": "比尔森胜利",
    "country": "Czech-Republic",
    "aliases": [
      "比尔森胜利",
      "Plzen",
      "比尔森"
    ]
  },
  {
    "id": 748,
    "name": "Burton Albion",
    "zh_name": "伯顿",
    "country": "England",
    "aliases": [
      "伯顿",
      "Burton Albion"
    ]
  },
  {
    "id": 253,
    "name": "Dundee",
    "zh_name": "邓迪",
    "country": "Scotland",
    "aliases": [
      "邓迪",
      "Dundee",
      "邓迪FC"
    ]
  },
  {
    "id": 441,
    "name": "Union Santa Fe",
    "zh_name": "圣菲联合",
    "country": "Argentina",
    "aliases": [
      "圣菲联合",
      "Union Santa Fe",
      "圣塔菲联"
    ]
  },
  {
    "id": 64,
    "name": "Hull City",
    "zh_name": "赫尔城",
    "country": "England",
    "aliases": [
      "赫尔城",
      "Hull City"
    ]
  },
  {
    "id": 1346,
    "name": "Coventry",
    "zh_name": "考文垂",
    "country": "England",
    "aliases": [
      "考文垂",
      "Coventry"
    ]
  },
  {
    "id": 363,
    "name": "Hammarby FF",
    "zh_name": "哈马比",
    "country": "Sweden",
    "aliases": [
      "哈马比",
      "Hammarby FF"
    ]
  },
  {
    "id": 366,
    "name": "IFK Goteborg",
    "zh_name": "IFK哥德堡",
    "country": "Sweden",
    "aliases": [
      "IFK哥德堡",
      "IFK Goteborg",
      "哥德堡"
    ]
  },
  {
    "id": 227,
    "name": "Santa Clara",
    "zh_name": "圣克拉拉",
    "country": "Portugal",
    "aliases": [
      "圣克拉拉",
      "Santa Clara",
      "圣塔克拉拉"
    ]
  },
  {
    "id": 68,
    "name": "Bolton",
    "zh_name": "博尔顿",
    "country": "England",
    "aliases": [
      "博尔顿",
      "Bolton"
    ]
  },
  {
    "id": 434,
    "name": "Gimnasia L.P.",
    "zh_name": "吉姆纳西亚",
    "country": "Argentina",
    "aliases": [
      "吉姆纳西亚",
      "Gimnasia L.P.",
      "拉普拉塔体操"
    ]
  },
  {
    "id": 119,
    "name": "Internacional",
    "zh_name": "巴西国际",
    "country": "Brazil",
    "aliases": [
      "巴西国际",
      "Internacional"
    ]
  },
  {
    "id": 333,
    "name": "Sarpsborg 08 FF",
    "zh_name": "萨普斯堡",
    "country": "Norway",
    "aliases": [
      "萨普斯堡",
      "Sarpsborg 08 FF",
      "萨尔普斯堡"
    ]
  },
  {
    "id": 747,
    "name": "Barnsley",
    "zh_name": "巴恩斯利",
    "country": "England",
    "aliases": [
      "巴恩斯利",
      "Barnsley"
    ]
  },
  {
    "id": 2159,
    "name": "Ham-Kam",
    "zh_name": "汉坎",
    "country": "Norway",
    "aliases": [
      "汉坎",
      "Ham-Kam"
    ]
  },
  {
    "id": 2149,
    "name": "Fredrikstad",
    "zh_name": "弗雷德里克斯塔",
    "country": "Norway",
    "aliases": [
      "弗雷德里克斯塔",
      "Fredrikstad",
      "腓特烈",
      "腓特烈斯塔"
    ]
  },
  {
    "id": 2143,
    "name": "KFUM Oslo",
    "zh_name": "KFUM奥斯陆",
    "country": "Norway",
    "aliases": [
      "KFUM奥斯陆",
      "KFUM Oslo",
      "奥斯陆KFUM",
      "奥斯KFUM"
    ]
  },
  {
    "id": 1063,
    "name": "Saint Etienne",
    "zh_name": "圣埃蒂安",
    "country": "France",
    "aliases": [
      "圣埃蒂安",
      "Saint Etienne"
    ]
  },
  {
    "id": 112,
    "name": "Metz",
    "zh_name": "梅斯",
    "country": "France",
    "aliases": [
      "梅斯",
      "Metz"
    ]
  },
  {
    "id": 565,
    "name": "BSC Young Boys",
    "zh_name": "伯尔尼年轻人",
    "country": "Switzerland",
    "aliases": [
      "伯尔尼年轻人",
      "BSC Young Boys",
      "年轻人"
    ]
  },
  {
    "id": 628,
    "name": "Sparta Praha",
    "zh_name": "布拉格斯巴达",
    "country": "Czech-Republic",
    "aliases": [
      "布拉格斯巴达",
      "Sparta Praha",
      "布斯巴达"
    ]
  },
  {
    "id": 161,
    "name": "VfL Wolfsburg",
    "zh_name": "沃夫斯堡",
    "country": "Germany",
    "aliases": [
      "沃夫斯堡",
      "VfL Wolfsburg",
      "沃尔夫斯堡"
    ]
  },
  {
    "id": 93,
    "name": "Reims",
    "zh_name": "兰斯",
    "country": "France",
    "aliases": [
      "兰斯",
      "Reims"
    ]
  },
  {
    "id": 210,
    "name": "Heerenveen",
    "zh_name": "海伦芬",
    "country": "Netherlands",
    "aliases": [
      "海伦芬",
      "Heerenveen"
    ]
  },
  {
    "id": 178,
    "name": "SpVgg Greuther Fürth",
    "zh_name": "菲尔特",
    "country": "Germany",
    "aliases": [
      "菲尔特",
      "SpVgg Greuther Fürth"
    ]
  },
  {
    "id": 185,
    "name": "SC Paderborn 07",
    "zh_name": "帕德博恩",
    "country": "Germany",
    "aliases": [
      "帕德博恩",
      "SC Paderborn 07"
    ]
  },
  {
    "id": 99,
    "name": "Clermont Foot",
    "zh_name": "克莱蒙",
    "country": "France",
    "aliases": [
      "克莱蒙",
      "Clermont Foot"
    ]
  },
  {
    "id": 744,
    "name": "Eintracht Braunschweig",
    "zh_name": "不伦瑞克",
    "country": "Germany",
    "aliases": [
      "不伦瑞克",
      "Eintracht Braunschweig"
    ]
  },
  {
    "id": 61,
    "name": "Wigan",
    "zh_name": "维冈竞技",
    "country": "England",
    "aliases": [
      "维冈竞技",
      "Wigan",
      "维冈"
    ]
  },
  {
    "id": 1301,
    "name": "Rodez",
    "zh_name": "罗德兹",
    "country": "France",
    "aliases": [
      "罗德兹",
      "Rodez"
    ]
  },
  {
    "id": 433,
    "name": "Laval",
    "zh_name": "拉瓦勒",
    "country": "France",
    "aliases": [
      "拉瓦勒",
      "Laval"
    ]
  },
  {
    "id": 1356,
    "name": "Blackpool",
    "zh_name": "布莱克浦",
    "country": "England",
    "aliases": [
      "布莱克浦",
      "Blackpool"
    ]
  },
  {
    "id": 53,
    "name": "Reading",
    "zh_name": "雷丁",
    "country": "England",
    "aliases": [
      "雷丁",
      "Reading"
    ]
  },
  {
    "id": 1304,
    "name": "Dunkerque",
    "zh_name": "敦刻尔克",
    "country": "France",
    "aliases": [
      "敦刻尔克",
      "Dunkerque"
    ]
  },
  {
    "id": 320,
    "name": "Kristiansund BK",
    "zh_name": "克里斯蒂安松",
    "country": "Norway",
    "aliases": [
      "克里斯蒂安松",
      "Kristiansund BK",
      "克里斯蒂"
    ]
  },
  {
    "id": 1350,
    "name": "Peterborough",
    "zh_name": "彼得伯勒",
    "country": "England",
    "aliases": [
      "彼得伯勒",
      "Peterborough",
      "彼得堡联"
    ]
  },
  {
    "id": 4716,
    "name": "Casa Pia",
    "zh_name": "卡萨皮亚",
    "country": "Portugal",
    "aliases": [
      "卡萨皮亚",
      "Casa Pia"
    ]
  },
  {
    "id": 1368,
    "name": "Stevenage",
    "zh_name": "斯蒂夫尼奇",
    "country": "England",
    "aliases": [
      "斯蒂夫尼奇",
      "Stevenage",
      "斯蒂文尼奇",
      "斯蒂文"
    ]
  },
  {
    "id": 1660,
    "name": "SV Elversberg",
    "zh_name": "埃沃斯堡",
    "country": "Germany",
    "aliases": [
      "埃沃斯堡",
      "SV Elversberg",
      "埃尔沃斯贝格",
      "埃弗斯堡"
    ]
  },
  {
    "id": 478,
    "name": "Instituto Cordoba",
    "zh_name": "科尔多瓦学院",
    "country": "Argentina",
    "aliases": [
      "科尔多瓦学院",
      "Instituto Cordoba",
      "科尔多巴学院"
    ]
  },
  {
    "id": 2170,
    "name": "Gais",
    "zh_name": "盖斯",
    "country": "Sweden",
    "aliases": [
      "盖斯",
      "Gais",
      "加尔斯",
      "哥德堡盖斯"
    ]
  },
  {
    "id": 90,
    "name": "Guingamp",
    "zh_name": "甘冈",
    "country": "France",
    "aliases": [
      "甘冈",
      "Guingamp"
    ]
  },
  {
    "id": 202,
    "name": "Groningen",
    "zh_name": "格罗宁根",
    "country": "Netherlands",
    "aliases": [
      "格罗宁根",
      "Groningen"
    ]
  },
  {
    "id": 457,
    "name": "Newells Old Boys",
    "zh_name": "纽维尔老男孩",
    "country": "Argentina",
    "aliases": [
      "纽维尔老男孩",
      "Newells Old Boys"
    ]
  },
  {
    "id": 455,
    "name": "Atletico Tucuman",
    "zh_name": "图库曼竞技",
    "country": "Argentina",
    "aliases": [
      "图库曼竞技",
      "Atletico Tucuman"
    ]
  },
  {
    "id": 104,
    "name": "RED Star FC 93",
    "zh_name": "圣旺红星",
    "country": "France",
    "aliases": [
      "圣旺红星",
      "RED Star FC 93",
      "红星"
    ]
  },
  {
    "id": 82,
    "name": "Montpellier",
    "zh_name": "蒙彼利埃",
    "country": "France",
    "aliases": [
      "蒙彼利埃",
      "Montpellier"
    ]
  },
  {
    "id": 163,
    "name": "Borussia Mönchengladbach",
    "zh_name": "门兴格拉德巴赫",
    "country": "Germany",
    "aliases": [
      "门兴格拉德巴赫",
      "Borussia Mönchengladbach",
      "门兴"
    ]
  },
  {
    "id": 96,
    "name": "Toulouse",
    "zh_name": "图卢兹",
    "country": "France",
    "aliases": [
      "图卢兹",
      "Toulouse"
    ]
  },
  {
    "id": 174,
    "name": "FC Schalke 04",
    "zh_name": "沙尔克04",
    "country": "Germany",
    "aliases": [
      "沙尔克04",
      "FC Schalke 04",
      "沙尔克"
    ]
  },
  {
    "id": 162,
    "name": "Werder Bremen",
    "zh_name": "不来梅",
    "country": "Germany",
    "aliases": [
      "不来梅",
      "Werder Bremen",
      "云达不莱梅",
      "云达不来梅"
    ]
  },
  {
    "id": 170,
    "name": "FC Augsburg",
    "zh_name": "奥格斯堡",
    "country": "Germany",
    "aliases": [
      "奥格斯堡",
      "FC Augsburg"
    ]
  },
  {
    "id": 83,
    "name": "Nantes",
    "zh_name": "南特",
    "country": "France",
    "aliases": [
      "南特",
      "Nantes"
    ]
  },
  {
    "id": 97,
    "name": "Lorient",
    "zh_name": "洛里昂",
    "country": "France",
    "aliases": [
      "洛里昂",
      "Lorient"
    ]
  },
  {
    "id": 159,
    "name": "Hertha BSC",
    "zh_name": "柏林赫塔",
    "country": "Germany",
    "aliases": [
      "柏林赫塔",
      "Hertha BSC"
    ]
  },
  {
    "id": 166,
    "name": "Hannover 96",
    "zh_name": "汉诺威96",
    "country": "Germany",
    "aliases": [
      "汉诺威96",
      "Hannover 96",
      "汉诺威"
    ]
  },
  {
    "id": 175,
    "name": "Hamburger SV",
    "zh_name": "汉堡",
    "country": "Germany",
    "aliases": [
      "汉堡",
      "Hamburger SV"
    ]
  },
  {
    "id": 192,
    "name": "1. FC Köln",
    "zh_name": "科隆",
    "country": "Germany",
    "aliases": [
      "科隆",
      "1. FC Köln"
    ]
  },
  {
    "id": 77,
    "name": "Angers",
    "zh_name": "昂热",
    "country": "France",
    "aliases": [
      "昂热",
      "Angers"
    ]
  },
  {
    "id": 171,
    "name": "1. FC Nürnberg",
    "zh_name": "纽伦堡",
    "country": "Germany",
    "aliases": [
      "纽伦堡",
      "1. FC Nürnberg"
    ]
  },
  {
    "id": 110,
    "name": "Estac Troyes",
    "zh_name": "特鲁瓦",
    "country": "France",
    "aliases": [
      "特鲁瓦",
      "Estac Troyes"
    ]
  },
  {
    "id": 226,
    "name": "Rio Ave",
    "zh_name": "里奥阿维",
    "country": "Portugal",
    "aliases": [
      "里奥阿维",
      "Rio Ave"
    ]
  },
  {
    "id": 182,
    "name": "Union Berlin",
    "zh_name": "柏林联合",
    "country": "Germany",
    "aliases": [
      "柏林联合",
      "Union Berlin"
    ]
  },
  {
    "id": 108,
    "name": "Auxerre",
    "zh_name": "欧塞尔",
    "country": "France",
    "aliases": [
      "欧塞尔",
      "Auxerre"
    ]
  },
  {
    "id": 176,
    "name": "VfL Bochum",
    "zh_name": "波鸿",
    "country": "Germany",
    "aliases": [
      "波鸿",
      "VfL Bochum"
    ]
  },
  {
    "id": 193,
    "name": "PEC Zwolle",
    "zh_name": "兹沃勒",
    "country": "Netherlands",
    "aliases": [
      "兹沃勒",
      "PEC Zwolle"
    ]
  },
  {
    "id": 181,
    "name": "SV Darmstadt 98",
    "zh_name": "达姆施塔",
    "country": "Germany",
    "aliases": [
      "达姆施塔",
      "SV Darmstadt 98",
      "达姆施塔特"
    ]
  },
  {
    "id": 186,
    "name": "FC St. Pauli",
    "zh_name": "圣保利",
    "country": "Germany",
    "aliases": [
      "圣保利",
      "FC St. Pauli"
    ]
  },
  {
    "id": 134,
    "name": "Atletico Paranaense",
    "zh_name": "巴拉纳竞技",
    "country": "Brazil",
    "aliases": [
      "巴拉纳竞技",
      "Atletico Paranaense",
      "巴竞技",
      "AtleticoParanaense"
    ]
  },
  {
    "id": 745,
    "name": "1. FC Kaiserslautern",
    "zh_name": "凯泽",
    "country": "Germany",
    "aliases": [
      "凯泽",
      "1. FC Kaiserslautern",
      "凯泽斯劳滕"
    ]
  },
  {
    "id": 785,
    "name": "Karlsruher SC",
    "zh_name": "卡尔斯鲁厄",
    "country": "Germany",
    "aliases": [
      "卡尔斯鲁厄",
      "Karlsruher SC",
      "卡斯鲁厄"
    ]
  },
  {
    "id": 215,
    "name": "Moreirense",
    "zh_name": "摩雷伦斯",
    "country": "Portugal",
    "aliases": [
      "摩雷伦斯",
      "Moreirense",
      "莫雷伦斯"
    ]
  },
  {
    "id": 762,
    "name": "GIL Vicente",
    "zh_name": "吉维森特",
    "country": "Portugal",
    "aliases": [
      "吉维森特",
      "GIL Vicente",
      "吉尔维森特"
    ]
  },
  {
    "id": 191,
    "name": "Holstein Kiel",
    "zh_name": "基尔",
    "country": "Germany",
    "aliases": [
      "基尔",
      "Holstein Kiel",
      "荷尔斯泰因基尔"
    ]
  },
  {
    "id": 111,
    "name": "Le Havre",
    "zh_name": "勒阿弗尔",
    "country": "France",
    "aliases": [
      "勒阿弗尔",
      "Le Havre"
    ]
  },
  {
    "id": 240,
    "name": "Arouca",
    "zh_name": "阿罗卡",
    "country": "Portugal",
    "aliases": [
      "阿罗卡",
      "Arouca"
    ]
  },
  {
    "id": 230,
    "name": "Estoril",
    "zh_name": "埃斯托里",
    "country": "Portugal",
    "aliases": [
      "埃斯托里",
      "Estoril",
      "埃斯托里尔"
    ]
  },
  {
    "id": 205,
    "name": "Fortuna Sittard",
    "zh_name": "福图纳",
    "country": "Netherlands",
    "aliases": [
      "福图纳",
      "Fortuna Sittard",
      "锡塔德幸运",
      "锡塔德福图纳"
    ]
  },
  {
    "id": 114,
    "name": "Paris FC",
    "zh_name": "巴黎FC",
    "country": "France",
    "aliases": [
      "巴黎FC",
      "Paris FC"
    ]
  },
  {
    "id": 426,
    "name": "Sparta Rotterdam",
    "zh_name": "鹿斯巴达",
    "country": "Netherlands",
    "aliases": [
      "鹿斯巴达",
      "Sparta Rotterdam",
      "鹿特丹斯巴达"
    ]
  },
  {
    "id": 101,
    "name": "Grenoble",
    "zh_name": "格勒诺布",
    "country": "France",
    "aliases": [
      "格勒诺布",
      "Grenoble",
      "格勒诺布尔"
    ]
  },
  {
    "id": 37,
    "name": "Huddersfield",
    "zh_name": "哈德斯",
    "country": "England",
    "aliases": [
      "哈德斯",
      "Huddersfield",
      "哈德斯菲尔德"
    ]
  },
  {
    "id": 1297,
    "name": "PAU",
    "zh_name": "波城",
    "country": "France",
    "aliases": [
      "波城",
      "PAU",
      "波城FC"
    ]
  },
  {
    "id": 242,
    "name": "Famalicao",
    "zh_name": "法马利康",
    "country": "Portugal",
    "aliases": [
      "法马利康",
      "Famalicao"
    ]
  },
  {
    "id": 225,
    "name": "Nacional",
    "zh_name": "国民队",
    "country": "Portugal",
    "aliases": [
      "国民队",
      "Nacional",
      "葡国民",
      "葡萄牙国民"
    ]
  },
  {
    "id": 377,
    "name": "AIK Stockholm",
    "zh_name": "AIK索尔纳",
    "country": "Sweden",
    "aliases": [
      "AIK索尔纳",
      "AIK Stockholm",
      "索尔纳"
    ]
  },
  {
    "id": 3012,
    "name": "Annecy",
    "zh_name": "阿讷西",
    "country": "France",
    "aliases": [
      "阿讷西",
      "Annecy",
      "阿纳西"
    ]
  },
  {
    "id": 179,
    "name": "1. FC Magdeburg",
    "zh_name": "马格德堡",
    "country": "Germany",
    "aliases": [
      "马格德堡",
      "1. FC Magdeburg"
    ]
  },
  {
    "id": 449,
    "name": "Banfield",
    "zh_name": "班菲尔德",
    "country": "Argentina",
    "aliases": [
      "班菲尔德",
      "Banfield"
    ]
  },
  {
    "id": 332,
    "name": "Sandefjord",
    "zh_name": "桑纳菲",
    "country": "Norway",
    "aliases": [
      "桑纳菲",
      "Sandefjord",
      "桑讷菲尤尔",
      "桑纳菲尤尔"
    ]
  },
  {
    "id": 2240,
    "name": "Mjallby AIF",
    "zh_name": "米亚尔比",
    "country": "Sweden",
    "aliases": [
      "米亚尔比",
      "Mjallby AIF"
    ]
  },
  {
    "id": 1379,
    "name": "Lincoln",
    "zh_name": "林肯城",
    "country": "England",
    "aliases": [
      "林肯城",
      "Lincoln"
    ]
  },
  {
    "id": 1374,
    "name": "Mansfield Town",
    "zh_name": "曼斯菲尔德",
    "country": "England",
    "aliases": [
      "曼斯菲尔德",
      "Mansfield Town",
      "曼斯菲德"
    ]
  },
  {
    "id": 15130,
    "name": "Estrela",
    "zh_name": "阿马多拉",
    "country": "Portugal",
    "aliases": [
      "阿马多拉",
      "Estrela",
      "阿马多拉之星"
    ]
  },
  {
    "id": 1358,
    "name": "Wycombe",
    "zh_name": "威科姆",
    "country": "England",
    "aliases": [
      "威科姆",
      "Wycombe",
      "威科姆流浪者",
      "韦康比"
    ]
  },
  {
    "id": 1373,
    "name": "Leyton Orient",
    "zh_name": "莱顿东方",
    "country": "England",
    "aliases": [
      "莱顿东方",
      "Leyton Orient"
    ]
  },
  {
    "id": 474,
    "name": "Sarmiento Junin",
    "zh_name": "萨米恩托",
    "country": "Argentina",
    "aliases": [
      "萨米恩托",
      "Sarmiento Junin"
    ]
  },
  {
    "id": 1011,
    "name": "FC ST. Gallen",
    "zh_name": "圣加仑",
    "country": "Switzerland",
    "aliases": [
      "圣加仑",
      "FC ST. Gallen",
      "圣加伦"
    ]
  },
  {
    "id": 723,
    "name": "Almeria",
    "zh_name": "阿尔梅里亚",
    "country": "Spain",
    "aliases": [
      "阿尔梅里亚",
      "Almeria"
    ]
  },
  {
    "id": 2295,
    "name": "Cruz Azul",
    "zh_name": "蓝十字",
    "country": "Mexico",
    "aliases": [
      "蓝十字",
      "Cruz Azul"
    ]
  },
  {
    "id": 560,
    "name": "Slavia Praha",
    "zh_name": "布拉格斯拉维亚",
    "country": "Czech-Republic",
    "aliases": [
      "布拉格斯拉维亚",
      "Slavia Praha",
      "斯拉维亚"
    ]
  },
  {
    "id": 371,
    "name": "IF Brommapojkarna",
    "zh_name": "布罗姆马",
    "country": "Sweden",
    "aliases": [
      "布罗姆马",
      "IF Brommapojkarna",
      "布鲁马波卡纳",
      "布鲁马波"
    ]
  },
  {
    "id": 535,
    "name": "Malaga",
    "zh_name": "马拉加",
    "country": "Spain",
    "aliases": [
      "马拉加",
      "Malaga"
    ]
  },
  {
    "id": 2292,
    "name": "CF Pachuca",
    "zh_name": "帕丘卡",
    "country": "Mexico",
    "aliases": [
      "帕丘卡",
      "CF Pachuca"
    ]
  },
  {
    "id": 617,
    "name": "Panathinaikos",
    "zh_name": "帕纳辛纳科斯",
    "country": "Greece",
    "aliases": [
      "帕纳辛纳科斯",
      "Panathinaikos",
      "帕纳辛纳"
    ]
  },
  {
    "id": 74,
    "name": "Sheffield Wednesday",
    "zh_name": "谢周三",
    "country": "England",
    "aliases": [
      "谢周三",
      "Sheffield Wednesday",
      "谢菲尔德星期三"
    ]
  },
  {
    "id": 1687,
    "name": "Catanzaro",
    "zh_name": "卡坦扎罗",
    "country": "Italy",
    "aliases": [
      "卡坦扎罗",
      "Catanzaro"
    ]
  },
  {
    "id": 551,
    "name": "FC Basel 1893",
    "zh_name": "巴塞尔",
    "country": "Switzerland",
    "aliases": [
      "巴塞尔",
      "FC Basel 1893"
    ]
  },
  {
    "id": 1014,
    "name": "Lausanne",
    "zh_name": "洛桑",
    "country": "Switzerland",
    "aliases": [
      "洛桑",
      "Lausanne",
      "洛桑体育"
    ]
  },
  {
    "id": 54,
    "name": "Birmingham",
    "zh_name": "伯明翰",
    "country": "England",
    "aliases": [
      "伯明翰",
      "Birmingham"
    ]
  },
  {
    "id": 2279,
    "name": "Tigres UANL",
    "zh_name": "老虎大学",
    "country": "Mexico",
    "aliases": [
      "老虎大学",
      "Tigres UANL"
    ]
  },
  {
    "id": 2282,
    "name": "Monterrey",
    "zh_name": "蒙特雷",
    "country": "Mexico",
    "aliases": [
      "蒙特雷",
      "Monterrey"
    ]
  },
  {
    "id": 1359,
    "name": "Luton",
    "zh_name": "卢顿",
    "country": "England",
    "aliases": [
      "卢顿",
      "Luton"
    ]
  },
  {
    "id": 1343,
    "name": "Bradford",
    "zh_name": "布拉德福",
    "country": "England",
    "aliases": [
      "布拉德福",
      "Bradford",
      "布拉德福德城",
      "布拉德福德"
    ]
  },
  {
    "id": 2281,
    "name": "Toluca",
    "zh_name": "托卢卡",
    "country": "Mexico",
    "aliases": [
      "托卢卡",
      "Toluca"
    ]
  },
  {
    "id": 1357,
    "name": "Plymouth",
    "zh_name": "普利茅斯",
    "country": "England",
    "aliases": [
      "普利茅斯",
      "Plymouth"
    ]
  },
  {
    "id": 154,
    "name": "Fortaleza EC",
    "zh_name": "福塔莱萨",
    "country": "Brazil",
    "aliases": [
      "福塔莱萨",
      "Fortaleza EC",
      "福塔雷萨"
    ]
  },
  {
    "id": 1837,
    "name": "Wrexham",
    "zh_name": "雷克斯",
    "country": "Wales",
    "aliases": [
      "雷克斯",
      "Wrexham",
      "雷克瑟姆"
    ]
  },
  {
    "id": 2929,
    "name": "Al-Ahli Jeddah",
    "zh_name": "吉达国民",
    "country": "Saudi-Arabia",
    "aliases": [
      "吉达国民",
      "Al-Ahli Jeddah",
      "阿尔艾利"
    ]
  },
  {
    "id": 2939,
    "name": "Al-Nassr",
    "zh_name": "利雅得胜利",
    "country": "Saudi-Arabia",
    "aliases": [
      "利雅得胜利",
      "Al-Nassr",
      "阿尔纳斯尔"
    ]
  },
  {
    "id": 1335,
    "name": "Charlton",
    "zh_name": "查尔顿",
    "country": "England",
    "aliases": [
      "查尔顿",
      "Charlton"
    ]
  },
  {
    "id": 43,
    "name": "Cardiff",
    "zh_name": "卡迪夫城",
    "country": "Wales",
    "aliases": [
      "卡迪夫城",
      "Cardiff",
      "加的夫城"
    ]
  },
  {
    "id": 2278,
    "name": "Guadalajara Chivas",
    "zh_name": "瓜达拉哈拉",
    "country": "Mexico",
    "aliases": [
      "瓜达拉哈拉",
      "Guadalajara Chivas"
    ]
  },
  {
    "id": 1354,
    "name": "Doncaster",
    "zh_name": "唐卡斯特",
    "country": "England",
    "aliases": [
      "唐卡斯特",
      "Doncaster"
    ]
  },
  {
    "id": 1333,
    "name": "AFC Wimbledon",
    "zh_name": "AFC温布尔登",
    "country": "England",
    "aliases": [
      "AFC温布尔登",
      "AFC Wimbledon",
      "温布尔登"
    ]
  },
  {
    "id": 713,
    "name": "Cordoba",
    "zh_name": "科尔多瓦",
    "country": "Spain",
    "aliases": [
      "科尔多瓦",
      "Cordoba"
    ]
  },
  {
    "id": 722,
    "name": "Albacete",
    "zh_name": "阿尔巴塞特",
    "country": "Spain",
    "aliases": [
      "阿尔巴塞特",
      "Albacete",
      "阿尔瓦塞特"
    ]
  },
  {
    "id": 9580,
    "name": "Burgos",
    "zh_name": "布尔戈斯",
    "country": "Spain",
    "aliases": [
      "布尔戈斯",
      "Burgos"
    ]
  },
  {
    "id": 5254,
    "name": "Castellón",
    "zh_name": "卡斯特利翁",
    "country": "Spain",
    "aliases": [
      "卡斯特利翁",
      "Castellón"
    ]
  },
  {
    "id": 2298,
    "name": "FC Juarez",
    "zh_name": "华雷斯",
    "country": "Mexico",
    "aliases": [
      "华雷斯",
      "FC Juarez"
    ]
  },
  {
    "id": 715,
    "name": "Granada CF",
    "zh_name": "格拉纳达",
    "country": "Spain",
    "aliases": [
      "格拉纳达",
      "Granada CF"
    ]
  },
  {
    "id": 44,
    "name": "Burnley",
    "zh_name": "伯恩利",
    "country": "England",
    "aliases": [
      "伯恩利",
      "Burnley"
    ]
  },
  {
    "id": 746,
    "name": "Sunderland",
    "zh_name": "桑德兰",
    "country": "England",
    "aliases": [
      "桑德兰",
      "Sunderland"
    ]
  },
  {
    "id": 545,
    "name": "Eibar",
    "zh_name": "埃瓦尔",
    "country": "Spain",
    "aliases": [
      "埃瓦尔",
      "Eibar"
    ]
  },
  {
    "id": 544,
    "name": "Deportivo La Coruna",
    "zh_name": "拉科鲁尼亚",
    "country": "Spain",
    "aliases": [
      "拉科鲁尼亚",
      "Deportivo La Coruna",
      "拉科"
    ]
  },
  {
    "id": 2932,
    "name": "Al-Hilal Saudi FC",
    "zh_name": "利雅得新月",
    "country": "Saudi-Arabia",
    "aliases": [
      "利雅得新月",
      "Al-Hilal Saudi FC",
      "阿尔希拉尔"
    ]
  },
  {
    "id": 2934,
    "name": "Al-Ettifaq",
    "zh_name": "达曼协作",
    "country": "Saudi-Arabia",
    "aliases": [
      "达曼协作",
      "Al-Ettifaq",
      "伊蒂法克",
      "达曼协定"
    ]
  },
  {
    "id": 326,
    "name": "Valerenga",
    "zh_name": "瓦勒伦加",
    "country": "Norway",
    "aliases": [
      "瓦勒伦加",
      "Valerenga"
    ]
  },
  {
    "id": 4665,
    "name": "Racing Santander",
    "zh_name": "桑坦德竞技",
    "country": "Spain",
    "aliases": [
      "桑坦德竞技",
      "Racing Santander",
      "桑坦德"
    ]
  },
  {
    "id": 2933,
    "name": "Al-Qadisiyah FC",
    "zh_name": "胡巴尔卡德西亚",
    "country": "Saudi-Arabia",
    "aliases": [
      "胡巴尔卡德西亚",
      "Al-Qadisiyah FC",
      "胡拜尔库尔",
      "卡迪西亚"
    ]
  },
  {
    "id": 863,
    "name": "Juve Stabia",
    "zh_name": "尤维斯塔比亚",
    "country": "Italy",
    "aliases": [
      "尤维斯塔比亚",
      "Juve Stabia",
      "斯塔比亚"
    ]
  },
  {
    "id": 522,
    "name": "Palermo",
    "zh_name": "巴勒莫",
    "country": "Italy",
    "aliases": [
      "巴勒莫",
      "Palermo"
    ]
  },
  {
    "id": 498,
    "name": "Sampdoria",
    "zh_name": "桑普多利亚",
    "country": "Italy",
    "aliases": [
      "桑普多利亚",
      "Sampdoria"
    ]
  },
  {
    "id": 724,
    "name": "Cadiz",
    "zh_name": "加的斯",
    "country": "Spain",
    "aliases": [
      "加的斯",
      "Cadiz"
    ]
  },
  {
    "id": 2288,
    "name": "Necaxa",
    "zh_name": "内卡萨",
    "country": "Mexico",
    "aliases": [
      "内卡萨",
      "Necaxa"
    ]
  },
  {
    "id": 2287,
    "name": "Club America",
    "zh_name": "墨西哥美洲",
    "country": "Mexico",
    "aliases": [
      "墨西哥美洲",
      "Club America",
      "美洲队"
    ]
  },
  {
    "id": 2280,
    "name": "Club Tijuana",
    "zh_name": "蒂华纳",
    "country": "Mexico",
    "aliases": [
      "蒂华纳",
      "Club Tijuana"
    ]
  },
  {
    "id": 2938,
    "name": "Al-Ittihad FC",
    "zh_name": "吉达联合",
    "country": "Saudi-Arabia",
    "aliases": [
      "吉达联合",
      "Al-Ittihad FC"
    ]
  },
  {
    "id": 2936,
    "name": "Al Taawon",
    "zh_name": "布赖代合作",
    "country": "Saudi-Arabia",
    "aliases": [
      "布赖代合作",
      "Al Taawon",
      "泰渥"
    ]
  },
  {
    "id": 2940,
    "name": "Al Shabab",
    "zh_name": "利雅得青年",
    "country": "Saudi-Arabia",
    "aliases": [
      "利雅得青年",
      "Al Shabab",
      "利雅得青年人",
      "阿尔沙巴布"
    ]
  },
  {
    "id": 2286,
    "name": "U.N.A.M. - Pumas",
    "zh_name": "普马斯",
    "country": "Mexico",
    "aliases": [
      "普马斯",
      "U.N.A.M. - Pumas"
    ]
  },
  {
    "id": 2314,
    "name": "Atletico San Luis",
    "zh_name": "圣路易斯竞技",
    "country": "Mexico",
    "aliases": [
      "圣路易斯竞技",
      "Atletico San Luis"
    ]
  },
  {
    "id": 2184,
    "name": "Servette FC",
    "zh_name": "塞尔维特",
    "country": "Switzerland",
    "aliases": [
      "塞尔维特",
      "Servette FC"
    ]
  },
  {
    "id": 10509,
    "name": "Al Kholood",
    "zh_name": "卡路特",
    "country": "Saudi-Arabia",
    "aliases": [
      "卡路特",
      "Al Kholood",
      "阿尔科鲁德",
      "永恒FC",
      "拉斯永恒"
    ]
  },
  {
    "id": 509,
    "name": "Cesena",
    "zh_name": "切塞纳",
    "country": "Italy",
    "aliases": [
      "切塞纳",
      "Cesena"
    ]
  },
  {
    "id": 619,
    "name": "PAOK",
    "zh_name": "PAOK塞萨洛尼基",
    "country": "Greece",
    "aliases": [
      "PAOK塞萨洛尼基",
      "PAOK",
      "帕奥克",
      "塞萨洛"
    ]
  },
  {
    "id": 25484,
    "name": "San Diego",
    "zh_name": "圣地亚哥",
    "country": "USA",
    "aliases": [
      "圣地亚哥",
      "San Diego",
      "圣迭戈FC",
      "圣地亚哥FC"
    ]
  },
  {
    "id": 731,
    "name": "Sporting Gijon",
    "zh_name": "希洪体育",
    "country": "Spain",
    "aliases": [
      "希洪体育",
      "Sporting Gijon",
      "希洪竞技"
    ]
  },
  {
    "id": 2289,
    "name": "Leon",
    "zh_name": "莱昂",
    "country": "Mexico",
    "aliases": [
      "莱昂",
      "Leon"
    ]
  },
  {
    "id": 2290,
    "name": "Club Queretaro",
    "zh_name": "克雷塔罗",
    "country": "Mexico",
    "aliases": [
      "克雷塔罗",
      "Club Queretaro"
    ]
  },
  {
    "id": 321,
    "name": "Lillestrom",
    "zh_name": "利勒斯特",
    "country": "Norway",
    "aliases": [
      "利勒斯特",
      "Lillestrom",
      "利勒斯特伦",
      "利勒斯特罗姆"
    ]
  },
  {
    "id": 1578,
    "name": "Sudtirol",
    "zh_name": "南蒂罗尔",
    "country": "Italy",
    "aliases": [
      "南蒂罗尔",
      "Sudtirol"
    ]
  },
  {
    "id": 10511,
    "name": "Al Riyadh",
    "zh_name": "利雅得",
    "country": "Saudi-Arabia",
    "aliases": [
      "利雅得",
      "Al Riyadh",
      "利雅得体育"
    ]
  },
  {
    "id": 2283,
    "name": "Atlas",
    "zh_name": "阿特拉斯",
    "country": "Mexico",
    "aliases": [
      "阿特拉斯",
      "Atlas"
    ]
  },
  {
    "id": 63,
    "name": "Leeds",
    "zh_name": "利兹联",
    "country": "England",
    "aliases": [
      "利兹联",
      "Leeds"
    ]
  },
  {
    "id": 512,
    "name": "Frosinone",
    "zh_name": "弗罗西诺内",
    "country": "Italy",
    "aliases": [
      "弗罗西诺内",
      "Frosinone",
      "弗洛西诺"
    ]
  },
  {
    "id": 2931,
    "name": "Al-Fateh",
    "zh_name": "哈萨征服",
    "country": "Saudi-Arabia",
    "aliases": [
      "哈萨征服",
      "Al-Fateh",
      "法泰赫",
      "穆拜赖兹征服"
    ]
  },
  {
    "id": 2944,
    "name": "Al-Fayha",
    "zh_name": "费哈",
    "country": "Saudi-Arabia",
    "aliases": [
      "费哈",
      "Al-Fayha",
      "阿尔费哈",
      "迈季迈阿宽广"
    ]
  },
  {
    "id": 718,
    "name": "Oviedo",
    "zh_name": "奥维耶多",
    "country": "Spain",
    "aliases": [
      "奥维耶多",
      "Oviedo",
      "皇家奥维耶多"
    ]
  },
  {
    "id": 2928,
    "name": "Al Khaleej Saihat",
    "zh_name": "赛哈特海湾",
    "country": "Saudi-Arabia",
    "aliases": [
      "赛哈特海湾",
      "Al Khaleej Saihat",
      "卡利杰",
      "海湾FC"
    ]
  },
  {
    "id": 8157,
    "name": "FC Andorra",
    "zh_name": "FC安道尔",
    "country": "Spain",
    "aliases": [
      "FC安道尔",
      "FC Andorra",
      "安道尔FC"
    ]
  },
  {
    "id": 9585,
    "name": "Real Sociedad II",
    "zh_name": "皇家社会B队",
    "country": "Spain",
    "aliases": [
      "皇家社会B队",
      "Real Sociedad II"
    ]
  },
  {
    "id": 1581,
    "name": "Carrarese",
    "zh_name": "卡拉拉",
    "country": "Italy",
    "aliases": [
      "卡拉拉",
      "Carrarese",
      "卡拉雷塞"
    ]
  },
  {
    "id": 10139,
    "name": "AD Ceuta FC",
    "zh_name": "休达",
    "country": "Spain",
    "aliases": [
      "休达",
      "AD Ceuta FC"
    ]
  },
  {
    "id": 1693,
    "name": "Mantova",
    "zh_name": "曼托瓦",
    "country": "Italy",
    "aliases": [
      "曼托瓦",
      "Mantova"
    ]
  },
  {
    "id": 24608,
    "name": "Auckland",
    "zh_name": "奥克兰FC",
    "country": "New-Zealand",
    "aliases": [
      "奥克兰FC",
      "Auckland"
    ]
  },
  {
    "id": 944,
    "name": "Melbourne Victory",
    "zh_name": "墨尔本胜利",
    "country": "Australia",
    "aliases": [
      "墨尔本胜利",
      "Melbourne Victory",
      "墨胜利"
    ]
  },
  {
    "id": 1012,
    "name": "FC Thun",
    "zh_name": "图恩",
    "country": "Switzerland",
    "aliases": [
      "图恩",
      "FC Thun"
    ]
  },
  {
    "id": 899,
    "name": "Modena",
    "zh_name": "摩德纳",
    "country": "Italy",
    "aliases": [
      "摩德纳",
      "Modena"
    ]
  },
  {
    "id": 945,
    "name": "Melbourne City",
    "zh_name": "墨尔本城",
    "country": "Australia",
    "aliases": [
      "墨尔本城",
      "Melbourne City"
    ]
  },
  {
    "id": 943,
    "name": "Sydney",
    "zh_name": "悉尼FC",
    "country": "Australia",
    "aliases": [
      "悉尼FC",
      "Sydney"
    ]
  },
  {
    "id": 1013,
    "name": "Grasshoppers",
    "zh_name": "草蜢",
    "country": "Switzerland",
    "aliases": [
      "草蜢",
      "Grasshoppers"
    ]
  },
  {
    "id": 3713,
    "name": "Baník Ostrava",
    "zh_name": "俄斯特拉发",
    "country": "Czech-Republic",
    "aliases": [
      "俄斯特拉发",
      "Baník Ostrava"
    ]
  },
  {
    "id": 948,
    "name": "Adelaide United",
    "zh_name": "阿德莱德",
    "country": "Australia",
    "aliases": [
      "阿德莱德",
      "Adelaide United",
      "阿德莱德联",
      "阿德莱赫"
    ]
  },
  {
    "id": 783,
    "name": "FC Zurich",
    "zh_name": "苏黎世",
    "country": "Switzerland",
    "aliases": [
      "苏黎世",
      "FC Zurich"
    ]
  },
  {
    "id": 2250,
    "name": "Sigma Olomouc",
    "zh_name": "奥洛穆茨",
    "country": "Czech-Republic",
    "aliases": [
      "奥洛穆茨",
      "Sigma Olomouc"
    ]
  },
  {
    "id": 539,
    "name": "Levante",
    "zh_name": "莱万特",
    "country": "Spain",
    "aliases": [
      "莱万特",
      "Levante"
    ]
  },
  {
    "id": 488,
    "name": "Sassuolo",
    "zh_name": "萨索洛",
    "country": "Italy",
    "aliases": [
      "萨索洛",
      "Sassuolo"
    ]
  },
  {
    "id": 946,
    "name": "Newcastle Jets",
    "zh_name": "纽卡斯尔喷气机",
    "country": "Australia",
    "aliases": [
      "纽卡斯尔喷气机",
      "Newcastle Jets",
      "纽喷气机"
    ]
  },
  {
    "id": 797,
    "name": "Elche",
    "zh_name": "埃尔切",
    "country": "Spain",
    "aliases": [
      "埃尔切",
      "Elche"
    ]
  },
  {
    "id": 2291,
    "name": "Puebla",
    "zh_name": "普埃布拉",
    "country": "Mexico",
    "aliases": [
      "普埃布拉",
      "Puebla"
    ]
  },
  {
    "id": 2285,
    "name": "Santos Laguna",
    "zh_name": "桑托斯拉古纳",
    "country": "Mexico",
    "aliases": [
      "桑托斯拉古纳",
      "Santos Laguna"
    ]
  },
  {
    "id": 520,
    "name": "Cremonese",
    "zh_name": "克雷莫内塞",
    "country": "Italy",
    "aliases": [
      "克雷莫内塞",
      "Cremonese",
      "克雷莫纳"
    ]
  },
  {
    "id": 801,
    "name": "Pisa",
    "zh_name": "比萨",
    "country": "Italy",
    "aliases": [
      "比萨",
      "Pisa"
    ]
  },
  {
    "id": 630,
    "name": "FC Sion",
    "zh_name": "锡永",
    "country": "Switzerland",
    "aliases": [
      "锡永",
      "FC Sion"
    ]
  },
  {
    "id": 939,
    "name": "Western Sydney Wanderers",
    "zh_name": "西悉尼",
    "country": "Australia",
    "aliases": [
      "西悉尼",
      "Western Sydney Wanderers",
      "西悉尼流浪者"
    ]
  },
  {
    "id": 575,
    "name": "AEK Athens FC",
    "zh_name": "AEK雅典",
    "country": "Greece",
    "aliases": [
      "AEK雅典",
      "AEK Athens FC",
      "雅典AEK"
    ]
  },
  {
    "id": 1122,
    "name": "FK Jablonec",
    "zh_name": "亚布洛内茨",
    "country": "Czech-Republic",
    "aliases": [
      "亚布洛内茨",
      "FK Jablonec"
    ]
  },
  {
    "id": 640,
    "name": "Mlada Boleslav",
    "zh_name": "姆拉达博莱斯拉夫",
    "country": "Czech-Republic",
    "aliases": [
      "姆拉达博莱斯拉夫",
      "Mlada Boleslav",
      "博莱斯拉夫"
    ]
  },
  {
    "id": 941,
    "name": "Central Coast Mariners",
    "zh_name": "中央海岸",
    "country": "Australia",
    "aliases": [
      "中央海岸",
      "Central Coast Mariners",
      "中央海岸水手"
    ]
  },
  {
    "id": 947,
    "name": "Brisbane Roar",
    "zh_name": "布里斯班",
    "country": "Australia",
    "aliases": [
      "布里斯班",
      "Brisbane Roar",
      "布里斯班狮吼"
    ]
  },
  {
    "id": 942,
    "name": "Wellington Phoenix",
    "zh_name": "惠灵顿凤凰",
    "country": "New-Zealand",
    "aliases": [
      "惠灵顿凤凰",
      "Wellington Phoenix",
      "惠灵顿"
    ]
  },
  {
    "id": 940,
    "name": "Perth Glory",
    "zh_name": "珀斯",
    "country": "Australia",
    "aliases": [
      "珀斯",
      "Perth Glory",
      "珀斯光荣"
    ]
  },
  {
    "id": 2756,
    "name": "Suwon City FC",
    "zh_name": "水原FC",
    "country": "South-Korea",
    "aliases": [
      "水原FC",
      "Suwon City FC"
    ]
  },
  {
    "id": 2747,
    "name": "Daegu FC",
    "zh_name": "大邱FC",
    "country": "South-Korea",
    "aliases": [
      "大邱FC",
      "Daegu FC"
    ]
  },
  {
    "id": 374,
    "name": "Kalmar FF",
    "zh_name": "卡尔马",
    "country": "Sweden",
    "aliases": [
      "卡尔马",
      "Kalmar FF"
    ]
  },
  {
    "id": 553,
    "name": "Olympiakos Piraeus",
    "zh_name": "奥林匹亚科斯",
    "country": "Greece",
    "aliases": [
      "奥林匹亚科斯",
      "Olympiakos Piraeus",
      "奥林匹亚"
    ]
  },
  {
    "id": 15550,
    "name": "Macarthur",
    "zh_name": "麦克阿瑟",
    "country": "Australia",
    "aliases": [
      "麦克阿瑟",
      "Macarthur",
      "麦克阿瑟FC"
    ]
  },
  {
    "id": 644,
    "name": "FC Luzern",
    "zh_name": "卢塞恩",
    "country": "Switzerland",
    "aliases": [
      "卢塞恩",
      "FC Luzern",
      "琉森"
    ]
  },
  {
    "id": 611,
    "name": "Fenerbahçe",
    "zh_name": "费内巴切",
    "country": "Turkey",
    "aliases": [
      "费内巴切",
      "Fenerbahçe"
    ]
  },
  {
    "id": 6215,
    "name": "Dender",
    "zh_name": "登德尔",
    "country": "Belgium",
    "aliases": [
      "登德尔",
      "Dender"
    ]
  },
  {
    "id": 528,
    "name": "Avellino",
    "zh_name": "阿韦利诺",
    "country": "Italy",
    "aliases": [
      "阿韦利诺",
      "Avellino"
    ]
  },
  {
    "id": 2763,
    "name": "Incheon United",
    "zh_name": "仁川联",
    "country": "South-Korea",
    "aliases": [
      "仁川联",
      "Incheon United"
    ]
  },
  {
    "id": 283,
    "name": "Shimizu S-pulse",
    "zh_name": "清水心跳",
    "country": "Japan",
    "aliases": [
      "清水心跳",
      "Shimizu S-pulse",
      "清水鼓动"
    ]
  },
  {
    "id": 2748,
    "name": "FC Anyang",
    "zh_name": "FC安养",
    "country": "South-Korea",
    "aliases": [
      "FC安养",
      "FC Anyang",
      "安养FC"
    ]
  },
  {
    "id": 295,
    "name": "Sagan Tosu",
    "zh_name": "鸟栖沙岩",
    "country": "Japan",
    "aliases": [
      "鸟栖沙岩",
      "Sagan Tosu",
      "鸟栖砂岩"
    ]
  },
  {
    "id": 279,
    "name": "Consadole Sapporo",
    "zh_name": "札幌冈萨",
    "country": "Japan",
    "aliases": [
      "札幌冈萨",
      "Consadole Sapporo",
      "北海道札幌冈萨多",
      "札幌冈萨多"
    ]
  },
  {
    "id": 307,
    "name": "Yokohama FC",
    "zh_name": "横滨FC",
    "country": "Japan",
    "aliases": [
      "横滨FC",
      "Yokohama FC"
    ]
  },
  {
    "id": 310,
    "name": "Fagiano Okayama",
    "zh_name": "冈山绿雉",
    "country": "Japan",
    "aliases": [
      "冈山绿雉",
      "Fagiano Okayama"
    ]
  },
  {
    "id": 152,
    "name": "Juventude",
    "zh_name": "尤文图德",
    "country": "Brazil",
    "aliases": [
      "尤文图德",
      "Juventude"
    ]
  },
  {
    "id": 527,
    "name": "Virtus Entella",
    "zh_name": "恩特拉",
    "country": "Italy",
    "aliases": [
      "恩特拉",
      "Virtus Entella"
    ]
  },
  {
    "id": 147,
    "name": "Coritiba",
    "zh_name": "科里蒂巴",
    "country": "Brazil",
    "aliases": [
      "科里蒂巴",
      "Coritiba"
    ]
  },
  {
    "id": 280,
    "name": "Jubilo Iwata",
    "zh_name": "磐田喜悦",
    "country": "Japan",
    "aliases": [
      "磐田喜悦",
      "Jubilo Iwata"
    ]
  },
  {
    "id": 870,
    "name": "Padova",
    "zh_name": "帕多瓦",
    "country": "Italy",
    "aliases": [
      "帕多瓦",
      "Padova"
    ]
  },
  {
    "id": 3723,
    "name": "Hradec Králové",
    "zh_name": "赫拉德茨克拉洛韦",
    "country": "Czech-Republic",
    "aliases": [
      "赫拉德茨克拉洛韦",
      "Hradec Králové",
      "赫拉德茨"
    ]
  },
  {
    "id": 195,
    "name": "Willem II",
    "zh_name": "威廉二世",
    "country": "Netherlands",
    "aliases": [
      "威廉二世",
      "Willem II"
    ]
  },
  {
    "id": 427,
    "name": "Telstar",
    "zh_name": "特尔斯达",
    "country": "Netherlands",
    "aliases": [
      "特尔斯达",
      "Telstar"
    ]
  },
  {
    "id": 2241,
    "name": "Vasteras SK FK",
    "zh_name": "瓦斯特拉斯",
    "country": "Sweden",
    "aliases": [
      "瓦斯特拉斯",
      "Vasteras SK FK",
      "韦斯特罗斯"
    ]
  },
  {
    "id": 3719,
    "name": "Slovácko",
    "zh_name": "斯洛瓦茨科",
    "country": "Czech-Republic",
    "aliases": [
      "斯洛瓦茨科",
      "Slovácko",
      "斯洛瓦科"
    ]
  },
  {
    "id": 439,
    "name": "Godoy Cruz",
    "zh_name": "戈多伊克鲁斯",
    "country": "Argentina",
    "aliases": [
      "戈多伊克鲁斯",
      "Godoy Cruz"
    ]
  },
  {
    "id": 258,
    "name": "ST Johnstone",
    "zh_name": "圣约翰斯通",
    "country": "Scotland",
    "aliases": [
      "圣约翰斯通",
      "ST Johnstone"
    ]
  },
  {
    "id": 1389,
    "name": "Falkirk",
    "zh_name": "福尔柯克",
    "country": "Scotland",
    "aliases": [
      "福尔柯克",
      "Falkirk"
    ]
  },
  {
    "id": 734,
    "name": "Kortrijk",
    "zh_name": "科特赖克",
    "country": "Belgium",
    "aliases": [
      "科特赖克",
      "Kortrijk"
    ]
  },
  {
    "id": 600,
    "name": "Zulte Waregem",
    "zh_name": "威尔郡",
    "country": "Belgium",
    "aliases": [
      "威尔郡",
      "Zulte Waregem",
      "聚尔特瓦雷赫姆"
    ]
  },
  {
    "id": 21595,
    "name": "AVS",
    "zh_name": "阿维斯",
    "country": "Portugal",
    "aliases": [
      "阿维斯",
      "AVS",
      "A F S",
      "阿维斯SAD",
      "AFS"
    ]
  },
  {
    "id": 1299,
    "name": "Boulogne",
    "zh_name": "布洛涅",
    "country": "France",
    "aliases": [
      "布洛涅",
      "Boulogne"
    ]
  },
  {
    "id": 5902,
    "name": "RAAL La Louvière",
    "zh_name": "拉卢维耶尔",
    "country": "Belgium",
    "aliases": [
      "拉卢维耶尔",
      "RAAL La Louvière",
      "拉路维尔",
      "拉罗维拉"
    ]
  },
  {
    "id": 782,
    "name": "Slovan Liberec",
    "zh_name": "利贝雷茨",
    "country": "Czech-Republic",
    "aliases": [
      "利贝雷茨",
      "Slovan Liberec"
    ]
  },
  {
    "id": 3720,
    "name": "Teplice",
    "zh_name": "特普利采",
    "country": "Czech-Republic",
    "aliases": [
      "特普利采",
      "Teplice"
    ]
  },
  {
    "id": 158,
    "name": "Fortuna Düsseldorf",
    "zh_name": "杜塞多夫",
    "country": "Germany",
    "aliases": [
      "杜塞多夫",
      "Fortuna Düsseldorf",
      "杜塞尔多夫"
    ]
  },
  {
    "id": 1305,
    "name": "Bastia",
    "zh_name": "巴斯蒂亚",
    "country": "France",
    "aliases": [
      "巴斯蒂亚",
      "Bastia"
    ]
  },
  {
    "id": 206,
    "name": "Heracles",
    "zh_name": "赫拉克勒",
    "country": "Netherlands",
    "aliases": [
      "赫拉克勒",
      "Heracles",
      "赫拉克勒斯"
    ]
  },
  {
    "id": 87,
    "name": "Amiens",
    "zh_name": "亚眠",
    "country": "France",
    "aliases": [
      "亚眠",
      "Amiens"
    ]
  },
  {
    "id": 102,
    "name": "Nancy",
    "zh_name": "南锡",
    "country": "France",
    "aliases": [
      "南锡",
      "Nancy"
    ]
  },
  {
    "id": 196,
    "name": "Excelsior",
    "zh_name": "SBV精英",
    "country": "Netherlands",
    "aliases": [
      "SBV精英",
      "Excelsior",
      "精英",
      "鹿特丹精英"
    ]
  },
  {
    "id": 203,
    "name": "NAC Breda",
    "zh_name": "布雷达",
    "country": "Netherlands",
    "aliases": [
      "布雷达",
      "NAC Breda"
    ]
  },
  {
    "id": 188,
    "name": "Arminia Bielefeld",
    "zh_name": "比勒菲尔德",
    "country": "Germany",
    "aliases": [
      "比勒菲尔德",
      "Arminia Bielefeld",
      "比勒费",
      "比勒费尔德"
    ]
  },
  {
    "id": 183,
    "name": "Dynamo Dresden",
    "zh_name": "德累斯顿",
    "country": "Germany",
    "aliases": [
      "德累斯顿",
      "Dynamo Dresden",
      "德累斯顿迪纳摩"
    ]
  },
  {
    "id": 1298,
    "name": "Le Mans",
    "zh_name": "勒芒",
    "country": "France",
    "aliases": [
      "勒芒",
      "Le Mans"
    ]
  },
  {
    "id": 2945,
    "name": "Al-Hazm",
    "zh_name": "哈森姆",
    "country": "Saudi-Arabia",
    "aliases": [
      "哈森姆",
      "Al-Hazm",
      "拉斯决心"
    ]
  },
  {
    "id": 766,
    "name": "Halmstad",
    "zh_name": "哈尔姆斯塔德",
    "country": "Sweden",
    "aliases": [
      "哈尔姆斯塔德",
      "Halmstad",
      "哈尔姆斯"
    ]
  },
  {
    "id": 1313,
    "name": "Preußen Münster",
    "zh_name": "明斯特",
    "country": "Germany",
    "aliases": [
      "明斯特",
      "Preußen Münster",
      "普鲁士明斯特"
    ]
  },
  {
    "id": 10513,
    "name": "NEOM",
    "zh_name": "尼奥姆",
    "country": "Saudi-Arabia",
    "aliases": [
      "尼奥姆",
      "NEOM",
      "新未来SC"
    ]
  },
  {
    "id": 4724,
    "name": "Alverca",
    "zh_name": "阿尔维卡",
    "country": "Portugal",
    "aliases": [
      "阿尔维卡",
      "Alverca",
      "阿尔韦卡",
      "阿维卡"
    ]
  },
  {
    "id": 645,
    "name": "Galatasaray",
    "zh_name": "加拉塔萨",
    "country": "Turkey",
    "aliases": [
      "加拉塔萨",
      "Galatasaray",
      "加拉塔萨雷"
    ]
  },
  {
    "id": 603,
    "name": "Zlin",
    "zh_name": "兹林",
    "country": "Czech-Republic",
    "aliases": [
      "兹林",
      "Zlin"
    ]
  },
  {
    "id": 3724,
    "name": "Pardubice",
    "zh_name": "帕尔杜比采",
    "country": "Czech-Republic",
    "aliases": [
      "帕尔杜比采",
      "Pardubice"
    ]
  },
  {
    "id": 463,
    "name": "Aldosivi",
    "zh_name": "阿尔多希维",
    "country": "Argentina",
    "aliases": [
      "阿尔多希维",
      "Aldosivi",
      "阿尔多西维",
      "阿尔多斯维"
    ]
  },
  {
    "id": 3714,
    "name": "Bohemians 1905",
    "zh_name": "波希米亚人1905",
    "country": "Czech-Republic",
    "aliases": [
      "波希米亚人1905",
      "Bohemians 1905",
      "波希米亚1905"
    ]
  },
  {
    "id": 549,
    "name": "Beşiktaş",
    "zh_name": "贝西克塔斯",
    "country": "Turkey",
    "aliases": [
      "贝西克塔斯",
      "Beşiktaş",
      "贝西克塔"
    ]
  },
  {
    "id": 1066,
    "name": "Gimnasia de Mendoza",
    "zh_name": "门多萨体操",
    "country": "Argentina",
    "aliases": [
      "门多萨体操",
      "Gimnasia de Mendoza",
      "门多萨体操击剑"
    ]
  },
  {
    "id": 2166,
    "name": "Orgryte IS",
    "zh_name": "厄尔格里特",
    "country": "Sweden",
    "aliases": [
      "厄尔格里特",
      "Orgryte IS",
      "厄格里特",
      "奥尔格里特"
    ]
  },
  {
    "id": 73,
    "name": "Rotherham",
    "zh_name": "罗瑟汉姆",
    "country": "England",
    "aliases": [
      "罗瑟汉姆",
      "Rotherham",
      "罗瑟汉姆联"
    ]
  },
  {
    "id": 324,
    "name": "Stromsgodset",
    "zh_name": "斯特罗姆加斯特",
    "country": "Norway",
    "aliases": [
      "斯特罗姆加斯特",
      "Stromsgodset"
    ]
  },
  {
    "id": 328,
    "name": "Haugesund",
    "zh_name": "海于格松",
    "country": "Norway",
    "aliases": [
      "海于格松",
      "Haugesund"
    ]
  },
  {
    "id": 949,
    "name": "Panetolikos",
    "zh_name": "帕纳多里科斯",
    "country": "Greece",
    "aliases": [
      "帕纳多里科斯",
      "Panetolikos"
    ]
  },
  {
    "id": 12260,
    "name": "Atromitos",
    "zh_name": "阿特罗米托斯",
    "country": "Greece",
    "aliases": [
      "阿特罗米托斯",
      "Atromitos"
    ]
  },
  {
    "id": 571,
    "name": "Red Bull Salzburg",
    "zh_name": "萨尔茨堡红牛",
    "country": "Austria",
    "aliases": [
      "萨尔茨堡红牛",
      "Red Bull Salzburg",
      "FC萨尔茨堡",
      "萨尔茨堡"
    ]
  },
  {
    "id": 1124,
    "name": "OFI",
    "zh_name": "OFI克里特",
    "country": "Greece",
    "aliases": [
      "OFI克里特",
      "OFI",
      "克里特"
    ]
  },
  {
    "id": 1364,
    "name": "Exeter City",
    "zh_name": "埃克塞特城",
    "country": "England",
    "aliases": [
      "埃克塞特城",
      "Exeter City",
      "埃克塞特"
    ]
  },
  {
    "id": 2956,
    "name": "Damac",
    "zh_name": "达马克",
    "country": "Saudi-Arabia",
    "aliases": [
      "达马克",
      "Damac"
    ]
  },
  {
    "id": 799,
    "name": "Mirandes",
    "zh_name": "米兰德斯",
    "country": "Spain",
    "aliases": [
      "米兰德斯",
      "Mirandes"
    ]
  },
  {
    "id": 1337,
    "name": "Northampton",
    "zh_name": "北安普顿",
    "country": "England",
    "aliases": [
      "北安普顿",
      "Northampton",
      "北安普敦"
    ]
  },
  {
    "id": 955,
    "name": "Asteras Tripolis",
    "zh_name": "特里波利斯之星",
    "country": "Greece",
    "aliases": [
      "特里波利斯之星",
      "Asteras Tripolis"
    ]
  },
  {
    "id": 564,
    "name": "Başakşehir",
    "zh_name": "伊斯坦布尔",
    "country": "Turkey",
    "aliases": [
      "伊斯坦布尔",
      "Başakşehir",
      "巴萨克赛尔"
    ]
  },
  {
    "id": 515,
    "name": "Spezia",
    "zh_name": "斯佩齐亚",
    "country": "Italy",
    "aliases": [
      "斯佩齐亚",
      "Spezia"
    ]
  },
  {
    "id": 2977,
    "name": "Al Okhdood",
    "zh_name": "奈季兰沟渠",
    "country": "Saudi-Arabia",
    "aliases": [
      "奈季兰沟渠",
      "Al Okhdood",
      "阿科多"
    ]
  },
  {
    "id": 4360,
    "name": "Celje",
    "zh_name": "采列",
    "country": "Slovenia",
    "aliases": [
      "采列",
      "Celje"
    ]
  },
  {
    "id": 637,
    "name": "Sturm Graz",
    "zh_name": "格拉茨风暴",
    "country": "Austria",
    "aliases": [
      "格拉茨风暴",
      "Sturm Graz",
      "格风暴"
    ]
  },
  {
    "id": 781,
    "name": "Rapid Vienna",
    "zh_name": "维也纳快速",
    "country": "Austria",
    "aliases": [
      "维也纳快速",
      "Rapid Vienna",
      "维快速"
    ]
  },
  {
    "id": 957,
    "name": "Levadiakos",
    "zh_name": "莱瓦贾科斯",
    "country": "Greece",
    "aliases": [
      "莱瓦贾科斯",
      "Levadiakos"
    ]
  },
  {
    "id": 5050,
    "name": "Kifisia",
    "zh_name": "基菲西亚",
    "country": "Greece",
    "aliases": [
      "基菲西亚",
      "Kifisia",
      "基菲萨"
    ]
  },
  {
    "id": 1370,
    "name": "Cambridge United",
    "zh_name": "剑桥联",
    "country": "England",
    "aliases": [
      "剑桥联",
      "Cambridge United"
    ]
  },
  {
    "id": 651,
    "name": "Ferencvarosi TC",
    "zh_name": "费伦茨瓦罗斯",
    "country": "Hungary",
    "aliases": [
      "费伦茨瓦罗斯",
      "Ferencvarosi TC",
      "费伦茨"
    ]
  },
  {
    "id": 2110,
    "name": "Volos NFC",
    "zh_name": "沃洛斯",
    "country": "Greece",
    "aliases": [
      "沃洛斯",
      "Volos NFC"
    ]
  },
  {
    "id": 732,
    "name": "Zaragoza",
    "zh_name": "萨拉戈萨",
    "country": "Spain",
    "aliases": [
      "萨拉戈萨",
      "Zaragoza"
    ]
  },
  {
    "id": 726,
    "name": "Huesca",
    "zh_name": "韦斯卡",
    "country": "Spain",
    "aliases": [
      "韦斯卡",
      "Huesca"
    ]
  },
  {
    "id": 508,
    "name": "Bari",
    "zh_name": "巴里",
    "country": "Italy",
    "aliases": [
      "巴里",
      "Bari"
    ]
  },
  {
    "id": 2180,
    "name": "FC Winterthur",
    "zh_name": "温特图尔",
    "country": "Switzerland",
    "aliases": [
      "温特图尔",
      "FC Winterthur"
    ]
  },
  {
    "id": 14002,
    "name": "Mazatlán",
    "zh_name": "马萨特兰",
    "country": "Mexico",
    "aliases": [
      "马萨特兰",
      "Mazatlán"
    ]
  },
  {
    "id": 2172,
    "name": "Degerfors IF",
    "zh_name": "代格福什",
    "country": "Sweden",
    "aliases": [
      "代格福什",
      "Degerfors IF"
    ]
  },
  {
    "id": 998,
    "name": "Trabzonspor",
    "zh_name": "特拉布宗体育",
    "country": "Turkey",
    "aliases": [
      "特拉布宗体育",
      "Trabzonspor",
      "特拉布宗"
    ]
  },
  {
    "id": 1351,
    "name": "Port Vale",
    "zh_name": "维尔港",
    "country": "England",
    "aliases": [
      "维尔港",
      "Port Vale"
    ]
  },
  {
    "id": 1376,
    "name": "Notts County",
    "zh_name": "诺茨郡",
    "country": "England",
    "aliases": [
      "诺茨郡",
      "Notts County"
    ]
  },
  {
    "id": 1348,
    "name": "Milton Keynes Dons",
    "zh_name": "米尔顿凯恩斯",
    "country": "England",
    "aliases": [
      "米尔顿凯恩斯",
      "Milton Keynes Dons",
      "米尔顿"
    ]
  },
  {
    "id": 1832,
    "name": "Bromley",
    "zh_name": "布罗姆利",
    "country": "England",
    "aliases": [
      "布罗姆利",
      "Bromley",
      "布鲁姆利"
    ]
  },
  {
    "id": 880,
    "name": "Reggiana",
    "zh_name": "雷吉亚纳",
    "country": "Italy",
    "aliases": [
      "雷吉亚纳",
      "Reggiana"
    ]
  },
  {
    "id": 1123,
    "name": "Aris Thessalonikis",
    "zh_name": "阿里斯",
    "country": "Greece",
    "aliases": [
      "阿里斯",
      "Aris Thessalonikis",
      "阿瑞斯"
    ]
  },
  {
    "id": 397,
    "name": "FC Midtjylland",
    "zh_name": "中日德兰",
    "country": "Denmark",
    "aliases": [
      "中日德兰",
      "FC Midtjylland"
    ]
  },
  {
    "id": 336,
    "name": "Jagiellonia",
    "zh_name": "比亚韦",
    "country": "Poland",
    "aliases": [
      "比亚韦",
      "Jagiellonia",
      "乔治罗尼亚",
      "雅盖隆尼亚"
    ]
  },
  {
    "id": 3403,
    "name": "Pafos",
    "zh_name": "帕福斯",
    "country": "Cyprus",
    "aliases": [
      "帕福斯",
      "Pafos"
    ]
  },
  {
    "id": 3603,
    "name": "Samsunspor",
    "zh_name": "萨姆松体育",
    "country": "Turkey",
    "aliases": [
      "萨姆松体育",
      "Samsunspor"
    ]
  },
  {
    "id": 660,
    "name": "FC Vaduz",
    "zh_name": "瓦杜兹",
    "country": "Liechtenstein",
    "aliases": [
      "瓦杜兹",
      "FC Vaduz"
    ]
  },
  {
    "id": 3715,
    "name": "Dukla Praha",
    "zh_name": "杜克拉",
    "country": "Czech-Republic",
    "aliases": [
      "杜克拉",
      "Dukla Praha",
      "布拉格杜克拉"
    ]
  },
  {
    "id": 255,
    "name": "Livingston",
    "zh_name": "利文斯顿",
    "country": "Scotland",
    "aliases": [
      "利文斯顿",
      "Livingston"
    ]
  },
  {
    "id": 400,
    "name": "FC Copenhagen",
    "zh_name": "哥本哈根",
    "country": "Denmark",
    "aliases": [
      "哥本哈根",
      "FC Copenhagen",
      "哥本哈根FC"
    ]
  },
  {
    "id": 656,
    "name": "Slovan Bratislava",
    "zh_name": "布拉迪斯",
    "country": "Slovakia",
    "aliases": [
      "布拉迪斯",
      "Slovan Bratislava",
      "布拉迪斯拉发"
    ]
  },
  {
    "id": 3402,
    "name": "Omonia Nicosia",
    "zh_name": "奥莫尼亚",
    "country": "Cyprus",
    "aliases": [
      "奥莫尼亚",
      "Omonia Nicosia"
    ]
  },
  {
    "id": 725,
    "name": "Cultural Leonesa",
    "zh_name": "莱昂内萨",
    "country": "Spain",
    "aliases": [
      "莱昂内萨",
      "Cultural Leonesa",
      "莱昂文化体育"
    ]
  },
  {
    "id": 719,
    "name": "Tenerife",
    "zh_name": "特内里费",
    "country": "Spain",
    "aliases": [
      "特内里费",
      "Tenerife"
    ]
  },
  {
    "id": 9692,
    "name": "Eldense",
    "zh_name": "埃尔登斯",
    "country": "Spain",
    "aliases": [
      "埃尔登斯",
      "Eldense"
    ]
  },
  {
    "id": 9593,
    "name": "Sabadell",
    "zh_name": "萨瓦德尔",
    "country": "Spain",
    "aliases": [
      "萨瓦德尔",
      "Sabadell"
    ]
  },
  {
    "id": 9571,
    "name": "Celta de Vigo II",
    "zh_name": "维戈塞尔塔B队",
    "country": "Spain",
    "aliases": [
      "维戈塞尔塔B队",
      "Celta de Vigo II"
    ]
  },
  {
    "id": 2745,
    "name": "Bucheon FC 1995",
    "zh_name": "富川FC",
    "country": "South-Korea",
    "aliases": [
      "富川FC",
      "Bucheon FC 1995",
      "富川1995",
      "富川FC 1995"
    ]
  },
  {
    "id": 902,
    "name": "Ross County",
    "zh_name": "罗斯郡",
    "country": "Scotland",
    "aliases": [
      "罗斯郡",
      "Ross County"
    ]
  },
  {
    "id": 263,
    "name": "Beerschot VA",
    "zh_name": "比尔肖特",
    "country": "Belgium",
    "aliases": [
      "比尔肖特",
      "Beerschot VA",
      "比斯查"
    ]
  },
  {
    "id": 259,
    "name": "Lommel United",
    "zh_name": "洛默尔",
    "country": "Belgium",
    "aliases": [
      "洛默尔",
      "Lommel United"
    ]
  },
  {
    "id": 1026,
    "name": "Lask Linz",
    "zh_name": "LASK林茨",
    "country": "Austria",
    "aliases": [
      "LASK林茨",
      "Lask Linz",
      "林茨"
    ]
  },
  {
    "id": 419,
    "name": "Almere City FC",
    "zh_name": "阿尔梅勒",
    "country": "Netherlands",
    "aliases": [
      "阿尔梅勒",
      "Almere City FC",
      "阿尔梅勒城"
    ]
  },
  {
    "id": 417,
    "name": "Waalwijk",
    "zh_name": "瓦尔韦克",
    "country": "Netherlands",
    "aliases": [
      "瓦尔韦克",
      "Waalwijk"
    ]
  },
  {
    "id": 559,
    "name": "FCSB",
    "zh_name": "布加勒斯特星",
    "country": "Romania",
    "aliases": [
      "布加勒斯特星",
      "FCSB",
      "布星"
    ]
  },
  {
    "id": 132,
    "name": "Chapecoense-sc",
    "zh_name": "沙佩科恩斯",
    "country": "Brazil",
    "aliases": [
      "沙佩科恩斯",
      "Chapecoense-sc",
      "沙佩科"
    ]
  },
  {
    "id": 556,
    "name": "Qarabag",
    "zh_name": "卡拉巴赫",
    "country": "Azerbaijan",
    "aliases": [
      "卡拉巴赫",
      "Qarabag"
    ]
  },
  {
    "id": 525,
    "name": "Pescara",
    "zh_name": "佩斯卡拉",
    "country": "Italy",
    "aliases": [
      "佩斯卡拉",
      "Pescara"
    ]
  },
  {
    "id": 506,
    "name": "Benevento",
    "zh_name": "贝内文托",
    "country": "Italy",
    "aliases": [
      "贝内文托",
      "Benevento"
    ]
  },
  {
    "id": 598,
    "name": "FK Crvena Zvezda",
    "zh_name": "贝尔格莱德红星",
    "country": "Serbia",
    "aliases": [
      "贝尔格莱德红星",
      "FK Crvena Zvezda",
      "贝红星"
    ]
  },
  {
    "id": 298,
    "name": "Oita Trinita",
    "zh_name": "大分三神",
    "country": "Japan",
    "aliases": [
      "大分三神",
      "Oita Trinita"
    ]
  },
  {
    "id": 285,
    "name": "V-varen Nagasaki",
    "zh_name": "长崎航海",
    "country": "Japan",
    "aliases": [
      "长崎航海",
      "V-varen Nagasaki",
      "长崎成功丸"
    ]
  },
  {
    "id": 286,
    "name": "Vegalta Sendai",
    "zh_name": "仙台七夕",
    "country": "Japan",
    "aliases": [
      "仙台七夕",
      "Vegalta Sendai",
      "仙台维加泰"
    ]
  },
  {
    "id": 301,
    "name": "JEF United Chiba",
    "zh_name": "千叶市原",
    "country": "Japan",
    "aliases": [
      "千叶市原",
      "JEF United Chiba"
    ]
  },
  {
    "id": 129,
    "name": "Ceara",
    "zh_name": "塞阿拉",
    "country": "Brazil",
    "aliases": [
      "塞阿拉",
      "Ceara"
    ]
  },
  {
    "id": 305,
    "name": "Mito Hollyhock",
    "zh_name": "水户蜀葵",
    "country": "Japan",
    "aliases": [
      "水户蜀葵",
      "Mito Hollyhock"
    ]
  },
  {
    "id": 7834,
    "name": "Novorizontino",
    "zh_name": "新奥里藏蒂诺",
    "country": "Brazil",
    "aliases": [
      "新奥里藏蒂诺",
      "Novorizontino"
    ]
  },
  {
    "id": 142,
    "name": "Vila Nova",
    "zh_name": "维拉诺瓦",
    "country": "Brazil",
    "aliases": [
      "维拉诺瓦",
      "Vila Nova"
    ]
  },
  {
    "id": 123,
    "name": "Sport Recife",
    "zh_name": "累西腓体育",
    "country": "Brazil",
    "aliases": [
      "累西腓体育",
      "Sport Recife"
    ]
  },
  {
    "id": 299,
    "name": "Tokushima Vortis",
    "zh_name": "德岛漩涡",
    "country": "Japan",
    "aliases": [
      "德岛漩涡",
      "Tokushima Vortis"
    ]
  },
  {
    "id": 4322,
    "name": "Kataller Toyama",
    "zh_name": "富山胜利",
    "country": "Japan",
    "aliases": [
      "富山胜利",
      "Kataller Toyama"
    ]
  },
  {
    "id": 312,
    "name": "Montedio Yamagata",
    "zh_name": "山形山神",
    "country": "Japan",
    "aliases": [
      "山形山神",
      "Montedio Yamagata"
    ]
  },
  {
    "id": 7145,
    "name": "Tochigi City",
    "zh_name": "枥木城",
    "country": "Japan",
    "aliases": [
      "枥木城",
      "Tochigi City",
      "枥木市FC",
      "枥木市",
      "栃木市",
      "栃木市FC"
    ]
  },
  {
    "id": 308,
    "name": "Ventforet Kofu",
    "zh_name": "甲府风林",
    "country": "Japan",
    "aliases": [
      "甲府风林",
      "Ventforet Kofu"
    ]
  },
  {
    "id": 313,
    "name": "Omiya Ardija",
    "zh_name": "大宫松鼠RB",
    "country": "Japan",
    "aliases": [
      "大宫松鼠RB",
      "Omiya Ardija",
      "RB大宫松鼠",
      "大宫松鼠"
    ]
  },
  {
    "id": 4315,
    "name": "Blaublitz Akita",
    "zh_name": "秋田蓝色闪电",
    "country": "Japan",
    "aliases": [
      "秋田蓝色闪电",
      "Blaublitz Akita",
      "秋田蓝闪电",
      "秋田闪电"
    ]
  },
  {
    "id": 1198,
    "name": "Remo",
    "zh_name": "雷莫",
    "country": "Brazil",
    "aliases": [
      "雷莫",
      "Remo",
      "里莫"
    ]
  },
  {
    "id": 4317,
    "name": "Fujieda MYFC",
    "zh_name": "藤枝MYFC",
    "country": "Japan",
    "aliases": [
      "藤枝MYFC",
      "Fujieda MYFC"
    ]
  },
  {
    "id": 10409,
    "name": "Tegevajaro Miyazaki",
    "zh_name": "宫崎特格瓦嘉洛",
    "country": "Japan",
    "aliases": [
      "宫崎特格瓦嘉洛",
      "Tegevajaro Miyazaki",
      "宫崎惊奇牛鸟",
      "宫崎棒牛鸟",
      "宫崎特格瓦雅罗",
      "宫崎棒牛"
    ]
  },
  {
    "id": 7127,
    "name": "Iwaki",
    "zh_name": "磐城",
    "country": "Japan",
    "aliases": [
      "磐城",
      "Iwaki",
      "磐城FC"
    ]
  },
  {
    "id": 10075,
    "name": "Imabari",
    "zh_name": "FC今治",
    "country": "Japan",
    "aliases": [
      "FC今治",
      "Imabari",
      "今治FC"
    ]
  },
  {
    "id": 1584,
    "name": "Vicenza Virtus",
    "zh_name": "维琴察",
    "country": "Italy",
    "aliases": [
      "维琴察",
      "Vicenza Virtus"
    ]
  },
  {
    "id": 4326,
    "name": "Vanraure Hachinohe",
    "zh_name": "万劳雷八户",
    "country": "Japan",
    "aliases": [
      "万劳雷八户",
      "Vanraure Hachinohe",
      "八户云罗里",
      "八户",
      "八户南源"
    ]
  },
  {
    "id": 876,
    "name": "Arezzo",
    "zh_name": "阿雷佐",
    "country": "Italy",
    "aliases": [
      "阿雷佐",
      "Arezzo"
    ]
  },
  {
    "id": 507,
    "name": "Ascoli",
    "zh_name": "阿斯科利",
    "country": "Italy",
    "aliases": [
      "阿斯科利",
      "Ascoli"
    ]
  },
  {
    "id": 420,
    "name": "Cambuur",
    "zh_name": "坎布尔",
    "country": "Netherlands",
    "aliases": [
      "坎布尔",
      "Cambuur"
    ]
  },
  {
    "id": 652,
    "name": "Shamrock Rovers",
    "zh_name": "沙姆洛克流浪",
    "country": "Ireland",
    "aliases": [
      "沙姆洛克流浪",
      "Shamrock Rovers",
      "沙姆洛克流浪者"
    ]
  },
  {
    "id": 198,
    "name": "ADO Den Haag",
    "zh_name": "海牙",
    "country": "Netherlands",
    "aliases": [
      "海牙",
      "ADO Den Haag"
    ]
  },
  {
    "id": 550,
    "name": "Shakhtar Donetsk",
    "zh_name": "顿涅茨克矿工",
    "country": "Ukraine",
    "aliases": [
      "顿涅茨克矿工",
      "Shakhtar Donetsk"
    ]
  },
  {
    "id": 566,
    "name": "Ludogorets",
    "zh_name": "卢多戈雷",
    "country": "Bulgaria",
    "aliases": [
      "卢多戈雷",
      "Ludogorets",
      "卢多戈雷茨"
    ]
  },
  {
    "id": 667,
    "name": "Lincoln Red Imps FC",
    "zh_name": "林肯红魔",
    "country": "Gibraltar",
    "aliases": [
      "林肯红魔",
      "Lincoln Red Imps FC",
      "红色小鬼",
      "林肯红色小鬼"
    ]
  },
  {
    "id": 88,
    "name": "Caen",
    "zh_name": "卡昂",
    "country": "France",
    "aliases": [
      "卡昂",
      "Caen"
    ]
  },
  {
    "id": 1165,
    "name": "KuPS",
    "zh_name": "古比斯",
    "country": "Finland",
    "aliases": [
      "古比斯",
      "KuPS",
      "库普斯",
      "库奥皮奥"
    ]
  },
  {
    "id": 89,
    "name": "Dijon",
    "zh_name": "第戎",
    "country": "France",
    "aliases": [
      "第戎",
      "Dijon"
    ]
  },
  {
    "id": 115,
    "name": "Sochaux",
    "zh_name": "索肖",
    "country": "France",
    "aliases": [
      "索肖",
      "Sochaux"
    ]
  },
  {
    "id": 98,
    "name": "Ajaccio",
    "zh_name": "阿雅克肖",
    "country": "France",
    "aliases": [
      "阿雅克肖",
      "Ajaccio"
    ]
  },
  {
    "id": 218,
    "name": "Tondela",
    "zh_name": "通德拉",
    "country": "Portugal",
    "aliases": [
      "通德拉",
      "Tondela"
    ]
  },
  {
    "id": 620,
    "name": "Dinamo Zagreb",
    "zh_name": "萨格勒布迪纳摩",
    "country": "Croatia",
    "aliases": [
      "萨格勒布迪纳摩",
      "Dinamo Zagreb",
      "萨迪纳摩"
    ]
  },
  {
    "id": 231,
    "name": "Farense",
    "zh_name": "SC法伦斯",
    "country": "Portugal",
    "aliases": [
      "SC法伦斯",
      "Farense",
      "法伦斯"
    ]
  },
  {
    "id": 416,
    "name": "FC Volendam",
    "zh_name": "福伦丹",
    "country": "Netherlands",
    "aliases": [
      "福伦丹",
      "FC Volendam"
    ]
  },
  {
    "id": 214,
    "name": "Maritimo",
    "zh_name": "马里迪莫",
    "country": "Portugal",
    "aliases": [
      "马里迪莫",
      "Maritimo"
    ]
  },
  {
    "id": 177,
    "name": "SSV Jahn Regensburg",
    "zh_name": "雷根斯堡",
    "country": "Germany",
    "aliases": [
      "雷根斯堡",
      "SSV Jahn Regensburg"
    ]
  },
  {
    "id": 222,
    "name": "Boavista",
    "zh_name": "博阿维斯塔",
    "country": "Portugal",
    "aliases": [
      "博阿维斯塔",
      "Boavista"
    ]
  },
  {
    "id": 238,
    "name": "Academico Viseu",
    "zh_name": "维塞乌",
    "country": "Portugal",
    "aliases": [
      "维塞乌",
      "Academico Viseu",
      "维塞乌学院"
    ]
  },
  {
    "id": 604,
    "name": "Maccabi Tel Aviv",
    "zh_name": "特拉维夫马卡比",
    "country": "Israel",
    "aliases": [
      "特拉维夫马卡比",
      "Maccabi Tel Aviv"
    ]
  },
  {
    "id": 1158,
    "name": "LDU de Quito",
    "zh_name": "基多体大",
    "country": "Ecuador",
    "aliases": [
      "基多体大",
      "LDU de Quito",
      "基多大学",
      "基多体育大学"
    ]
  },
  {
    "id": 1324,
    "name": "VfL Osnabrück",
    "zh_name": "奥斯纳",
    "country": "Germany",
    "aliases": [
      "奥斯纳",
      "VfL Osnabrück",
      "奥斯纳布吕克"
    ]
  },
  {
    "id": 738,
    "name": "SK Beveren",
    "zh_name": "贝弗伦",
    "country": "Belgium",
    "aliases": [
      "贝弗伦",
      "SK Beveren"
    ]
  },
  {
    "id": 3364,
    "name": "Borac Banja Luka",
    "zh_name": "巴尼亚卢卡",
    "country": "Bosnia",
    "aliases": [
      "巴尼亚卢卡",
      "Borac Banja Luka",
      "巴尼亚卢卡战士"
    ]
  },
  {
    "id": 2992,
    "name": "Al Najma",
    "zh_name": "奈季马",
    "country": "Saudi-Arabia",
    "aliases": [
      "奈季马",
      "Al Najma",
      "阿尔纳杰玛",
      "内志",
      "欧奈宰纳伊马"
    ]
  },
  {
    "id": 3684,
    "name": "FC Noah",
    "zh_name": "诺亚FC",
    "country": "Armenia",
    "aliases": [
      "诺亚FC",
      "FC Noah"
    ]
  },
  {
    "id": 1320,
    "name": "Energie Cottbus",
    "zh_name": "科特布斯",
    "country": "Germany",
    "aliases": [
      "科特布斯",
      "Energie Cottbus"
    ]
  },
  {
    "id": 2312,
    "name": "Atlante FC",
    "zh_name": "亚特兰特",
    "country": "Mexico",
    "aliases": [
      "亚特兰特",
      "Atlante FC"
    ]
  },
  {
    "id": 1004,
    "name": "Kasımpaşa",
    "zh_name": "卡斯帕萨",
    "country": "Turkey",
    "aliases": [
      "卡斯帕萨",
      "Kasımpaşa"
    ]
  },
  {
    "id": 2930,
    "name": "Al-Faisaly FC",
    "zh_name": "哈马赫费萨利",
    "country": "Saudi-Arabia",
    "aliases": [
      "哈马赫费萨利",
      "Al-Faisaly FC",
      "费萨里",
      "阿尔费萨里",
      "费萨里FC"
    ]
  },
  {
    "id": 3200,
    "name": "Martigues",
    "zh_name": "马蒂格",
    "country": "France",
    "aliases": [
      "马蒂格",
      "Martigues"
    ]
  },
  {
    "id": 1652,
    "name": "SSV Ulm 1846",
    "zh_name": "乌尔姆",
    "country": "Germany",
    "aliases": [
      "乌尔姆",
      "SSV Ulm 1846"
    ]
  },
  {
    "id": 2951,
    "name": "Abha",
    "zh_name": "艾卜哈",
    "country": "Saudi-Arabia",
    "aliases": [
      "艾卜哈",
      "Abha"
    ]
  },
  {
    "id": 997,
    "name": "Gençlerbirliği S.K.",
    "zh_name": "青年联合",
    "country": "Turkey",
    "aliases": [
      "青年联合",
      "Gençlerbirliği S.K."
    ]
  },
  {
    "id": 6343,
    "name": "Çorum FK",
    "zh_name": "乔鲁姆",
    "country": "Turkey",
    "aliases": [
      "乔鲁姆",
      "Çorum FK"
    ]
  },
  {
    "id": 26738,
    "name": "Al Diriyah",
    "zh_name": "迪里耶",
    "country": "Saudi-Arabia",
    "aliases": [
      "迪里耶",
      "Al Diriyah",
      "阿尔迪里耶"
    ]
  },
  {
    "id": 3716,
    "name": "Karviná",
    "zh_name": "卡尔维纳",
    "country": "Czech-Republic",
    "aliases": [
      "卡尔维纳",
      "Karviná"
    ]
  },
  {
    "id": 9,
    "name": "Spain",
    "zh_name": "西班牙",
    "country": "Spain",
    "aliases": [
      "西班牙",
      "Spain"
    ]
  },
  {
    "id": 607,
    "name": "Konyaspor",
    "zh_name": "科尼亚体育",
    "country": "Turkey",
    "aliases": [
      "科尼亚体育",
      "Konyaspor"
    ]
  },
  {
    "id": 7411,
    "name": "Kocaelispor",
    "zh_name": "科贾埃利体育",
    "country": "Turkey",
    "aliases": [
      "科贾埃利体育",
      "Kocaelispor"
    ]
  },
  {
    "id": 994,
    "name": "Göztepe",
    "zh_name": "格兹特佩",
    "country": "Turkey",
    "aliases": [
      "格兹特佩",
      "Göztepe"
    ]
  },
  {
    "id": 1009,
    "name": "Erzurumspor FK",
    "zh_name": "埃尔祖鲁姆体育",
    "country": "Turkey",
    "aliases": [
      "埃尔祖鲁姆体育",
      "Erzurumspor FK"
    ]
  },
  {
    "id": 3573,
    "name": "Gaziantep FK",
    "zh_name": "加济安泰普",
    "country": "Turkey",
    "aliases": [
      "加济安泰普",
      "Gaziantep FK"
    ]
  },
  {
    "id": 3579,
    "name": "Amed",
    "zh_name": "阿梅德",
    "country": "Turkey",
    "aliases": [
      "阿梅德",
      "Amed"
    ]
  },
  {
    "id": 3588,
    "name": "Eyüpspor",
    "zh_name": "埃于普体育",
    "country": "Turkey",
    "aliases": [
      "埃于普体育",
      "Eyüpspor"
    ]
  },
  {
    "id": 572,
    "name": "Dynamo Kyiv",
    "zh_name": "基辅迪纳摩",
    "country": "Ukraine",
    "aliases": [
      "基辅迪纳摩",
      "Dynamo Kyiv"
    ]
  },
  {
    "id": 1153,
    "name": "Independiente del Valle",
    "zh_name": "山谷独立",
    "country": "Ecuador",
    "aliases": [
      "山谷独立",
      "Independiente del Valle",
      "德尔瓦耶独立",
      "德尔瓦耶"
    ]
  },
  {
    "id": 2,
    "name": "France",
    "zh_name": "法国",
    "country": "France",
    "aliases": [
      "法国",
      "France"
    ]
  },
  {
    "id": 757,
    "name": "Aalesund",
    "zh_name": "奥勒松",
    "country": "Norway",
    "aliases": [
      "奥勒松",
      "Aalesund"
    ]
  },
  {
    "id": 4257,
    "name": "Artis",
    "zh_name": "阿尔蒂斯布尔诺",
    "country": "Czech-Republic",
    "aliases": [
      "阿尔蒂斯布尔诺",
      "Artis",
      "布尔诺阿特斯"
    ]
  },
  {
    "id": 996,
    "name": "Alanyaspor",
    "zh_name": "阿兰亚体育",
    "country": "Turkey",
    "aliases": [
      "阿兰亚体育",
      "Alanyaspor"
    ]
  },
  {
    "id": 2142,
    "name": "Bryne",
    "zh_name": "布莱尼",
    "country": "Norway",
    "aliases": [
      "布莱尼",
      "Bryne"
    ]
  },
  {
    "id": 2424,
    "name": "Estudiantes de Rio Cuarto",
    "zh_name": "里奥夸尔托大学生",
    "country": "Argentina",
    "aliases": [
      "里奥夸尔托大学生",
      "Estudiantes de Rio Cuarto"
    ]
  },
  {
    "id": 461,
    "name": "San Martin S.J.",
    "zh_name": "圣胡安圣马丁",
    "country": "Argentina",
    "aliases": [
      "圣胡安圣马丁",
      "San Martin S.J."
    ]
  },
  {
    "id": 1007,
    "name": "Rizespor",
    "zh_name": "里泽体育",
    "country": "Turkey",
    "aliases": [
      "里泽体育",
      "Rizespor"
    ]
  },
  {
    "id": 339,
    "name": "Legia Warszawa",
    "zh_name": "华沙莱吉亚",
    "country": "Poland",
    "aliases": [
      "华沙莱吉亚",
      "Legia Warszawa",
      "华沙军团"
    ]
  },
  {
    "id": 347,
    "name": "Lech Poznan",
    "zh_name": "波兹南莱赫",
    "country": "Poland",
    "aliases": [
      "波兹南莱赫",
      "Lech Poznan",
      "波兹南"
    ]
  },
  {
    "id": 2318,
    "name": "Palestino",
    "zh_name": "巴勒斯坦人",
    "country": "Chile",
    "aliases": [
      "巴勒斯坦人",
      "Palestino"
    ]
  },
  {
    "id": 1152,
    "name": "Barcelona SC",
    "zh_name": "瓜亚基尔",
    "country": "Ecuador",
    "aliases": [
      "瓜亚基尔",
      "Barcelona SC"
    ]
  },
  {
    "id": 664,
    "name": "Kairat Almaty",
    "zh_name": "阿拉木图凯拉特",
    "country": "Kazakhstan",
    "aliases": [
      "阿拉木图凯拉特",
      "Kairat Almaty",
      "阿拉木图"
    ]
  },
  {
    "id": 3702,
    "name": "Bolívar",
    "zh_name": "玻利瓦尔",
    "country": "Bolivia",
    "aliases": [
      "玻利瓦尔",
      "Bolívar"
    ]
  },
  {
    "id": 1176,
    "name": "Cerro Porteno",
    "zh_name": "波特诺",
    "country": "Paraguay",
    "aliases": [
      "波特诺",
      "Cerro Porteno",
      "波特诺山丘"
    ]
  },
  {
    "id": 334,
    "name": "Start",
    "zh_name": "斯达",
    "country": "Norway",
    "aliases": [
      "斯达",
      "Start"
    ]
  },
  {
    "id": 278,
    "name": "Vikingur Reykjavik",
    "zh_name": "维京古尔",
    "country": "Iceland",
    "aliases": [
      "维京古尔",
      "Vikingur Reykjavik",
      "雷克雅未克维京人",
      "维京古"
    ]
  },
  {
    "id": 836,
    "name": "SHANGHAI SIPG",
    "zh_name": "上海海港",
    "country": "China",
    "aliases": [
      "上海海港",
      "SHANGHAI SIPG"
    ]
  },
  {
    "id": 833,
    "name": "Shanghai Shenhua",
    "zh_name": "上海申花",
    "country": "China",
    "aliases": [
      "上海申花",
      "Shanghai Shenhua"
    ]
  },
  {
    "id": 601,
    "name": "Austria Vienna",
    "zh_name": "奥地利维也纳",
    "country": "Austria",
    "aliases": [
      "奥地利维也纳",
      "Austria Vienna"
    ]
  },
  {
    "id": 830,
    "name": "Beijing Guoan",
    "zh_name": "北京国安",
    "country": "China",
    "aliases": [
      "北京国安",
      "Beijing Guoan",
      "北京FC"
    ]
  },
  {
    "id": 4160,
    "name": "Rīgas FS",
    "zh_name": "里加FS",
    "country": "Latvia",
    "aliases": [
      "里加FS",
      "Rīgas FS",
      "里加足球学院"
    ]
  },
  {
    "id": 14281,
    "name": "Drita",
    "zh_name": "德里塔",
    "country": "Kosovo",
    "aliases": [
      "德里塔",
      "Drita"
    ]
  },
  {
    "id": 5648,
    "name": "Chengdu Better City",
    "zh_name": "成都蓉城",
    "country": "China",
    "aliases": [
      "成都蓉城",
      "Chengdu Better City",
      "梅州客家"
    ]
  },
  {
    "id": 378,
    "name": "IFK Norrkoping",
    "zh_name": "北雪平",
    "country": "Sweden",
    "aliases": [
      "北雪平",
      "IFK Norrkoping"
    ]
  },
  {
    "id": 3733,
    "name": "Zbrojovka Brno",
    "zh_name": "布尔诺",
    "country": "Czech-Republic",
    "aliases": [
      "布尔诺",
      "Zbrojovka Brno",
      "布尔诺兵工厂"
    ]
  },
  {
    "id": 21265,
    "name": "Yunnan Yukun",
    "zh_name": "云南玉昆",
    "country": "China",
    "aliases": [
      "云南玉昆",
      "Yunnan Yukun"
    ]
  },
  {
    "id": 21263,
    "name": "Dalian Zhixing",
    "zh_name": "大连英博",
    "country": "China",
    "aliases": [
      "大连英博",
      "Dalian Zhixing"
    ]
  },
  {
    "id": 844,
    "name": "Shandong Luneng",
    "zh_name": "山东泰山",
    "country": "China",
    "aliases": [
      "山东泰山",
      "Shandong Luneng"
    ]
  },
  {
    "id": 21262,
    "name": "Chongqing Tongliang Long",
    "zh_name": "重庆铜梁龙",
    "country": "China",
    "aliases": [
      "重庆铜梁龙",
      "Chongqing Tongliang Long"
    ]
  },
  {
    "id": 837,
    "name": "Tianjin Teda",
    "zh_name": "天津津门虎",
    "country": "China",
    "aliases": [
      "天津津门虎",
      "Tianjin Teda"
    ]
  },
  {
    "id": 840,
    "name": "Henan Jianye",
    "zh_name": "河南队",
    "country": "China",
    "aliases": [
      "河南队",
      "Henan Jianye"
    ]
  },
  {
    "id": 848,
    "name": "Hangzhou Greentown",
    "zh_name": "浙江队",
    "country": "China",
    "aliases": [
      "浙江队",
      "Hangzhou Greentown"
    ]
  },
  {
    "id": 1431,
    "name": "Qingdao Jonoon",
    "zh_name": "青岛海牛",
    "country": "China",
    "aliases": [
      "青岛海牛",
      "Qingdao Jonoon"
    ]
  },
  {
    "id": 5684,
    "name": "Shenyang Urban",
    "zh_name": "辽宁铁人",
    "country": "China",
    "aliases": [
      "辽宁铁人",
      "Shenyang Urban"
    ]
  },
  {
    "id": 5686,
    "name": "Sichuan Jiuniu",
    "zh_name": "深圳新鹏城",
    "country": "China",
    "aliases": [
      "深圳新鹏城",
      "Sichuan Jiuniu"
    ]
  },
  {
    "id": 5695,
    "name": "Wuhan Three Towns",
    "zh_name": "武汉三镇",
    "country": "China",
    "aliases": [
      "武汉三镇",
      "Wuhan Three Towns"
    ]
  },
  {
    "id": 17265,
    "name": "Qingdao Youth Island",
    "zh_name": "青岛西海岸",
    "country": "China",
    "aliases": [
      "青岛西海岸",
      "Qingdao Youth Island"
    ]
  },
  {
    "id": 10,
    "name": "England",
    "zh_name": "英格兰",
    "country": "England",
    "aliases": [
      "英格兰",
      "England"
    ]
  },
  {
    "id": 7573,
    "name": "Western United",
    "zh_name": "西部联",
    "country": "Australia",
    "aliases": [
      "西部联",
      "Western United"
    ]
  },
  {
    "id": 2099,
    "name": "Panserraikos",
    "zh_name": "潘塞莱科斯",
    "country": "Greece",
    "aliases": [
      "潘塞莱科斯",
      "Panserraikos",
      "潘瑟莱科斯"
    ]
  },
  {
    "id": 632,
    "name": "Universitatea Craiova",
    "zh_name": "CS克拉约瓦大学",
    "country": "Romania",
    "aliases": [
      "CS克拉约瓦大学",
      "Universitatea Craiova",
      "克拉约瓦大学",
      "克拉约瓦"
    ]
  },
  {
    "id": 27,
    "name": "Portugal",
    "zh_name": "葡萄牙",
    "country": "Portugal",
    "aliases": [
      "葡萄牙",
      "Portugal"
    ]
  },
  {
    "id": 561,
    "name": "HNK Rijeka",
    "zh_name": "里耶卡",
    "country": "Croatia",
    "aliases": [
      "里耶卡",
      "HNK Rijeka"
    ]
  },
  {
    "id": 2356,
    "name": "Club Nacional",
    "zh_name": "乌拉圭民族",
    "country": "Uruguay",
    "aliases": [
      "乌拉圭民族",
      "Club Nacional",
      "蒙国民",
      "蒙得维的亚国民"
    ]
  },
  {
    "id": 25,
    "name": "Germany",
    "zh_name": "德国",
    "country": "Germany",
    "aliases": [
      "德国",
      "Germany"
    ]
  },
  {
    "id": 1118,
    "name": "Netherlands",
    "zh_name": "荷兰",
    "country": "Netherlands",
    "aliases": [
      "荷兰",
      "Netherlands"
    ]
  },
  {
    "id": 1,
    "name": "Belgium",
    "zh_name": "比利时",
    "country": "Belgium",
    "aliases": [
      "比利时",
      "Belgium"
    ]
  },
  {
    "id": 1179,
    "name": "Libertad Asuncion",
    "zh_name": "亚松森自由",
    "country": "Paraguay",
    "aliases": [
      "亚松森自由",
      "Libertad Asuncion",
      "自由俱乐部",
      "亚自由"
    ]
  },
  {
    "id": 2348,
    "name": "Penarol",
    "zh_name": "佩纳罗尔",
    "country": "Uruguay",
    "aliases": [
      "佩纳罗尔",
      "Penarol"
    ]
  },
  {
    "id": 13976,
    "name": "Sabah FA",
    "zh_name": "萨巴",
    "country": "Azerbaijan",
    "aliases": [
      "萨巴",
      "Sabah FA",
      "萨巴赫"
    ]
  },
  {
    "id": 2553,
    "name": "Alianza Lima",
    "zh_name": "利马联盟",
    "country": "Peru",
    "aliases": [
      "利马联盟",
      "Alianza Lima"
    ]
  },
  {
    "id": 5354,
    "name": "Larne",
    "zh_name": "拉恩",
    "country": "Northern-Ireland",
    "aliases": [
      "拉恩",
      "Larne"
    ]
  },
  {
    "id": 5046,
    "name": "Kalamata",
    "zh_name": "卡拉马塔",
    "country": "Greece",
    "aliases": [
      "卡拉马塔",
      "Kalamata",
      "卡拉玛塔"
    ]
  },
  {
    "id": 17991,
    "name": "Iraklis 1908",
    "zh_name": "伊拉克利斯",
    "country": "Greece",
    "aliases": [
      "伊拉克利斯",
      "Iraklis 1908"
    ]
  },
  {
    "id": 1128,
    "name": "Independiente Medellin",
    "zh_name": "麦德林独立",
    "country": "Colombia",
    "aliases": [
      "麦德林独立",
      "Independiente Medellin",
      "麦独立"
    ]
  },
  {
    "id": 588,
    "name": "Zrinjski",
    "zh_name": "兹林尼",
    "country": "Bosnia",
    "aliases": [
      "兹林尼",
      "Zrinjski",
      "兹林尼斯基",
      "日林斯基"
    ]
  },
  {
    "id": 3683,
    "name": "Ararat-Armenia",
    "zh_name": "亚拉腊",
    "country": "Armenia",
    "aliases": [
      "亚拉腊",
      "Ararat-Armenia",
      "阿拉拉特亚美尼亚",
      "阿拉特阿美尼亚"
    ]
  },
  {
    "id": 646,
    "name": "Levski Sofia",
    "zh_name": "索列夫",
    "country": "Bulgaria",
    "aliases": [
      "索列夫",
      "Levski Sofia",
      "索非亚列夫斯基",
      "索菲亚列夫斯基"
    ]
  },
  {
    "id": 609,
    "name": "Shkendija",
    "zh_name": "什肯迪亚",
    "country": "Macedonia",
    "aliases": [
      "什肯迪亚",
      "Shkendija"
    ]
  },
  {
    "id": 2562,
    "name": "Cienciano",
    "zh_name": "西恩夏诺",
    "country": "Peru",
    "aliases": [
      "西恩夏诺",
      "Cienciano"
    ]
  },
  {
    "id": 3327,
    "name": "Egnatia Rrogozhinë",
    "zh_name": "艾格纳蒂亚",
    "country": "Albania",
    "aliases": [
      "艾格纳蒂亚",
      "Egnatia Rrogozhinë"
    ]
  },
  {
    "id": 394,
    "name": "Dinamo Minsk",
    "zh_name": "明斯克迪纳摩",
    "country": "Belarus",
    "aliases": [
      "明斯克迪纳摩",
      "Dinamo Minsk"
    ]
  },
  {
    "id": 3,
    "name": "Croatia",
    "zh_name": "克罗地亚",
    "country": "Croatia",
    "aliases": [
      "克罗地亚",
      "Croatia"
    ]
  },
  {
    "id": 15,
    "name": "Switzerland",
    "zh_name": "瑞士",
    "country": "Switzerland",
    "aliases": [
      "瑞士",
      "Switzerland"
    ]
  },
  {
    "id": 953,
    "name": "Larisa",
    "zh_name": "拉里萨",
    "country": "Greece",
    "aliases": [
      "拉里萨",
      "Larisa"
    ]
  },
  {
    "id": 3854,
    "name": "Shelbourne",
    "zh_name": "舒尔本",
    "country": "Ireland",
    "aliases": [
      "舒尔本",
      "Shelbourne",
      "谢尔伯恩"
    ]
  },
  {
    "id": 563,
    "name": "Hapoel Beer Sheva",
    "zh_name": "贝尔谢巴工人",
    "country": "Israel",
    "aliases": [
      "贝尔谢巴工人",
      "Hapoel Beer Sheva"
    ]
  },
  {
    "id": 354,
    "name": "The New Saints",
    "zh_name": "新圣徒",
    "country": "Wales",
    "aliases": [
      "新圣徒",
      "The New Saints"
    ]
  },
  {
    "id": 677,
    "name": "Olimpija Ljubljana",
    "zh_name": "卢布尔雅那",
    "country": "Slovenia",
    "aliases": [
      "卢布尔雅那",
      "Olimpija Ljubljana"
    ]
  },
  {
    "id": 1157,
    "name": "Universidad Catolica",
    "zh_name": "天主教大学",
    "country": "Ecuador",
    "aliases": [
      "天主教大学",
      "Universidad Catolica"
    ]
  },
  {
    "id": 777,
    "name": "Türkiye",
    "zh_name": "土耳其",
    "country": "Turkey",
    "aliases": [
      "土耳其",
      "Türkiye"
    ]
  },
  {
    "id": 608,
    "name": "HNK Hajduk Split",
    "zh_name": "哈伊杜克",
    "country": "Croatia",
    "aliases": [
      "哈伊杜克",
      "HNK Hajduk Split",
      "斯海杜克",
      "斯普利特哈伊杜克"
    ]
  },
  {
    "id": 775,
    "name": "Austria",
    "zh_name": "奥地利",
    "country": "Austria",
    "aliases": [
      "奥地利",
      "Austria"
    ]
  },
  {
    "id": 701,
    "name": "KI Klaksvik",
    "zh_name": "克拉克斯",
    "country": "Faroe-Islands",
    "aliases": [
      "克拉克斯",
      "KI Klaksvik",
      "克拉克斯维克"
    ]
  },
  {
    "id": 2546,
    "name": "Sporting Cristal",
    "zh_name": "水晶体育",
    "country": "Peru",
    "aliases": [
      "水晶体育",
      "Sporting Cristal",
      "水晶竞技"
    ]
  },
  {
    "id": 10124,
    "name": "Riga",
    "zh_name": "里加FC",
    "country": "Latvia",
    "aliases": [
      "里加FC",
      "Riga",
      "里加"
    ]
  },
  {
    "id": 2808,
    "name": "Caracas FC",
    "zh_name": "加拉加斯",
    "country": "Venezuela",
    "aliases": [
      "加拉加斯",
      "Caracas FC"
    ]
  },
  {
    "id": 2271,
    "name": "Petrocub",
    "zh_name": "佩特罗库布",
    "country": "Moldova",
    "aliases": [
      "佩特罗库布",
      "Petrocub",
      "佩特罗古"
    ]
  },
  {
    "id": 1025,
    "name": "Wolfsberger AC",
    "zh_name": "沃尔夫斯贝格",
    "country": "Austria",
    "aliases": [
      "沃尔夫斯贝格",
      "Wolfsberger AC"
    ]
  },
  {
    "id": 3502,
    "name": "Saburtalo",
    "zh_name": "萨布尔塔洛",
    "country": "Georgia",
    "aliases": [
      "萨布尔塔洛",
      "Saburtalo"
    ]
  },
  {
    "id": 1138,
    "name": "America de Cali",
    "zh_name": "卡利美洲",
    "country": "Colombia",
    "aliases": [
      "卡利美洲",
      "America de Cali"
    ]
  },
  {
    "id": 649,
    "name": "HJK Helsinki",
    "zh_name": "赫尔辛基",
    "country": "Finland",
    "aliases": [
      "赫尔辛基",
      "HJK Helsinki",
      "赫尔辛基HJK",
      "HJK"
    ]
  },
  {
    "id": 2315,
    "name": "Colo Colo",
    "zh_name": "科洛科洛",
    "country": "Chile",
    "aliases": [
      "科洛科洛",
      "Colo Colo"
    ]
  },
  {
    "id": 3491,
    "name": "Raków Częstochowa",
    "zh_name": "琴斯托霍瓦",
    "country": "Poland",
    "aliases": [
      "琴斯托霍瓦",
      "Raków Częstochowa"
    ]
  },
  {
    "id": 21,
    "name": "Denmark",
    "zh_name": "丹麦",
    "country": "Denmark",
    "aliases": [
      "丹麦",
      "Denmark"
    ]
  },
  {
    "id": 1091,
    "name": "Slovenia",
    "zh_name": "斯洛文尼亚",
    "country": "Slovenia",
    "aliases": [
      "斯洛文尼亚",
      "Slovenia",
      "斯洛文尼"
    ]
  },
  {
    "id": 3342,
    "name": "Inter Club d'Escaldes",
    "zh_name": "埃斯卡尔德斯",
    "country": "Andorra",
    "aliases": [
      "埃斯卡尔德斯",
      "Inter Club d'Escaldes",
      "国际艾斯卡迪斯"
    ]
  },
  {
    "id": 1090,
    "name": "Norway",
    "zh_name": "挪威",
    "country": "Norway",
    "aliases": [
      "挪威",
      "Norway"
    ]
  },
  {
    "id": 2540,
    "name": "Universitario",
    "zh_name": "体育大学",
    "country": "Peru",
    "aliases": [
      "体育大学",
      "Universitario",
      "利马体育大学",
      "大学体育"
    ]
  },
  {
    "id": 1108,
    "name": "Scotland",
    "zh_name": "苏格兰",
    "country": "Scotland",
    "aliases": [
      "苏格兰",
      "Scotland"
    ]
  },
  {
    "id": 614,
    "name": "AEK Larnaca",
    "zh_name": "AEK拉纳卡",
    "country": "Cyprus",
    "aliases": [
      "AEK拉纳卡",
      "AEK Larnaca",
      "拉纳卡"
    ]
  },
  {
    "id": 1104,
    "name": "Georgia",
    "zh_name": "格鲁吉亚",
    "country": "Georgia",
    "aliases": [
      "格鲁吉亚",
      "Georgia"
    ]
  },
  {
    "id": 3872,
    "name": "Kauno Žalgiris",
    "zh_name": "考诺萨基列斯",
    "country": "Lithuania",
    "aliases": [
      "考诺萨基列斯",
      "Kauno Žalgiris"
    ]
  },
  {
    "id": 2827,
    "name": "Puerto Cabello",
    "zh_name": "卡贝略港",
    "country": "Venezuela",
    "aliases": [
      "卡贝略港",
      "Puerto Cabello"
    ]
  },
  {
    "id": 4626,
    "name": "Hamrun Spartans",
    "zh_name": "哈姆рун斯巴达",
    "country": "Malta",
    "aliases": [
      "哈姆рун斯巴达",
      "Hamrun Spartans"
    ]
  },
  {
    "id": 769,
    "name": "Hungary",
    "zh_name": "匈牙利",
    "country": "Hungary",
    "aliases": [
      "匈牙利",
      "Hungary"
    ]
  },
  {
    "id": 14,
    "name": "Serbia",
    "zh_name": "塞尔维亚",
    "country": "Serbia",
    "aliases": [
      "塞尔维亚",
      "Serbia"
    ]
  },
  {
    "id": 2359,
    "name": "Racing Montevideo",
    "zh_name": "蒙得维的亚竞技",
    "country": "Uruguay",
    "aliases": [
      "蒙得维的亚竞技",
      "Racing Montevideo"
    ]
  },
  {
    "id": 4256,
    "name": "Grazer AK",
    "zh_name": "格拉茨AK",
    "country": "Austria",
    "aliases": [
      "格拉茨AK",
      "Grazer AK"
    ]
  },
  {
    "id": 2246,
    "name": "CFR 1907 Cluj",
    "zh_name": "克卢日",
    "country": "Romania",
    "aliases": [
      "克卢日",
      "CFR 1907 Cluj"
    ]
  },
  {
    "id": 562,
    "name": "FC Astana",
    "zh_name": "阿斯塔纳",
    "country": "Kazakhstan",
    "aliases": [
      "阿斯塔纳",
      "FC Astana"
    ]
  },
  {
    "id": 568,
    "name": "Sheriff Tiraspol",
    "zh_name": "谢里夫",
    "country": "Moldova",
    "aliases": [
      "谢里夫",
      "Sheriff Tiraspol"
    ]
  },
  {
    "id": 573,
    "name": "FK Partizan",
    "zh_name": "贝尔格莱德游击",
    "country": "Serbia",
    "aliases": [
      "贝尔格莱德游击",
      "FK Partizan"
    ]
  },
  {
    "id": 768,
    "name": "Italy",
    "zh_name": "意大利",
    "country": "Italy",
    "aliases": [
      "意大利",
      "Italy"
    ]
  },
  {
    "id": 276,
    "name": "Breidablik",
    "zh_name": "布雷达比利克",
    "country": "Iceland",
    "aliases": [
      "布雷达比利克",
      "Breidablik",
      "贝雷达",
      "贝雷达比历克"
    ]
  },
  {
    "id": 770,
    "name": "Czech Republic",
    "zh_name": "捷克",
    "country": "Czech-Republic",
    "aliases": [
      "捷克",
      "Czech Republic"
    ]
  },
  {
    "id": 773,
    "name": "Slovakia",
    "zh_name": "斯洛伐克",
    "country": "Slovakia",
    "aliases": [
      "斯洛伐克",
      "Slovakia"
    ]
  },
  {
    "id": 774,
    "name": "Romania",
    "zh_name": "罗马尼亚",
    "country": "Romania",
    "aliases": [
      "罗马尼亚",
      "Romania"
    ]
  },
  {
    "id": 1113,
    "name": "Bosnia & Herzegovina",
    "zh_name": "波黑",
    "country": "Bosnia",
    "aliases": [
      "波黑",
      "Bosnia & Herzegovina"
    ]
  },
  {
    "id": 3700,
    "name": "Always Ready",
    "zh_name": "时刻准备",
    "country": "Bolivia",
    "aliases": [
      "时刻准备",
      "Always Ready",
      "时刻准备着"
    ]
  },
  {
    "id": 3706,
    "name": "Nacional Potosí",
    "zh_name": "波托西民族",
    "country": "Bolivia",
    "aliases": [
      "波托西民族",
      "Nacional Potosí"
    ]
  },
  {
    "id": 618,
    "name": "SCR Altach",
    "zh_name": "阿尔特阿赫",
    "country": "Austria",
    "aliases": [
      "阿尔特阿赫",
      "SCR Altach",
      "阿尔塔奇"
    ]
  },
  {
    "id": 1072,
    "name": "TSV Hartberg",
    "zh_name": "哈特贝格",
    "country": "Austria",
    "aliases": [
      "哈特贝格",
      "TSV Hartberg",
      "哈特堡格"
    ]
  },
  {
    "id": 2330,
    "name": "Coquimbo Unido",
    "zh_name": "科金博联",
    "country": "Chile",
    "aliases": [
      "科金博联",
      "Coquimbo Unido",
      "科金博联合"
    ]
  },
  {
    "id": 772,
    "name": "Ukraine",
    "zh_name": "乌克兰",
    "country": "Ukraine",
    "aliases": [
      "乌克兰",
      "Ukraine"
    ]
  },
  {
    "id": 2361,
    "name": "Boston River",
    "zh_name": "波士顿河",
    "country": "Uruguay",
    "aliases": [
      "波士顿河",
      "Boston River"
    ]
  },
  {
    "id": 2810,
    "name": "Carabobo FC",
    "zh_name": "卡拉沃沃",
    "country": "Venezuela",
    "aliases": [
      "卡拉沃沃",
      "Carabobo FC"
    ]
  },
  {
    "id": 1398,
    "name": "WSG Wattens",
    "zh_name": "WSG蒂罗尔",
    "country": "Austria",
    "aliases": [
      "WSG蒂罗尔",
      "WSG Wattens",
      "瓦滕斯"
    ]
  },
  {
    "id": 1028,
    "name": "Ried",
    "zh_name": "里德",
    "country": "Austria",
    "aliases": [
      "里德",
      "Ried"
    ]
  },
  {
    "id": 5,
    "name": "Sweden",
    "zh_name": "瑞典",
    "country": "Sweden",
    "aliases": [
      "瑞典",
      "Sweden"
    ]
  },
  {
    "id": 709,
    "name": "Pyunik Yerevan",
    "zh_name": "埃里温凤凰",
    "country": "Armenia",
    "aliases": [
      "埃里温凤凰",
      "Pyunik Yerevan"
    ]
  },
  {
    "id": 1182,
    "name": "Olimpia",
    "zh_name": "亚松森奥林匹亚",
    "country": "Paraguay",
    "aliases": [
      "亚松森奥林匹亚",
      "Olimpia",
      "奥林匹亚"
    ]
  },
  {
    "id": 776,
    "name": "Rep. Of Ireland",
    "zh_name": "爱尔兰",
    "country": "Ireland",
    "aliases": [
      "爱尔兰",
      "Rep. Of Ireland"
    ]
  },
  {
    "id": 2390,
    "name": "Paks",
    "zh_name": "保克什",
    "country": "Hungary",
    "aliases": [
      "保克什",
      "Paks"
    ]
  },
  {
    "id": 2807,
    "name": "Deportivo Tachira FC",
    "zh_name": "塔奇拉",
    "country": "Venezuela",
    "aliases": [
      "塔奇拉",
      "Deportivo Tachira FC"
    ]
  },
  {
    "id": 3528,
    "name": "Paide",
    "zh_name": "派德",
    "country": "Estonia",
    "aliases": [
      "派德",
      "Paide"
    ]
  },
  {
    "id": 1399,
    "name": "Austria Lustenau",
    "zh_name": "奥地利卢斯特瑙",
    "country": "Austria",
    "aliases": [
      "奥地利卢斯特瑙",
      "Austria Lustenau"
    ]
  },
  {
    "id": 2323,
    "name": "Universidad de Chile",
    "zh_name": "智利大学",
    "country": "Chile",
    "aliases": [
      "智利大学",
      "Universidad de Chile"
    ]
  },
  {
    "id": 24,
    "name": "Poland",
    "zh_name": "波兰",
    "country": "Poland",
    "aliases": [
      "波兰",
      "Poland"
    ]
  },
  {
    "id": 1135,
    "name": "Junior",
    "zh_name": "巴兰基亚",
    "country": "Colombia",
    "aliases": [
      "巴兰基亚",
      "Junior",
      "巴兰基亚青年"
    ]
  },
  {
    "id": 1142,
    "name": "Deportes Tolima",
    "zh_name": "托利马",
    "country": "Colombia",
    "aliases": [
      "托利马",
      "Deportes Tolima",
      "托利马体育"
    ]
  },
  {
    "id": 778,
    "name": "Albania",
    "zh_name": "阿尔巴尼亚",
    "country": "Albania",
    "aliases": [
      "阿尔巴尼亚",
      "Albania",
      "阿尔巴尼"
    ]
  },
  {
    "id": 2365,
    "name": "Atletico Torque",
    "zh_name": "蒙得维的亚城力矩",
    "country": "Uruguay",
    "aliases": [
      "蒙得维的亚城力矩",
      "Atletico Torque"
    ]
  },
  {
    "id": 2554,
    "name": "FBC Melgar",
    "zh_name": "梅尔加",
    "country": "Peru",
    "aliases": [
      "梅尔加",
      "FBC Melgar"
    ]
  },
  {
    "id": 1175,
    "name": "Nacional Asuncion",
    "zh_name": "亚松森国民",
    "country": "Paraguay",
    "aliases": [
      "亚松森国民",
      "Nacional Asuncion"
    ]
  },
  {
    "id": 1136,
    "name": "Once Caldas",
    "zh_name": "卡尔达斯",
    "country": "Colombia",
    "aliases": [
      "卡尔达斯",
      "Once Caldas"
    ]
  },
  {
    "id": 1163,
    "name": "Ilves",
    "zh_name": "伊利维斯",
    "country": "Finland",
    "aliases": [
      "伊利维斯",
      "Ilves",
      "伊尔韦斯",
      "伊利芙斯",
      "伊尔维斯",
      "坦佩雷山猫"
    ]
  },
  {
    "id": 2247,
    "name": "Apoel Nicosia",
    "zh_name": "希腊人竞技",
    "country": "Cyprus",
    "aliases": [
      "希腊人竞技",
      "Apoel Nicosia"
    ]
  },
  {
    "id": 26,
    "name": "Argentina",
    "zh_name": "阿根廷",
    "country": "Argentina",
    "aliases": [
      "阿根廷",
      "Argentina"
    ]
  },
  {
    "id": 1117,
    "name": "Greece",
    "zh_name": "希腊",
    "country": "Greece",
    "aliases": [
      "希腊",
      "Greece"
    ]
  },
  {
    "id": 853,
    "name": "CSKA Sofia",
    "zh_name": "索陆军",
    "country": "Bulgaria",
    "aliases": [
      "索陆军",
      "CSKA Sofia",
      "索非亚中央陆军",
      "索菲亚中央陆军"
    ]
  },
  {
    "id": 18,
    "name": "Iceland",
    "zh_name": "冰岛",
    "country": "Iceland",
    "aliases": [
      "冰岛",
      "Iceland"
    ]
  },
  {
    "id": 767,
    "name": "Wales",
    "zh_name": "威尔士",
    "country": "Wales",
    "aliases": [
      "威尔士",
      "Wales"
    ]
  },
  {
    "id": 1174,
    "name": "Club Guarani",
    "zh_name": "瓜拉尼",
    "country": "Paraguay",
    "aliases": [
      "瓜拉尼",
      "Club Guarani"
    ]
  },
  {
    "id": 586,
    "name": "FK Zalgiris Vilnius",
    "zh_name": "萨尔基利斯",
    "country": "Lithuania",
    "aliases": [
      "萨尔基利斯",
      "FK Zalgiris Vilnius"
    ]
  },
  {
    "id": 1139,
    "name": "Santa Fe",
    "zh_name": "圣菲",
    "country": "Colombia",
    "aliases": [
      "圣菲",
      "Santa Fe",
      "圣菲独立"
    ]
  },
  {
    "id": 1105,
    "name": "FYR Macedonia",
    "zh_name": "北马其顿",
    "country": "Macedonia",
    "aliases": [
      "北马其顿",
      "FYR Macedonia"
    ]
  },
  {
    "id": 1106,
    "name": "Cyprus",
    "zh_name": "塞浦路斯",
    "country": "Cyprus",
    "aliases": [
      "塞浦路斯",
      "Cyprus"
    ]
  },
  {
    "id": 648,
    "name": "Zira",
    "zh_name": "兹拉",
    "country": "Azerbaijan",
    "aliases": [
      "兹拉",
      "Zira"
    ]
  },
  {
    "id": 687,
    "name": "Flora Tallinn",
    "zh_name": "塔林弗罗拉",
    "country": "Estonia",
    "aliases": [
      "塔林弗罗拉",
      "Flora Tallinn"
    ]
  },
  {
    "id": 1094,
    "name": "Armenia",
    "zh_name": "亚美尼亚",
    "country": "Armenia",
    "aliases": [
      "亚美尼亚",
      "Armenia"
    ]
  },
  {
    "id": 1098,
    "name": "Faroe Islands",
    "zh_name": "法罗群岛",
    "country": "Faroe-Islands",
    "aliases": [
      "法罗群岛",
      "Faroe Islands"
    ]
  },
  {
    "id": 1111,
    "name": "Kosovo",
    "zh_name": "科索沃",
    "country": "Kosovo",
    "aliases": [
      "科索沃",
      "Kosovo"
    ]
  },
  {
    "id": 1092,
    "name": "Latvia",
    "zh_name": "拉脱维亚",
    "country": "Latvia",
    "aliases": [
      "拉脱维亚",
      "Latvia"
    ]
  },
  {
    "id": 1100,
    "name": "Belarus",
    "zh_name": "白俄罗斯",
    "country": "Belarus",
    "aliases": [
      "白俄罗斯",
      "Belarus"
    ]
  },
  {
    "id": 1116,
    "name": "Israel",
    "zh_name": "以色列",
    "country": "Israel",
    "aliases": [
      "以色列",
      "Israel"
    ]
  },
  {
    "id": 1101,
    "name": "Estonia",
    "zh_name": "爱沙尼亚",
    "country": "Estonia",
    "aliases": [
      "爱沙尼亚",
      "Estonia"
    ]
  },
  {
    "id": 1102,
    "name": "Luxembourg",
    "zh_name": "卢森堡",
    "country": "Luxembourg",
    "aliases": [
      "卢森堡",
      "Luxembourg"
    ]
  },
  {
    "id": 1103,
    "name": "Bulgaria",
    "zh_name": "保加利亚",
    "country": "Bulgaria",
    "aliases": [
      "保加利亚",
      "Bulgaria"
    ]
  },
  {
    "id": 1125,
    "name": "Millonarios",
    "zh_name": "百万富翁",
    "country": "Colombia",
    "aliases": [
      "百万富翁",
      "Millonarios"
    ]
  },
  {
    "id": 684,
    "name": "FC Differdange 03",
    "zh_name": "迪弗当日",
    "country": "Luxembourg",
    "aliases": [
      "迪弗当日",
      "FC Differdange 03"
    ]
  },
  {
    "id": 3711,
    "name": "The Strongest",
    "zh_name": "最强者",
    "country": "Bolivia",
    "aliases": [
      "最强者",
      "The Strongest"
    ]
  },
  {
    "id": 12733,
    "name": "Ballkani",
    "zh_name": "巴尔干尼",
    "country": "Kosovo",
    "aliases": [
      "巴尔干尼",
      "Ballkani"
    ]
  },
  {
    "id": 2273,
    "name": "FC Levadia Tallinn",
    "zh_name": "塔林利瓦迪亚",
    "country": "Estonia",
    "aliases": [
      "塔林利瓦迪亚",
      "FC Levadia Tallinn"
    ]
  },
  {
    "id": 1183,
    "name": "Sportivo Luqueno",
    "zh_name": "卢克尼奥体育",
    "country": "Paraguay",
    "aliases": [
      "卢克尼奥体育",
      "Sportivo Luqueno"
    ]
  },
  {
    "id": 3326,
    "name": "Dinamo Tirana",
    "zh_name": "地拉那迪纳摩",
    "country": "Albania",
    "aliases": [
      "地拉那迪纳摩",
      "Dinamo Tirana"
    ]
  },
  {
    "id": 31,
    "name": "Morocco",
    "zh_name": "摩洛哥",
    "country": "Morocco",
    "aliases": [
      "摩洛哥",
      "Morocco"
    ]
  },
  {
    "id": 1137,
    "name": "Atletico Nacional",
    "zh_name": "麦德林国民竞技",
    "country": "Colombia",
    "aliases": [
      "麦德林国民竞技",
      "Atletico Nacional"
    ]
  },
  {
    "id": 1187,
    "name": "Sportivo Trinidense",
    "zh_name": "特立尼登斯",
    "country": "Paraguay",
    "aliases": [
      "特立尼登斯",
      "Sportivo Trinidense"
    ]
  },
  {
    "id": 3843,
    "name": "St Patrick's Athl.",
    "zh_name": "圣帕特里克竞技",
    "country": "Ireland",
    "aliases": [
      "圣帕特里克竞技",
      "St Patrick's Athl."
    ]
  },
  {
    "id": 406,
    "name": "Aarhus",
    "zh_name": "奥胡斯",
    "country": "Denmark",
    "aliases": [
      "奥胡斯",
      "Aarhus"
    ]
  },
  {
    "id": 2994,
    "name": "U. Catolica",
    "zh_name": "天主教大学",
    "country": "Chile",
    "aliases": [
      "天主教大学",
      "U. Catolica"
    ]
  },
  {
    "id": 2320,
    "name": "O'Higgins",
    "zh_name": "奥伊金斯",
    "country": "Chile",
    "aliases": [
      "奥伊金斯",
      "O'Higgins",
      "奥希金斯"
    ]
  },
  {
    "id": 398,
    "name": "FC Nordsjaelland",
    "zh_name": "北西兰",
    "country": "Denmark",
    "aliases": [
      "北西兰",
      "FC Nordsjaelland"
    ]
  },
  {
    "id": 2328,
    "name": "Huachipato",
    "zh_name": "瓦奇巴托",
    "country": "Chile",
    "aliases": [
      "瓦奇巴托",
      "Huachipato"
    ]
  },
  {
    "id": 1120,
    "name": "Spartak Trnava",
    "zh_name": "特尔纳瓦斯巴达",
    "country": "Slovakia",
    "aliases": [
      "特尔纳瓦斯巴达",
      "Spartak Trnava"
    ]
  },
  {
    "id": 274,
    "name": "Valur Reykjavik",
    "zh_name": "瓦路尔",
    "country": "Iceland",
    "aliases": [
      "瓦路尔",
      "Valur Reykjavik",
      "瓦鲁尔"
    ]
  },
  {
    "id": 771,
    "name": "Northern Ireland",
    "zh_name": "北爱尔兰",
    "country": "Northern-Ireland",
    "aliases": [
      "北爱尔兰",
      "Northern Ireland"
    ]
  },
  {
    "id": 583,
    "name": "Linfield",
    "zh_name": "林菲尔德",
    "country": "Northern-Ireland",
    "aliases": [
      "林菲尔德",
      "Linfield"
    ]
  },
  {
    "id": 1099,
    "name": "Finland",
    "zh_name": "芬兰",
    "country": "Finland",
    "aliases": [
      "芬兰",
      "Finland"
    ]
  },
  {
    "id": 1095,
    "name": "Kazakhstan",
    "zh_name": "哈萨克斯坦",
    "country": "Kazakhstan",
    "aliases": [
      "哈萨克斯坦",
      "Kazakhstan",
      "哈萨克"
    ]
  },
  {
    "id": 32,
    "name": "Egypt",
    "zh_name": "埃及",
    "country": "Egypt",
    "aliases": [
      "埃及",
      "Egypt"
    ]
  },
  {
    "id": 1109,
    "name": "Montenegro",
    "zh_name": "黑山",
    "country": "Montenegro",
    "aliases": [
      "黑山",
      "Montenegro"
    ]
  },
  {
    "id": 3745,
    "name": "Dečić",
    "zh_name": "德西奇",
    "country": "Montenegro",
    "aliases": [
      "德西奇",
      "Dečić"
    ]
  },
  {
    "id": 2402,
    "name": "Gyori ETO FC",
    "zh_name": "杰尔",
    "country": "Hungary",
    "aliases": [
      "杰尔",
      "Gyori ETO FC"
    ]
  },
  {
    "id": 691,
    "name": "Milsami Orhei",
    "zh_name": "米尔萨米",
    "country": "Moldova",
    "aliases": [
      "米尔萨米",
      "Milsami Orhei"
    ]
  },
  {
    "id": 2353,
    "name": "Juventud",
    "zh_name": "尤文图德",
    "country": "Uruguay",
    "aliases": [
      "尤文图德",
      "Juventud"
    ]
  },
  {
    "id": 10487,
    "name": "Sportivo Ameliano",
    "zh_name": "亚美利亚人",
    "country": "Paraguay",
    "aliases": [
      "亚美利亚人",
      "Sportivo Ameliano"
    ]
  },
  {
    "id": 4135,
    "name": "Auda",
    "zh_name": "奥达",
    "country": "Latvia",
    "aliases": [
      "奥达",
      "Auda"
    ]
  },
  {
    "id": 4625,
    "name": "Floriana",
    "zh_name": "弗洛里亚纳",
    "country": "Malta",
    "aliases": [
      "弗洛里亚纳",
      "Floriana"
    ]
  },
  {
    "id": 2840,
    "name": "UCV",
    "zh_name": "塞萨尔瓦列霍大学",
    "country": "Venezuela",
    "aliases": [
      "塞萨尔瓦列霍大学",
      "UCV",
      "委内瑞拉中央大学"
    ]
  },
  {
    "id": 5308,
    "name": "Virtus",
    "zh_name": "维图斯",
    "country": "San-Marino",
    "aliases": [
      "维图斯",
      "Virtus"
    ]
  },
  {
    "id": 8,
    "name": "Colombia",
    "zh_name": "哥伦比亚",
    "country": "Colombia",
    "aliases": [
      "哥伦比亚",
      "Colombia"
    ]
  },
  {
    "id": 13,
    "name": "Senegal",
    "zh_name": "塞内加尔",
    "country": "Senegal",
    "aliases": [
      "塞内加尔",
      "Senegal"
    ]
  },
  {
    "id": 5529,
    "name": "Canada",
    "zh_name": "加拿大",
    "country": "Canada",
    "aliases": [
      "加拿大",
      "Canada"
    ]
  },
  {
    "id": 10476,
    "name": "Deportivo Recoleta",
    "zh_name": "雷科莱塔",
    "country": "Paraguay",
    "aliases": [
      "雷科莱塔",
      "Deportivo Recoleta"
    ]
  },
  {
    "id": 1131,
    "name": "Bucaramanga",
    "zh_name": "布卡拉曼加",
    "country": "Colombia",
    "aliases": [
      "布卡拉曼加",
      "Bucaramanga"
    ]
  },
  {
    "id": 407,
    "name": "Brondby",
    "zh_name": "布隆德比",
    "country": "Denmark",
    "aliases": [
      "布隆德比",
      "Brondby"
    ]
  },
  {
    "id": 552,
    "name": "Maribor",
    "zh_name": "马里博尔",
    "country": "Slovenia",
    "aliases": [
      "马里博尔",
      "Maribor"
    ]
  },
  {
    "id": 4799,
    "name": "Torreense",
    "zh_name": "托里什恩斯",
    "country": "Portugal",
    "aliases": [
      "托里什恩斯",
      "Torreense",
      "托林斯"
    ]
  },
  {
    "id": 1112,
    "name": "Malta",
    "zh_name": "马耳他",
    "country": "Malta",
    "aliases": [
      "马耳他",
      "Malta"
    ]
  },
  {
    "id": 1114,
    "name": "Moldova",
    "zh_name": "摩尔多瓦",
    "country": "Moldova",
    "aliases": [
      "摩尔多瓦",
      "Moldova"
    ]
  },
  {
    "id": 1096,
    "name": "Azerbaijan",
    "zh_name": "阿塞拜疆",
    "country": "Azerbaijan",
    "aliases": [
      "阿塞拜疆",
      "Azerbaijan"
    ]
  },
  {
    "id": 1097,
    "name": "Lithuania",
    "zh_name": "立陶宛",
    "country": "Lithuania",
    "aliases": [
      "立陶宛",
      "Lithuania"
    ]
  },
  {
    "id": 6496,
    "name": "Polessya",
    "zh_name": "波利西亚",
    "country": "Ukraine",
    "aliases": [
      "波利西亚",
      "Polessya"
    ]
  },
  {
    "id": 1093,
    "name": "Gibraltar",
    "zh_name": "直布罗陀",
    "country": "Gibraltar",
    "aliases": [
      "直布罗陀",
      "Gibraltar"
    ]
  },
  {
    "id": 1115,
    "name": "San Marino",
    "zh_name": "圣马力诺",
    "country": "San-Marino",
    "aliases": [
      "圣马力诺",
      "San Marino"
    ]
  },
  {
    "id": 3345,
    "name": "Atlètic Club d'Escaldes",
    "zh_name": "埃斯卡尔德斯竞技",
    "country": "Andorra",
    "aliases": [
      "埃斯卡尔德斯竞技",
      "Atlètic Club d'Escaldes"
    ]
  },
  {
    "id": 2813,
    "name": "Deportivo La Guaira",
    "zh_name": "拉瓜伊拉",
    "country": "Venezuela",
    "aliases": [
      "拉瓜伊拉",
      "Deportivo La Guaira"
    ]
  },
  {
    "id": 2369,
    "name": "Cerro Largo",
    "zh_name": "塞罗拉尔戈",
    "country": "Uruguay",
    "aliases": [
      "塞罗拉尔戈",
      "Cerro Largo"
    ]
  },
  {
    "id": 2646,
    "name": "TSC Backa Topola",
    "zh_name": "托波拉",
    "country": "World",
    "aliases": [
      "托波拉",
      "TSC Backa Topola"
    ]
  },
  {
    "id": 580,
    "name": "Vikingur Gota",
    "zh_name": "戈塔维京人",
    "country": "Faroe-Islands",
    "aliases": [
      "戈塔维京人",
      "Vikingur Gota"
    ]
  },
  {
    "id": 3874,
    "name": "Panevėžys",
    "zh_name": "帕涅韦日斯",
    "country": "Lithuania",
    "aliases": [
      "帕涅韦日斯",
      "Panevėžys"
    ]
  },
  {
    "id": 387,
    "name": "Neman",
    "zh_name": "尼曼",
    "country": "Belarus",
    "aliases": [
      "尼曼",
      "Neman"
    ]
  },
  {
    "id": 685,
    "name": "Torpedo Kutaisi",
    "zh_name": "库塔伊西鱼雷",
    "country": "Georgia",
    "aliases": [
      "库塔伊西鱼雷",
      "Torpedo Kutaisi"
    ]
  },
  {
    "id": 2319,
    "name": "Deportes Iquique",
    "zh_name": "伊基克",
    "country": "Chile",
    "aliases": [
      "伊基克",
      "Deportes Iquique"
    ]
  },
  {
    "id": 20960,
    "name": "Deportivo Garcilaso",
    "zh_name": "加西拉索",
    "country": "Peru",
    "aliases": [
      "加西拉索",
      "Deportivo Garcilaso"
    ]
  },
  {
    "id": 6,
    "name": "Brazil",
    "zh_name": "巴西",
    "country": "Brazil",
    "aliases": [
      "巴西",
      "Brazil"
    ]
  },
  {
    "id": 1155,
    "name": "Macara",
    "zh_name": "马卡拉",
    "country": "Ecuador",
    "aliases": [
      "马卡拉",
      "Macara"
    ]
  },
  {
    "id": 1162,
    "name": "Mushuc Runa SC",
    "zh_name": "穆苏克鲁纳",
    "country": "Ecuador",
    "aliases": [
      "穆苏克鲁纳",
      "Mushuc Runa SC"
    ]
  },
  {
    "id": 7,
    "name": "Uruguay",
    "zh_name": "乌拉圭",
    "country": "Uruguay",
    "aliases": [
      "乌拉圭",
      "Uruguay"
    ]
  },
  {
    "id": 1532,
    "name": "Algeria",
    "zh_name": "阿尔及利",
    "country": "Algeria",
    "aliases": [
      "阿尔及利",
      "Algeria",
      "阿尔及利亚"
    ]
  },
  {
    "id": 1501,
    "name": "Ivory Coast",
    "zh_name": "科特迪瓦",
    "country": "Ivory-Coast",
    "aliases": [
      "科特迪瓦",
      "Ivory Coast"
    ]
  },
  {
    "id": 3701,
    "name": "Blooming",
    "zh_name": "布鲁明",
    "country": "Bolivia",
    "aliases": [
      "布鲁明",
      "Blooming"
    ]
  },
  {
    "id": 2825,
    "name": "Metropolitanos FC",
    "zh_name": "都市人",
    "country": "Venezuela",
    "aliases": [
      "都市人",
      "Metropolitanos FC"
    ]
  },
  {
    "id": 17760,
    "name": "San Antonio Bulo Bulo",
    "zh_name": "圣安东尼奥布洛",
    "country": "Bolivia",
    "aliases": [
      "圣安东尼奥布洛",
      "San Antonio Bulo Bulo"
    ]
  },
  {
    "id": 10013,
    "name": "Cusco",
    "zh_name": "库斯科",
    "country": "Peru",
    "aliases": [
      "库斯科",
      "Cusco"
    ]
  },
  {
    "id": 1164,
    "name": "Inter Turku",
    "zh_name": "国际图尔",
    "country": "Finland",
    "aliases": [
      "国际图尔",
      "Inter Turku",
      "FC国际图尔",
      "国际图尔库",
      "图尔库国际"
    ]
  },
  {
    "id": 901,
    "name": "Partick",
    "zh_name": "帕尔蒂克",
    "country": "Scotland",
    "aliases": [
      "帕尔蒂克",
      "Partick",
      "帕尔蒂克蓟花"
    ]
  },
  {
    "id": 2073,
    "name": "Silkeborg",
    "zh_name": "锡尔克堡",
    "country": "Denmark",
    "aliases": [
      "锡尔克堡",
      "Silkeborg"
    ]
  },
  {
    "id": 2259,
    "name": "FK Tobol Kostanay",
    "zh_name": "托博尔",
    "country": "Kazakhstan",
    "aliases": [
      "托博尔",
      "FK Tobol Kostanay"
    ]
  },
  {
    "id": 673,
    "name": "Sutjeska",
    "zh_name": "苏捷斯卡",
    "country": "Montenegro",
    "aliases": [
      "苏捷斯卡",
      "Sutjeska"
    ]
  },
  {
    "id": 591,
    "name": "FC Santa Coloma",
    "zh_name": "圣科洛马",
    "country": "Andorra",
    "aliases": [
      "圣科洛马",
      "FC Santa Coloma"
    ]
  },
  {
    "id": 338,
    "name": "Wisla Krakow",
    "zh_name": "克拉科夫维斯瓦",
    "country": "Poland",
    "aliases": [
      "克拉科夫维斯瓦",
      "Wisla Krakow"
    ]
  },
  {
    "id": 16,
    "name": "Mexico",
    "zh_name": "墨西哥",
    "country": "Mexico",
    "aliases": [
      "墨西哥",
      "Mexico"
    ]
  },
  {
    "id": 1154,
    "name": "Deportivo Cuenca",
    "zh_name": "昆卡",
    "country": "Ecuador",
    "aliases": [
      "昆卡",
      "Deportivo Cuenca"
    ]
  },
  {
    "id": 579,
    "name": "Buducnost Podgorica",
    "zh_name": "波德戈里察未来",
    "country": "Montenegro",
    "aliases": [
      "波德戈里察未来",
      "Buducnost Podgorica"
    ]
  },
  {
    "id": 679,
    "name": "FK Sarajevo",
    "zh_name": "萨拉热窝",
    "country": "Bosnia",
    "aliases": [
      "萨拉热窝",
      "FK Sarajevo"
    ]
  },
  {
    "id": 2384,
    "name": "USA",
    "zh_name": "美国",
    "country": "USA",
    "aliases": [
      "美国",
      "USA"
    ]
  },
  {
    "id": 692,
    "name": "Ordabasy",
    "zh_name": "奥达巴сы",
    "country": "Kazakhstan",
    "aliases": [
      "奥达巴сы",
      "Ordabasy"
    ]
  },
  {
    "id": 275,
    "name": "Stjarnan",
    "zh_name": "斯塔尔南",
    "country": "Iceland",
    "aliases": [
      "斯塔尔南",
      "Stjarnan"
    ]
  },
  {
    "id": 2391,
    "name": "Puskas Academy",
    "zh_name": "普斯卡什学院",
    "country": "Hungary",
    "aliases": [
      "普斯卡什学院",
      "Puskas Academy"
    ]
  },
  {
    "id": 1110,
    "name": "Andorra",
    "zh_name": "安道尔",
    "country": "Andorra",
    "aliases": [
      "安道尔",
      "Andorra"
    ]
  },
  {
    "id": 2382,
    "name": "Ecuador",
    "zh_name": "厄瓜多尔",
    "country": "Ecuador",
    "aliases": [
      "厄瓜多尔",
      "Ecuador"
    ]
  },
  {
    "id": 2358,
    "name": "Liverpool Montevideo",
    "zh_name": "蒙得维的亚利物浦",
    "country": "Uruguay",
    "aliases": [
      "蒙得维的亚利物浦",
      "Liverpool Montevideo"
    ]
  },
  {
    "id": 2380,
    "name": "Paraguay",
    "zh_name": "巴拉圭",
    "country": "Paraguay",
    "aliases": [
      "巴拉圭",
      "Paraguay"
    ]
  },
  {
    "id": 1107,
    "name": "Liechtenstein",
    "zh_name": "列支敦士登",
    "country": "Liechtenstein",
    "aliases": [
      "列支敦士登",
      "Liechtenstein"
    ]
  },
  {
    "id": 1193,
    "name": "Cuiaba",
    "zh_name": "库亚巴",
    "country": "Brazil",
    "aliases": [
      "库亚巴",
      "Cuiaba"
    ]
  },
  {
    "id": 1426,
    "name": "CSKA 1948",
    "zh_name": "中央陆军1948",
    "country": "Bulgaria",
    "aliases": [
      "中央陆军1948",
      "CSKA 1948"
    ]
  },
  {
    "id": 3740,
    "name": "Mornar",
    "zh_name": "莫尔纳",
    "country": "Montenegro",
    "aliases": [
      "莫尔纳",
      "Mornar"
    ]
  },
  {
    "id": 657,
    "name": "Beitar Jerusalem",
    "zh_name": "耶路撒冷贝塔",
    "country": "Israel",
    "aliases": [
      "耶路撒冷贝塔",
      "Beitar Jerusalem"
    ]
  },
  {
    "id": 702,
    "name": "Vojvodina",
    "zh_name": "伏伊伏丁",
    "country": "Serbia",
    "aliases": [
      "伏伊伏丁",
      "Vojvodina",
      "伏伊伏丁那"
    ]
  },
  {
    "id": 1531,
    "name": "South Africa",
    "zh_name": "南非",
    "country": "South-Africa",
    "aliases": [
      "南非",
      "South Africa"
    ]
  },
  {
    "id": 2036,
    "name": "UNA Strassen",
    "zh_name": "斯特拉森",
    "country": "Luxembourg",
    "aliases": [
      "斯特拉森",
      "UNA Strassen"
    ]
  },
  {
    "id": 2352,
    "name": "Danubio",
    "zh_name": "达努比奥",
    "country": "Uruguay",
    "aliases": [
      "达努比奥",
      "Danubio"
    ]
  },
  {
    "id": 698,
    "name": "St Joseph S Fc",
    "zh_name": "圣约瑟夫",
    "country": "Gibraltar",
    "aliases": [
      "圣约瑟夫",
      "St Joseph S Fc"
    ]
  },
  {
    "id": 1508,
    "name": "Congo DR",
    "zh_name": "刚果(金)",
    "country": "Congo-DR",
    "aliases": [
      "刚果(金)",
      "Congo DR",
      "刚果民主共和国",
      "民主刚果"
    ]
  },
  {
    "id": 574,
    "name": "Vardar Skopje",
    "zh_name": "瓦尔达",
    "country": "Macedonia",
    "aliases": [
      "瓦尔达",
      "Vardar Skopje"
    ]
  },
  {
    "id": 3549,
    "name": "Ružomberok",
    "zh_name": "鲁容贝罗克",
    "country": "Slovakia",
    "aliases": [
      "鲁容贝罗克",
      "Ružomberok"
    ]
  },
  {
    "id": 2249,
    "name": "La Fiorita",
    "zh_name": "拉菲奥里塔",
    "country": "San-Marino",
    "aliases": [
      "拉菲奥里塔",
      "La Fiorita"
    ]
  },
  {
    "id": 3499,
    "name": "Dila",
    "zh_name": "迪拉",
    "country": "Georgia",
    "aliases": [
      "迪拉",
      "Dila"
    ]
  },
  {
    "id": 662,
    "name": "Kalju Nomme",
    "zh_name": "卡尔尤",
    "country": "Estonia",
    "aliases": [
      "卡尔尤",
      "Kalju Nomme"
    ]
  },
  {
    "id": 3339,
    "name": "Vllaznia Shkodër",
    "zh_name": "维拉兹尼亚",
    "country": "Albania",
    "aliases": [
      "维拉兹尼亚",
      "Vllaznia Shkodër"
    ]
  },
  {
    "id": 682,
    "name": "NSI Runavik",
    "zh_name": "鲁纳维克",
    "country": "Faroe-Islands",
    "aliases": [
      "鲁纳维克",
      "NSI Runavik"
    ]
  },
  {
    "id": 703,
    "name": "UE Santa Coloma",
    "zh_name": "UE圣科洛马",
    "country": "World",
    "aliases": [
      "UE圣科洛马",
      "UE Santa Coloma"
    ]
  },
  {
    "id": 15576,
    "name": "Malisheva",
    "zh_name": "马利舍瓦",
    "country": "Kosovo",
    "aliases": [
      "马利舍瓦",
      "Malisheva"
    ]
  },
  {
    "id": 2329,
    "name": "A. Italiano",
    "zh_name": "奥达克斯意大利人",
    "country": "Chile",
    "aliases": [
      "奥达克斯意大利人",
      "A. Italiano",
      "奥达科斯"
    ]
  },
  {
    "id": 2331,
    "name": "Cobresal",
    "zh_name": "科布雷萨尔",
    "country": "Chile",
    "aliases": [
      "科布雷萨尔",
      "Cobresal"
    ]
  },
  {
    "id": 2326,
    "name": "Union La Calera",
    "zh_name": "拉卡莱拉联合",
    "country": "Chile",
    "aliases": [
      "拉卡莱拉联合",
      "Union La Calera"
    ]
  },
  {
    "id": 19,
    "name": "Nigeria",
    "zh_name": "尼日利亚",
    "country": "Nigeria",
    "aliases": [
      "尼日利亚",
      "Nigeria"
    ]
  },
  {
    "id": 28,
    "name": "Tunisia",
    "zh_name": "突尼斯",
    "country": "Tunisia",
    "aliases": [
      "突尼斯",
      "Tunisia"
    ]
  },
  {
    "id": 11,
    "name": "Panama",
    "zh_name": "巴拿马",
    "country": "Panama",
    "aliases": [
      "巴拿马",
      "Panama"
    ]
  },
  {
    "id": 1149,
    "name": "Delfin SC",
    "zh_name": "德尔芬",
    "country": "Ecuador",
    "aliases": [
      "德尔芬",
      "Delfin SC"
    ]
  },
  {
    "id": 15702,
    "name": "Independiente Petrolero",
    "zh_name": "独立石油",
    "country": "Bolivia",
    "aliases": [
      "独立石油",
      "Independiente Petrolero"
    ]
  },
  {
    "id": 22266,
    "name": "Gualberto Villarroel SJ",
    "zh_name": "瓜尔贝托",
    "country": "Bolivia",
    "aliases": [
      "瓜尔贝托",
      "Gualberto Villarroel SJ"
    ]
  },
  {
    "id": 15708,
    "name": "Real Tomayapo",
    "zh_name": "皇家托马亚波",
    "country": "Bolivia",
    "aliases": [
      "皇家托马亚波",
      "Real Tomayapo"
    ]
  },
  {
    "id": 2541,
    "name": "Cesar Vallejo",
    "zh_name": "塞萨尔瓦列霍",
    "country": "World",
    "aliases": [
      "塞萨尔瓦列霍",
      "Cesar Vallejo"
    ]
  },
  {
    "id": 3637,
    "name": "Aurora",
    "zh_name": "奥罗拉",
    "country": "Bolivia",
    "aliases": [
      "奥罗拉",
      "Aurora"
    ]
  },
  {
    "id": 2560,
    "name": "Alianza Atletico",
    "zh_name": "苏亚纳竞技联盟",
    "country": "Peru",
    "aliases": [
      "苏亚纳竞技联盟",
      "Alianza Atletico"
    ]
  },
  {
    "id": 1141,
    "name": "Alianza Valledupar",
    "zh_name": "巴耶杜帕尔联盟",
    "country": "Colombia",
    "aliases": [
      "巴耶杜帕尔联盟",
      "Alianza Valledupar"
    ]
  },
  {
    "id": 2321,
    "name": "Union Espanola",
    "zh_name": "西班牙联合",
    "country": "Chile",
    "aliases": [
      "西班牙联合",
      "Union Espanola"
    ]
  },
  {
    "id": 2564,
    "name": "Atletico Grau",
    "zh_name": "格劳竞技",
    "country": "Peru",
    "aliases": [
      "格劳竞技",
      "Atletico Grau"
    ]
  },
  {
    "id": 16847,
    "name": "Rayo Zuliano",
    "zh_name": "苏利亚闪电",
    "country": "Venezuela",
    "aliases": [
      "苏利亚闪电",
      "Rayo Zuliano"
    ]
  },
  {
    "id": 421,
    "name": "Den Bosch",
    "zh_name": "登博思",
    "country": "Netherlands",
    "aliases": [
      "登博思",
      "Den Bosch",
      "邓伯什"
    ]
  },
  {
    "id": 3840,
    "name": "Bohemians",
    "zh_name": "波希米亚人",
    "country": "Ireland",
    "aliases": [
      "波希米亚人",
      "Bohemians"
    ]
  },
  {
    "id": 670,
    "name": "Derry City",
    "zh_name": "德里城",
    "country": "Ireland",
    "aliases": [
      "德里城",
      "Derry City"
    ]
  },
  {
    "id": 2599,
    "name": "Universitatea Cluj",
    "zh_name": "克卢日大学",
    "country": "Romania",
    "aliases": [
      "克卢日大学",
      "Universitatea Cluj"
    ]
  },
  {
    "id": 340,
    "name": "Gornik Zabrze",
    "zh_name": "扎布热矿工",
    "country": "Poland",
    "aliases": [
      "扎布热矿工",
      "Gornik Zabrze",
      "扎布热门工"
    ]
  },
  {
    "id": 4195,
    "name": "Maccabi Haifa",
    "zh_name": "海法马卡比",
    "country": "Israel",
    "aliases": [
      "海法马卡比",
      "Maccabi Haifa"
    ]
  },
  {
    "id": 578,
    "name": "F91 Dudelange",
    "zh_name": "迪德朗日",
    "country": "Luxembourg",
    "aliases": [
      "迪德朗日",
      "F91 Dudelange"
    ]
  },
  {
    "id": 4563,
    "name": "Aktobe",
    "zh_name": "阿克托别",
    "country": "Kazakhstan",
    "aliases": [
      "阿克托别",
      "Aktobe"
    ]
  },
  {
    "id": 20034,
    "name": "Corvinul Hunedoara",
    "zh_name": "胡内多阿拉乌鸦",
    "country": "Romania",
    "aliases": [
      "胡内多阿拉乌鸦",
      "Corvinul Hunedoara"
    ]
  },
  {
    "id": 2276,
    "name": "FC Urartu",
    "zh_name": "乌拉尔图",
    "country": "Armenia",
    "aliases": [
      "乌拉尔图",
      "FC Urartu"
    ]
  },
  {
    "id": 3381,
    "name": "Velež",
    "zh_name": "维莱兹",
    "country": "Bosnia",
    "aliases": [
      "维莱兹",
      "Velež"
    ]
  },
  {
    "id": 3554,
    "name": "Žilina",
    "zh_name": "日利纳",
    "country": "Slovakia",
    "aliases": [
      "日利纳",
      "Žilina"
    ]
  },
  {
    "id": 4374,
    "name": "Koper",
    "zh_name": "科佩尔",
    "country": "Slovenia",
    "aliases": [
      "科佩尔",
      "Koper"
    ]
  },
  {
    "id": 4359,
    "name": "Bravo",
    "zh_name": "布拉沃",
    "country": "Slovenia",
    "aliases": [
      "布拉沃",
      "Bravo"
    ]
  },
  {
    "id": 2262,
    "name": "Dinamo Tbilisi",
    "zh_name": "第比利斯迪纳摩",
    "country": "Georgia",
    "aliases": [
      "第比利斯迪纳摩",
      "Dinamo Tbilisi"
    ]
  },
  {
    "id": 4501,
    "name": "Hapoel Tel Aviv",
    "zh_name": "特拉维夫夏普尔",
    "country": "Israel",
    "aliases": [
      "特拉维夫夏普尔",
      "Hapoel Tel Aviv"
    ]
  },
  {
    "id": 1430,
    "name": "Arda Kardzhali",
    "zh_name": "阿尔达",
    "country": "Bulgaria",
    "aliases": [
      "阿尔达",
      "Arda Kardzhali"
    ]
  },
  {
    "id": 708,
    "name": "Partizani",
    "zh_name": "游击队",
    "country": "Albania",
    "aliases": [
      "游击队",
      "Partizani"
    ]
  },
  {
    "id": 634,
    "name": "Botev Plovdiv",
    "zh_name": "普罗夫迪夫博特夫",
    "country": "Bulgaria",
    "aliases": [
      "普罗夫迪夫博特夫",
      "Botev Plovdiv"
    ]
  },
  {
    "id": 2257,
    "name": "Dunajska Streda",
    "zh_name": "多瑙斯特雷达",
    "country": "Slovakia",
    "aliases": [
      "多瑙斯特雷达",
      "Dunajska Streda"
    ]
  },
  {
    "id": 4133,
    "name": "HB Torshavn",
    "zh_name": "HB托尔斯港",
    "country": "Faroe-Islands",
    "aliases": [
      "HB托尔斯港",
      "HB Torshavn"
    ]
  },
  {
    "id": 356,
    "name": "Caernarfon Town",
    "zh_name": "卡那封",
    "country": "Wales",
    "aliases": [
      "卡那封",
      "Caernarfon Town"
    ]
  },
  {
    "id": 16135,
    "name": "Magpies",
    "zh_name": "喜鹊",
    "country": "Gibraltar",
    "aliases": [
      "喜鹊",
      "Magpies"
    ]
  },
  {
    "id": 4633,
    "name": "Zimbru",
    "zh_name": "辛布鲁",
    "country": "Moldova",
    "aliases": [
      "辛布鲁",
      "Zimbru"
    ]
  },
  {
    "id": 661,
    "name": "FK Liepaja",
    "zh_name": "利耶帕亚",
    "country": "Latvia",
    "aliases": [
      "利耶帕亚",
      "FK Liepaja"
    ]
  },
  {
    "id": 1150,
    "name": "El Nacional",
    "zh_name": "民族",
    "country": "Ecuador",
    "aliases": [
      "民族",
      "El Nacional"
    ]
  },
  {
    "id": 385,
    "name": "Torpedo Zhodino",
    "zh_name": "若迪诺鱼雷",
    "country": "Belarus",
    "aliases": [
      "若迪诺鱼雷",
      "Torpedo Zhodino"
    ]
  },
  {
    "id": 2260,
    "name": "Tre Fiori",
    "zh_name": "三花",
    "country": "San-Marino",
    "aliases": [
      "三花",
      "Tre Fiori"
    ]
  },
  {
    "id": 7808,
    "name": "ML Vitebsk",
    "zh_name": "维特布斯克",
    "country": "Belarus",
    "aliases": [
      "维特布斯克",
      "ML Vitebsk"
    ]
  },
  {
    "id": 1156,
    "name": "Aucas",
    "zh_name": "奥卡斯",
    "country": "Ecuador",
    "aliases": [
      "奥卡斯",
      "Aucas"
    ]
  },
  {
    "id": 1530,
    "name": "Cameroon",
    "zh_name": "喀麦隆",
    "country": "Cameroon",
    "aliases": [
      "喀麦隆",
      "Cameroon"
    ]
  },
  {
    "id": 1500,
    "name": "Mali",
    "zh_name": "马里",
    "country": "Mali",
    "aliases": [
      "马里",
      "Mali"
    ]
  },
  {
    "id": 2350,
    "name": "Defensor Sporting",
    "zh_name": "防卫者体育",
    "country": "Uruguay",
    "aliases": [
      "防卫者体育",
      "Defensor Sporting"
    ]
  },
  {
    "id": 2140,
    "name": "2 de Mayo",
    "zh_name": "五月二日",
    "country": "Paraguay",
    "aliases": [
      "五月二日",
      "2 de Mayo",
      "五月二日体育会"
    ]
  },
  {
    "id": 2811,
    "name": "Monagas SC",
    "zh_name": "莫纳加斯",
    "country": "Venezuela",
    "aliases": [
      "莫纳加斯",
      "Monagas SC"
    ]
  },
  {
    "id": 409,
    "name": "Dordrecht",
    "zh_name": "多德勒支",
    "country": "Netherlands",
    "aliases": [
      "多德勒支",
      "Dordrecht",
      "多德雷赫特"
    ]
  },
  {
    "id": 2749,
    "name": "Seoul E-Land FC",
    "zh_name": "首尔衣恋",
    "country": "South-Korea",
    "aliases": [
      "首尔衣恋",
      "Seoul E-Land FC"
    ]
  },
  {
    "id": 1388,
    "name": "Dunfermline",
    "zh_name": "邓弗姆林",
    "country": "Scotland",
    "aliases": [
      "邓弗姆林",
      "Dunfermline",
      "邓弗姆林竞技"
    ]
  },
  {
    "id": 199,
    "name": "De Graafschap",
    "zh_name": "格拉夫",
    "country": "Netherlands",
    "aliases": [
      "格拉夫",
      "De Graafschap",
      "格拉夫夏普"
    ]
  },
  {
    "id": 388,
    "name": "Bate Borisov",
    "zh_name": "鲍里索夫",
    "country": "Belarus",
    "aliases": [
      "鲍里索夫",
      "Bate Borisov"
    ]
  },
  {
    "id": 2337,
    "name": "Nublense",
    "zh_name": "纽布伦斯",
    "country": "Chile",
    "aliases": [
      "纽布伦斯",
      "Nublense",
      "纽布莱恩斯"
    ]
  },
  {
    "id": 3484,
    "name": "GKS Katowice",
    "zh_name": "卡托维兹",
    "country": "Poland",
    "aliases": [
      "卡托维兹",
      "GKS Katowice"
    ]
  },
  {
    "id": 6222,
    "name": "Patro Eisden",
    "zh_name": "帕特罗艾斯登",
    "country": "Belgium",
    "aliases": [
      "帕特罗艾斯登",
      "Patro Eisden"
    ]
  },
  {
    "id": 2325,
    "name": "Everton de Vina",
    "zh_name": "埃弗顿VM",
    "country": "Chile",
    "aliases": [
      "埃弗顿VM",
      "Everton de Vina",
      "比尼亚德马埃弗顿"
    ]
  },
  {
    "id": 582,
    "name": "Alashkert",
    "zh_name": "阿拉什凯特",
    "country": "Armenia",
    "aliases": [
      "阿拉什凯特",
      "Alashkert"
    ]
  },
  {
    "id": 337,
    "name": "Slask Wroclaw",
    "zh_name": "史拉斯科",
    "country": "Poland",
    "aliases": [
      "史拉斯科",
      "Slask Wroclaw",
      "斯拉斯克"
    ]
  },
  {
    "id": 616,
    "name": "NK Osijek",
    "zh_name": "奥西耶克",
    "country": "Croatia",
    "aliases": [
      "奥西耶克",
      "NK Osijek"
    ]
  },
  {
    "id": 2392,
    "name": "Debreceni VSC",
    "zh_name": "德布勒森",
    "country": "Hungary",
    "aliases": [
      "德布勒森",
      "Debreceni VSC"
    ]
  },
  {
    "id": 3408,
    "name": "Aris",
    "zh_name": "阿里斯",
    "country": "Cyprus",
    "aliases": [
      "阿里斯",
      "Aris"
    ]
  },
  {
    "id": 12,
    "name": "Japan",
    "zh_name": "日本",
    "country": "Japan",
    "aliases": [
      "日本",
      "Japan"
    ]
  },
  {
    "id": 602,
    "name": "Apollon Limassol",
    "zh_name": "利马索尔阿波罗",
    "country": "Cyprus",
    "aliases": [
      "利马索尔阿波罗",
      "Apollon Limassol"
    ]
  },
  {
    "id": 1483,
    "name": "NK Varazdin",
    "zh_name": "瓦拉日丁",
    "country": "Croatia",
    "aliases": [
      "瓦拉日丁",
      "NK Varazdin"
    ]
  },
  {
    "id": 20,
    "name": "Australia",
    "zh_name": "澳大利亚",
    "country": "Australia",
    "aliases": [
      "澳大利亚",
      "Australia"
    ]
  },
  {
    "id": 357,
    "name": "GAP Connah S Quay FC",
    "zh_name": "康纳码头",
    "country": "Wales",
    "aliases": [
      "康纳码头",
      "GAP Connah S Quay FC"
    ]
  },
  {
    "id": 11238,
    "name": "Araz",
    "zh_name": "阿拉斯",
    "country": "Azerbaijan",
    "aliases": [
      "阿拉斯",
      "Araz"
    ]
  },
  {
    "id": 1504,
    "name": "Ghana",
    "zh_name": "加纳",
    "country": "Ghana",
    "aliases": [
      "加纳",
      "Ghana"
    ]
  },
  {
    "id": 4358,
    "name": "Aluminij",
    "zh_name": "阿卢米尼",
    "country": "Slovenia",
    "aliases": [
      "阿卢米尼",
      "Aluminij"
    ]
  },
  {
    "id": 6489,
    "name": "Kryvbas KR",
    "zh_name": "克里夫巴斯",
    "country": "Ukraine",
    "aliases": [
      "克里夫巴斯",
      "Kryvbas KR"
    ]
  },
  {
    "id": 15847,
    "name": "Atert Bissen",
    "zh_name": "比森阿泰尔",
    "country": "Luxembourg",
    "aliases": [
      "比森阿泰尔",
      "Atert Bissen",
      "阿特尔特比森"
    ]
  },
  {
    "id": 4495,
    "name": "Maccabi Petah Tikva",
    "zh_name": "佩塔提克瓦马卡比",
    "country": "Israel",
    "aliases": [
      "佩塔提克瓦马卡比",
      "Maccabi Petah Tikva"
    ]
  },
  {
    "id": 610,
    "name": "Fehérvár FC",
    "zh_name": "费耶尔瓦",
    "country": "World",
    "aliases": [
      "费耶尔瓦",
      "Fehérvár FC"
    ]
  },
  {
    "id": 2191,
    "name": "Penybont",
    "zh_name": "宾尼邦特",
    "country": "Wales",
    "aliases": [
      "宾尼邦特",
      "Penybont"
    ]
  },
  {
    "id": 1489,
    "name": "Tanzania",
    "zh_name": "坦桑尼亚",
    "country": "Tanzania",
    "aliases": [
      "坦桑尼亚",
      "Tanzania"
    ]
  },
  {
    "id": 1502,
    "name": "Burkina Faso",
    "zh_name": "布基纳",
    "country": "Burkina-Faso",
    "aliases": [
      "布基纳",
      "Burkina Faso",
      "布基纳法索"
    ]
  },
  {
    "id": 2379,
    "name": "Venezuela",
    "zh_name": "委内瑞拉",
    "country": "Venezuela",
    "aliases": [
      "委内瑞拉",
      "Venezuela"
    ]
  },
  {
    "id": 2644,
    "name": "Radnicki 1923",
    "zh_name": "拉德尼基1923",
    "country": "Serbia",
    "aliases": [
      "拉德尼基1923",
      "Radnicki 1923"
    ]
  },
  {
    "id": 851,
    "name": "Cherno More Varna",
    "zh_name": "瓦尔纳黑海",
    "country": "Bulgaria",
    "aliases": [
      "瓦尔纳黑海",
      "Cherno More Varna"
    ]
  },
  {
    "id": 1516,
    "name": "Benin",
    "zh_name": "贝宁",
    "country": "Benin",
    "aliases": [
      "贝宁",
      "Benin"
    ]
  },
  {
    "id": 1510,
    "name": "Sudan",
    "zh_name": "苏丹",
    "country": "Sudan",
    "aliases": [
      "苏丹",
      "Sudan"
    ]
  },
  {
    "id": 705,
    "name": "Dinamo Batumi",
    "zh_name": "巴统迪纳摩",
    "country": "World",
    "aliases": [
      "巴统迪纳摩",
      "Dinamo Batumi"
    ]
  },
  {
    "id": 1533,
    "name": "Cape Verde Islands",
    "zh_name": "佛得角",
    "country": "Cape-Verde-Islands",
    "aliases": [
      "佛得角",
      "Cape Verde Islands"
    ]
  },
  {
    "id": 4346,
    "name": "Struga",
    "zh_name": "斯特鲁加",
    "country": "World",
    "aliases": [
      "斯特鲁加",
      "Struga"
    ]
  },
  {
    "id": 680,
    "name": "Prishtina",
    "zh_name": "普里什蒂纳",
    "country": "Kosovo",
    "aliases": [
      "普里什蒂纳",
      "Prishtina"
    ]
  },
  {
    "id": 1512,
    "name": "Mozambique",
    "zh_name": "莫桑比克",
    "country": "Mozambique",
    "aliases": [
      "莫桑比克",
      "Mozambique"
    ]
  },
  {
    "id": 2360,
    "name": "Wanderers",
    "zh_name": "蒙得维的亚流浪者",
    "country": "Uruguay",
    "aliases": [
      "蒙得维的亚流浪者",
      "Wanderers"
    ]
  },
  {
    "id": 2171,
    "name": "Varbergs BoIS FC",
    "zh_name": "瓦尔贝里",
    "country": "Sweden",
    "aliases": [
      "瓦尔贝里",
      "Varbergs BoIS FC"
    ]
  },
  {
    "id": 2266,
    "name": "Cliftonville FC",
    "zh_name": "克里夫顿维尔",
    "country": "Northern-Ireland",
    "aliases": [
      "克里夫顿维尔",
      "Cliftonville FC"
    ]
  },
  {
    "id": 4331,
    "name": "Sileks",
    "zh_name": "斯莱克斯",
    "country": "Macedonia",
    "aliases": [
      "斯莱克斯",
      "Sileks"
    ]
  },
  {
    "id": 3861,
    "name": "Hegelmann Litauen",
    "zh_name": "黑格尔曼",
    "country": "Lithuania",
    "aliases": [
      "黑格尔曼",
      "Hegelmann Litauen"
    ]
  },
  {
    "id": 14395,
    "name": "Llapi",
    "zh_name": "拉皮",
    "country": "World",
    "aliases": [
      "拉皮",
      "Llapi"
    ]
  },
  {
    "id": 2814,
    "name": "Portuguesa FC",
    "zh_name": "委内瑞拉葡萄牙人",
    "country": "Venezuela",
    "aliases": [
      "委内瑞拉葡萄牙人",
      "Portuguesa FC"
    ]
  },
  {
    "id": 4165,
    "name": "Vestri",
    "zh_name": "维斯特里",
    "country": "Iceland",
    "aliases": [
      "维斯特里",
      "Vestri"
    ]
  },
  {
    "id": 14507,
    "name": "Marsaxlokk",
    "zh_name": "马萨什洛克",
    "country": "Malta",
    "aliases": [
      "马萨什洛克",
      "Marsaxlokk"
    ]
  },
  {
    "id": 18762,
    "name": "Libertad",
    "zh_name": "洛哈自由",
    "country": "Ecuador",
    "aliases": [
      "洛哈自由",
      "Libertad"
    ]
  },
  {
    "id": 17,
    "name": "South Korea",
    "zh_name": "韩国",
    "country": "South-Korea",
    "aliases": [
      "韩国",
      "South Korea"
    ]
  },
  {
    "id": 2383,
    "name": "Chile",
    "zh_name": "智利",
    "country": "Chile",
    "aliases": [
      "智利",
      "Chile"
    ]
  },
  {
    "id": 29,
    "name": "Costa Rica",
    "zh_name": "哥斯达黎加",
    "country": "Costa-Rica",
    "aliases": [
      "哥斯达黎加",
      "Costa Rica",
      "哥斯达"
    ]
  },
  {
    "id": 30,
    "name": "Peru",
    "zh_name": "秘鲁",
    "country": "Peru",
    "aliases": [
      "秘鲁",
      "Peru"
    ]
  },
  {
    "id": 4673,
    "name": "New Zealand",
    "zh_name": "新西兰",
    "country": "New-Zealand",
    "aliases": [
      "新西兰",
      "New Zealand"
    ]
  },
  {
    "id": 2555,
    "name": "Sport Huancayo",
    "zh_name": "万卡约",
    "country": "Peru",
    "aliases": [
      "万卡约",
      "Sport Huancayo"
    ]
  },
  {
    "id": 2381,
    "name": "Bolivia",
    "zh_name": "玻利维亚",
    "country": "Bolivia",
    "aliases": [
      "玻利维亚",
      "Bolivia"
    ]
  },
  {
    "id": 22,
    "name": "Iran",
    "zh_name": "伊朗",
    "country": "Iran",
    "aliases": [
      "伊朗",
      "Iran"
    ]
  },
  {
    "id": 23,
    "name": "Saudi Arabia",
    "zh_name": "沙特阿拉伯",
    "country": "Saudi-Arabia",
    "aliases": [
      "沙特阿拉伯",
      "Saudi Arabia"
    ]
  },
  {
    "id": 1519,
    "name": "Uganda",
    "zh_name": "乌干达",
    "country": "Uganda",
    "aliases": [
      "乌干达",
      "Uganda"
    ]
  },
  {
    "id": 1569,
    "name": "Qatar",
    "zh_name": "卡塔尔",
    "country": "Qatar",
    "aliases": [
      "卡塔尔",
      "Qatar"
    ]
  },
  {
    "id": 1521,
    "name": "Equatorial Guinea",
    "zh_name": "赤道几内",
    "country": "Equatorial-Guinea",
    "aliases": [
      "赤道几内",
      "Equatorial Guinea",
      "赤道几内亚"
    ]
  },
  {
    "id": 1524,
    "name": "Comoros",
    "zh_name": "科摩罗",
    "country": "Comoros",
    "aliases": [
      "科摩罗",
      "Comoros"
    ]
  },
  {
    "id": 1529,
    "name": "Angola",
    "zh_name": "安哥拉",
    "country": "Angola",
    "aliases": [
      "安哥拉",
      "Angola"
    ]
  },
  {
    "id": 1568,
    "name": "Uzbekistan",
    "zh_name": "乌兹别克",
    "country": "Uzbekistan",
    "aliases": [
      "乌兹别克",
      "Uzbekistan",
      "乌兹别克斯坦"
    ]
  },
  {
    "id": 3704,
    "name": "Guabirá",
    "zh_name": "瓜比拉",
    "country": "Bolivia",
    "aliases": [
      "瓜比拉",
      "Guabirá"
    ]
  },
  {
    "id": 1507,
    "name": "Zambia",
    "zh_name": "赞比亚",
    "country": "Zambia",
    "aliases": [
      "赞比亚",
      "Zambia"
    ]
  },
  {
    "id": 1522,
    "name": "Zimbabwe",
    "zh_name": "津巴布韦",
    "country": "Zimbabwe",
    "aliases": [
      "津巴布韦",
      "Zimbabwe"
    ]
  },
  {
    "id": 2385,
    "name": "Jamaica",
    "zh_name": "牙买加",
    "country": "Jamaica",
    "aliases": [
      "牙买加",
      "Jamaica"
    ]
  },
  {
    "id": 2386,
    "name": "Haiti",
    "zh_name": "海地",
    "country": "Haiti",
    "aliases": [
      "海地",
      "Haiti"
    ]
  },
  {
    "id": 1520,
    "name": "Botswana",
    "zh_name": "博茨瓦纳",
    "country": "Botswana",
    "aliases": [
      "博茨瓦纳",
      "Botswana"
    ]
  },
  {
    "id": 1503,
    "name": "Gabon",
    "zh_name": "加蓬",
    "country": "Gabon",
    "aliases": [
      "加蓬",
      "Gabon"
    ]
  },
  {
    "id": 1548,
    "name": "Jordan",
    "zh_name": "约旦",
    "country": "Jordan",
    "aliases": [
      "约旦",
      "Jordan"
    ]
  },
  {
    "id": 1567,
    "name": "Iraq",
    "zh_name": "伊拉克",
    "country": "Iraq",
    "aliases": [
      "伊拉克",
      "Iraq"
    ]
  },
  {
    "id": 5530,
    "name": "Curaçao",
    "zh_name": "库拉索",
    "country": "Curacao",
    "aliases": [
      "库拉索",
      "Curaçao"
    ]
  },
  {
    "id": 650,
    "name": "VPS",
    "zh_name": "瓦萨",
    "country": "Finland",
    "aliases": [
      "瓦萨",
      "VPS",
      "VPS瓦萨"
    ]
  },
  {
    "id": 414,
    "name": "Roda",
    "zh_name": "罗达JC",
    "country": "Netherlands",
    "aliases": [
      "罗达JC",
      "Roda"
    ]
  },
  {
    "id": 689,
    "name": "SJK",
    "zh_name": "塞伊凯",
    "country": "Finland",
    "aliases": [
      "塞伊凯",
      "SJK",
      "塞伊奈约基",
      "塞伊奈",
      "塞那乔其"
    ]
  },
  {
    "id": 2765,
    "name": "Suwon Bluewings",
    "zh_name": "水原三星",
    "country": "South-Korea",
    "aliases": [
      "水原三星",
      "Suwon Bluewings",
      "水原三星蓝翼"
    ]
  },
  {
    "id": 2753,
    "name": "Asan Mugunghwa",
    "zh_name": "忠南牙山FC",
    "country": "South-Korea",
    "aliases": [
      "忠南牙山FC",
      "Asan Mugunghwa",
      "忠南牙山",
      "牙山木槿花"
    ]
  },
  {
    "id": 2177,
    "name": "FC Aarau",
    "zh_name": "阿劳",
    "country": "Switzerland",
    "aliases": [
      "阿劳",
      "FC Aarau"
    ]
  },
  {
    "id": 1362,
    "name": "Crawley Town",
    "zh_name": "克劳利",
    "country": "England",
    "aliases": [
      "克劳利",
      "Crawley Town"
    ]
  },
  {
    "id": 810,
    "name": "Vizela",
    "zh_name": "维泽拉",
    "country": "Portugal",
    "aliases": [
      "维泽拉",
      "Vizela"
    ]
  },
  {
    "id": 1352,
    "name": "Shrewsbury",
    "zh_name": "什鲁斯伯里",
    "country": "England",
    "aliases": [
      "什鲁斯伯里",
      "Shrewsbury"
    ]
  },
  {
    "id": 1387,
    "name": "Ayr Utd",
    "zh_name": "艾尔联",
    "country": "Scotland",
    "aliases": [
      "艾尔联",
      "Ayr Utd"
    ]
  },
  {
    "id": 4249,
    "name": "Arbroath",
    "zh_name": "阿布罗斯",
    "country": "Scotland",
    "aliases": [
      "阿布罗斯",
      "Arbroath"
    ]
  },
  {
    "id": 6220,
    "name": "Liège",
    "zh_name": "RFC列日",
    "country": "Belgium",
    "aliases": [
      "RFC列日",
      "Liège",
      "列日"
    ]
  },
  {
    "id": 2341,
    "name": "D. La Serena",
    "zh_name": "拉塞雷纳",
    "country": "Chile",
    "aliases": [
      "拉塞雷纳",
      "D. La Serena"
    ]
  },
  {
    "id": 2270,
    "name": "Neftchi Baku",
    "zh_name": "巴库石油工人",
    "country": "Azerbaijan",
    "aliases": [
      "巴库石油工人",
      "Neftchi Baku"
    ]
  },
  {
    "id": 1621,
    "name": "Rot-Weiß Essen",
    "zh_name": "埃森",
    "country": "Germany",
    "aliases": [
      "埃森",
      "Rot-Weiß Essen",
      "红白埃森"
    ]
  },
  {
    "id": 272,
    "name": "KA Akureyri",
    "zh_name": "KA阿克雷里",
    "country": "Iceland",
    "aliases": [
      "KA阿克雷里",
      "KA Akureyri",
      "阿克雷里"
    ]
  },
  {
    "id": 16730,
    "name": "Deportes Limache",
    "zh_name": "利马切",
    "country": "Chile",
    "aliases": [
      "利马切",
      "Deportes Limache",
      "利马切体育",
      "利马切颜色"
    ]
  },
  {
    "id": 1639,
    "name": "FC Saarbrücken",
    "zh_name": "萨尔布吕肯",
    "country": "Germany",
    "aliases": [
      "萨尔布吕肯",
      "FC Saarbrücken"
    ]
  },
  {
    "id": 1992,
    "name": "Orense SC",
    "zh_name": "奥伦塞",
    "country": "Ecuador",
    "aliases": [
      "奥伦塞",
      "Orense SC"
    ]
  },
  {
    "id": 1159,
    "name": "Guayaquil City FC",
    "zh_name": "瓜亚基尔城",
    "country": "Ecuador",
    "aliases": [
      "瓜亚基尔城",
      "Guayaquil City FC"
    ]
  },
  {
    "id": 654,
    "name": "Zeljeznicar Sarajevo",
    "zh_name": "萨拉热窝铁路工人",
    "country": "Bosnia",
    "aliases": [
      "萨拉热窝铁路工人",
      "Zeljeznicar Sarajevo"
    ]
  },
  {
    "id": 21011,
    "name": "Yelimay Semey",
    "zh_name": "叶利迈",
    "country": "Kazakhstan",
    "aliases": [
      "叶利迈",
      "Yelimay Semey"
    ]
  },
  {
    "id": 5503,
    "name": "Sumqayıt",
    "zh_name": "苏姆盖特",
    "country": "Azerbaijan",
    "aliases": [
      "苏姆盖特",
      "Sumqayıt"
    ]
  },
  {
    "id": 658,
    "name": "Progres Niederkorn",
    "zh_name": "尼德康",
    "country": "Luxembourg",
    "aliases": [
      "尼德康",
      "Progres Niederkorn"
    ]
  },
  {
    "id": 3741,
    "name": "Petrovac",
    "zh_name": "彼得罗瓦茨",
    "country": "Montenegro",
    "aliases": [
      "彼得罗瓦茨",
      "Petrovac"
    ]
  },
  {
    "id": 17161,
    "name": "LNZ Cherkasy",
    "zh_name": "LNZ切尔卡瑟",
    "country": "Ukraine",
    "aliases": [
      "LNZ切尔卡瑟",
      "LNZ Cherkasy"
    ]
  },
  {
    "id": 659,
    "name": "Valletta FC",
    "zh_name": "瓦莱塔",
    "country": "Malta",
    "aliases": [
      "瓦莱塔",
      "Valletta FC"
    ]
  },
  {
    "id": 2030,
    "name": "Racing FC Union Luxembourg",
    "zh_name": "卢森堡联合",
    "country": "Luxembourg",
    "aliases": [
      "卢森堡联合",
      "Racing FC Union Luxembourg"
    ]
  },
  {
    "id": 2194,
    "name": "Haverfordwest County AFC",
    "zh_name": "哈弗福德韦斯特",
    "country": "Wales",
    "aliases": [
      "哈弗福德韦斯特",
      "Haverfordwest County AFC"
    ]
  },
  {
    "id": 678,
    "name": "B36 Torshavn",
    "zh_name": "托尔斯港B36",
    "country": "Faroe-Islands",
    "aliases": [
      "托尔斯港B36",
      "B36 Torshavn"
    ]
  },
  {
    "id": 2037,
    "name": "US Mondorf-les-bains",
    "zh_name": "蒙多夫莱班",
    "country": "Luxembourg",
    "aliases": [
      "蒙多夫莱班",
      "US Mondorf-les-bains"
    ]
  },
  {
    "id": 1127,
    "name": "Deportivo Cali",
    "zh_name": "卡利体育",
    "country": "Colombia",
    "aliases": [
      "卡利体育",
      "Deportivo Cali"
    ]
  },
  {
    "id": 3884,
    "name": "Hibernians",
    "zh_name": "希伯尼安斯",
    "country": "Malta",
    "aliases": [
      "希伯尼安斯",
      "Hibernians"
    ]
  },
  {
    "id": 10125,
    "name": "Europa",
    "zh_name": "欧罗巴（直布罗陀）",
    "country": "Gibraltar",
    "aliases": [
      "欧罗巴（直布罗陀）",
      "Europa"
    ]
  },
  {
    "id": 2643,
    "name": "Novi Pazar",
    "zh_name": "诺维帕扎尔",
    "country": "Serbia",
    "aliases": [
      "诺维帕扎尔",
      "Novi Pazar"
    ]
  },
  {
    "id": 2818,
    "name": "Estudiantes de Merida FC",
    "zh_name": "梅里达大学生",
    "country": "Venezuela",
    "aliases": [
      "梅里达大学生",
      "Estudiantes de Merida FC"
    ]
  },
  {
    "id": 3221,
    "name": "Rouen",
    "zh_name": "鲁昂",
    "country": "France",
    "aliases": [
      "鲁昂",
      "Rouen"
    ]
  },
  {
    "id": 3707,
    "name": "Oriente Petrolero",
    "zh_name": "东方石油",
    "country": "Bolivia",
    "aliases": [
      "东方石油",
      "Oriente Petrolero"
    ]
  },
  {
    "id": 12360,
    "name": "Železničar Pančevo",
    "zh_name": "潘切沃铁路工",
    "country": "Serbia",
    "aliases": [
      "潘切沃铁路工",
      "Železničar Pančevo"
    ]
  },
  {
    "id": 700,
    "name": "Tre Penne",
    "zh_name": "特雷佩内",
    "country": "World",
    "aliases": [
      "特雷佩内",
      "Tre Penne"
    ]
  },
  {
    "id": 697,
    "name": "Crusaders FC",
    "zh_name": "十字军",
    "country": "World",
    "aliases": [
      "十字军",
      "Crusaders FC"
    ]
  },
  {
    "id": 10534,
    "name": "FK Košice",
    "zh_name": "科希策",
    "country": "Slovakia",
    "aliases": [
      "科希策",
      "FK Košice"
    ]
  },
  {
    "id": 694,
    "name": "Tirana",
    "zh_name": "地拉那",
    "country": "World",
    "aliases": [
      "地拉那",
      "Tirana"
    ]
  },
  {
    "id": 2370,
    "name": "Deportivo Maldonado",
    "zh_name": "马尔多纳多",
    "country": "Uruguay",
    "aliases": [
      "马尔多纳多",
      "Deportivo Maldonado"
    ]
  },
  {
    "id": 3708,
    "name": "Real Potosí",
    "zh_name": "皇家波托西",
    "country": "Bolivia",
    "aliases": [
      "皇家波托西",
      "Real Potosí"
    ]
  },
  {
    "id": 1144,
    "name": "Águilas Doradas",
    "zh_name": "里奥内格罗金鹰",
    "country": "Colombia",
    "aliases": [
      "里奥内格罗金鹰",
      "Águilas Doradas"
    ]
  },
  {
    "id": 17762,
    "name": "Universitario de Vinto",
    "zh_name": "温托大学",
    "country": "Bolivia",
    "aliases": [
      "温托大学",
      "Universitario de Vinto"
    ]
  },
  {
    "id": 2277,
    "name": "Birkirkara",
    "zh_name": "比尔基卡拉",
    "country": "Malta",
    "aliases": [
      "比尔基卡拉",
      "Birkirkara"
    ]
  },
  {
    "id": 2378,
    "name": "Albion FC",
    "zh_name": "蒙得维的亚阿尔比恩",
    "country": "Uruguay",
    "aliases": [
      "蒙得维的亚阿尔比恩",
      "Albion FC"
    ]
  },
  {
    "id": 386,
    "name": "Dinamo Brest",
    "zh_name": "布雷斯特迪纳摩",
    "country": "Belarus",
    "aliases": [
      "布雷斯特迪纳摩",
      "Dinamo Brest"
    ]
  },
  {
    "id": 2144,
    "name": "Kongsvinger",
    "zh_name": "孔斯温厄尔",
    "country": "Norway",
    "aliases": [
      "孔斯温厄尔",
      "Kongsvinger"
    ]
  },
  {
    "id": 3623,
    "name": "Dnipro-1",
    "zh_name": "第聂伯罗第一",
    "country": "World",
    "aliases": [
      "第聂伯罗第一",
      "Dnipro-1"
    ]
  },
  {
    "id": 5352,
    "name": "Glentoran",
    "zh_name": "格伦托兰",
    "country": "Northern-Ireland",
    "aliases": [
      "格伦托兰",
      "Glentoran"
    ]
  },
  {
    "id": 669,
    "name": "Coleraine FC",
    "zh_name": "科莱拉因",
    "country": "Northern-Ireland",
    "aliases": [
      "科莱拉因",
      "Coleraine FC"
    ]
  },
  {
    "id": 352,
    "name": "Bala Town",
    "zh_name": "巴拉城",
    "country": "World",
    "aliases": [
      "巴拉城",
      "Bala Town"
    ]
  },
  {
    "id": 376,
    "name": "Ostersunds FK",
    "zh_name": "厄斯特松德",
    "country": "Sweden",
    "aliases": [
      "厄斯特松德",
      "Ostersunds FK"
    ]
  },
  {
    "id": 3870,
    "name": "Šiauliai",
    "zh_name": "希奥利艾",
    "country": "Lithuania",
    "aliases": [
      "希奥利艾",
      "Šiauliai"
    ]
  },
  {
    "id": 14393,
    "name": "Dukagjini",
    "zh_name": "杜卡吉尼",
    "country": "Kosovo",
    "aliases": [
      "杜卡吉尼",
      "Dukagjini"
    ]
  },
  {
    "id": 663,
    "name": "FK Rabotnicki",
    "zh_name": "拉博特尼基",
    "country": "Macedonia",
    "aliases": [
      "拉博特尼基",
      "FK Rabotnicki"
    ]
  },
  {
    "id": 3726,
    "name": "Táborsko",
    "zh_name": "塔博尔斯科",
    "country": "Czech-Republic",
    "aliases": [
      "塔博尔斯科",
      "Táborsko"
    ]
  },
  {
    "id": 4149,
    "name": "BFC Daugavpils",
    "zh_name": "陶格夫匹尔斯",
    "country": "Latvia",
    "aliases": [
      "陶格夫匹尔斯",
      "BFC Daugavpils"
    ]
  },
  {
    "id": 10492,
    "name": "ADT",
    "zh_name": "塔尔马ADT",
    "country": "Peru",
    "aliases": [
      "塔尔马ADT",
      "ADT"
    ]
  },
  {
    "id": 14864,
    "name": "Spaeri",
    "zh_name": "斯佩里",
    "country": "Georgia",
    "aliases": [
      "斯佩里",
      "Spaeri"
    ]
  },
  {
    "id": 18878,
    "name": "TransINVEST Vilnius",
    "zh_name": "特兰斯投资",
    "country": "Lithuania",
    "aliases": [
      "特兰斯投资",
      "TransINVEST Vilnius"
    ]
  },
  {
    "id": 391,
    "name": "FC Isloch Minsk R.",
    "zh_name": "伊斯洛奇",
    "country": "World",
    "aliases": [
      "伊斯洛奇",
      "FC Isloch Minsk R."
    ]
  },
  {
    "id": 3529,
    "name": "Tallinna Kalev",
    "zh_name": "塔林卡列夫",
    "country": "World",
    "aliases": [
      "塔林卡列夫",
      "Tallinna Kalev"
    ]
  },
  {
    "id": 3619,
    "name": "Oleksandria",
    "zh_name": "亚历山德里亚",
    "country": "Ukraine",
    "aliases": [
      "亚历山德里亚",
      "Oleksandria"
    ]
  },
  {
    "id": 3858,
    "name": "Banga",
    "zh_name": "班加",
    "country": "Lithuania",
    "aliases": [
      "班加",
      "Banga"
    ]
  },
  {
    "id": 4348,
    "name": "Tikveš",
    "zh_name": "蒂克韦什",
    "country": "World",
    "aliases": [
      "蒂克韦什",
      "Tikveš"
    ]
  },
  {
    "id": 4628,
    "name": "Sliema Wanderers",
    "zh_name": "斯利马流浪者",
    "country": "World",
    "aliases": [
      "斯利马流浪者",
      "Sliema Wanderers"
    ]
  },
  {
    "id": 5351,
    "name": "Dungannon Swifts",
    "zh_name": "邓甘嫩",
    "country": "Northern-Ireland",
    "aliases": [
      "邓甘嫩",
      "Dungannon Swifts"
    ]
  },
  {
    "id": 20406,
    "name": "AF Elbasani",
    "zh_name": "埃尔巴萨尼",
    "country": "Albania",
    "aliases": [
      "埃尔巴萨尼",
      "AF Elbasani"
    ]
  },
  {
    "id": 1151,
    "name": "Tecnico Universitario",
    "zh_name": "安巴托技术大学",
    "country": "Ecuador",
    "aliases": [
      "安巴托技术大学",
      "Tecnico Universitario"
    ]
  },
  {
    "id": 3705,
    "name": "Jorge Wilstermann",
    "zh_name": "维尔斯特曼",
    "country": "World",
    "aliases": [
      "维尔斯特曼",
      "Jorge Wilstermann"
    ]
  },
  {
    "id": 17664,
    "name": "Liga MX All-Stars",
    "zh_name": "墨超全明星",
    "country": "USA",
    "aliases": [
      "墨超全明星",
      "Liga MX All-Stars"
    ]
  },
  {
    "id": 17665,
    "name": "MLS All-Stars",
    "zh_name": "美职足全明星",
    "country": "USA",
    "aliases": [
      "美职足全明星",
      "MLS All-Stars"
    ]
  },
  {
    "id": 78,
    "name": "Bordeaux",
    "zh_name": "波尔多",
    "country": "France",
    "aliases": [
      "波尔多",
      "Bordeaux"
    ]
  },
  {
    "id": 491,
    "name": "Chievo",
    "zh_name": "切沃",
    "country": "Italy",
    "aliases": [
      "切沃",
      "Chievo"
    ]
  },
  {
    "id": 105,
    "name": "Valenciennes",
    "zh_name": "瓦朗谢纳",
    "country": "France",
    "aliases": [
      "瓦朗谢纳",
      "Valenciennes"
    ]
  },
  {
    "id": 1166,
    "name": "Lahti",
    "zh_name": "拉赫蒂",
    "country": "Finland",
    "aliases": [
      "拉赫蒂",
      "Lahti",
      "拉蒂"
    ]
  },
  {
    "id": 424,
    "name": "Helmond Sport",
    "zh_name": "海尔蒙特",
    "country": "Netherlands",
    "aliases": [
      "海尔蒙特",
      "Helmond Sport",
      "海尔蒙德体育",
      "赫尔蒙德"
    ]
  },
  {
    "id": 412,
    "name": "MVV",
    "zh_name": "马斯特里",
    "country": "Netherlands",
    "aliases": [
      "马斯特里",
      "MVV",
      "马斯特里赫特"
    ]
  },
  {
    "id": 204,
    "name": "VVV Venlo",
    "zh_name": "芬洛",
    "country": "Netherlands",
    "aliases": [
      "芬洛",
      "VVV Venlo"
    ]
  },
  {
    "id": 422,
    "name": "FC Eindhoven",
    "zh_name": "埃因FC",
    "country": "Netherlands",
    "aliases": [
      "埃因FC",
      "FC Eindhoven",
      "FC埃因霍温",
      "埃因霍温FC"
    ]
  },
  {
    "id": 208,
    "name": "Emmen",
    "zh_name": "埃门",
    "country": "Netherlands",
    "aliases": [
      "埃门",
      "Emmen"
    ]
  },
  {
    "id": 2751,
    "name": "Gyeongnam FC",
    "zh_name": "庆南FC",
    "country": "South-Korea",
    "aliases": [
      "庆南FC",
      "Gyeongnam FC"
    ]
  },
  {
    "id": 411,
    "name": "Jong PSV U21",
    "zh_name": "PSV埃因霍温青年",
    "country": "Netherlands",
    "aliases": [
      "PSV埃因霍温青年",
      "Jong PSV U21",
      "埃因霍温青年队"
    ]
  },
  {
    "id": 2179,
    "name": "FC WIL 1900",
    "zh_name": "维尔1900",
    "country": "Switzerland",
    "aliases": [
      "维尔1900",
      "FC WIL 1900",
      "韦尔"
    ]
  },
  {
    "id": 584,
    "name": "Dundalk",
    "zh_name": "邓多克",
    "country": "Ireland",
    "aliases": [
      "邓多克",
      "Dundalk"
    ]
  },
  {
    "id": 2752,
    "name": "Busan I Park",
    "zh_name": "釜山IPark",
    "country": "South-Korea",
    "aliases": [
      "釜山IPark",
      "Busan I Park",
      "釜山偶像"
    ]
  },
  {
    "id": 587,
    "name": "Mariehamn",
    "zh_name": "玛丽港",
    "country": "Finland",
    "aliases": [
      "玛丽港",
      "Mariehamn",
      "马里港"
    ]
  },
  {
    "id": 1353,
    "name": "Swindon Town",
    "zh_name": "斯文登",
    "country": "England",
    "aliases": [
      "斯文登",
      "Swindon Town",
      "斯温登"
    ]
  },
  {
    "id": 3850,
    "name": "Drogheda United",
    "zh_name": "德罗赫达联",
    "country": "Ireland",
    "aliases": [
      "德罗赫达联",
      "Drogheda United"
    ]
  },
  {
    "id": 2758,
    "name": "Ansan Greeners",
    "zh_name": "安山绿人",
    "country": "South-Korea",
    "aliases": [
      "安山绿人",
      "Ansan Greeners"
    ]
  },
  {
    "id": 1361,
    "name": "Colchester",
    "zh_name": "科尔切斯特",
    "country": "England",
    "aliases": [
      "科尔切斯特",
      "Colchester",
      "科尔切斯特联"
    ]
  },
  {
    "id": 418,
    "name": "Jong AZ",
    "zh_name": "阿尔克马尔青年队",
    "country": "Netherlands",
    "aliases": [
      "阿尔克马尔青年队",
      "Jong AZ"
    ]
  },
  {
    "id": 428,
    "name": "Jong Utrecht",
    "zh_name": "乌德勒支青年队",
    "country": "Netherlands",
    "aliases": [
      "乌德勒支青年队",
      "Jong Utrecht"
    ]
  },
  {
    "id": 1580,
    "name": "Catania",
    "zh_name": "卡塔尼亚",
    "country": "Italy",
    "aliases": [
      "卡塔尼亚",
      "Catania"
    ]
  },
  {
    "id": 1360,
    "name": "Accrington ST",
    "zh_name": "阿克灵顿",
    "country": "England",
    "aliases": [
      "阿克灵顿",
      "Accrington ST",
      "阿克宁顿"
    ]
  },
  {
    "id": 1367,
    "name": "Newport County",
    "zh_name": "纽波特郡",
    "country": "Wales",
    "aliases": [
      "纽波特郡",
      "Newport County"
    ]
  },
  {
    "id": 396,
    "name": "Sonderjyske",
    "zh_name": "桑德捷斯基",
    "country": "Denmark",
    "aliases": [
      "桑德捷斯基",
      "Sonderjyske"
    ]
  },
  {
    "id": 200,
    "name": "Vitesse",
    "zh_name": "维特斯",
    "country": "Netherlands",
    "aliases": [
      "维特斯",
      "Vitesse",
      "维迪斯"
    ]
  },
  {
    "id": 216,
    "name": "Portimonense",
    "zh_name": "波尔蒂芒斯",
    "country": "Portugal",
    "aliases": [
      "波尔蒂芒斯",
      "Portimonense",
      "波尔蒂芒人"
    ]
  },
  {
    "id": 2760,
    "name": "Jeonnam Dragons",
    "zh_name": "全南天龙",
    "country": "South-Korea",
    "aliases": [
      "全南天龙",
      "Jeonnam Dragons"
    ]
  },
  {
    "id": 423,
    "name": "FC OSS",
    "zh_name": "奥斯",
    "country": "Netherlands",
    "aliases": [
      "奥斯",
      "FC OSS"
    ]
  },
  {
    "id": 1342,
    "name": "Walsall",
    "zh_name": "沃尔索尔",
    "country": "England",
    "aliases": [
      "沃尔索尔",
      "Walsall"
    ]
  },
  {
    "id": 1336,
    "name": "Fleetwood Town",
    "zh_name": "弗利特伍德",
    "country": "England",
    "aliases": [
      "弗利特伍德",
      "Fleetwood Town"
    ]
  },
  {
    "id": 3842,
    "name": "Sligo Rovers",
    "zh_name": "斯莱戈流浪",
    "country": "Ireland",
    "aliases": [
      "斯莱戈流浪",
      "Sligo Rovers",
      "斯莱戈流浪者"
    ]
  },
  {
    "id": 234,
    "name": "Pacos Ferreira",
    "zh_name": "帕索斯费雷拉",
    "country": "Portugal",
    "aliases": [
      "帕索斯费雷拉",
      "Pacos Ferreira"
    ]
  },
  {
    "id": 425,
    "name": "Jong Ajax",
    "zh_name": "阿贾克斯青年队",
    "country": "Netherlands",
    "aliases": [
      "阿贾克斯青年队",
      "Jong Ajax"
    ]
  },
  {
    "id": 2757,
    "name": "Seongnam FC",
    "zh_name": "城南FC",
    "country": "South-Korea",
    "aliases": [
      "城南FC",
      "Seongnam FC"
    ]
  },
  {
    "id": 1015,
    "name": "Neuchatel Xamax FC",
    "zh_name": "纳沙泰尔",
    "country": "Switzerland",
    "aliases": [
      "纳沙泰尔",
      "Neuchatel Xamax FC"
    ]
  },
  {
    "id": 1347,
    "name": "Gillingham",
    "zh_name": "吉林汉姆",
    "country": "England",
    "aliases": [
      "吉林汉姆",
      "Gillingham"
    ]
  },
  {
    "id": 405,
    "name": "Odense",
    "zh_name": "欧登塞",
    "country": "Denmark",
    "aliases": [
      "欧登塞",
      "Odense",
      "奥登塞"
    ]
  },
  {
    "id": 1334,
    "name": "Bristol Rovers",
    "zh_name": "布里斯托尔流浪者",
    "country": "England",
    "aliases": [
      "布里斯托尔流浪者",
      "Bristol Rovers",
      "布里斯托尔流浪"
    ]
  },
  {
    "id": 3845,
    "name": "Waterford",
    "zh_name": "沃特福德",
    "country": "Ireland",
    "aliases": [
      "沃特福德",
      "Waterford",
      "沃特福德FC"
    ]
  },
  {
    "id": 92,
    "name": "Nimes",
    "zh_name": "尼姆",
    "country": "France",
    "aliases": [
      "尼姆",
      "Nimes"
    ]
  },
  {
    "id": 1365,
    "name": "Grimsby",
    "zh_name": "格里姆斯比",
    "country": "England",
    "aliases": [
      "格里姆斯比",
      "Grimsby",
      "格里姆"
    ]
  },
  {
    "id": 2581,
    "name": "FC Botosani",
    "zh_name": "博托沙尼",
    "country": "Romania",
    "aliases": [
      "博托沙尼",
      "FC Botosani"
    ]
  },
  {
    "id": 1168,
    "name": "Turku PS",
    "zh_name": "TPS图尔",
    "country": "Finland",
    "aliases": [
      "TPS图尔",
      "Turku PS",
      "图尔库PS",
      "TPS",
      "TPS图尔库"
    ]
  },
  {
    "id": 1372,
    "name": "Cheltenham",
    "zh_name": "切尔滕汉姆",
    "country": "England",
    "aliases": [
      "切尔滕汉姆",
      "Cheltenham"
    ]
  },
  {
    "id": 1383,
    "name": "Morton",
    "zh_name": "格里诺克摩顿",
    "country": "Scotland",
    "aliases": [
      "格里诺克摩顿",
      "Morton",
      "摩顿"
    ]
  },
  {
    "id": 635,
    "name": "Dinamo Bucuresti",
    "zh_name": "布加勒斯特迪纳摩",
    "country": "Romania",
    "aliases": [
      "布加勒斯特迪纳摩",
      "Dinamo Bucuresti"
    ]
  },
  {
    "id": 349,
    "name": "Piast Gliwice",
    "zh_name": "格利维采皮亚斯特",
    "country": "Poland",
    "aliases": [
      "格利维采皮亚斯特",
      "Piast Gliwice"
    ]
  },
  {
    "id": 2075,
    "name": "FF Jaro",
    "zh_name": "FF贾罗",
    "country": "Finland",
    "aliases": [
      "FF贾罗",
      "FF Jaro",
      "贾罗",
      "查路",
      "雅罗"
    ]
  },
  {
    "id": 514,
    "name": "Salernitana",
    "zh_name": "萨勒尼塔纳",
    "country": "Italy",
    "aliases": [
      "萨勒尼塔纳",
      "Salernitana"
    ]
  },
  {
    "id": 1349,
    "name": "Oldham",
    "zh_name": "奥尔德姆",
    "country": "England",
    "aliases": [
      "奥尔德姆",
      "Oldham",
      "奥德汉姆"
    ]
  },
  {
    "id": 223,
    "name": "Chaves",
    "zh_name": "沙维什",
    "country": "Portugal",
    "aliases": [
      "沙维什",
      "Chaves",
      "查维斯"
    ]
  },
  {
    "id": 1363,
    "name": "Crewe",
    "zh_name": "克鲁",
    "country": "England",
    "aliases": [
      "克鲁",
      "Crewe"
    ]
  },
  {
    "id": 2077,
    "name": "AC Oulu",
    "zh_name": "AC奥卢",
    "country": "Finland",
    "aliases": [
      "AC奥卢",
      "AC Oulu",
      "奥卢"
    ]
  },
  {
    "id": 501,
    "name": "Crotone",
    "zh_name": "克罗托内",
    "country": "Italy",
    "aliases": [
      "克罗托内",
      "Crotone"
    ]
  },
  {
    "id": 739,
    "name": "AS Eupen",
    "zh_name": "欧本",
    "country": "Belgium",
    "aliases": [
      "欧本",
      "AS Eupen"
    ]
  },
  {
    "id": 7078,
    "name": "Gimpo Citizen",
    "zh_name": "金浦FC",
    "country": "South-Korea",
    "aliases": [
      "金浦FC",
      "Gimpo Citizen",
      "金浦市民"
    ]
  },
  {
    "id": 243,
    "name": "FC Porto B",
    "zh_name": "波尔图B队",
    "country": "Portugal",
    "aliases": [
      "波尔图B队",
      "FC Porto B"
    ]
  },
  {
    "id": 1844,
    "name": "Salford City",
    "zh_name": "索尔福德城",
    "country": "England",
    "aliases": [
      "索尔福德城",
      "Salford City",
      "萨尔福德城"
    ]
  },
  {
    "id": 1381,
    "name": "Tranmere",
    "zh_name": "特兰米尔",
    "country": "England",
    "aliases": [
      "特兰米尔",
      "Tranmere",
      "特兰米尔流浪者"
    ]
  },
  {
    "id": 1345,
    "name": "Chesterfield",
    "zh_name": "切斯特菲尔德",
    "country": "England",
    "aliases": [
      "切斯特菲尔德",
      "Chesterfield"
    ]
  },
  {
    "id": 1369,
    "name": "Barnet",
    "zh_name": "巴尼特",
    "country": "England",
    "aliases": [
      "巴尼特",
      "Barnet"
    ]
  },
  {
    "id": 6231,
    "name": "Rapid",
    "zh_name": "布加勒斯特快速",
    "country": "Romania",
    "aliases": [
      "布加勒斯特快速",
      "Rapid"
    ]
  },
  {
    "id": 1385,
    "name": "Raith Rovers",
    "zh_name": "拉茨流浪者",
    "country": "Scotland",
    "aliases": [
      "拉茨流浪者",
      "Raith Rovers",
      "雷斯流浪"
    ]
  },
  {
    "id": 3851,
    "name": "Galway United",
    "zh_name": "戈尔韦联",
    "country": "Ireland",
    "aliases": [
      "戈尔韦联",
      "Galway United"
    ]
  },
  {
    "id": 7061,
    "name": "Cheongju",
    "zh_name": "忠北清州FC",
    "country": "South-Korea",
    "aliases": [
      "忠北清州FC",
      "Cheongju",
      "清州FC",
      "忠北清州"
    ]
  },
  {
    "id": 493,
    "name": "SPAL",
    "zh_name": "斯帕尔",
    "country": "Italy",
    "aliases": [
      "斯帕尔",
      "SPAL"
    ]
  },
  {
    "id": 350,
    "name": "Cracovia Krakow",
    "zh_name": "克拉科维亚",
    "country": "Poland",
    "aliases": [
      "克拉科维亚",
      "Cracovia Krakow"
    ]
  },
  {
    "id": 7060,
    "name": "Cheonan City",
    "zh_name": "天安城",
    "country": "South-Korea",
    "aliases": [
      "天安城",
      "Cheonan City"
    ]
  },
  {
    "id": 4269,
    "name": "Stade Lausanne-Ouchy",
    "zh_name": "洛桑乌契",
    "country": "Switzerland",
    "aliases": [
      "洛桑乌契",
      "Stade Lausanne-Ouchy",
      "乌契"
    ]
  },
  {
    "id": 6646,
    "name": "Stade Nyonnais",
    "zh_name": "尼永",
    "country": "Switzerland",
    "aliases": [
      "尼永",
      "Stade Nyonnais",
      "尼永奈斯",
      "尼奈斯"
    ]
  },
  {
    "id": 244,
    "name": "Leixoes",
    "zh_name": "雷克索斯",
    "country": "Portugal",
    "aliases": [
      "雷克索斯",
      "Leixoes"
    ]
  },
  {
    "id": 213,
    "name": "Feirense",
    "zh_name": "CD费伦斯",
    "country": "Portugal",
    "aliases": [
      "CD费伦斯",
      "Feirense"
    ]
  },
  {
    "id": 395,
    "name": "Vejle",
    "zh_name": "瓦埃勒",
    "country": "Denmark",
    "aliases": [
      "瓦埃勒",
      "Vejle",
      "维埃勒",
      "维杰里"
    ]
  },
  {
    "id": 346,
    "name": "Korona Kielce",
    "zh_name": "凯尔采科罗纳",
    "country": "Poland",
    "aliases": [
      "凯尔采科罗纳",
      "Korona Kielce",
      "科罗纳"
    ]
  },
  {
    "id": 2596,
    "name": "Farul Constanta",
    "zh_name": "康斯坦察法鲁尔",
    "country": "Romania",
    "aliases": [
      "康斯坦察法鲁尔",
      "Farul Constanta",
      "康斯坦察灯塔"
    ]
  },
  {
    "id": 6778,
    "name": "Queen's Park",
    "zh_name": "女王公园",
    "country": "Scotland",
    "aliases": [
      "女王公园",
      "Queen's Park"
    ]
  },
  {
    "id": 2589,
    "name": "Uta Arad",
    "zh_name": "UTA阿拉德",
    "country": "Romania",
    "aliases": [
      "UTA阿拉德",
      "Uta Arad",
      "尤安拉德"
    ]
  },
  {
    "id": 6886,
    "name": "Oţelul",
    "zh_name": "加拉茨钢铁",
    "country": "Romania",
    "aliases": [
      "加拉茨钢铁",
      "Oţelul"
    ]
  },
  {
    "id": 348,
    "name": "Pogon Szczecin",
    "zh_name": "什切青波贡",
    "country": "Poland",
    "aliases": [
      "什切青波贡",
      "Pogon Szczecin"
    ]
  },
  {
    "id": 2579,
    "name": "AFC Hermannstadt",
    "zh_name": "赫曼施塔特",
    "country": "Romania",
    "aliases": [
      "赫曼施塔特",
      "AFC Hermannstadt"
    ]
  },
  {
    "id": 184,
    "name": "FC Ingolstadt 04",
    "zh_name": "因戈尔施塔特",
    "country": "Germany",
    "aliases": [
      "因戈尔施塔特",
      "FC Ingolstadt 04"
    ]
  },
  {
    "id": 1321,
    "name": "Hansa Rostock",
    "zh_name": "罗斯托克",
    "country": "Germany",
    "aliases": [
      "罗斯托克",
      "Hansa Rostock"
    ]
  },
  {
    "id": 341,
    "name": "Wisla Plock",
    "zh_name": "普沃茨克维斯瓦",
    "country": "Poland",
    "aliases": [
      "普沃茨克维斯瓦",
      "Wisla Plock"
    ]
  },
  {
    "id": 345,
    "name": "Zaglebie Lubin",
    "zh_name": "卢宾扎格勒比",
    "country": "Poland",
    "aliases": [
      "卢宾扎格勒比",
      "Zaglebie Lubin",
      "卢宾"
    ]
  },
  {
    "id": 2082,
    "name": "Gnistan",
    "zh_name": "尼斯蒂安",
    "country": "Finland",
    "aliases": [
      "尼斯蒂安",
      "Gnistan",
      "赫尔辛基火花",
      "尼斯蒂根",
      "格尼斯坦"
    ]
  },
  {
    "id": 1842,
    "name": "Harrogate Town",
    "zh_name": "哈罗盖特",
    "country": "England",
    "aliases": [
      "哈罗盖特",
      "Harrogate Town"
    ]
  },
  {
    "id": 6654,
    "name": "Étoile Carouge",
    "zh_name": "卡鲁日之星",
    "country": "Switzerland",
    "aliases": [
      "卡鲁日之星",
      "Étoile Carouge",
      "卡鲁日星",
      "卡洛治"
    ]
  },
  {
    "id": 2598,
    "name": "Petrolul Ploiesti",
    "zh_name": "佩特罗鲁",
    "country": "Romania",
    "aliases": [
      "佩特罗鲁",
      "Petrolul Ploiesti",
      "普洛耶什蒂石油"
    ]
  },
  {
    "id": 431,
    "name": "Quevilly",
    "zh_name": "奎维利",
    "country": "France",
    "aliases": [
      "奎维利",
      "Quevilly"
    ]
  },
  {
    "id": 2592,
    "name": "Arges Pitesti",
    "zh_name": "阿尔杰什",
    "country": "Romania",
    "aliases": [
      "阿尔杰什",
      "Arges Pitesti",
      "阿格斯"
    ]
  },
  {
    "id": 6653,
    "name": "Yverdon Sport",
    "zh_name": "伊韦尔东",
    "country": "Switzerland",
    "aliases": [
      "伊韦尔东",
      "Yverdon Sport",
      "伊韦尔东体育"
    ]
  },
  {
    "id": 6219,
    "name": "K. Lierse S.K.",
    "zh_name": "利尔斯",
    "country": "Belgium",
    "aliases": [
      "利尔斯",
      "K. Lierse S.K."
    ]
  },
  {
    "id": 229,
    "name": "Benfica B",
    "zh_name": "本菲卡B队",
    "country": "Portugal",
    "aliases": [
      "本菲卡B队",
      "Benfica B"
    ]
  },
  {
    "id": 6962,
    "name": "Widzew Łódź",
    "zh_name": "罗兹维德祖",
    "country": "Poland",
    "aliases": [
      "罗兹维德祖",
      "Widzew Łódź",
      "罗兹维泽夫"
    ]
  },
  {
    "id": 653,
    "name": "Cork City",
    "zh_name": "科克城",
    "country": "Ireland",
    "aliases": [
      "科克城",
      "Cork City"
    ]
  },
  {
    "id": 2185,
    "name": "Rapperswil",
    "zh_name": "拉珀斯维尔",
    "country": "Switzerland",
    "aliases": [
      "拉珀斯维尔",
      "Rapperswil",
      "拉珀斯维尔约纳",
      "瑞普斯威尔"
    ]
  },
  {
    "id": 4248,
    "name": "Radomiak Radom",
    "zh_name": "拉多米亚克",
    "country": "Poland",
    "aliases": [
      "拉多米亚克",
      "Radomiak Radom"
    ]
  },
  {
    "id": 6224,
    "name": "RWDM",
    "zh_name": "莫伦贝克",
    "country": "Belgium",
    "aliases": [
      "莫伦贝克",
      "RWDM"
    ]
  },
  {
    "id": 6616,
    "name": "Bellinzona",
    "zh_name": "贝林佐纳",
    "country": "Switzerland",
    "aliases": [
      "贝林佐纳",
      "Bellinzona"
    ]
  },
  {
    "id": 3846,
    "name": "Athlone Town",
    "zh_name": "阿斯隆城",
    "country": "Ireland",
    "aliases": [
      "阿斯隆城",
      "Athlone Town"
    ]
  },
  {
    "id": 518,
    "name": "Brescia",
    "zh_name": "布雷西亚",
    "country": "Italy",
    "aliases": [
      "布雷西亚",
      "Brescia"
    ]
  },
  {
    "id": 113,
    "name": "Niort",
    "zh_name": "尼奥尔",
    "country": "France",
    "aliases": [
      "尼奥尔",
      "Niort"
    ]
  },
  {
    "id": 7087,
    "name": "Hwaseong",
    "zh_name": "华城FC",
    "country": "South-Korea",
    "aliases": [
      "华城FC",
      "Hwaseong"
    ]
  },
  {
    "id": 2061,
    "name": "FC Fredericia",
    "zh_name": "弗雷德里西亚",
    "country": "Denmark",
    "aliases": [
      "弗雷德里西亚",
      "FC Fredericia",
      "腓特烈西亚"
    ]
  },
  {
    "id": 343,
    "name": "Lechia Gdansk",
    "zh_name": "格但斯克莱希亚",
    "country": "Poland",
    "aliases": [
      "格但斯克莱希亚",
      "Lechia Gdansk",
      "格但斯克莱吉亚"
    ]
  },
  {
    "id": 2070,
    "name": "Viborg",
    "zh_name": "维堡",
    "country": "Denmark",
    "aliases": [
      "维堡",
      "Viborg"
    ]
  },
  {
    "id": 4662,
    "name": "União de Leiria",
    "zh_name": "莱里亚",
    "country": "Portugal",
    "aliases": [
      "莱里亚",
      "União de Leiria"
    ]
  },
  {
    "id": 3844,
    "name": "UCD",
    "zh_name": "都柏林大学",
    "country": "Ireland",
    "aliases": [
      "都柏林大学",
      "UCD"
    ]
  },
  {
    "id": 189,
    "name": "SV Sandhausen",
    "zh_name": "桑德豪森",
    "country": "Germany",
    "aliases": [
      "桑德豪森",
      "SV Sandhausen"
    ]
  },
  {
    "id": 3847,
    "name": "Bray Wanderers",
    "zh_name": "布雷流浪者",
    "country": "Ireland",
    "aliases": [
      "布雷流浪者",
      "Bray Wanderers"
    ]
  },
  {
    "id": 3853,
    "name": "Longford Town",
    "zh_name": "朗福德城",
    "country": "Ireland",
    "aliases": [
      "朗福德城",
      "Longford Town"
    ]
  },
  {
    "id": 761,
    "name": "Sporting CP B",
    "zh_name": "葡萄牙体育B队",
    "country": "Portugal",
    "aliases": [
      "葡萄牙体育B队",
      "Sporting CP B"
    ]
  },
  {
    "id": 3849,
    "name": "Cobh Ramblers",
    "zh_name": "科布漫步者",
    "country": "Ireland",
    "aliases": [
      "科布漫步者",
      "Cobh Ramblers"
    ]
  },
  {
    "id": 6230,
    "name": "Csikszereda",
    "zh_name": "奇克塞雷达",
    "country": "Romania",
    "aliases": [
      "奇克塞雷达",
      "Csikszereda",
      "齐克塞尔达"
    ]
  },
  {
    "id": 14562,
    "name": "Motor Lublin",
    "zh_name": "卢布林莫托",
    "country": "Poland",
    "aliases": [
      "卢布林莫托",
      "Motor Lublin",
      "卢布林摩托"
    ]
  },
  {
    "id": 1319,
    "name": "SV Wehen",
    "zh_name": "韦恩",
    "country": "Germany",
    "aliases": [
      "韦恩",
      "SV Wehen"
    ]
  },
  {
    "id": 3841,
    "name": "Finn Harps",
    "zh_name": "费恩夏普",
    "country": "Ireland",
    "aliases": [
      "费恩夏普",
      "Finn Harps"
    ]
  },
  {
    "id": 3855,
    "name": "Wexford",
    "zh_name": "韦克斯福德",
    "country": "Ireland",
    "aliases": [
      "韦克斯福德",
      "Wexford"
    ]
  },
  {
    "id": 4668,
    "name": "Airdrie United",
    "zh_name": "艾尔德里人",
    "country": "Scotland",
    "aliases": [
      "艾尔德里人",
      "Airdrie United",
      "艾尔德里"
    ]
  },
  {
    "id": 19045,
    "name": "KRC Genk II",
    "zh_name": "亨克B队",
    "country": "Belgium",
    "aliases": [
      "亨克B队",
      "KRC Genk II",
      "亨克预备队"
    ]
  },
  {
    "id": 235,
    "name": "Penafiel",
    "zh_name": "佩纳菲耶尔",
    "country": "Portugal",
    "aliases": [
      "佩纳菲耶尔",
      "Penafiel"
    ]
  },
  {
    "id": 1819,
    "name": "Barrow",
    "zh_name": "巴罗",
    "country": "England",
    "aliases": [
      "巴罗",
      "Barrow"
    ]
  },
  {
    "id": 4744,
    "name": "Felgueiras 1932",
    "zh_name": "费尔盖拉斯",
    "country": "Portugal",
    "aliases": [
      "费尔盖拉斯",
      "Felgueiras 1932",
      "飞格拉斯1932"
    ]
  },
  {
    "id": 19046,
    "name": "RSC Anderlecht II",
    "zh_name": "安德莱赫特B队",
    "country": "Belgium",
    "aliases": [
      "安德莱赫特B队",
      "RSC Anderlecht II",
      "安德莱赫特预备队"
    ]
  },
  {
    "id": 10244,
    "name": "Seraing United",
    "zh_name": "瑟兰",
    "country": "Belgium",
    "aliases": [
      "瑟兰",
      "Seraing United",
      "瑟兰联"
    ]
  },
  {
    "id": 14128,
    "name": "Lokeren-Temse",
    "zh_name": "洛克伦",
    "country": "Belgium",
    "aliases": [
      "洛克伦",
      "Lokeren-Temse"
    ]
  },
  {
    "id": 784,
    "name": "FC Wurzburger Kickers",
    "zh_name": "维尔茨堡踢球者",
    "country": "Germany",
    "aliases": [
      "维尔茨堡踢球者",
      "FC Wurzburger Kickers"
    ]
  },
  {
    "id": 4666,
    "name": "Hércules",
    "zh_name": "埃尔库莱斯",
    "country": "Spain",
    "aliases": [
      "埃尔库莱斯",
      "Hércules"
    ]
  },
  {
    "id": 5805,
    "name": "Francs Borains",
    "zh_name": "布瑞恩斯",
    "country": "Belgium",
    "aliases": [
      "布瑞恩斯",
      "Francs Borains",
      "弗兰克波兰"
    ]
  },
  {
    "id": 6358,
    "name": "Lusitânia Lourosa",
    "zh_name": "洛罗萨卢西塔尼亚",
    "country": "Portugal",
    "aliases": [
      "洛罗萨卢西塔尼亚",
      "Lusitânia Lourosa",
      "路西塔尼亚"
    ]
  },
  {
    "id": 401,
    "name": "Randers FC",
    "zh_name": "兰德斯",
    "country": "Denmark",
    "aliases": [
      "兰德斯",
      "Randers FC",
      "兰讷斯"
    ]
  },
  {
    "id": 596,
    "name": "Zenit",
    "zh_name": "圣彼得堡泽尼特",
    "country": "World",
    "aliases": [
      "圣彼得堡泽尼特",
      "Zenit"
    ]
  },
  {
    "id": 2780,
    "name": "Buriram United",
    "zh_name": "武里南联",
    "country": "Thailand",
    "aliases": [
      "武里南联",
      "Buriram United",
      "布里兰"
    ]
  },
  {
    "id": 14130,
    "name": "Club Brugge II",
    "zh_name": "布鲁日B队",
    "country": "Belgium",
    "aliases": [
      "布鲁日B队",
      "Club Brugge II",
      "布鲁日NXT"
    ]
  },
  {
    "id": 19685,
    "name": "KAA Gent II",
    "zh_name": "根特B队",
    "country": "Belgium",
    "aliases": [
      "根特B队",
      "KAA Gent II",
      "根特预备队"
    ]
  },
  {
    "id": 555,
    "name": "CSKA Moscow",
    "zh_name": "莫斯科中央陆军",
    "country": "World",
    "aliases": [
      "莫斯科中央陆军",
      "CSKA Moscow"
    ]
  },
  {
    "id": 2776,
    "name": "Ratchaburi",
    "zh_name": "叻丕府",
    "country": "Thailand",
    "aliases": [
      "叻丕府",
      "Ratchaburi",
      "叻武里"
    ]
  },
  {
    "id": 2523,
    "name": "Johor Darul Takzim FC",
    "zh_name": "柔佛",
    "country": "Malaysia",
    "aliases": [
      "柔佛",
      "Johor Darul Takzim FC",
      "柔佛新山"
    ]
  },
  {
    "id": 1828,
    "name": "York",
    "zh_name": "约克城",
    "country": "England",
    "aliases": [
      "约克城",
      "York"
    ]
  },
  {
    "id": 2445,
    "name": "Persib Bandung",
    "zh_name": "万隆",
    "country": "Indonesia",
    "aliases": [
      "万隆",
      "Persib Bandung",
      "佩西比万隆"
    ]
  },
  {
    "id": 1148,
    "name": "Emelec",
    "zh_name": "埃梅莱克",
    "country": "Ecuador",
    "aliases": [
      "埃梅莱克",
      "Emelec"
    ]
  },
  {
    "id": 6916,
    "name": "Unirea Slobozia",
    "zh_name": "斯洛博齐亚",
    "country": "Romania",
    "aliases": [
      "斯洛博齐亚",
      "Unirea Slobozia",
      "斯洛博齐亚乌尼拉"
    ]
  },
  {
    "id": 151,
    "name": "Goias",
    "zh_name": "戈亚斯",
    "country": "Brazil",
    "aliases": [
      "戈亚斯",
      "Goias"
    ]
  },
  {
    "id": 1339,
    "name": "Rochdale",
    "zh_name": "罗奇代尔",
    "country": "England",
    "aliases": [
      "罗奇代尔",
      "Rochdale"
    ]
  },
  {
    "id": 2324,
    "name": "Universidad de Concepcion",
    "zh_name": "康塞普西翁大学",
    "country": "Chile",
    "aliases": [
      "康塞普西翁大学",
      "Universidad de Concepcion"
    ]
  },
  {
    "id": 2870,
    "name": "Shabab Al Ahli Dubai",
    "zh_name": "迪拜国民青年",
    "country": "United-Arab-Emirates",
    "aliases": [
      "迪拜国民青年",
      "Shabab Al Ahli Dubai",
      "迪拜青年国民"
    ]
  },
  {
    "id": 125,
    "name": "America Mineiro",
    "zh_name": "米内罗美洲",
    "country": "Brazil",
    "aliases": [
      "米内罗美洲",
      "America Mineiro"
    ]
  },
  {
    "id": 1291,
    "name": "Chambly Thelle FC",
    "zh_name": "尚布利",
    "country": "France",
    "aliases": [
      "尚布利",
      "Chambly Thelle FC"
    ]
  },
  {
    "id": 16400,
    "name": "Công An Nhân Dân",
    "zh_name": "河内公安",
    "country": "Vietnam",
    "aliases": [
      "河内公安",
      "Công An Nhân Dân"
    ]
  },
  {
    "id": 4,
    "name": "Russia",
    "zh_name": "俄罗斯",
    "country": "Russia",
    "aliases": [
      "俄罗斯",
      "Russia"
    ]
  },
  {
    "id": 344,
    "name": "Arka Gdynia",
    "zh_name": "格丁尼亚阿尔卡",
    "country": "Poland",
    "aliases": [
      "格丁尼亚阿尔卡",
      "Arka Gdynia",
      "阿尔卡"
    ]
  },
  {
    "id": 2789,
    "name": "Port FC",
    "zh_name": "泰港",
    "country": "Thailand",
    "aliases": [
      "泰港",
      "Port FC",
      "曼谷港务"
    ]
  },
  {
    "id": 4206,
    "name": "Tampines Rovers",
    "zh_name": "淡宾尼士",
    "country": "Singapore",
    "aliases": [
      "淡宾尼士",
      "Tampines Rovers",
      "淡滨尼流浪"
    ]
  },
  {
    "id": 1300,
    "name": "Concarneau",
    "zh_name": "孔卡诺",
    "country": "France",
    "aliases": [
      "孔卡诺",
      "Concarneau"
    ]
  },
  {
    "id": 2769,
    "name": "BG Pathum United",
    "zh_name": "BG巴吞联",
    "country": "Thailand",
    "aliases": [
      "BG巴吞联",
      "BG Pathum United",
      "巴吞联"
    ]
  },
  {
    "id": 107,
    "name": "Chateauroux",
    "zh_name": "沙托鲁",
    "country": "France",
    "aliases": [
      "沙托鲁",
      "Chateauroux"
    ]
  },
  {
    "id": 233,
    "name": "Oliveirense",
    "zh_name": "奥利韦伦斯",
    "country": "Portugal",
    "aliases": [
      "奥利韦伦斯",
      "Oliveirense",
      "奥利维伦斯"
    ]
  },
  {
    "id": 593,
    "name": "Europa Fc",
    "zh_name": "欧罗巴FC",
    "country": "Spain",
    "aliases": [
      "欧罗巴FC",
      "Europa Fc"
    ]
  },
  {
    "id": 7711,
    "name": "Cray Wanderers",
    "zh_name": "克雷",
    "country": "England",
    "aliases": [
      "克雷",
      "Cray Wanderers"
    ]
  },
  {
    "id": 100,
    "name": "Gazelec FC Ajaccio",
    "zh_name": "阿雅克肖GFCO",
    "country": "France",
    "aliases": [
      "阿雅克肖GFCO",
      "Gazelec FC Ajaccio"
    ]
  },
  {
    "id": 2903,
    "name": "Al-Gharafa",
    "zh_name": "加拉法",
    "country": "Qatar",
    "aliases": [
      "加拉法",
      "Al-Gharafa",
      "赖扬加拉法"
    ]
  },
  {
    "id": 5262,
    "name": "FC Cartagena",
    "zh_name": "卡塔赫纳",
    "country": "Spain",
    "aliases": [
      "卡塔赫纳",
      "FC Cartagena"
    ]
  },
  {
    "id": 2585,
    "name": "Sepsi OSK Sfantu Gheorghe",
    "zh_name": "塞普西",
    "country": "Romania",
    "aliases": [
      "塞普西",
      "Sepsi OSK Sfantu Gheorghe"
    ]
  },
  {
    "id": 2895,
    "name": "Al Sadd",
    "zh_name": "萨德",
    "country": "Qatar",
    "aliases": [
      "萨德",
      "Al Sadd"
    ]
  },
  {
    "id": 4566,
    "name": "Shakhter Karagandy",
    "zh_name": "卡拉干达矿工",
    "country": "World",
    "aliases": [
      "卡拉干达矿工",
      "Shakhter Karagandy"
    ]
  },
  {
    "id": 599,
    "name": "Zorya Luhansk",
    "zh_name": "卢甘斯克索尔亚",
    "country": "Ukraine",
    "aliases": [
      "卢甘斯克索尔亚",
      "Zorya Luhansk"
    ]
  },
  {
    "id": 2770,
    "name": "Bangkok United",
    "zh_name": "曼谷联",
    "country": "Thailand",
    "aliases": [
      "曼谷联",
      "Bangkok United"
    ]
  },
  {
    "id": 4204,
    "name": "Home United",
    "zh_name": "狮城水手",
    "country": "Singapore",
    "aliases": [
      "狮城水手",
      "Home United"
    ]
  },
  {
    "id": 270,
    "name": "FH hafnarfjordur",
    "zh_name": "FH哈夫纳夫约杜尔",
    "country": "Iceland",
    "aliases": [
      "FH哈夫纳夫约杜尔",
      "FH hafnarfjordur"
    ]
  },
  {
    "id": 314,
    "name": "Roasso Kumamoto",
    "zh_name": "熊本深红",
    "country": "Japan",
    "aliases": [
      "熊本深红",
      "Roasso Kumamoto"
    ]
  },
  {
    "id": 8009,
    "name": "Al Quwa Al Jawiya",
    "zh_name": "巴格达空军",
    "country": "Iraq",
    "aliases": [
      "巴格达空军",
      "Al Quwa Al Jawiya"
    ]
  },
  {
    "id": 4699,
    "name": "Truro City",
    "zh_name": "特鲁罗",
    "country": "England",
    "aliases": [
      "特鲁罗",
      "Truro City"
    ]
  },
  {
    "id": 4907,
    "name": "Ponferradina",
    "zh_name": "蓬费拉迪纳",
    "country": "Spain",
    "aliases": [
      "蓬费拉迪纳",
      "Ponferradina"
    ]
  },
  {
    "id": 6784,
    "name": "Stenhousemuir",
    "zh_name": "斯滕豪斯缪尔",
    "country": "Scotland",
    "aliases": [
      "斯滕豪斯缪尔",
      "Stenhousemuir",
      "斯坦豪斯摩尔"
    ]
  },
  {
    "id": 318,
    "name": "Ehime FC",
    "zh_name": "爱媛FC",
    "country": "Japan",
    "aliases": [
      "爱媛FC",
      "Ehime FC"
    ]
  },
  {
    "id": 513,
    "name": "Novara",
    "zh_name": "诺瓦拉",
    "country": "Italy",
    "aliases": [
      "诺瓦拉",
      "Novara"
    ]
  },
  {
    "id": 624,
    "name": "Oostende",
    "zh_name": "奥斯坦德",
    "country": "Belgium",
    "aliases": [
      "奥斯坦德",
      "Oostende"
    ]
  },
  {
    "id": 903,
    "name": "Inverness CT",
    "zh_name": "因弗内斯",
    "country": "Scotland",
    "aliases": [
      "因弗内斯",
      "Inverness CT"
    ]
  },
  {
    "id": 1829,
    "name": "Dover",
    "zh_name": "多佛",
    "country": "England",
    "aliases": [
      "多佛",
      "Dover"
    ]
  },
  {
    "id": 2872,
    "name": "Al-Wasl FC",
    "zh_name": "迪拜连接",
    "country": "United-Arab-Emirates",
    "aliases": [
      "迪拜连接",
      "Al-Wasl FC",
      "阿尔瓦斯尔"
    ]
  },
  {
    "id": 4687,
    "name": "Weston-super-Mare",
    "zh_name": "韦斯顿",
    "country": "England",
    "aliases": [
      "韦斯顿",
      "Weston-super-Mare"
    ]
  },
  {
    "id": 5280,
    "name": "UD Logroñés",
    "zh_name": "UD洛格罗涅斯",
    "country": "Spain",
    "aliases": [
      "UD洛格罗涅斯",
      "UD Logroñés"
    ]
  },
  {
    "id": 7129,
    "name": "Kochi United",
    "zh_name": "高知联",
    "country": "Japan",
    "aliases": [
      "高知联",
      "Kochi United"
    ]
  },
  {
    "id": 7758,
    "name": "Wimborne Town",
    "zh_name": "温伯恩",
    "country": "England",
    "aliases": [
      "温伯恩",
      "Wimborne Town"
    ]
  },
  {
    "id": 8659,
    "name": "Dorking Wanderers",
    "zh_name": "多金",
    "country": "England",
    "aliases": [
      "多金",
      "Dorking Wanderers"
    ]
  },
  {
    "id": 239,
    "name": "Academica",
    "zh_name": "科英布拉大学",
    "country": "Portugal",
    "aliases": [
      "科英布拉大学",
      "Academica"
    ]
  },
  {
    "id": 248,
    "name": "Hamilton Academical",
    "zh_name": "汉密尔顿",
    "country": "Scotland",
    "aliases": [
      "汉密尔顿",
      "Hamilton Academical"
    ]
  },
  {
    "id": 519,
    "name": "Carpi",
    "zh_name": "卡尔皮",
    "country": "Italy",
    "aliases": [
      "卡尔皮",
      "Carpi"
    ]
  },
  {
    "id": 805,
    "name": "Kitakyushu",
    "zh_name": "北九州向日葵",
    "country": "Japan",
    "aliases": [
      "北九州向日葵",
      "Kitakyushu"
    ]
  },
  {
    "id": 868,
    "name": "Livorno",
    "zh_name": "利沃诺",
    "country": "Italy",
    "aliases": [
      "利沃诺",
      "Livorno"
    ]
  },
  {
    "id": 1831,
    "name": "Braintree",
    "zh_name": "布伦特里",
    "country": "England",
    "aliases": [
      "布伦特里",
      "Braintree"
    ]
  },
  {
    "id": 2604,
    "name": "Metaloglobus",
    "zh_name": "梅塔洛格洛布斯",
    "country": "Romania",
    "aliases": [
      "梅塔洛格洛布斯",
      "Metaloglobus",
      "米洛特"
    ]
  },
  {
    "id": 2737,
    "name": "Tractor Sazi",
    "zh_name": "大不里士拖拉机",
    "country": "Iran",
    "aliases": [
      "大不里士拖拉机",
      "Tractor Sazi"
    ]
  },
  {
    "id": 4652,
    "name": "Arles",
    "zh_name": "阿尔勒",
    "country": "France",
    "aliases": [
      "阿尔勒",
      "Arles"
    ]
  },
  {
    "id": 7744,
    "name": "Salisbury",
    "zh_name": "索尔兹伯里",
    "country": "England",
    "aliases": [
      "索尔兹伯里",
      "Salisbury"
    ]
  },
  {
    "id": 190,
    "name": "Erzgebirge Aue",
    "zh_name": "奥厄",
    "country": "Germany",
    "aliases": [
      "奥厄",
      "Erzgebirge Aue"
    ]
  },
  {
    "id": 2236,
    "name": "Kagoshima United",
    "zh_name": "鹿儿岛联",
    "country": "Japan",
    "aliases": [
      "鹿儿岛联",
      "Kagoshima United"
    ]
  },
  {
    "id": 2699,
    "name": "Mamelodi Sundowns",
    "zh_name": "马梅洛迪日落",
    "country": "South-Africa",
    "aliases": [
      "马梅洛迪日落",
      "Mamelodi Sundowns",
      "马姆洛迪"
    ]
  },
  {
    "id": 4319,
    "name": "Gainare Tottori",
    "zh_name": "鸟取飞翔",
    "country": "Japan",
    "aliases": [
      "鸟取飞翔",
      "Gainare Tottori"
    ]
  },
  {
    "id": 4324,
    "name": "Sagamihara",
    "zh_name": "SC相模原",
    "country": "Japan",
    "aliases": [
      "SC相模原",
      "Sagamihara"
    ]
  },
  {
    "id": 4678,
    "name": "Billericay Town",
    "zh_name": "比勒里基",
    "country": "England",
    "aliases": [
      "比勒里基",
      "Billericay Town"
    ]
  },
  {
    "id": 4702,
    "name": "Chesham United",
    "zh_name": "切舍姆",
    "country": "England",
    "aliases": [
      "切舍姆",
      "Chesham United"
    ]
  },
  {
    "id": 4725,
    "name": "Amarante",
    "zh_name": "阿马兰特",
    "country": "Portugal",
    "aliases": [
      "阿马兰特",
      "Amarante",
      "阿马兰蒂"
    ]
  },
  {
    "id": 7098,
    "name": "Paju Citizen",
    "zh_name": "坡州前沿",
    "country": "South-Korea",
    "aliases": [
      "坡州前沿",
      "Paju Citizen",
      "坡州市民"
    ]
  },
  {
    "id": 8010,
    "name": "Al Zawra'a",
    "zh_name": "巴格达扎乌拉",
    "country": "Iraq",
    "aliases": [
      "巴格达扎乌拉",
      "Al Zawra'a",
      "扎瓦拉"
    ]
  },
  {
    "id": 9380,
    "name": "Amorebieta",
    "zh_name": "阿莫雷比埃塔",
    "country": "Spain",
    "aliases": [
      "阿莫雷比埃塔",
      "Amorebieta"
    ]
  },
  {
    "id": 9409,
    "name": "Racing Ferrol",
    "zh_name": "费罗尔竞技",
    "country": "Spain",
    "aliases": [
      "费罗尔竞技",
      "Racing Ferrol"
    ]
  },
  {
    "id": 9418,
    "name": "Zamora",
    "zh_name": "萨莫拉",
    "country": "Spain",
    "aliases": [
      "萨莫拉",
      "Zamora"
    ]
  },
  {
    "id": 17115,
    "name": "Wieczysta Kraków",
    "zh_name": "克拉科夫维切斯塔",
    "country": "Poland",
    "aliases": [
      "克拉科夫维切斯塔",
      "Wieczysta Kraków",
      "KS莫摩斯",
      "莫摩斯"
    ]
  },
  {
    "id": 28562,
    "name": "Kerry FC",
    "zh_name": "凯里",
    "country": "Ireland",
    "aliases": [
      "凯里",
      "Kerry FC"
    ]
  },
  {
    "id": 140,
    "name": "Criciuma",
    "zh_name": "克里西乌马",
    "country": "Brazil",
    "aliases": [
      "克里西乌马",
      "Criciuma"
    ]
  },
  {
    "id": 297,
    "name": "FC Gifu",
    "zh_name": "FC岐阜",
    "country": "Japan",
    "aliases": [
      "FC岐阜",
      "FC Gifu"
    ]
  },
  {
    "id": 716,
    "name": "Lugo",
    "zh_name": "卢戈",
    "country": "Spain",
    "aliases": [
      "卢戈",
      "Lugo"
    ]
  },
  {
    "id": 861,
    "name": "Rayo Majadahonda",
    "zh_name": "马哈达翁达",
    "country": "Spain",
    "aliases": [
      "马哈达翁达",
      "Rayo Majadahonda"
    ]
  },
  {
    "id": 1821,
    "name": "Dagenham & Redbridge",
    "zh_name": "达格纳姆",
    "country": "England",
    "aliases": [
      "达格纳姆",
      "Dagenham & Redbridge"
    ]
  },
  {
    "id": 1825,
    "name": "Maidstone Utd",
    "zh_name": "梅德斯通联",
    "country": "England",
    "aliases": [
      "梅德斯通联",
      "Maidstone Utd"
    ]
  },
  {
    "id": 1827,
    "name": "Torquay",
    "zh_name": "托基联",
    "country": "England",
    "aliases": [
      "托基联",
      "Torquay"
    ]
  },
  {
    "id": 2186,
    "name": "SC Kriens",
    "zh_name": "克里恩斯",
    "country": "Switzerland",
    "aliases": [
      "克里恩斯",
      "SC Kriens"
    ]
  },
  {
    "id": 2578,
    "name": "FC Voluntari",
    "zh_name": "沃伦塔里",
    "country": "Romania",
    "aliases": [
      "沃伦塔里",
      "FC Voluntari"
    ]
  },
  {
    "id": 2875,
    "name": "Al Wahda FC",
    "zh_name": "阿尔瓦赫达",
    "country": "United-Arab-Emirates",
    "aliases": [
      "阿尔瓦赫达",
      "Al Wahda FC",
      "阿布扎比联"
    ]
  },
  {
    "id": 4268,
    "name": "Waldhof Mannheim",
    "zh_name": "曼海姆",
    "country": "Germany",
    "aliases": [
      "曼海姆",
      "Waldhof Mannheim"
    ]
  },
  {
    "id": 4318,
    "name": "Fukushima United",
    "zh_name": "福岛联",
    "country": "Japan",
    "aliases": [
      "福岛联",
      "Fukushima United"
    ]
  },
  {
    "id": 4689,
    "name": "Chelmsford City",
    "zh_name": "切尔姆斯福德",
    "country": "England",
    "aliases": [
      "切尔姆斯福德",
      "Chelmsford City"
    ]
  },
  {
    "id": 5281,
    "name": "Unionistas de Salamanca",
    "zh_name": "萨拉曼卡联盟者",
    "country": "Spain",
    "aliases": [
      "萨拉曼卡联盟者",
      "Unionistas de Salamanca"
    ]
  },
  {
    "id": 9010,
    "name": "Worcester City",
    "zh_name": "伍斯特城",
    "country": "England",
    "aliases": [
      "伍斯特城",
      "Worcester City"
    ]
  },
  {
    "id": 9413,
    "name": "Sestao River",
    "zh_name": "塞斯陶河",
    "country": "Spain",
    "aliases": [
      "塞斯陶河",
      "Sestao River"
    ]
  },
  {
    "id": 269,
    "name": "Keflavik",
    "zh_name": "凯夫拉维克",
    "country": "Iceland",
    "aliases": [
      "凯夫拉维克",
      "Keflavik"
    ]
  },
  {
    "id": 300,
    "name": "Kanazawa",
    "zh_name": "金泽",
    "country": "Japan",
    "aliases": [
      "金泽",
      "Kanazawa"
    ]
  },
  {
    "id": 1840,
    "name": "Ebbsfleet United",
    "zh_name": "埃布斯弗利特",
    "country": "England",
    "aliases": [
      "埃布斯弗利特",
      "Ebbsfleet United"
    ]
  },
  {
    "id": 2442,
    "name": "Pusamania Borneo",
    "zh_name": "婆罗洲",
    "country": "Indonesia",
    "aliases": [
      "婆罗洲",
      "Pusamania Borneo"
    ]
  },
  {
    "id": 2733,
    "name": "Esteghlal FC",
    "zh_name": "德黑兰独立",
    "country": "Iran",
    "aliases": [
      "德黑兰独立",
      "Esteghlal FC"
    ]
  },
  {
    "id": 2865,
    "name": "Al Ain",
    "zh_name": "艾因",
    "country": "United-Arab-Emirates",
    "aliases": [
      "艾因",
      "Al Ain",
      "阿尔艾因"
    ]
  },
  {
    "id": 2904,
    "name": "Al-Duhail SC",
    "zh_name": "杜海勒",
    "country": "Qatar",
    "aliases": [
      "杜海勒",
      "Al-Duhail SC"
    ]
  },
  {
    "id": 3487,
    "name": "Nieciecza",
    "zh_name": "涅切查",
    "country": "Poland",
    "aliases": [
      "涅切查",
      "Nieciecza",
      "涅切恰"
    ]
  },
  {
    "id": 4197,
    "name": "Mura",
    "zh_name": "穆拉",
    "country": "Slovenia",
    "aliases": [
      "穆拉",
      "Mura"
    ]
  },
  {
    "id": 4457,
    "name": "Wofoo Tai Po",
    "zh_name": "大埔",
    "country": "Hong-Kong",
    "aliases": [
      "大埔",
      "Wofoo Tai Po"
    ]
  },
  {
    "id": 7076,
    "name": "Gimhae City",
    "zh_name": "金海FC",
    "country": "South-Korea",
    "aliases": [
      "金海FC",
      "Gimhae City",
      "金海市",
      "金海"
    ]
  },
  {
    "id": 7135,
    "name": "Nara Club",
    "zh_name": "奈良俱乐部",
    "country": "Japan",
    "aliases": [
      "奈良俱乐部",
      "Nara Club"
    ]
  },
  {
    "id": 7138,
    "name": "Osaka",
    "zh_name": "大阪FC",
    "country": "Japan",
    "aliases": [
      "大阪FC",
      "Osaka"
    ]
  },
  {
    "id": 7214,
    "name": "Berkhamsted",
    "zh_name": "伯克姆斯特德",
    "country": "England",
    "aliases": [
      "伯克姆斯特德",
      "Berkhamsted"
    ]
  },
  {
    "id": 7257,
    "name": "Uxbridge",
    "zh_name": "阿克斯布里奇",
    "country": "England",
    "aliases": [
      "阿克斯布里奇",
      "Uxbridge"
    ]
  },
  {
    "id": 8653,
    "name": "Gloucester City",
    "zh_name": "格洛斯特城",
    "country": "England",
    "aliases": [
      "格洛斯特城",
      "Gloucester City"
    ]
  },
  {
    "id": 8662,
    "name": "Tonbridge Angels",
    "zh_name": "汤布里奇",
    "country": "England",
    "aliases": [
      "汤布里奇",
      "Tonbridge Angels"
    ]
  },
  {
    "id": 8899,
    "name": "Plymouth Parkway",
    "zh_name": "普利茅斯大道",
    "country": "England",
    "aliases": [
      "普利茅斯大道",
      "Plymouth Parkway"
    ]
  },
  {
    "id": 9390,
    "name": "Ibiza",
    "zh_name": "伊维萨",
    "country": "Spain",
    "aliases": [
      "伊维萨",
      "Ibiza"
    ]
  },
  {
    "id": 9407,
    "name": "Pontevedra",
    "zh_name": "蓬特韦德拉",
    "country": "Spain",
    "aliases": [
      "蓬特韦德拉",
      "Pontevedra"
    ]
  },
  {
    "id": 9408,
    "name": "Portugalete",
    "zh_name": "波图加莱特",
    "country": "Spain",
    "aliases": [
      "波图加莱特",
      "Portugalete"
    ]
  },
  {
    "id": 9586,
    "name": "Real Unión",
    "zh_name": "皇家联邦",
    "country": "Spain",
    "aliases": [
      "皇家联邦",
      "Real Unión"
    ]
  },
  {
    "id": 9742,
    "name": "Antequera",
    "zh_name": "安特克拉",
    "country": "Spain",
    "aliases": [
      "安特克拉",
      "Antequera"
    ]
  },
  {
    "id": 11328,
    "name": "Kerry",
    "zh_name": "凯里FC",
    "country": "Ireland",
    "aliases": [
      "凯里FC",
      "Kerry"
    ]
  },
  {
    "id": 16498,
    "name": "Treaty United",
    "zh_name": "条约联",
    "country": "Ireland",
    "aliases": [
      "条约联",
      "Treaty United"
    ]
  },
  {
    "id": 19746,
    "name": "Nottingham Forest U21",
    "zh_name": "诺丁汉森林 U21",
    "country": "England",
    "aliases": [
      "诺丁汉森林 U21",
      "Nottingham Forest U21"
    ]
  },
  {
    "id": 711,
    "name": "Alcorcon",
    "zh_name": "阿尔科孔",
    "country": "Spain",
    "aliases": [
      "阿尔科孔",
      "Alcorcon"
    ]
  },
  {
    "id": 755,
    "name": "Nautico Recife",
    "zh_name": "累西腓航海",
    "country": "Brazil",
    "aliases": [
      "累西腓航海",
      "Nautico Recife"
    ]
  },
  {
    "id": 756,
    "name": "Thespakusatsu Gunma",
    "zh_name": "群马草津温泉",
    "country": "Japan",
    "aliases": [
      "群马草津温泉",
      "Thespakusatsu Gunma"
    ]
  },
  {
    "id": 1018,
    "name": "NK Slaven Belupo",
    "zh_name": "斯拉文贝卢波",
    "country": "Croatia",
    "aliases": [
      "斯拉文贝卢波",
      "NK Slaven Belupo"
    ]
  },
  {
    "id": 1230,
    "name": "Gemert",
    "zh_name": "格梅尔特",
    "country": "Netherlands",
    "aliases": [
      "格梅尔特",
      "Gemert"
    ]
  },
  {
    "id": 5277,
    "name": "Sant Andreu",
    "zh_name": "圣安德鲁",
    "country": "Spain",
    "aliases": [
      "圣安德鲁",
      "Sant Andreu"
    ]
  },
  {
    "id": 7627,
    "name": "Chertsey Town",
    "zh_name": "切特西",
    "country": "England",
    "aliases": [
      "切特西",
      "Chertsey Town"
    ]
  },
  {
    "id": 7668,
    "name": "Sholing",
    "zh_name": "绍林",
    "country": "England",
    "aliases": [
      "绍林",
      "Sholing"
    ]
  },
  {
    "id": 8147,
    "name": "Chippenham Town",
    "zh_name": "奇本纳姆",
    "country": "England",
    "aliases": [
      "奇本纳姆",
      "Chippenham Town"
    ]
  },
  {
    "id": 24612,
    "name": "Extremadura 1924",
    "zh_name": "埃斯特雷马杜拉1924",
    "country": "Spain",
    "aliases": [
      "埃斯特雷马杜拉1924",
      "Extremadura 1924"
    ]
  },
  {
    "id": 144,
    "name": "Atletico Goianiense",
    "zh_name": "戈亚尼亚竞技",
    "country": "Brazil",
    "aliases": [
      "戈亚尼亚竞技",
      "Atletico Goianiense",
      "巴西竞技"
    ]
  },
  {
    "id": 221,
    "name": "Belenenses",
    "zh_name": "贝伦人",
    "country": "Portugal",
    "aliases": [
      "贝伦人",
      "Belenenses"
    ]
  },
  {
    "id": 315,
    "name": "Tochigi SC",
    "zh_name": "栃木SC",
    "country": "Japan",
    "aliases": [
      "栃木SC",
      "Tochigi SC"
    ]
  },
  {
    "id": 743,
    "name": "Royal Excel Mouscron",
    "zh_name": "穆斯克龙",
    "country": "Belgium",
    "aliases": [
      "穆斯克龙",
      "Royal Excel Mouscron"
    ]
  },
  {
    "id": 1838,
    "name": "Maidenhead",
    "zh_name": "梅登黑德",
    "country": "England",
    "aliases": [
      "梅登黑德",
      "Maidenhead"
    ]
  },
  {
    "id": 4532,
    "name": "Al Hussein",
    "zh_name": "侯赛因",
    "country": "Jordan",
    "aliases": [
      "侯赛因",
      "Al Hussein"
    ]
  },
  {
    "id": 4680,
    "name": "Hampton & Richmond",
    "zh_name": "汉普顿",
    "country": "England",
    "aliases": [
      "汉普顿",
      "Hampton & Richmond"
    ]
  },
  {
    "id": 4685,
    "name": "Slough Town",
    "zh_name": "斯劳",
    "country": "England",
    "aliases": [
      "斯劳",
      "Slough Town"
    ]
  },
  {
    "id": 4696,
    "name": "Leatherhead",
    "zh_name": "莱瑟黑德",
    "country": "England",
    "aliases": [
      "莱瑟黑德",
      "Leatherhead"
    ]
  },
  {
    "id": 4704,
    "name": "Eastbourne Borough",
    "zh_name": "伊斯特本",
    "country": "England",
    "aliases": [
      "伊斯特本",
      "Eastbourne Borough"
    ]
  },
  {
    "id": 4708,
    "name": "St Albans City",
    "zh_name": "圣奥尔本斯",
    "country": "England",
    "aliases": [
      "圣奥尔本斯",
      "St Albans City"
    ]
  },
  {
    "id": 7199,
    "name": "Newcastle United U21",
    "zh_name": "纽卡斯尔联 U21",
    "country": "England",
    "aliases": [
      "纽卡斯尔联 U21",
      "Newcastle United U21"
    ]
  },
  {
    "id": 7644,
    "name": "Halesowen Town",
    "zh_name": "海利索文",
    "country": "England",
    "aliases": [
      "海利索文",
      "Halesowen Town"
    ]
  },
  {
    "id": 7692,
    "name": "Alvechurch",
    "zh_name": "阿尔夫彻奇",
    "country": "England",
    "aliases": [
      "阿尔夫彻奇",
      "Alvechurch"
    ]
  },
  {
    "id": 7715,
    "name": "Farnborough",
    "zh_name": "法恩伯勒",
    "country": "England",
    "aliases": [
      "法恩伯勒",
      "Farnborough"
    ]
  },
  {
    "id": 7723,
    "name": "Horsham",
    "zh_name": "霍舍姆",
    "country": "England",
    "aliases": [
      "霍舍姆",
      "Horsham"
    ]
  },
  {
    "id": 7759,
    "name": "Wingate & Finchley",
    "zh_name": "温盖特芬奇利",
    "country": "England",
    "aliases": [
      "温盖特芬奇利",
      "Wingate & Finchley"
    ]
  },
  {
    "id": 8986,
    "name": "Walton & Hersham",
    "zh_name": "沃尔顿赫舍姆",
    "country": "England",
    "aliases": [
      "沃尔顿赫舍姆",
      "Walton & Hersham"
    ]
  },
  {
    "id": 9171,
    "name": "Yongin City",
    "zh_name": "龙仁FC",
    "country": "South-Korea",
    "aliases": [
      "龙仁FC",
      "Yongin City"
    ]
  },
  {
    "id": 9612,
    "name": "Ourense CF",
    "zh_name": "奥伦塞CF",
    "country": "Spain",
    "aliases": [
      "奥伦塞CF",
      "Ourense CF"
    ]
  },
  {
    "id": 10108,
    "name": "Kuching FA",
    "zh_name": "古晋城",
    "country": "World",
    "aliases": [
      "古晋城",
      "Kuching FA"
    ]
  },
  {
    "id": 11067,
    "name": "Al Talaba",
    "zh_name": "塔拉巴",
    "country": "Iraq",
    "aliases": [
      "塔拉巴",
      "Al Talaba"
    ]
  },
  {
    "id": 271,
    "name": "KR Reykjavik",
    "zh_name": "KR雷克雅未克",
    "country": "Iceland",
    "aliases": [
      "KR雷克雅未克",
      "KR Reykjavik"
    ]
  },
  {
    "id": 304,
    "name": "Matsumoto Yamaga",
    "zh_name": "松本山雅",
    "country": "Japan",
    "aliases": [
      "松本山雅",
      "Matsumoto Yamaga"
    ]
  },
  {
    "id": 309,
    "name": "Renofa Yamaguchi",
    "zh_name": "山口雷法",
    "country": "Japan",
    "aliases": [
      "山口雷法",
      "Renofa Yamaguchi"
    ]
  },
  {
    "id": 317,
    "name": "Kamatamare Sanuki",
    "zh_name": "赞岐釜玉海",
    "country": "Japan",
    "aliases": [
      "赞岐釜玉海",
      "Kamatamare Sanuki"
    ]
  },
  {
    "id": 714,
    "name": "Gimnastic",
    "zh_name": "塔拉戈纳",
    "country": "Spain",
    "aliases": [
      "塔拉戈纳",
      "Gimnastic"
    ]
  },
  {
    "id": 1275,
    "name": "Zwaluwen",
    "zh_name": "兹瓦鲁文",
    "country": "Netherlands",
    "aliases": [
      "兹瓦鲁文",
      "Zwaluwen"
    ]
  },
  {
    "id": 2871,
    "name": "Al-Jazira",
    "zh_name": "阿尔贾兹拉",
    "country": "World",
    "aliases": [
      "阿尔贾兹拉",
      "Al-Jazira"
    ]
  },
  {
    "id": 4323,
    "name": "Parceiro Nagano",
    "zh_name": "AC长野帕塞罗",
    "country": "Japan",
    "aliases": [
      "AC长野帕塞罗",
      "Parceiro Nagano",
      "长野帕塞罗",
      "长野"
    ]
  },
  {
    "id": 5396,
    "name": "Svay Rieng",
    "zh_name": "柴桢",
    "country": "Cambodia",
    "aliases": [
      "柴桢",
      "Svay Rieng"
    ]
  },
  {
    "id": 5635,
    "name": "Concepción",
    "zh_name": "康塞普西翁",
    "country": "Chile",
    "aliases": [
      "康塞普西翁",
      "Concepción"
    ]
  },
  {
    "id": 7191,
    "name": "Brighton U21",
    "zh_name": "布莱顿 U21",
    "country": "England",
    "aliases": [
      "布莱顿 U21",
      "Brighton U21"
    ]
  },
  {
    "id": 7612,
    "name": "AFC Totton",
    "zh_name": "AFC托顿",
    "country": "England",
    "aliases": [
      "AFC托顿",
      "AFC Totton"
    ]
  },
  {
    "id": 7716,
    "name": "Folkestone Invicta",
    "zh_name": "福克斯通",
    "country": "England",
    "aliases": [
      "福克斯通",
      "Folkestone Invicta"
    ]
  },
  {
    "id": 7727,
    "name": "Leiston",
    "zh_name": "莱斯顿",
    "country": "England",
    "aliases": [
      "莱斯顿",
      "Leiston"
    ]
  },
  {
    "id": 7741,
    "name": "Redditch United",
    "zh_name": "雷迪奇",
    "country": "England",
    "aliases": [
      "雷迪奇",
      "Redditch United"
    ]
  },
  {
    "id": 7762,
    "name": "Yate Town",
    "zh_name": "耶特",
    "country": "England",
    "aliases": [
      "耶特",
      "Yate Town"
    ]
  },
  {
    "id": 8660,
    "name": "Hemel Hempstead Town",
    "zh_name": "赫默尔",
    "country": "England",
    "aliases": [
      "赫默尔",
      "Hemel Hempstead Town"
    ]
  },
  {
    "id": 8783,
    "name": "Farnham Town",
    "zh_name": "法纳姆",
    "country": "England",
    "aliases": [
      "法纳姆",
      "Farnham Town"
    ]
  },
  {
    "id": 10954,
    "name": "Qatar U23",
    "zh_name": "卡塔尔23",
    "country": "Qatar",
    "aliases": [
      "卡塔尔23",
      "Qatar U23",
      "卡塔尔U23",
      "卡塔尔国奥",
      "卡塔尔亚",
      "卡塔尔亚运男足"
    ]
  },
  {
    "id": 148,
    "name": "Londrina",
    "zh_name": "隆德里纳",
    "country": "Brazil",
    "aliases": [
      "隆德里纳",
      "Londrina"
    ]
  },
  {
    "id": 1238,
    "name": "RKAV Volendam",
    "zh_name": "福伦丹RKAV",
    "country": "Netherlands",
    "aliases": [
      "福伦丹RKAV",
      "RKAV Volendam"
    ]
  },
  {
    "id": 1274,
    "name": "Sparta Nijkerk",
    "zh_name": "斯巴达尼凯尔克",
    "country": "Netherlands",
    "aliases": [
      "斯巴达尼凯尔克",
      "Sparta Nijkerk"
    ]
  },
  {
    "id": 1620,
    "name": "FC Viktoria Köln",
    "zh_name": "科隆胜利",
    "country": "Germany",
    "aliases": [
      "科隆胜利",
      "FC Viktoria Köln"
    ]
  },
  {
    "id": 3672,
    "name": "Ho Chi Minh",
    "zh_name": "胡志明市",
    "country": "Vietnam",
    "aliases": [
      "胡志明市",
      "Ho Chi Minh"
    ]
  },
  {
    "id": 3920,
    "name": "Purmersteijn",
    "zh_name": "皮尔默斯泰因",
    "country": "Netherlands",
    "aliases": [
      "皮尔默斯泰因",
      "Purmersteijn"
    ]
  },
  {
    "id": 4564,
    "name": "Atyrau",
    "zh_name": "阿特劳",
    "country": "Kazakhstan",
    "aliases": [
      "阿特劳",
      "Atyrau"
    ]
  },
  {
    "id": 4690,
    "name": "Dartford",
    "zh_name": "达特福德",
    "country": "England",
    "aliases": [
      "达特福德",
      "Dartford"
    ]
  },
  {
    "id": 5251,
    "name": "Barakaldo",
    "zh_name": "巴拉卡尔多",
    "country": "Spain",
    "aliases": [
      "巴拉卡尔多",
      "Barakaldo"
    ]
  },
  {
    "id": 5274,
    "name": "Real Jaén",
    "zh_name": "皇家哈恩",
    "country": "Spain",
    "aliases": [
      "皇家哈恩",
      "Real Jaén"
    ]
  },
  {
    "id": 5275,
    "name": "Real Murcia",
    "zh_name": "皇家穆尔西亚",
    "country": "Spain",
    "aliases": [
      "皇家穆尔西亚",
      "Real Murcia"
    ]
  },
  {
    "id": 5278,
    "name": "Teruel",
    "zh_name": "特鲁埃尔",
    "country": "Spain",
    "aliases": [
      "特鲁埃尔",
      "Teruel"
    ]
  },
  {
    "id": 6221,
    "name": "Olympic Charleroi",
    "zh_name": "奥林匹克夏勒罗瓦",
    "country": "Belgium",
    "aliases": [
      "奥林匹克夏勒罗瓦",
      "Olympic Charleroi",
      "沙勒罗瓦奥林匹克"
    ]
  },
  {
    "id": 7117,
    "name": "Biwako Shiga",
    "zh_name": "滋贺湖王",
    "country": "Japan",
    "aliases": [
      "滋贺湖王",
      "Biwako Shiga",
      "琵琶湖滋贺"
    ]
  },
  {
    "id": 7216,
    "name": "Brentwood Town",
    "zh_name": "布伦特里城",
    "country": "England",
    "aliases": [
      "布伦特里城",
      "Brentwood Town"
    ]
  },
  {
    "id": 7226,
    "name": "Frome Town",
    "zh_name": "弗罗姆",
    "country": "England",
    "aliases": [
      "弗罗姆",
      "Frome Town"
    ]
  },
  {
    "id": 7705,
    "name": "Bromsgrove Sporting",
    "zh_name": "布罗姆斯格罗夫",
    "country": "England",
    "aliases": [
      "布罗姆斯格罗夫",
      "Bromsgrove Sporting"
    ]
  },
  {
    "id": 7714,
    "name": "Enfield Town",
    "zh_name": "恩菲尔德",
    "country": "England",
    "aliases": [
      "恩菲尔德",
      "Enfield Town"
    ]
  },
  {
    "id": 7735,
    "name": "Needham Market",
    "zh_name": "尼德姆",
    "country": "England",
    "aliases": [
      "尼德姆",
      "Needham Market"
    ]
  },
  {
    "id": 8654,
    "name": "Kettering Town",
    "zh_name": "凯特林",
    "country": "England",
    "aliases": [
      "凯特林",
      "Kettering Town"
    ]
  },
  {
    "id": 8681,
    "name": "Anstey Nomads",
    "zh_name": "安斯特游牧者",
    "country": "England",
    "aliases": [
      "安斯特游牧者",
      "Anstey Nomads"
    ]
  },
  {
    "id": 8811,
    "name": "Hanworth Villa",
    "zh_name": "汉沃思",
    "country": "England",
    "aliases": [
      "汉沃思",
      "Hanworth Villa"
    ]
  },
  {
    "id": 9384,
    "name": "Cacereño",
    "zh_name": "卡塞雷尼奥",
    "country": "Spain",
    "aliases": [
      "卡塞雷尼奥",
      "Cacereño"
    ]
  },
  {
    "id": 9632,
    "name": "Real Avilés",
    "zh_name": "皇家阿维莱斯",
    "country": "Spain",
    "aliases": [
      "皇家阿维莱斯",
      "Real Avilés"
    ]
  },
  {
    "id": 10137,
    "name": "Nuova Cosenza",
    "zh_name": "新科森扎",
    "country": "Italy",
    "aliases": [
      "新科森扎",
      "Nuova Cosenza"
    ]
  },
  {
    "id": 19034,
    "name": "Leones del Norte",
    "zh_name": "伊瓦拉北方雄狮",
    "country": "Ecuador",
    "aliases": [
      "伊瓦拉北方雄狮",
      "Leones del Norte"
    ]
  },
  {
    "id": 24993,
    "name": "Isenmulang Kalteng",
    "zh_name": "中加里曼丹伊森穆朗",
    "country": "Indonesia",
    "aliases": [
      "中加里曼丹伊森穆朗",
      "Isenmulang Kalteng"
    ]
  },
  {
    "id": 28571,
    "name": "Al Shorta",
    "zh_name": "巴格达警察",
    "country": "Iraq",
    "aliases": [
      "巴格达警察",
      "Al Shorta"
    ]
  },
  {
    "id": 1016,
    "name": "Istra 1961",
    "zh_name": "伊斯特拉1961",
    "country": "Croatia",
    "aliases": [
      "伊斯特拉1961",
      "Istra 1961"
    ]
  },
  {
    "id": 1234,
    "name": "Dovo",
    "zh_name": "多沃",
    "country": "Netherlands",
    "aliases": [
      "多沃",
      "Dovo"
    ]
  },
  {
    "id": 1246,
    "name": "Koninklijke HFC",
    "zh_name": "皇家哈勒姆",
    "country": "Netherlands",
    "aliases": [
      "皇家哈勒姆",
      "Koninklijke HFC"
    ]
  },
  {
    "id": 1249,
    "name": "Spakenburg",
    "zh_name": "斯帕肯堡",
    "country": "Netherlands",
    "aliases": [
      "斯帕肯堡",
      "Spakenburg"
    ]
  },
  {
    "id": 1273,
    "name": "SC Genemuiden",
    "zh_name": "吉内缪登",
    "country": "Netherlands",
    "aliases": [
      "吉内缪登",
      "SC Genemuiden"
    ]
  },
  {
    "id": 1276,
    "name": "Hoek",
    "zh_name": "胡克",
    "country": "Netherlands",
    "aliases": [
      "胡克",
      "Hoek"
    ]
  },
  {
    "id": 2896,
    "name": "Al Ahli Doha",
    "zh_name": "多哈国民",
    "country": "Qatar",
    "aliases": [
      "多哈国民",
      "Al Ahli Doha",
      "多哈阿赫利"
    ]
  },
  {
    "id": 3396,
    "name": "AEL",
    "zh_name": "AEL利马索尔",
    "country": "Cyprus",
    "aliases": [
      "AEL利马索尔",
      "AEL"
    ]
  },
  {
    "id": 3938,
    "name": "UDI '19",
    "zh_name": "乌登UDI19",
    "country": "Netherlands",
    "aliases": [
      "乌登UDI19",
      "UDI '19"
    ]
  },
  {
    "id": 4265,
    "name": "Verl",
    "zh_name": "费尔",
    "country": "Germany",
    "aliases": [
      "费尔",
      "Verl"
    ]
  },
  {
    "id": 4544,
    "name": "Altay",
    "zh_name": "阿尔泰",
    "country": "Kazakhstan",
    "aliases": [
      "阿尔泰",
      "Altay"
    ]
  },
  {
    "id": 4554,
    "name": "Kyzyl-Zhar",
    "zh_name": "克孜勒扎尔",
    "country": "Kazakhstan",
    "aliases": [
      "克孜勒扎尔",
      "Kyzyl-Zhar"
    ]
  },
  {
    "id": 4565,
    "name": "Irtysh",
    "zh_name": "巴甫洛达尔额尔齐斯",
    "country": "Kazakhstan",
    "aliases": [
      "巴甫洛达尔额尔齐斯",
      "Irtysh"
    ]
  },
  {
    "id": 4711,
    "name": "Taunton Town",
    "zh_name": "汤顿",
    "country": "England",
    "aliases": [
      "汤顿",
      "Taunton Town"
    ]
  },
  {
    "id": 5264,
    "name": "Gimnástica Torrelavega",
    "zh_name": "托雷拉韦加体操",
    "country": "Spain",
    "aliases": [
      "托雷拉韦加体操",
      "Gimnástica Torrelavega"
    ]
  },
  {
    "id": 6026,
    "name": "Hillerød",
    "zh_name": "希勒罗德",
    "country": "Denmark",
    "aliases": [
      "希勒罗德",
      "Hillerød"
    ]
  },
  {
    "id": 6269,
    "name": "ROHDA Raalte",
    "zh_name": "ROHDA拉尔特",
    "country": "Netherlands",
    "aliases": [
      "ROHDA拉尔特",
      "ROHDA Raalte"
    ]
  },
  {
    "id": 7628,
    "name": "Chichester City",
    "zh_name": "奇切斯特城",
    "country": "England",
    "aliases": [
      "奇切斯特城",
      "Chichester City"
    ]
  },
  {
    "id": 7645,
    "name": "Hanwell Town",
    "zh_name": "汉威尔",
    "country": "England",
    "aliases": [
      "汉威尔",
      "Hanwell Town"
    ]
  },
  {
    "id": 8870,
    "name": "Malvern Town",
    "zh_name": "莫尔文",
    "country": "England",
    "aliases": [
      "莫尔文",
      "Malvern Town"
    ]
  },
  {
    "id": 9383,
    "name": "Bergantiños",
    "zh_name": "贝尔甘蒂尼奥斯",
    "country": "Spain",
    "aliases": [
      "贝尔甘蒂尼奥斯",
      "Bergantiños"
    ]
  },
  {
    "id": 9605,
    "name": "Arosa",
    "zh_name": "阿罗萨",
    "country": "Spain",
    "aliases": [
      "阿罗萨",
      "Arosa"
    ]
  },
  {
    "id": 9823,
    "name": "Águilas",
    "zh_name": "阿吉拉斯",
    "country": "Spain",
    "aliases": [
      "阿吉拉斯",
      "Águilas"
    ]
  },
  {
    "id": 9827,
    "name": "CD Coria",
    "zh_name": "科里亚",
    "country": "Spain",
    "aliases": [
      "科里亚",
      "CD Coria"
    ]
  },
  {
    "id": 9879,
    "name": "Barbastro",
    "zh_name": "巴尔巴斯特罗",
    "country": "Spain",
    "aliases": [
      "巴尔巴斯特罗",
      "Barbastro"
    ]
  },
  {
    "id": 9891,
    "name": "Utebo",
    "zh_name": "乌特博",
    "country": "Spain",
    "aliases": [
      "乌特博",
      "Utebo"
    ]
  },
  {
    "id": 15516,
    "name": "ATK Mohun Bagan",
    "zh_name": "莫亨巴根",
    "country": "India",
    "aliases": [
      "莫亨巴根",
      "ATK Mohun Bagan"
    ]
  },
  {
    "id": 16229,
    "name": "Rana",
    "zh_name": "拉纳",
    "country": "Norway",
    "aliases": [
      "拉纳",
      "Rana"
    ]
  },
  {
    "id": 21010,
    "name": "Ulytau",
    "zh_name": "乌勒套",
    "country": "Kazakhstan",
    "aliases": [
      "乌勒套",
      "Ulytau"
    ]
  },
  {
    "id": 22136,
    "name": "Reddis",
    "zh_name": "雷迪斯",
    "country": "Spain",
    "aliases": [
      "雷迪斯",
      "Reddis"
    ]
  },
  {
    "id": 26357,
    "name": "Al Ula",
    "zh_name": "阿尔乌拉",
    "country": "Saudi-Arabia",
    "aliases": [
      "阿尔乌拉",
      "Al Ula"
    ]
  },
  {
    "id": 28223,
    "name": "Ghaz Al Shamal",
    "zh_name": "北方天然气",
    "country": "Iraq",
    "aliases": [
      "北方天然气",
      "Ghaz Al Shamal"
    ]
  },
  {
    "id": 187,
    "name": "MSV Duisburg",
    "zh_name": "杜伊斯堡",
    "country": "Germany",
    "aliases": [
      "杜伊斯堡",
      "MSV Duisburg"
    ]
  },
  {
    "id": 1017,
    "name": "NK Lokomotiva Zagreb",
    "zh_name": "萨格勒布火车头",
    "country": "Croatia",
    "aliases": [
      "萨格勒布火车头",
      "NK Lokomotiva Zagreb"
    ]
  },
  {
    "id": 1019,
    "name": "Rudes",
    "zh_name": "鲁德什",
    "country": "Croatia",
    "aliases": [
      "鲁德什",
      "Rudes"
    ]
  },
  {
    "id": 1242,
    "name": "Kozakken Boys",
    "zh_name": "科扎肯男孩",
    "country": "Netherlands",
    "aliases": [
      "科扎肯男孩",
      "Kozakken Boys"
    ]
  },
  {
    "id": 1317,
    "name": "SG Sonnenhof Grossaspach",
    "zh_name": "阿斯帕赫",
    "country": "Germany",
    "aliases": [
      "阿斯帕赫",
      "SG Sonnenhof Grossaspach"
    ]
  },
  {
    "id": 2235,
    "name": "FC Ryukyu",
    "zh_name": "FC琉球",
    "country": "Japan",
    "aliases": [
      "FC琉球",
      "FC Ryukyu",
      "琉球FC",
      "琉球"
    ]
  },
  {
    "id": 2269,
    "name": "Anorthosis",
    "zh_name": "阿诺索西斯",
    "country": "Cyprus",
    "aliases": [
      "阿诺索西斯",
      "Anorthosis"
    ]
  },
  {
    "id": 2771,
    "name": "Chiangrai United",
    "zh_name": "清莱联",
    "country": "Thailand",
    "aliases": [
      "清莱联",
      "Chiangrai United"
    ]
  },
  {
    "id": 2874,
    "name": "Sharjah FC",
    "zh_name": "沙迦",
    "country": "United-Arab-Emirates",
    "aliases": [
      "沙迦",
      "Sharjah FC"
    ]
  },
  {
    "id": 2897,
    "name": "Al-Rayyan SC",
    "zh_name": "赖扬",
    "country": "Qatar",
    "aliases": [
      "赖扬",
      "Al-Rayyan SC"
    ]
  },
  {
    "id": 2916,
    "name": "Al Shamal",
    "zh_name": "阿尔沙马尔",
    "country": "Qatar",
    "aliases": [
      "阿尔沙马尔",
      "Al Shamal"
    ]
  },
  {
    "id": 3475,
    "name": "Goa",
    "zh_name": "果阿",
    "country": "India",
    "aliases": [
      "果阿",
      "Goa",
      "果阿FC"
    ]
  },
  {
    "id": 3930,
    "name": "Kloetinge",
    "zh_name": "克洛廷格",
    "country": "Netherlands",
    "aliases": [
      "克洛廷格",
      "Kloetinge"
    ]
  },
  {
    "id": 4235,
    "name": "PSIM Yogyakarta",
    "zh_name": "日惹",
    "country": "Indonesia",
    "aliases": [
      "日惹",
      "PSIM Yogyakarta"
    ]
  },
  {
    "id": 4552,
    "name": "Kaspiy",
    "zh_name": "卡斯比阿克套",
    "country": "Kazakhstan",
    "aliases": [
      "卡斯比阿克套",
      "Kaspiy"
    ]
  },
  {
    "id": 4558,
    "name": "Okzhetpes",
    "zh_name": "奥克热特佩斯",
    "country": "Kazakhstan",
    "aliases": [
      "奥克热特佩斯",
      "Okzhetpes"
    ]
  },
  {
    "id": 5056,
    "name": "Niki Volos",
    "zh_name": "沃洛斯尼基",
    "country": "Greece",
    "aliases": [
      "沃洛斯尼基",
      "Niki Volos"
    ]
  },
  {
    "id": 5394,
    "name": "Phnom Penh Crown",
    "zh_name": "金边皇冠",
    "country": "Cambodia",
    "aliases": [
      "金边皇冠",
      "Phnom Penh Crown"
    ]
  },
  {
    "id": 7194,
    "name": "Fulham U21",
    "zh_name": "富勒姆 U21",
    "country": "England",
    "aliases": [
      "富勒姆 U21",
      "Fulham U21"
    ]
  },
  {
    "id": 7197,
    "name": "Manchester City U21",
    "zh_name": "曼城 U21",
    "country": "England",
    "aliases": [
      "曼城 U21",
      "Manchester City U21"
    ]
  },
  {
    "id": 7203,
    "name": "West Ham United U21",
    "zh_name": "西汉姆联 U21",
    "country": "England",
    "aliases": [
      "西汉姆联 U21",
      "West Ham United U21"
    ]
  },
  {
    "id": 7217,
    "name": "Burgess Hill Town",
    "zh_name": "伯吉斯山",
    "country": "England",
    "aliases": [
      "伯吉斯山",
      "Burgess Hill Town"
    ]
  },
  {
    "id": 7615,
    "name": "Basingstoke Town",
    "zh_name": "贝辛斯托克",
    "country": "England",
    "aliases": [
      "贝辛斯托克",
      "Basingstoke Town"
    ]
  },
  {
    "id": 7619,
    "name": "Bracknell Town",
    "zh_name": "布拉克内尔",
    "country": "England",
    "aliases": [
      "布拉克内尔",
      "Bracknell Town"
    ]
  },
  {
    "id": 7717,
    "name": "Gosport Borough",
    "zh_name": "戈斯波特",
    "country": "England",
    "aliases": [
      "戈斯波特",
      "Gosport Borough"
    ]
  },
  {
    "id": 8737,
    "name": "Chatham Town",
    "zh_name": "查塔姆",
    "country": "England",
    "aliases": [
      "查塔姆",
      "Chatham Town"
    ]
  },
  {
    "id": 9617,
    "name": "UD Ourense",
    "zh_name": "UD奥伦塞",
    "country": "Spain",
    "aliases": [
      "UD奥伦塞",
      "UD Ourense"
    ]
  },
  {
    "id": 9627,
    "name": "Llanera",
    "zh_name": "利亚内拉",
    "country": "Spain",
    "aliases": [
      "利亚内拉",
      "Llanera"
    ]
  },
  {
    "id": 9868,
    "name": "Náxara",
    "zh_name": "纳哈拉",
    "country": "Spain",
    "aliases": [
      "纳哈拉",
      "Náxara"
    ]
  },
  {
    "id": 9886,
    "name": "Cuarte",
    "zh_name": "夸尔特",
    "country": "Spain",
    "aliases": [
      "夸尔特",
      "Cuarte"
    ]
  },
  {
    "id": 10134,
    "name": "Persija",
    "zh_name": "佩斯查雅加达",
    "country": "Indonesia",
    "aliases": [
      "佩斯查雅加达",
      "Persija"
    ]
  },
  {
    "id": 10140,
    "name": "Mérida AD",
    "zh_name": "梅里达AD",
    "country": "Spain",
    "aliases": [
      "梅里达AD",
      "Mérida AD"
    ]
  },
  {
    "id": 11074,
    "name": "Naft Maysan",
    "zh_name": "米桑石油",
    "country": "Iraq",
    "aliases": [
      "米桑石油",
      "Naft Maysan"
    ]
  },
  {
    "id": 15547,
    "name": "Zakho",
    "zh_name": "扎胡",
    "country": "Iraq",
    "aliases": [
      "扎胡",
      "Zakho"
    ]
  },
  {
    "id": 16611,
    "name": "Zhenys",
    "zh_name": "热尼斯",
    "country": "Kazakhstan",
    "aliases": [
      "热尼斯",
      "Zhenys"
    ]
  },
  {
    "id": 17129,
    "name": "Excelsior Maassluis",
    "zh_name": "马斯路易斯精英",
    "country": "Netherlands",
    "aliases": [
      "马斯路易斯精英",
      "Excelsior Maassluis"
    ]
  },
  {
    "id": 19739,
    "name": "TOGB",
    "zh_name": "贝尔克尔TOGB",
    "country": "Netherlands",
    "aliases": [
      "贝尔克尔TOGB",
      "TOGB"
    ]
  },
  {
    "id": 20464,
    "name": "Karbala",
    "zh_name": "卡尔巴拉",
    "country": "Iraq",
    "aliases": [
      "卡尔巴拉",
      "Karbala"
    ]
  },
  {
    "id": 26645,
    "name": "Garudayaksa",
    "zh_name": "加鲁达亚克萨",
    "country": "Indonesia",
    "aliases": [
      "加鲁达亚克萨",
      "Garudayaksa"
    ]
  },
  {
    "id": 146,
    "name": "CRB",
    "zh_name": "巴西雷加塔斯",
    "country": "Brazil",
    "aliases": [
      "巴西雷加塔斯",
      "CRB"
    ]
  },
  {
    "id": 403,
    "name": "Esbjerg",
    "zh_name": "埃斯比约",
    "country": "Denmark",
    "aliases": [
      "埃斯比约",
      "Esbjerg"
    ]
  },
  {
    "id": 625,
    "name": "Lyngby",
    "zh_name": "灵比",
    "country": "Denmark",
    "aliases": [
      "灵比",
      "Lyngby",
      "林比"
    ]
  },
  {
    "id": 1068,
    "name": "HNK Gorica",
    "zh_name": "戈里察",
    "country": "Croatia",
    "aliases": [
      "戈里察",
      "HNK Gorica"
    ]
  },
  {
    "id": 1235,
    "name": "Eemdijk",
    "zh_name": "埃姆戴克",
    "country": "Netherlands",
    "aliases": [
      "埃姆戴克",
      "Eemdijk"
    ]
  },
  {
    "id": 1236,
    "name": "Groene Ster",
    "zh_name": "格鲁内斯特",
    "country": "Netherlands",
    "aliases": [
      "格鲁内斯特",
      "Groene Ster"
    ]
  },
  {
    "id": 1247,
    "name": "Noordwijk",
    "zh_name": "诺德韦克",
    "country": "Netherlands",
    "aliases": [
      "诺德韦克",
      "Noordwijk"
    ]
  },
  {
    "id": 1252,
    "name": "AFC Amsterdam",
    "zh_name": "阿姆斯特丹AFC",
    "country": "Netherlands",
    "aliases": [
      "阿姆斯特丹AFC",
      "AFC Amsterdam"
    ]
  },
  {
    "id": 1261,
    "name": "GVVV Veenendaal",
    "zh_name": "GVVV费嫩达尔",
    "country": "Netherlands",
    "aliases": [
      "GVVV费嫩达尔",
      "GVVV Veenendaal"
    ]
  },
  {
    "id": 1277,
    "name": "De Treffers",
    "zh_name": "德特雷弗斯",
    "country": "Netherlands",
    "aliases": [
      "德特雷弗斯",
      "De Treffers"
    ]
  },
  {
    "id": 1282,
    "name": "Achilles Veen",
    "zh_name": "芬恩阿喀琉斯",
    "country": "Netherlands",
    "aliases": [
      "芬恩阿喀琉斯",
      "Achilles Veen"
    ]
  },
  {
    "id": 1318,
    "name": "SV Meppen",
    "zh_name": "梅彭",
    "country": "Germany",
    "aliases": [
      "梅彭",
      "SV Meppen"
    ]
  },
  {
    "id": 2438,
    "name": "Arema FC",
    "zh_name": "阿雷马",
    "country": "Indonesia",
    "aliases": [
      "阿雷马",
      "Arema FC"
    ]
  },
  {
    "id": 2446,
    "name": "Persebaya Surabaya",
    "zh_name": "泗水",
    "country": "Indonesia",
    "aliases": [
      "泗水",
      "Persebaya Surabaya"
    ]
  },
  {
    "id": 2526,
    "name": "Selangor",
    "zh_name": "雪兰莪",
    "country": "Malaysia",
    "aliases": [
      "雪兰莪",
      "Selangor"
    ]
  },
  {
    "id": 2797,
    "name": "Rayong FC",
    "zh_name": "罗勇",
    "country": "Thailand",
    "aliases": [
      "罗勇",
      "Rayong FC"
    ]
  },
  {
    "id": 2950,
    "name": "Al-Adalah",
    "zh_name": "阿达拉",
    "country": "Saudi-Arabia",
    "aliases": [
      "阿达拉",
      "Al-Adalah"
    ]
  },
  {
    "id": 3681,
    "name": "Viettel",
    "zh_name": "越南电信",
    "country": "Vietnam",
    "aliases": [
      "越南电信",
      "Viettel"
    ]
  },
  {
    "id": 3882,
    "name": "PSS Sleman",
    "zh_name": "斯莱曼",
    "country": "Indonesia",
    "aliases": [
      "斯莱曼",
      "PSS Sleman"
    ]
  },
  {
    "id": 3904,
    "name": "Sportlust '46",
    "zh_name": "武尔登斯波尔特卢斯特46",
    "country": "Netherlands",
    "aliases": [
      "武尔登斯波尔特卢斯特46",
      "Sportlust '46"
    ]
  },
  {
    "id": 4241,
    "name": "Persik Kediri",
    "zh_name": "佩斯克谏义里",
    "country": "Indonesia",
    "aliases": [
      "佩斯克谏义里",
      "Persik Kediri"
    ]
  },
  {
    "id": 4259,
    "name": "Alemannia Aachen",
    "zh_name": "亚琛",
    "country": "Germany",
    "aliases": [
      "亚琛",
      "Alemannia Aachen"
    ]
  },
  {
    "id": 4682,
    "name": "Hitchin Town",
    "zh_name": "希钦",
    "country": "England",
    "aliases": [
      "希钦",
      "Hitchin Town"
    ]
  },
  {
    "id": 4710,
    "name": "Stourbridge",
    "zh_name": "斯陶尔布里奇",
    "country": "England",
    "aliases": [
      "斯陶尔布里奇",
      "Stourbridge"
    ]
  },
  {
    "id": 4715,
    "name": "Excelsior Virton",
    "zh_name": "维尔通",
    "country": "Belgium",
    "aliases": [
      "维尔通",
      "Excelsior Virton"
    ]
  },
  {
    "id": 5263,
    "name": "Gernika",
    "zh_name": "格尔尼卡",
    "country": "Spain",
    "aliases": [
      "格尔尼卡",
      "Gernika"
    ]
  },
  {
    "id": 5279,
    "name": "Tudelano",
    "zh_name": "图德拉诺",
    "country": "Spain",
    "aliases": [
      "图德拉诺",
      "Tudelano"
    ]
  },
  {
    "id": 5931,
    "name": "Sporting Hasselt",
    "zh_name": "哈瑟尔特",
    "country": "Belgium",
    "aliases": [
      "哈瑟尔特",
      "Sporting Hasselt"
    ]
  },
  {
    "id": 7207,
    "name": "Aveley",
    "zh_name": "埃维利",
    "country": "England",
    "aliases": [
      "埃维利",
      "Aveley"
    ]
  },
  {
    "id": 7622,
    "name": "Bury Town",
    "zh_name": "贝里镇",
    "country": "England",
    "aliases": [
      "贝里镇",
      "Bury Town"
    ]
  },
  {
    "id": 7665,
    "name": "Ramsgate",
    "zh_name": "拉姆斯盖特",
    "country": "England",
    "aliases": [
      "拉姆斯盖特",
      "Ramsgate"
    ]
  },
  {
    "id": 7737,
    "name": "Peterborough Sports",
    "zh_name": "彼得伯勒体育",
    "country": "England",
    "aliases": [
      "彼得伯勒体育",
      "Peterborough Sports"
    ]
  },
  {
    "id": 8149,
    "name": "Dulwich Hamlet",
    "zh_name": "杜尔维奇",
    "country": "England",
    "aliases": [
      "杜尔维奇",
      "Dulwich Hamlet"
    ]
  },
  {
    "id": 8656,
    "name": "Leamington",
    "zh_name": "利明顿",
    "country": "England",
    "aliases": [
      "利明顿",
      "Leamington"
    ]
  },
  {
    "id": 8657,
    "name": "Bath City",
    "zh_name": "巴斯城",
    "country": "England",
    "aliases": [
      "巴斯城",
      "Bath City"
    ]
  },
  {
    "id": 8664,
    "name": "Welling United",
    "zh_name": "威灵",
    "country": "England",
    "aliases": [
      "威灵",
      "Welling United"
    ]
  },
  {
    "id": 9342,
    "name": "Havelse",
    "zh_name": "哈费尔泽",
    "country": "Germany",
    "aliases": [
      "哈费尔泽",
      "Havelse"
    ]
  },
  {
    "id": 9597,
    "name": "Algeciras",
    "zh_name": "阿尔赫西拉斯",
    "country": "Spain",
    "aliases": [
      "阿尔赫西拉斯",
      "Algeciras"
    ]
  },
  {
    "id": 9681,
    "name": "Terrassa",
    "zh_name": "特拉萨",
    "country": "Spain",
    "aliases": [
      "特拉萨",
      "Terrassa"
    ]
  },
  {
    "id": 9885,
    "name": "Calamocha",
    "zh_name": "卡拉莫查",
    "country": "Spain",
    "aliases": [
      "卡拉莫查",
      "Calamocha"
    ]
  },
  {
    "id": 10138,
    "name": "SS Monopoli",
    "zh_name": "莫诺波利",
    "country": "Italy",
    "aliases": [
      "莫诺波利",
      "SS Monopoli"
    ]
  },
  {
    "id": 10503,
    "name": "Al Anwar",
    "zh_name": "安瓦尔",
    "country": "Saudi-Arabia",
    "aliases": [
      "安瓦尔",
      "Al Anwar"
    ]
  },
  {
    "id": 11065,
    "name": "Al Minaa Basra",
    "zh_name": "巴士拉港",
    "country": "Iraq",
    "aliases": [
      "巴士拉港",
      "Al Minaa Basra"
    ]
  },
  {
    "id": 11132,
    "name": "Persijap",
    "zh_name": "佩斯查普",
    "country": "Indonesia",
    "aliases": [
      "佩斯查普",
      "Persijap"
    ]
  },
  {
    "id": 12867,
    "name": "Stuttgart II",
    "zh_name": "斯图加特B队",
    "country": "Germany",
    "aliases": [
      "斯图加特B队",
      "Stuttgart II"
    ]
  },
  {
    "id": 14235,
    "name": "Hoogeveen",
    "zh_name": "霍赫芬",
    "country": "Netherlands",
    "aliases": [
      "霍赫芬",
      "Hoogeveen"
    ]
  },
  {
    "id": 14430,
    "name": "Leeds United U21",
    "zh_name": "利兹联 U21",
    "country": "England",
    "aliases": [
      "利兹联 U21",
      "Leeds United U21"
    ]
  },
  {
    "id": 15359,
    "name": "Juventud Torremolinos",
    "zh_name": "托雷莫利诺斯",
    "country": "Spain",
    "aliases": [
      "托雷莫利诺斯",
      "Juventud Torremolinos"
    ]
  },
  {
    "id": 18395,
    "name": "Sisaket United",
    "zh_name": "四色菊联",
    "country": "Thailand",
    "aliases": [
      "四色菊联",
      "Sisaket United"
    ]
  },
  {
    "id": 20463,
    "name": "Duhok",
    "zh_name": "杜胡克",
    "country": "Iraq",
    "aliases": [
      "杜胡克",
      "Duhok"
    ]
  },
  {
    "id": 25063,
    "name": "Al-Karma",
    "zh_name": "安巴尔卡尔马",
    "country": "Iraq",
    "aliases": [
      "安巴尔卡尔马",
      "Al-Karma"
    ]
  },
  {
    "id": 402,
    "name": "Aalborg",
    "zh_name": "奥尔堡",
    "country": "Denmark",
    "aliases": [
      "奥尔堡",
      "Aalborg"
    ]
  },
  {
    "id": 1223,
    "name": "Operario-PR",
    "zh_name": "铁路工人",
    "country": "Brazil",
    "aliases": [
      "铁路工人",
      "Operario-PR",
      "奥佩拉里奥"
    ]
  },
  {
    "id": 1251,
    "name": "Vvsb",
    "zh_name": "诺德韦克豪特VVSB",
    "country": "Netherlands",
    "aliases": [
      "诺德韦克豪特VVSB",
      "Vvsb"
    ]
  },
  {
    "id": 1257,
    "name": "FC Lisse",
    "zh_name": "利瑟",
    "country": "Netherlands",
    "aliases": [
      "利瑟",
      "FC Lisse"
    ]
  },
  {
    "id": 1271,
    "name": "Barendrecht",
    "zh_name": "巴伦德雷赫特",
    "country": "Netherlands",
    "aliases": [
      "巴伦德雷赫特",
      "Barendrecht"
    ]
  },
  {
    "id": 1272,
    "name": "Quick Boys",
    "zh_name": "快速男孩",
    "country": "Netherlands",
    "aliases": [
      "快速男孩",
      "Quick Boys"
    ]
  },
  {
    "id": 1280,
    "name": "Ijsselmeervogels",
    "zh_name": "艾瑟尔梅尔鸟",
    "country": "Netherlands",
    "aliases": [
      "艾瑟尔梅尔鸟",
      "Ijsselmeervogels"
    ]
  },
  {
    "id": 1326,
    "name": "Fortuna Köln",
    "zh_name": "福图纳科隆",
    "country": "Germany",
    "aliases": [
      "福图纳科隆",
      "Fortuna Köln"
    ]
  },
  {
    "id": 1843,
    "name": "Havant & Wville",
    "zh_name": "哈万特",
    "country": "England",
    "aliases": [
      "哈万特",
      "Havant & Wville"
    ]
  },
  {
    "id": 2441,
    "name": "PSM Makassar",
    "zh_name": "望加锡",
    "country": "Indonesia",
    "aliases": [
      "望加锡",
      "PSM Makassar"
    ]
  },
  {
    "id": 2444,
    "name": "Persepam Madura Utd",
    "zh_name": "马都拉联",
    "country": "Indonesia",
    "aliases": [
      "马都拉联",
      "Persepam Madura Utd"
    ]
  },
  {
    "id": 2448,
    "name": "Bali United",
    "zh_name": "巴厘联",
    "country": "Indonesia",
    "aliases": [
      "巴厘联",
      "Bali United"
    ]
  },
  {
    "id": 2935,
    "name": "Al-Raed",
    "zh_name": "布赖代先锋",
    "country": "Saudi-Arabia",
    "aliases": [
      "布赖代先锋",
      "Al-Raed"
    ]
  },
  {
    "id": 2937,
    "name": "Al Wehda Club",
    "zh_name": "麦加统一",
    "country": "Saudi-Arabia",
    "aliases": [
      "麦加统一",
      "Al Wehda Club"
    ]
  },
  {
    "id": 2948,
    "name": "Hajer",
    "zh_name": "哈杰尔",
    "country": "Saudi-Arabia",
    "aliases": [
      "哈杰尔",
      "Hajer"
    ]
  },
  {
    "id": 2958,
    "name": "Al Jabalain",
    "zh_name": "贾巴莱因",
    "country": "Saudi-Arabia",
    "aliases": [
      "贾巴莱因",
      "Al Jabalain"
    ]
  },
  {
    "id": 2966,
    "name": "Al Bukayriyah",
    "zh_name": "布凯里耶",
    "country": "Saudi-Arabia",
    "aliases": [
      "布凯里耶",
      "Al Bukayriyah"
    ]
  },
  {
    "id": 3674,
    "name": "Nam Dinh",
    "zh_name": "南定",
    "country": "Vietnam",
    "aliases": [
      "南定",
      "Nam Dinh"
    ]
  },
  {
    "id": 4244,
    "name": "Persita",
    "zh_name": "佩斯塔坦格朗",
    "country": "Indonesia",
    "aliases": [
      "佩斯塔坦格朗",
      "Persita"
    ]
  },
  {
    "id": 4713,
    "name": "Whitehawk",
    "zh_name": "怀特霍克",
    "country": "England",
    "aliases": [
      "怀特霍克",
      "Whitehawk"
    ]
  },
  {
    "id": 5261,
    "name": "Ebro",
    "zh_name": "埃布罗",
    "country": "Spain",
    "aliases": [
      "埃布罗",
      "Ebro"
    ]
  },
  {
    "id": 6263,
    "name": "Excelsior '31",
    "zh_name": "里森精英31",
    "country": "Netherlands",
    "aliases": [
      "里森精英31",
      "Excelsior '31"
    ]
  },
  {
    "id": 7001,
    "name": "Kjelsås",
    "zh_name": "凯尔萨斯",
    "country": "Norway",
    "aliases": [
      "凯尔萨斯",
      "Kjelsås"
    ]
  },
  {
    "id": 7262,
    "name": "Whyteleafe",
    "zh_name": "怀特利夫",
    "country": "England",
    "aliases": [
      "怀特利夫",
      "Whyteleafe"
    ]
  },
  {
    "id": 7640,
    "name": "Evesham United",
    "zh_name": "埃夫舍姆联",
    "country": "England",
    "aliases": [
      "埃夫舍姆联",
      "Evesham United"
    ]
  },
  {
    "id": 7676,
    "name": "Three Bridges",
    "zh_name": "三桥",
    "country": "England",
    "aliases": [
      "三桥",
      "Three Bridges"
    ]
  },
  {
    "id": 7696,
    "name": "Banbury United",
    "zh_name": "班伯里联",
    "country": "England",
    "aliases": [
      "班伯里联",
      "Banbury United"
    ]
  },
  {
    "id": 7728,
    "name": "Lewes",
    "zh_name": "刘易斯",
    "country": "England",
    "aliases": [
      "刘易斯",
      "Lewes"
    ]
  },
  {
    "id": 7738,
    "name": "Poole Town",
    "zh_name": "普尔",
    "country": "England",
    "aliases": [
      "普尔",
      "Poole Town"
    ]
  },
  {
    "id": 7750,
    "name": "Stratford Town",
    "zh_name": "斯特拉特福",
    "country": "England",
    "aliases": [
      "斯特拉特福",
      "Stratford Town"
    ]
  },
  {
    "id": 7865,
    "name": "São Bernardo",
    "zh_name": "圣贝尔纳多",
    "country": "Brazil",
    "aliases": [
      "圣贝尔纳多",
      "São Bernardo"
    ]
  },
  {
    "id": 8846,
    "name": "Leighton Town",
    "zh_name": "莱顿",
    "country": "England",
    "aliases": [
      "莱顿",
      "Leighton Town"
    ]
  },
  {
    "id": 8904,
    "name": "Racing Club Warwick",
    "zh_name": "华威",
    "country": "England",
    "aliases": [
      "华威",
      "Racing Club Warwick"
    ]
  },
  {
    "id": 8950,
    "name": "Stanway Rovers",
    "zh_name": "斯坦威流浪者",
    "country": "England",
    "aliases": [
      "斯坦威流浪者",
      "Stanway Rovers"
    ]
  },
  {
    "id": 9364,
    "name": "Hoffenheim II",
    "zh_name": "霍芬海姆B队",
    "country": "Germany",
    "aliases": [
      "霍芬海姆B队",
      "Hoffenheim II"
    ]
  },
  {
    "id": 9385,
    "name": "Coruxo",
    "zh_name": "科鲁肖",
    "country": "Spain",
    "aliases": [
      "科鲁肖",
      "Coruxo"
    ]
  },
  {
    "id": 9403,
    "name": "Olot",
    "zh_name": "奥洛特",
    "country": "Spain",
    "aliases": [
      "奥洛特",
      "Olot"
    ]
  },
  {
    "id": 9570,
    "name": "Atlético Madrid II",
    "zh_name": "马德里竞技B队",
    "country": "Spain",
    "aliases": [
      "马德里竞技B队",
      "Atlético Madrid II"
    ]
  },
  {
    "id": 9575,
    "name": "Real Madrid II",
    "zh_name": "皇家马德里B队",
    "country": "Spain",
    "aliases": [
      "皇家马德里B队",
      "Real Madrid II"
    ]
  },
  {
    "id": 9578,
    "name": "Arenas Getxo",
    "zh_name": "格乔阿雷纳斯",
    "country": "Spain",
    "aliases": [
      "格乔阿雷纳斯",
      "Arenas Getxo"
    ]
  },
  {
    "id": 9579,
    "name": "Athletic Club II",
    "zh_name": "毕尔巴鄂B队",
    "country": "Spain",
    "aliases": [
      "毕尔巴鄂B队",
      "Athletic Club II"
    ]
  },
  {
    "id": 9749,
    "name": "Mancha Real",
    "zh_name": "曼查雷亚尔",
    "country": "Spain",
    "aliases": [
      "曼查雷亚尔",
      "Mancha Real"
    ]
  },
  {
    "id": 10088,
    "name": "Uthai Thani",
    "zh_name": "乌泰他尼",
    "country": "Thailand",
    "aliases": [
      "乌泰他尼",
      "Uthai Thani"
    ]
  },
  {
    "id": 10524,
    "name": "Al Zulfi",
    "zh_name": "祖尔菲",
    "country": "Saudi-Arabia",
    "aliases": [
      "祖尔菲",
      "Al Zulfi"
    ]
  },
  {
    "id": 11064,
    "name": "Al Kahrabaa",
    "zh_name": "卡赫拉巴",
    "country": "Iraq",
    "aliases": [
      "卡赫拉巴",
      "Al Kahrabaa"
    ]
  },
  {
    "id": 11070,
    "name": "Erbil",
    "zh_name": "埃尔比勒",
    "country": "Iraq",
    "aliases": [
      "埃尔比勒",
      "Erbil"
    ]
  },
  {
    "id": 15339,
    "name": "Cayón",
    "zh_name": "卡永",
    "country": "Spain",
    "aliases": [
      "卡永",
      "Cayón"
    ]
  },
  {
    "id": 17902,
    "name": "Dewa United",
    "zh_name": "德瓦联",
    "country": "Indonesia",
    "aliases": [
      "德瓦联",
      "Dewa United"
    ]
  },
  {
    "id": 19266,
    "name": "Roosendaal",
    "zh_name": "罗森达尔",
    "country": "Netherlands",
    "aliases": [
      "罗森达尔",
      "Roosendaal"
    ]
  },
  {
    "id": 20094,
    "name": "Ipswich Town U21",
    "zh_name": "伊普斯维奇U21",
    "country": "England",
    "aliases": [
      "伊普斯维奇U21",
      "Ipswich Town U21"
    ]
  },
  {
    "id": 21712,
    "name": "Real Bedford",
    "zh_name": "皇家贝德福德",
    "country": "England",
    "aliases": [
      "皇家贝德福德",
      "Real Bedford"
    ]
  },
  {
    "id": 21905,
    "name": "Chiclana",
    "zh_name": "奇克拉纳",
    "country": "Spain",
    "aliases": [
      "奇克拉纳",
      "Chiclana"
    ]
  },
  {
    "id": 22409,
    "name": "Malut United",
    "zh_name": "北马鲁古联",
    "country": "Indonesia",
    "aliases": [
      "北马鲁古联",
      "Malut United"
    ]
  },
  {
    "id": 24634,
    "name": "Poortugaal",
    "zh_name": "波图加尔",
    "country": "Netherlands",
    "aliases": [
      "波图加尔",
      "Poortugaal"
    ]
  },
  {
    "id": 268,
    "name": "IBV Vestmannaeyjar",
    "zh_name": "IBV韦斯特曼纳",
    "country": "Iceland",
    "aliases": [
      "IBV韦斯特曼纳",
      "IBV Vestmannaeyjar"
    ]
  },
  {
    "id": 521,
    "name": "Foggia",
    "zh_name": "福贾",
    "country": "Italy",
    "aliases": [
      "福贾",
      "Foggia"
    ]
  },
  {
    "id": 666,
    "name": "Keshla FC",
    "zh_name": "凯什拉",
    "country": "Azerbaijan",
    "aliases": [
      "凯什拉",
      "Keshla FC"
    ]
  },
  {
    "id": 827,
    "name": "IA Akranes",
    "zh_name": "阿克拉内斯",
    "country": "Iceland",
    "aliases": [
      "阿克拉内斯",
      "IA Akranes"
    ]
  },
  {
    "id": 1244,
    "name": "DVS 33 Ermelo",
    "zh_name": "DVS33埃尔默洛",
    "country": "Netherlands",
    "aliases": [
      "DVS33埃尔默洛",
      "DVS 33 Ermelo"
    ]
  },
  {
    "id": 1288,
    "name": "Rijnvogels",
    "zh_name": "莱茵鸟",
    "country": "Netherlands",
    "aliases": [
      "莱茵鸟",
      "Rijnvogels"
    ]
  },
  {
    "id": 1587,
    "name": "AZ Picerno",
    "zh_name": "皮切尔诺",
    "country": "Italy",
    "aliases": [
      "皮切尔诺",
      "AZ Picerno"
    ]
  },
  {
    "id": 1710,
    "name": "Potenza",
    "zh_name": "波坦察",
    "country": "Italy",
    "aliases": [
      "波坦察",
      "Potenza"
    ]
  },
  {
    "id": 2116,
    "name": "Thor Akureyri",
    "zh_name": "托尔",
    "country": "Iceland",
    "aliases": [
      "托尔",
      "Thor Akureyri"
    ]
  },
  {
    "id": 2117,
    "name": "Fram Reykjavik",
    "zh_name": "弗拉姆",
    "country": "Iceland",
    "aliases": [
      "弗拉姆",
      "Fram Reykjavik"
    ]
  },
  {
    "id": 2153,
    "name": "Raufoss",
    "zh_name": "劳福斯",
    "country": "Norway",
    "aliases": [
      "劳福斯",
      "Raufoss"
    ]
  },
  {
    "id": 2239,
    "name": "Skeid",
    "zh_name": "斯凯德",
    "country": "Norway",
    "aliases": [
      "斯凯德",
      "Skeid"
    ]
  },
  {
    "id": 2255,
    "name": "Ujpest",
    "zh_name": "乌伊佩斯特",
    "country": "Hungary",
    "aliases": [
      "乌伊佩斯特",
      "Ujpest"
    ]
  },
  {
    "id": 2443,
    "name": "Bhayangkara FC",
    "zh_name": "隐形部队",
    "country": "Indonesia",
    "aliases": [
      "隐形部队",
      "Bhayangkara FC"
    ]
  },
  {
    "id": 2700,
    "name": "Orlando Pirates",
    "zh_name": "奥兰多海盗",
    "country": "South-Africa",
    "aliases": [
      "奥兰多海盗",
      "Orlando Pirates"
    ]
  },
  {
    "id": 2772,
    "name": "Chonburi FC",
    "zh_name": "春武里",
    "country": "Thailand",
    "aliases": [
      "春武里",
      "Chonburi FC"
    ]
  },
  {
    "id": 2783,
    "name": "Sukhothai FC",
    "zh_name": "素可泰",
    "country": "Thailand",
    "aliases": [
      "素可泰",
      "Sukhothai FC"
    ]
  },
  {
    "id": 2803,
    "name": "Ayutthaya FC",
    "zh_name": "大城",
    "country": "Thailand",
    "aliases": [
      "大城",
      "Ayutthaya FC"
    ]
  },
  {
    "id": 2955,
    "name": "Al Jeel",
    "zh_name": "阿尔吉尔",
    "country": "Saudi-Arabia",
    "aliases": [
      "阿尔吉尔",
      "Al Jeel"
    ]
  },
  {
    "id": 2961,
    "name": "Al Orubah",
    "zh_name": "欧鲁巴赫",
    "country": "Saudi-Arabia",
    "aliases": [
      "欧鲁巴赫",
      "Al Orubah"
    ]
  },
  {
    "id": 3535,
    "name": "Al Kuwait",
    "zh_name": "科威特竞技",
    "country": "Kuwait",
    "aliases": [
      "科威特竞技",
      "Al Kuwait"
    ]
  },
  {
    "id": 3627,
    "name": "Kolos Kovalivka",
    "zh_name": "科瓦利夫卡科洛斯",
    "country": "Ukraine",
    "aliases": [
      "科瓦利夫卡科洛斯",
      "Kolos Kovalivka"
    ]
  },
  {
    "id": 3682,
    "name": "Ararat",
    "zh_name": "埃里温阿拉拉特",
    "country": "Armenia",
    "aliases": [
      "埃里温阿拉拉特",
      "Ararat"
    ]
  },
  {
    "id": 3911,
    "name": "ACV",
    "zh_name": "ACV阿森",
    "country": "Netherlands",
    "aliases": [
      "ACV阿森",
      "ACV"
    ]
  },
  {
    "id": 4215,
    "name": "Nasaf",
    "zh_name": "纳萨夫",
    "country": "Uzbekistan",
    "aliases": [
      "纳萨夫",
      "Nasaf"
    ]
  },
  {
    "id": 4378,
    "name": "Radomlje",
    "zh_name": "拉多姆列",
    "country": "Slovenia",
    "aliases": [
      "拉多姆列",
      "Radomlje"
    ]
  },
  {
    "id": 4451,
    "name": "Eastern",
    "zh_name": "东方",
    "country": "Hong-Kong",
    "aliases": [
      "东方",
      "Eastern"
    ]
  },
  {
    "id": 4709,
    "name": "Stamford",
    "zh_name": "斯坦福德",
    "country": "England",
    "aliases": [
      "斯坦福德",
      "Stamford"
    ]
  },
  {
    "id": 5256,
    "name": "Compostela",
    "zh_name": "孔波斯特拉",
    "country": "Spain",
    "aliases": [
      "孔波斯特拉",
      "Compostela"
    ]
  },
  {
    "id": 5270,
    "name": "Mutilvera",
    "zh_name": "穆蒂尔维拉",
    "country": "Spain",
    "aliases": [
      "穆蒂尔维拉",
      "Mutilvera"
    ]
  },
  {
    "id": 5490,
    "name": "Kapaz",
    "zh_name": "卡帕兹",
    "country": "Azerbaijan",
    "aliases": [
      "卡帕兹",
      "Kapaz"
    ]
  },
  {
    "id": 5499,
    "name": "Turan",
    "zh_name": "托武兹图兰",
    "country": "Azerbaijan",
    "aliases": [
      "托武兹图兰",
      "Turan"
    ]
  },
  {
    "id": 6326,
    "name": "Zakynthos",
    "zh_name": "扎金索斯",
    "country": "Greece",
    "aliases": [
      "扎金索斯",
      "Zakynthos"
    ]
  },
  {
    "id": 6582,
    "name": "Pattani",
    "zh_name": "北大年",
    "country": "Thailand",
    "aliases": [
      "北大年",
      "Pattani"
    ]
  },
  {
    "id": 6974,
    "name": "Bærum",
    "zh_name": "贝鲁姆",
    "country": "Norway",
    "aliases": [
      "贝鲁姆",
      "Bærum"
    ]
  },
  {
    "id": 6984,
    "name": "Fløya",
    "zh_name": "弗勒亚",
    "country": "Norway",
    "aliases": [
      "弗勒亚",
      "Fløya"
    ]
  },
  {
    "id": 6993,
    "name": "Grorud",
    "zh_name": "格鲁鲁德",
    "country": "Norway",
    "aliases": [
      "格鲁鲁德",
      "Grorud"
    ]
  },
  {
    "id": 7000,
    "name": "Junkeren",
    "zh_name": "容克恩",
    "country": "Norway",
    "aliases": [
      "容克恩",
      "Junkeren"
    ]
  },
  {
    "id": 7033,
    "name": "Stjørdals-Blink",
    "zh_name": "斯托达尔斯布林克",
    "country": "Norway",
    "aliases": [
      "斯托达尔斯布林克",
      "Stjørdals-Blink"
    ]
  },
  {
    "id": 7202,
    "name": "Tottenham Hotspur U21",
    "zh_name": "托特纳姆热刺 U21",
    "country": "England",
    "aliases": [
      "托特纳姆热刺 U21",
      "Tottenham Hotspur U21"
    ]
  },
  {
    "id": 7204,
    "name": "Wolves U21",
    "zh_name": "狼队 U21",
    "country": "England",
    "aliases": [
      "狼队 U21",
      "Wolves U21"
    ]
  },
  {
    "id": 7701,
    "name": "Bishop's Stortford",
    "zh_name": "比索史托福",
    "country": "England",
    "aliases": [
      "比索史托福",
      "Bishop's Stortford"
    ]
  },
  {
    "id": 7707,
    "name": "Carshalton Athletic",
    "zh_name": "卡苏顿",
    "country": "England",
    "aliases": [
      "卡苏顿",
      "Carshalton Athletic"
    ]
  },
  {
    "id": 7708,
    "name": "Cheshunt",
    "zh_name": "切斯亨特",
    "country": "England",
    "aliases": [
      "切斯亨特",
      "Cheshunt"
    ]
  },
  {
    "id": 7743,
    "name": "Rushall Olympic",
    "zh_name": "鲁斯奥林匹克",
    "country": "England",
    "aliases": [
      "鲁斯奥林匹克",
      "Rushall Olympic"
    ]
  },
  {
    "id": 9394,
    "name": "Laredo",
    "zh_name": "拉雷多",
    "country": "Spain",
    "aliases": [
      "拉雷多",
      "Laredo"
    ]
  },
  {
    "id": 9406,
    "name": "Peña Sport",
    "zh_name": "佩尼亚体育",
    "country": "Spain",
    "aliases": [
      "佩尼亚体育",
      "Peña Sport"
    ]
  },
  {
    "id": 9411,
    "name": "SD Logroñés",
    "zh_name": "SD洛格罗涅斯",
    "country": "Spain",
    "aliases": [
      "SD洛格罗涅斯",
      "SD Logroñés"
    ]
  },
  {
    "id": 9539,
    "name": "Audace Cerignola",
    "zh_name": "切里尼奥拉",
    "country": "Italy",
    "aliases": [
      "切里尼奥拉",
      "Audace Cerignola"
    ]
  },
  {
    "id": 9542,
    "name": "Casarano",
    "zh_name": "卡萨拉诺",
    "country": "Italy",
    "aliases": [
      "卡萨拉诺",
      "Casarano"
    ]
  },
  {
    "id": 9590,
    "name": "Espanyol II",
    "zh_name": "西班牙人B队",
    "country": "Spain",
    "aliases": [
      "西班牙人B队",
      "Espanyol II"
    ]
  },
  {
    "id": 9595,
    "name": "Villarreal II",
    "zh_name": "比利亚雷B队",
    "country": "Spain",
    "aliases": [
      "比利亚雷B队",
      "Villarreal II"
    ]
  },
  {
    "id": 9610,
    "name": "Deportivo La Coruña II",
    "zh_name": "拉科鲁尼亚B队",
    "country": "Spain",
    "aliases": [
      "拉科鲁尼亚B队",
      "Deportivo La Coruña II"
    ]
  },
  {
    "id": 9647,
    "name": "Solares",
    "zh_name": "索拉雷斯",
    "country": "Spain",
    "aliases": [
      "索拉雷斯",
      "Solares"
    ]
  },
  {
    "id": 9656,
    "name": "Basconia",
    "zh_name": "巴斯科尼亚",
    "country": "Spain",
    "aliases": [
      "巴斯科尼亚",
      "Basconia"
    ]
  },
  {
    "id": 9723,
    "name": "Atlético Astorga",
    "zh_name": "阿斯托尔加",
    "country": "Spain",
    "aliases": [
      "阿斯托尔加",
      "Atlético Astorga"
    ]
  },
  {
    "id": 9767,
    "name": "San Roque Lepe",
    "zh_name": "莱佩圣罗克",
    "country": "Spain",
    "aliases": [
      "莱佩圣罗克",
      "San Roque Lepe"
    ]
  },
  {
    "id": 9858,
    "name": "Valle Egüés",
    "zh_name": "埃奎斯",
    "country": "Spain",
    "aliases": [
      "埃奎斯",
      "Valle Egüés"
    ]
  },
  {
    "id": 9873,
    "name": "Varea",
    "zh_name": "巴雷亚",
    "country": "Spain",
    "aliases": [
      "巴雷亚",
      "Varea"
    ]
  },
  {
    "id": 10507,
    "name": "Al Jandal",
    "zh_name": "詹达勒体育",
    "country": "Saudi-Arabia",
    "aliases": [
      "詹达勒体育",
      "Al Jandal"
    ]
  },
  {
    "id": 11071,
    "name": "Naft",
    "zh_name": "巴格达石油",
    "country": "Iraq",
    "aliases": [
      "巴格达石油",
      "Naft"
    ]
  },
  {
    "id": 11915,
    "name": "Sunderland U21",
    "zh_name": "桑德兰U21",
    "country": "England",
    "aliases": [
      "桑德兰U21",
      "Sunderland U21"
    ]
  },
  {
    "id": 15528,
    "name": "Tomares",
    "zh_name": "托马雷斯",
    "country": "Spain",
    "aliases": [
      "托马雷斯",
      "Tomares"
    ]
  },
  {
    "id": 15544,
    "name": "Al Karkh",
    "zh_name": "卡尔克",
    "country": "Iraq",
    "aliases": [
      "卡尔克",
      "Al Karkh"
    ]
  },
  {
    "id": 18922,
    "name": "Eidsvold IF",
    "zh_name": "埃兹沃尔",
    "country": "Norway",
    "aliases": [
      "埃兹沃尔",
      "Eidsvold IF"
    ]
  },
  {
    "id": 19968,
    "name": "Barletta",
    "zh_name": "巴列塔",
    "country": "Italy",
    "aliases": [
      "巴列塔",
      "Barletta"
    ]
  },
  {
    "id": 20079,
    "name": "Brentford U21",
    "zh_name": "布伦特U21",
    "country": "England",
    "aliases": [
      "布伦特U21",
      "Brentford U21"
    ]
  },
  {
    "id": 25062,
    "name": "Newroz",
    "zh_name": "诺鲁孜",
    "country": "Iraq",
    "aliases": [
      "诺鲁孜",
      "Newroz"
    ]
  },
  {
    "id": 26598,
    "name": "Mosul",
    "zh_name": "摩苏尔",
    "country": "Iraq",
    "aliases": [
      "摩苏尔",
      "Mosul"
    ]
  },
  {
    "id": 26600,
    "name": "Gharraf",
    "zh_name": "加拉夫",
    "country": "Iraq",
    "aliases": [
      "加拉夫",
      "Gharraf"
    ]
  },
  {
    "id": 28222,
    "name": "Al-Jolan SC",
    "zh_name": "费卢杰戈兰",
    "country": "Iraq",
    "aliases": [
      "费卢杰戈兰",
      "Al-Jolan SC"
    ]
  },
  {
    "id": 404,
    "name": "AC Horsens",
    "zh_name": "霍森斯",
    "country": "Denmark",
    "aliases": [
      "霍森斯",
      "AC Horsens"
    ]
  },
  {
    "id": 576,
    "name": "Budapest Honved",
    "zh_name": "布达佩斯捍卫者",
    "country": "Hungary",
    "aliases": [
      "布达佩斯捍卫者",
      "Budapest Honved"
    ]
  },
  {
    "id": 627,
    "name": "Qabala",
    "zh_name": "卡巴拉",
    "country": "Azerbaijan",
    "aliases": [
      "卡巴拉",
      "Qabala"
    ]
  },
  {
    "id": 885,
    "name": "Casertana",
    "zh_name": "卡塞塔纳",
    "country": "Italy",
    "aliases": [
      "卡塞塔纳",
      "Casertana"
    ]
  },
  {
    "id": 1239,
    "name": "Staphorst",
    "zh_name": "斯塔普霍斯特",
    "country": "Netherlands",
    "aliases": [
      "斯塔普霍斯特",
      "Staphorst"
    ]
  },
  {
    "id": 1248,
    "name": "Rijnsburgse Boys",
    "zh_name": "赖恩斯堡男孩",
    "country": "Netherlands",
    "aliases": [
      "赖恩斯堡男孩",
      "Rijnsburgse Boys"
    ]
  },
  {
    "id": 1255,
    "name": "TEC",
    "zh_name": "TEC提尔",
    "country": "Netherlands",
    "aliases": [
      "TEC提尔",
      "TEC"
    ]
  },
  {
    "id": 1263,
    "name": "Blauw Geel",
    "zh_name": "蓝黄38",
    "country": "Netherlands",
    "aliases": [
      "蓝黄38",
      "Blauw Geel"
    ]
  },
  {
    "id": 1264,
    "name": "Hercules",
    "zh_name": "赫拉克勒斯(业余)",
    "country": "Netherlands",
    "aliases": [
      "赫拉克勒斯(业余)",
      "Hercules"
    ]
  },
  {
    "id": 1278,
    "name": "HHC",
    "zh_name": "HHC哈登贝赫",
    "country": "Netherlands",
    "aliases": [
      "HHC哈登贝赫",
      "HHC"
    ]
  },
  {
    "id": 1286,
    "name": "EVV",
    "zh_name": "埃赫特EVV",
    "country": "Netherlands",
    "aliases": [
      "埃赫特EVV",
      "EVV"
    ]
  },
  {
    "id": 1712,
    "name": "Cavese",
    "zh_name": "卡韦塞",
    "country": "Italy",
    "aliases": [
      "卡韦塞",
      "Cavese"
    ]
  },
  {
    "id": 2145,
    "name": "Levanger",
    "zh_name": "莱旺格尔",
    "country": "Norway",
    "aliases": [
      "莱旺格尔",
      "Levanger"
    ]
  },
  {
    "id": 2154,
    "name": "Ull/Kisa",
    "zh_name": "乌尔基萨",
    "country": "Norway",
    "aliases": [
      "乌尔基萨",
      "Ull/Kisa"
    ]
  },
  {
    "id": 2156,
    "name": "Elverum",
    "zh_name": "埃尔沃吕姆",
    "country": "Norway",
    "aliases": [
      "埃尔沃吕姆",
      "Elverum"
    ]
  },
  {
    "id": 2158,
    "name": "Tromsdalen Uil",
    "zh_name": "特罗姆斯达伦",
    "country": "Norway",
    "aliases": [
      "特罗姆斯达伦",
      "Tromsdalen Uil"
    ]
  },
  {
    "id": 2414,
    "name": "Zalaegerszegi TE",
    "zh_name": "佐洛埃格塞格",
    "country": "Hungary",
    "aliases": [
      "佐洛埃格塞格",
      "Zalaegerszegi TE"
    ]
  },
  {
    "id": 2656,
    "name": "Cukaricki",
    "zh_name": "古拉瑞奇",
    "country": "Serbia",
    "aliases": [
      "古拉瑞奇",
      "Cukaricki"
    ]
  },
  {
    "id": 2905,
    "name": "Al-Arabi SC",
    "zh_name": "多哈阿拉伯人",
    "country": "Qatar",
    "aliases": [
      "多哈阿拉伯人",
      "Al-Arabi SC"
    ]
  },
  {
    "id": 2942,
    "name": "Al Taee",
    "zh_name": "塔伊",
    "country": "Saudi-Arabia",
    "aliases": [
      "塔伊",
      "Al Taee"
    ]
  },
  {
    "id": 2947,
    "name": "Jeddah Club",
    "zh_name": "吉达FC",
    "country": "Saudi-Arabia",
    "aliases": [
      "吉达FC",
      "Jeddah Club"
    ]
  },
  {
    "id": 3466,
    "name": "Minerva Punjab",
    "zh_name": "旁遮普",
    "country": "India",
    "aliases": [
      "旁遮普",
      "Minerva Punjab"
    ]
  },
  {
    "id": 3686,
    "name": "Shirak",
    "zh_name": "希拉克",
    "country": "Armenia",
    "aliases": [
      "希拉克",
      "Shirak"
    ]
  },
  {
    "id": 4453,
    "name": "Kitchee",
    "zh_name": "杰志",
    "country": "Hong-Kong",
    "aliases": [
      "杰志",
      "Kitchee"
    ]
  },
  {
    "id": 5268,
    "name": "Melilla",
    "zh_name": "梅利利亚",
    "country": "Spain",
    "aliases": [
      "梅利利亚",
      "Melilla"
    ]
  },
  {
    "id": 5269,
    "name": "Mensajero",
    "zh_name": "门萨赫罗",
    "country": "Spain",
    "aliases": [
      "门萨赫罗",
      "Mensajero"
    ]
  },
  {
    "id": 6992,
    "name": "Gjøvik-Lyn",
    "zh_name": "约维克利恩",
    "country": "Norway",
    "aliases": [
      "约维克利恩",
      "Gjøvik-Lyn"
    ]
  },
  {
    "id": 7008,
    "name": "Lørenskog",
    "zh_name": "勒伦斯库格",
    "country": "Norway",
    "aliases": [
      "勒伦斯库格",
      "Lørenskog"
    ]
  },
  {
    "id": 7177,
    "name": "Odisha",
    "zh_name": "奥迪萨",
    "country": "India",
    "aliases": [
      "奥迪萨",
      "Odisha"
    ]
  },
  {
    "id": 8504,
    "name": "Sloga Doboj",
    "zh_name": "多博伊斯洛加",
    "country": "Bosnia",
    "aliases": [
      "多博伊斯洛加",
      "Sloga Doboj"
    ]
  },
  {
    "id": 9386,
    "name": "Escobedo",
    "zh_name": "埃斯科韦多",
    "country": "Spain",
    "aliases": [
      "埃斯科韦多",
      "Escobedo"
    ]
  },
  {
    "id": 9389,
    "name": "Haro Deportivo",
    "zh_name": "阿罗体育",
    "country": "Spain",
    "aliases": [
      "阿罗体育",
      "Haro Deportivo"
    ]
  },
  {
    "id": 9397,
    "name": "Leioa",
    "zh_name": "莱奥亚",
    "country": "Spain",
    "aliases": [
      "莱奥亚",
      "Leioa"
    ]
  },
  {
    "id": 9549,
    "name": "Team Altamura",
    "zh_name": "阿尔塔穆拉",
    "country": "Italy",
    "aliases": [
      "阿尔塔穆拉",
      "Team Altamura"
    ]
  },
  {
    "id": 9581,
    "name": "Calahorra",
    "zh_name": "卡拉奥拉",
    "country": "Spain",
    "aliases": [
      "卡拉奥拉",
      "Calahorra"
    ]
  },
  {
    "id": 9582,
    "name": "Deportivo Alavés II",
    "zh_name": "阿拉维斯B队",
    "country": "Spain",
    "aliases": [
      "阿拉维斯B队",
      "Deportivo Alavés II"
    ]
  },
  {
    "id": 9584,
    "name": "Osasuna II",
    "zh_name": "奥萨苏纳B队",
    "country": "Spain",
    "aliases": [
      "奥萨苏纳B队",
      "Osasuna II"
    ]
  },
  {
    "id": 9589,
    "name": "Ejea",
    "zh_name": "埃赫阿",
    "country": "Spain",
    "aliases": [
      "埃赫阿",
      "Ejea"
    ]
  },
  {
    "id": 9596,
    "name": "Linense",
    "zh_name": "林恩斯",
    "country": "Spain",
    "aliases": [
      "林恩斯",
      "Linense"
    ]
  },
  {
    "id": 9675,
    "name": "Manresa",
    "zh_name": "曼雷萨",
    "country": "Spain",
    "aliases": [
      "曼雷萨",
      "Manresa"
    ]
  },
  {
    "id": 9771,
    "name": "Xerez Deportivo",
    "zh_name": "赫雷斯体育",
    "country": "Spain",
    "aliases": [
      "赫雷斯体育",
      "Xerez Deportivo"
    ]
  },
  {
    "id": 9855,
    "name": "San Juan",
    "zh_name": "潘普洛纳圣胡安",
    "country": "Spain",
    "aliases": [
      "潘普洛纳圣胡安",
      "San Juan"
    ]
  },
  {
    "id": 9860,
    "name": "Alfaro",
    "zh_name": "阿尔法罗",
    "country": "Spain",
    "aliases": [
      "阿尔法罗",
      "Alfaro"
    ]
  },
  {
    "id": 9862,
    "name": "Arnedo",
    "zh_name": "阿尔内多",
    "country": "Spain",
    "aliases": [
      "阿尔内多",
      "Arnedo"
    ]
  },
  {
    "id": 9863,
    "name": "Berceo",
    "zh_name": "贝尔塞奥",
    "country": "Spain",
    "aliases": [
      "贝尔塞奥",
      "Berceo"
    ]
  },
  {
    "id": 9870,
    "name": "Pradejón",
    "zh_name": "普拉德洪",
    "country": "Spain",
    "aliases": [
      "普拉德洪",
      "Pradejón"
    ]
  },
  {
    "id": 9872,
    "name": "UD Logroñés II",
    "zh_name": "UD洛格罗涅斯B队",
    "country": "Spain",
    "aliases": [
      "UD洛格罗涅斯B队",
      "UD Logroñés II"
    ]
  },
  {
    "id": 10177,
    "name": "Korea Republic U23",
    "zh_name": "韩国23",
    "country": "South-Korea",
    "aliases": [
      "韩国23",
      "Korea Republic U23",
      "韩国U23",
      "韩国国奥",
      "韩国亚运男足",
      "韩国亚"
    ]
  },
  {
    "id": 11907,
    "name": "Swift Hesperange",
    "zh_name": "埃斯佩朗日",
    "country": "Luxembourg",
    "aliases": [
      "埃斯佩朗日",
      "Swift Hesperange"
    ]
  },
  {
    "id": 12786,
    "name": "Hertha Zehlendorf",
    "zh_name": "采伦多夫赫塔",
    "country": "Germany",
    "aliases": [
      "采伦多夫赫塔",
      "Hertha Zehlendorf"
    ]
  },
  {
    "id": 13975,
    "name": "Athletic Club",
    "zh_name": "米纳斯吉拉斯竞技",
    "country": "Brazil",
    "aliases": [
      "米纳斯吉拉斯竞技",
      "Athletic Club"
    ]
  },
  {
    "id": 14241,
    "name": "VV Scherpenzeel",
    "zh_name": "斯赫彭泽尔",
    "country": "Netherlands",
    "aliases": [
      "斯赫彭泽尔",
      "VV Scherpenzeel"
    ]
  },
  {
    "id": 15282,
    "name": "Rasi Salai United",
    "zh_name": "拉西萨莱联",
    "country": "Thailand",
    "aliases": [
      "拉西萨莱联",
      "Rasi Salai United"
    ]
  },
  {
    "id": 15321,
    "name": "Cantolagua",
    "zh_name": "坎托拉瓜",
    "country": "Spain",
    "aliases": [
      "坎托拉瓜",
      "Cantolagua"
    ]
  },
  {
    "id": 17562,
    "name": "UD San Pedro",
    "zh_name": "UD圣佩德罗",
    "country": "Spain",
    "aliases": [
      "UD圣佩德罗",
      "UD San Pedro"
    ]
  },
  {
    "id": 17666,
    "name": "Khalidiya",
    "zh_name": "哈利迪亚",
    "country": "Bahrain",
    "aliases": [
      "哈利迪亚",
      "Khalidiya",
      "哈马德永恒"
    ]
  },
  {
    "id": 18437,
    "name": "Lillehammer",
    "zh_name": "利勒哈默尔",
    "country": "Norway",
    "aliases": [
      "利勒哈默尔",
      "Lillehammer"
    ]
  },
  {
    "id": 24572,
    "name": "Eibar II",
    "zh_name": "埃瓦尔B队",
    "country": "Spain",
    "aliases": [
      "埃瓦尔B队",
      "Eibar II"
    ]
  },
  {
    "id": 24701,
    "name": "Scafatese",
    "zh_name": "斯卡法泰塞",
    "country": "Italy",
    "aliases": [
      "斯卡法泰塞",
      "Scafatese"
    ]
  },
  {
    "id": 25061,
    "name": "Diyala",
    "zh_name": "迪亚拉",
    "country": "Iraq",
    "aliases": [
      "迪亚拉",
      "Diyala"
    ]
  },
  {
    "id": 27480,
    "name": "Al Saqer",
    "zh_name": "阿尔萨克尔",
    "country": "Saudi-Arabia",
    "aliases": [
      "阿尔萨克尔",
      "Al Saqer"
    ]
  },
  {
    "id": 145,
    "name": "Avai",
    "zh_name": "阿瓦伊",
    "country": "Brazil",
    "aliases": [
      "阿瓦伊",
      "Avai"
    ]
  },
  {
    "id": 399,
    "name": "Vendsyssel FF",
    "zh_name": "文德斯尔",
    "country": "Denmark",
    "aliases": [
      "文德斯尔",
      "Vendsyssel FF"
    ]
  },
  {
    "id": 642,
    "name": "Siroki Brijeg",
    "zh_name": "希罗基布里耶格",
    "country": "Bosnia",
    "aliases": [
      "希罗基布里耶格",
      "Siroki Brijeg"
    ]
  },
  {
    "id": 1237,
    "name": "Katwijk",
    "zh_name": "卡特维克",
    "country": "Netherlands",
    "aliases": [
      "卡特维克",
      "Katwijk"
    ]
  },
  {
    "id": 1258,
    "name": "Harkemase Boys",
    "zh_name": "哈克马男孩",
    "country": "Netherlands",
    "aliases": [
      "哈克马男孩",
      "Harkemase Boys"
    ]
  },
  {
    "id": 1284,
    "name": "UNA",
    "zh_name": "费尔德霍芬UNA",
    "country": "Netherlands",
    "aliases": [
      "费尔德霍芬UNA",
      "UNA"
    ]
  },
  {
    "id": 2791,
    "name": "Prachuap",
    "zh_name": "巴蜀基利",
    "country": "Thailand",
    "aliases": [
      "巴蜀基利",
      "Prachuap"
    ]
  },
  {
    "id": 3359,
    "name": "Radnik Bijeljina",
    "zh_name": "比耶利纳拉德尼克",
    "country": "Bosnia",
    "aliases": [
      "比耶利纳拉德尼克",
      "Radnik Bijeljina"
    ]
  },
  {
    "id": 3363,
    "name": "Čelik",
    "zh_name": "泽尼察钢铁",
    "country": "Bosnia",
    "aliases": [
      "泽尼察钢铁",
      "Čelik"
    ]
  },
  {
    "id": 3478,
    "name": "Mumbai City",
    "zh_name": "孟买城",
    "country": "India",
    "aliases": [
      "孟买城",
      "Mumbai City"
    ]
  },
  {
    "id": 3628,
    "name": "FC Kharkiv",
    "zh_name": "哈尔科夫",
    "country": "Ukraine",
    "aliases": [
      "哈尔科夫",
      "FC Kharkiv"
    ]
  },
  {
    "id": 3886,
    "name": "ADO '20",
    "zh_name": "海姆斯凯克ADO20",
    "country": "Netherlands",
    "aliases": [
      "海姆斯凯克ADO20",
      "ADO '20",
      "ADO20"
    ]
  },
  {
    "id": 3892,
    "name": "GOES",
    "zh_name": "胡斯",
    "country": "Netherlands",
    "aliases": [
      "胡斯",
      "GOES"
    ]
  },
  {
    "id": 4220,
    "name": "Pakhtakor",
    "zh_name": "棉农",
    "country": "Uzbekistan",
    "aliases": [
      "棉农",
      "Pakhtakor"
    ]
  },
  {
    "id": 4510,
    "name": "Ironi Kiryat Shmona",
    "zh_name": "谢莫纳城钢铁工人",
    "country": "Israel",
    "aliases": [
      "谢莫纳城钢铁工人",
      "Ironi Kiryat Shmona"
    ]
  },
  {
    "id": 4676,
    "name": "Kolding IF",
    "zh_name": "科灵",
    "country": "Denmark",
    "aliases": [
      "科灵",
      "Kolding IF"
    ]
  },
  {
    "id": 5570,
    "name": "Imisli FK",
    "zh_name": "伊米斯利",
    "country": "Azerbaijan",
    "aliases": [
      "伊米斯利",
      "Imisli FK"
    ]
  },
  {
    "id": 6004,
    "name": "Aarhus Fremad",
    "zh_name": "奥胡斯弗雷马德",
    "country": "Denmark",
    "aliases": [
      "奥胡斯弗雷马德",
      "Aarhus Fremad"
    ]
  },
  {
    "id": 6572,
    "name": "Lamphun Warrior",
    "zh_name": "南奔战士",
    "country": "Thailand",
    "aliases": [
      "南奔战士",
      "Lamphun Warrior"
    ]
  },
  {
    "id": 7189,
    "name": "Arsenal U21",
    "zh_name": "阿森纳 U21",
    "country": "England",
    "aliases": [
      "阿森纳 U21",
      "Arsenal U21"
    ]
  },
  {
    "id": 7190,
    "name": "Aston Villa U21",
    "zh_name": "阿斯顿维拉 U21",
    "country": "England",
    "aliases": [
      "阿斯顿维拉 U21",
      "Aston Villa U21"
    ]
  },
  {
    "id": 7195,
    "name": "Leicester City U21",
    "zh_name": "莱斯特城U21",
    "country": "England",
    "aliases": [
      "莱斯特城U21",
      "Leicester City U21"
    ]
  },
  {
    "id": 7196,
    "name": "Liverpool U21",
    "zh_name": "利物浦 U21",
    "country": "England",
    "aliases": [
      "利物浦 U21",
      "Liverpool U21"
    ]
  },
  {
    "id": 7523,
    "name": "Atlético Porcuna",
    "zh_name": "波尔库纳竞技",
    "country": "Spain",
    "aliases": [
      "波尔库纳竞技",
      "Atlético Porcuna"
    ]
  },
  {
    "id": 7654,
    "name": "Maldon & Tiptree",
    "zh_name": "莫尔登蒂普特里",
    "country": "England",
    "aliases": [
      "莫尔登蒂普特里",
      "Maldon & Tiptree"
    ]
  },
  {
    "id": 8158,
    "name": "Fraga",
    "zh_name": "弗拉加",
    "country": "Spain",
    "aliases": [
      "弗拉加",
      "Fraga"
    ]
  },
  {
    "id": 9401,
    "name": "Marino de Luanco",
    "zh_name": "卢安科马里诺",
    "country": "Spain",
    "aliases": [
      "卢安科马里诺",
      "Marino de Luanco"
    ]
  },
  {
    "id": 9537,
    "name": "Sorrento",
    "zh_name": "索伦托",
    "country": "Italy",
    "aliases": [
      "索伦托",
      "Sorrento"
    ]
  },
  {
    "id": 9556,
    "name": "Giugliano",
    "zh_name": "朱利亚诺",
    "country": "Italy",
    "aliases": [
      "朱利亚诺",
      "Giugliano"
    ]
  },
  {
    "id": 9564,
    "name": "Savoia",
    "zh_name": "萨沃亚",
    "country": "Italy",
    "aliases": [
      "萨沃亚",
      "Savoia"
    ]
  },
  {
    "id": 9576,
    "name": "Real Oviedo II",
    "zh_name": "奥维耶多B队",
    "country": "Spain",
    "aliases": [
      "奥维耶多B队",
      "Real Oviedo II"
    ]
  },
  {
    "id": 9642,
    "name": "Guarnizo",
    "zh_name": "瓜尔尼索",
    "country": "Spain",
    "aliases": [
      "瓜尔尼索",
      "Guarnizo"
    ]
  },
  {
    "id": 9645,
    "name": "Selaya",
    "zh_name": "塞拉亚",
    "country": "Spain",
    "aliases": [
      "塞拉亚",
      "Selaya"
    ]
  },
  {
    "id": 9648,
    "name": "Sámano",
    "zh_name": "萨马诺",
    "country": "Spain",
    "aliases": [
      "萨马诺",
      "Sámano"
    ]
  },
  {
    "id": 9651,
    "name": "Tropezón",
    "zh_name": "特罗佩松",
    "country": "Spain",
    "aliases": [
      "特罗佩松",
      "Tropezón"
    ]
  },
  {
    "id": 9657,
    "name": "Beasain",
    "zh_name": "贝阿萨因",
    "country": "Spain",
    "aliases": [
      "贝阿萨因",
      "Beasain"
    ]
  },
  {
    "id": 9664,
    "name": "Santurtzi",
    "zh_name": "桑图尔齐",
    "country": "Spain",
    "aliases": [
      "桑图尔齐",
      "Santurtzi"
    ]
  },
  {
    "id": 9747,
    "name": "Huétor Vega",
    "zh_name": "韦托尔维加",
    "country": "Spain",
    "aliases": [
      "韦托尔维加",
      "Huétor Vega"
    ]
  },
  {
    "id": 9757,
    "name": "Conil",
    "zh_name": "科尼尔",
    "country": "Spain",
    "aliases": [
      "科尼尔",
      "Conil"
    ]
  },
  {
    "id": 9759,
    "name": "Córdoba II",
    "zh_name": "科尔多瓦B队",
    "country": "Spain",
    "aliases": [
      "科尔多瓦B队",
      "Córdoba II"
    ]
  },
  {
    "id": 9763,
    "name": "Pozoblanco",
    "zh_name": "波索布兰科",
    "country": "Spain",
    "aliases": [
      "波索布兰科",
      "Pozoblanco"
    ]
  },
  {
    "id": 9768,
    "name": "Sevilla III",
    "zh_name": "塞维利亚C队",
    "country": "Spain",
    "aliases": [
      "塞维利亚C队",
      "Sevilla III"
    ]
  },
  {
    "id": 9769,
    "name": "Utrera",
    "zh_name": "乌特雷拉",
    "country": "Spain",
    "aliases": [
      "乌特雷拉",
      "Utrera"
    ]
  },
  {
    "id": 9797,
    "name": "Lanzarote",
    "zh_name": "兰萨罗特",
    "country": "Spain",
    "aliases": [
      "兰萨罗特",
      "Lanzarote"
    ]
  },
  {
    "id": 9799,
    "name": "Marino",
    "zh_name": "特内里费马里诺",
    "country": "Spain",
    "aliases": [
      "特内里费马里诺",
      "Marino"
    ]
  },
  {
    "id": 9800,
    "name": "Panadería Pulido",
    "zh_name": "帕纳德里亚普利多",
    "country": "Spain",
    "aliases": [
      "帕纳德里亚普利多",
      "Panadería Pulido"
    ]
  },
  {
    "id": 9807,
    "name": "Villa Santa Brígida",
    "zh_name": "圣布里吉达",
    "country": "Spain",
    "aliases": [
      "圣布里吉达",
      "Villa Santa Brígida"
    ]
  },
  {
    "id": 9845,
    "name": "Beti Onak",
    "zh_name": "贝蒂奥纳克",
    "country": "Spain",
    "aliases": [
      "贝蒂奥纳克",
      "Beti Onak"
    ]
  },
  {
    "id": 9849,
    "name": "Cortes",
    "zh_name": "科尔特斯",
    "country": "Spain",
    "aliases": [
      "科尔特斯",
      "Cortes"
    ]
  },
  {
    "id": 9854,
    "name": "Pamplona",
    "zh_name": "潘普洛纳",
    "country": "Spain",
    "aliases": [
      "潘普洛纳",
      "Pamplona"
    ]
  },
  {
    "id": 9866,
    "name": "Casalarreina",
    "zh_name": "卡萨拉雷纳",
    "country": "Spain",
    "aliases": [
      "卡萨拉雷纳",
      "Casalarreina"
    ]
  },
  {
    "id": 9867,
    "name": "La Calzada",
    "zh_name": "拉卡尔萨达",
    "country": "Spain",
    "aliases": [
      "拉卡尔萨达",
      "La Calzada"
    ]
  },
  {
    "id": 9883,
    "name": "Brea",
    "zh_name": "布雷亚",
    "country": "Spain",
    "aliases": [
      "布雷亚",
      "Brea"
    ]
  },
  {
    "id": 9888,
    "name": "Robres",
    "zh_name": "罗布雷斯",
    "country": "Spain",
    "aliases": [
      "罗布雷斯",
      "Robres"
    ]
  },
  {
    "id": 12403,
    "name": "Marko",
    "zh_name": "马尔科",
    "country": "Greece",
    "aliases": [
      "马尔科",
      "Marko"
    ]
  },
  {
    "id": 15329,
    "name": "Épila",
    "zh_name": "埃皮拉",
    "country": "Spain",
    "aliases": [
      "埃皮拉",
      "Épila"
    ]
  },
  {
    "id": 15337,
    "name": "Revilla",
    "zh_name": "雷维利亚",
    "country": "Spain",
    "aliases": [
      "雷维利亚",
      "Revilla"
    ]
  },
  {
    "id": 15343,
    "name": "Girona II",
    "zh_name": "赫罗纳B队",
    "country": "Spain",
    "aliases": [
      "赫罗纳B队",
      "Girona II"
    ]
  },
  {
    "id": 15357,
    "name": "Alhaurino",
    "zh_name": "阿劳里诺",
    "country": "Spain",
    "aliases": [
      "阿劳里诺",
      "Alhaurino"
    ]
  },
  {
    "id": 17558,
    "name": "Torre del Mar",
    "zh_name": "托雷德尔马",
    "country": "Spain",
    "aliases": [
      "托雷德尔马",
      "Torre del Mar"
    ]
  },
  {
    "id": 17596,
    "name": "Ceuta II",
    "zh_name": "休达B队",
    "country": "Spain",
    "aliases": [
      "休达B队",
      "Ceuta II"
    ]
  },
  {
    "id": 17615,
    "name": "Caspe",
    "zh_name": "卡斯佩",
    "country": "Spain",
    "aliases": [
      "卡斯佩",
      "Caspe"
    ]
  },
  {
    "id": 20257,
    "name": "Bollullos",
    "zh_name": "博柳略斯",
    "country": "Spain",
    "aliases": [
      "博柳略斯",
      "Bollullos"
    ]
  },
  {
    "id": 20259,
    "name": "Aurrerá Vitoria",
    "zh_name": "维多利亚奥雷拉",
    "country": "Spain",
    "aliases": [
      "维多利亚奥雷拉",
      "Aurrerá Vitoria"
    ]
  },
  {
    "id": 20272,
    "name": "Arenas Armilla",
    "zh_name": "阿雷纳斯阿尔米利亚",
    "country": "Spain",
    "aliases": [
      "阿雷纳斯阿尔米利亚",
      "Arenas Armilla"
    ]
  },
  {
    "id": 20287,
    "name": "La Almunia",
    "zh_name": "拉阿尔穆尼亚",
    "country": "Spain",
    "aliases": [
      "拉阿尔穆尼亚",
      "La Almunia"
    ]
  },
  {
    "id": 21736,
    "name": "BSK Banja Luka",
    "zh_name": "巴尼亚卢卡BSK",
    "country": "Bosnia",
    "aliases": [
      "巴尼亚卢卡BSK",
      "BSK Banja Luka"
    ]
  },
  {
    "id": 22132,
    "name": "Atlético Mineros",
    "zh_name": "米内罗斯竞技",
    "country": "Spain",
    "aliases": [
      "米内罗斯竞技",
      "Atlético Mineros"
    ]
  },
  {
    "id": 22134,
    "name": "Deportivo Alavés III",
    "zh_name": "阿拉维斯C队",
    "country": "Spain",
    "aliases": [
      "阿拉维斯C队",
      "Deportivo Alavés III"
    ]
  },
  {
    "id": 22595,
    "name": "Inter Kashi",
    "zh_name": "喀什国际",
    "country": "India",
    "aliases": [
      "喀什国际",
      "Inter Kashi"
    ]
  },
  {
    "id": 24611,
    "name": "Los Llanos",
    "zh_name": "洛斯利亚诺斯",
    "country": "Spain",
    "aliases": [
      "洛斯利亚诺斯",
      "Los Llanos"
    ]
  },
  {
    "id": 24962,
    "name": "Malaga City",
    "zh_name": "马拉加城",
    "country": "Spain",
    "aliases": [
      "马拉加城",
      "Malaga City"
    ]
  },
  {
    "id": 25036,
    "name": "Playas Sotavento",
    "zh_name": "索塔文托海滩",
    "country": "Spain",
    "aliases": [
      "索塔文托海滩",
      "Playas Sotavento"
    ]
  },
  {
    "id": 25318,
    "name": "Safa Baku",
    "zh_name": "巴库萨法",
    "country": "Azerbaijan",
    "aliases": [
      "巴库萨法",
      "Safa Baku"
    ]
  },
  {
    "id": 26355,
    "name": "Inter U23",
    "zh_name": "国际米兰U23",
    "country": "Italy",
    "aliases": [
      "国际米兰U23",
      "Inter U23"
    ]
  },
  {
    "id": 26851,
    "name": "Tenerife C",
    "zh_name": "特内里费C队",
    "country": "Spain",
    "aliases": [
      "特内里费C队",
      "Tenerife C"
    ]
  },
  {
    "id": 28108,
    "name": "Cantoria",
    "zh_name": "坎托里亚",
    "country": "Spain",
    "aliases": [
      "坎托里亚",
      "Cantoria"
    ]
  },
  {
    "id": 28109,
    "name": "Betis C",
    "zh_name": "贝蒂斯C队",
    "country": "Spain",
    "aliases": [
      "贝蒂斯C队",
      "Betis C"
    ]
  },
  {
    "id": 139,
    "name": "Ponte Preta",
    "zh_name": "庞特普雷塔",
    "country": "Brazil",
    "aliases": [
      "庞特普雷塔",
      "Ponte Preta"
    ]
  },
  {
    "id": 712,
    "name": "Barcelona B",
    "zh_name": "巴塞罗那B队",
    "country": "Spain",
    "aliases": [
      "巴塞罗那B队",
      "Barcelona B"
    ]
  },
  {
    "id": 1285,
    "name": "Dongen",
    "zh_name": "东恩",
    "country": "Netherlands",
    "aliases": [
      "东恩",
      "Dongen"
    ]
  },
  {
    "id": 2060,
    "name": "AB Copenhagen",
    "zh_name": "AB格莱萨克瑟",
    "country": "Denmark",
    "aliases": [
      "AB格莱萨克瑟",
      "AB Copenhagen"
    ]
  },
  {
    "id": 2072,
    "name": "Hvidovre",
    "zh_name": "哈维德夫",
    "country": "Denmark",
    "aliases": [
      "哈维德夫",
      "Hvidovre"
    ]
  },
  {
    "id": 2396,
    "name": "MTK Budapest",
    "zh_name": "MTK布达佩斯",
    "country": "Hungary",
    "aliases": [
      "MTK布达佩斯",
      "MTK Budapest"
    ]
  },
  {
    "id": 2691,
    "name": "Kaizer Chiefs",
    "zh_name": "凯泽酋长",
    "country": "South-Africa",
    "aliases": [
      "凯泽酋长",
      "Kaizer Chiefs"
    ]
  },
  {
    "id": 2907,
    "name": "Qatar SC",
    "zh_name": "卡塔尔SC",
    "country": "Qatar",
    "aliases": [
      "卡塔尔SC",
      "Qatar SC"
    ]
  },
  {
    "id": 3462,
    "name": "Churchill Brothers",
    "zh_name": "丘吉尔兄弟",
    "country": "India",
    "aliases": [
      "丘吉尔兄弟",
      "Churchill Brothers"
    ]
  },
  {
    "id": 3477,
    "name": "Kerala Blasters",
    "zh_name": "喀拉拉爆破手",
    "country": "India",
    "aliases": [
      "喀拉拉爆破手",
      "Kerala Blasters"
    ]
  },
  {
    "id": 3479,
    "name": "NorthEast United",
    "zh_name": "东北联",
    "country": "India",
    "aliases": [
      "东北联",
      "NorthEast United"
    ]
  },
  {
    "id": 3742,
    "name": "Arsenal Tivat",
    "zh_name": "蒂瓦特阿森纳",
    "country": "Montenegro",
    "aliases": [
      "蒂瓦特阿森纳",
      "Arsenal Tivat"
    ]
  },
  {
    "id": 4202,
    "name": "DPMM FC Brunei",
    "zh_name": "文莱DPMM",
    "country": "Malaysia",
    "aliases": [
      "文莱DPMM",
      "DPMM FC Brunei"
    ]
  },
  {
    "id": 4376,
    "name": "Nafta",
    "zh_name": "伦达瓦纳夫塔",
    "country": "Slovenia",
    "aliases": [
      "伦达瓦纳夫塔",
      "Nafta"
    ]
  },
  {
    "id": 5260,
    "name": "Durango",
    "zh_name": "杜兰戈",
    "country": "Spain",
    "aliases": [
      "杜兰戈",
      "Durango"
    ]
  },
  {
    "id": 7192,
    "name": "Chelsea U21",
    "zh_name": "切尔西 U21",
    "country": "England",
    "aliases": [
      "切尔西 U21",
      "Chelsea U21"
    ]
  },
  {
    "id": 7193,
    "name": "Everton U21",
    "zh_name": "埃弗顿 U21",
    "country": "England",
    "aliases": [
      "埃弗顿 U21",
      "Everton U21"
    ]
  },
  {
    "id": 7198,
    "name": "Manchester United U21",
    "zh_name": "曼联 U21",
    "country": "England",
    "aliases": [
      "曼联 U21",
      "Manchester United U21"
    ]
  },
  {
    "id": 7527,
    "name": "Lusail City",
    "zh_name": "卢赛尔体育",
    "country": "Qatar",
    "aliases": [
      "卢赛尔体育",
      "Lusail City"
    ]
  },
  {
    "id": 8152,
    "name": "Barquereño",
    "zh_name": "巴尔克雷尼奥",
    "country": "Spain",
    "aliases": [
      "巴尔克雷尼奥",
      "Barquereño"
    ]
  },
  {
    "id": 8154,
    "name": "Comillas",
    "zh_name": "科米利亚斯",
    "country": "Spain",
    "aliases": [
      "科米利亚斯",
      "Comillas"
    ]
  },
  {
    "id": 9130,
    "name": "Almere City II",
    "zh_name": "阿尔梅勒B队",
    "country": "Netherlands",
    "aliases": [
      "阿尔梅勒B队",
      "Almere City II"
    ]
  },
  {
    "id": 9391,
    "name": "Illueca",
    "zh_name": "伊柳埃卡",
    "country": "Spain",
    "aliases": [
      "伊柳埃卡",
      "Illueca"
    ]
  },
  {
    "id": 9583,
    "name": "Izarra",
    "zh_name": "伊萨拉",
    "country": "Spain",
    "aliases": [
      "伊萨拉",
      "Izarra"
    ]
  },
  {
    "id": 9598,
    "name": "Cádiz II",
    "zh_name": "加的斯B队",
    "country": "Spain",
    "aliases": [
      "加的斯B队",
      "Cádiz II"
    ]
  },
  {
    "id": 9599,
    "name": "Granada II",
    "zh_name": "格拉纳达B队",
    "country": "Spain",
    "aliases": [
      "格拉纳达B队",
      "Granada II"
    ]
  },
  {
    "id": 9637,
    "name": "Atlético Albericia",
    "zh_name": "阿尔贝里西亚竞技",
    "country": "Spain",
    "aliases": [
      "阿尔贝里西亚竞技",
      "Atlético Albericia"
    ]
  },
  {
    "id": 9639,
    "name": "Bezana",
    "zh_name": "贝萨纳",
    "country": "Spain",
    "aliases": [
      "贝萨纳",
      "Bezana"
    ]
  },
  {
    "id": 9643,
    "name": "Racing Santander II",
    "zh_name": "桑坦德B队",
    "country": "Spain",
    "aliases": [
      "桑坦德B队",
      "Racing Santander II"
    ]
  },
  {
    "id": 9650,
    "name": "Torina",
    "zh_name": "托里纳",
    "country": "Spain",
    "aliases": [
      "托里纳",
      "Torina"
    ]
  },
  {
    "id": 9652,
    "name": "Vimenor",
    "zh_name": "比梅诺尔",
    "country": "Spain",
    "aliases": [
      "比梅诺尔",
      "Vimenor"
    ]
  },
  {
    "id": 9660,
    "name": "Lagun Onak",
    "zh_name": "拉贡奥纳克",
    "country": "Spain",
    "aliases": [
      "拉贡奥纳克",
      "Lagun Onak"
    ]
  },
  {
    "id": 9661,
    "name": "Pasaia KE",
    "zh_name": "帕萨亚",
    "country": "Spain",
    "aliases": [
      "帕萨亚",
      "Pasaia KE"
    ]
  },
  {
    "id": 9662,
    "name": "Real Sociedad III",
    "zh_name": "皇家社会C队",
    "country": "Spain",
    "aliases": [
      "皇家社会C队",
      "Real Sociedad III"
    ]
  },
  {
    "id": 9663,
    "name": "San Ignacio",
    "zh_name": "圣伊格纳西奥",
    "country": "Spain",
    "aliases": [
      "圣伊格纳西奥",
      "San Ignacio"
    ]
  },
  {
    "id": 9666,
    "name": "Sodupe",
    "zh_name": "索杜佩",
    "country": "Spain",
    "aliases": [
      "索杜佩",
      "Sodupe"
    ]
  },
  {
    "id": 9741,
    "name": "Almería II",
    "zh_name": "阿尔梅里亚B队",
    "country": "Spain",
    "aliases": [
      "阿尔梅里亚B队",
      "Almería II"
    ]
  },
  {
    "id": 9743,
    "name": "Ciudad de Torredonjimeno",
    "zh_name": "托雷东希梅诺城",
    "country": "Spain",
    "aliases": [
      "托雷东希梅诺城",
      "Ciudad de Torredonjimeno"
    ]
  },
  {
    "id": 9751,
    "name": "Motril",
    "zh_name": "莫特里尔",
    "country": "Spain",
    "aliases": [
      "莫特里尔",
      "Motril"
    ]
  },
  {
    "id": 9752,
    "name": "Málaga II",
    "zh_name": "马拉加B队",
    "country": "Spain",
    "aliases": [
      "马拉加B队",
      "Málaga II"
    ]
  },
  {
    "id": 9798,
    "name": "Las Palmas III",
    "zh_name": "拉斯帕尔马斯C队",
    "country": "Spain",
    "aliases": [
      "拉斯帕尔马斯C队",
      "Las Palmas III"
    ]
  },
  {
    "id": 9804,
    "name": "UD San Fernando",
    "zh_name": "UD圣费尔南多",
    "country": "Spain",
    "aliases": [
      "UD圣费尔南多",
      "UD San Fernando"
    ]
  },
  {
    "id": 9844,
    "name": "Beti Kozkor",
    "zh_name": "贝蒂科斯科尔",
    "country": "Spain",
    "aliases": [
      "贝蒂科斯科尔",
      "Beti Kozkor"
    ]
  },
  {
    "id": 9847,
    "name": "Cirbonero",
    "zh_name": "西尔沃内罗",
    "country": "Spain",
    "aliases": [
      "西尔沃内罗",
      "Cirbonero"
    ]
  },
  {
    "id": 9851,
    "name": "Huarte",
    "zh_name": "瓦尔特",
    "country": "Spain",
    "aliases": [
      "瓦尔特",
      "Huarte"
    ]
  },
  {
    "id": 9856,
    "name": "Subiza",
    "zh_name": "苏比萨",
    "country": "Spain",
    "aliases": [
      "苏比萨",
      "Subiza"
    ]
  },
  {
    "id": 9857,
    "name": "Txantrea",
    "zh_name": "钱特雷亚",
    "country": "Spain",
    "aliases": [
      "钱特雷亚",
      "Txantrea"
    ]
  },
  {
    "id": 9861,
    "name": "Anguiano",
    "zh_name": "安吉亚诺",
    "country": "Spain",
    "aliases": [
      "安吉亚诺",
      "Anguiano"
    ]
  },
  {
    "id": 9865,
    "name": "Calasancio",
    "zh_name": "卡拉桑西奥",
    "country": "Spain",
    "aliases": [
      "卡拉桑西奥",
      "Calasancio"
    ]
  },
  {
    "id": 9869,
    "name": "Oyonesa",
    "zh_name": "奥约内萨",
    "country": "Spain",
    "aliases": [
      "奥约内萨",
      "Oyonesa"
    ]
  },
  {
    "id": 9871,
    "name": "River Ebro",
    "zh_name": "埃布罗河",
    "country": "Spain",
    "aliases": [
      "埃布罗河",
      "River Ebro"
    ]
  },
  {
    "id": 9874,
    "name": "Vianés",
    "zh_name": "比亚内斯",
    "country": "Spain",
    "aliases": [
      "比亚内斯",
      "Vianés"
    ]
  },
  {
    "id": 9876,
    "name": "Yagüe",
    "zh_name": "亚圭",
    "country": "Spain",
    "aliases": [
      "亚圭",
      "Yagüe"
    ]
  },
  {
    "id": 9877,
    "name": "Almudévar",
    "zh_name": "阿尔穆德瓦尔",
    "country": "Spain",
    "aliases": [
      "阿尔穆德瓦尔",
      "Almudévar"
    ]
  },
  {
    "id": 9878,
    "name": "Atlético Monzón",
    "zh_name": "蒙松竞技",
    "country": "Spain",
    "aliases": [
      "蒙松竞技",
      "Atlético Monzón"
    ]
  },
  {
    "id": 9880,
    "name": "Belchite 97",
    "zh_name": "贝尔奇特97",
    "country": "Spain",
    "aliases": [
      "贝尔奇特97",
      "Belchite 97"
    ]
  },
  {
    "id": 9881,
    "name": "Binéfar",
    "zh_name": "比内法尔",
    "country": "Spain",
    "aliases": [
      "比内法尔",
      "Binéfar"
    ]
  },
  {
    "id": 9884,
    "name": "CDJ Tamarite",
    "zh_name": "塔马里特",
    "country": "Spain",
    "aliases": [
      "塔马里特",
      "CDJ Tamarite"
    ]
  },
  {
    "id": 9887,
    "name": "Real Zaragoza II",
    "zh_name": "萨拉戈萨B队",
    "country": "Spain",
    "aliases": [
      "萨拉戈萨B队",
      "Real Zaragoza II"
    ]
  },
  {
    "id": 10320,
    "name": "Sparta Rotterdam II",
    "zh_name": "鹿斯巴达B队",
    "country": "Netherlands",
    "aliases": [
      "鹿斯巴达B队",
      "Sparta Rotterdam II"
    ]
  },
  {
    "id": 12367,
    "name": "Nestos Chrisoupolis",
    "zh_name": "克里苏波利斯内斯托斯",
    "country": "Greece",
    "aliases": [
      "克里苏波利斯内斯托斯",
      "Nestos Chrisoupolis"
    ]
  },
  {
    "id": 14234,
    "name": "Hollandia",
    "zh_name": "霍兰迪亚",
    "country": "Netherlands",
    "aliases": [
      "霍兰迪亚",
      "Hollandia"
    ]
  },
  {
    "id": 15320,
    "name": "Bidezarra",
    "zh_name": "比德萨拉",
    "country": "Spain",
    "aliases": [
      "比德萨拉",
      "Bidezarra"
    ]
  },
  {
    "id": 15323,
    "name": "Agoncillo",
    "zh_name": "阿贡西略",
    "country": "Spain",
    "aliases": [
      "阿贡西略",
      "Agoncillo"
    ]
  },
  {
    "id": 15327,
    "name": "Huesca II",
    "zh_name": "韦斯卡B队",
    "country": "Spain",
    "aliases": [
      "韦斯卡B队",
      "Huesca II"
    ]
  },
  {
    "id": 15336,
    "name": "Castro",
    "zh_name": "卡斯特罗",
    "country": "Spain",
    "aliases": [
      "卡斯特罗",
      "Castro"
    ]
  },
  {
    "id": 17000,
    "name": "Crystal Palace U21",
    "zh_name": "水晶宫 U21",
    "country": "England",
    "aliases": [
      "水晶宫 U21",
      "Crystal Palace U21"
    ]
  },
  {
    "id": 17315,
    "name": "Amurrio Club",
    "zh_name": "阿穆里奥",
    "country": "Spain",
    "aliases": [
      "阿穆里奥",
      "Amurrio Club"
    ]
  },
  {
    "id": 17498,
    "name": "Andorra CF",
    "zh_name": "阿拉贡安道尔",
    "country": "Spain",
    "aliases": [
      "阿拉贡安道尔",
      "Andorra CF"
    ]
  },
  {
    "id": 17605,
    "name": "Unión Sur Yaiza",
    "zh_name": "南亚伊萨联",
    "country": "Spain",
    "aliases": [
      "南亚伊萨联",
      "Unión Sur Yaiza"
    ]
  },
  {
    "id": 17609,
    "name": "Avance Ezcabarte",
    "zh_name": "埃斯卡瓦尔特前进",
    "country": "Spain",
    "aliases": [
      "埃斯卡瓦尔特前进",
      "Avance Ezcabarte"
    ]
  },
  {
    "id": 17612,
    "name": "Cenicero",
    "zh_name": "塞尼塞罗",
    "country": "Spain",
    "aliases": [
      "塞尼塞罗",
      "Cenicero"
    ]
  },
  {
    "id": 20261,
    "name": "Touring",
    "zh_name": "图林KE",
    "country": "Spain",
    "aliases": [
      "图林KE",
      "Touring"
    ]
  },
  {
    "id": 20275,
    "name": "Estrella",
    "zh_name": "埃斯特雷利亚",
    "country": "Spain",
    "aliases": [
      "埃斯特雷利亚",
      "Estrella"
    ]
  },
  {
    "id": 20375,
    "name": "Real Unión de Tenerife",
    "zh_name": "特内里费皇家联邦",
    "country": "Spain",
    "aliases": [
      "特内里费皇家联邦",
      "Real Unión de Tenerife"
    ]
  },
  {
    "id": 20451,
    "name": "Velarde",
    "zh_name": "贝拉尔德",
    "country": "Spain",
    "aliases": [
      "贝拉尔德",
      "Velarde"
    ]
  },
  {
    "id": 22135,
    "name": "Derio",
    "zh_name": "德里奥",
    "country": "Spain",
    "aliases": [
      "德里奥",
      "Derio"
    ]
  },
  {
    "id": 22143,
    "name": "Laguna de Duero",
    "zh_name": "杜罗河畔拉古纳",
    "country": "Spain",
    "aliases": [
      "杜罗河畔拉古纳",
      "Laguna de Duero"
    ]
  },
  {
    "id": 22148,
    "name": "San Bartolomé",
    "zh_name": "圣巴托洛梅",
    "country": "Spain",
    "aliases": [
      "圣巴托洛梅",
      "San Bartolomé"
    ]
  },
  {
    "id": 24571,
    "name": "Aretxabaleta",
    "zh_name": "阿雷查瓦莱塔",
    "country": "Spain",
    "aliases": [
      "阿雷查瓦莱塔",
      "Aretxabaleta"
    ]
  },
  {
    "id": 24724,
    "name": "Atlético Onubense",
    "zh_name": "奥努文塞竞技",
    "country": "Spain",
    "aliases": [
      "奥努文塞竞技",
      "Atlético Onubense"
    ]
  },
  {
    "id": 24960,
    "name": "Marbelli",
    "zh_name": "马尔贝利",
    "country": "Spain",
    "aliases": [
      "马尔贝利",
      "Marbelli"
    ]
  },
  {
    "id": 25023,
    "name": "Eibar III",
    "zh_name": "埃瓦尔C队",
    "country": "Spain",
    "aliases": [
      "埃瓦尔C队",
      "Eibar III"
    ]
  },
  {
    "id": 26535,
    "name": "Dos Hermanas",
    "zh_name": "多斯埃尔马纳斯",
    "country": "Spain",
    "aliases": [
      "多斯埃尔马纳斯",
      "Dos Hermanas"
    ]
  },
  {
    "id": 26547,
    "name": "Churriana Vega",
    "zh_name": "丘里亚纳维加",
    "country": "Spain",
    "aliases": [
      "丘里亚纳维加",
      "Churriana Vega"
    ]
  },
  {
    "id": 26553,
    "name": "Aoiz",
    "zh_name": "阿奥伊斯",
    "country": "Spain",
    "aliases": [
      "阿奥伊斯",
      "Aoiz"
    ]
  },
  {
    "id": 26554,
    "name": "San Marcial",
    "zh_name": "圣马尔西亚尔",
    "country": "Spain",
    "aliases": [
      "圣马尔西亚尔",
      "San Marcial"
    ]
  },
  {
    "id": 27623,
    "name": "San Miguel",
    "zh_name": "特内里费圣米格尔",
    "country": "Spain",
    "aliases": [
      "特内里费圣米格尔",
      "San Miguel"
    ]
  },
  {
    "id": 28098,
    "name": "Naval Reinosa",
    "zh_name": "纳瓦尔雷诺萨",
    "country": "Spain",
    "aliases": [
      "纳瓦尔雷诺萨",
      "Naval Reinosa"
    ]
  },
  {
    "id": 28099,
    "name": "Erandio",
    "zh_name": "埃兰迪奥",
    "country": "Spain",
    "aliases": [
      "埃兰迪奥",
      "Erandio"
    ]
  },
  {
    "id": 28100,
    "name": "R. Union B",
    "zh_name": "皇家联邦B队",
    "country": "Spain",
    "aliases": [
      "皇家联邦B队",
      "R. Union B"
    ]
  },
  {
    "id": 28107,
    "name": "Atletico de Marbella",
    "zh_name": "马贝拉竞技",
    "country": "Spain",
    "aliases": [
      "马贝拉竞技",
      "Atletico de Marbella"
    ]
  },
  {
    "id": 28110,
    "name": "Egabrense",
    "zh_name": "埃加夫伦塞",
    "country": "Spain",
    "aliases": [
      "埃加夫伦塞",
      "Egabrense"
    ]
  },
  {
    "id": 28111,
    "name": "Portuense",
    "zh_name": "波图恩塞",
    "country": "Spain",
    "aliases": [
      "波图恩塞",
      "Portuense"
    ]
  },
  {
    "id": 28113,
    "name": "Anaza",
    "zh_name": "阿尼亚萨",
    "country": "Spain",
    "aliases": [
      "阿尼亚萨",
      "Anaza"
    ]
  },
  {
    "id": 28114,
    "name": "Villaverde Norte",
    "zh_name": "北比利亚韦尔德",
    "country": "Spain",
    "aliases": [
      "北比利亚韦尔德",
      "Villaverde Norte"
    ]
  },
  {
    "id": 28120,
    "name": "Doneztebe FT",
    "zh_name": "多内斯特韦",
    "country": "Spain",
    "aliases": [
      "多内斯特韦",
      "Doneztebe FT"
    ]
  },
  {
    "id": 28121,
    "name": "Gazte Berriak",
    "zh_name": "加斯特贝里亚克",
    "country": "Spain",
    "aliases": [
      "加斯特贝里亚克",
      "Gazte Berriak"
    ]
  },
  {
    "id": 28122,
    "name": "CD Sietamo",
    "zh_name": "西埃塔莫",
    "country": "Spain",
    "aliases": [
      "西埃塔莫",
      "CD Sietamo"
    ]
  },
  {
    "id": 675,
    "name": "Vasas",
    "zh_name": "瓦沙斯",
    "country": "Hungary",
    "aliases": [
      "瓦沙斯",
      "Vasas"
    ]
  },
  {
    "id": 2076,
    "name": "Kooteepee",
    "zh_name": "科特卡",
    "country": "Finland",
    "aliases": [
      "科特卡",
      "Kooteepee"
    ]
  },
  {
    "id": 2094,
    "name": "Anagennisi Karditsas",
    "zh_name": "卡尔迪萨复兴",
    "country": "Greece",
    "aliases": [
      "卡尔迪萨复兴",
      "Anagennisi Karditsas"
    ]
  },
  {
    "id": 2744,
    "name": "Sepahan FC",
    "zh_name": "塞帕汉",
    "country": "Iran",
    "aliases": [
      "塞帕汉",
      "Sepahan FC"
    ]
  },
  {
    "id": 2900,
    "name": "Al Wakrah",
    "zh_name": "阿尔瓦克拉",
    "country": "Qatar",
    "aliases": [
      "阿尔瓦克拉",
      "Al Wakrah"
    ]
  },
  {
    "id": 3069,
    "name": "Le Puy Foot",
    "zh_name": "勒皮",
    "country": "France",
    "aliases": [
      "勒皮",
      "Le Puy Foot"
    ]
  },
  {
    "id": 3617,
    "name": "Karpaty",
    "zh_name": "喀尔巴阡",
    "country": "Ukraine",
    "aliases": [
      "喀尔巴阡",
      "Karpaty"
    ]
  },
  {
    "id": 3671,
    "name": "Hai Phong",
    "zh_name": "海防",
    "country": "Vietnam",
    "aliases": [
      "海防",
      "Hai Phong"
    ]
  },
  {
    "id": 3744,
    "name": "Bokelj",
    "zh_name": "博凯利",
    "country": "Montenegro",
    "aliases": [
      "博凯利",
      "Bokelj"
    ]
  },
  {
    "id": 3751,
    "name": "Otrant-Olympic",
    "zh_name": "奥特兰特奥林匹克",
    "country": "Montenegro",
    "aliases": [
      "奥特兰特奥林匹克",
      "Otrant-Olympic"
    ]
  },
  {
    "id": 3936,
    "name": "SVZW",
    "zh_name": "维尔登SVZW",
    "country": "Netherlands",
    "aliases": [
      "维尔登SVZW",
      "SVZW"
    ]
  },
  {
    "id": 5488,
    "name": "Muharraq",
    "zh_name": "慕哈瑞克",
    "country": "Bahrain",
    "aliases": [
      "慕哈瑞克",
      "Muharraq"
    ]
  },
  {
    "id": 10567,
    "name": "Richards Bay",
    "zh_name": "理查兹湾",
    "country": "South-Africa",
    "aliases": [
      "理查兹湾",
      "Richards Bay"
    ]
  },
  {
    "id": 12744,
    "name": "Brinje-Grosuplje",
    "zh_name": "布里尼耶格罗苏普利耶",
    "country": "Slovenia",
    "aliases": [
      "布里尼耶格罗苏普利耶",
      "Brinje-Grosuplje"
    ]
  },
  {
    "id": 20078,
    "name": "Birmingham City U21",
    "zh_name": "伯明翰U21",
    "country": "England",
    "aliases": [
      "伯明翰U21",
      "Birmingham City U21"
    ]
  },
  {
    "id": 21953,
    "name": "Kudrivka",
    "zh_name": "库德里夫卡",
    "country": "Ukraine",
    "aliases": [
      "库德里夫卡",
      "Kudrivka"
    ]
  },
  {
    "id": 103,
    "name": "Orleans",
    "zh_name": "奥尔良",
    "country": "France",
    "aliases": [
      "奥尔良",
      "Orleans"
    ]
  },
  {
    "id": 408,
    "name": "Hobro",
    "zh_name": "霍布罗",
    "country": "Denmark",
    "aliases": [
      "霍布罗",
      "Hobro"
    ]
  },
  {
    "id": 688,
    "name": "Gandzasar",
    "zh_name": "甘扎萨尔",
    "country": "Armenia",
    "aliases": [
      "甘扎萨尔",
      "Gandzasar"
    ]
  },
  {
    "id": 2063,
    "name": "HB Koge",
    "zh_name": "HB克厄",
    "country": "Denmark",
    "aliases": [
      "HB克厄",
      "HB Koge"
    ]
  },
  {
    "id": 2102,
    "name": "Apollon Pontou",
    "zh_name": "庞托斯阿波罗",
    "country": "Greece",
    "aliases": [
      "庞托斯阿波罗",
      "Apollon Pontou"
    ]
  },
  {
    "id": 2403,
    "name": "Nyiregyhaza",
    "zh_name": "尼赖吉哈佐",
    "country": "Hungary",
    "aliases": [
      "尼赖吉哈佐",
      "Nyiregyhaza"
    ]
  },
  {
    "id": 2517,
    "name": "Kuala Lumpur FA",
    "zh_name": "吉隆坡城",
    "country": "Malaysia",
    "aliases": [
      "吉隆坡城",
      "Kuala Lumpur FA"
    ]
  },
  {
    "id": 2682,
    "name": "Marumo Gallants",
    "zh_name": "马鲁莫加兰茨",
    "country": "South-Africa",
    "aliases": [
      "马鲁莫加兰茨",
      "Marumo Gallants"
    ]
  },
  {
    "id": 2690,
    "name": "Golden Arrows",
    "zh_name": "金箭",
    "country": "South-Africa",
    "aliases": [
      "金箭",
      "Golden Arrows"
    ]
  },
  {
    "id": 2714,
    "name": "Gol Gohar",
    "zh_name": "戈尔戈哈尔",
    "country": "World",
    "aliases": [
      "戈尔戈哈尔",
      "Gol Gohar"
    ]
  },
  {
    "id": 2898,
    "name": "Al-Sailiya",
    "zh_name": "赛利扬",
    "country": "Qatar",
    "aliases": [
      "赛利扬",
      "Al-Sailiya"
    ]
  },
  {
    "id": 2915,
    "name": "Al Mesaimeer",
    "zh_name": "梅赛梅尔",
    "country": "Qatar",
    "aliases": [
      "梅赛梅尔",
      "Al Mesaimeer"
    ]
  },
  {
    "id": 3748,
    "name": "Jezero",
    "zh_name": "耶泽罗",
    "country": "Montenegro",
    "aliases": [
      "耶泽罗",
      "Jezero"
    ]
  },
  {
    "id": 5327,
    "name": "Al-Nahda",
    "zh_name": "阿曼纳达",
    "country": "World",
    "aliases": [
      "阿曼纳达",
      "Al-Nahda"
    ]
  },
  {
    "id": 6279,
    "name": "BKMA",
    "zh_name": "埃里温BKMA",
    "country": "Armenia",
    "aliases": [
      "埃里温BKMA",
      "BKMA"
    ]
  },
  {
    "id": 6286,
    "name": "Van",
    "zh_name": "凡体育",
    "country": "Armenia",
    "aliases": [
      "凡体育",
      "Van"
    ]
  },
  {
    "id": 7504,
    "name": "Al Seeb",
    "zh_name": "锡卜",
    "country": "Oman",
    "aliases": [
      "锡卜",
      "Al Seeb"
    ]
  },
  {
    "id": 9161,
    "name": "Bình Phước",
    "zh_name": "平福",
    "country": "Vietnam",
    "aliases": [
      "平福",
      "Bình Phước"
    ]
  },
  {
    "id": 10964,
    "name": "Vietnam U23",
    "zh_name": "越南23",
    "country": "Vietnam",
    "aliases": [
      "越南23",
      "Vietnam U23",
      "越南U23",
      "越南国奥",
      "越南亚运男足",
      "越南亚"
    ]
  },
  {
    "id": 11134,
    "name": "Hồng Lĩnh Hà Tĩnh",
    "zh_name": "河静洪领",
    "country": "Vietnam",
    "aliases": [
      "河静洪领",
      "Hồng Lĩnh Hà Tĩnh"
    ]
  },
  {
    "id": 12507,
    "name": "France U17",
    "zh_name": "法国U17",
    "country": "France",
    "aliases": [
      "法国U17",
      "France U17"
    ]
  },
  {
    "id": 14434,
    "name": "Epitsentr Dunayivtsi",
    "zh_name": "埃皮森特尔",
    "country": "Ukraine",
    "aliases": [
      "埃皮森特尔",
      "Epitsentr Dunayivtsi"
    ]
  },
  {
    "id": 16749,
    "name": "Mladost DG",
    "zh_name": "姆拉多斯特DG",
    "country": "Montenegro",
    "aliases": [
      "姆拉多斯特DG",
      "Mladost DG"
    ]
  },
  {
    "id": 18018,
    "name": "PAOK II",
    "zh_name": "PAOK塞萨洛尼基B队",
    "country": "Greece",
    "aliases": [
      "PAOK塞萨洛尼基B队",
      "PAOK II"
    ]
  },
  {
    "id": 21137,
    "name": "East Bengal II",
    "zh_name": "东孟加拉B队",
    "country": "India",
    "aliases": [
      "东孟加拉B队",
      "East Bengal II"
    ]
  },
  {
    "id": 26198,
    "name": "Sardarapat",
    "zh_name": "萨尔达拉帕特",
    "country": "Armenia",
    "aliases": [
      "萨尔达拉帕特",
      "Sardarapat"
    ]
  },
  {
    "id": 26299,
    "name": "Siwelele",
    "zh_name": "西韦莱莱",
    "country": "South-Africa",
    "aliases": [
      "西韦莱莱",
      "Siwelele"
    ]
  },
  {
    "id": 26587,
    "name": "Pyrgos 1968",
    "zh_name": "皮尔戈斯1968",
    "country": "Greece",
    "aliases": [
      "皮尔戈斯1968",
      "Pyrgos 1968"
    ]
  },
  {
    "id": 26963,
    "name": "SC Delhi",
    "zh_name": "德里",
    "country": "India",
    "aliases": [
      "德里",
      "SC Delhi"
    ]
  },
  {
    "id": 622,
    "name": "Panionios",
    "zh_name": "帕尼奥尼奥斯",
    "country": "Greece",
    "aliases": [
      "帕尼奥尼奥斯",
      "Panionios"
    ]
  },
  {
    "id": 858,
    "name": "Lokomotiv Plovdiv",
    "zh_name": "普罗夫迪夫火车头",
    "country": "Bulgaria",
    "aliases": [
      "普罗夫迪夫火车头",
      "Lokomotiv Plovdiv"
    ]
  },
  {
    "id": 2090,
    "name": "Panthrakikos",
    "zh_name": "潘斯拉基科斯",
    "country": "Greece",
    "aliases": [
      "潘斯拉基科斯",
      "Panthrakikos"
    ]
  },
  {
    "id": 2095,
    "name": "Kallithea",
    "zh_name": "卡利费亚",
    "country": "Greece",
    "aliases": [
      "卡利费亚",
      "Kallithea"
    ]
  },
  {
    "id": 2394,
    "name": "Kisvarda FC",
    "zh_name": "基斯瓦尔达",
    "country": "Hungary",
    "aliases": [
      "基斯瓦尔达",
      "Kisvarda FC"
    ]
  },
  {
    "id": 2504,
    "name": "Penang",
    "zh_name": "槟城",
    "country": "Malaysia",
    "aliases": [
      "槟城",
      "Penang"
    ]
  },
  {
    "id": 2618,
    "name": "Botafogo SP",
    "zh_name": "博塔弗戈SP",
    "country": "Brazil",
    "aliases": [
      "博塔弗戈SP",
      "Botafogo SP"
    ]
  },
  {
    "id": 2698,
    "name": "Chippa United",
    "zh_name": "奇帕联",
    "country": "South-Africa",
    "aliases": [
      "奇帕联",
      "Chippa United"
    ]
  },
  {
    "id": 2908,
    "name": "Al-Markhiya",
    "zh_name": "马克希亚",
    "country": "Qatar",
    "aliases": [
      "马克希亚",
      "Al-Markhiya"
    ]
  },
  {
    "id": 3413,
    "name": "Karmiotissa",
    "zh_name": "卡米奥蒂萨",
    "country": "Cyprus",
    "aliases": [
      "卡米奥蒂萨",
      "Karmiotissa"
    ]
  },
  {
    "id": 3416,
    "name": "Omonia Aradippou",
    "zh_name": "阿拉迪普奥莫尼亚",
    "country": "Cyprus",
    "aliases": [
      "阿拉迪普奥莫尼亚",
      "Omonia Aradippou"
    ]
  },
  {
    "id": 3424,
    "name": "Krasava Ypsonas",
    "zh_name": "伊普索纳斯",
    "country": "Cyprus",
    "aliases": [
      "伊普索纳斯",
      "Krasava Ypsonas"
    ]
  },
  {
    "id": 3472,
    "name": "Bengaluru",
    "zh_name": "班加罗尔",
    "country": "India",
    "aliases": [
      "班加罗尔",
      "Bengaluru"
    ]
  },
  {
    "id": 3473,
    "name": "Chennaiyin",
    "zh_name": "清奈",
    "country": "India",
    "aliases": [
      "清奈",
      "Chennaiyin"
    ]
  },
  {
    "id": 3630,
    "name": "Obolon'-Brovar",
    "zh_name": "奥博隆",
    "country": "Ukraine",
    "aliases": [
      "奥博隆",
      "Obolon'-Brovar"
    ]
  },
  {
    "id": 3670,
    "name": "Ha Noi",
    "zh_name": "河内",
    "country": "Vietnam",
    "aliases": [
      "河内",
      "Ha Noi"
    ]
  },
  {
    "id": 3673,
    "name": "Hoang Anh Gia Lai",
    "zh_name": "黄英嘉莱",
    "country": "Vietnam",
    "aliases": [
      "黄英嘉莱",
      "Hoang Anh Gia Lai"
    ]
  },
  {
    "id": 3678,
    "name": "Song Lam Nghe An",
    "zh_name": "乂安蓝江",
    "country": "Vietnam",
    "aliases": [
      "乂安蓝江",
      "Song Lam Nghe An"
    ]
  },
  {
    "id": 3680,
    "name": "Thanh Hóa",
    "zh_name": "清化",
    "country": "Vietnam",
    "aliases": [
      "清化",
      "Thanh Hóa"
    ]
  },
  {
    "id": 4217,
    "name": "Neftchi",
    "zh_name": "费尔干纳纳夫兹",
    "country": "Uzbekistan",
    "aliases": [
      "费尔干纳纳夫兹",
      "Neftchi"
    ]
  },
  {
    "id": 4462,
    "name": "Hong Kong FC",
    "zh_name": "港会",
    "country": "Hong-Kong",
    "aliases": [
      "港会",
      "Hong Kong FC"
    ]
  },
  {
    "id": 4905,
    "name": "Stellenbosch",
    "zh_name": "斯泰伦博斯",
    "country": "South-Africa",
    "aliases": [
      "斯泰伦博斯",
      "Stellenbosch"
    ]
  },
  {
    "id": 5242,
    "name": "Al Shorta",
    "zh_name": "巴格达警察",
    "country": "Iraq",
    "aliases": [
      "巴格达警察",
      "Al Shorta",
      "鲁萨法警察"
    ]
  },
  {
    "id": 6486,
    "name": "Bukovyna",
    "zh_name": "布科维纳",
    "country": "Ukraine",
    "aliases": [
      "布科维纳",
      "Bukovyna"
    ]
  },
  {
    "id": 6501,
    "name": "Veres Rivne",
    "zh_name": "维勒斯",
    "country": "Ukraine",
    "aliases": [
      "维勒斯",
      "Veres Rivne"
    ]
  },
  {
    "id": 10932,
    "name": "China PR U23",
    "zh_name": "中国23",
    "country": "China",
    "aliases": [
      "中国23",
      "China PR U23",
      "中国U23",
      "中国国奥",
      "中国男足U23",
      "中国亚运男足",
      "中国亚"
    ]
  },
  {
    "id": 12858,
    "name": "Sparta Lichtenberg",
    "zh_name": "利希滕贝格斯巴达",
    "country": "Germany",
    "aliases": [
      "利希滕贝格斯巴达",
      "Sparta Lichtenberg"
    ]
  },
  {
    "id": 12876,
    "name": "Tennis Borussia",
    "zh_name": "柏林网球",
    "country": "Germany",
    "aliases": [
      "柏林网球",
      "Tennis Borussia"
    ]
  },
  {
    "id": 15537,
    "name": "Sekhukhune United",
    "zh_name": "塞库胡内联",
    "country": "South-Africa",
    "aliases": [
      "塞库胡内联",
      "Sekhukhune United"
    ]
  },
  {
    "id": 17162,
    "name": "Livyi Bereh",
    "zh_name": "利维贝雷",
    "country": "Ukraine",
    "aliases": [
      "利维贝雷",
      "Livyi Bereh"
    ]
  },
  {
    "id": 20087,
    "name": "Syunik",
    "zh_name": "休尼克",
    "country": "Armenia",
    "aliases": [
      "休尼克",
      "Syunik"
    ]
  },
  {
    "id": 22244,
    "name": "Ellas Syros",
    "zh_name": "锡罗斯希腊人",
    "country": "Greece",
    "aliases": [
      "锡罗斯希腊人",
      "Ellas Syros"
    ]
  },
  {
    "id": 24757,
    "name": "Durban City",
    "zh_name": "德班城",
    "country": "South-Africa",
    "aliases": [
      "德班城",
      "Durban City"
    ]
  },
  {
    "id": 24759,
    "name": "Kruger United",
    "zh_name": "克鲁格联",
    "country": "South-Africa",
    "aliases": [
      "克鲁格联",
      "Kruger United"
    ]
  },
  {
    "id": 25017,
    "name": "Asteras Tripolis II",
    "zh_name": "特里波利斯之星B队",
    "country": "Greece",
    "aliases": [
      "特里波利斯之星B队",
      "Asteras Tripolis II"
    ]
  },
  {
    "id": 26601,
    "name": "Bắc Ninh",
    "zh_name": "北宁",
    "country": "Vietnam",
    "aliases": [
      "北宁",
      "Bắc Ninh"
    ]
  },
  {
    "id": 2669,
    "name": "Amazulu",
    "zh_name": "阿玛祖鲁",
    "country": "South-Africa",
    "aliases": [
      "阿玛祖鲁",
      "Amazulu"
    ]
  },
  {
    "id": 2693,
    "name": "Polokwane City",
    "zh_name": "波洛克瓦尼城",
    "country": "South-Africa",
    "aliases": [
      "波洛克瓦尼城",
      "Polokwane City"
    ]
  },
  {
    "id": 2909,
    "name": "Al Rayyan SC B",
    "zh_name": "赖扬B队",
    "country": "Qatar",
    "aliases": [
      "赖扬B队",
      "Al Rayyan SC B"
    ]
  },
  {
    "id": 3352,
    "name": "Penya Encarnada",
    "zh_name": "恩卡纳达",
    "country": "Andorra",
    "aliases": [
      "恩卡纳达",
      "Penya Encarnada"
    ]
  },
  {
    "id": 3354,
    "name": "Sporting Escaldes",
    "zh_name": "埃斯卡尔德斯体育",
    "country": "Andorra",
    "aliases": [
      "埃斯卡尔德斯体育",
      "Sporting Escaldes"
    ]
  },
  {
    "id": 3401,
    "name": "Nea Salamis",
    "zh_name": "新萨拉米斯",
    "country": "Cyprus",
    "aliases": [
      "新萨拉米斯",
      "Nea Salamis"
    ]
  },
  {
    "id": 3415,
    "name": "Olympiakos",
    "zh_name": "尼科西亚奥林匹亚科斯",
    "country": "Cyprus",
    "aliases": [
      "尼科西亚奥林匹亚科斯",
      "Olympiakos"
    ]
  },
  {
    "id": 3615,
    "name": "Chornomorets",
    "zh_name": "敖德萨黑海人",
    "country": "Ukraine",
    "aliases": [
      "敖德萨黑海人",
      "Chornomorets"
    ]
  },
  {
    "id": 3669,
    "name": "Da Nang",
    "zh_name": "岘港",
    "country": "Vietnam",
    "aliases": [
      "岘港",
      "Da Nang"
    ]
  },
  {
    "id": 4207,
    "name": "Warriors",
    "zh_name": "理文",
    "country": "Hong-Kong",
    "aliases": [
      "理文",
      "Warriors"
    ]
  },
  {
    "id": 4471,
    "name": "Shatin",
    "zh_name": "沙田",
    "country": "Hong-Kong",
    "aliases": [
      "沙田",
      "Shatin"
    ]
  },
  {
    "id": 7201,
    "name": "Southampton U21",
    "zh_name": "南安普敦U21",
    "country": "England",
    "aliases": [
      "南安普敦U21",
      "Southampton U21"
    ]
  },
  {
    "id": 7577,
    "name": "Al Waab",
    "zh_name": "阿尔瓦布",
    "country": "Qatar",
    "aliases": [
      "阿尔瓦布",
      "Al Waab"
    ]
  },
  {
    "id": 8074,
    "name": "TS Galaxy",
    "zh_name": "TS银河",
    "country": "South-Africa",
    "aliases": [
      "TS银河",
      "TS Galaxy"
    ]
  },
  {
    "id": 9167,
    "name": "Phu Dong",
    "zh_name": "富董",
    "country": "Vietnam",
    "aliases": [
      "富董",
      "Phu Dong"
    ]
  },
  {
    "id": 9351,
    "name": "BAK '07",
    "zh_name": "柏林AK07",
    "country": "Germany",
    "aliases": [
      "柏林AK07",
      "BAK '07"
    ]
  },
  {
    "id": 9354,
    "name": "Lichtenberg",
    "zh_name": "利希滕贝格",
    "country": "Germany",
    "aliases": [
      "利希滕贝格",
      "Lichtenberg"
    ]
  },
  {
    "id": 9356,
    "name": "Optik Rathenow",
    "zh_name": "拉特诺光学",
    "country": "Germany",
    "aliases": [
      "拉特诺光学",
      "Optik Rathenow"
    ]
  },
  {
    "id": 9932,
    "name": "Cannes",
    "zh_name": "戛纳",
    "country": "France",
    "aliases": [
      "戛纳",
      "Cannes"
    ]
  },
  {
    "id": 10960,
    "name": "Thailand U23",
    "zh_name": "泰国23",
    "country": "Thailand",
    "aliases": [
      "泰国23",
      "Thailand U23",
      "泰国U23",
      "泰国国奥",
      "泰国亚运男足",
      "泰国亚"
    ]
  },
  {
    "id": 11913,
    "name": "West Bromwich Albion U21",
    "zh_name": "西布朗U21",
    "country": "England",
    "aliases": [
      "西布朗U21",
      "West Bromwich Albion U21"
    ]
  },
  {
    "id": 12510,
    "name": "Italy U17",
    "zh_name": "意大利U17",
    "country": "Italy",
    "aliases": [
      "意大利U17",
      "Italy U17"
    ]
  },
  {
    "id": 12820,
    "name": "Neustrelitz",
    "zh_name": "诺伊施特雷利茨",
    "country": "Germany",
    "aliases": [
      "诺伊施特雷利茨",
      "Neustrelitz"
    ]
  },
  {
    "id": 14126,
    "name": "Omonia 29is Maiou",
    "zh_name": "奥莫尼亚5月29日",
    "country": "Cyprus",
    "aliases": [
      "奥莫尼亚5月29日",
      "Omonia 29is Maiou"
    ]
  },
  {
    "id": 14722,
    "name": "Makkabi",
    "zh_name": "柏林马卡比",
    "country": "Germany",
    "aliases": [
      "柏林马卡比",
      "Makkabi"
    ]
  },
  {
    "id": 17141,
    "name": "Reinickendorfer Fuchse",
    "zh_name": "莱尼肯多夫狐狸",
    "country": "Germany",
    "aliases": [
      "莱尼肯多夫狐狸",
      "Reinickendorfer Fuchse"
    ]
  },
  {
    "id": 18017,
    "name": "Olympiakos Piraeus II",
    "zh_name": "奥林匹亚B队",
    "country": "Greece",
    "aliases": [
      "奥林匹亚B队",
      "Olympiakos Piraeus II"
    ]
  },
  {
    "id": 20000,
    "name": "AFC Bournemouth U21",
    "zh_name": "伯恩茅斯U21",
    "country": "England",
    "aliases": [
      "伯恩茅斯U21",
      "AFC Bournemouth U21"
    ]
  },
  {
    "id": 22234,
    "name": "Milford FC",
    "zh_name": "米尔福德",
    "country": "South-Africa",
    "aliases": [
      "米尔福德",
      "Milford FC"
    ]
  },
  {
    "id": 22909,
    "name": "Siedenbollentin",
    "zh_name": "锡登博伦廷",
    "country": "Germany",
    "aliases": [
      "锡登博伦廷",
      "Siedenbollentin"
    ]
  },
  {
    "id": 22912,
    "name": "Union Klosterfelde",
    "zh_name": "克洛斯特费尔德联",
    "country": "Germany",
    "aliases": [
      "克洛斯特费尔德联",
      "Union Klosterfelde"
    ]
  },
  {
    "id": 27373,
    "name": "Kelantan Red Warrior FC",
    "zh_name": "吉兰丹红勇士",
    "country": "Malaysia",
    "aliases": [
      "吉兰丹红勇士",
      "Kelantan Red Warrior FC"
    ]
  },
  {
    "id": 1654,
    "name": "FC Lok Stendal",
    "zh_name": "施滕达尔火车头",
    "country": "Germany",
    "aliases": [
      "施滕达尔火车头",
      "FC Lok Stendal"
    ]
  },
  {
    "id": 2035,
    "name": "UN Kaerjeng 97",
    "zh_name": "凯尔任97",
    "country": "Luxembourg",
    "aliases": [
      "凯尔任97",
      "UN Kaerjeng 97"
    ]
  },
  {
    "id": 2040,
    "name": "US Hostert",
    "zh_name": "霍斯特尔特",
    "country": "Luxembourg",
    "aliases": [
      "霍斯特尔特",
      "US Hostert"
    ]
  },
  {
    "id": 2042,
    "name": "Etzella Ettelbruck",
    "zh_name": "埃策拉",
    "country": "Luxembourg",
    "aliases": [
      "埃策拉",
      "Etzella Ettelbruck"
    ]
  },
  {
    "id": 2253,
    "name": "Hapoel Haifa",
    "zh_name": "海法工人",
    "country": "Israel",
    "aliases": [
      "海法工人",
      "Hapoel Haifa"
    ]
  },
  {
    "id": 2502,
    "name": "Negeri Sembilan",
    "zh_name": "森美兰",
    "country": "Malaysia",
    "aliases": [
      "森美兰",
      "Negeri Sembilan"
    ]
  },
  {
    "id": 2894,
    "name": "Al Kharaitiyat",
    "zh_name": "阿尔哈赖提亚特",
    "country": "Qatar",
    "aliases": [
      "阿尔哈赖提亚特",
      "Al Kharaitiyat"
    ]
  },
  {
    "id": 2899,
    "name": "UMM Salal",
    "zh_name": "乌姆沙拉尔",
    "country": "Qatar",
    "aliases": [
      "乌姆沙拉尔",
      "UMM Salal"
    ]
  },
  {
    "id": 2902,
    "name": "Muaither SC",
    "zh_name": "穆艾德尔",
    "country": "Qatar",
    "aliases": [
      "穆艾德尔",
      "Muaither SC"
    ]
  },
  {
    "id": 2925,
    "name": "Al Bidda SC",
    "zh_name": "阿尔比达",
    "country": "Qatar",
    "aliases": [
      "阿尔比达",
      "Al Bidda SC"
    ]
  },
  {
    "id": 3344,
    "name": "Ordino",
    "zh_name": "奥尔迪诺",
    "country": "Andorra",
    "aliases": [
      "奥尔迪诺",
      "Ordino"
    ]
  },
  {
    "id": 3346,
    "name": "Carroi",
    "zh_name": "卡罗伊",
    "country": "Andorra",
    "aliases": [
      "卡罗伊",
      "Carroi"
    ]
  },
  {
    "id": 3353,
    "name": "Ranger's",
    "zh_name": "安道尔游骑兵",
    "country": "Andorra",
    "aliases": [
      "安道尔游骑兵",
      "Ranger's"
    ]
  },
  {
    "id": 4200,
    "name": "Albirex Niigata S",
    "zh_name": "新加坡新潟天鹅",
    "country": "Singapore",
    "aliases": [
      "新加坡新潟天鹅",
      "Albirex Niigata S"
    ]
  },
  {
    "id": 4203,
    "name": "Geylang International",
    "zh_name": "芽笼国际",
    "country": "Singapore",
    "aliases": [
      "芽笼国际",
      "Geylang International"
    ]
  },
  {
    "id": 4467,
    "name": "Eastern District",
    "zh_name": "东区",
    "country": "Hong-Kong",
    "aliases": [
      "东区",
      "Eastern District"
    ]
  },
  {
    "id": 4912,
    "name": "Khorfakkan",
    "zh_name": "豪尔费坎",
    "country": "United-Arab-Emirates",
    "aliases": [
      "豪尔费坎",
      "Khorfakkan"
    ]
  },
  {
    "id": 10077,
    "name": "Tanjong Pagar",
    "zh_name": "丹戎巴葛联",
    "country": "Singapore",
    "aliases": [
      "丹戎巴葛联",
      "Tanjong Pagar"
    ]
  },
  {
    "id": 10155,
    "name": "Al Nasr",
    "zh_name": "阿尔纳斯尔",
    "country": "United-Arab-Emirates",
    "aliases": [
      "阿尔纳斯尔",
      "Al Nasr"
    ]
  },
  {
    "id": 10430,
    "name": "Imigresen",
    "zh_name": "马来西亚移民局",
    "country": "Malaysia",
    "aliases": [
      "马来西亚移民局",
      "Imigresen"
    ]
  },
  {
    "id": 10963,
    "name": "Uzbekistan U23",
    "zh_name": "乌兹别23",
    "country": "Uzbekistan",
    "aliases": [
      "乌兹别23",
      "Uzbekistan U23",
      "乌兹别克斯坦U23",
      "乌兹别克U23",
      "乌兹别克斯坦23",
      "乌兹别克23",
      "乌兹别克斯坦国奥",
      "乌兹别克亚运男足"
    ]
  },
  {
    "id": 12759,
    "name": "Eintracht Mahlsdorf",
    "zh_name": "马尔斯多夫",
    "country": "Germany",
    "aliases": [
      "马尔斯多夫",
      "Eintracht Mahlsdorf"
    ]
  },
  {
    "id": 13946,
    "name": "Anker Wismar",
    "zh_name": "维斯马安克",
    "country": "Germany",
    "aliases": [
      "维斯马安克",
      "Anker Wismar"
    ]
  },
  {
    "id": 14726,
    "name": "Mecklenburg Schwerin",
    "zh_name": "梅克伦堡什未林",
    "country": "Germany",
    "aliases": [
      "梅克伦堡什未林",
      "Mecklenburg Schwerin"
    ]
  },
  {
    "id": 16119,
    "name": "Hansa Rostock II",
    "zh_name": "罗斯托克B队",
    "country": "Germany",
    "aliases": [
      "罗斯托克B队",
      "Hansa Rostock II"
    ]
  },
  {
    "id": 17972,
    "name": "Republic of Ireland U17",
    "zh_name": "爱尔兰U17",
    "country": "Ireland",
    "aliases": [
      "爱尔兰U17",
      "Republic of Ireland U17"
    ]
  },
  {
    "id": 19195,
    "name": "Esperança d'Andorra",
    "zh_name": "安道尔希望",
    "country": "Andorra",
    "aliases": [
      "安道尔希望",
      "Esperança d'Andorra"
    ]
  },
  {
    "id": 27343,
    "name": "Casa de Portugal",
    "zh_name": "葡萄牙之家",
    "country": "Andorra",
    "aliases": [
      "葡萄牙之家",
      "Casa de Portugal"
    ]
  },
  {
    "id": 597,
    "name": "Lokomotiv Moscow",
    "zh_name": "莫斯科火车头",
    "country": "World",
    "aliases": [
      "莫斯科火车头",
      "Lokomotiv Moscow"
    ]
  },
  {
    "id": 683,
    "name": "Dunav Ruse",
    "zh_name": "鲁塞多瑙",
    "country": "Bulgaria",
    "aliases": [
      "鲁塞多瑙",
      "Dunav Ruse"
    ]
  },
  {
    "id": 1720,
    "name": "Japan W",
    "zh_name": "日本女",
    "country": "Japan",
    "aliases": [
      "日本女",
      "Japan W",
      "日本女足"
    ]
  },
  {
    "id": 1723,
    "name": "China W",
    "zh_name": "中国女",
    "country": "China",
    "aliases": [
      "中国女",
      "China W",
      "中国女足",
      "中国国家女子足球队"
    ]
  },
  {
    "id": 1728,
    "name": "South Korea W",
    "zh_name": "韩国女",
    "country": "South-Korea",
    "aliases": [
      "韩国女",
      "South Korea W",
      "韩国女足"
    ]
  },
  {
    "id": 2033,
    "name": "US Rumelange",
    "zh_name": "吕默朗日",
    "country": "Luxembourg",
    "aliases": [
      "吕默朗日",
      "US Rumelange"
    ]
  },
  {
    "id": 2034,
    "name": "AS Jeunesse Esch",
    "zh_name": "埃施青年",
    "country": "Luxembourg",
    "aliases": [
      "埃施青年",
      "AS Jeunesse Esch"
    ]
  },
  {
    "id": 2038,
    "name": "Victoria Rosport",
    "zh_name": "罗斯波特维多利亚",
    "country": "Luxembourg",
    "aliases": [
      "罗斯波特维多利亚",
      "Victoria Rosport"
    ]
  },
  {
    "id": 2505,
    "name": "Sabah FA",
    "zh_name": "沙巴",
    "country": "Malaysia",
    "aliases": [
      "沙巴",
      "Sabah FA"
    ]
  },
  {
    "id": 2518,
    "name": "Terengganu",
    "zh_name": "登嘉楼",
    "country": "Malaysia",
    "aliases": [
      "登嘉楼",
      "Terengganu"
    ]
  },
  {
    "id": 2873,
    "name": "Al-Dhafra",
    "zh_name": "阿尔达弗拉",
    "country": "United-Arab-Emirates",
    "aliases": [
      "阿尔达弗拉",
      "Al-Dhafra"
    ]
  },
  {
    "id": 2876,
    "name": "Al-Ittihad Kalba",
    "zh_name": "伊蒂哈德卡尔巴",
    "country": "United-Arab-Emirates",
    "aliases": [
      "伊蒂哈德卡尔巴",
      "Al-Ittihad Kalba"
    ]
  },
  {
    "id": 2879,
    "name": "Ajman",
    "zh_name": "阿治曼",
    "country": "United-Arab-Emirates",
    "aliases": [
      "阿治曼",
      "Ajman"
    ]
  },
  {
    "id": 2901,
    "name": "Al-Khor",
    "zh_name": "阿尔豪尔",
    "country": "Qatar",
    "aliases": [
      "阿尔豪尔",
      "Al-Khor"
    ]
  },
  {
    "id": 3463,
    "name": "East Bengal",
    "zh_name": "东孟加拉",
    "country": "World",
    "aliases": [
      "东孟加拉",
      "East Bengal"
    ]
  },
  {
    "id": 4201,
    "name": "Balestier Khalsa",
    "zh_name": "马里士他卡沙",
    "country": "Singapore",
    "aliases": [
      "马里士他卡沙",
      "Balestier Khalsa"
    ]
  },
  {
    "id": 4205,
    "name": "Hougang United",
    "zh_name": "后港联",
    "country": "Singapore",
    "aliases": [
      "后港联",
      "Hougang United"
    ]
  },
  {
    "id": 4456,
    "name": "Southern District",
    "zh_name": "冠忠南区",
    "country": "Hong-Kong",
    "aliases": [
      "冠忠南区",
      "Southern District"
    ]
  },
  {
    "id": 4489,
    "name": "Hapoel Ramat Gan",
    "zh_name": "拉马特甘工人",
    "country": "Israel",
    "aliases": [
      "拉马特甘工人",
      "Hapoel Ramat Gan"
    ]
  },
  {
    "id": 4505,
    "name": "Maccabi Netanya",
    "zh_name": "内坦亚马卡比",
    "country": "Israel",
    "aliases": [
      "内坦亚马卡比",
      "Maccabi Netanya"
    ]
  },
  {
    "id": 4660,
    "name": "Spartak Varna",
    "zh_name": "瓦尔纳斯巴达",
    "country": "Bulgaria",
    "aliases": [
      "瓦尔纳斯巴达",
      "Spartak Varna"
    ]
  },
  {
    "id": 6181,
    "name": "Ironi Tiberias",
    "zh_name": "伊罗尼太巴列",
    "country": "Israel",
    "aliases": [
      "伊罗尼太巴列",
      "Ironi Tiberias"
    ]
  },
  {
    "id": 10176,
    "name": "Japan U23",
    "zh_name": "日本23",
    "country": "Japan",
    "aliases": [
      "日本23",
      "Japan U23",
      "日本U23",
      "日本国奥",
      "日本亚运男足",
      "日本亚"
    ]
  },
  {
    "id": 11906,
    "name": "Wiltz",
    "zh_name": "维尔茨",
    "country": "Luxembourg",
    "aliases": [
      "维尔茨",
      "Wiltz"
    ]
  },
  {
    "id": 11911,
    "name": "Stoke City U21",
    "zh_name": "斯托克城U21",
    "country": "England",
    "aliases": [
      "斯托克城U21",
      "Stoke City U21"
    ]
  },
  {
    "id": 15900,
    "name": "Résidence Walferdange",
    "zh_name": "瓦尔费当日",
    "country": "Luxembourg",
    "aliases": [
      "瓦尔费当日",
      "Résidence Walferdange"
    ]
  },
  {
    "id": 19744,
    "name": "Blackburn Rovers U21",
    "zh_name": "布莱克本U21",
    "country": "England",
    "aliases": [
      "布莱克本U21",
      "Blackburn Rovers U21"
    ]
  },
  {
    "id": 19745,
    "name": "Derby County U21",
    "zh_name": "德比郡U21",
    "country": "England",
    "aliases": [
      "德比郡U21",
      "Derby County U21"
    ]
  },
  {
    "id": 20081,
    "name": "Burnley U21",
    "zh_name": "伯恩利U21",
    "country": "England",
    "aliases": [
      "伯恩利U21",
      "Burnley U21"
    ]
  },
  {
    "id": 20392,
    "name": "Kowloon City",
    "zh_name": "九龙城",
    "country": "Hong-Kong",
    "aliases": [
      "九龙城",
      "Kowloon City"
    ]
  },
  {
    "id": 21038,
    "name": "Melaka",
    "zh_name": "马六甲",
    "country": "Malaysia",
    "aliases": [
      "马六甲",
      "Melaka"
    ]
  },
  {
    "id": 353,
    "name": "Cardiff MET",
    "zh_name": "卡迪夫都市大学",
    "country": "Wales",
    "aliases": [
      "卡迪夫都市大学",
      "Cardiff MET"
    ]
  },
  {
    "id": 361,
    "name": "Barry Town",
    "zh_name": "巴里城",
    "country": "Wales",
    "aliases": [
      "巴里城",
      "Barry Town"
    ]
  },
  {
    "id": 362,
    "name": "Llandudno",
    "zh_name": "兰迪德诺",
    "country": "Wales",
    "aliases": [
      "兰迪德诺",
      "Llandudno"
    ]
  },
  {
    "id": 655,
    "name": "AS Trencin",
    "zh_name": "特伦钦",
    "country": "Slovakia",
    "aliases": [
      "特伦钦",
      "AS Trencin"
    ]
  },
  {
    "id": 854,
    "name": "Slavia Sofia",
    "zh_name": "索菲亚斯拉维亚",
    "country": "Bulgaria",
    "aliases": [
      "索菲亚斯拉维亚",
      "Slavia Sofia"
    ]
  },
  {
    "id": 2202,
    "name": "Cambrian & Clydach",
    "zh_name": "坎布里安克莱达赫",
    "country": "Wales",
    "aliases": [
      "坎布里安克莱达赫",
      "Cambrian & Clydach"
    ]
  },
  {
    "id": 2642,
    "name": "Zemun",
    "zh_name": "泽蒙",
    "country": "Serbia",
    "aliases": [
      "泽蒙",
      "Zemun"
    ]
  },
  {
    "id": 2703,
    "name": "Aluminium Arak",
    "zh_name": "阿拉克铝业",
    "country": "Iran",
    "aliases": [
      "阿拉克铝业",
      "Aluminium Arak"
    ]
  },
  {
    "id": 2734,
    "name": "Foolad FC",
    "zh_name": "胡齐斯坦钢铁",
    "country": "Iran",
    "aliases": [
      "胡齐斯坦钢铁",
      "Foolad FC"
    ]
  },
  {
    "id": 2741,
    "name": "Paykan",
    "zh_name": "佩坎",
    "country": "Iran",
    "aliases": [
      "佩坎",
      "Paykan"
    ]
  },
  {
    "id": 2742,
    "name": "Persepolis FC",
    "zh_name": "波斯波利斯",
    "country": "Iran",
    "aliases": [
      "波斯波利斯",
      "Persepolis FC"
    ]
  },
  {
    "id": 2893,
    "name": "Al Shahaniya",
    "zh_name": "沙赫尼亚",
    "country": "Qatar",
    "aliases": [
      "沙赫尼亚",
      "Al Shahaniya"
    ]
  },
  {
    "id": 2911,
    "name": "Al-Gharafa B",
    "zh_name": "加拉法B队",
    "country": "Qatar",
    "aliases": [
      "加拉法B队",
      "Al-Gharafa B"
    ]
  },
  {
    "id": 3533,
    "name": "Al Fahaheel",
    "zh_name": "法哈希尔",
    "country": "Kuwait",
    "aliases": [
      "法哈希尔",
      "Al Fahaheel"
    ]
  },
  {
    "id": 4208,
    "name": "Young Lions",
    "zh_name": "幼狮",
    "country": "Singapore",
    "aliases": [
      "幼狮",
      "Young Lions"
    ]
  },
  {
    "id": 4486,
    "name": "Hapoel Katamon",
    "zh_name": "耶路撒冷工人",
    "country": "Israel",
    "aliases": [
      "耶路撒冷工人",
      "Hapoel Katamon"
    ]
  },
  {
    "id": 4488,
    "name": "Hapoel Petah Tikva",
    "zh_name": "佩塔提克瓦工人",
    "country": "Israel",
    "aliases": [
      "佩塔提克瓦工人",
      "Hapoel Petah Tikva"
    ]
  },
  {
    "id": 5387,
    "name": "Boeung Ket",
    "zh_name": "万吉吴哥",
    "country": "Cambodia",
    "aliases": [
      "万吉吴哥",
      "Boeung Ket"
    ]
  },
  {
    "id": 5389,
    "name": "Kirivong Sok Sen Chey",
    "zh_name": "基里翁索森切",
    "country": "Cambodia",
    "aliases": [
      "基里翁索森切",
      "Kirivong Sok Sen Chey"
    ]
  },
  {
    "id": 5566,
    "name": "NagaWorld",
    "zh_name": "金界",
    "country": "Cambodia",
    "aliases": [
      "金界",
      "NagaWorld"
    ]
  },
  {
    "id": 5611,
    "name": "Colwyn Bay",
    "zh_name": "科尔温湾",
    "country": "Wales",
    "aliases": [
      "科尔温湾",
      "Colwyn Bay"
    ]
  },
  {
    "id": 6459,
    "name": "Holywell",
    "zh_name": "霍利韦尔",
    "country": "Wales",
    "aliases": [
      "霍利韦尔",
      "Holywell"
    ]
  },
  {
    "id": 7200,
    "name": "Norwich City U21",
    "zh_name": "诺维奇U21",
    "country": "England",
    "aliases": [
      "诺维奇U21",
      "Norwich City U21"
    ]
  },
  {
    "id": 11909,
    "name": "Al Shamal II",
    "zh_name": "阿尔沙马尔B队",
    "country": "Qatar",
    "aliases": [
      "阿尔沙马尔B队",
      "Al Shamal II"
    ]
  },
  {
    "id": 11910,
    "name": "Middlesbrough U21",
    "zh_name": "米堡U21",
    "country": "England",
    "aliases": [
      "米堡U21",
      "Middlesbrough U21"
    ]
  },
  {
    "id": 12520,
    "name": "Spain U17",
    "zh_name": "西班牙U17",
    "country": "Spain",
    "aliases": [
      "西班牙U17",
      "Spain U17"
    ]
  },
  {
    "id": 18159,
    "name": "Shams Azar Qazvin",
    "zh_name": "沙姆斯阿扎尔加兹温",
    "country": "Iran",
    "aliases": [
      "沙姆斯阿扎尔加兹温",
      "Shams Azar Qazvin"
    ]
  },
  {
    "id": 21232,
    "name": "Arkadag",
    "zh_name": "阿尔卡达格",
    "country": "Turkmenistan",
    "aliases": [
      "阿尔卡达格",
      "Arkadag"
    ]
  },
  {
    "id": 24520,
    "name": "Life Sihanoukville",
    "zh_name": "西哈努克生命",
    "country": "Cambodia",
    "aliases": [
      "西哈努克生命",
      "Life Sihanoukville"
    ]
  },
  {
    "id": 612,
    "name": "Suduva Marijampole",
    "zh_name": "苏杜瓦",
    "country": "Lithuania",
    "aliases": [
      "苏杜瓦",
      "Suduva Marijampole"
    ]
  },
  {
    "id": 2188,
    "name": "Ammanford AFC",
    "zh_name": "阿曼福德",
    "country": "Wales",
    "aliases": [
      "阿曼福德",
      "Ammanford AFC"
    ]
  },
  {
    "id": 2637,
    "name": "Macva",
    "zh_name": "马奇瓦",
    "country": "Serbia",
    "aliases": [
      "马奇瓦",
      "Macva"
    ]
  },
  {
    "id": 2713,
    "name": "Fajr Sepasi",
    "zh_name": "法吉尔塞帕西",
    "country": "Iran",
    "aliases": [
      "法吉尔塞帕西",
      "Fajr Sepasi"
    ]
  },
  {
    "id": 2716,
    "name": "Kheybar Khorramabad",
    "zh_name": "海巴尔霍拉马巴德",
    "country": "Iran",
    "aliases": [
      "海巴尔霍拉马巴德",
      "Kheybar Khorramabad"
    ]
  },
  {
    "id": 2739,
    "name": "Esteghlal Khuzestan",
    "zh_name": "胡齐斯坦独立",
    "country": "Iran",
    "aliases": [
      "胡齐斯坦独立",
      "Esteghlal Khuzestan"
    ]
  },
  {
    "id": 3229,
    "name": "Stade Briochin",
    "zh_name": "圣布里厄",
    "country": "France",
    "aliases": [
      "圣布里厄",
      "Stade Briochin"
    ]
  },
  {
    "id": 3532,
    "name": "Al Arabi",
    "zh_name": "科威特阿拉比",
    "country": "Kuwait",
    "aliases": [
      "科威特阿拉比",
      "Al Arabi"
    ]
  },
  {
    "id": 3537,
    "name": "Al Qadsia",
    "zh_name": "科威特卡迪西亚",
    "country": "Kuwait",
    "aliases": [
      "科威特卡迪西亚",
      "Al Qadsia"
    ]
  },
  {
    "id": 3540,
    "name": "Kazma",
    "zh_name": "卡兹玛",
    "country": "Kuwait",
    "aliases": [
      "卡兹玛",
      "Kazma"
    ]
  },
  {
    "id": 3542,
    "name": "Al Sahel",
    "zh_name": "科威特萨赫勒",
    "country": "Kuwait",
    "aliases": [
      "科威特萨赫勒",
      "Al Sahel"
    ]
  },
  {
    "id": 3543,
    "name": "Al Sulaibikhat",
    "zh_name": "苏莱比哈特",
    "country": "Kuwait",
    "aliases": [
      "苏莱比哈特",
      "Al Sulaibikhat"
    ]
  },
  {
    "id": 3548,
    "name": "Podbrezová",
    "zh_name": "波德布雷佐瓦",
    "country": "Slovakia",
    "aliases": [
      "波德布雷佐瓦",
      "Podbrezová"
    ]
  },
  {
    "id": 4153,
    "name": "Valmiera / BSS",
    "zh_name": "瓦尔米耶拉",
    "country": "World",
    "aliases": [
      "瓦尔米耶拉",
      "Valmiera / BSS"
    ]
  },
  {
    "id": 4481,
    "name": "Bnei Sakhnin",
    "zh_name": "萨赫宁之子",
    "country": "Israel",
    "aliases": [
      "萨赫宁之子",
      "Bnei Sakhnin"
    ]
  },
  {
    "id": 4531,
    "name": "Al Faisaly",
    "zh_name": "约旦费萨利",
    "country": "World",
    "aliases": [
      "约旦费萨利",
      "Al Faisaly"
    ]
  },
  {
    "id": 5385,
    "name": "Angkor Tiger",
    "zh_name": "吴哥老虎",
    "country": "Cambodia",
    "aliases": [
      "吴哥老虎",
      "Angkor Tiger"
    ]
  },
  {
    "id": 5391,
    "name": "National Defense",
    "zh_name": "柬埔寨国防部",
    "country": "Cambodia",
    "aliases": [
      "柬埔寨国防部",
      "National Defense"
    ]
  },
  {
    "id": 6401,
    "name": "North District",
    "zh_name": "北区",
    "country": "Hong-Kong",
    "aliases": [
      "北区",
      "North District"
    ]
  },
  {
    "id": 6479,
    "name": "Trefelin",
    "zh_name": "特雷费林",
    "country": "Wales",
    "aliases": [
      "特雷费林",
      "Trefelin"
    ]
  },
  {
    "id": 7151,
    "name": "Verspah Oita",
    "zh_name": "大分红温泉",
    "country": "Japan",
    "aliases": [
      "大分红温泉",
      "Verspah Oita"
    ]
  },
  {
    "id": 8212,
    "name": "North Macedonia U21",
    "zh_name": "北马其顿U21",
    "country": "Macedonia",
    "aliases": [
      "北马其顿U21",
      "North Macedonia U21"
    ]
  },
  {
    "id": 10342,
    "name": "Norway U19",
    "zh_name": "挪威U19",
    "country": "Norway",
    "aliases": [
      "挪威U19",
      "Norway U19"
    ]
  },
  {
    "id": 11914,
    "name": "Reading U21",
    "zh_name": "雷丁U21",
    "country": "England",
    "aliases": [
      "雷丁U21",
      "Reading U21"
    ]
  },
  {
    "id": 21735,
    "name": "Dangkor Senchey",
    "zh_name": "丹科森切",
    "country": "Cambodia",
    "aliases": [
      "丹科森切",
      "Dangkor Senchey"
    ]
  },
  {
    "id": 22321,
    "name": "Dubai United",
    "zh_name": "迪拜联合",
    "country": "United-Arab-Emirates",
    "aliases": [
      "迪拜联合",
      "Dubai United"
    ]
  },
  {
    "id": 26303,
    "name": "Kompong Dewa",
    "zh_name": "磅德瓦",
    "country": "Cambodia",
    "aliases": [
      "磅德瓦",
      "Kompong Dewa"
    ]
  },
  {
    "id": 621,
    "name": "Krasnodar",
    "zh_name": "克拉斯诺达尔",
    "country": "World",
    "aliases": [
      "克拉斯诺达尔",
      "Krasnodar"
    ]
  },
  {
    "id": 1002,
    "name": "Sivasspor",
    "zh_name": "锡瓦斯体育",
    "country": "Turkey",
    "aliases": [
      "锡瓦斯体育",
      "Sivasspor"
    ]
  },
  {
    "id": 2201,
    "name": "Briton Ferry",
    "zh_name": "布里顿费里",
    "country": "Wales",
    "aliases": [
      "布里顿费里",
      "Briton Ferry"
    ]
  },
  {
    "id": 2336,
    "name": "Magallanes",
    "zh_name": "麦哲伦",
    "country": "Chile",
    "aliases": [
      "麦哲伦",
      "Magallanes"
    ]
  },
  {
    "id": 2717,
    "name": "Malavan",
    "zh_name": "马拉万",
    "country": "Iran",
    "aliases": [
      "马拉万",
      "Malavan"
    ]
  },
  {
    "id": 2719,
    "name": "Nassaji Mazandaran",
    "zh_name": "马赞德兰纳萨基",
    "country": "Iran",
    "aliases": [
      "马赞德兰纳萨基",
      "Nassaji Mazandaran"
    ]
  },
  {
    "id": 2743,
    "name": "Sanat Naft",
    "zh_name": "阿巴丹石油",
    "country": "Iran",
    "aliases": [
      "阿巴丹石油",
      "Sanat Naft"
    ]
  },
  {
    "id": 2869,
    "name": "Hatta SC",
    "zh_name": "哈塔",
    "country": "United-Arab-Emirates",
    "aliases": [
      "哈塔",
      "Hatta SC"
    ]
  },
  {
    "id": 2877,
    "name": "Baniyas SC",
    "zh_name": "巴尼亚斯",
    "country": "United-Arab-Emirates",
    "aliases": [
      "巴尼亚斯",
      "Baniyas SC"
    ]
  },
  {
    "id": 3123,
    "name": "Thaon",
    "zh_name": "塔昂",
    "country": "France",
    "aliases": [
      "塔昂",
      "Thaon"
    ]
  },
  {
    "id": 3536,
    "name": "Al Nasar",
    "zh_name": "科威特胜利",
    "country": "Kuwait",
    "aliases": [
      "科威特胜利",
      "Al Nasar"
    ]
  },
  {
    "id": 3538,
    "name": "Al Salmiyah",
    "zh_name": "萨尔米亚",
    "country": "Kuwait",
    "aliases": [
      "萨尔米亚",
      "Al Salmiyah"
    ]
  },
  {
    "id": 3539,
    "name": "Al Tadhamon",
    "zh_name": "科威特塔达蒙",
    "country": "Kuwait",
    "aliases": [
      "科威特塔达蒙",
      "Al Tadhamon"
    ]
  },
  {
    "id": 4537,
    "name": "Al Wihdat",
    "zh_name": "安曼联",
    "country": "Jordan",
    "aliases": [
      "安曼联",
      "Al Wihdat",
      "维达特"
    ]
  },
  {
    "id": 4909,
    "name": "Airbus UK",
    "zh_name": "空中巴士",
    "country": "Wales",
    "aliases": [
      "空中巴士",
      "Airbus UK"
    ]
  },
  {
    "id": 5397,
    "name": "Visakha",
    "zh_name": "维萨卡",
    "country": "Cambodia",
    "aliases": [
      "维萨卡",
      "Visakha"
    ]
  },
  {
    "id": 8015,
    "name": "Shan United",
    "zh_name": "掸联",
    "country": "Myanmar",
    "aliases": [
      "掸联",
      "Shan United"
    ]
  },
  {
    "id": 8194,
    "name": "France U21",
    "zh_name": "法国U21",
    "country": "France",
    "aliases": [
      "法国U21",
      "France U21"
    ]
  },
  {
    "id": 8201,
    "name": "Italy U21",
    "zh_name": "意大利U21",
    "country": "Italy",
    "aliases": [
      "意大利U21",
      "Italy U21"
    ]
  },
  {
    "id": 12500,
    "name": "Argentina U17",
    "zh_name": "阿根廷U17",
    "country": "Argentina",
    "aliases": [
      "阿根廷U17",
      "Argentina U17"
    ]
  },
  {
    "id": 17949,
    "name": "England U17",
    "zh_name": "英格兰U17",
    "country": "England",
    "aliases": [
      "英格兰U17",
      "England U17"
    ]
  },
  {
    "id": 20299,
    "name": "Chadormalu SC",
    "zh_name": "查多马卢",
    "country": "Iran",
    "aliases": [
      "查多马卢",
      "Chadormalu SC"
    ]
  },
  {
    "id": 26471,
    "name": "BC Rangers",
    "zh_name": "标准流浪",
    "country": "Hong-Kong",
    "aliases": [
      "标准流浪",
      "BC Rangers"
    ]
  },
  {
    "id": 245,
    "name": "Mafra",
    "zh_name": "马夫拉",
    "country": "Portugal",
    "aliases": [
      "马夫拉",
      "Mafra"
    ]
  },
  {
    "id": 626,
    "name": "Fola Esch",
    "zh_name": "埃施福拉",
    "country": "World",
    "aliases": [
      "埃施福拉",
      "Fola Esch"
    ]
  },
  {
    "id": 856,
    "name": "Septemvri Sofia",
    "zh_name": "索菲亚九月",
    "country": "Bulgaria",
    "aliases": [
      "索菲亚九月",
      "Septemvri Sofia"
    ]
  },
  {
    "id": 859,
    "name": "Botev Vratsa",
    "zh_name": "弗拉察博特夫",
    "country": "Bulgaria",
    "aliases": [
      "弗拉察博特夫",
      "Botev Vratsa"
    ]
  },
  {
    "id": 1134,
    "name": "Internacional de Bogota",
    "zh_name": "波哥大国际",
    "country": "Colombia",
    "aliases": [
      "波哥大国际",
      "Internacional de Bogota"
    ]
  },
  {
    "id": 1308,
    "name": "Les Herbiers",
    "zh_name": "莱塞比耶",
    "country": "France",
    "aliases": [
      "莱塞比耶",
      "Les Herbiers"
    ]
  },
  {
    "id": 1416,
    "name": "Lokomotiv Sofia",
    "zh_name": "索菲亚火车头",
    "country": "Bulgaria",
    "aliases": [
      "索菲亚火车头",
      "Lokomotiv Sofia"
    ]
  },
  {
    "id": 2254,
    "name": "Radnicki NIS",
    "zh_name": "尼什拉德尼奇",
    "country": "Serbia",
    "aliases": [
      "尼什拉德尼奇",
      "Radnicki NIS"
    ]
  },
  {
    "id": 2738,
    "name": "ZOB Ahan",
    "zh_name": "佐布阿汉",
    "country": "Iran",
    "aliases": [
      "佐布阿汉",
      "ZOB Ahan"
    ]
  },
  {
    "id": 3187,
    "name": "Hauts Lyonnais",
    "zh_name": "上里昂",
    "country": "France",
    "aliases": [
      "上里昂",
      "Hauts Lyonnais"
    ]
  },
  {
    "id": 3534,
    "name": "Al Jahra",
    "zh_name": "杰赫拉",
    "country": "Kuwait",
    "aliases": [
      "杰赫拉",
      "Al Jahra"
    ]
  },
  {
    "id": 3541,
    "name": "Al Shabab",
    "zh_name": "科威特青年",
    "country": "Kuwait",
    "aliases": [
      "科威特青年",
      "Al Shabab"
    ]
  },
  {
    "id": 4757,
    "name": "Leça",
    "zh_name": "莱萨",
    "country": "Portugal",
    "aliases": [
      "莱萨",
      "Leça"
    ]
  },
  {
    "id": 4872,
    "name": "Atlético CP",
    "zh_name": "葡萄牙竞技",
    "country": "Portugal",
    "aliases": [
      "葡萄牙竞技",
      "Atlético CP"
    ]
  },
  {
    "id": 5614,
    "name": "Flint Town United",
    "zh_name": "弗林特城联",
    "country": "Wales",
    "aliases": [
      "弗林特城联",
      "Flint Town United"
    ]
  },
  {
    "id": 8193,
    "name": "Finland U21",
    "zh_name": "芬兰U21",
    "country": "Finland",
    "aliases": [
      "芬兰U21",
      "Finland U21"
    ]
  },
  {
    "id": 8198,
    "name": "Greece U21",
    "zh_name": "希腊U21",
    "country": "Greece",
    "aliases": [
      "希腊U21",
      "Greece U21"
    ]
  },
  {
    "id": 8202,
    "name": "Kazakhstan U21",
    "zh_name": "哈萨克斯坦U21",
    "country": "Kazakhstan",
    "aliases": [
      "哈萨克斯坦U21",
      "Kazakhstan U21"
    ]
  },
  {
    "id": 8203,
    "name": "Kosovo U21",
    "zh_name": "科索沃U21",
    "country": "USA",
    "aliases": [
      "科索沃U21",
      "Kosovo U21"
    ]
  },
  {
    "id": 8217,
    "name": "Republic of Ireland U21",
    "zh_name": "爱尔兰U21",
    "country": "Ireland",
    "aliases": [
      "爱尔兰U21",
      "Republic of Ireland U21"
    ]
  },
  {
    "id": 8228,
    "name": "Ukraine U21",
    "zh_name": "乌克兰U21",
    "country": "Ukraine",
    "aliases": [
      "乌克兰U21",
      "Ukraine U21"
    ]
  },
  {
    "id": 10184,
    "name": "UAE U23",
    "zh_name": "阿联酋23",
    "country": "United-Arab-Emirates",
    "aliases": [
      "阿联酋23",
      "UAE U23",
      "阿联酋U23",
      "阿联酋国奥",
      "阿联酋亚运男足",
      "阿联酋亚"
    ]
  },
  {
    "id": 10388,
    "name": "Mes Shahr-e Babak",
    "zh_name": "沙赫尔巴巴克铜业",
    "country": "Iran",
    "aliases": [
      "沙赫尔巴巴克铜业",
      "Mes Shahr-e Babak"
    ]
  },
  {
    "id": 12502,
    "name": "Brazil U17",
    "zh_name": "巴西U17",
    "country": "Brazil",
    "aliases": [
      "巴西U17",
      "Brazil U17"
    ]
  },
  {
    "id": 16137,
    "name": "Mons Calpe",
    "zh_name": "蒙斯卡尔佩",
    "country": "Gibraltar",
    "aliases": [
      "蒙斯卡尔佩",
      "Mons Calpe"
    ]
  },
  {
    "id": 17692,
    "name": "CF Os Belenenses",
    "zh_name": "奥斯贝伦人",
    "country": "Portugal",
    "aliases": [
      "奥斯贝伦人",
      "CF Os Belenenses"
    ]
  },
  {
    "id": 17892,
    "name": "Philippines W",
    "zh_name": "菲律宾女足",
    "country": "Philippines",
    "aliases": [
      "菲律宾女足",
      "Philippines W",
      "菲律宾女"
    ]
  },
  {
    "id": 17942,
    "name": "Belgium U17",
    "zh_name": "比利时U17",
    "country": "Belgium",
    "aliases": [
      "比利时U17",
      "Belgium U17"
    ]
  },
  {
    "id": 17945,
    "name": "Croatia U17",
    "zh_name": "克罗地亚U17",
    "country": "Croatia",
    "aliases": [
      "克罗地亚U17",
      "Croatia U17"
    ]
  },
  {
    "id": 17948,
    "name": "Denmark U17",
    "zh_name": "丹麦U17",
    "country": "Denmark",
    "aliases": [
      "丹麦U17",
      "Denmark U17"
    ]
  },
  {
    "id": 17954,
    "name": "Germany U17",
    "zh_name": "德国U17",
    "country": "Germany",
    "aliases": [
      "德国U17",
      "Germany U17"
    ]
  },
  {
    "id": 19071,
    "name": "Italy U18",
    "zh_name": "意大利U18",
    "country": "Italy",
    "aliases": [
      "意大利U18",
      "Italy U18"
    ]
  },
  {
    "id": 1511,
    "name": "Kenya",
    "zh_name": "肯尼亚",
    "country": "Kenya",
    "aliases": [
      "肯尼亚",
      "Kenya"
    ]
  },
  {
    "id": 1562,
    "name": "Palestine",
    "zh_name": "巴勒斯坦",
    "country": "Palestine",
    "aliases": [
      "巴勒斯坦",
      "Palestine"
    ]
  },
  {
    "id": 1566,
    "name": "China",
    "zh_name": "中国",
    "country": "China",
    "aliases": [
      "中国",
      "China",
      "中国男足"
    ]
  },
  {
    "id": 2265,
    "name": "Shkupi 1927",
    "zh_name": "斯库皮",
    "country": "World",
    "aliases": [
      "斯库皮",
      "Shkupi 1927"
    ]
  },
  {
    "id": 2633,
    "name": "OFK Beograd",
    "zh_name": "OFK贝尔格莱德",
    "country": "Serbia",
    "aliases": [
      "OFK贝尔格莱德",
      "OFK Beograd"
    ]
  },
  {
    "id": 2657,
    "name": "Radnik Surdulica",
    "zh_name": "苏杜利察",
    "country": "Serbia",
    "aliases": [
      "苏杜利察",
      "Radnik Surdulica"
    ]
  },
  {
    "id": 3030,
    "name": "Canet Roussillon",
    "zh_name": "卡内鲁西永",
    "country": "France",
    "aliases": [
      "卡内鲁西永",
      "Canet Roussillon"
    ]
  },
  {
    "id": 3131,
    "name": "Versailles",
    "zh_name": "凡尔赛",
    "country": "France",
    "aliases": [
      "凡尔赛",
      "Versailles"
    ]
  },
  {
    "id": 3176,
    "name": "Feignies-Aulnoye",
    "zh_name": "费尼乌勒诺耶",
    "country": "France",
    "aliases": [
      "费尼乌勒诺耶",
      "Feignies-Aulnoye"
    ]
  },
  {
    "id": 4672,
    "name": "Honduras",
    "zh_name": "洪都拉斯",
    "country": "Honduras",
    "aliases": [
      "洪都拉斯",
      "Honduras"
    ]
  },
  {
    "id": 4778,
    "name": "Paredes",
    "zh_name": "帕雷德斯",
    "country": "Portugal",
    "aliases": [
      "帕雷德斯",
      "Paredes"
    ]
  },
  {
    "id": 4809,
    "name": "Vianense",
    "zh_name": "维亚嫩塞",
    "country": "Portugal",
    "aliases": [
      "维亚嫩塞",
      "Vianense"
    ]
  },
  {
    "id": 5329,
    "name": "Al-Shabab",
    "zh_name": "阿曼青年",
    "country": "Oman",
    "aliases": [
      "阿曼青年",
      "Al-Shabab"
    ]
  },
  {
    "id": 5336,
    "name": "Sohar",
    "zh_name": "苏哈尔",
    "country": "Oman",
    "aliases": [
      "苏哈尔",
      "Sohar"
    ]
  },
  {
    "id": 8179,
    "name": "Armenia U21",
    "zh_name": "亚美尼亚U21",
    "country": "Armenia",
    "aliases": [
      "亚美尼亚U21",
      "Armenia U21"
    ]
  },
  {
    "id": 8186,
    "name": "Croatia U21",
    "zh_name": "克罗地亚U21",
    "country": "Croatia",
    "aliases": [
      "克罗地亚U21",
      "Croatia U21"
    ]
  },
  {
    "id": 8189,
    "name": "Denmark U21",
    "zh_name": "丹麦U21",
    "country": "Denmark",
    "aliases": [
      "丹麦U21",
      "Denmark U21"
    ]
  },
  {
    "id": 8195,
    "name": "Georgia U21",
    "zh_name": "格鲁吉亚U21",
    "country": "Georgia",
    "aliases": [
      "格鲁吉亚U21",
      "Georgia U21"
    ]
  },
  {
    "id": 8207,
    "name": "Luxembourg U21",
    "zh_name": "卢森堡U21",
    "country": "Luxembourg",
    "aliases": [
      "卢森堡U21",
      "Luxembourg U21"
    ]
  },
  {
    "id": 8215,
    "name": "Poland U21",
    "zh_name": "波兰U21",
    "country": "Poland",
    "aliases": [
      "波兰U21",
      "Poland U21"
    ]
  },
  {
    "id": 8216,
    "name": "Portugal U21",
    "zh_name": "葡萄牙U21",
    "country": "Portugal",
    "aliases": [
      "葡萄牙U21",
      "Portugal U21"
    ]
  },
  {
    "id": 8224,
    "name": "Spain U21",
    "zh_name": "西班牙U21",
    "country": "Spain",
    "aliases": [
      "西班牙U21",
      "Spain U21"
    ]
  },
  {
    "id": 8225,
    "name": "Sweden U21",
    "zh_name": "瑞典U21",
    "country": "Sweden",
    "aliases": [
      "瑞典U21",
      "Sweden U21"
    ]
  },
  {
    "id": 12316,
    "name": "IMT Novi Beograd",
    "zh_name": "IMT新贝尔格莱德",
    "country": "Serbia",
    "aliases": [
      "IMT新贝尔格莱德",
      "IMT Novi Beograd"
    ]
  },
  {
    "id": 17947,
    "name": "Czech Republic U17",
    "zh_name": "捷克U17",
    "country": "Czech-Republic",
    "aliases": [
      "捷克U17",
      "Czech Republic U17"
    ]
  },
  {
    "id": 17970,
    "name": "Poland U17",
    "zh_name": "波兰U17",
    "country": "Poland",
    "aliases": [
      "波兰U17",
      "Poland U17"
    ]
  },
  {
    "id": 699,
    "name": "Mladost Lucani",
    "zh_name": "鲁卡尼马拉多特",
    "country": "Serbia",
    "aliases": [
      "鲁卡尼马拉多特",
      "Mladost Lucani"
    ]
  },
  {
    "id": 717,
    "name": "Numancia",
    "zh_name": "努曼西亚",
    "country": "Spain",
    "aliases": [
      "努曼西亚",
      "Numancia"
    ]
  },
  {
    "id": 1462,
    "name": "Deportivo Pereira",
    "zh_name": "佩雷拉",
    "country": "Colombia",
    "aliases": [
      "佩雷拉",
      "Deportivo Pereira"
    ]
  },
  {
    "id": 1491,
    "name": "Mauritania",
    "zh_name": "毛里塔尼亚",
    "country": "Mauritania",
    "aliases": [
      "毛里塔尼亚",
      "Mauritania"
    ]
  },
  {
    "id": 1505,
    "name": "Niger",
    "zh_name": "尼日尔",
    "country": "Niger",
    "aliases": [
      "尼日尔",
      "Niger"
    ]
  },
  {
    "id": 2327,
    "name": "Antofagasta",
    "zh_name": "安托法加斯塔",
    "country": "Chile",
    "aliases": [
      "安托法加斯塔",
      "Antofagasta"
    ]
  },
  {
    "id": 3552,
    "name": "Zemplín Michalovce",
    "zh_name": "米哈洛夫采",
    "country": "Slovakia",
    "aliases": [
      "米哈洛夫采",
      "Zemplín Michalovce"
    ]
  },
  {
    "id": 4209,
    "name": "Andijan",
    "zh_name": "安集延",
    "country": "Uzbekistan",
    "aliases": [
      "安集延",
      "Andijan"
    ]
  },
  {
    "id": 4225,
    "name": "Surkhon",
    "zh_name": "泰尔梅兹苏尔汉",
    "country": "Uzbekistan",
    "aliases": [
      "泰尔梅兹苏尔汉",
      "Surkhon"
    ]
  },
  {
    "id": 7119,
    "name": "Fukui United",
    "zh_name": "福井联",
    "country": "Japan",
    "aliases": [
      "福井联",
      "Fukui United"
    ]
  },
  {
    "id": 7123,
    "name": "Honda",
    "zh_name": "本田FC",
    "country": "Japan",
    "aliases": [
      "本田FC",
      "Honda"
    ]
  },
  {
    "id": 8181,
    "name": "Azerbaijan U21",
    "zh_name": "阿塞拜疆U21",
    "country": "Azerbaijan",
    "aliases": [
      "阿塞拜疆U21",
      "Azerbaijan U21"
    ]
  },
  {
    "id": 8182,
    "name": "Belarus U21",
    "zh_name": "白俄罗斯U21",
    "country": "Belarus",
    "aliases": [
      "白俄罗斯U21",
      "Belarus U21"
    ]
  },
  {
    "id": 8188,
    "name": "Czech Republic U21",
    "zh_name": "捷克U21",
    "country": "Czech-Republic",
    "aliases": [
      "捷克U21",
      "Czech Republic U21"
    ]
  },
  {
    "id": 8190,
    "name": "England U21",
    "zh_name": "英格兰U21",
    "country": "England",
    "aliases": [
      "英格兰U21",
      "England U21"
    ]
  },
  {
    "id": 8196,
    "name": "Germany U21",
    "zh_name": "德国U21",
    "country": "Germany",
    "aliases": [
      "德国U21",
      "Germany U21"
    ]
  },
  {
    "id": 8199,
    "name": "Iceland U21",
    "zh_name": "冰岛U21",
    "country": "Iceland",
    "aliases": [
      "冰岛U21",
      "Iceland U21"
    ]
  },
  {
    "id": 8209,
    "name": "Moldova U21",
    "zh_name": "摩尔多瓦U21",
    "country": "Moldova",
    "aliases": [
      "摩尔多瓦U21",
      "Moldova U21"
    ]
  },
  {
    "id": 8210,
    "name": "Montenegro U21",
    "zh_name": "黑山U21",
    "country": "Montenegro",
    "aliases": [
      "黑山U21",
      "Montenegro U21"
    ]
  },
  {
    "id": 8214,
    "name": "Norway U21",
    "zh_name": "挪威U21",
    "country": "Norway",
    "aliases": [
      "挪威U21",
      "Norway U21"
    ]
  },
  {
    "id": 8221,
    "name": "Scotland U21",
    "zh_name": "苏格兰U21",
    "country": "Scotland",
    "aliases": [
      "苏格兰U21",
      "Scotland U21"
    ]
  },
  {
    "id": 10533,
    "name": "Dukla Banská Bystrica",
    "zh_name": "班斯卡比斯特里察",
    "country": "Slovakia",
    "aliases": [
      "班斯卡比斯特里察",
      "Dukla Banská Bystrica"
    ]
  },
  {
    "id": 10941,
    "name": "Kyrgyz Republic U23",
    "zh_name": "吉尔吉亚",
    "country": "Kyrgyz-Republic",
    "aliases": [
      "吉尔吉亚",
      "Kyrgyz Republic U23",
      "吉尔吉斯斯坦U23",
      "吉尔吉斯U23",
      "吉尔吉斯斯坦23",
      "吉尔吉斯23",
      "吉尔吉斯亚运男足",
      "吉尔吉斯斯坦亚运男足"
    ]
  },
  {
    "id": 11424,
    "name": "Tsukuba University",
    "zh_name": "筑波大学",
    "country": "Japan",
    "aliases": [
      "筑波大学",
      "Tsukuba University"
    ]
  },
  {
    "id": 12501,
    "name": "Australia U17",
    "zh_name": "澳大利亚U17",
    "country": "Australia",
    "aliases": [
      "澳大利亚U17",
      "Australia U17"
    ]
  },
  {
    "id": 16130,
    "name": "College 1975",
    "zh_name": "学院1975",
    "country": "Gibraltar",
    "aliases": [
      "学院1975",
      "College 1975"
    ]
  },
  {
    "id": 16133,
    "name": "Lions Gibraltar",
    "zh_name": "直布罗陀狮",
    "country": "Gibraltar",
    "aliases": [
      "直布罗陀狮",
      "Lions Gibraltar"
    ]
  },
  {
    "id": 16134,
    "name": "Lynx",
    "zh_name": "直布罗陀山猫",
    "country": "Gibraltar",
    "aliases": [
      "直布罗陀山猫",
      "Lynx"
    ]
  },
  {
    "id": 16790,
    "name": "Hound Dogs",
    "zh_name": "直布罗陀猎犬",
    "country": "Gibraltar",
    "aliases": [
      "直布罗陀猎犬",
      "Hound Dogs"
    ]
  },
  {
    "id": 17886,
    "name": "Chinese Taipei W",
    "zh_name": "中国台北女足",
    "country": "Chinese-Taipei",
    "aliases": [
      "中国台北女足",
      "Chinese Taipei W",
      "中华台北女足",
      "中国台北女",
      "中国台女"
    ]
  },
  {
    "id": 17971,
    "name": "Portugal U17",
    "zh_name": "葡萄牙U17",
    "country": "Portugal",
    "aliases": [
      "葡萄牙U17",
      "Portugal U17"
    ]
  },
  {
    "id": 21576,
    "name": "Manila Digger",
    "zh_name": "马尼拉挖掘者",
    "country": "Philippines",
    "aliases": [
      "马尼拉挖掘者",
      "Manila Digger"
    ]
  },
  {
    "id": 232,
    "name": "Guimaraes B",
    "zh_name": "吉马良斯B队",
    "country": "Portugal",
    "aliases": [
      "吉马良斯B队",
      "Guimaraes B"
    ]
  },
  {
    "id": 779,
    "name": "FC Rostov",
    "zh_name": "罗斯托夫",
    "country": "World",
    "aliases": [
      "罗斯托夫",
      "FC Rostov"
    ]
  },
  {
    "id": 1495,
    "name": "Malawi",
    "zh_name": "马拉维",
    "country": "Malawi",
    "aliases": [
      "马拉维",
      "Malawi"
    ]
  },
  {
    "id": 1506,
    "name": "Ethiopia",
    "zh_name": "埃塞俄比亚",
    "country": "World",
    "aliases": [
      "埃塞俄比亚",
      "Ethiopia"
    ]
  },
  {
    "id": 1525,
    "name": "Liberia",
    "zh_name": "利比里亚",
    "country": "Liberia",
    "aliases": [
      "利比里亚",
      "Liberia"
    ]
  },
  {
    "id": 1542,
    "name": "Vietnam",
    "zh_name": "越南",
    "country": "Vietnam",
    "aliases": [
      "越南",
      "Vietnam"
    ]
  },
  {
    "id": 1546,
    "name": "Singapore",
    "zh_name": "新加坡",
    "country": "Singapore",
    "aliases": [
      "新加坡",
      "Singapore"
    ]
  },
  {
    "id": 1564,
    "name": "Thailand",
    "zh_name": "泰国",
    "country": "Thailand",
    "aliases": [
      "泰国",
      "Thailand"
    ]
  },
  {
    "id": 1824,
    "name": "Guiseley AFC",
    "zh_name": "京斯利",
    "country": "England",
    "aliases": [
      "京斯利",
      "Guiseley AFC"
    ]
  },
  {
    "id": 2878,
    "name": "Al Nasr",
    "zh_name": "塞拉莱纳斯尔",
    "country": "Oman",
    "aliases": [
      "塞拉莱纳斯尔",
      "Al Nasr"
    ]
  },
  {
    "id": 3025,
    "name": "Biesheim",
    "zh_name": "比斯海姆",
    "country": "France",
    "aliases": [
      "比斯海姆",
      "Biesheim"
    ]
  },
  {
    "id": 3153,
    "name": "Beauvais",
    "zh_name": "博韦",
    "country": "France",
    "aliases": [
      "博韦",
      "Beauvais"
    ]
  },
  {
    "id": 3179,
    "name": "Fleury 91",
    "zh_name": "弗勒里91",
    "country": "France",
    "aliases": [
      "弗勒里91",
      "Fleury 91"
    ]
  },
  {
    "id": 3220,
    "name": "Romorantin",
    "zh_name": "罗莫朗坦",
    "country": "France",
    "aliases": [
      "罗莫朗坦",
      "Romorantin"
    ]
  },
  {
    "id": 4321,
    "name": "Grulla Morioka",
    "zh_name": "盛冈仙鹤",
    "country": "Japan",
    "aliases": [
      "盛冈仙鹤",
      "Grulla Morioka"
    ]
  },
  {
    "id": 4530,
    "name": "Al Buqa'a",
    "zh_name": "巴卡",
    "country": "Jordan",
    "aliases": [
      "巴卡",
      "Al Buqa'a"
    ]
  },
  {
    "id": 4535,
    "name": "Al Salt",
    "zh_name": "萨尔特",
    "country": "Jordan",
    "aliases": [
      "萨尔特",
      "Al Salt"
    ]
  },
  {
    "id": 4539,
    "name": "Shabab Al Ordon",
    "zh_name": "约旦青年",
    "country": "Jordan",
    "aliases": [
      "约旦青年",
      "Shabab Al Ordon"
    ]
  },
  {
    "id": 5161,
    "name": "Guatemala",
    "zh_name": "危地马拉",
    "country": "Guatemala",
    "aliases": [
      "危地马拉",
      "Guatemala"
    ]
  },
  {
    "id": 5334,
    "name": "Oman Club",
    "zh_name": "阿曼FC",
    "country": "Oman",
    "aliases": [
      "阿曼FC",
      "Oman Club"
    ]
  },
  {
    "id": 8183,
    "name": "Belgium U21",
    "zh_name": "比利时U21",
    "country": "Belgium",
    "aliases": [
      "比利时U21",
      "Belgium U21"
    ]
  },
  {
    "id": 8187,
    "name": "Cyprus U21",
    "zh_name": "塞浦路斯U21",
    "country": "Cyprus",
    "aliases": [
      "塞浦路斯U21",
      "Cyprus U21"
    ]
  },
  {
    "id": 8192,
    "name": "Faroe Islands U21",
    "zh_name": "法罗群岛U21",
    "country": "Faroe-Islands",
    "aliases": [
      "法罗群岛U21",
      "Faroe Islands U21"
    ]
  },
  {
    "id": 8208,
    "name": "Malta U21",
    "zh_name": "马耳他U21",
    "country": "Malta",
    "aliases": [
      "马耳他U21",
      "Malta U21"
    ]
  },
  {
    "id": 8211,
    "name": "Netherlands U21",
    "zh_name": "荷兰U21",
    "country": "Netherlands",
    "aliases": [
      "荷兰U21",
      "Netherlands U21"
    ]
  },
  {
    "id": 8213,
    "name": "Northern Ireland U21",
    "zh_name": "北爱尔兰U21",
    "country": "Northern-Ireland",
    "aliases": [
      "北爱尔兰U21",
      "Northern Ireland U21"
    ]
  },
  {
    "id": 8227,
    "name": "Turkey U21",
    "zh_name": "土耳其U21",
    "country": "Turkey",
    "aliases": [
      "土耳其U21",
      "Turkey U21"
    ]
  },
  {
    "id": 9275,
    "name": "Dinan Léhon",
    "zh_name": "迪南莱昂",
    "country": "France",
    "aliases": [
      "迪南莱昂",
      "Dinan Léhon"
    ]
  },
  {
    "id": 9973,
    "name": "Rumilly Vallières",
    "zh_name": "吕米伊",
    "country": "France",
    "aliases": [
      "吕米伊",
      "Rumilly Vallières"
    ]
  },
  {
    "id": 10927,
    "name": "Australia U23",
    "zh_name": "澳大利23",
    "country": "Australia",
    "aliases": [
      "澳大利23",
      "Australia U23",
      "澳大利亚亚运男足"
    ]
  },
  {
    "id": 10937,
    "name": "Iran U23",
    "zh_name": "伊朗23",
    "country": "Iran",
    "aliases": [
      "伊朗23",
      "Iran U23",
      "伊朗U23",
      "伊朗国奥",
      "伊朗亚运男足",
      "伊朗亚"
    ]
  },
  {
    "id": 10955,
    "name": "Saudi Arabia U23",
    "zh_name": "沙特23",
    "country": "Saudi-Arabia",
    "aliases": [
      "沙特23",
      "Saudi Arabia U23",
      "沙特U23",
      "沙特阿拉伯U23",
      "沙特阿拉伯23",
      "沙特国奥",
      "沙特亚运男足",
      "沙特亚"
    ]
  },
  {
    "id": 12505,
    "name": "Chile U17",
    "zh_name": "智利U17",
    "country": "Chile",
    "aliases": [
      "智利U17",
      "Chile U17"
    ]
  },
  {
    "id": 12511,
    "name": "Japan U17",
    "zh_name": "日本U17",
    "country": "Japan",
    "aliases": [
      "日本U17",
      "Japan U17"
    ]
  },
  {
    "id": 12514,
    "name": "Netherlands U17",
    "zh_name": "荷兰U17",
    "country": "Netherlands",
    "aliases": [
      "荷兰U17",
      "Netherlands U17"
    ]
  },
  {
    "id": 15215,
    "name": "Fukuyama City",
    "zh_name": "福山城",
    "country": "Japan",
    "aliases": [
      "福山城",
      "Fukuyama City"
    ]
  },
  {
    "id": 16131,
    "name": "Europa Point",
    "zh_name": "欧罗巴角",
    "country": "Gibraltar",
    "aliases": [
      "欧罗巴角",
      "Europa Point"
    ]
  },
  {
    "id": 16132,
    "name": "Glacis United",
    "zh_name": "格拉西斯联",
    "country": "Gibraltar",
    "aliases": [
      "格拉西斯联",
      "Glacis United"
    ]
  },
  {
    "id": 16945,
    "name": "Uzbekistan W",
    "zh_name": "乌兹别克女",
    "country": "Uzbekistan",
    "aliases": [
      "乌兹别克女",
      "Uzbekistan W",
      "乌兹别克斯坦女足",
      "乌兹别克女足",
      "乌兹别克斯坦女"
    ]
  },
  {
    "id": 17952,
    "name": "Finland U17",
    "zh_name": "芬兰U17",
    "country": "Finland",
    "aliases": [
      "芬兰U17",
      "Finland U17"
    ]
  },
  {
    "id": 17966,
    "name": "Montenegro U17",
    "zh_name": "黑山U17",
    "country": "World",
    "aliases": [
      "黑山U17",
      "Montenegro U17"
    ]
  },
  {
    "id": 17977,
    "name": "Serbia U17",
    "zh_name": "塞尔维亚U17",
    "country": "World",
    "aliases": [
      "塞尔维亚U17",
      "Serbia U17"
    ]
  },
  {
    "id": 17981,
    "name": "Switzerland U17",
    "zh_name": "瑞士U17",
    "country": "Switzerland",
    "aliases": [
      "瑞士U17",
      "Switzerland U17"
    ]
  },
  {
    "id": 21343,
    "name": "Korea DPR",
    "zh_name": "朝鲜女",
    "country": "North-Korea",
    "aliases": [
      "朝鲜女",
      "Korea DPR",
      "朝鲜女足"
    ]
  },
  {
    "id": 430,
    "name": "Bourg-en-bresse 01",
    "zh_name": "布尔格",
    "country": "France",
    "aliases": [
      "布尔格",
      "Bourg-en-bresse 01"
    ]
  },
  {
    "id": 809,
    "name": "Fafe",
    "zh_name": "法菲",
    "country": "Portugal",
    "aliases": [
      "法菲",
      "Fafe"
    ]
  },
  {
    "id": 1184,
    "name": "Club River Plate",
    "zh_name": "亚松森河床",
    "country": "World",
    "aliases": [
      "亚松森河床",
      "Club River Plate"
    ]
  },
  {
    "id": 1295,
    "name": "Lyon Duchere",
    "zh_name": "里昂杜切尔",
    "country": "France",
    "aliases": [
      "里昂杜切尔",
      "Lyon Duchere"
    ]
  },
  {
    "id": 1309,
    "name": "Epinal",
    "zh_name": "埃皮纳勒",
    "country": "France",
    "aliases": [
      "埃皮纳勒",
      "Epinal"
    ]
  },
  {
    "id": 1490,
    "name": "Madagascar",
    "zh_name": "马达加斯加",
    "country": "Madagascar",
    "aliases": [
      "马达加斯加",
      "Madagascar"
    ]
  },
  {
    "id": 1492,
    "name": "Gambia",
    "zh_name": "冈比亚",
    "country": "Gambia",
    "aliases": [
      "冈比亚",
      "Gambia"
    ]
  },
  {
    "id": 1514,
    "name": "Rwanda",
    "zh_name": "卢旺达",
    "country": "Rwanda",
    "aliases": [
      "卢旺达",
      "Rwanda"
    ]
  },
  {
    "id": 1528,
    "name": "Burundi",
    "zh_name": "布隆迪",
    "country": "Burundi",
    "aliases": [
      "布隆迪",
      "Burundi"
    ]
  },
  {
    "id": 1534,
    "name": "Togo",
    "zh_name": "多哥",
    "country": "Togo",
    "aliases": [
      "多哥",
      "Togo"
    ]
  },
  {
    "id": 1722,
    "name": "Australia W",
    "zh_name": "澳大利亚女足",
    "country": "Australia",
    "aliases": [
      "澳大利亚女足",
      "Australia W",
      "澳大利亚女",
      "澳大利女"
    ]
  },
  {
    "id": 2264,
    "name": "Gzira United",
    "zh_name": "格齐拉联",
    "country": "World",
    "aliases": [
      "格齐拉联",
      "Gzira United"
    ]
  },
  {
    "id": 2817,
    "name": "Aragua FC",
    "zh_name": "阿拉瓜",
    "country": "World",
    "aliases": [
      "阿拉瓜",
      "Aragua FC"
    ]
  },
  {
    "id": 3022,
    "name": "Bergerac",
    "zh_name": "贝尔热拉克",
    "country": "France",
    "aliases": [
      "贝尔热拉克",
      "Bergerac"
    ]
  },
  {
    "id": 3093,
    "name": "Olympique d'Alès",
    "zh_name": "阿莱斯",
    "country": "France",
    "aliases": [
      "阿莱斯",
      "Olympique d'Alès"
    ]
  },
  {
    "id": 4210,
    "name": "Bunyodkor",
    "zh_name": "本尤德科",
    "country": "Uzbekistan",
    "aliases": [
      "本尤德科",
      "Bunyodkor"
    ]
  },
  {
    "id": 4758,
    "name": "Louletano",
    "zh_name": "洛卢塔诺",
    "country": "Portugal",
    "aliases": [
      "洛卢塔诺",
      "Louletano"
    ]
  },
  {
    "id": 4816,
    "name": "Vitória de Sernache",
    "zh_name": "塞尔纳谢胜利",
    "country": "Portugal",
    "aliases": [
      "塞尔纳谢胜利",
      "Vitória de Sernache"
    ]
  },
  {
    "id": 5486,
    "name": "Malkiya",
    "zh_name": "马尔基亚",
    "country": "Bahrain",
    "aliases": [
      "马尔基亚",
      "Malkiya"
    ]
  },
  {
    "id": 5580,
    "name": "Al Ahli",
    "zh_name": "巴林阿赫利",
    "country": "Bahrain",
    "aliases": [
      "巴林阿赫利",
      "Al Ahli"
    ]
  },
  {
    "id": 6369,
    "name": "União Santarém",
    "zh_name": "圣塔伦",
    "country": "Portugal",
    "aliases": [
      "圣塔伦",
      "União Santarém"
    ]
  },
  {
    "id": 7505,
    "name": "Bahla",
    "zh_name": "巴赫拉",
    "country": "Oman",
    "aliases": [
      "巴赫拉",
      "Bahla"
    ]
  },
  {
    "id": 8178,
    "name": "Andorra U21",
    "zh_name": "安道尔U21",
    "country": "Andorra",
    "aliases": [
      "安道尔U21",
      "Andorra U21"
    ]
  },
  {
    "id": 8185,
    "name": "Bulgaria U21",
    "zh_name": "保加利亚U21",
    "country": "Bulgaria",
    "aliases": [
      "保加利亚U21",
      "Bulgaria U21"
    ]
  },
  {
    "id": 8191,
    "name": "Estonia U21",
    "zh_name": "爱沙尼亚U21",
    "country": "Estonia",
    "aliases": [
      "爱沙尼亚U21",
      "Estonia U21"
    ]
  },
  {
    "id": 8197,
    "name": "Gibraltar U21",
    "zh_name": "直布罗陀U21",
    "country": "Gibraltar",
    "aliases": [
      "直布罗陀U21",
      "Gibraltar U21"
    ]
  },
  {
    "id": 8204,
    "name": "Latvia U21",
    "zh_name": "拉脱维亚U21",
    "country": "Latvia",
    "aliases": [
      "拉脱维亚U21",
      "Latvia U21"
    ]
  },
  {
    "id": 8218,
    "name": "Romania U21",
    "zh_name": "罗马尼亚U21",
    "country": "Romania",
    "aliases": [
      "罗马尼亚U21",
      "Romania U21"
    ]
  },
  {
    "id": 8220,
    "name": "San Marino U21",
    "zh_name": "圣马力诺U21",
    "country": "San-Marino",
    "aliases": [
      "圣马力诺U21",
      "San Marino U21"
    ]
  },
  {
    "id": 8223,
    "name": "Slovakia U21",
    "zh_name": "斯洛伐克U21",
    "country": "Slovakia",
    "aliases": [
      "斯洛伐克U21",
      "Slovakia U21"
    ]
  },
  {
    "id": 8226,
    "name": "Switzerland U21",
    "zh_name": "瑞士U21",
    "country": "Switzerland",
    "aliases": [
      "瑞士U21",
      "Switzerland U21"
    ]
  },
  {
    "id": 8229,
    "name": "Wales U21",
    "zh_name": "威尔士U21",
    "country": "Wales",
    "aliases": [
      "威尔士U21",
      "Wales U21"
    ]
  },
  {
    "id": 9930,
    "name": "Aubagne",
    "zh_name": "欧巴涅",
    "country": "France",
    "aliases": [
      "欧巴涅",
      "Aubagne"
    ]
  },
  {
    "id": 10192,
    "name": "Iraq U23",
    "zh_name": "伊拉克23",
    "country": "Iraq",
    "aliases": [
      "伊拉克23",
      "Iraq U23"
    ]
  },
  {
    "id": 10234,
    "name": "Al Ittifaq Maqaba",
    "zh_name": "马卡巴伊蒂法克",
    "country": "Bahrain",
    "aliases": [
      "马卡巴伊蒂法克",
      "Al Ittifaq Maqaba"
    ]
  },
  {
    "id": 10340,
    "name": "Netherlands U19",
    "zh_name": "荷兰U19",
    "country": "Netherlands",
    "aliases": [
      "荷兰U19",
      "Netherlands U19"
    ]
  },
  {
    "id": 10343,
    "name": "Portugal U19",
    "zh_name": "葡萄牙U19",
    "country": "Portugal",
    "aliases": [
      "葡萄牙U19",
      "Portugal U19"
    ]
  },
  {
    "id": 10353,
    "name": "Wales U19",
    "zh_name": "威尔士U19",
    "country": "Wales",
    "aliases": [
      "威尔士U19",
      "Wales U19"
    ]
  },
  {
    "id": 10542,
    "name": "Skalica",
    "zh_name": "斯卡利察",
    "country": "Slovakia",
    "aliases": [
      "斯卡利察",
      "Skalica"
    ]
  },
  {
    "id": 12518,
    "name": "Senegal U17",
    "zh_name": "塞内加尔U17",
    "country": "World",
    "aliases": [
      "塞内加尔U17",
      "Senegal U17"
    ]
  },
  {
    "id": 15115,
    "name": "Castanet",
    "zh_name": "卡斯塔内",
    "country": "France",
    "aliases": [
      "卡斯塔内",
      "Castanet"
    ]
  },
  {
    "id": 15207,
    "name": "Lusitano Évora 1911",
    "zh_name": "埃沃拉卢西塔诺",
    "country": "Portugal",
    "aliases": [
      "埃沃拉卢西塔诺",
      "Lusitano Évora 1911"
    ]
  },
  {
    "id": 15960,
    "name": "Ibri",
    "zh_name": "伊卜里",
    "country": "Oman",
    "aliases": [
      "伊卜里",
      "Ibri"
    ]
  },
  {
    "id": 16500,
    "name": "Hungary U21",
    "zh_name": "匈牙利U21",
    "country": "Hungary",
    "aliases": [
      "匈牙利U21",
      "Hungary U21"
    ]
  },
  {
    "id": 17472,
    "name": "Al Arabi",
    "zh_name": "约旦阿拉比",
    "country": "Jordan",
    "aliases": [
      "约旦阿拉比",
      "Al Arabi"
    ]
  },
  {
    "id": 17743,
    "name": "ABB",
    "zh_name": "玻利维亚ABB",
    "country": "Bolivia",
    "aliases": [
      "玻利维亚ABB",
      "ABB"
    ]
  },
  {
    "id": 17895,
    "name": "Vietnam W",
    "zh_name": "越南女",
    "country": "Vietnam",
    "aliases": [
      "越南女",
      "Vietnam W",
      "越南女足"
    ]
  },
  {
    "id": 17967,
    "name": "North Macedonia U17",
    "zh_name": "北马其顿U17",
    "country": "Macedonia",
    "aliases": [
      "北马其顿U17",
      "North Macedonia U17"
    ]
  },
  {
    "id": 17980,
    "name": "Sweden U17",
    "zh_name": "瑞典U17",
    "country": "Sweden",
    "aliases": [
      "瑞典U17",
      "Sweden U17"
    ]
  },
  {
    "id": 17984,
    "name": "Wales U17",
    "zh_name": "威尔士U17",
    "country": "World",
    "aliases": [
      "威尔士U17",
      "Wales U17"
    ]
  },
  {
    "id": 19075,
    "name": "Turkey U18",
    "zh_name": "土耳其U18",
    "country": "Turkey",
    "aliases": [
      "土耳其U18",
      "Turkey U18"
    ]
  },
  {
    "id": 20527,
    "name": "Colombia U17",
    "zh_name": "哥伦比亚U17",
    "country": "Colombia",
    "aliases": [
      "哥伦比亚U17",
      "Colombia U17"
    ]
  },
  {
    "id": 22039,
    "name": "Thionville Lusitanos",
    "zh_name": "蒂永维尔",
    "country": "France",
    "aliases": [
      "蒂永维尔",
      "Thionville Lusitanos"
    ]
  },
  {
    "id": 22089,
    "name": "AD Marco 09",
    "zh_name": "马尔科09",
    "country": "Portugal",
    "aliases": [
      "马尔科09",
      "AD Marco 09"
    ]
  },
  {
    "id": 22188,
    "name": "Doqarah",
    "zh_name": "多卡拉",
    "country": "Jordan",
    "aliases": [
      "多卡拉",
      "Doqarah"
    ]
  },
  {
    "id": 236,
    "name": "SC Covilha",
    "zh_name": "科维良",
    "country": "Portugal",
    "aliases": [
      "科维良",
      "SC Covilha"
    ]
  },
  {
    "id": 237,
    "name": "Varzim",
    "zh_name": "瓦尔津",
    "country": "Portugal",
    "aliases": [
      "瓦尔津",
      "Varzim"
    ]
  },
  {
    "id": 459,
    "name": "Arsenal Sarandi",
    "zh_name": "萨兰迪兵工厂",
    "country": "World",
    "aliases": [
      "萨兰迪兵工厂",
      "Arsenal Sarandi"
    ]
  },
  {
    "id": 1303,
    "name": "Avranches",
    "zh_name": "阿夫朗什",
    "country": "France",
    "aliases": [
      "阿夫朗什",
      "Avranches"
    ]
  },
  {
    "id": 1307,
    "name": "Creteil",
    "zh_name": "克雷泰伊",
    "country": "France",
    "aliases": [
      "克雷泰伊",
      "Creteil"
    ]
  },
  {
    "id": 1380,
    "name": "Macclesfield",
    "zh_name": "麦克尔斯菲尔德",
    "country": "England",
    "aliases": [
      "麦克尔斯菲尔德",
      "Macclesfield"
    ]
  },
  {
    "id": 1493,
    "name": "Namibia",
    "zh_name": "纳米比亚",
    "country": "Namibia",
    "aliases": [
      "纳米比亚",
      "Namibia"
    ]
  },
  {
    "id": 1499,
    "name": "Sierra Leone",
    "zh_name": "塞拉利昂",
    "country": "Sierra-Leone",
    "aliases": [
      "塞拉利昂",
      "Sierra Leone"
    ]
  },
  {
    "id": 1509,
    "name": "Guinea",
    "zh_name": "几内亚",
    "country": "Guinea",
    "aliases": [
      "几内亚",
      "Guinea"
    ]
  },
  {
    "id": 1513,
    "name": "Guinea-Bissau",
    "zh_name": "几内亚比绍",
    "country": "Guinea-Bissau",
    "aliases": [
      "几内亚比绍",
      "Guinea-Bissau"
    ]
  },
  {
    "id": 1547,
    "name": "Bahrain",
    "zh_name": "巴林",
    "country": "Bahrain",
    "aliases": [
      "巴林",
      "Bahrain"
    ]
  },
  {
    "id": 1554,
    "name": "Kyrgyzstan",
    "zh_name": "吉尔吉斯斯坦",
    "country": "Kyrgyzstan",
    "aliases": [
      "吉尔吉斯斯坦",
      "Kyrgyzstan"
    ]
  },
  {
    "id": 1565,
    "name": "Syria",
    "zh_name": "叙利亚",
    "country": "Syria",
    "aliases": [
      "叙利亚",
      "Syria"
    ]
  },
  {
    "id": 1571,
    "name": "Indonesia",
    "zh_name": "印度尼西亚",
    "country": "Indonesia",
    "aliases": [
      "印度尼西亚",
      "Indonesia"
    ]
  },
  {
    "id": 2125,
    "name": "Club Sp. San Lorenzo",
    "zh_name": "巴拉圭圣洛伦索",
    "country": "Paraguay",
    "aliases": [
      "巴拉圭圣洛伦索",
      "Club Sp. San Lorenzo"
    ]
  },
  {
    "id": 3011,
    "name": "Angoulême",
    "zh_name": "昂古莱姆",
    "country": "France",
    "aliases": [
      "昂古莱姆",
      "Angoulême"
    ]
  },
  {
    "id": 3097,
    "name": "Poitiers",
    "zh_name": "普瓦捷",
    "country": "France",
    "aliases": [
      "普瓦捷",
      "Poitiers"
    ]
  },
  {
    "id": 3108,
    "name": "Saint-Malo",
    "zh_name": "圣马洛",
    "country": "France",
    "aliases": [
      "圣马洛",
      "Saint-Malo"
    ]
  },
  {
    "id": 3109,
    "name": "Saint-Omer",
    "zh_name": "圣奥梅尔",
    "country": "France",
    "aliases": [
      "圣奥梅尔",
      "Saint-Omer"
    ]
  },
  {
    "id": 3138,
    "name": "Vitré",
    "zh_name": "维特尔",
    "country": "France",
    "aliases": [
      "维特尔",
      "Vitré"
    ]
  },
  {
    "id": 3177,
    "name": "Feurs",
    "zh_name": "弗尔",
    "country": "France",
    "aliases": [
      "弗尔",
      "Feurs"
    ]
  },
  {
    "id": 3218,
    "name": "Racing Colombes 92",
    "zh_name": "科隆布竞技92",
    "country": "France",
    "aliases": [
      "科隆布竞技92",
      "Racing Colombes 92"
    ]
  },
  {
    "id": 3225,
    "name": "Saumur",
    "zh_name": "索米尔",
    "country": "France",
    "aliases": [
      "索米尔",
      "Saumur"
    ]
  },
  {
    "id": 3320,
    "name": "Teuta Durrës",
    "zh_name": "图达都拉斯",
    "country": "World",
    "aliases": [
      "图达都拉斯",
      "Teuta Durrës"
    ]
  },
  {
    "id": 3695,
    "name": "Lokomotiv",
    "zh_name": "塔什干火车头",
    "country": "Uzbekistan",
    "aliases": [
      "塔什干火车头",
      "Lokomotiv"
    ]
  },
  {
    "id": 4216,
    "name": "Navbahor",
    "zh_name": "纳曼干纳弗巴霍",
    "country": "Uzbekistan",
    "aliases": [
      "纳曼干纳弗巴霍",
      "Navbahor"
    ]
  },
  {
    "id": 4733,
    "name": "Caldas",
    "zh_name": "卡尔达斯SC",
    "country": "Portugal",
    "aliases": [
      "卡尔达斯SC",
      "Caldas"
    ]
  },
  {
    "id": 4801,
    "name": "Trofense",
    "zh_name": "特罗芬斯",
    "country": "Portugal",
    "aliases": [
      "特罗芬斯",
      "Trofense"
    ]
  },
  {
    "id": 5159,
    "name": "El Salvador",
    "zh_name": "萨尔瓦多",
    "country": "El-Salvador",
    "aliases": [
      "萨尔瓦多",
      "El Salvador"
    ]
  },
  {
    "id": 5165,
    "name": "Solomon Islands",
    "zh_name": "所罗门群岛",
    "country": "Solomon-Islands",
    "aliases": [
      "所罗门群岛",
      "Solomon Islands"
    ]
  },
  {
    "id": 5168,
    "name": "Trinidad and Tobago",
    "zh_name": "特立尼达和多巴哥",
    "country": "Trinidad-And-Tobago",
    "aliases": [
      "特立尼达和多巴哥",
      "Trinidad and Tobago"
    ]
  },
  {
    "id": 5335,
    "name": "Saham",
    "zh_name": "萨哈姆",
    "country": "Oman",
    "aliases": [
      "萨哈姆",
      "Saham"
    ]
  },
  {
    "id": 5485,
    "name": "East Riffa",
    "zh_name": "东里法",
    "country": "Bahrain",
    "aliases": [
      "东里法",
      "East Riffa"
    ]
  },
  {
    "id": 5487,
    "name": "Manama",
    "zh_name": "麦纳麦",
    "country": "Bahrain",
    "aliases": [
      "麦纳麦",
      "Manama"
    ]
  },
  {
    "id": 6367,
    "name": "São João Ver",
    "zh_name": "圣若昂韦尔",
    "country": "Portugal",
    "aliases": [
      "圣若昂韦尔",
      "São João Ver"
    ]
  },
  {
    "id": 7116,
    "name": "Arterivo Wakayama",
    "zh_name": "和歌山",
    "country": "Japan",
    "aliases": [
      "和歌山",
      "Arterivo Wakayama"
    ]
  },
  {
    "id": 7118,
    "name": "FC Tokushima",
    "zh_name": "FC德岛",
    "country": "Japan",
    "aliases": [
      "FC德岛",
      "FC Tokushima"
    ]
  },
  {
    "id": 8050,
    "name": "Somalia",
    "zh_name": "索马里",
    "country": "Somalia",
    "aliases": [
      "索马里",
      "Somalia"
    ]
  },
  {
    "id": 8200,
    "name": "Israel U21",
    "zh_name": "以色列U21",
    "country": "Israel",
    "aliases": [
      "以色列U21",
      "Israel U21"
    ]
  },
  {
    "id": 8219,
    "name": "Russia U21",
    "zh_name": "俄罗斯U21",
    "country": "Russia",
    "aliases": [
      "俄罗斯U21",
      "Russia U21"
    ]
  },
  {
    "id": 8231,
    "name": "Slovenia U21",
    "zh_name": "斯洛文尼亚U21",
    "country": "Slovenia",
    "aliases": [
      "斯洛文尼亚U21",
      "Slovenia U21"
    ]
  },
  {
    "id": 9246,
    "name": "Trélissac",
    "zh_name": "特雷利萨克",
    "country": "France",
    "aliases": [
      "特雷利萨克",
      "Trélissac"
    ]
  },
  {
    "id": 9272,
    "name": "Châteaubriant",
    "zh_name": "沙托布里扬",
    "country": "France",
    "aliases": [
      "沙托布里扬",
      "Châteaubriant"
    ]
  },
  {
    "id": 9381,
    "name": "Atlético Baleares",
    "zh_name": "巴利阿里",
    "country": "Spain",
    "aliases": [
      "巴利阿里",
      "Atlético Baleares"
    ]
  },
  {
    "id": 9915,
    "name": "La Roche VF",
    "zh_name": "罗切VF",
    "country": "France",
    "aliases": [
      "罗切VF",
      "La Roche VF"
    ]
  },
  {
    "id": 10166,
    "name": "Bayonne",
    "zh_name": "巴约讷",
    "country": "France",
    "aliases": [
      "巴约讷",
      "Bayonne"
    ]
  },
  {
    "id": 10331,
    "name": "Denmark U19",
    "zh_name": "丹麦U19",
    "country": "Denmark",
    "aliases": [
      "丹麦U19",
      "Denmark U19"
    ]
  },
  {
    "id": 10378,
    "name": "Romania U19",
    "zh_name": "罗马尼亚U19",
    "country": "Romania",
    "aliases": [
      "罗马尼亚U19",
      "Romania U19"
    ]
  },
  {
    "id": 10406,
    "name": "Reinmeer Aomori",
    "zh_name": "青森清海",
    "country": "Japan",
    "aliases": [
      "青森清海",
      "Reinmeer Aomori"
    ]
  },
  {
    "id": 10535,
    "name": "Komárno",
    "zh_name": "科马尔诺",
    "country": "Slovakia",
    "aliases": [
      "科马尔诺",
      "Komárno"
    ]
  },
  {
    "id": 10938,
    "name": "Jordan U23",
    "zh_name": "约旦23",
    "country": "Jordan",
    "aliases": [
      "约旦23",
      "Jordan U23",
      "约旦U23",
      "约旦亚运男足",
      "约旦亚"
    ]
  },
  {
    "id": 10939,
    "name": "Korea DPR U23",
    "zh_name": "朝鲜U23",
    "country": "North-Korea",
    "aliases": [
      "朝鲜U23",
      "Korea DPR U23",
      "朝鲜23",
      "朝鲜国奥",
      "朝鲜亚运男足",
      "朝鲜亚"
    ]
  },
  {
    "id": 12506,
    "name": "Ecuador U17",
    "zh_name": "厄瓜多尔U17",
    "country": "Ecuador",
    "aliases": [
      "厄瓜多尔U17",
      "Ecuador U17"
    ]
  },
  {
    "id": 16381,
    "name": "Xorazm",
    "zh_name": "花剌子模",
    "country": "Uzbekistan",
    "aliases": [
      "花剌子模",
      "Xorazm"
    ]
  },
  {
    "id": 17950,
    "name": "Estonia U17",
    "zh_name": "爱沙尼亚U17",
    "country": "Estonia",
    "aliases": [
      "爱沙尼亚U17",
      "Estonia U17"
    ]
  },
  {
    "id": 17953,
    "name": "Georgia U17",
    "zh_name": "格鲁吉亚U17",
    "country": "Georgia",
    "aliases": [
      "格鲁吉亚U17",
      "Georgia U17"
    ]
  },
  {
    "id": 17956,
    "name": "Greece U17",
    "zh_name": "希腊U17",
    "country": "Greece",
    "aliases": [
      "希腊U17",
      "Greece U17"
    ]
  },
  {
    "id": 17982,
    "name": "Turkey U17",
    "zh_name": "土耳其U17",
    "country": "Turkey",
    "aliases": [
      "土耳其U17",
      "Turkey U17"
    ]
  },
  {
    "id": 21212,
    "name": "Uruguay U17",
    "zh_name": "乌拉圭U17",
    "country": "Uruguay",
    "aliases": [
      "乌拉圭U17",
      "Uruguay U17"
    ]
  },
  {
    "id": 21213,
    "name": "Venezuela U17",
    "zh_name": "委内瑞拉U17",
    "country": "Venezuela",
    "aliases": [
      "委内瑞拉U17",
      "Venezuela U17"
    ]
  },
  {
    "id": 21466,
    "name": "England U18",
    "zh_name": "英格兰U18",
    "country": "England",
    "aliases": [
      "英格兰U18",
      "England U18"
    ]
  },
  {
    "id": 22343,
    "name": "Ukraine U18",
    "zh_name": "乌克兰U18",
    "country": "Ukraine",
    "aliases": [
      "乌克兰U18",
      "Ukraine U18"
    ]
  },
  {
    "id": 444,
    "name": "Patronato",
    "zh_name": "帕特罗纳图",
    "country": "World",
    "aliases": [
      "帕特罗纳图",
      "Patronato"
    ]
  },
  {
    "id": 510,
    "name": "Cittadella",
    "zh_name": "奇塔代拉",
    "country": "Italy",
    "aliases": [
      "奇塔代拉",
      "Cittadella"
    ]
  },
  {
    "id": 577,
    "name": "FK Kukesi",
    "zh_name": "库克斯",
    "country": "World",
    "aliases": [
      "库克斯",
      "FK Kukesi"
    ]
  },
  {
    "id": 615,
    "name": "NK Domzale",
    "zh_name": "多姆扎莱",
    "country": "World",
    "aliases": [
      "多姆扎莱",
      "NK Domzale"
    ]
  },
  {
    "id": 707,
    "name": "FK Ventspils",
    "zh_name": "文茨皮尔斯",
    "country": "World",
    "aliases": [
      "文茨皮尔斯",
      "FK Ventspils"
    ]
  },
  {
    "id": 1185,
    "name": "Rubio NU",
    "zh_name": "鲁比奥尼尤",
    "country": "Paraguay",
    "aliases": [
      "鲁比奥尼尤",
      "Rubio NU"
    ]
  },
  {
    "id": 1302,
    "name": "Villefranche",
    "zh_name": "维勒弗朗斯",
    "country": "France",
    "aliases": [
      "维勒弗朗斯",
      "Villefranche"
    ]
  },
  {
    "id": 1310,
    "name": "Sedan",
    "zh_name": "色当",
    "country": "France",
    "aliases": [
      "色当",
      "Sedan"
    ]
  },
  {
    "id": 1496,
    "name": "South Sudan",
    "zh_name": "南苏丹",
    "country": "World",
    "aliases": [
      "南苏丹",
      "South Sudan"
    ]
  },
  {
    "id": 1498,
    "name": "Eritrea",
    "zh_name": "厄立特里亚",
    "country": "Eritrea",
    "aliases": [
      "厄立特里亚",
      "Eritrea"
    ]
  },
  {
    "id": 1518,
    "name": "Lesotho",
    "zh_name": "莱索托",
    "country": "Lesotho",
    "aliases": [
      "莱索托",
      "Lesotho"
    ]
  },
  {
    "id": 1526,
    "name": "Libya",
    "zh_name": "利比亚",
    "country": "Libya",
    "aliases": [
      "利比亚",
      "Libya"
    ]
  },
  {
    "id": 1527,
    "name": "Central African Republic",
    "zh_name": "中非",
    "country": "Central-African-Republic",
    "aliases": [
      "中非",
      "Central African Republic"
    ]
  },
  {
    "id": 1536,
    "name": "Tajikistan",
    "zh_name": "塔吉克",
    "country": "Tajikistan",
    "aliases": [
      "塔吉克",
      "Tajikistan"
    ]
  },
  {
    "id": 1537,
    "name": "India",
    "zh_name": "印度",
    "country": "India",
    "aliases": [
      "印度",
      "India"
    ]
  },
  {
    "id": 1549,
    "name": "Maldives",
    "zh_name": "马尔代夫",
    "country": "Maldives",
    "aliases": [
      "马尔代夫",
      "Maldives"
    ]
  },
  {
    "id": 1570,
    "name": "Kuwait",
    "zh_name": "科威特",
    "country": "Kuwait",
    "aliases": [
      "科威特",
      "Kuwait"
    ]
  },
  {
    "id": 2256,
    "name": "Laci",
    "zh_name": "拉奇",
    "country": "World",
    "aliases": [
      "拉奇",
      "Laci"
    ]
  },
  {
    "id": 2346,
    "name": "Deportes Santa Cruz",
    "zh_name": "圣克鲁斯体育",
    "country": "Chile",
    "aliases": [
      "圣克鲁斯体育",
      "Deportes Santa Cruz"
    ]
  },
  {
    "id": 2357,
    "name": "Fenix",
    "zh_name": "蒙得维的亚凤凰",
    "country": "World",
    "aliases": [
      "蒙得维的亚凤凰",
      "Fenix"
    ]
  },
  {
    "id": 2371,
    "name": "Rentistas",
    "zh_name": "伦蒂斯塔斯",
    "country": "World",
    "aliases": [
      "伦蒂斯塔斯",
      "Rentistas"
    ]
  },
  {
    "id": 3009,
    "name": "Andrézieux",
    "zh_name": "安德烈镇",
    "country": "France",
    "aliases": [
      "安德烈镇",
      "Andrézieux"
    ]
  },
  {
    "id": 3058,
    "name": "Haguenau",
    "zh_name": "阿格诺",
    "country": "France",
    "aliases": [
      "阿格诺",
      "Haguenau"
    ]
  },
  {
    "id": 3129,
    "name": "Vannes",
    "zh_name": "瓦讷",
    "country": "France",
    "aliases": [
      "瓦讷",
      "Vannes"
    ]
  },
  {
    "id": 3214,
    "name": "Pontarlier",
    "zh_name": "蓬塔利耶",
    "country": "France",
    "aliases": [
      "蓬塔利耶",
      "Pontarlier"
    ]
  },
  {
    "id": 3267,
    "name": "Istres",
    "zh_name": "伊斯特尔",
    "country": "France",
    "aliases": [
      "伊斯特尔",
      "Istres"
    ]
  },
  {
    "id": 3297,
    "name": "Sarre Union",
    "zh_name": "萨尔联盟",
    "country": "France",
    "aliases": [
      "萨尔联盟",
      "Sarre Union"
    ]
  },
  {
    "id": 3832,
    "name": "12 de Octubre",
    "zh_name": "巴拉圭十月十二日",
    "country": "World",
    "aliases": [
      "巴拉圭十月十二日",
      "12 de Octubre"
    ]
  },
  {
    "id": 4211,
    "name": "Buxoro",
    "zh_name": "布哈拉",
    "country": "Uzbekistan",
    "aliases": [
      "布哈拉",
      "Buxoro"
    ]
  },
  {
    "id": 4212,
    "name": "Kokand-1912",
    "zh_name": "浩罕1912",
    "country": "Uzbekistan",
    "aliases": [
      "浩罕1912",
      "Kokand-1912"
    ]
  },
  {
    "id": 4213,
    "name": "Mash'al",
    "zh_name": "马沙尔",
    "country": "Uzbekistan",
    "aliases": [
      "马沙尔",
      "Mash'al"
    ]
  },
  {
    "id": 4219,
    "name": "Olmaliq",
    "zh_name": "阿尔马利克",
    "country": "Uzbekistan",
    "aliases": [
      "阿尔马利克",
      "Olmaliq"
    ]
  },
  {
    "id": 4533,
    "name": "Al Jazeera",
    "zh_name": "安曼半岛",
    "country": "Jordan",
    "aliases": [
      "安曼半岛",
      "Al Jazeera"
    ]
  },
  {
    "id": 4534,
    "name": "Al Ramtha",
    "zh_name": "拉姆萨",
    "country": "Jordan",
    "aliases": [
      "拉姆萨",
      "Al Ramtha"
    ]
  },
  {
    "id": 5271,
    "name": "Navalcarnero",
    "zh_name": "纳瓦卡内罗",
    "country": "Spain",
    "aliases": [
      "纳瓦卡内罗",
      "Navalcarnero"
    ]
  },
  {
    "id": 5337,
    "name": "Sur",
    "zh_name": "苏尔",
    "country": "Oman",
    "aliases": [
      "苏尔",
      "Sur"
    ]
  },
  {
    "id": 5482,
    "name": "Al Riffa",
    "zh_name": "阿尔里法",
    "country": "Bahrain",
    "aliases": [
      "阿尔里法",
      "Al Riffa"
    ]
  },
  {
    "id": 5483,
    "name": "Al-Hidd",
    "zh_name": "希德",
    "country": "Bahrain",
    "aliases": [
      "希德",
      "Al-Hidd"
    ]
  },
  {
    "id": 7137,
    "name": "Okinawa SV",
    "zh_name": "冲绳SV",
    "country": "Japan",
    "aliases": [
      "冲绳SV",
      "Okinawa SV"
    ]
  },
  {
    "id": 7153,
    "name": "Yamanashi Gakuin",
    "zh_name": "山梨学院",
    "country": "Japan",
    "aliases": [
      "山梨学院",
      "Yamanashi Gakuin"
    ]
  },
  {
    "id": 7671,
    "name": "Spalding United",
    "zh_name": "斯伯丁联",
    "country": "England",
    "aliases": [
      "斯伯丁联",
      "Spalding United"
    ]
  },
  {
    "id": 8180,
    "name": "Austria U21",
    "zh_name": "奥地利U21",
    "country": "Austria",
    "aliases": [
      "奥地利U21",
      "Austria U21"
    ]
  },
  {
    "id": 8184,
    "name": "Bosnia-Herzegovina U21",
    "zh_name": "波黑U21",
    "country": "Bosnia",
    "aliases": [
      "波黑U21",
      "Bosnia-Herzegovina U21"
    ]
  },
  {
    "id": 8206,
    "name": "Lithuania U21",
    "zh_name": "立陶宛U21",
    "country": "Lithuania",
    "aliases": [
      "立陶宛U21",
      "Lithuania U21"
    ]
  },
  {
    "id": 9255,
    "name": "Jura Sud Foot",
    "zh_name": "汝拉苏特",
    "country": "France",
    "aliases": [
      "汝拉苏特",
      "Jura Sud Foot"
    ]
  },
  {
    "id": 9268,
    "name": "Bourgoin-Jallieu",
    "zh_name": "布尔关雅留",
    "country": "France",
    "aliases": [
      "布尔关雅留",
      "Bourgoin-Jallieu"
    ]
  },
  {
    "id": 9303,
    "name": "Reims Sainte-Anne",
    "zh_name": "兰斯圣安妮",
    "country": "France",
    "aliases": [
      "兰斯圣安妮",
      "Reims Sainte-Anne"
    ]
  },
  {
    "id": 9398,
    "name": "Linares Deportivo",
    "zh_name": "利纳雷斯体育",
    "country": "Spain",
    "aliases": [
      "利纳雷斯体育",
      "Linares Deportivo"
    ]
  },
  {
    "id": 9686,
    "name": "Alcoyano",
    "zh_name": "阿尔科亚诺",
    "country": "Spain",
    "aliases": [
      "阿尔科亚诺",
      "Alcoyano"
    ]
  },
  {
    "id": 9969,
    "name": "Chambéry",
    "zh_name": "尚贝里",
    "country": "France",
    "aliases": [
      "尚贝里",
      "Chambéry"
    ]
  },
  {
    "id": 10300,
    "name": "Qatar U20",
    "zh_name": "卡塔尔U20",
    "country": "Qatar",
    "aliases": [
      "卡塔尔U20",
      "Qatar U20"
    ]
  },
  {
    "id": 10332,
    "name": "England U19",
    "zh_name": "英格兰U19",
    "country": "England",
    "aliases": [
      "英格兰U19",
      "England U19"
    ]
  },
  {
    "id": 10349,
    "name": "Spain U19",
    "zh_name": "西班牙U19",
    "country": "Spain",
    "aliases": [
      "西班牙U19",
      "Spain U19"
    ]
  },
  {
    "id": 10365,
    "name": "Hungary U19",
    "zh_name": "匈牙利U19",
    "country": "Hungary",
    "aliases": [
      "匈牙利U19",
      "Hungary U19"
    ]
  },
  {
    "id": 10377,
    "name": "Republic of Ireland U19",
    "zh_name": "爱尔兰U19",
    "country": "Ireland",
    "aliases": [
      "爱尔兰U19",
      "Republic of Ireland U19"
    ]
  },
  {
    "id": 10407,
    "name": "Sony Sendai",
    "zh_name": "索尼仙台",
    "country": "Japan",
    "aliases": [
      "索尼仙台",
      "Sony Sendai"
    ]
  },
  {
    "id": 10934,
    "name": "Hong Kong U23",
    "zh_name": "中国香港U23",
    "country": "Hong-Kong",
    "aliases": [
      "中国香港U23",
      "Hong Kong U23",
      "香港U23",
      "中国香港23",
      "香港23",
      "中国香港亚运男足",
      "中国香港亚",
      "香港亚运男足"
    ]
  },
  {
    "id": 11384,
    "name": "Al Musannah",
    "zh_name": "穆萨纳",
    "country": "Oman",
    "aliases": [
      "穆萨纳",
      "Al Musannah"
    ]
  },
  {
    "id": 12509,
    "name": "Hungary U17",
    "zh_name": "匈牙利U17",
    "country": "Hungary",
    "aliases": [
      "匈牙利U17",
      "Hungary U17"
    ]
  },
  {
    "id": 12512,
    "name": "Korea Republic U17",
    "zh_name": "韩国U17",
    "country": "World",
    "aliases": [
      "韩国U17",
      "Korea Republic U17"
    ]
  },
  {
    "id": 12522,
    "name": "United States U17",
    "zh_name": "美国U17",
    "country": "USA",
    "aliases": [
      "美国U17",
      "United States U17"
    ]
  },
  {
    "id": 13654,
    "name": "Loon-Plage",
    "zh_name": "隆普拉格",
    "country": "France",
    "aliases": [
      "隆普拉格",
      "Loon-Plage"
    ]
  },
  {
    "id": 15110,
    "name": "St-Philbert Gd Lieu",
    "zh_name": "圣菲尔贝尔",
    "country": "France",
    "aliases": [
      "圣菲尔贝尔",
      "St-Philbert Gd Lieu"
    ]
  },
  {
    "id": 15340,
    "name": "Anaitasuna",
    "zh_name": "阿奈塔苏纳",
    "country": "Spain",
    "aliases": [
      "阿奈塔苏纳",
      "Anaitasuna"
    ]
  },
  {
    "id": 15962,
    "name": "Smail",
    "zh_name": "萨迈伊尔",
    "country": "Oman",
    "aliases": [
      "萨迈伊尔",
      "Smail"
    ]
  },
  {
    "id": 17885,
    "name": "Bangladesh W",
    "zh_name": "孟加拉国女足",
    "country": "Bangladesh",
    "aliases": [
      "孟加拉国女足",
      "Bangladesh W",
      "孟加拉女"
    ]
  },
  {
    "id": 17963,
    "name": "Luxembourg U17",
    "zh_name": "卢森堡U17",
    "country": "Luxembourg",
    "aliases": [
      "卢森堡U17",
      "Luxembourg U17"
    ]
  },
  {
    "id": 17964,
    "name": "Malta U17",
    "zh_name": "马耳他U17",
    "country": "Malta",
    "aliases": [
      "马耳他U17",
      "Malta U17"
    ]
  },
  {
    "id": 17968,
    "name": "Northern Ireland U17",
    "zh_name": "北爱尔兰U17",
    "country": "Northern-Ireland",
    "aliases": [
      "北爱尔兰U17",
      "Northern Ireland U17"
    ]
  },
  {
    "id": 17969,
    "name": "Norway U17",
    "zh_name": "挪威U17",
    "country": "Norway",
    "aliases": [
      "挪威U17",
      "Norway U17"
    ]
  },
  {
    "id": 17973,
    "name": "Romania U17",
    "zh_name": "罗马尼亚U17",
    "country": "Romania",
    "aliases": [
      "罗马尼亚U17",
      "Romania U17"
    ]
  },
  {
    "id": 17976,
    "name": "Scotland U17",
    "zh_name": "苏格兰U17",
    "country": "Scotland",
    "aliases": [
      "苏格兰U17",
      "Scotland U17"
    ]
  },
  {
    "id": 18149,
    "name": "Saint-Denis",
    "zh_name": "圣但尼",
    "country": "France",
    "aliases": [
      "圣但尼",
      "Saint-Denis"
    ]
  },
  {
    "id": 20386,
    "name": "A'Ali",
    "zh_name": "阿阿里",
    "country": "Bahrain",
    "aliases": [
      "阿阿里",
      "A'Ali"
    ]
  },
  {
    "id": 21295,
    "name": "Algeria U17",
    "zh_name": "阿尔及利亚U17",
    "country": "Algeria",
    "aliases": [
      "阿尔及利亚U17",
      "Algeria U17"
    ]
  },
  {
    "id": 21449,
    "name": "China PR U17",
    "zh_name": "中国U17",
    "country": "World",
    "aliases": [
      "中国U17",
      "China PR U17"
    ]
  },
  {
    "id": 21460,
    "name": "Austria U18",
    "zh_name": "奥地利U18",
    "country": "Austria",
    "aliases": [
      "奥地利U18",
      "Austria U18"
    ]
  },
  {
    "id": 392,
    "name": "Shakhter Soligorsk",
    "zh_name": "索利戈尔斯克矿工",
    "country": "World",
    "aliases": [
      "索利戈尔斯克矿工",
      "Shakhter Soligorsk"
    ]
  },
  {
    "id": 1169,
    "name": "Honka",
    "zh_name": "洪卡",
    "country": "World",
    "aliases": [
      "洪卡",
      "Honka"
    ]
  },
  {
    "id": 1293,
    "name": "Drancy",
    "zh_name": "德朗西",
    "country": "France",
    "aliases": [
      "德朗西",
      "Drancy"
    ]
  },
  {
    "id": 1538,
    "name": "Malaysia",
    "zh_name": "马来西亚",
    "country": "Malaysia",
    "aliases": [
      "马来西亚",
      "Malaysia"
    ]
  },
  {
    "id": 1551,
    "name": "Lebanon",
    "zh_name": "黎巴嫩",
    "country": "Lebanon",
    "aliases": [
      "黎巴嫩",
      "Lebanon"
    ]
  },
  {
    "id": 1563,
    "name": "United Arab Emirates",
    "zh_name": "阿联酋",
    "country": "United-Arab-Emirates",
    "aliases": [
      "阿联酋",
      "United Arab Emirates"
    ]
  },
  {
    "id": 1735,
    "name": "Thailand W",
    "zh_name": "泰国女足",
    "country": "Thailand",
    "aliases": [
      "泰国女足",
      "Thailand W"
    ]
  },
  {
    "id": 1830,
    "name": "Boreham Wood",
    "zh_name": "博勒姆伍德",
    "country": "England",
    "aliases": [
      "博勒姆伍德",
      "Boreham Wood"
    ]
  },
  {
    "id": 1980,
    "name": "Manta FC",
    "zh_name": "曼塔",
    "country": "Ecuador",
    "aliases": [
      "曼塔",
      "Manta FC"
    ]
  },
  {
    "id": 2322,
    "name": "San Luis",
    "zh_name": "基约塔圣路易斯",
    "country": "Chile",
    "aliases": [
      "基约塔圣路易斯",
      "San Luis"
    ]
  },
  {
    "id": 2345,
    "name": "San Marcos de Arica",
    "zh_name": "阿里卡圣马科斯",
    "country": "Chile",
    "aliases": [
      "阿里卡圣马科斯",
      "San Marcos de Arica"
    ]
  },
  {
    "id": 2351,
    "name": "CA River Plate",
    "zh_name": "蒙得维的亚河床",
    "country": "World",
    "aliases": [
      "蒙得维的亚河床",
      "CA River Plate"
    ]
  },
  {
    "id": 2550,
    "name": "Deportivo Binacional",
    "zh_name": "比纳西昂",
    "country": "World",
    "aliases": [
      "比纳西昂",
      "Deportivo Binacional"
    ]
  },
  {
    "id": 2586,
    "name": "Chindia Targoviste",
    "zh_name": "金迪亚特尔戈维什泰",
    "country": "Romania",
    "aliases": [
      "金迪亚特尔戈维什泰",
      "Chindia Targoviste"
    ]
  },
  {
    "id": 3038,
    "name": "Chauvigny",
    "zh_name": "肖维尼",
    "country": "France",
    "aliases": [
      "肖维尼",
      "Chauvigny"
    ]
  },
  {
    "id": 3071,
    "name": "Limonest",
    "zh_name": "利莫内斯特",
    "country": "France",
    "aliases": [
      "利莫内斯特",
      "Limonest"
    ]
  },
  {
    "id": 3117,
    "name": "St-Pryvé St-Hilaire",
    "zh_name": "圣普里韦圣伊莱尔",
    "country": "France",
    "aliases": [
      "圣普里韦圣伊莱尔",
      "St-Pryvé St-Hilaire"
    ]
  },
  {
    "id": 3162,
    "name": "Chantilly",
    "zh_name": "尚蒂利",
    "country": "France",
    "aliases": [
      "尚蒂利",
      "Chantilly"
    ]
  },
  {
    "id": 3181,
    "name": "Furiani-Agliani",
    "zh_name": "菲里亚尼",
    "country": "France",
    "aliases": [
      "菲里亚尼",
      "Furiani-Agliani"
    ]
  },
  {
    "id": 3196,
    "name": "Les Ulis",
    "zh_name": "莱苏利斯",
    "country": "France",
    "aliases": [
      "莱苏利斯",
      "Les Ulis"
    ]
  },
  {
    "id": 3258,
    "name": "Club Franciscain",
    "zh_name": "法兰西斯坎",
    "country": "France",
    "aliases": [
      "法兰西斯坎",
      "Club Franciscain"
    ]
  },
  {
    "id": 3296,
    "name": "Saint-Priest",
    "zh_name": "圣普列斯特",
    "country": "France",
    "aliases": [
      "圣普列斯特",
      "Saint-Priest"
    ]
  },
  {
    "id": 3563,
    "name": "Adana Demirspor",
    "zh_name": "阿达纳代米尔体育",
    "country": "World",
    "aliases": [
      "阿达纳代米尔体育",
      "Adana Demirspor"
    ]
  },
  {
    "id": 3577,
    "name": "Ümraniyespor",
    "zh_name": "乌姆拉尼耶体育",
    "country": "Turkey",
    "aliases": [
      "乌姆拉尼耶体育",
      "Ümraniyespor"
    ]
  },
  {
    "id": 3584,
    "name": "Bandırmaspor",
    "zh_name": "班德尔马体育",
    "country": "Turkey",
    "aliases": [
      "班德尔马体育",
      "Bandırmaspor"
    ]
  },
  {
    "id": 4144,
    "name": "Tukums",
    "zh_name": "图库姆斯",
    "country": "Latvia",
    "aliases": [
      "图库姆斯",
      "Tukums"
    ]
  },
  {
    "id": 5160,
    "name": "Fiji",
    "zh_name": "斐济",
    "country": "Fiji",
    "aliases": [
      "斐济",
      "Fiji"
    ]
  },
  {
    "id": 5479,
    "name": "Al Najma",
    "zh_name": "巴林内泽默",
    "country": "Bahrain",
    "aliases": [
      "巴林内泽默",
      "Al Najma"
    ]
  },
  {
    "id": 5533,
    "name": "Grenada",
    "zh_name": "格林纳达",
    "country": "Grenada",
    "aliases": [
      "格林纳达",
      "Grenada"
    ]
  },
  {
    "id": 7506,
    "name": "Fanja",
    "zh_name": "范贾",
    "country": "Oman",
    "aliases": [
      "范贾",
      "Fanja"
    ]
  },
  {
    "id": 7656,
    "name": "Marine",
    "zh_name": "马里恩",
    "country": "England",
    "aliases": [
      "马里恩",
      "Marine"
    ]
  },
  {
    "id": 7748,
    "name": "Stafford Rangers",
    "zh_name": "斯塔福德流浪者",
    "country": "England",
    "aliases": [
      "斯塔福德流浪者",
      "Stafford Rangers"
    ]
  },
  {
    "id": 8020,
    "name": "Ahal",
    "zh_name": "阿哈尔",
    "country": "Turkmenistan",
    "aliases": [
      "阿哈尔",
      "Ahal"
    ]
  },
  {
    "id": 8177,
    "name": "Albania U21",
    "zh_name": "阿尔巴尼亚U21",
    "country": "Albania",
    "aliases": [
      "阿尔巴尼亚U21",
      "Albania U21"
    ]
  },
  {
    "id": 9288,
    "name": "Linas-Montlhery",
    "zh_name": "利纳斯蒙特利",
    "country": "France",
    "aliases": [
      "利纳斯蒙特利",
      "Linas-Montlhery"
    ]
  },
  {
    "id": 9304,
    "name": "Sablé",
    "zh_name": "萨布莱",
    "country": "France",
    "aliases": [
      "萨布莱",
      "Sablé"
    ]
  },
  {
    "id": 9382,
    "name": "Badajoz",
    "zh_name": "巴达霍斯",
    "country": "Spain",
    "aliases": [
      "巴达霍斯",
      "Badajoz"
    ]
  },
  {
    "id": 9736,
    "name": "Real Ávila",
    "zh_name": "皇家阿维拉",
    "country": "Spain",
    "aliases": [
      "皇家阿维拉",
      "Real Ávila"
    ]
  },
  {
    "id": 9761,
    "name": "Lebrijana",
    "zh_name": "莱布里哈纳",
    "country": "Spain",
    "aliases": [
      "莱布里哈纳",
      "Lebrijana"
    ]
  },
  {
    "id": 10329,
    "name": "Croatia U19",
    "zh_name": "克罗地亚U19",
    "country": "Croatia",
    "aliases": [
      "克罗地亚U19",
      "Croatia U19"
    ]
  },
  {
    "id": 10338,
    "name": "Italy U19",
    "zh_name": "意大利U19",
    "country": "Italy",
    "aliases": [
      "意大利U19",
      "Italy U19"
    ]
  },
  {
    "id": 10339,
    "name": "Latvia U19",
    "zh_name": "拉脱维亚U19",
    "country": "Latvia",
    "aliases": [
      "拉脱维亚U19",
      "Latvia U19"
    ]
  },
  {
    "id": 10351,
    "name": "Turkey U19",
    "zh_name": "土耳其U19",
    "country": "Turkey",
    "aliases": [
      "土耳其U19",
      "Turkey U19"
    ]
  },
  {
    "id": 10362,
    "name": "Faroe Islands U19",
    "zh_name": "法罗群岛U19",
    "country": "Faroe-Islands",
    "aliases": [
      "法罗群岛U19",
      "Faroe Islands U19"
    ]
  },
  {
    "id": 10366,
    "name": "Israel U19",
    "zh_name": "以色列U19",
    "country": "Israel",
    "aliases": [
      "以色列U19",
      "Israel U19"
    ]
  },
  {
    "id": 10491,
    "name": "Tacuary",
    "zh_name": "塔夸里",
    "country": "World",
    "aliases": [
      "塔夸里",
      "Tacuary"
    ]
  },
  {
    "id": 10844,
    "name": "Anderlecht U21",
    "zh_name": "安德莱U21",
    "country": "World",
    "aliases": [
      "安德莱U21",
      "Anderlecht U21"
    ]
  },
  {
    "id": 15213,
    "name": "Baleine Shimonoseki",
    "zh_name": "下关鲸",
    "country": "Japan",
    "aliases": [
      "下关鲸",
      "Baleine Shimonoseki"
    ]
  },
  {
    "id": 16417,
    "name": "Union Cosnoise",
    "zh_name": "科讷",
    "country": "France",
    "aliases": [
      "科讷",
      "Union Cosnoise"
    ]
  },
  {
    "id": 17937,
    "name": "Andorra U17",
    "zh_name": "安道尔U17",
    "country": "World",
    "aliases": [
      "安道尔U17",
      "Andorra U17"
    ]
  },
  {
    "id": 17975,
    "name": "San Marino U17",
    "zh_name": "圣马力诺U17",
    "country": "World",
    "aliases": [
      "圣马力诺U17",
      "San Marino U17"
    ]
  },
  {
    "id": 17978,
    "name": "Slovakia U17",
    "zh_name": "斯洛伐克U17",
    "country": "Slovakia",
    "aliases": [
      "斯洛伐克U17",
      "Slovakia U17"
    ]
  },
  {
    "id": 17983,
    "name": "Ukraine U17",
    "zh_name": "乌克兰U17",
    "country": "Ukraine",
    "aliases": [
      "乌克兰U17",
      "Ukraine U17"
    ]
  },
  {
    "id": 18090,
    "name": "Ceuta 6 de Junio",
    "zh_name": "休达6月6日",
    "country": "Spain",
    "aliases": [
      "休达6月6日",
      "Ceuta 6 de Junio"
    ]
  },
  {
    "id": 18914,
    "name": "Israel U17",
    "zh_name": "以色列U17",
    "country": "Israel",
    "aliases": [
      "以色列U17",
      "Israel U17"
    ]
  },
  {
    "id": 19073,
    "name": "Portugal U18",
    "zh_name": "葡萄牙U18",
    "country": "Portugal",
    "aliases": [
      "葡萄牙U18",
      "Portugal U18"
    ]
  },
  {
    "id": 20993,
    "name": "Dominican Republic U17",
    "zh_name": "多米尼加共和国U17",
    "country": "World",
    "aliases": [
      "多米尼加共和国U17",
      "Dominican Republic U17"
    ]
  },
  {
    "id": 21472,
    "name": "North Macedonia U18",
    "zh_name": "北马其顿U18",
    "country": "Macedonia",
    "aliases": [
      "北马其顿U18",
      "North Macedonia U18"
    ]
  },
  {
    "id": 22498,
    "name": "Hungary U18",
    "zh_name": "匈牙利U18",
    "country": "Hungary",
    "aliases": [
      "匈牙利U18",
      "Hungary U18"
    ]
  },
  {
    "id": 22744,
    "name": "RC Calais",
    "zh_name": "RC加来",
    "country": "France",
    "aliases": [
      "RC加来",
      "RC Calais"
    ]
  },
  {
    "id": 27068,
    "name": "Uruguay U18",
    "zh_name": "乌拉圭U18",
    "country": "Uruguay",
    "aliases": [
      "乌拉圭U18",
      "Uruguay U18"
    ]
  },
  {
    "id": 27072,
    "name": "USA U21",
    "zh_name": "美国U21",
    "country": "USA",
    "aliases": [
      "美国U21",
      "USA U21"
    ]
  },
  {
    "id": 516,
    "name": "Ternana",
    "zh_name": "特尔纳纳",
    "country": "Italy",
    "aliases": [
      "特尔纳纳",
      "Ternana"
    ]
  },
  {
    "id": 780,
    "name": "Ankaraspor",
    "zh_name": "安卡拉体育",
    "country": "Turkey",
    "aliases": [
      "安卡拉体育",
      "Ankaraspor"
    ]
  },
  {
    "id": 1083,
    "name": "Rubin",
    "zh_name": "喀山红宝石",
    "country": "World",
    "aliases": [
      "喀山红宝石",
      "Rubin"
    ]
  },
  {
    "id": 1126,
    "name": "Deportivo Pasto",
    "zh_name": "帕斯托",
    "country": "Colombia",
    "aliases": [
      "帕斯托",
      "Deportivo Pasto"
    ]
  },
  {
    "id": 1177,
    "name": "SOL DE America",
    "zh_name": "美洲太阳",
    "country": "Paraguay",
    "aliases": [
      "美洲太阳",
      "SOL DE America"
    ]
  },
  {
    "id": 1340,
    "name": "Scunthorpe",
    "zh_name": "斯肯索普",
    "country": "England",
    "aliases": [
      "斯肯索普",
      "Scunthorpe"
    ]
  },
  {
    "id": 1344,
    "name": "Bury",
    "zh_name": "贝里",
    "country": "England",
    "aliases": [
      "贝里",
      "Bury"
    ]
  },
  {
    "id": 1375,
    "name": "Morecambe",
    "zh_name": "莫克姆",
    "country": "England",
    "aliases": [
      "莫克姆",
      "Morecambe"
    ]
  },
  {
    "id": 1517,
    "name": "Congo",
    "zh_name": "刚果共和国",
    "country": "Congo",
    "aliases": [
      "刚果共和国",
      "Congo"
    ]
  },
  {
    "id": 1818,
    "name": "Aldershot Town",
    "zh_name": "奥尔德肖特",
    "country": "England",
    "aliases": [
      "奥尔德肖特",
      "Aldershot Town"
    ]
  },
  {
    "id": 1841,
    "name": "FC Halifax Town",
    "zh_name": "哈利法克斯",
    "country": "England",
    "aliases": [
      "哈利法克斯",
      "FC Halifax Town"
    ]
  },
  {
    "id": 2342,
    "name": "D. Puerto Montt",
    "zh_name": "蒙特港体育",
    "country": "Chile",
    "aliases": [
      "蒙特港体育",
      "D. Puerto Montt"
    ]
  },
  {
    "id": 2355,
    "name": "Plaza Colonia",
    "zh_name": "科洛尼亚广场",
    "country": "World",
    "aliases": [
      "科洛尼亚广场",
      "Plaza Colonia"
    ]
  },
  {
    "id": 2362,
    "name": "Cerro",
    "zh_name": "蒙得维的亚塞罗",
    "country": "Uruguay",
    "aliases": [
      "蒙得维的亚塞罗",
      "Cerro"
    ]
  },
  {
    "id": 2363,
    "name": "Progreso",
    "zh_name": "普罗格雷索",
    "country": "Uruguay",
    "aliases": [
      "普罗格雷索",
      "Progreso"
    ]
  },
  {
    "id": 3098,
    "name": "Pontivy GSI",
    "zh_name": "蓬蒂维",
    "country": "France",
    "aliases": [
      "蓬蒂维",
      "Pontivy GSI"
    ]
  },
  {
    "id": 3130,
    "name": "Vendée Fontenay",
    "zh_name": "丰特奈",
    "country": "France",
    "aliases": [
      "丰特奈",
      "Vendée Fontenay"
    ]
  },
  {
    "id": 3175,
    "name": "Fabrègues",
    "zh_name": "法布雷格",
    "country": "France",
    "aliases": [
      "法布雷格",
      "Fabrègues"
    ]
  },
  {
    "id": 3205,
    "name": "Mulhouse",
    "zh_name": "米卢斯",
    "country": "France",
    "aliases": [
      "米卢斯",
      "Mulhouse"
    ]
  },
  {
    "id": 3261,
    "name": "Dives-Cabourg",
    "zh_name": "迪沃卡堡",
    "country": "France",
    "aliases": [
      "迪沃卡堡",
      "Dives-Cabourg"
    ]
  },
  {
    "id": 3277,
    "name": "Mâcon",
    "zh_name": "马孔",
    "country": "France",
    "aliases": [
      "马孔",
      "Mâcon"
    ]
  },
  {
    "id": 3553,
    "name": "Zlaté Moravce",
    "zh_name": "兹拉特莫拉夫采",
    "country": "Slovakia",
    "aliases": [
      "兹拉特莫拉夫采",
      "Zlaté Moravce"
    ]
  },
  {
    "id": 3613,
    "name": "Şanlıurfaspor",
    "zh_name": "尚勒乌尔法体育",
    "country": "Turkey",
    "aliases": [
      "尚勒乌尔法体育",
      "Şanlıurfaspor"
    ]
  },
  {
    "id": 4221,
    "name": "Qizilqum",
    "zh_name": "克孜勒库姆",
    "country": "Uzbekistan",
    "aliases": [
      "克孜勒库姆",
      "Qizilqum"
    ]
  },
  {
    "id": 4223,
    "name": "Sogdiana",
    "zh_name": "索格迪亚纳",
    "country": "Uzbekistan",
    "aliases": [
      "索格迪亚纳",
      "Sogdiana"
    ]
  },
  {
    "id": 4224,
    "name": "Dinamo Samarqand",
    "zh_name": "撒马尔罕迪纳摩",
    "country": "Uzbekistan",
    "aliases": [
      "撒马尔罕迪纳摩",
      "Dinamo Samarqand"
    ]
  },
  {
    "id": 4362,
    "name": "Tabor Sežana",
    "zh_name": "塞扎纳塔博尔",
    "country": "Slovenia",
    "aliases": [
      "塞扎纳塔博尔",
      "Tabor Sežana"
    ]
  },
  {
    "id": 4373,
    "name": "Fužinar",
    "zh_name": "富日纳尔",
    "country": "Slovenia",
    "aliases": [
      "富日纳尔",
      "Fužinar"
    ]
  },
  {
    "id": 4684,
    "name": "Oxford City",
    "zh_name": "牛津城",
    "country": "England",
    "aliases": [
      "牛津城",
      "Oxford City"
    ]
  },
  {
    "id": 4906,
    "name": "Fuenlabrada",
    "zh_name": "富恩拉夫拉达",
    "country": "Spain",
    "aliases": [
      "富恩拉夫拉达",
      "Fuenlabrada"
    ]
  },
  {
    "id": 5163,
    "name": "New Caledonia",
    "zh_name": "新喀里多尼亚",
    "country": "New-Caledonia",
    "aliases": [
      "新喀里多尼亚",
      "New Caledonia"
    ]
  },
  {
    "id": 5164,
    "name": "Nicaragua",
    "zh_name": "尼加拉瓜",
    "country": "Nicaragua",
    "aliases": [
      "尼加拉瓜",
      "Nicaragua"
    ]
  },
  {
    "id": 5170,
    "name": "Vanuatu",
    "zh_name": "瓦努阿图",
    "country": "Vanuatu",
    "aliases": [
      "瓦努阿图",
      "Vanuatu"
    ]
  },
  {
    "id": 5253,
    "name": "CF Talavera",
    "zh_name": "塔拉韦拉",
    "country": "Spain",
    "aliases": [
      "塔拉韦拉",
      "CF Talavera"
    ]
  },
  {
    "id": 5267,
    "name": "Marbella",
    "zh_name": "马贝拉",
    "country": "Spain",
    "aliases": [
      "马贝拉",
      "Marbella"
    ]
  },
  {
    "id": 5283,
    "name": "Yeclano",
    "zh_name": "耶克拉诺",
    "country": "Spain",
    "aliases": [
      "耶克拉诺",
      "Yeclano"
    ]
  },
  {
    "id": 5330,
    "name": "Dhofar",
    "zh_name": "佐法尔",
    "country": "Oman",
    "aliases": [
      "佐法尔",
      "Dhofar"
    ]
  },
  {
    "id": 5536,
    "name": "St. Kitts and Nevis",
    "zh_name": "圣基茨和尼维斯",
    "country": "Saint-Kitts-and-Nevis",
    "aliases": [
      "圣基茨和尼维斯",
      "St. Kitts and Nevis"
    ]
  },
  {
    "id": 5539,
    "name": "Puerto Rico",
    "zh_name": "波多黎各",
    "country": "Puerto-Rico",
    "aliases": [
      "波多黎各",
      "Puerto Rico"
    ]
  },
  {
    "id": 5644,
    "name": "Recoleta",
    "zh_name": "智利雷科莱塔",
    "country": "Chile",
    "aliases": [
      "智利雷科莱塔",
      "Recoleta"
    ]
  },
  {
    "id": 7150,
    "name": "Veertien Mie",
    "zh_name": "三重十四",
    "country": "Japan",
    "aliases": [
      "三重十四",
      "Veertien Mie"
    ]
  },
  {
    "id": 7616,
    "name": "Bedford Town",
    "zh_name": "贝德福德",
    "country": "England",
    "aliases": [
      "贝德福德",
      "Bedford Town"
    ]
  },
  {
    "id": 7732,
    "name": "Merthyr Town",
    "zh_name": "梅瑟镇",
    "country": "Wales",
    "aliases": [
      "梅瑟镇",
      "Merthyr Town"
    ]
  },
  {
    "id": 7745,
    "name": "Scarborough Athletic",
    "zh_name": "斯卡伯勒",
    "country": "England",
    "aliases": [
      "斯卡伯勒",
      "Scarborough Athletic"
    ]
  },
  {
    "id": 8012,
    "name": "Istiqlol",
    "zh_name": "杜尚别独立",
    "country": "Tajikistan",
    "aliases": [
      "杜尚别独立",
      "Istiqlol"
    ]
  },
  {
    "id": 8030,
    "name": "Kaya",
    "zh_name": "伊洛伊洛卡雅",
    "country": "Philippines",
    "aliases": [
      "伊洛伊洛卡雅",
      "Kaya",
      "卡雅"
    ]
  },
  {
    "id": 8167,
    "name": "Aruba",
    "zh_name": "阿鲁巴",
    "country": "Aruba",
    "aliases": [
      "阿鲁巴",
      "Aruba"
    ]
  },
  {
    "id": 8665,
    "name": "Weymouth",
    "zh_name": "韦茅斯",
    "country": "England",
    "aliases": [
      "韦茅斯",
      "Weymouth"
    ]
  },
  {
    "id": 8941,
    "name": "Southall",
    "zh_name": "索撒尔",
    "country": "England",
    "aliases": [
      "索撒尔",
      "Southall"
    ]
  },
  {
    "id": 9263,
    "name": "Agde",
    "zh_name": "阿格德",
    "country": "France",
    "aliases": [
      "阿格德",
      "Agde"
    ]
  },
  {
    "id": 9274,
    "name": "Dieppe",
    "zh_name": "迪耶普",
    "country": "France",
    "aliases": [
      "迪耶普",
      "Dieppe"
    ]
  },
  {
    "id": 9311,
    "name": "Stade Plabennec",
    "zh_name": "普拉贝内克",
    "country": "France",
    "aliases": [
      "普拉贝内克",
      "Stade Plabennec"
    ]
  },
  {
    "id": 9404,
    "name": "Orihuela",
    "zh_name": "奥里韦拉",
    "country": "Spain",
    "aliases": [
      "奥里韦拉",
      "Orihuela"
    ]
  },
  {
    "id": 9750,
    "name": "Maracena",
    "zh_name": "马拉塞纳",
    "country": "Spain",
    "aliases": [
      "马拉塞纳",
      "Maracena"
    ]
  },
  {
    "id": 9794,
    "name": "Güímar",
    "zh_name": "圭马尔",
    "country": "Spain",
    "aliases": [
      "圭马尔",
      "Güímar"
    ]
  },
  {
    "id": 9843,
    "name": "Baztán",
    "zh_name": "巴斯坦",
    "country": "Spain",
    "aliases": [
      "巴斯坦",
      "Baztán"
    ]
  },
  {
    "id": 9974,
    "name": "Racing Besançon",
    "zh_name": "贝桑松竞技",
    "country": "France",
    "aliases": [
      "贝桑松竞技",
      "Racing Besançon"
    ]
  },
  {
    "id": 10238,
    "name": "Sitra",
    "zh_name": "锡特拉",
    "country": "Bahrain",
    "aliases": [
      "锡特拉",
      "Sitra"
    ]
  },
  {
    "id": 10326,
    "name": "Austria U19",
    "zh_name": "奥地利U19",
    "country": "Austria",
    "aliases": [
      "奥地利U19",
      "Austria U19"
    ]
  },
  {
    "id": 10327,
    "name": "Belgium U19",
    "zh_name": "比利时U19",
    "country": "Belgium",
    "aliases": [
      "比利时U19",
      "Belgium U19"
    ]
  },
  {
    "id": 10348,
    "name": "Slovenia U19",
    "zh_name": "斯洛文尼亚U19",
    "country": "Slovenia",
    "aliases": [
      "斯洛文尼亚U19",
      "Slovenia U19"
    ]
  },
  {
    "id": 10354,
    "name": "Albania U19",
    "zh_name": "阿尔巴尼亚U19",
    "country": "Albania",
    "aliases": [
      "阿尔巴尼亚U19",
      "Albania U19"
    ]
  },
  {
    "id": 10376,
    "name": "Poland U19",
    "zh_name": "波兰U19",
    "country": "Poland",
    "aliases": [
      "波兰U19",
      "Poland U19"
    ]
  },
  {
    "id": 10405,
    "name": "Maruyasu Okazaki",
    "zh_name": "丸安冈崎",
    "country": "Japan",
    "aliases": [
      "丸安冈崎",
      "Maruyasu Okazaki"
    ]
  },
  {
    "id": 10940,
    "name": "Kuwait U23",
    "zh_name": "科威特U23",
    "country": "Kuwait",
    "aliases": [
      "科威特U23",
      "Kuwait U23",
      "科威特23",
      "科威特国奥",
      "科威特亚运男足",
      "科威特亚"
    ]
  },
  {
    "id": 10953,
    "name": "Philippines U23",
    "zh_name": "菲律宾U23",
    "country": "Philippines",
    "aliases": [
      "菲律宾U23",
      "Philippines U23",
      "菲律宾23",
      "菲律宾国奥",
      "菲律宾亚运男足",
      "菲律宾亚"
    ]
  },
  {
    "id": 11403,
    "name": "Mizushima",
    "zh_name": "三菱水岛",
    "country": "Japan",
    "aliases": [
      "三菱水岛",
      "Mizushima"
    ]
  },
  {
    "id": 11431,
    "name": "Kyoto Sangyo University",
    "zh_name": "京都产业大学",
    "country": "Japan",
    "aliases": [
      "京都产业大学",
      "Kyoto Sangyo University"
    ]
  },
  {
    "id": 13618,
    "name": "Panazol",
    "zh_name": "帕纳佐尔",
    "country": "France",
    "aliases": [
      "帕纳佐尔",
      "Panazol"
    ]
  },
  {
    "id": 13630,
    "name": "St Ouen l'Aumône",
    "zh_name": "圣旺洛莫讷",
    "country": "France",
    "aliases": [
      "圣旺洛莫讷",
      "St Ouen l'Aumône"
    ]
  },
  {
    "id": 14462,
    "name": "Myanmar W",
    "zh_name": "缅甸女足",
    "country": "Myanmar",
    "aliases": [
      "缅甸女足",
      "Myanmar W"
    ]
  },
  {
    "id": 16200,
    "name": "Brazil U20",
    "zh_name": "巴西U20",
    "country": "Brazil",
    "aliases": [
      "巴西U20",
      "Brazil U20"
    ]
  },
  {
    "id": 17535,
    "name": "Noja",
    "zh_name": "诺哈",
    "country": "Spain",
    "aliases": [
      "诺哈",
      "Noja"
    ]
  },
  {
    "id": 17936,
    "name": "Albania U17",
    "zh_name": "阿尔巴尼亚U17",
    "country": "Albania",
    "aliases": [
      "阿尔巴尼亚U17",
      "Albania U17"
    ]
  },
  {
    "id": 17938,
    "name": "Armenia U17",
    "zh_name": "亚美尼亚U17",
    "country": "World",
    "aliases": [
      "亚美尼亚U17",
      "Armenia U17"
    ]
  },
  {
    "id": 17939,
    "name": "Austria U17",
    "zh_name": "奥地利U17",
    "country": "World",
    "aliases": [
      "奥地利U17",
      "Austria U17"
    ]
  },
  {
    "id": 17959,
    "name": "Kosovo U17",
    "zh_name": "科索沃U17",
    "country": "World",
    "aliases": [
      "科索沃U17",
      "Kosovo U17"
    ]
  },
  {
    "id": 17962,
    "name": "Lithuania U17",
    "zh_name": "立陶宛U17",
    "country": "Lithuania",
    "aliases": [
      "立陶宛U17",
      "Lithuania U17"
    ]
  },
  {
    "id": 18153,
    "name": "Stade Béthunois",
    "zh_name": "贝蒂讷",
    "country": "France",
    "aliases": [
      "贝蒂讷",
      "Stade Béthunois"
    ]
  },
  {
    "id": 20252,
    "name": "Real Oruro",
    "zh_name": "皇家奥鲁罗",
    "country": "Bolivia",
    "aliases": [
      "皇家奥鲁罗",
      "Real Oruro"
    ]
  },
  {
    "id": 20581,
    "name": "SA Mérignac",
    "zh_name": "SA梅里尼亚克",
    "country": "France",
    "aliases": [
      "SA梅里尼亚克",
      "SA Mérignac"
    ]
  },
  {
    "id": 20990,
    "name": "Costa Rica U17",
    "zh_name": "哥斯达黎加U17",
    "country": "Costa-Rica",
    "aliases": [
      "哥斯达黎加U17",
      "Costa Rica U17"
    ]
  },
  {
    "id": 20997,
    "name": "Honduras U17",
    "zh_name": "洪都拉斯U17",
    "country": "World",
    "aliases": [
      "洪都拉斯U17",
      "Honduras U17"
    ]
  },
  {
    "id": 21298,
    "name": "Mali U17",
    "zh_name": "马里U17",
    "country": "Mali",
    "aliases": [
      "马里U17",
      "Mali U17"
    ]
  },
  {
    "id": 21302,
    "name": "Morocco U17",
    "zh_name": "摩洛哥U17",
    "country": "Morocco",
    "aliases": [
      "摩洛哥U17",
      "Morocco U17"
    ]
  },
  {
    "id": 22342,
    "name": "USA U18",
    "zh_name": "美国U18",
    "country": "USA",
    "aliases": [
      "美国U18",
      "USA U18"
    ]
  },
  {
    "id": 22431,
    "name": "Japan U18",
    "zh_name": "日本U18",
    "country": "Japan",
    "aliases": [
      "日本U18",
      "Japan U18"
    ]
  },
  {
    "id": 22435,
    "name": "Netherlands U18",
    "zh_name": "荷兰U18",
    "country": "Netherlands",
    "aliases": [
      "荷兰U18",
      "Netherlands U18"
    ]
  },
  {
    "id": 23539,
    "name": "Japan U21",
    "zh_name": "日本U21",
    "country": "Japan",
    "aliases": [
      "日本U21",
      "Japan U21"
    ]
  },
  {
    "id": 24848,
    "name": "Preston North End U21",
    "zh_name": "普雷斯顿U21",
    "country": "England",
    "aliases": [
      "普雷斯顿U21",
      "Preston North End U21"
    ]
  },
  {
    "id": 25822,
    "name": "Tanzania U17",
    "zh_name": "坦桑尼亚U17",
    "country": "World",
    "aliases": [
      "坦桑尼亚U17",
      "Tanzania U17"
    ]
  },
  {
    "id": 28224,
    "name": "Gillingham FC U21",
    "zh_name": "吉林汉姆U21",
    "country": "England",
    "aliases": [
      "吉林汉姆U21",
      "Gillingham FC U21"
    ]
  },
  {
    "id": 358,
    "name": "Newtown AFC",
    "zh_name": "纽敦",
    "country": "Wales",
    "aliases": [
      "纽敦",
      "Newtown AFC"
    ]
  },
  {
    "id": 672,
    "name": "Folgore",
    "zh_name": "圣马力诺福尔戈雷",
    "country": "World",
    "aliases": [
      "圣马力诺福尔戈雷",
      "Folgore"
    ]
  },
  {
    "id": 786,
    "name": "TSV 1860 München",
    "zh_name": "慕尼黑1860",
    "country": "Germany",
    "aliases": [
      "慕尼黑1860",
      "TSV 1860 München"
    ]
  },
  {
    "id": 1147,
    "name": "Fortaleza FC",
    "zh_name": "波哥大福塔雷萨",
    "country": "Colombia",
    "aliases": [
      "波哥大福塔雷萨",
      "Fortaleza FC"
    ]
  },
  {
    "id": 1222,
    "name": "Gama",
    "zh_name": "加马",
    "country": "Brazil",
    "aliases": [
      "加马",
      "Gama"
    ]
  },
  {
    "id": 1325,
    "name": "FC Carl Zeiss Jena",
    "zh_name": "耶拿",
    "country": "Germany",
    "aliases": [
      "耶拿",
      "FC Carl Zeiss Jena"
    ]
  },
  {
    "id": 1371,
    "name": "Carlisle",
    "zh_name": "卡莱尔",
    "country": "England",
    "aliases": [
      "卡莱尔",
      "Carlisle"
    ]
  },
  {
    "id": 1378,
    "name": "Forest Green",
    "zh_name": "森林绿",
    "country": "England",
    "aliases": [
      "森林绿",
      "Forest Green"
    ]
  },
  {
    "id": 1470,
    "name": "Cucuta",
    "zh_name": "库库塔",
    "country": "Colombia",
    "aliases": [
      "库库塔",
      "Cucuta"
    ]
  },
  {
    "id": 1494,
    "name": "Sao Tome and Principe",
    "zh_name": "圣多美和普林西比",
    "country": "World",
    "aliases": [
      "圣多美和普林西比",
      "Sao Tome and Principe"
    ]
  },
  {
    "id": 1550,
    "name": "Yemen",
    "zh_name": "也门",
    "country": "World",
    "aliases": [
      "也门",
      "Yemen"
    ]
  },
  {
    "id": 1552,
    "name": "Oman",
    "zh_name": "阿曼",
    "country": "Oman",
    "aliases": [
      "阿曼",
      "Oman"
    ]
  },
  {
    "id": 1553,
    "name": "Afghanistan",
    "zh_name": "阿富汗",
    "country": "Afghanistan",
    "aliases": [
      "阿富汗",
      "Afghanistan"
    ]
  },
  {
    "id": 1555,
    "name": "Philippines",
    "zh_name": "菲律宾",
    "country": "World",
    "aliases": [
      "菲律宾",
      "Philippines"
    ]
  },
  {
    "id": 2316,
    "name": "Curico Unido",
    "zh_name": "库里科联",
    "country": "Chile",
    "aliases": [
      "库里科联",
      "Curico Unido"
    ]
  },
  {
    "id": 2343,
    "name": "Deportes Copiapo",
    "zh_name": "科皮亚波",
    "country": "Chile",
    "aliases": [
      "科皮亚波",
      "Deportes Copiapo"
    ]
  },
  {
    "id": 2368,
    "name": "Central Espanol",
    "zh_name": "西班牙中央",
    "country": "Uruguay",
    "aliases": [
      "西班牙中央",
      "Central Espanol"
    ]
  },
  {
    "id": 2539,
    "name": "UTC Cajamarca",
    "zh_name": "卡哈马卡大学",
    "country": "Peru",
    "aliases": [
      "卡哈马卡大学",
      "UTC Cajamarca"
    ]
  },
  {
    "id": 3010,
    "name": "Anglet Genets",
    "zh_name": "昂格莱",
    "country": "France",
    "aliases": [
      "昂格莱",
      "Anglet Genets"
    ]
  },
  {
    "id": 3032,
    "name": "Challans",
    "zh_name": "沙朗",
    "country": "France",
    "aliases": [
      "沙朗",
      "Challans"
    ]
  },
  {
    "id": 3043,
    "name": "Croix Football IC",
    "zh_name": "克鲁瓦",
    "country": "France",
    "aliases": [
      "克鲁瓦",
      "Croix Football IC"
    ]
  },
  {
    "id": 3048,
    "name": "Etoile Matoury",
    "zh_name": "马图里",
    "country": "France",
    "aliases": [
      "马图里",
      "Etoile Matoury"
    ]
  },
  {
    "id": 3073,
    "name": "Louhans-Cuiseaux",
    "zh_name": "卢昂屈索",
    "country": "France",
    "aliases": [
      "卢昂屈索",
      "Louhans-Cuiseaux"
    ]
  },
  {
    "id": 3081,
    "name": "Montagnarde",
    "zh_name": "蒙塔尼亚",
    "country": "France",
    "aliases": [
      "蒙塔尼亚",
      "Montagnarde"
    ]
  },
  {
    "id": 3090,
    "name": "Olympique Marcquois",
    "zh_name": "奥林匹克马尔宽",
    "country": "France",
    "aliases": [
      "奥林匹克马尔宽",
      "Olympique Marcquois"
    ]
  },
  {
    "id": 3100,
    "name": "Raon l'Etape",
    "zh_name": "拉永勒塔普",
    "country": "France",
    "aliases": [
      "拉永勒塔普",
      "Raon l'Etape"
    ]
  },
  {
    "id": 3113,
    "name": "Sarreguemines",
    "zh_name": "萨尔格米讷",
    "country": "France",
    "aliases": [
      "萨尔格米讷",
      "Sarreguemines"
    ]
  },
  {
    "id": 3115,
    "name": "St Maur Lusitanos",
    "zh_name": "圣莫尔",
    "country": "France",
    "aliases": [
      "圣莫尔",
      "St Maur Lusitanos"
    ]
  },
  {
    "id": 3148,
    "name": "Aubervilliers",
    "zh_name": "欧贝维利耶",
    "country": "France",
    "aliases": [
      "欧贝维利耶",
      "Aubervilliers"
    ]
  },
  {
    "id": 3224,
    "name": "Saint-Colomban Locminé",
    "zh_name": "洛克米内",
    "country": "France",
    "aliases": [
      "洛克米内",
      "Saint-Colomban Locminé"
    ]
  },
  {
    "id": 3228,
    "name": "Stade Bordelais",
    "zh_name": "波尔多体育",
    "country": "France",
    "aliases": [
      "波尔多体育",
      "Stade Bordelais"
    ]
  },
  {
    "id": 3249,
    "name": "Bassin d'Arcachon Sud",
    "zh_name": "阿尔卡雄",
    "country": "France",
    "aliases": [
      "阿尔卡雄",
      "Bassin d'Arcachon Sud"
    ]
  },
  {
    "id": 3928,
    "name": "Halsteren",
    "zh_name": "哈尔斯特伦",
    "country": "Netherlands",
    "aliases": [
      "哈尔斯特伦",
      "Halsteren"
    ]
  },
  {
    "id": 4177,
    "name": "EB / Streymur",
    "zh_name": "EB斯特莱默",
    "country": "Faroe-Islands",
    "aliases": [
      "EB斯特莱默",
      "EB / Streymur"
    ]
  },
  {
    "id": 4679,
    "name": "Chorley",
    "zh_name": "乔利",
    "country": "England",
    "aliases": [
      "乔利",
      "Chorley"
    ]
  },
  {
    "id": 4688,
    "name": "AFC Telford United",
    "zh_name": "AFC特尔福德",
    "country": "England",
    "aliases": [
      "AFC特尔福德",
      "AFC Telford United"
    ]
  },
  {
    "id": 5166,
    "name": "Sri Lanka",
    "zh_name": "斯里兰卡",
    "country": "Sri-Lanka",
    "aliases": [
      "斯里兰卡",
      "Sri Lanka"
    ]
  },
  {
    "id": 5379,
    "name": "Sireți",
    "zh_name": "锡雷茨",
    "country": "Moldova",
    "aliases": [
      "锡雷茨",
      "Sireți"
    ]
  },
  {
    "id": 5914,
    "name": "Rochefort",
    "zh_name": "罗什福尔",
    "country": "Belgium",
    "aliases": [
      "罗什福尔",
      "Rochefort"
    ]
  },
  {
    "id": 6983,
    "name": "Flint",
    "zh_name": "弗林特",
    "country": "Norway",
    "aliases": [
      "弗林特",
      "Flint"
    ]
  },
  {
    "id": 7105,
    "name": "Siheung Citizen",
    "zh_name": "始兴市民",
    "country": "South-Korea",
    "aliases": [
      "始兴市民",
      "Siheung Citizen"
    ]
  },
  {
    "id": 7136,
    "name": "Niigata University",
    "zh_name": "新潟大学",
    "country": "Japan",
    "aliases": [
      "新潟大学",
      "Niigata University"
    ]
  },
  {
    "id": 7690,
    "name": "AFC Hornchurch",
    "zh_name": "霍恩彻奇",
    "country": "England",
    "aliases": [
      "霍恩彻奇",
      "AFC Hornchurch"
    ]
  },
  {
    "id": 7691,
    "name": "AFC Rushden & Diamonds",
    "zh_name": "鲁斯顿钻石",
    "country": "England",
    "aliases": [
      "鲁斯顿钻石",
      "AFC Rushden & Diamonds"
    ]
  },
  {
    "id": 7693,
    "name": "Ashton United",
    "zh_name": "阿什顿联",
    "country": "England",
    "aliases": [
      "阿什顿联",
      "Ashton United"
    ]
  },
  {
    "id": 7694,
    "name": "Atherton Collieries",
    "zh_name": "阿瑟顿",
    "country": "England",
    "aliases": [
      "阿瑟顿",
      "Atherton Collieries"
    ]
  },
  {
    "id": 7706,
    "name": "Buxton",
    "zh_name": "巴克斯顿",
    "country": "England",
    "aliases": [
      "巴克斯顿",
      "Buxton"
    ]
  },
  {
    "id": 7746,
    "name": "South Shields",
    "zh_name": "南希尔兹",
    "country": "England",
    "aliases": [
      "南希尔兹",
      "South Shields"
    ]
  },
  {
    "id": 7754,
    "name": "United of Manchester",
    "zh_name": "曼市联",
    "country": "England",
    "aliases": [
      "曼市联",
      "United of Manchester"
    ]
  },
  {
    "id": 7831,
    "name": "Jacuipense",
    "zh_name": "雅库伊彭塞",
    "country": "Brazil",
    "aliases": [
      "雅库伊彭塞",
      "Jacuipense"
    ]
  },
  {
    "id": 8222,
    "name": "Serbia U21",
    "zh_name": "塞尔维亚U21",
    "country": "Serbia",
    "aliases": [
      "塞尔维亚U21",
      "Serbia U21"
    ]
  },
  {
    "id": 8760,
    "name": "Crowborough Athletic",
    "zh_name": "克罗伯勒",
    "country": "England",
    "aliases": [
      "克罗伯勒",
      "Crowborough Athletic"
    ]
  },
  {
    "id": 8812,
    "name": "Harborough Town",
    "zh_name": "哈伯勒",
    "country": "England",
    "aliases": [
      "哈伯勒",
      "Harborough Town"
    ]
  },
  {
    "id": 8964,
    "name": "Tadley Calleva",
    "zh_name": "塔德利",
    "country": "England",
    "aliases": [
      "塔德利",
      "Tadley Calleva"
    ]
  },
  {
    "id": 9309,
    "name": "Saint-Pierre Milizac",
    "zh_name": "圣皮埃尔米利扎克",
    "country": "France",
    "aliases": [
      "圣皮埃尔米利扎克",
      "Saint-Pierre Milizac"
    ]
  },
  {
    "id": 9315,
    "name": "Union Saint-Jean",
    "zh_name": "圣让联盟",
    "country": "France",
    "aliases": [
      "圣让联盟",
      "Union Saint-Jean"
    ]
  },
  {
    "id": 9387,
    "name": "Gimnástica Segoviana",
    "zh_name": "塞哥维亚体操",
    "country": "Spain",
    "aliases": [
      "塞哥维亚体操",
      "Gimnástica Segoviana"
    ]
  },
  {
    "id": 9388,
    "name": "Guijuelo",
    "zh_name": "吉胡埃洛",
    "country": "Spain",
    "aliases": [
      "吉胡埃洛",
      "Guijuelo"
    ]
  },
  {
    "id": 9756,
    "name": "Ciudad de Lucena",
    "zh_name": "卢塞纳城",
    "country": "Spain",
    "aliases": [
      "卢塞纳城",
      "Ciudad de Lucena"
    ]
  },
  {
    "id": 10293,
    "name": "Mexico U20",
    "zh_name": "墨西哥U20",
    "country": "Mexico",
    "aliases": [
      "墨西哥U20",
      "Mexico U20"
    ]
  },
  {
    "id": 10328,
    "name": "Bulgaria U19",
    "zh_name": "保加利亚U19",
    "country": "Bulgaria",
    "aliases": [
      "保加利亚U19",
      "Bulgaria U19"
    ]
  },
  {
    "id": 10333,
    "name": "Finland U19",
    "zh_name": "芬兰U19",
    "country": "Finland",
    "aliases": [
      "芬兰U19",
      "Finland U19"
    ]
  },
  {
    "id": 10334,
    "name": "France U19",
    "zh_name": "法国U19",
    "country": "France",
    "aliases": [
      "法国U19",
      "France U19"
    ]
  },
  {
    "id": 10336,
    "name": "Germany U19",
    "zh_name": "德国U19",
    "country": "Germany",
    "aliases": [
      "德国U19",
      "Germany U19"
    ]
  },
  {
    "id": 10345,
    "name": "Scotland U19",
    "zh_name": "苏格兰U19",
    "country": "Scotland",
    "aliases": [
      "苏格兰U19",
      "Scotland U19"
    ]
  },
  {
    "id": 10350,
    "name": "Switzerland U19",
    "zh_name": "瑞士U19",
    "country": "Switzerland",
    "aliases": [
      "瑞士U19",
      "Switzerland U19"
    ]
  },
  {
    "id": 10352,
    "name": "Ukraine U19",
    "zh_name": "乌克兰U19",
    "country": "Ukraine",
    "aliases": [
      "乌克兰U19",
      "Ukraine U19"
    ]
  },
  {
    "id": 10361,
    "name": "Estonia U19",
    "zh_name": "爱沙尼亚U19",
    "country": "Estonia",
    "aliases": [
      "爱沙尼亚U19",
      "Estonia U19"
    ]
  },
  {
    "id": 10367,
    "name": "Kazakhstan U19",
    "zh_name": "哈萨克斯坦U19",
    "country": "Kazakhstan",
    "aliases": [
      "哈萨克斯坦U19",
      "Kazakhstan U19"
    ]
  },
  {
    "id": 10374,
    "name": "Montenegro U19",
    "zh_name": "黑山U19",
    "country": "Montenegro",
    "aliases": [
      "黑山U19",
      "Montenegro U19"
    ]
  },
  {
    "id": 10408,
    "name": "Suzuka Unlimited",
    "zh_name": "铃鹿无限",
    "country": "Japan",
    "aliases": [
      "铃鹿无限",
      "Suzuka Unlimited"
    ]
  },
  {
    "id": 10958,
    "name": "Syria U23",
    "zh_name": "叙利亚23",
    "country": "Syria",
    "aliases": [
      "叙利亚23",
      "Syria U23",
      "叙利亚亚运男足"
    ]
  },
  {
    "id": 10959,
    "name": "Tajikistan U23",
    "zh_name": "塔吉克亚运男足",
    "country": "Tajikistan",
    "aliases": [
      "塔吉克亚运男足",
      "Tajikistan U23",
      "塔吉克斯坦亚运男足"
    ]
  },
  {
    "id": 10984,
    "name": "Saint Martin",
    "zh_name": "法属圣马丁",
    "country": "Saint-Martin",
    "aliases": [
      "法属圣马丁",
      "Saint Martin"
    ]
  },
  {
    "id": 11446,
    "name": "Japan Soccer College",
    "zh_name": "日本足球学院",
    "country": "Japan",
    "aliases": [
      "日本足球学院",
      "Japan Soccer College"
    ]
  },
  {
    "id": 12503,
    "name": "Cameroon U17",
    "zh_name": "喀麦隆U17",
    "country": "World",
    "aliases": [
      "喀麦隆U17",
      "Cameroon U17"
    ]
  },
  {
    "id": 13601,
    "name": "Espaly-Saint-Marcel",
    "zh_name": "埃斯帕利",
    "country": "France",
    "aliases": [
      "埃斯帕利",
      "Espaly-Saint-Marcel"
    ]
  },
  {
    "id": 13609,
    "name": "Libourne",
    "zh_name": "利布尔讷",
    "country": "France",
    "aliases": [
      "利布尔讷",
      "Libourne"
    ]
  },
  {
    "id": 13736,
    "name": "Marmande",
    "zh_name": "马尔芒德",
    "country": "France",
    "aliases": [
      "马尔芒德",
      "Marmande"
    ]
  },
  {
    "id": 13754,
    "name": "Vénissieux",
    "zh_name": "韦尼雪",
    "country": "France",
    "aliases": [
      "韦尼雪",
      "Vénissieux"
    ]
  },
  {
    "id": 14411,
    "name": "Hashtag United",
    "zh_name": "标签联",
    "country": "England",
    "aliases": [
      "标签联",
      "Hashtag United"
    ]
  },
  {
    "id": 15216,
    "name": "Oyama",
    "zh_name": "小山",
    "country": "Japan",
    "aliases": [
      "小山",
      "Oyama"
    ]
  },
  {
    "id": 15325,
    "name": "Tedeón",
    "zh_name": "特德翁",
    "country": "Spain",
    "aliases": [
      "特德翁",
      "Tedeón"
    ]
  },
  {
    "id": 16201,
    "name": "Chile U20",
    "zh_name": "智利U20",
    "country": "Chile",
    "aliases": [
      "智利U20",
      "Chile U20"
    ]
  },
  {
    "id": 16413,
    "name": "Saint-Meziery",
    "zh_name": "圣梅济",
    "country": "France",
    "aliases": [
      "圣梅济",
      "Saint-Meziery"
    ]
  },
  {
    "id": 16452,
    "name": "Jinju Citizen",
    "zh_name": "晋州市民",
    "country": "South-Korea",
    "aliases": [
      "晋州市民",
      "Jinju Citizen"
    ]
  },
  {
    "id": 17896,
    "name": "Hong Kong W",
    "zh_name": "中国香港女足",
    "country": "Hong-Kong",
    "aliases": [
      "中国香港女足",
      "Hong Kong W",
      "香港女足",
      "香港女"
    ]
  },
  {
    "id": 17940,
    "name": "Azerbaijan U17",
    "zh_name": "阿塞拜疆U17",
    "country": "World",
    "aliases": [
      "阿塞拜疆U17",
      "Azerbaijan U17"
    ]
  },
  {
    "id": 17943,
    "name": "Bosnia-Herzegovina U17",
    "zh_name": "波黑U17",
    "country": "Bosnia-Herzegovina",
    "aliases": [
      "波黑U17",
      "Bosnia-Herzegovina U17"
    ]
  },
  {
    "id": 17944,
    "name": "Bulgaria U17",
    "zh_name": "保加利亚U17",
    "country": "World",
    "aliases": [
      "保加利亚U17",
      "Bulgaria U17"
    ]
  },
  {
    "id": 17946,
    "name": "Cyprus U17",
    "zh_name": "塞浦路斯U17",
    "country": "Cyprus",
    "aliases": [
      "塞浦路斯U17",
      "Cyprus U17"
    ]
  },
  {
    "id": 17951,
    "name": "Faroe Islands U17",
    "zh_name": "法罗群岛U17",
    "country": "World",
    "aliases": [
      "法罗群岛U17",
      "Faroe Islands U17"
    ]
  },
  {
    "id": 17958,
    "name": "Kazakhstan U17",
    "zh_name": "哈萨克斯坦U17",
    "country": "World",
    "aliases": [
      "哈萨克斯坦U17",
      "Kazakhstan U17"
    ]
  },
  {
    "id": 17960,
    "name": "Latvia U17",
    "zh_name": "拉脱维亚U17",
    "country": "Latvia",
    "aliases": [
      "拉脱维亚U17",
      "Latvia U17"
    ]
  },
  {
    "id": 17961,
    "name": "Liechtenstein U17",
    "zh_name": "列支敦士登U17",
    "country": "World",
    "aliases": [
      "列支敦士登U17",
      "Liechtenstein U17"
    ]
  },
  {
    "id": 17965,
    "name": "Moldova U17",
    "zh_name": "摩尔多瓦U17",
    "country": "World",
    "aliases": [
      "摩尔多瓦U17",
      "Moldova U17"
    ]
  },
  {
    "id": 18148,
    "name": "Saint-Cyr Collonges",
    "zh_name": "圣西尔",
    "country": "France",
    "aliases": [
      "圣西尔",
      "Saint-Cyr Collonges"
    ]
  },
  {
    "id": 19626,
    "name": "Iraq U20",
    "zh_name": "伊拉克U20",
    "country": "Iraq",
    "aliases": [
      "伊拉克U20",
      "Iraq U20"
    ]
  },
  {
    "id": 19627,
    "name": "Jordan U20",
    "zh_name": "约旦U20",
    "country": "Jordan",
    "aliases": [
      "约旦U20",
      "Jordan U20"
    ]
  },
  {
    "id": 20018,
    "name": "Peterborough United U21",
    "zh_name": "彼得堡联U21",
    "country": "England",
    "aliases": [
      "彼得堡联U21",
      "Peterborough United U21"
    ]
  },
  {
    "id": 20086,
    "name": "Sheffield United U21",
    "zh_name": "谢菲尔德联U21",
    "country": "England",
    "aliases": [
      "谢菲尔德联U21",
      "Sheffield United U21"
    ]
  },
  {
    "id": 20192,
    "name": "Rače",
    "zh_name": "拉切",
    "country": "Slovenia",
    "aliases": [
      "拉切",
      "Rače"
    ]
  },
  {
    "id": 21000,
    "name": "Panama U17",
    "zh_name": "巴拿马U17",
    "country": "World",
    "aliases": [
      "巴拿马U17",
      "Panama U17"
    ]
  },
  {
    "id": 21344,
    "name": "Beluga Rosso Iwami",
    "zh_name": "石见白鲸",
    "country": "Japan",
    "aliases": [
      "石见白鲸",
      "Beluga Rosso Iwami"
    ]
  },
  {
    "id": 21443,
    "name": "Qatar U17",
    "zh_name": "卡塔尔U17",
    "country": "Qatar",
    "aliases": [
      "卡塔尔U17",
      "Qatar U17"
    ]
  },
  {
    "id": 21447,
    "name": "Vietnam U17",
    "zh_name": "越南U17",
    "country": "World",
    "aliases": [
      "越南U17",
      "Vietnam U17"
    ]
  },
  {
    "id": 21474,
    "name": "Norway U18",
    "zh_name": "挪威U18",
    "country": "Norway",
    "aliases": [
      "挪威U18",
      "Norway U18"
    ]
  },
  {
    "id": 22173,
    "name": "Fleetwood Town U21",
    "zh_name": "弗利特伍德U21",
    "country": "England",
    "aliases": [
      "弗利特伍德U21",
      "Fleetwood Town U21"
    ]
  },
  {
    "id": 22437,
    "name": "Serbia U18",
    "zh_name": "塞尔维亚U18",
    "country": "Serbia",
    "aliases": [
      "塞尔维亚U18",
      "Serbia U18"
    ]
  },
  {
    "id": 26727,
    "name": "Atletico Calatayud",
    "zh_name": "卡拉塔尤德",
    "country": "Spain",
    "aliases": [
      "卡拉塔尤德",
      "Atletico Calatayud"
    ]
  },
  {
    "id": 149,
    "name": "Paysandu",
    "zh_name": "派桑杜",
    "country": "Brazil",
    "aliases": [
      "派桑杜",
      "Paysandu"
    ]
  },
  {
    "id": 432,
    "name": "Tours",
    "zh_name": "图尔",
    "country": "France",
    "aliases": [
      "图尔",
      "Tours"
    ]
  },
  {
    "id": 524,
    "name": "Perugia",
    "zh_name": "佩鲁贾",
    "country": "Italy",
    "aliases": [
      "佩鲁贾",
      "Perugia"
    ]
  },
  {
    "id": 696,
    "name": "Balzan FC",
    "zh_name": "巴尔赞",
    "country": "World",
    "aliases": [
      "巴尔赞",
      "Balzan FC"
    ]
  },
  {
    "id": 800,
    "name": "Ucam Murcia",
    "zh_name": "穆尔西亚",
    "country": "Spain",
    "aliases": [
      "穆尔西亚",
      "Ucam Murcia"
    ]
  },
  {
    "id": 820,
    "name": "CS Cartagines",
    "zh_name": "卡开心尼斯",
    "country": "Costa-Rica",
    "aliases": [
      "卡开心尼斯",
      "CS Cartagines"
    ]
  },
  {
    "id": 878,
    "name": "Alessandria",
    "zh_name": "阿莱桑德里亚",
    "country": "Italy",
    "aliases": [
      "阿莱桑德里亚",
      "Alessandria"
    ]
  },
  {
    "id": 884,
    "name": "Feralpisalo",
    "zh_name": "费拉尔皮萨洛",
    "country": "Italy",
    "aliases": [
      "费拉尔皮萨洛",
      "Feralpisalo"
    ]
  },
  {
    "id": 1051,
    "name": "CD Olimpia",
    "zh_name": "奥林匹亚",
    "country": "Honduras",
    "aliases": [
      "奥林匹亚",
      "CD Olimpia"
    ]
  },
  {
    "id": 1121,
    "name": "Vorskla Poltava",
    "zh_name": "波尔塔瓦沃尔斯克拉",
    "country": "World",
    "aliases": [
      "波尔塔瓦沃尔斯克拉",
      "Vorskla Poltava"
    ]
  },
  {
    "id": 1196,
    "name": "Uberlandia",
    "zh_name": "乌贝兰迪亚",
    "country": "Brazil",
    "aliases": [
      "乌贝兰迪亚",
      "Uberlandia"
    ]
  },
  {
    "id": 1197,
    "name": "Botafogo PB",
    "zh_name": "博塔弗戈PB",
    "country": "Brazil",
    "aliases": [
      "博塔弗戈PB",
      "Botafogo PB"
    ]
  },
  {
    "id": 1207,
    "name": "ASA",
    "zh_name": "阿拉皮拉卡ASA",
    "country": "Brazil",
    "aliases": [
      "阿拉皮拉卡ASA",
      "ASA"
    ]
  },
  {
    "id": 1281,
    "name": "Hsc 21",
    "zh_name": "哈克斯贝亨HSC21",
    "country": "Netherlands",
    "aliases": [
      "哈克斯贝亨HSC21",
      "Hsc 21",
      "HSC21"
    ]
  },
  {
    "id": 1292,
    "name": "Cholet",
    "zh_name": "绍莱",
    "country": "France",
    "aliases": [
      "绍莱",
      "Cholet"
    ]
  },
  {
    "id": 1316,
    "name": "Hallescher FC",
    "zh_name": "哈勒",
    "country": "Germany",
    "aliases": [
      "哈勒",
      "Hallescher FC"
    ]
  },
  {
    "id": 1341,
    "name": "Southend",
    "zh_name": "绍森德",
    "country": "England",
    "aliases": [
      "绍森德",
      "Southend"
    ]
  },
  {
    "id": 1377,
    "name": "Yeovil Town",
    "zh_name": "约维尔",
    "country": "England",
    "aliases": [
      "约维尔",
      "Yeovil Town"
    ]
  },
  {
    "id": 1391,
    "name": "Alloa Athletic",
    "zh_name": "阿洛厄竞技",
    "country": "Scotland",
    "aliases": [
      "阿洛厄竞技",
      "Alloa Athletic"
    ]
  },
  {
    "id": 1464,
    "name": "Llaneros",
    "zh_name": "利亚内罗斯",
    "country": "Colombia",
    "aliases": [
      "利亚内罗斯",
      "Llaneros"
    ]
  },
  {
    "id": 1497,
    "name": "Mauritius",
    "zh_name": "毛里求斯",
    "country": "World",
    "aliases": [
      "毛里求斯",
      "Mauritius"
    ]
  },
  {
    "id": 1535,
    "name": "Djibouti",
    "zh_name": "吉布提",
    "country": "Djibouti",
    "aliases": [
      "吉布提",
      "Djibouti"
    ]
  },
  {
    "id": 1560,
    "name": "Bangladesh",
    "zh_name": "孟加拉国",
    "country": "Bangladesh",
    "aliases": [
      "孟加拉国",
      "Bangladesh"
    ]
  },
  {
    "id": 1577,
    "name": "Al Ahly",
    "zh_name": "开罗阿赫利",
    "country": "Egypt",
    "aliases": [
      "开罗阿赫利",
      "Al Ahly"
    ]
  },
  {
    "id": 1634,
    "name": "FC 08 Homburg",
    "zh_name": "洪堡",
    "country": "Germany",
    "aliases": [
      "洪堡",
      "FC 08 Homburg"
    ]
  },
  {
    "id": 1822,
    "name": "Eastleigh",
    "zh_name": "伊斯特利",
    "country": "England",
    "aliases": [
      "伊斯特利",
      "Eastleigh"
    ]
  },
  {
    "id": 1823,
    "name": "Gateshead",
    "zh_name": "盖茨黑德",
    "country": "England",
    "aliases": [
      "盖茨黑德",
      "Gateshead"
    ]
  },
  {
    "id": 1836,
    "name": "Woking",
    "zh_name": "沃金",
    "country": "England",
    "aliases": [
      "沃金",
      "Woking"
    ]
  },
  {
    "id": 1839,
    "name": "AFC Fylde",
    "zh_name": "AFC菲尔德",
    "country": "England",
    "aliases": [
      "AFC菲尔德",
      "AFC Fylde"
    ]
  },
  {
    "id": 2012,
    "name": "PFC Sochi",
    "zh_name": "索契",
    "country": "World",
    "aliases": [
      "索契",
      "PFC Sochi"
    ]
  },
  {
    "id": 2080,
    "name": "Haka",
    "zh_name": "哈卡",
    "country": "Finland",
    "aliases": [
      "哈卡",
      "Haka"
    ]
  },
  {
    "id": 2174,
    "name": "Osters IF",
    "zh_name": "奥斯特",
    "country": "Sweden",
    "aliases": [
      "奥斯特",
      "Osters IF"
    ]
  },
  {
    "id": 2332,
    "name": "Cobreloa",
    "zh_name": "科布雷洛阿",
    "country": "Chile",
    "aliases": [
      "科布雷洛阿",
      "Cobreloa"
    ]
  },
  {
    "id": 2333,
    "name": "Santiago Wanderers",
    "zh_name": "圣地亚哥流浪者",
    "country": "Chile",
    "aliases": [
      "圣地亚哥流浪者",
      "Santiago Wanderers"
    ]
  },
  {
    "id": 2537,
    "name": "Auckland City",
    "zh_name": "奥克兰城",
    "country": "New-Zealand",
    "aliases": [
      "奥克兰城",
      "Auckland City"
    ]
  },
  {
    "id": 2806,
    "name": "Zamora FC",
    "zh_name": "委内瑞拉萨莫拉",
    "country": "Venezuela",
    "aliases": [
      "委内瑞拉萨莫拉",
      "Zamora FC"
    ]
  },
  {
    "id": 2824,
    "name": "Mineros de Guyana",
    "zh_name": "圭亚那矿工",
    "country": "World",
    "aliases": [
      "圭亚那矿工",
      "Mineros de Guyana"
    ]
  },
  {
    "id": 3007,
    "name": "AG Caennaise",
    "zh_name": "卡昂前锋",
    "country": "France",
    "aliases": [
      "卡昂前锋",
      "AG Caennaise"
    ]
  },
  {
    "id": 3027,
    "name": "Bobigny",
    "zh_name": "博比尼",
    "country": "France",
    "aliases": [
      "博比尼",
      "Bobigny"
    ]
  },
  {
    "id": 3033,
    "name": "Chamalières",
    "zh_name": "沙马利耶尔",
    "country": "France",
    "aliases": [
      "沙马利耶尔",
      "Chamalières"
    ]
  },
  {
    "id": 3067,
    "name": "Lannion",
    "zh_name": "拉尼翁",
    "country": "France",
    "aliases": [
      "拉尼翁",
      "Lannion"
    ]
  },
  {
    "id": 3106,
    "name": "Saint-Louis Neuweg",
    "zh_name": "圣路易讷韦格",
    "country": "France",
    "aliases": [
      "圣路易讷韦格",
      "Saint-Louis Neuweg"
    ]
  },
  {
    "id": 3114,
    "name": "Schiltigheim",
    "zh_name": "希尔蒂盖姆",
    "country": "France",
    "aliases": [
      "希尔蒂盖姆",
      "Schiltigheim"
    ]
  },
  {
    "id": 3155,
    "name": "Bressuire",
    "zh_name": "布雷叙尔",
    "country": "France",
    "aliases": [
      "布雷叙尔",
      "Bressuire"
    ]
  },
  {
    "id": 3169,
    "name": "Colomiers",
    "zh_name": "科洛米耶",
    "country": "France",
    "aliases": [
      "科洛米耶",
      "Colomiers"
    ]
  },
  {
    "id": 3199,
    "name": "Marseille Endoume",
    "zh_name": "马赛昂杜姆",
    "country": "France",
    "aliases": [
      "马赛昂杜姆",
      "Marseille Endoume"
    ]
  },
  {
    "id": 3202,
    "name": "Montauban TG",
    "zh_name": "蒙托邦",
    "country": "France",
    "aliases": [
      "蒙托邦",
      "Montauban TG"
    ]
  },
  {
    "id": 3227,
    "name": "Seyssinet-Pariset",
    "zh_name": "塞西内特",
    "country": "France",
    "aliases": [
      "塞西内特",
      "Seyssinet-Pariset"
    ]
  },
  {
    "id": 3245,
    "name": "APM Metz",
    "zh_name": "APM梅斯",
    "country": "France",
    "aliases": [
      "APM梅斯",
      "APM Metz"
    ]
  },
  {
    "id": 3300,
    "name": "Selongey",
    "zh_name": "塞隆盖",
    "country": "France",
    "aliases": [
      "塞隆盖",
      "Selongey"
    ]
  },
  {
    "id": 3301,
    "name": "Soleil Bischheim",
    "zh_name": "比沙伊姆太阳",
    "country": "France",
    "aliases": [
      "比沙伊姆太阳",
      "Soleil Bischheim"
    ]
  },
  {
    "id": 3307,
    "name": "Steenvoorde",
    "zh_name": "斯滕沃尔德",
    "country": "France",
    "aliases": [
      "斯滕沃尔德",
      "Steenvoorde"
    ]
  },
  {
    "id": 3310,
    "name": "TA Rennes",
    "zh_name": "TA雷恩",
    "country": "France",
    "aliases": [
      "TA雷恩",
      "TA Rennes"
    ]
  },
  {
    "id": 3589,
    "name": "Fatih Karagümrük",
    "zh_name": "卡拉古鲁克",
    "country": "Turkey",
    "aliases": [
      "卡拉古鲁克",
      "Fatih Karagümrük"
    ]
  },
  {
    "id": 3830,
    "name": "Forge",
    "zh_name": "福尔赫",
    "country": "Canada",
    "aliases": [
      "福尔赫",
      "Forge"
    ]
  },
  {
    "id": 4314,
    "name": "Azul Claro Numazu",
    "zh_name": "沼津青蓝",
    "country": "Japan",
    "aliases": [
      "沼津青蓝",
      "Azul Claro Numazu"
    ]
  },
  {
    "id": 4394,
    "name": "Gosier",
    "zh_name": "戈西耶",
    "country": "Guadeloupe",
    "aliases": [
      "戈西耶",
      "Gosier"
    ]
  },
  {
    "id": 4632,
    "name": "Sfîntul Gheorghe",
    "zh_name": "圣格奥尔基",
    "country": "World",
    "aliases": [
      "圣格奥尔基",
      "Sfîntul Gheorghe"
    ]
  },
  {
    "id": 4691,
    "name": "Gainsborough Trinity",
    "zh_name": "盖恩斯伯勒",
    "country": "England",
    "aliases": [
      "盖恩斯伯勒",
      "Gainsborough Trinity"
    ]
  },
  {
    "id": 4695,
    "name": "Kidderminster Harriers",
    "zh_name": "基德明斯特",
    "country": "England",
    "aliases": [
      "基德明斯特",
      "Kidderminster Harriers"
    ]
  },
  {
    "id": 4700,
    "name": "Altrincham",
    "zh_name": "奥特林厄姆",
    "country": "England",
    "aliases": [
      "奥特林厄姆",
      "Altrincham"
    ]
  },
  {
    "id": 4701,
    "name": "Brackley Town",
    "zh_name": "布拉克利",
    "country": "England",
    "aliases": [
      "布拉克利",
      "Brackley Town"
    ]
  },
  {
    "id": 4707,
    "name": "Spennymoor Town",
    "zh_name": "斯彭尼穆尔",
    "country": "England",
    "aliases": [
      "斯彭尼穆尔",
      "Spennymoor Town"
    ]
  },
  {
    "id": 5158,
    "name": "Bermuda",
    "zh_name": "百慕大",
    "country": "Bermuda",
    "aliases": [
      "百慕大",
      "Bermuda"
    ]
  },
  {
    "id": 5258,
    "name": "Cornellà",
    "zh_name": "科尔内利亚",
    "country": "Spain",
    "aliases": [
      "科尔内利亚",
      "Cornellà"
    ]
  },
  {
    "id": 5273,
    "name": "Poblense",
    "zh_name": "波夫伦斯",
    "country": "Spain",
    "aliases": [
      "波夫伦斯",
      "Poblense"
    ]
  },
  {
    "id": 5526,
    "name": "Antigua and Barbuda",
    "zh_name": "安提瓜和巴布达",
    "country": "World",
    "aliases": [
      "安提瓜和巴布达",
      "Antigua and Barbuda"
    ]
  },
  {
    "id": 5532,
    "name": "Dominican Republic",
    "zh_name": "多米尼加共和国",
    "country": "Dominican-Republic",
    "aliases": [
      "多米尼加共和国",
      "Dominican Republic"
    ]
  },
  {
    "id": 5535,
    "name": "Pakistan",
    "zh_name": "巴基斯坦",
    "country": "World",
    "aliases": [
      "巴基斯坦",
      "Pakistan"
    ]
  },
  {
    "id": 5540,
    "name": "St. Lucia",
    "zh_name": "圣卢西亚",
    "country": "Saint-Lucia",
    "aliases": [
      "圣卢西亚",
      "St. Lucia"
    ]
  },
  {
    "id": 6702,
    "name": "Trollhättan",
    "zh_name": "特罗尔海坦",
    "country": "Sweden",
    "aliases": [
      "特罗尔海坦",
      "Trollhättan"
    ]
  },
  {
    "id": 6955,
    "name": "Siarka Tarnobrzeg",
    "zh_name": "塔尔诺布热格硫磺",
    "country": "Poland",
    "aliases": [
      "塔尔诺布热格硫磺",
      "Siarka Tarnobrzeg"
    ]
  },
  {
    "id": 7056,
    "name": "Busan Transportation",
    "zh_name": "釜山交通",
    "country": "South-Korea",
    "aliases": [
      "釜山交通",
      "Busan Transportation"
    ]
  },
  {
    "id": 7068,
    "name": "Daejeon Korail",
    "zh_name": "大田地铁",
    "country": "South-Korea",
    "aliases": [
      "大田地铁",
      "Daejeon Korail"
    ]
  },
  {
    "id": 7075,
    "name": "Gangneung City",
    "zh_name": "江陵市",
    "country": "South-Korea",
    "aliases": [
      "江陵市",
      "Gangneung City"
    ]
  },
  {
    "id": 7126,
    "name": "Institute of Fitness",
    "zh_name": "鹿屋体育大学",
    "country": "Japan",
    "aliases": [
      "鹿屋体育大学",
      "Institute of Fitness"
    ]
  },
  {
    "id": 7148,
    "name": "Tokyo Int. University",
    "zh_name": "东京国际大学",
    "country": "Japan",
    "aliases": [
      "东京国际大学",
      "Tokyo Int. University"
    ]
  },
  {
    "id": 7149,
    "name": "Urayasu",
    "zh_name": "布里奥贝卡浦安",
    "country": "Japan",
    "aliases": [
      "布里奥贝卡浦安",
      "Urayasu"
    ]
  },
  {
    "id": 7239,
    "name": "Leek Town",
    "zh_name": "利克",
    "country": "England",
    "aliases": [
      "利克",
      "Leek Town"
    ]
  },
  {
    "id": 7259,
    "name": "Waltham Abbey",
    "zh_name": "沃尔瑟姆",
    "country": "England",
    "aliases": [
      "沃尔瑟姆",
      "Waltham Abbey"
    ]
  },
  {
    "id": 7266,
    "name": "Worksop Town",
    "zh_name": "沃克索普",
    "country": "England",
    "aliases": [
      "沃克索普",
      "Worksop Town"
    ]
  },
  {
    "id": 7629,
    "name": "Cirencester Town",
    "zh_name": "赛伦塞斯特",
    "country": "England",
    "aliases": [
      "赛伦塞斯特",
      "Cirencester Town"
    ]
  },
  {
    "id": 7675,
    "name": "Thame United",
    "zh_name": "泰晤联",
    "country": "England",
    "aliases": [
      "泰晤联",
      "Thame United"
    ]
  },
  {
    "id": 7677,
    "name": "Trafford",
    "zh_name": "特拉福德",
    "country": "England",
    "aliases": [
      "特拉福德",
      "Trafford"
    ]
  },
  {
    "id": 7721,
    "name": "Hednesford Town",
    "zh_name": "海德内斯福德",
    "country": "England",
    "aliases": [
      "海德内斯福德",
      "Hednesford Town"
    ]
  },
  {
    "id": 7752,
    "name": "Tamworth",
    "zh_name": "塔姆沃思",
    "country": "England",
    "aliases": [
      "塔姆沃思",
      "Tamworth"
    ]
  },
  {
    "id": 7756,
    "name": "Warrington Town",
    "zh_name": "沃灵顿",
    "country": "England",
    "aliases": [
      "沃灵顿",
      "Warrington Town"
    ]
  },
  {
    "id": 7761,
    "name": "Worthing",
    "zh_name": "沃辛",
    "country": "England",
    "aliases": [
      "沃辛",
      "Worthing"
    ]
  },
  {
    "id": 7770,
    "name": "Caxias",
    "zh_name": "卡西亚斯",
    "country": "Brazil",
    "aliases": [
      "卡西亚斯",
      "Caxias"
    ]
  },
  {
    "id": 7772,
    "name": "Confiança",
    "zh_name": "康菲安卡",
    "country": "Brazil",
    "aliases": [
      "康菲安卡",
      "Confiança"
    ]
  },
  {
    "id": 7780,
    "name": "Madureira",
    "zh_name": "马杜雷拉",
    "country": "Brazil",
    "aliases": [
      "马杜雷拉",
      "Madureira"
    ]
  },
  {
    "id": 7833,
    "name": "Maringá",
    "zh_name": "马林加",
    "country": "Brazil",
    "aliases": [
      "马林加",
      "Maringá"
    ]
  },
  {
    "id": 8119,
    "name": "Guam",
    "zh_name": "关岛",
    "country": "Guam",
    "aliases": [
      "关岛",
      "Guam"
    ]
  },
  {
    "id": 8146,
    "name": "Boston United",
    "zh_name": "波士顿联",
    "country": "England",
    "aliases": [
      "波士顿联",
      "Boston United"
    ]
  },
  {
    "id": 8151,
    "name": "Andratx",
    "zh_name": "安德拉特斯",
    "country": "Spain",
    "aliases": [
      "安德拉特斯",
      "Andratx"
    ]
  },
  {
    "id": 8171,
    "name": "Suriname",
    "zh_name": "苏里南",
    "country": "Suriname",
    "aliases": [
      "苏里南",
      "Suriname"
    ]
  },
  {
    "id": 8175,
    "name": "Papua New Guinea",
    "zh_name": "巴布亚新几内亚",
    "country": "Papua-New-Guinea",
    "aliases": [
      "巴布亚新几内亚",
      "Papua New Guinea"
    ]
  },
  {
    "id": 8699,
    "name": "Barton Town Old Boys",
    "zh_name": "巴顿镇",
    "country": "England",
    "aliases": [
      "巴顿镇",
      "Barton Town Old Boys"
    ]
  },
  {
    "id": 8778,
    "name": "Exmouth",
    "zh_name": "埃克斯茅斯",
    "country": "England",
    "aliases": [
      "埃克斯茅斯",
      "Exmouth"
    ]
  },
  {
    "id": 9237,
    "name": "C' Chartres",
    "zh_name": "C'沙特尔",
    "country": "France",
    "aliases": [
      "C'沙特尔",
      "C' Chartres"
    ]
  },
  {
    "id": 9251,
    "name": "Amiens AC",
    "zh_name": "亚眠AC",
    "country": "France",
    "aliases": [
      "亚眠AC",
      "Amiens AC"
    ]
  },
  {
    "id": 9254,
    "name": "Chasselay MDA",
    "zh_name": "沙斯莱",
    "country": "France",
    "aliases": [
      "沙斯莱",
      "Chasselay MDA"
    ]
  },
  {
    "id": 9313,
    "name": "Thonon Évian",
    "zh_name": "托农埃维昂",
    "country": "France",
    "aliases": [
      "托农埃维昂",
      "Thonon Évian"
    ]
  },
  {
    "id": 9355,
    "name": "Lokomotive Leipzig",
    "zh_name": "莱比锡火车头",
    "country": "Germany",
    "aliases": [
      "莱比锡火车头",
      "Lokomotive Leipzig"
    ]
  },
  {
    "id": 9367,
    "name": "Borussia Dortmund II",
    "zh_name": "多特蒙德B队",
    "country": "World",
    "aliases": [
      "多特蒙德B队",
      "Borussia Dortmund II"
    ]
  },
  {
    "id": 9405,
    "name": "Peña Deportiva",
    "zh_name": "佩尼亚德波尔蒂瓦",
    "country": "Spain",
    "aliases": [
      "佩尼亚德波尔蒂瓦",
      "Peña Deportiva"
    ]
  },
  {
    "id": 9412,
    "name": "SS Reyes",
    "zh_name": "圣塞巴斯蒂安雷耶斯",
    "country": "Spain",
    "aliases": [
      "圣塞巴斯蒂安雷耶斯",
      "SS Reyes"
    ]
  },
  {
    "id": 9588,
    "name": "Salamanca UDS",
    "zh_name": "萨拉曼卡UDS",
    "country": "Spain",
    "aliases": [
      "萨拉曼卡UDS",
      "Salamanca UDS"
    ]
  },
  {
    "id": 9604,
    "name": "Arenteiro",
    "zh_name": "阿伦泰罗",
    "country": "Spain",
    "aliases": [
      "阿伦泰罗",
      "Arenteiro"
    ]
  },
  {
    "id": 9811,
    "name": "Deportiva Minera",
    "zh_name": "米内拉体育",
    "country": "Spain",
    "aliases": [
      "米内拉体育",
      "Deportiva Minera"
    ]
  },
  {
    "id": 10157,
    "name": "Darlington 1883",
    "zh_name": "达灵顿",
    "country": "England",
    "aliases": [
      "达灵顿",
      "Darlington 1883"
    ]
  },
  {
    "id": 10169,
    "name": "Atlético Ottawa",
    "zh_name": "渥太华竞技",
    "country": "Canada",
    "aliases": [
      "渥太华竞技",
      "Atlético Ottawa"
    ]
  },
  {
    "id": 10179,
    "name": "Morocco U23",
    "zh_name": "摩洛哥U23",
    "country": "World",
    "aliases": [
      "摩洛哥U23",
      "Morocco U23"
    ]
  },
  {
    "id": 10186,
    "name": "Algeria U23",
    "zh_name": "阿尔及利亚U23",
    "country": "World",
    "aliases": [
      "阿尔及利亚U23",
      "Algeria U23"
    ]
  },
  {
    "id": 10306,
    "name": "United States U20",
    "zh_name": "美国U20",
    "country": "USA",
    "aliases": [
      "美国U20",
      "United States U20"
    ]
  },
  {
    "id": 10330,
    "name": "Czech Republic U19",
    "zh_name": "捷克U19",
    "country": "Czech-Republic",
    "aliases": [
      "捷克U19",
      "Czech Republic U19"
    ]
  },
  {
    "id": 10360,
    "name": "Cyprus U19",
    "zh_name": "塞浦路斯U19",
    "country": "Cyprus",
    "aliases": [
      "塞浦路斯U19",
      "Cyprus U19"
    ]
  },
  {
    "id": 10370,
    "name": "Lithuania U19",
    "zh_name": "立陶宛U19",
    "country": "Lithuania",
    "aliases": [
      "立陶宛U19",
      "Lithuania U19"
    ]
  },
  {
    "id": 10380,
    "name": "Sweden U19",
    "zh_name": "瑞典U19",
    "country": "Sweden",
    "aliases": [
      "瑞典U19",
      "Sweden U19"
    ]
  },
  {
    "id": 10410,
    "name": "Tokyo Musashino City",
    "zh_name": "东京武藏野城",
    "country": "Japan",
    "aliases": [
      "东京武藏野城",
      "Tokyo Musashino City"
    ]
  },
  {
    "id": 10684,
    "name": "La Roche sur Yon",
    "zh_name": "永河畔拉罗什",
    "country": "France",
    "aliases": [
      "永河畔拉罗什",
      "La Roche sur Yon"
    ]
  },
  {
    "id": 11026,
    "name": "Côte d'Ivoire U20",
    "zh_name": "科特迪瓦U20",
    "country": "Ivory-Coast",
    "aliases": [
      "科特迪瓦U20",
      "Côte d'Ivoire U20"
    ]
  },
  {
    "id": 11406,
    "name": "Ococias Kyoto",
    "zh_name": "京都欢迎光临",
    "country": "Japan",
    "aliases": [
      "京都欢迎光临",
      "Ococias Kyoto"
    ]
  },
  {
    "id": 11423,
    "name": "Tonan Maebashi",
    "zh_name": "前桥图南",
    "country": "Japan",
    "aliases": [
      "前桥图南",
      "Tonan Maebashi"
    ]
  },
  {
    "id": 11437,
    "name": "Veroskronos Tsuno",
    "zh_name": "J.FC宫崎",
    "country": "Japan",
    "aliases": [
      "J.FC宫崎",
      "Veroskronos Tsuno"
    ]
  },
  {
    "id": 11439,
    "name": "Juntendo Uinversity",
    "zh_name": "顺天堂大学",
    "country": "Japan",
    "aliases": [
      "顺天堂大学",
      "Juntendo Uinversity"
    ]
  },
  {
    "id": 11442,
    "name": "Toyama Shinjo",
    "zh_name": "富山新庄",
    "country": "Japan",
    "aliases": [
      "富山新庄",
      "Toyama Shinjo"
    ]
  },
  {
    "id": 11912,
    "name": "Swansea City U21",
    "zh_name": "斯旺西U21",
    "country": "England",
    "aliases": [
      "斯旺西U21",
      "Swansea City U21"
    ]
  },
  {
    "id": 12521,
    "name": "Tajikistan U17",
    "zh_name": "塔吉克斯坦U17",
    "country": "World",
    "aliases": [
      "塔吉克斯坦U17",
      "Tajikistan U17"
    ]
  },
  {
    "id": 12772,
    "name": "Gjilani",
    "zh_name": "吉兰",
    "country": "World",
    "aliases": [
      "吉兰",
      "Gjilani"
    ]
  },
  {
    "id": 13626,
    "name": "Saint-Renan",
    "zh_name": "圣雷南",
    "country": "France",
    "aliases": [
      "圣雷南",
      "Saint-Renan"
    ]
  },
  {
    "id": 13743,
    "name": "OS Aire-Sur-La-Lys",
    "zh_name": "艾尔",
    "country": "France",
    "aliases": [
      "艾尔",
      "OS Aire-Sur-La-Lys"
    ]
  },
  {
    "id": 14008,
    "name": "CSF Bălți",
    "zh_name": "伯尔齐",
    "country": "Moldova",
    "aliases": [
      "伯尔齐",
      "CSF Bălți"
    ]
  },
  {
    "id": 15114,
    "name": "Cannet Rocheville",
    "zh_name": "卡内罗什维尔",
    "country": "France",
    "aliases": [
      "卡内罗什维尔",
      "Cannet Rocheville"
    ]
  },
  {
    "id": 15116,
    "name": "Bayeux",
    "zh_name": "巴约",
    "country": "France",
    "aliases": [
      "巴约",
      "Bayeux"
    ]
  },
  {
    "id": 15524,
    "name": "Buñol",
    "zh_name": "布尼奥尔",
    "country": "Spain",
    "aliases": [
      "布尼奥尔",
      "Buñol"
    ]
  },
  {
    "id": 16202,
    "name": "Paraguay U20",
    "zh_name": "巴拉圭U20",
    "country": "Paraguay",
    "aliases": [
      "巴拉圭U20",
      "Paraguay U20"
    ]
  },
  {
    "id": 16203,
    "name": "Peru U20",
    "zh_name": "秘鲁U20",
    "country": "World",
    "aliases": [
      "秘鲁U20",
      "Peru U20"
    ]
  },
  {
    "id": 16239,
    "name": "Polonia Warszawa",
    "zh_name": "华沙波罗尼亚",
    "country": "Poland",
    "aliases": [
      "华沙波罗尼亚",
      "Polonia Warszawa"
    ]
  },
  {
    "id": 16931,
    "name": "India W",
    "zh_name": "印度女",
    "country": "India",
    "aliases": [
      "印度女",
      "India W",
      "印度女足"
    ]
  },
  {
    "id": 17262,
    "name": "China PR U20",
    "zh_name": "中国U20",
    "country": "China",
    "aliases": [
      "中国U20",
      "China PR U20"
    ]
  },
  {
    "id": 17941,
    "name": "Belarus U17",
    "zh_name": "白俄罗斯U17",
    "country": "World",
    "aliases": [
      "白俄罗斯U17",
      "Belarus U17"
    ]
  },
  {
    "id": 18271,
    "name": "Barra",
    "zh_name": "巴拉",
    "country": "Brazil",
    "aliases": [
      "巴拉",
      "Barra"
    ]
  },
  {
    "id": 18653,
    "name": "Dangjin Citizen",
    "zh_name": "唐津市民",
    "country": "South-Korea",
    "aliases": [
      "唐津市民",
      "Dangjin Citizen"
    ]
  },
  {
    "id": 18656,
    "name": "Pyeongchang United",
    "zh_name": "平昌联",
    "country": "South-Korea",
    "aliases": [
      "平昌联",
      "Pyeongchang United"
    ]
  },
  {
    "id": 19632,
    "name": "UAE U20",
    "zh_name": "阿联酋U20",
    "country": "United-Arab-Emirates",
    "aliases": [
      "阿联酋U20",
      "UAE U20"
    ]
  },
  {
    "id": 19916,
    "name": "Carnoux",
    "zh_name": "卡尔努",
    "country": "France",
    "aliases": [
      "卡尔努",
      "Carnoux"
    ]
  },
  {
    "id": 20016,
    "name": "Cardiff City U21",
    "zh_name": "卡迪夫城U21",
    "country": "England",
    "aliases": [
      "卡迪夫城U21",
      "Cardiff City U21"
    ]
  },
  {
    "id": 20017,
    "name": "Huddersfield Town U21",
    "zh_name": "哈德斯菲尔德U21",
    "country": "England",
    "aliases": [
      "哈德斯菲尔德U21",
      "Huddersfield Town U21"
    ]
  },
  {
    "id": 20033,
    "name": "Bihor Oradea",
    "zh_name": "比霍尔奥拉迪亚",
    "country": "Romania",
    "aliases": [
      "比霍尔奥拉迪亚",
      "Bihor Oradea"
    ]
  },
  {
    "id": 20095,
    "name": "Millwall U21",
    "zh_name": "米尔沃尔U21",
    "country": "England",
    "aliases": [
      "米尔沃尔U21",
      "Millwall U21"
    ]
  },
  {
    "id": 20601,
    "name": "Le Pays du Valois",
    "zh_name": "瓦卢瓦",
    "country": "France",
    "aliases": [
      "瓦卢瓦",
      "Le Pays du Valois"
    ]
  },
  {
    "id": 21061,
    "name": "Uzbekistan U20",
    "zh_name": "乌兹别克斯坦U20",
    "country": "Uzbekistan",
    "aliases": [
      "乌兹别克斯坦U20",
      "Uzbekistan U20"
    ]
  },
  {
    "id": 21444,
    "name": "Saudi Arabia U17",
    "zh_name": "沙特阿拉伯U17",
    "country": "World",
    "aliases": [
      "沙特阿拉伯U17",
      "Saudi Arabia U17"
    ]
  },
  {
    "id": 21446,
    "name": "Uzbekistan U17",
    "zh_name": "乌兹别克斯坦U17",
    "country": "Uzbekistan",
    "aliases": [
      "乌兹别克斯坦U17",
      "Uzbekistan U17"
    ]
  },
  {
    "id": 21467,
    "name": "Finland U18",
    "zh_name": "芬兰U18",
    "country": "World",
    "aliases": [
      "芬兰U18",
      "Finland U18"
    ]
  },
  {
    "id": 21476,
    "name": "Poland U18",
    "zh_name": "波兰U18",
    "country": "Poland",
    "aliases": [
      "波兰U18",
      "Poland U18"
    ]
  },
  {
    "id": 21477,
    "name": "Romania U18",
    "zh_name": "罗马尼亚U18",
    "country": "Romania",
    "aliases": [
      "罗马尼亚U18",
      "Romania U18"
    ]
  },
  {
    "id": 21479,
    "name": "Slovakia U18",
    "zh_name": "斯洛伐克U18",
    "country": "Slovakia",
    "aliases": [
      "斯洛伐克U18",
      "Slovakia U18"
    ]
  },
  {
    "id": 22000,
    "name": "FC Bacau",
    "zh_name": "巴克乌",
    "country": "Romania",
    "aliases": [
      "巴克乌",
      "FC Bacau"
    ]
  },
  {
    "id": 22145,
    "name": "Atlético Melilla",
    "zh_name": "梅利利亚竞技",
    "country": "Spain",
    "aliases": [
      "梅利利亚竞技",
      "Atlético Melilla"
    ]
  },
  {
    "id": 22340,
    "name": "Croatia U18",
    "zh_name": "克罗地亚U18",
    "country": "Croatia",
    "aliases": [
      "克罗地亚U18",
      "Croatia U18"
    ]
  },
  {
    "id": 22416,
    "name": "Dinamo Zagreb U21",
    "zh_name": "萨迪纳摩U21",
    "country": "World",
    "aliases": [
      "萨迪纳摩U21",
      "Dinamo Zagreb U21"
    ]
  },
  {
    "id": 22479,
    "name": "Juan Pablo II College",
    "zh_name": "胡安帕布罗二世",
    "country": "Peru",
    "aliases": [
      "胡安帕布罗二世",
      "Juan Pablo II College"
    ]
  },
  {
    "id": 22824,
    "name": "Gloria Bistriţa",
    "zh_name": "比斯特里察格洛里亚",
    "country": "Romania",
    "aliases": [
      "比斯特里察格洛里亚",
      "Gloria Bistriţa"
    ]
  },
  {
    "id": 22932,
    "name": "Falu BS",
    "zh_name": "法伦",
    "country": "Sweden",
    "aliases": [
      "法伦",
      "Falu BS"
    ]
  },
  {
    "id": 23089,
    "name": "Namyangju",
    "zh_name": "南杨州",
    "country": "South-Korea",
    "aliases": [
      "南杨州",
      "Namyangju"
    ]
  },
  {
    "id": 24546,
    "name": "OCPAM",
    "zh_name": "奥克帕姆",
    "country": "France",
    "aliases": [
      "奥克帕姆",
      "OCPAM"
    ]
  },
  {
    "id": 25033,
    "name": "Manises",
    "zh_name": "马尼塞斯",
    "country": "Spain",
    "aliases": [
      "马尼塞斯",
      "Manises"
    ]
  },
  {
    "id": 25282,
    "name": "USA U19",
    "zh_name": "美国U19",
    "country": "USA",
    "aliases": [
      "美国U19",
      "USA U19"
    ]
  },
  {
    "id": 25324,
    "name": "ASS Still Mutzig",
    "zh_name": "斯蒂尔穆齐",
    "country": "France",
    "aliases": [
      "斯蒂尔穆齐",
      "ASS Still Mutzig"
    ]
  },
  {
    "id": 25336,
    "name": "Freyming",
    "zh_name": "弗雷曼",
    "country": "France",
    "aliases": [
      "弗雷曼",
      "Freyming"
    ]
  },
  {
    "id": 25818,
    "name": "Côte d'Ivoire U17",
    "zh_name": "科特迪瓦U17",
    "country": "Ivory-Coast",
    "aliases": [
      "科特迪瓦U17",
      "Côte d'Ivoire U17"
    ]
  },
  {
    "id": 25819,
    "name": "Egypt U17",
    "zh_name": "埃及U17",
    "country": "World",
    "aliases": [
      "埃及U17",
      "Egypt U17"
    ]
  },
  {
    "id": 25821,
    "name": "Uganda U17",
    "zh_name": "乌干达U17",
    "country": "World",
    "aliases": [
      "乌干达U17",
      "Uganda U17"
    ]
  },
  {
    "id": 26061,
    "name": "Toyo University",
    "zh_name": "东洋大学",
    "country": "Japan",
    "aliases": [
      "东洋大学",
      "Toyo University"
    ]
  },
  {
    "id": 26115,
    "name": "Politehnica UTM",
    "zh_name": "摩尔多瓦理工",
    "country": "Moldova",
    "aliases": [
      "摩尔多瓦理工",
      "Politehnica UTM"
    ]
  },
  {
    "id": 27037,
    "name": "Montreuil",
    "zh_name": "蒙特勒伊",
    "country": "France",
    "aliases": [
      "蒙特勒伊",
      "Montreuil"
    ]
  },
  {
    "id": 27067,
    "name": "Uzbekistan U18",
    "zh_name": "乌兹别克斯坦U18",
    "country": "Uzbekistan",
    "aliases": [
      "乌兹别克斯坦U18",
      "Uzbekistan U18"
    ]
  },
  {
    "id": 27263,
    "name": "Montenegro U18",
    "zh_name": "黑山U18",
    "country": "Montenegro",
    "aliases": [
      "黑山U18",
      "Montenegro U18"
    ]
  },
  {
    "id": 27742,
    "name": "Mozambique U17",
    "zh_name": "莫桑比克U17",
    "country": "World",
    "aliases": [
      "莫桑比克U17",
      "Mozambique U17"
    ]
  },
  {
    "id": 28185,
    "name": "FC Porto U21",
    "zh_name": "波尔图U21",
    "country": "World",
    "aliases": [
      "波尔图U21",
      "FC Porto U21"
    ]
  },
  {
    "id": 28225,
    "name": "Wycombe U21",
    "zh_name": "威科姆U21",
    "country": "England",
    "aliases": [
      "威科姆U21",
      "Wycombe U21"
    ]
  },
  {
    "id": 28345,
    "name": "SE Dons",
    "zh_name": "SE唐斯",
    "country": "England",
    "aliases": [
      "SE唐斯",
      "SE Dons"
    ]
  },
  {
    "id": 137,
    "name": "Figueirense",
    "zh_name": "费古埃伦斯",
    "country": "Brazil",
    "aliases": [
      "费古埃伦斯",
      "Figueirense"
    ]
  },
  {
    "id": 754,
    "name": "ABC",
    "zh_name": "ABC纳塔尔",
    "country": "Brazil",
    "aliases": [
      "ABC纳塔尔",
      "ABC"
    ]
  },
  {
    "id": 862,
    "name": "Pordenone",
    "zh_name": "波代诺内",
    "country": "Italy",
    "aliases": [
      "波代诺内",
      "Pordenone"
    ]
  },
  {
    "id": 968,
    "name": "Wydad AC",
    "zh_name": "维达德",
    "country": "Morocco",
    "aliases": [
      "维达德",
      "Wydad AC"
    ]
  },
  {
    "id": 980,
    "name": "ES Tunis",
    "zh_name": "突尼斯希望",
    "country": "Tunisia",
    "aliases": [
      "突尼斯希望",
      "ES Tunis"
    ]
  },
  {
    "id": 1003,
    "name": "Bursaspor",
    "zh_name": "布尔萨体育",
    "country": "Turkey",
    "aliases": [
      "布尔萨体育",
      "Bursaspor"
    ]
  },
  {
    "id": 1036,
    "name": "Pyramids FC",
    "zh_name": "金字塔",
    "country": "Egypt",
    "aliases": [
      "金字塔",
      "Pyramids FC"
    ]
  },
  {
    "id": 1214,
    "name": "Portuguesa",
    "zh_name": "葡萄牙人",
    "country": "Brazil",
    "aliases": [
      "葡萄牙人",
      "Portuguesa"
    ]
  },
  {
    "id": 1270,
    "name": "Capelle",
    "zh_name": "卡佩勒",
    "country": "Netherlands",
    "aliases": [
      "卡佩勒",
      "Capelle"
    ]
  },
  {
    "id": 1294,
    "name": "Entente S St Gratien",
    "zh_name": "圣格拉蒂安",
    "country": "France",
    "aliases": [
      "圣格拉蒂安",
      "Entente S St Gratien"
    ]
  },
  {
    "id": 1323,
    "name": "Sportfreunde Lotte",
    "zh_name": "洛特",
    "country": "Germany",
    "aliases": [
      "洛特",
      "Sportfreunde Lotte"
    ]
  },
  {
    "id": 1366,
    "name": "Hartlepool",
    "zh_name": "哈特尔普",
    "country": "England",
    "aliases": [
      "哈特尔普",
      "Hartlepool"
    ]
  },
  {
    "id": 1539,
    "name": "Turkmenistan",
    "zh_name": "土库曼斯坦",
    "country": "World",
    "aliases": [
      "土库曼斯坦",
      "Turkmenistan"
    ]
  },
  {
    "id": 1556,
    "name": "Myanmar",
    "zh_name": "缅甸",
    "country": "Myanmar",
    "aliases": [
      "缅甸",
      "Myanmar"
    ]
  },
  {
    "id": 1557,
    "name": "Chinese Taipei",
    "zh_name": "中国台北",
    "country": "Chinese-Taipei",
    "aliases": [
      "中国台北",
      "Chinese Taipei"
    ]
  },
  {
    "id": 1561,
    "name": "North Korea",
    "zh_name": "朝鲜",
    "country": "North-Korea",
    "aliases": [
      "朝鲜",
      "North Korea"
    ]
  },
  {
    "id": 1622,
    "name": "SV Babelsberg 03",
    "zh_name": "巴贝尔斯贝格",
    "country": "Germany",
    "aliases": [
      "巴贝尔斯贝格",
      "SV Babelsberg 03"
    ]
  },
  {
    "id": 1628,
    "name": "Kickers Offenbach",
    "zh_name": "奥芬巴赫踢球者",
    "country": "Germany",
    "aliases": [
      "奥芬巴赫踢球者",
      "Kickers Offenbach"
    ]
  },
  {
    "id": 1631,
    "name": "Eintracht Norderstedt",
    "zh_name": "诺德施泰特",
    "country": "Germany",
    "aliases": [
      "诺德施泰特",
      "Eintracht Norderstedt"
    ]
  },
  {
    "id": 1636,
    "name": "BFC Dynamo",
    "zh_name": "BFC迪纳摩",
    "country": "Germany",
    "aliases": [
      "BFC迪纳摩",
      "BFC Dynamo"
    ]
  },
  {
    "id": 1692,
    "name": "Reggina",
    "zh_name": "雷吉纳",
    "country": "Italy",
    "aliases": [
      "雷吉纳",
      "Reggina"
    ]
  },
  {
    "id": 1726,
    "name": "Brazil W",
    "zh_name": "巴西女足",
    "country": "World",
    "aliases": [
      "巴西女足",
      "Brazil W"
    ]
  },
  {
    "id": 1776,
    "name": "Russia W",
    "zh_name": "俄罗斯女足",
    "country": "World",
    "aliases": [
      "俄罗斯女足",
      "Russia W"
    ]
  },
  {
    "id": 1820,
    "name": "Chester",
    "zh_name": "切斯特",
    "country": "England",
    "aliases": [
      "切斯特",
      "Chester"
    ]
  },
  {
    "id": 1826,
    "name": "Southport",
    "zh_name": "绍斯波特",
    "country": "England",
    "aliases": [
      "绍斯波特",
      "Southport"
    ]
  },
  {
    "id": 1834,
    "name": "Solihull Moors",
    "zh_name": "索利哈尔",
    "country": "England",
    "aliases": [
      "索利哈尔",
      "Solihull Moors"
    ]
  },
  {
    "id": 1835,
    "name": "Sutton Utd",
    "zh_name": "萨顿联",
    "country": "England",
    "aliases": [
      "萨顿联",
      "Sutton Utd"
    ]
  },
  {
    "id": 2071,
    "name": "Brabrand",
    "zh_name": "布拉布兰",
    "country": "Denmark",
    "aliases": [
      "布拉布兰",
      "Brabrand"
    ]
  },
  {
    "id": 2163,
    "name": "IFK Varnamo",
    "zh_name": "瓦尔纳莫",
    "country": "Sweden",
    "aliases": [
      "瓦尔纳莫",
      "IFK Varnamo"
    ]
  },
  {
    "id": 2344,
    "name": "Rangers de Talca",
    "zh_name": "塔尔卡流浪者",
    "country": "Chile",
    "aliases": [
      "塔尔卡流浪者",
      "Rangers de Talca"
    ]
  },
  {
    "id": 2388,
    "name": "Cuba",
    "zh_name": "古巴",
    "country": "Cuba",
    "aliases": [
      "古巴",
      "Cuba"
    ]
  },
  {
    "id": 2558,
    "name": "Comerciantes Unidos",
    "zh_name": "商业联",
    "country": "Peru",
    "aliases": [
      "商业联",
      "Comerciantes Unidos"
    ]
  },
  {
    "id": 2580,
    "name": "Concordia",
    "zh_name": "基亚日纳康科迪亚",
    "country": "Romania",
    "aliases": [
      "基亚日纳康科迪亚",
      "Concordia"
    ]
  },
  {
    "id": 2606,
    "name": "FC Politehnica Timisoara",
    "zh_name": "蒂米什瓦拉理工",
    "country": "Romania",
    "aliases": [
      "蒂米什瓦拉理工",
      "FC Politehnica Timisoara"
    ]
  },
  {
    "id": 2995,
    "name": "Eswatini",
    "zh_name": "斯威士兰",
    "country": "World",
    "aliases": [
      "斯威士兰",
      "Eswatini"
    ]
  },
  {
    "id": 3026,
    "name": "Blois",
    "zh_name": "布卢瓦",
    "country": "France",
    "aliases": [
      "布卢瓦",
      "Blois"
    ]
  },
  {
    "id": 3068,
    "name": "Le Poiré sur Vie",
    "zh_name": "勒普瓦雷",
    "country": "France",
    "aliases": [
      "勒普瓦雷",
      "Le Poiré sur Vie"
    ]
  },
  {
    "id": 3075,
    "name": "Lège-Cap-Ferret",
    "zh_name": "莱日卡普费雷",
    "country": "France",
    "aliases": [
      "莱日卡普费雷",
      "Lège-Cap-Ferret"
    ]
  },
  {
    "id": 3083,
    "name": "Montluçon",
    "zh_name": "蒙吕松",
    "country": "France",
    "aliases": [
      "蒙吕松",
      "Montluçon"
    ]
  },
  {
    "id": 3086,
    "name": "Mtsapere",
    "zh_name": "姆萨佩雷",
    "country": "France",
    "aliases": [
      "姆萨佩雷",
      "Mtsapere"
    ]
  },
  {
    "id": 3089,
    "name": "Oissel",
    "zh_name": "瓦塞勒",
    "country": "France",
    "aliases": [
      "瓦塞勒",
      "Oissel"
    ]
  },
  {
    "id": 3099,
    "name": "Prix-lès-Mézières",
    "zh_name": "普里莱梅济耶尔",
    "country": "France",
    "aliases": [
      "普里莱梅济耶尔",
      "Prix-lès-Mézières"
    ]
  },
  {
    "id": 3101,
    "name": "Reipertswiller",
    "zh_name": "赖佩尔茨维莱尔",
    "country": "France",
    "aliases": [
      "赖佩尔茨维莱尔",
      "Reipertswiller"
    ]
  },
  {
    "id": 3119,
    "name": "Stade Pontivy",
    "zh_name": "蓬蒂维体育",
    "country": "France",
    "aliases": [
      "蓬蒂维体育",
      "Stade Pontivy"
    ]
  },
  {
    "id": 3127,
    "name": "USSA Vertou",
    "zh_name": "韦尔图",
    "country": "France",
    "aliases": [
      "韦尔图",
      "USSA Vertou"
    ]
  },
  {
    "id": 3140,
    "name": "Wasquehal",
    "zh_name": "瓦斯凯阿勒",
    "country": "France",
    "aliases": [
      "瓦斯凯阿勒",
      "Wasquehal"
    ]
  },
  {
    "id": 3144,
    "name": "Amnéville",
    "zh_name": "阿姆内维尔",
    "country": "France",
    "aliases": [
      "阿姆内维尔",
      "Amnéville"
    ]
  },
  {
    "id": 3147,
    "name": "Arras",
    "zh_name": "阿拉斯",
    "country": "France",
    "aliases": [
      "阿拉斯",
      "Arras"
    ]
  },
  {
    "id": 3151,
    "name": "Avoine OCC",
    "zh_name": "阿沃讷",
    "country": "France",
    "aliases": [
      "阿沃讷",
      "Avoine OCC"
    ]
  },
  {
    "id": 3160,
    "name": "Cambrai",
    "zh_name": "康布雷",
    "country": "France",
    "aliases": [
      "康布雷",
      "Cambrai"
    ]
  },
  {
    "id": 3171,
    "name": "Entente Itancourt-Neu.",
    "zh_name": "伊唐库尔",
    "country": "France",
    "aliases": [
      "伊唐库尔",
      "Entente Itancourt-Neu."
    ]
  },
  {
    "id": 3194,
    "name": "Le Geldar",
    "zh_name": "勒盖尔达",
    "country": "France",
    "aliases": [
      "勒盖尔达",
      "Le Geldar"
    ]
  },
  {
    "id": 3195,
    "name": "Les Sables-d'Olonne",
    "zh_name": "莱萨布勒多洛讷",
    "country": "France",
    "aliases": [
      "莱萨布勒多洛讷",
      "Les Sables-d'Olonne"
    ]
  },
  {
    "id": 3197,
    "name": "Liffré",
    "zh_name": "利夫雷",
    "country": "France",
    "aliases": [
      "利夫雷",
      "Liffré"
    ]
  },
  {
    "id": 3203,
    "name": "Moulien",
    "zh_name": "穆利安",
    "country": "Guadeloupe",
    "aliases": [
      "穆利安",
      "Moulien"
    ]
  },
  {
    "id": 3204,
    "name": "Moulins-Yzeure Foot 03",
    "zh_name": "穆兰伊泽尔",
    "country": "France",
    "aliases": [
      "穆兰伊泽尔",
      "Moulins-Yzeure Foot 03"
    ]
  },
  {
    "id": 3206,
    "name": "Mérignac-Arlac",
    "zh_name": "梅里尼亚克",
    "country": "France",
    "aliases": [
      "梅里尼亚克",
      "Mérignac-Arlac"
    ]
  },
  {
    "id": 3223,
    "name": "Saint-Brice",
    "zh_name": "圣布里斯FC",
    "country": "France",
    "aliases": [
      "圣布里斯FC",
      "Saint-Brice"
    ]
  },
  {
    "id": 3251,
    "name": "Blagnac",
    "zh_name": "布拉尼亚克",
    "country": "France",
    "aliases": [
      "布拉尼亚克",
      "Blagnac"
    ]
  },
  {
    "id": 3279,
    "name": "Oberlauterbach",
    "zh_name": "上劳特巴克",
    "country": "France",
    "aliases": [
      "上劳特巴克",
      "Oberlauterbach"
    ]
  },
  {
    "id": 3290,
    "name": "Rhone-Vallee",
    "zh_name": "罗讷河谷",
    "country": "France",
    "aliases": [
      "罗讷河谷",
      "Rhone-Vallee"
    ]
  },
  {
    "id": 3295,
    "name": "Saint-Pierroise",
    "zh_name": "圣皮埃鲁瓦兹",
    "country": "Reunion",
    "aliases": [
      "圣皮埃鲁瓦兹",
      "Saint-Pierroise"
    ]
  },
  {
    "id": 3488,
    "name": "Odra Opole",
    "zh_name": "奥波莱奥德拉",
    "country": "Poland",
    "aliases": [
      "奥波莱奥德拉",
      "Odra Opole"
    ]
  },
  {
    "id": 3500,
    "name": "Lokomotivi Tbilisi",
    "zh_name": "第比利斯火车头",
    "country": "World",
    "aliases": [
      "第比利斯火车头",
      "Lokomotivi Tbilisi"
    ]
  },
  {
    "id": 3505,
    "name": "Gagra",
    "zh_name": "加格拉",
    "country": "World",
    "aliases": [
      "加格拉",
      "Gagra"
    ]
  },
  {
    "id": 3595,
    "name": "Keçiörengücü",
    "zh_name": "安卡拉凯乔伦力量",
    "country": "Turkey",
    "aliases": [
      "安卡拉凯乔伦力量",
      "Keçiörengücü"
    ]
  },
  {
    "id": 3730,
    "name": "Vlašim",
    "zh_name": "弗拉西姆",
    "country": "Czech-Republic",
    "aliases": [
      "弗拉西姆",
      "Vlašim"
    ]
  },
  {
    "id": 3864,
    "name": "Minija",
    "zh_name": "米尼亚",
    "country": "Lithuania",
    "aliases": [
      "米尼亚",
      "Minija"
    ]
  },
  {
    "id": 3895,
    "name": "JOS Watergraafsmeer",
    "zh_name": "瓦特赫拉夫斯梅尔JOS",
    "country": "Netherlands",
    "aliases": [
      "瓦特赫拉夫斯梅尔JOS",
      "JOS Watergraafsmeer"
    ]
  },
  {
    "id": 4990,
    "name": "First Vienna",
    "zh_name": "第一维也纳",
    "country": "Austria",
    "aliases": [
      "第一维也纳",
      "First Vienna"
    ]
  },
  {
    "id": 5111,
    "name": "Kecskeméti TE",
    "zh_name": "凯奇凯梅特",
    "country": "World",
    "aliases": [
      "凯奇凯梅特",
      "Kecskeméti TE"
    ]
  },
  {
    "id": 5162,
    "name": "Guyana",
    "zh_name": "圭亚那",
    "country": "World",
    "aliases": [
      "圭亚那",
      "Guyana"
    ]
  },
  {
    "id": 5257,
    "name": "Conquense",
    "zh_name": "昆肯塞",
    "country": "Spain",
    "aliases": [
      "昆肯塞",
      "Conquense"
    ]
  },
  {
    "id": 5259,
    "name": "Don Benito",
    "zh_name": "唐贝尼托",
    "country": "Spain",
    "aliases": [
      "唐贝尼托",
      "Don Benito"
    ]
  },
  {
    "id": 5282,
    "name": "Villanovense",
    "zh_name": "比利亚诺文塞",
    "country": "Spain",
    "aliases": [
      "比利亚诺文塞",
      "Villanovense"
    ]
  },
  {
    "id": 5375,
    "name": "Dacia-Buiucani",
    "zh_name": "达西亚布尤卡尼",
    "country": "Moldova",
    "aliases": [
      "达西亚布尤卡尼",
      "Dacia-Buiucani"
    ]
  },
  {
    "id": 5531,
    "name": "Dominica",
    "zh_name": "多米尼克",
    "country": "Dominica",
    "aliases": [
      "多米尼克",
      "Dominica"
    ]
  },
  {
    "id": 5541,
    "name": "St. Vincent / Grenadines",
    "zh_name": "圣文森特和格林纳丁斯",
    "country": "Saint-Vincent-and-the-Grenadin",
    "aliases": [
      "圣文森特和格林纳丁斯",
      "St. Vincent / Grenadines"
    ]
  },
  {
    "id": 6941,
    "name": "Górnik Łęczna",
    "zh_name": "莱奇纳矿工",
    "country": "Poland",
    "aliases": [
      "莱奇纳矿工",
      "Górnik Łęczna"
    ]
  },
  {
    "id": 6953,
    "name": "Ruch Chorzów",
    "zh_name": "罗切霍茹夫",
    "country": "Poland",
    "aliases": [
      "罗切霍茹夫",
      "Ruch Chorzów"
    ]
  },
  {
    "id": 7083,
    "name": "Gyeongju HNP",
    "zh_name": "庆州水利",
    "country": "South-Korea",
    "aliases": [
      "庆州水利",
      "Gyeongju HNP"
    ]
  },
  {
    "id": 7108,
    "name": "Ulsan Citizen",
    "zh_name": "蔚山市民",
    "country": "South-Korea",
    "aliases": [
      "蔚山市民",
      "Ulsan Citizen"
    ]
  },
  {
    "id": 7112,
    "name": "Yeoju Sejong",
    "zh_name": "骊州世宗",
    "country": "South-Korea",
    "aliases": [
      "骊州世宗",
      "Yeoju Sejong"
    ]
  },
  {
    "id": 7131,
    "name": "MD Nagasaki",
    "zh_name": "MD长崎",
    "country": "Japan",
    "aliases": [
      "MD长崎",
      "MD Nagasaki"
    ]
  },
  {
    "id": 7132,
    "name": "Matsue City",
    "zh_name": "松江城",
    "country": "Japan",
    "aliases": [
      "松江城",
      "Matsue City"
    ]
  },
  {
    "id": 7143,
    "name": "Saga LIXIL",
    "zh_name": "佐贺LIXIL",
    "country": "Japan",
    "aliases": [
      "佐贺LIXIL",
      "Saga LIXIL"
    ]
  },
  {
    "id": 7218,
    "name": "Cambridge City",
    "zh_name": "剑桥城",
    "country": "England",
    "aliases": [
      "剑桥城",
      "Cambridge City"
    ]
  },
  {
    "id": 7265,
    "name": "Workington",
    "zh_name": "沃金顿",
    "country": "England",
    "aliases": [
      "沃金顿",
      "Workington"
    ]
  },
  {
    "id": 7522,
    "name": "Antoniano",
    "zh_name": "安东尼亚诺",
    "country": "Spain",
    "aliases": [
      "安东尼亚诺",
      "Antoniano"
    ]
  },
  {
    "id": 7623,
    "name": "Canvey Island",
    "zh_name": "坎维岛",
    "country": "England",
    "aliases": [
      "坎维岛",
      "Canvey Island"
    ]
  },
  {
    "id": 7678,
    "name": "Ware",
    "zh_name": "威尔",
    "country": "England",
    "aliases": [
      "威尔",
      "Ware"
    ]
  },
  {
    "id": 7726,
    "name": "Lancaster City",
    "zh_name": "兰卡斯特城",
    "country": "England",
    "aliases": [
      "兰卡斯特城",
      "Lancaster City"
    ]
  },
  {
    "id": 7751,
    "name": "Swindon Supermarine",
    "zh_name": "史云顿超级海军",
    "country": "England",
    "aliases": [
      "史云顿超级海军",
      "Swindon Supermarine"
    ]
  },
  {
    "id": 7782,
    "name": "Nova Iguaçu",
    "zh_name": "新伊瓜苏",
    "country": "Brazil",
    "aliases": [
      "新伊瓜苏",
      "Nova Iguaçu"
    ]
  },
  {
    "id": 7814,
    "name": "Volta Redonda",
    "zh_name": "沃尔塔雷东达",
    "country": "Brazil",
    "aliases": [
      "沃尔塔雷东达",
      "Volta Redonda"
    ]
  },
  {
    "id": 7852,
    "name": "Anápolis",
    "zh_name": "阿纳波利斯",
    "country": "Brazil",
    "aliases": [
      "阿纳波利斯",
      "Anápolis"
    ]
  },
  {
    "id": 7879,
    "name": "Águia de Marabá",
    "zh_name": "马拉巴老鹰",
    "country": "Brazil",
    "aliases": [
      "马拉巴老鹰",
      "Águia de Marabá"
    ]
  },
  {
    "id": 8117,
    "name": "Martinique",
    "zh_name": "马提尼克",
    "country": "Martinique",
    "aliases": [
      "马提尼克",
      "Martinique"
    ]
  },
  {
    "id": 8169,
    "name": "Cayman Islands",
    "zh_name": "开曼群岛",
    "country": "World",
    "aliases": [
      "开曼群岛",
      "Cayman Islands"
    ]
  },
  {
    "id": 8170,
    "name": "Montserrat",
    "zh_name": "蒙特塞拉特",
    "country": "World",
    "aliases": [
      "蒙特塞拉特",
      "Montserrat"
    ]
  },
  {
    "id": 8651,
    "name": "Bradford (Park Avenue)",
    "zh_name": "布拉德福德PA",
    "country": "England",
    "aliases": [
      "布拉德福德PA",
      "Bradford (Park Avenue)"
    ]
  },
  {
    "id": 8655,
    "name": "King's Lynn Town",
    "zh_name": "金斯林",
    "country": "England",
    "aliases": [
      "金斯林",
      "King's Lynn Town"
    ]
  },
  {
    "id": 8661,
    "name": "Hungerford Town",
    "zh_name": "亨格福德",
    "country": "England",
    "aliases": [
      "亨格福德",
      "Hungerford Town"
    ]
  },
  {
    "id": 8663,
    "name": "Wealdstone",
    "zh_name": "威尔德斯通",
    "country": "England",
    "aliases": [
      "威尔德斯通",
      "Wealdstone"
    ]
  },
  {
    "id": 8672,
    "name": "AFC Stoneham",
    "zh_name": "AFC斯托纳姆",
    "country": "England",
    "aliases": [
      "AFC斯托纳姆",
      "AFC Stoneham"
    ]
  },
  {
    "id": 8690,
    "name": "Avro",
    "zh_name": "阿夫罗",
    "country": "England",
    "aliases": [
      "阿夫罗",
      "Avro"
    ]
  },
  {
    "id": 8711,
    "name": "Boldmere St. Michaels",
    "zh_name": "博尔德米尔",
    "country": "England",
    "aliases": [
      "博尔德米尔",
      "Boldmere St. Michaels"
    ]
  },
  {
    "id": 8719,
    "name": "Bridlington Town",
    "zh_name": "布里德灵顿",
    "country": "England",
    "aliases": [
      "布里德灵顿",
      "Bridlington Town"
    ]
  },
  {
    "id": 8755,
    "name": "Coventry United",
    "zh_name": "考文垂联",
    "country": "England",
    "aliases": [
      "考文垂联",
      "Coventry United"
    ]
  },
  {
    "id": 8822,
    "name": "Hebburn Town",
    "zh_name": "赫伯恩",
    "country": "England",
    "aliases": [
      "赫伯恩",
      "Hebburn Town"
    ]
  },
  {
    "id": 8875,
    "name": "Mulbarton Wanderers",
    "zh_name": "莫尔巴顿",
    "country": "England",
    "aliases": [
      "莫尔巴顿",
      "Mulbarton Wanderers"
    ]
  },
  {
    "id": 8893,
    "name": "Pagham",
    "zh_name": "帕格姆",
    "country": "England",
    "aliases": [
      "帕格姆",
      "Pagham"
    ]
  },
  {
    "id": 8918,
    "name": "Rylands",
    "zh_name": "赖兰兹",
    "country": "England",
    "aliases": [
      "赖兰兹",
      "Rylands"
    ]
  },
  {
    "id": 8928,
    "name": "Sheppey United",
    "zh_name": "谢佩联",
    "country": "England",
    "aliases": [
      "谢佩联",
      "Sheppey United"
    ]
  },
  {
    "id": 9002,
    "name": "Windsor",
    "zh_name": "温莎",
    "country": "England",
    "aliases": [
      "温莎",
      "Windsor"
    ]
  },
  {
    "id": 9281,
    "name": "Guichen",
    "zh_name": "吉尚",
    "country": "France",
    "aliases": [
      "吉尚",
      "Guichen"
    ]
  },
  {
    "id": 9287,
    "name": "Le Touquet",
    "zh_name": "勒图凯",
    "country": "France",
    "aliases": [
      "勒图凯",
      "Le Touquet"
    ]
  },
  {
    "id": 9301,
    "name": "Paimpol",
    "zh_name": "潘波勒",
    "country": "France",
    "aliases": [
      "潘波勒",
      "Paimpol"
    ]
  },
  {
    "id": 9330,
    "name": "Illertissen",
    "zh_name": "伊勒蒂森",
    "country": "Germany",
    "aliases": [
      "伊勒蒂森",
      "Illertissen"
    ]
  },
  {
    "id": 9395,
    "name": "Las Rozas",
    "zh_name": "拉斯罗萨斯",
    "country": "Spain",
    "aliases": [
      "拉斯罗萨斯",
      "Las Rozas"
    ]
  },
  {
    "id": 9400,
    "name": "Lorca Deportiva",
    "zh_name": "洛尔卡",
    "country": "Spain",
    "aliases": [
      "洛尔卡",
      "Lorca Deportiva"
    ]
  },
  {
    "id": 9410,
    "name": "Recreativo Huelva",
    "zh_name": "韦尔瓦",
    "country": "Spain",
    "aliases": [
      "韦尔瓦",
      "Recreativo Huelva"
    ]
  },
  {
    "id": 9416,
    "name": "Tarazona",
    "zh_name": "塔拉索纳",
    "country": "Spain",
    "aliases": [
      "塔拉索纳",
      "Tarazona"
    ]
  },
  {
    "id": 9592,
    "name": "Prat",
    "zh_name": "普拉特",
    "country": "Spain",
    "aliases": [
      "普拉特",
      "Prat"
    ]
  },
  {
    "id": 9600,
    "name": "San Fernando CD",
    "zh_name": "圣费尔南多CD",
    "country": "Spain",
    "aliases": [
      "圣费尔南多CD",
      "San Fernando CD"
    ]
  },
  {
    "id": 9601,
    "name": "Sanluqueño",
    "zh_name": "桑鲁玖诺",
    "country": "Spain",
    "aliases": [
      "桑鲁玖诺",
      "Sanluqueño"
    ]
  },
  {
    "id": 9722,
    "name": "Arandina",
    "zh_name": "阿兰迪纳",
    "country": "Spain",
    "aliases": [
      "阿兰迪纳",
      "Arandina"
    ]
  },
  {
    "id": 9724,
    "name": "Atlético Tordesillas",
    "zh_name": "托德西利亚斯",
    "country": "Spain",
    "aliases": [
      "托德西利亚斯",
      "Atlético Tordesillas"
    ]
  },
  {
    "id": 9781,
    "name": "Ibiza Islas Pitiusas",
    "zh_name": "伊比萨皮蒂乌萨斯",
    "country": "Spain",
    "aliases": [
      "伊比萨皮蒂乌萨斯",
      "Ibiza Islas Pitiusas"
    ]
  },
  {
    "id": 9791,
    "name": "Atlético Paso",
    "zh_name": "帕索竞技",
    "country": "Spain",
    "aliases": [
      "帕索竞技",
      "Atlético Paso"
    ]
  },
  {
    "id": 9814,
    "name": "Los Garres",
    "zh_name": "洛斯加雷斯",
    "country": "Spain",
    "aliases": [
      "洛斯加雷斯",
      "Los Garres"
    ]
  },
  {
    "id": 9852,
    "name": "Lourdes",
    "zh_name": "卢尔德斯",
    "country": "Spain",
    "aliases": [
      "卢尔德斯",
      "Lourdes"
    ]
  },
  {
    "id": 9899,
    "name": "Calvo Sotelo",
    "zh_name": "卡尔沃索特洛",
    "country": "Spain",
    "aliases": [
      "卡尔沃索特洛",
      "Calvo Sotelo"
    ]
  },
  {
    "id": 9900,
    "name": "Guadalajara",
    "zh_name": "瓜达拉哈拉",
    "country": "Spain",
    "aliases": [
      "瓜达拉哈拉",
      "Guadalajara"
    ]
  },
  {
    "id": 9906,
    "name": "Quintanar del Rey",
    "zh_name": "金塔纳尔",
    "country": "Spain",
    "aliases": [
      "金塔纳尔",
      "Quintanar del Rey"
    ]
  },
  {
    "id": 9926,
    "name": "UF Touraine",
    "zh_name": "图赖讷",
    "country": "France",
    "aliases": [
      "图赖讷",
      "UF Touraine"
    ]
  },
  {
    "id": 9937,
    "name": "Jura Dolois",
    "zh_name": "汝拉多卢瓦",
    "country": "France",
    "aliases": [
      "汝拉多卢瓦",
      "Jura Dolois"
    ]
  },
  {
    "id": 9960,
    "name": "Ergué-Gaberic",
    "zh_name": "埃尔盖加贝里克",
    "country": "France",
    "aliases": [
      "埃尔盖加贝里克",
      "Ergué-Gaberic"
    ]
  },
  {
    "id": 9967,
    "name": "Torcy",
    "zh_name": "托尔西",
    "country": "France",
    "aliases": [
      "托尔西",
      "Torcy"
    ]
  },
  {
    "id": 10011,
    "name": "Atlético Palmaflor",
    "zh_name": "帕尔马弗洛",
    "country": "World",
    "aliases": [
      "帕尔马弗洛",
      "Atlético Palmaflor"
    ]
  },
  {
    "id": 10039,
    "name": "Primavera SP",
    "zh_name": "普里马韦拉SP",
    "country": "Brazil",
    "aliases": [
      "普里马韦拉SP",
      "Primavera SP"
    ]
  },
  {
    "id": 10086,
    "name": "Khon Kaen United",
    "zh_name": "孔敬联",
    "country": "Thailand",
    "aliases": [
      "孔敬联",
      "Khon Kaen United"
    ]
  },
  {
    "id": 10297,
    "name": "Panama U20",
    "zh_name": "巴拿马U20",
    "country": "World",
    "aliases": [
      "巴拿马U20",
      "Panama U20"
    ]
  },
  {
    "id": 10307,
    "name": "Uruguay U20",
    "zh_name": "乌拉圭U20",
    "country": "World",
    "aliases": [
      "乌拉圭U20",
      "Uruguay U20"
    ]
  },
  {
    "id": 10337,
    "name": "Iceland U19",
    "zh_name": "冰岛U19",
    "country": "Iceland",
    "aliases": [
      "冰岛U19",
      "Iceland U19"
    ]
  },
  {
    "id": 10347,
    "name": "Slovakia U19",
    "zh_name": "斯洛伐克U19",
    "country": "Slovakia",
    "aliases": [
      "斯洛伐克U19",
      "Slovakia U19"
    ]
  },
  {
    "id": 10364,
    "name": "Greece U19",
    "zh_name": "希腊U19",
    "country": "Greece",
    "aliases": [
      "希腊U19",
      "Greece U19"
    ]
  },
  {
    "id": 10669,
    "name": "PK-35",
    "zh_name": "赫尔辛基PK35",
    "country": "Finland",
    "aliases": [
      "赫尔辛基PK35",
      "PK-35"
    ]
  },
  {
    "id": 10675,
    "name": "Ji-Paraná",
    "zh_name": "吉帕拉纳",
    "country": "Brazil",
    "aliases": [
      "吉帕拉纳",
      "Ji-Paraná"
    ]
  },
  {
    "id": 10846,
    "name": "Genk U21",
    "zh_name": "亨克U21",
    "country": "World",
    "aliases": [
      "亨克U21",
      "Genk U21"
    ]
  },
  {
    "id": 10928,
    "name": "Bahrain U23",
    "zh_name": "巴林亚运男足",
    "country": "Bahrain",
    "aliases": [
      "巴林亚运男足",
      "Bahrain U23"
    ]
  },
  {
    "id": 10943,
    "name": "Lebanon U23",
    "zh_name": "黎巴嫩U23",
    "country": "Lebanon",
    "aliases": [
      "黎巴嫩U23",
      "Lebanon U23",
      "黎巴嫩亚运男足"
    ]
  },
  {
    "id": 10956,
    "name": "Singapore U23",
    "zh_name": "新加坡U23",
    "country": "Singapore",
    "aliases": [
      "新加坡U23",
      "Singapore U23"
    ]
  },
  {
    "id": 10985,
    "name": "Sint Maarten",
    "zh_name": "荷属圣马丁",
    "country": "World",
    "aliases": [
      "荷属圣马丁",
      "Sint Maarten"
    ]
  },
  {
    "id": 11398,
    "name": "Chukyo University",
    "zh_name": "中京大学",
    "country": "Japan",
    "aliases": [
      "中京大学",
      "Chukyo University"
    ]
  },
  {
    "id": 11399,
    "name": "Fukuoka University",
    "zh_name": "福冈大学",
    "country": "Japan",
    "aliases": [
      "福冈大学",
      "Fukuoka University"
    ]
  },
  {
    "id": 11415,
    "name": "Bundy Onse Kakogawa",
    "zh_name": "播磨百心",
    "country": "Japan",
    "aliases": [
      "播磨百心",
      "Bundy Onse Kakogawa"
    ]
  },
  {
    "id": 11429,
    "name": "Kansai University",
    "zh_name": "关西大学",
    "country": "Japan",
    "aliases": [
      "关西大学",
      "Kansai University"
    ]
  },
  {
    "id": 11435,
    "name": "Heavy Industrial",
    "zh_name": "三菱重工",
    "country": "Japan",
    "aliases": [
      "三菱重工",
      "Heavy Industrial"
    ]
  },
  {
    "id": 11936,
    "name": "AFC Emley",
    "zh_name": "AFC埃姆利",
    "country": "England",
    "aliases": [
      "AFC埃姆利",
      "AFC Emley"
    ]
  },
  {
    "id": 12508,
    "name": "Haiti U17",
    "zh_name": "海地U17",
    "country": "World",
    "aliases": [
      "海地U17",
      "Haiti U17"
    ]
  },
  {
    "id": 12515,
    "name": "New Zealand U17",
    "zh_name": "新西兰U17",
    "country": "World",
    "aliases": [
      "新西兰U17",
      "New Zealand U17"
    ]
  },
  {
    "id": 12516,
    "name": "Nigeria U17",
    "zh_name": "尼日利亚U17",
    "country": "World",
    "aliases": [
      "尼日利亚U17",
      "Nigeria U17"
    ]
  },
  {
    "id": 13098,
    "name": "Retrô",
    "zh_name": "雷特罗",
    "country": "Brazil",
    "aliases": [
      "雷特罗",
      "Retrô"
    ]
  },
  {
    "id": 13124,
    "name": "Castanhal",
    "zh_name": "卡斯塔尼亚尔",
    "country": "Brazil",
    "aliases": [
      "卡斯塔尼亚尔",
      "Castanhal"
    ]
  },
  {
    "id": 13583,
    "name": "Colmar",
    "zh_name": "科尔马",
    "country": "France",
    "aliases": [
      "科尔马",
      "Colmar"
    ]
  },
  {
    "id": 13608,
    "name": "Les Jumeaux M'Zouasia",
    "zh_name": "姆祖阿西亚双子星",
    "country": "France",
    "aliases": [
      "姆祖阿西亚双子星",
      "Les Jumeaux M'Zouasia"
    ]
  },
  {
    "id": 13723,
    "name": "Corte",
    "zh_name": "科尔特",
    "country": "France",
    "aliases": [
      "科尔特",
      "Corte"
    ]
  },
  {
    "id": 13744,
    "name": "Périgny",
    "zh_name": "佩里尼",
    "country": "France",
    "aliases": [
      "佩里尼",
      "Périgny"
    ]
  },
  {
    "id": 13748,
    "name": "Saint-Pauloise",
    "zh_name": "圣保罗",
    "country": "Reunion",
    "aliases": [
      "圣保罗",
      "Saint-Pauloise"
    ]
  },
  {
    "id": 14524,
    "name": "Schott Mainz",
    "zh_name": "美因茨肖特",
    "country": "Germany",
    "aliases": [
      "美因茨肖特",
      "Schott Mainz"
    ]
  },
  {
    "id": 14695,
    "name": "HZVV",
    "zh_name": "霍格芬HZVV",
    "country": "Netherlands",
    "aliases": [
      "霍格芬HZVV",
      "HZVV"
    ]
  },
  {
    "id": 15217,
    "name": "Saruta Kogyo",
    "zh_name": "猿田兴业",
    "country": "Japan",
    "aliases": [
      "猿田兴业",
      "Saruta Kogyo"
    ]
  },
  {
    "id": 15324,
    "name": "Racing Rioja",
    "zh_name": "里奥哈竞技",
    "country": "Spain",
    "aliases": [
      "里奥哈竞技",
      "Racing Rioja"
    ]
  },
  {
    "id": 15332,
    "name": "Marchamalo",
    "zh_name": "马尔查马洛",
    "country": "Spain",
    "aliases": [
      "马尔查马洛",
      "Marchamalo"
    ]
  },
  {
    "id": 15358,
    "name": "Estepona",
    "zh_name": "埃斯特波纳",
    "country": "Spain",
    "aliases": [
      "埃斯特波纳",
      "Estepona"
    ]
  },
  {
    "id": 15589,
    "name": "Sinnamary",
    "zh_name": "锡纳马里",
    "country": "France",
    "aliases": [
      "锡纳马里",
      "Sinnamary"
    ]
  },
  {
    "id": 16416,
    "name": "Strasbourg Koenigshoffen",
    "zh_name": "斯特拉斯堡K",
    "country": "France",
    "aliases": [
      "斯特拉斯堡K",
      "Strasbourg Koenigshoffen"
    ]
  },
  {
    "id": 16692,
    "name": "Hokkaido Tokachi",
    "zh_name": "北海道十胜",
    "country": "Japan",
    "aliases": [
      "北海道十胜",
      "Hokkaido Tokachi"
    ]
  },
  {
    "id": 16693,
    "name": "Kawasoe Club",
    "zh_name": "川副",
    "country": "Japan",
    "aliases": [
      "川副",
      "Kawasoe Club"
    ]
  },
  {
    "id": 16932,
    "name": "Iran W",
    "zh_name": "伊朗女足",
    "country": "Iran",
    "aliases": [
      "伊朗女足",
      "Iran W",
      "伊朗女"
    ]
  },
  {
    "id": 17072,
    "name": "Newmarket",
    "zh_name": "纽马基特",
    "country": "Australia",
    "aliases": [
      "纽马基特",
      "Newmarket"
    ]
  },
  {
    "id": 17103,
    "name": "UNFP",
    "zh_name": "法国UNFP",
    "country": "World",
    "aliases": [
      "法国UNFP",
      "UNFP"
    ]
  },
  {
    "id": 17955,
    "name": "Gibraltar U17",
    "zh_name": "直布罗陀U17",
    "country": "World",
    "aliases": [
      "直布罗陀U17",
      "Gibraltar U17"
    ]
  },
  {
    "id": 17957,
    "name": "Iceland U17",
    "zh_name": "冰岛U17",
    "country": "Iceland",
    "aliases": [
      "冰岛U17",
      "Iceland U17"
    ]
  },
  {
    "id": 17979,
    "name": "Slovenia U17",
    "zh_name": "斯洛文尼亚U17",
    "country": "Slovenia",
    "aliases": [
      "斯洛文尼亚U17",
      "Slovenia U17"
    ]
  },
  {
    "id": 18126,
    "name": "Chatou",
    "zh_name": "沙图",
    "country": "France",
    "aliases": [
      "沙图",
      "Chatou"
    ]
  },
  {
    "id": 18127,
    "name": "Chemin Bas d'Avignon",
    "zh_name": "阿维尼翁舍曼巴",
    "country": "France",
    "aliases": [
      "阿维尼翁舍曼巴",
      "Chemin Bas d'Avignon"
    ]
  },
  {
    "id": 18145,
    "name": "Perros-Louannec",
    "zh_name": "佩罗斯卢阿内克",
    "country": "France",
    "aliases": [
      "佩罗斯卢阿内克",
      "Perros-Louannec"
    ]
  },
  {
    "id": 18147,
    "name": "SAG Cestas",
    "zh_name": "塞斯塔斯",
    "country": "France",
    "aliases": [
      "塞斯塔斯",
      "SAG Cestas"
    ]
  },
  {
    "id": 18155,
    "name": "Toulouse Métropole",
    "zh_name": "图卢兹大都会",
    "country": "France",
    "aliases": [
      "图卢兹大都会",
      "Toulouse Métropole"
    ]
  },
  {
    "id": 18261,
    "name": "Peru W",
    "zh_name": "秘鲁女足",
    "country": "World",
    "aliases": [
      "秘鲁女足",
      "Peru W"
    ]
  },
  {
    "id": 18264,
    "name": "Venezuela W",
    "zh_name": "委内瑞拉女足",
    "country": "World",
    "aliases": [
      "委内瑞拉女足",
      "Venezuela W"
    ]
  },
  {
    "id": 18378,
    "name": "Criacao Shinjuku",
    "zh_name": "新宿创造",
    "country": "Japan",
    "aliases": [
      "新宿创造",
      "Criacao Shinjuku"
    ]
  },
  {
    "id": 18654,
    "name": "Geoje Citizen",
    "zh_name": "巨济市民",
    "country": "South-Korea",
    "aliases": [
      "巨济市民",
      "Geoje Citizen"
    ]
  },
  {
    "id": 18982,
    "name": "Japan U19",
    "zh_name": "日本U19",
    "country": "Japan",
    "aliases": [
      "日本U19",
      "Japan U19"
    ]
  },
  {
    "id": 19072,
    "name": "Morocco U18",
    "zh_name": "摩洛哥U18",
    "country": "Morocco",
    "aliases": [
      "摩洛哥U18",
      "Morocco U18"
    ]
  },
  {
    "id": 19074,
    "name": "Spain U18",
    "zh_name": "西班牙U18",
    "country": "Spain",
    "aliases": [
      "西班牙U18",
      "Spain U18"
    ]
  },
  {
    "id": 19549,
    "name": "Buckhurst Hill",
    "zh_name": "巴克赫斯特山",
    "country": "England",
    "aliases": [
      "巴克赫斯特山",
      "Buckhurst Hill"
    ]
  },
  {
    "id": 19617,
    "name": "Vierzon FC",
    "zh_name": "维耶尔宗",
    "country": "France",
    "aliases": [
      "维耶尔宗",
      "Vierzon FC"
    ]
  },
  {
    "id": 20084,
    "name": "Hull City U21",
    "zh_name": "赫尔城U21",
    "country": "England",
    "aliases": [
      "赫尔城U21",
      "Hull City U21"
    ]
  },
  {
    "id": 20277,
    "name": "Cieza",
    "zh_name": "谢萨",
    "country": "Spain",
    "aliases": [
      "谢萨",
      "Cieza"
    ]
  },
  {
    "id": 20573,
    "name": "La Tamponnaise",
    "zh_name": "拉唐蓬奈兹",
    "country": "France",
    "aliases": [
      "拉唐蓬奈兹",
      "La Tamponnaise"
    ]
  },
  {
    "id": 20599,
    "name": "Bondues",
    "zh_name": "邦迪",
    "country": "France",
    "aliases": [
      "邦迪",
      "Bondues"
    ]
  },
  {
    "id": 20991,
    "name": "Cuba U17",
    "zh_name": "古巴U17",
    "country": "World",
    "aliases": [
      "古巴U17",
      "Cuba U17"
    ]
  },
  {
    "id": 20998,
    "name": "Jamaica U17",
    "zh_name": "牙买加U17",
    "country": "World",
    "aliases": [
      "牙买加U17",
      "Jamaica U17"
    ]
  },
  {
    "id": 21056,
    "name": "Australia U20",
    "zh_name": "澳大利亚U20",
    "country": "Australia",
    "aliases": [
      "澳大利亚U20",
      "Australia U20"
    ]
  },
  {
    "id": 21058,
    "name": "Kyrgyz Republic U20",
    "zh_name": "吉尔吉斯斯坦U20",
    "country": "Kyrgyz-Republic",
    "aliases": [
      "吉尔吉斯斯坦U20",
      "Kyrgyz Republic U20"
    ]
  },
  {
    "id": 21207,
    "name": "Santa Catarina",
    "zh_name": "圣卡塔琳娜",
    "country": "Brazil",
    "aliases": [
      "圣卡塔琳娜",
      "Santa Catarina"
    ]
  },
  {
    "id": 21347,
    "name": "Thank Kuriyama",
    "zh_name": "栗山",
    "country": "Japan",
    "aliases": [
      "栗山",
      "Thank Kuriyama"
    ]
  },
  {
    "id": 21465,
    "name": "Czech Republic U18",
    "zh_name": "捷克U18",
    "country": "Czech-Republic",
    "aliases": [
      "捷克U18",
      "Czech Republic U18"
    ]
  },
  {
    "id": 22040,
    "name": "ASPTT Dijon",
    "zh_name": "ASPTT第戎",
    "country": "France",
    "aliases": [
      "ASPTT第戎",
      "ASPTT Dijon"
    ]
  },
  {
    "id": 22174,
    "name": "Luton Town U21",
    "zh_name": "卢顿U21",
    "country": "England",
    "aliases": [
      "卢顿U21",
      "Luton Town U21"
    ]
  },
  {
    "id": 22341,
    "name": "Switzerland U18",
    "zh_name": "瑞士U18",
    "country": "Switzerland",
    "aliases": [
      "瑞士U18",
      "Switzerland U18"
    ]
  },
  {
    "id": 22428,
    "name": "Denmark U18",
    "zh_name": "丹麦U18",
    "country": "Denmark",
    "aliases": [
      "丹麦U18",
      "Denmark U18"
    ]
  },
  {
    "id": 22429,
    "name": "Denmark U20",
    "zh_name": "丹麦U20",
    "country": "World",
    "aliases": [
      "丹麦U20",
      "Denmark U20"
    ]
  },
  {
    "id": 22503,
    "name": "New Caledonia U17",
    "zh_name": "新喀里多尼亚U17",
    "country": "World",
    "aliases": [
      "新喀里多尼亚U17",
      "New Caledonia U17"
    ]
  },
  {
    "id": 22543,
    "name": "FC Cajamarca",
    "zh_name": "卡哈马卡FC",
    "country": "Peru",
    "aliases": [
      "卡哈马卡FC",
      "FC Cajamarca"
    ]
  },
  {
    "id": 22745,
    "name": "Revel",
    "zh_name": "勒韦勒",
    "country": "France",
    "aliases": [
      "勒韦勒",
      "Revel"
    ]
  },
  {
    "id": 23591,
    "name": "Porto BA",
    "zh_name": "巴伊亚波尔图",
    "country": "Brazil",
    "aliases": [
      "巴伊亚波尔图",
      "Porto BA"
    ]
  },
  {
    "id": 24205,
    "name": "Milan II",
    "zh_name": "AC米兰B队",
    "country": "World",
    "aliases": [
      "AC米兰B队",
      "Milan II"
    ]
  },
  {
    "id": 24335,
    "name": "Bourne Town",
    "zh_name": "伯恩",
    "country": "England",
    "aliases": [
      "伯恩",
      "Bourne Town"
    ]
  },
  {
    "id": 24347,
    "name": "South Liverpool",
    "zh_name": "南利物浦",
    "country": "England",
    "aliases": [
      "南利物浦",
      "South Liverpool"
    ]
  },
  {
    "id": 24750,
    "name": "Nordsjælland U21",
    "zh_name": "北西兰U21",
    "country": "World",
    "aliases": [
      "北西兰U21",
      "Nordsjælland U21"
    ]
  },
  {
    "id": 24846,
    "name": "Bromley U21",
    "zh_name": "布罗姆利U21",
    "country": "England",
    "aliases": [
      "布罗姆利U21",
      "Bromley U21"
    ]
  },
  {
    "id": 24847,
    "name": "Exeter U21",
    "zh_name": "埃克塞特U21",
    "country": "England",
    "aliases": [
      "埃克塞特U21",
      "Exeter U21"
    ]
  },
  {
    "id": 24849,
    "name": "Stockport County U21",
    "zh_name": "斯托克港U21",
    "country": "England",
    "aliases": [
      "斯托克港U21",
      "Stockport County U21"
    ]
  },
  {
    "id": 25370,
    "name": "RC Saint Joseph",
    "zh_name": "RC圣约瑟夫",
    "country": "France",
    "aliases": [
      "RC圣约瑟夫",
      "RC Saint Joseph"
    ]
  },
  {
    "id": 25720,
    "name": "Sejong SA",
    "zh_name": "世宗SA",
    "country": "South-Korea",
    "aliases": [
      "世宗SA",
      "Sejong SA"
    ]
  },
  {
    "id": 26071,
    "name": "Fiji U17",
    "zh_name": "斐济U17",
    "country": "World",
    "aliases": [
      "斐济U17",
      "Fiji U17"
    ]
  },
  {
    "id": 26595,
    "name": "Paris Saint-Germain U21",
    "zh_name": "巴黎圣日耳曼U21",
    "country": "World",
    "aliases": [
      "巴黎圣日耳曼U21",
      "Paris Saint-Germain U21"
    ]
  },
  {
    "id": 26729,
    "name": "CD Sant Jordi",
    "zh_name": "CD圣乔治",
    "country": "Spain",
    "aliases": [
      "CD圣乔治",
      "CD Sant Jordi"
    ]
  },
  {
    "id": 26730,
    "name": "CD Yuncos",
    "zh_name": "云科斯",
    "country": "Spain",
    "aliases": [
      "云科斯",
      "CD Yuncos"
    ]
  },
  {
    "id": 26731,
    "name": "Deportivo Getxo",
    "zh_name": "格乔体育",
    "country": "Spain",
    "aliases": [
      "格乔体育",
      "Deportivo Getxo"
    ]
  },
  {
    "id": 26732,
    "name": "Inter de Valdemoro",
    "zh_name": "巴尔德莫罗",
    "country": "Spain",
    "aliases": [
      "巴尔德莫罗",
      "Inter de Valdemoro"
    ]
  },
  {
    "id": 26733,
    "name": "Palma del Rio",
    "zh_name": "帕尔马德尔里奥",
    "country": "Spain",
    "aliases": [
      "帕尔马德尔里奥",
      "Palma del Rio"
    ]
  },
  {
    "id": 26734,
    "name": "Puerto de Vega",
    "zh_name": "普埃尔托德维加",
    "country": "Spain",
    "aliases": [
      "普埃尔托德维加",
      "Puerto de Vega"
    ]
  },
  {
    "id": 26735,
    "name": "SD Negreira",
    "zh_name": "内格雷拉",
    "country": "Spain",
    "aliases": [
      "内格雷拉",
      "SD Negreira"
    ]
  },
  {
    "id": 26736,
    "name": "Sant Just",
    "zh_name": "圣胡斯特",
    "country": "Spain",
    "aliases": [
      "圣胡斯特",
      "Sant Just"
    ]
  },
  {
    "id": 27020,
    "name": "Chalon",
    "zh_name": "夏龙",
    "country": "France",
    "aliases": [
      "夏龙",
      "Chalon"
    ]
  },
  {
    "id": 27026,
    "name": "FC 2 Rives 82",
    "zh_name": "FC两河82",
    "country": "France",
    "aliases": [
      "FC两河82",
      "FC 2 Rives 82"
    ]
  },
  {
    "id": 27035,
    "name": "Mazeres",
    "zh_name": "马泽雷",
    "country": "France",
    "aliases": [
      "马泽雷",
      "Mazeres"
    ]
  },
  {
    "id": 27279,
    "name": "Udon Banjan United",
    "zh_name": "乌隆班占联",
    "country": "Thailand",
    "aliases": [
      "乌隆班占联",
      "Udon Banjan United"
    ]
  },
  {
    "id": 27551,
    "name": "Egypt U19",
    "zh_name": "埃及U19",
    "country": "Egypt",
    "aliases": [
      "埃及U19",
      "Egypt U19"
    ]
  },
  {
    "id": 28186,
    "name": "Brondby U21",
    "zh_name": "布隆德比U21",
    "country": "World",
    "aliases": [
      "布隆德比U21",
      "Brondby U21"
    ]
  },
  {
    "id": 28226,
    "name": "Plymouth U21",
    "zh_name": "普利茅斯U21",
    "country": "England",
    "aliases": [
      "普利茅斯U21",
      "Plymouth U21"
    ]
  },
  {
    "id": 28409,
    "name": "Alcazar",
    "zh_name": "阿尔卡萨尔",
    "country": "Spain",
    "aliases": [
      "阿尔卡萨尔",
      "Alcazar"
    ]
  },
  {
    "id": 28410,
    "name": "Auriense",
    "zh_name": "奥里恩塞",
    "country": "Spain",
    "aliases": [
      "奥里恩塞",
      "Auriense"
    ]
  },
  {
    "id": 28411,
    "name": "Hortaleza",
    "zh_name": "奥尔塔莱萨",
    "country": "Spain",
    "aliases": [
      "奥尔塔莱萨",
      "Hortaleza"
    ]
  },
  {
    "id": 28412,
    "name": "Pinatar",
    "zh_name": "皮纳塔尔",
    "country": "Spain",
    "aliases": [
      "皮纳塔尔",
      "Pinatar"
    ]
  },
  {
    "id": 28413,
    "name": "Ribadesella CF",
    "zh_name": "里瓦德塞利亚",
    "country": "Spain",
    "aliases": [
      "里瓦德塞利亚",
      "Ribadesella CF"
    ]
  },
  {
    "id": 28415,
    "name": "Tavernes",
    "zh_name": "塔韦尔内斯",
    "country": "Spain",
    "aliases": [
      "塔韦尔内斯",
      "Tavernes"
    ]
  },
  {
    "id": 28646,
    "name": "Saint Paul en Jarez",
    "zh_name": "雅雷地区圣保罗",
    "country": "France",
    "aliases": [
      "雅雷地区圣保罗",
      "Saint Paul en Jarez"
    ]
  },
  {
    "id": 28647,
    "name": "Riviera",
    "zh_name": "里维埃拉",
    "country": "France",
    "aliases": [
      "里维埃拉",
      "Riviera"
    ]
  },
  {
    "id": 330,
    "name": "ODD Ballklubb",
    "zh_name": "奥德",
    "country": "Norway",
    "aliases": [
      "奥德",
      "ODD Ballklubb"
    ]
  },
  {
    "id": 570,
    "name": "Viitorul Constanta",
    "zh_name": "浙江队",
    "country": "",
    "aliases": [
      "浙江队",
      "Viitorul Constanta"
    ]
  },
  {
    "id": 638,
    "name": "FK Trakai",
    "zh_name": "特拉凯",
    "country": "Lithuania",
    "aliases": [
      "特拉凯",
      "FK Trakai"
    ]
  },
  {
    "id": 674,
    "name": "UE Sant Julia",
    "zh_name": "圣朱利亚",
    "country": "World",
    "aliases": [
      "圣朱利亚",
      "UE Sant Julia"
    ]
  },
  {
    "id": 676,
    "name": "Zeta",
    "zh_name": "泽塔",
    "country": "World",
    "aliases": [
      "泽塔",
      "Zeta"
    ]
  },
  {
    "id": 758,
    "name": "Sogndal",
    "zh_name": "松达尔",
    "country": "Norway",
    "aliases": [
      "松达尔",
      "Sogndal"
    ]
  },
  {
    "id": 795,
    "name": "Joinville",
    "zh_name": "若因维利",
    "country": "Brazil",
    "aliases": [
      "若因维利",
      "Joinville"
    ]
  },
  {
    "id": 816,
    "name": "Deportivo Saprissa",
    "zh_name": "萨普里萨",
    "country": "Costa-Rica",
    "aliases": [
      "萨普里萨",
      "Deportivo Saprissa"
    ]
  },
  {
    "id": 822,
    "name": "LD Alajuelense",
    "zh_name": "阿拉胡埃伦斯",
    "country": "Costa-Rica",
    "aliases": [
      "阿拉胡埃伦斯",
      "LD Alajuelense"
    ]
  },
  {
    "id": 860,
    "name": "Extremadura",
    "zh_name": "埃斯特雷马杜拉",
    "country": "Spain",
    "aliases": [
      "埃斯特雷马杜拉",
      "Extremadura"
    ]
  },
  {
    "id": 871,
    "name": "Sambenedettese",
    "zh_name": "萨姆贝内代特塞",
    "country": "Italy",
    "aliases": [
      "萨姆贝内代特塞",
      "Sambenedettese"
    ]
  },
  {
    "id": 875,
    "name": "Renate",
    "zh_name": "雷纳特",
    "country": "Italy",
    "aliases": [
      "雷纳特",
      "Renate"
    ]
  },
  {
    "id": 877,
    "name": "Triestina",
    "zh_name": "特里埃斯蒂纳",
    "country": "Italy",
    "aliases": [
      "特里埃斯蒂纳",
      "Triestina"
    ]
  },
  {
    "id": 879,
    "name": "Albinoleffe",
    "zh_name": "阿尔比诺莱费",
    "country": "Italy",
    "aliases": [
      "阿尔比诺莱费",
      "Albinoleffe"
    ]
  },
  {
    "id": 906,
    "name": "MC Alger",
    "zh_name": "阿尔及尔MC",
    "country": "World",
    "aliases": [
      "阿尔及尔MC",
      "MC Alger"
    ]
  },
  {
    "id": 1005,
    "name": "Antalyaspor",
    "zh_name": "安塔利亚体育",
    "country": "Turkey",
    "aliases": [
      "安塔利亚体育",
      "Antalyaspor"
    ]
  },
  {
    "id": 1055,
    "name": "CD Motagua",
    "zh_name": "莫塔瓜",
    "country": "Honduras",
    "aliases": [
      "莫塔瓜",
      "CD Motagua"
    ]
  },
  {
    "id": 1058,
    "name": "Real Espana",
    "zh_name": "皇家西班牙人",
    "country": "Honduras",
    "aliases": [
      "皇家西班牙人",
      "Real Espana"
    ]
  },
  {
    "id": 1132,
    "name": "Chico",
    "zh_name": "博亚卡奇科",
    "country": "Colombia",
    "aliases": [
      "博亚卡奇科",
      "Chico"
    ]
  },
  {
    "id": 1221,
    "name": "Ypiranga-RS",
    "zh_name": "伊皮兰加",
    "country": "Brazil",
    "aliases": [
      "伊皮兰加",
      "Ypiranga-RS"
    ]
  },
  {
    "id": 1228,
    "name": "Galvez",
    "zh_name": "加尔韦斯",
    "country": "Brazil",
    "aliases": [
      "加尔韦斯",
      "Galvez"
    ]
  },
  {
    "id": 1243,
    "name": "Westlandia",
    "zh_name": "韦斯特兰迪亚",
    "country": "Netherlands",
    "aliases": [
      "韦斯特兰迪亚",
      "Westlandia"
    ]
  },
  {
    "id": 1250,
    "name": "SVV Scheveningen",
    "zh_name": "斯赫弗宁恩",
    "country": "Netherlands",
    "aliases": [
      "斯赫弗宁恩",
      "SVV Scheveningen"
    ]
  },
  {
    "id": 1253,
    "name": "URK",
    "zh_name": "乌尔克",
    "country": "Netherlands",
    "aliases": [
      "乌尔克",
      "URK"
    ]
  },
  {
    "id": 1254,
    "name": "ASWH",
    "zh_name": "安巴赫特ASWH",
    "country": "Netherlands",
    "aliases": [
      "安巴赫特ASWH",
      "ASWH"
    ]
  },
  {
    "id": 1306,
    "name": "Athletico Marseille",
    "zh_name": "马赛竞技",
    "country": "France",
    "aliases": [
      "马赛竞技",
      "Athletico Marseille"
    ]
  },
  {
    "id": 1314,
    "name": "SpVgg Unterhaching",
    "zh_name": "翁特哈兴",
    "country": "Germany",
    "aliases": [
      "翁特哈兴",
      "SpVgg Unterhaching"
    ]
  },
  {
    "id": 1332,
    "name": "FSV Frankfurt",
    "zh_name": "FSV法兰克福",
    "country": "Germany",
    "aliases": [
      "FSV法兰克福",
      "FSV Frankfurt"
    ]
  },
  {
    "id": 1384,
    "name": "Queen of the South",
    "zh_name": "南部女王",
    "country": "Scotland",
    "aliases": [
      "南部女王",
      "Queen of the South"
    ]
  },
  {
    "id": 1394,
    "name": "FC BW Linz",
    "zh_name": "蓝白林茨",
    "country": "Austria",
    "aliases": [
      "蓝白林茨",
      "FC BW Linz"
    ]
  },
  {
    "id": 1395,
    "name": "Floridsdorfer AC",
    "zh_name": "弗洛里茨多夫",
    "country": "Austria",
    "aliases": [
      "弗洛里茨多夫",
      "Floridsdorfer AC"
    ]
  },
  {
    "id": 1461,
    "name": "Quindio",
    "zh_name": "金迪奥",
    "country": "Colombia",
    "aliases": [
      "金迪奥",
      "Quindio"
    ]
  },
  {
    "id": 1487,
    "name": "Bsk Bijelo Brdo",
    "zh_name": "比耶洛布尔多",
    "country": "Croatia",
    "aliases": [
      "比耶洛布尔多",
      "Bsk Bijelo Brdo"
    ]
  },
  {
    "id": 1515,
    "name": "Seychelles",
    "zh_name": "塞舌尔",
    "country": "World",
    "aliases": [
      "塞舌尔",
      "Seychelles"
    ]
  },
  {
    "id": 1523,
    "name": "Chad",
    "zh_name": "乍得",
    "country": "Chad",
    "aliases": [
      "乍得",
      "Chad"
    ]
  },
  {
    "id": 1540,
    "name": "Bhutan",
    "zh_name": "不丹",
    "country": "Bhutan",
    "aliases": [
      "不丹",
      "Bhutan"
    ]
  },
  {
    "id": 1543,
    "name": "Cambodia",
    "zh_name": "柬埔寨",
    "country": "Cambodia",
    "aliases": [
      "柬埔寨",
      "Cambodia"
    ]
  },
  {
    "id": 1619,
    "name": "FC 08 Villingen",
    "zh_name": "维林根",
    "country": "Germany",
    "aliases": [
      "维林根",
      "FC 08 Villingen"
    ]
  },
  {
    "id": 1625,
    "name": "VfB Lübeck",
    "zh_name": "吕贝克",
    "country": "Germany",
    "aliases": [
      "吕贝克",
      "VfB Lübeck"
    ]
  },
  {
    "id": 1630,
    "name": "Bremer SV",
    "zh_name": "不莱梅SV",
    "country": "Germany",
    "aliases": [
      "不莱梅SV",
      "Bremer SV"
    ]
  },
  {
    "id": 1635,
    "name": "FC Schweinfurt 05",
    "zh_name": "施韦因富特",
    "country": "Germany",
    "aliases": [
      "施韦因富特",
      "FC Schweinfurt 05"
    ]
  },
  {
    "id": 1655,
    "name": "SSV Jeddeloh",
    "zh_name": "耶德洛",
    "country": "Germany",
    "aliases": [
      "耶德洛",
      "SSV Jeddeloh"
    ]
  },
  {
    "id": 1657,
    "name": "TuS RW Koblenz",
    "zh_name": "红白科布伦茨",
    "country": "Germany",
    "aliases": [
      "红白科布伦茨",
      "TuS RW Koblenz"
    ]
  },
  {
    "id": 1683,
    "name": "Teramo",
    "zh_name": "泰拉莫",
    "country": "Italy",
    "aliases": [
      "泰拉莫",
      "Teramo"
    ]
  },
  {
    "id": 1706,
    "name": "Pro Patria",
    "zh_name": "普罗帕特里亚",
    "country": "Italy",
    "aliases": [
      "普罗帕特里亚",
      "Pro Patria"
    ]
  },
  {
    "id": 1716,
    "name": "New Zealand W",
    "zh_name": "新西兰女足",
    "country": "World",
    "aliases": [
      "新西兰女足",
      "New Zealand W"
    ]
  },
  {
    "id": 1719,
    "name": "Germany W",
    "zh_name": "德国女足",
    "country": "World",
    "aliases": [
      "德国女足",
      "Germany W"
    ]
  },
  {
    "id": 1725,
    "name": "France W",
    "zh_name": "法国女足",
    "country": "World",
    "aliases": [
      "法国女足",
      "France W"
    ]
  },
  {
    "id": 1736,
    "name": "Spain W",
    "zh_name": "西班牙女足",
    "country": "World",
    "aliases": [
      "西班牙女足",
      "Spain W"
    ]
  },
  {
    "id": 1737,
    "name": "Colombia W",
    "zh_name": "哥伦比亚女足",
    "country": "World",
    "aliases": [
      "哥伦比亚女足",
      "Colombia W"
    ]
  },
  {
    "id": 1752,
    "name": "Faroe Islands W",
    "zh_name": "法罗群岛女足",
    "country": "World",
    "aliases": [
      "法罗群岛女足",
      "Faroe Islands W"
    ]
  },
  {
    "id": 1753,
    "name": "Estonia W",
    "zh_name": "爱沙尼亚女足",
    "country": "World",
    "aliases": [
      "爱沙尼亚女足",
      "Estonia W"
    ]
  },
  {
    "id": 1754,
    "name": "Latvia W",
    "zh_name": "拉脱维亚女足",
    "country": "World",
    "aliases": [
      "拉脱维亚女足",
      "Latvia W"
    ]
  },
  {
    "id": 1757,
    "name": "Moldova W",
    "zh_name": "摩尔多瓦女足",
    "country": "World",
    "aliases": [
      "摩尔多瓦女足",
      "Moldova W"
    ]
  },
  {
    "id": 1761,
    "name": "Montenegro W",
    "zh_name": "黑山女足",
    "country": "World",
    "aliases": [
      "黑山女足",
      "Montenegro W"
    ]
  },
  {
    "id": 1764,
    "name": "Lithuania W",
    "zh_name": "立陶宛女足",
    "country": "World",
    "aliases": [
      "立陶宛女足",
      "Lithuania W"
    ]
  },
  {
    "id": 1765,
    "name": "Greece W",
    "zh_name": "希腊女足",
    "country": "World",
    "aliases": [
      "希腊女足",
      "Greece W"
    ]
  },
  {
    "id": 1778,
    "name": "Northern Ireland W",
    "zh_name": "北爱尔兰女足",
    "country": "World",
    "aliases": [
      "北爱尔兰女足",
      "Northern Ireland W"
    ]
  },
  {
    "id": 1782,
    "name": "Argentina W",
    "zh_name": "阿根廷女足",
    "country": "World",
    "aliases": [
      "阿根廷女足",
      "Argentina W"
    ]
  },
  {
    "id": 1977,
    "name": "Chile W",
    "zh_name": "智利女足",
    "country": "World",
    "aliases": [
      "智利女足",
      "Chile W"
    ]
  },
  {
    "id": 1978,
    "name": "South Africa W",
    "zh_name": "南非女足",
    "country": "World",
    "aliases": [
      "南非女足",
      "South Africa W"
    ]
  },
  {
    "id": 2064,
    "name": "Nykobing FC",
    "zh_name": "尼克宾",
    "country": "Denmark",
    "aliases": [
      "尼克宾",
      "Nykobing FC"
    ]
  },
  {
    "id": 2069,
    "name": "Thisted FC",
    "zh_name": "齐斯泰兹",
    "country": "Denmark",
    "aliases": [
      "齐斯泰兹",
      "Thisted FC"
    ]
  },
  {
    "id": 2138,
    "name": "Guairena FC",
    "zh_name": "瓜伊雷纳",
    "country": "World",
    "aliases": [
      "瓜伊雷纳",
      "Guairena FC"
    ]
  },
  {
    "id": 2206,
    "name": "Boavista SC",
    "zh_name": "圣卡塔琳娜博阿维斯塔",
    "country": "Brazil",
    "aliases": [
      "圣卡塔琳娜博阿维斯塔",
      "Boavista SC"
    ]
  },
  {
    "id": 2214,
    "name": "Manaus FC",
    "zh_name": "马瑙斯",
    "country": "Brazil",
    "aliases": [
      "马瑙斯",
      "Manaus FC"
    ]
  },
  {
    "id": 2215,
    "name": "Mixto",
    "zh_name": "米克斯托",
    "country": "Brazil",
    "aliases": [
      "米克斯托",
      "Mixto"
    ]
  },
  {
    "id": 2227,
    "name": "Tombense",
    "zh_name": "通本塞",
    "country": "Brazil",
    "aliases": [
      "通本塞",
      "Tombense"
    ]
  },
  {
    "id": 2233,
    "name": "America-RN",
    "zh_name": "美洲RN",
    "country": "Brazil",
    "aliases": [
      "美洲RN",
      "America-RN"
    ]
  },
  {
    "id": 2274,
    "name": "Trans Narva",
    "zh_name": "纳尔瓦特兰斯",
    "country": "World",
    "aliases": [
      "纳尔瓦特兰斯",
      "Trans Narva"
    ]
  },
  {
    "id": 2317,
    "name": "Deportes Temuco",
    "zh_name": "特木科",
    "country": "Chile",
    "aliases": [
      "特木科",
      "Deportes Temuco"
    ]
  },
  {
    "id": 2447,
    "name": "PSMS Medan",
    "zh_name": "棉兰PSMS",
    "country": "Indonesia",
    "aliases": [
      "棉兰PSMS",
      "PSMS Medan"
    ]
  },
  {
    "id": 2542,
    "name": "Ayacucho FC",
    "zh_name": "阿亚库乔",
    "country": "World",
    "aliases": [
      "阿亚库乔",
      "Ayacucho FC"
    ]
  },
  {
    "id": 2544,
    "name": "Sport Boys",
    "zh_name": "卡亚俄体育生",
    "country": "Peru",
    "aliases": [
      "卡亚俄体育生",
      "Sport Boys"
    ]
  },
  {
    "id": 2551,
    "name": "Carlos A. Mannucci",
    "zh_name": "卡洛斯曼努奇",
    "country": "World",
    "aliases": [
      "卡洛斯曼努奇",
      "Carlos A. Mannucci"
    ]
  },
  {
    "id": 2572,
    "name": "Club Deportivo Los Chankas",
    "zh_name": "洛斯昌卡斯",
    "country": "Peru",
    "aliases": [
      "洛斯昌卡斯",
      "Club Deportivo Los Chankas"
    ]
  },
  {
    "id": 2590,
    "name": "ASA Targu Mures",
    "zh_name": "特尔古穆列什",
    "country": "World",
    "aliases": [
      "特尔古穆列什",
      "ASA Targu Mures"
    ]
  },
  {
    "id": 2608,
    "name": "CS Afumati",
    "zh_name": "阿富马齐",
    "country": "Romania",
    "aliases": [
      "阿富马齐",
      "CS Afumati"
    ]
  },
  {
    "id": 2619,
    "name": "Cavalry FC",
    "zh_name": "卡尔加里骑兵",
    "country": "Canada",
    "aliases": [
      "卡尔加里骑兵",
      "Cavalry FC"
    ]
  },
  {
    "id": 2812,
    "name": "Deportivo Lara",
    "zh_name": "拉拉体育",
    "country": "World",
    "aliases": [
      "拉拉体育",
      "Deportivo Lara"
    ]
  },
  {
    "id": 2823,
    "name": "Llaneros de Guanare",
    "zh_name": "瓜纳雷平原人",
    "country": "World",
    "aliases": [
      "瓜纳雷平原人",
      "Llaneros de Guanare"
    ]
  },
  {
    "id": 2889,
    "name": "Sporting San Miguelito",
    "zh_name": "圣米格利托",
    "country": "Panama",
    "aliases": [
      "圣米格利托",
      "Sporting San Miguelito"
    ]
  },
  {
    "id": 3014,
    "name": "Auch",
    "zh_name": "欧什",
    "country": "France",
    "aliases": [
      "欧什",
      "Auch"
    ]
  },
  {
    "id": 3016,
    "name": "Avenir Foot Lozère",
    "zh_name": "洛泽尔",
    "country": "France",
    "aliases": [
      "洛泽尔",
      "Avenir Foot Lozère"
    ]
  },
  {
    "id": 3019,
    "name": "Bastia-Borgo",
    "zh_name": "巴斯蒂亚博尔戈",
    "country": "France",
    "aliases": [
      "巴斯蒂亚博尔戈",
      "Bastia-Borgo"
    ]
  },
  {
    "id": 3023,
    "name": "Besançon",
    "zh_name": "贝桑松",
    "country": "France",
    "aliases": [
      "贝桑松",
      "Besançon"
    ]
  },
  {
    "id": 3024,
    "name": "Biars-Bretenoux",
    "zh_name": "比亚尔",
    "country": "France",
    "aliases": [
      "比亚尔",
      "Biars-Bretenoux"
    ]
  },
  {
    "id": 3036,
    "name": "Chassieu Décines",
    "zh_name": "沙西厄德西讷",
    "country": "France",
    "aliases": [
      "沙西厄德西讷",
      "Chassieu Décines"
    ]
  },
  {
    "id": 3051,
    "name": "Fréjus St-Raphaël",
    "zh_name": "弗雷瑞斯圣拉斐尔",
    "country": "France",
    "aliases": [
      "弗雷瑞斯圣拉斐尔",
      "Fréjus St-Raphaël"
    ]
  },
  {
    "id": 3053,
    "name": "Golden Lion",
    "zh_name": "马提尼克金狮",
    "country": "France",
    "aliases": [
      "马提尼克金狮",
      "Golden Lion"
    ]
  },
  {
    "id": 3072,
    "name": "Longueau",
    "zh_name": "隆戈",
    "country": "France",
    "aliases": [
      "隆戈",
      "Longueau"
    ]
  },
  {
    "id": 3082,
    "name": "Montceau",
    "zh_name": "蒙索",
    "country": "France",
    "aliases": [
      "蒙索",
      "Montceau"
    ]
  },
  {
    "id": 3085,
    "name": "Morteau Montlebon",
    "zh_name": "莫尔托蒙勒邦",
    "country": "France",
    "aliases": [
      "莫尔托蒙勒邦",
      "Morteau Montlebon"
    ]
  },
  {
    "id": 3094,
    "name": "Olympique de Valence",
    "zh_name": "瓦朗斯",
    "country": "France",
    "aliases": [
      "瓦朗斯",
      "Olympique de Valence"
    ]
  },
  {
    "id": 3096,
    "name": "Plouvorn",
    "zh_name": "普卢沃恩",
    "country": "France",
    "aliases": [
      "普卢沃恩",
      "Plouvorn"
    ]
  },
  {
    "id": 3107,
    "name": "Saint-Lô Manche",
    "zh_name": "圣洛芒什",
    "country": "France",
    "aliases": [
      "圣洛芒什",
      "Saint-Lô Manche"
    ]
  },
  {
    "id": 3135,
    "name": "Villers Houlgate CF",
    "zh_name": "维莱尔乌尔加特",
    "country": "France",
    "aliases": [
      "维莱尔乌尔加特",
      "Villers Houlgate CF"
    ]
  },
  {
    "id": 3145,
    "name": "Ancienne Château-Gontier",
    "zh_name": "贡捷堡",
    "country": "France",
    "aliases": [
      "贡捷堡",
      "Ancienne Château-Gontier"
    ]
  },
  {
    "id": 3158,
    "name": "Caen PTT",
    "zh_name": "卡昂PTT",
    "country": "France",
    "aliases": [
      "卡昂PTT",
      "Caen PTT"
    ]
  },
  {
    "id": 3165,
    "name": "Chaumont",
    "zh_name": "肖蒙",
    "country": "France",
    "aliases": [
      "肖蒙",
      "Chaumont"
    ]
  },
  {
    "id": 3166,
    "name": "Choisy au Bac",
    "zh_name": "舒瓦西欧巴克",
    "country": "France",
    "aliases": [
      "舒瓦西欧巴克",
      "Choisy au Bac"
    ]
  },
  {
    "id": 3168,
    "name": "Cluses-Scionzier",
    "zh_name": "克吕斯",
    "country": "France",
    "aliases": [
      "克吕斯",
      "Cluses-Scionzier"
    ]
  },
  {
    "id": 3178,
    "name": "Feytiat",
    "zh_name": "费蒂亚",
    "country": "France",
    "aliases": [
      "费蒂亚",
      "Feytiat"
    ]
  },
  {
    "id": 3180,
    "name": "Forbach",
    "zh_name": "福尔巴克",
    "country": "France",
    "aliases": [
      "福尔巴克",
      "Forbach"
    ]
  },
  {
    "id": 3182,
    "name": "Gallia Lucciana",
    "zh_name": "加利亚卢西亚纳",
    "country": "France",
    "aliases": [
      "加利亚卢西亚纳",
      "Gallia Lucciana"
    ]
  },
  {
    "id": 3183,
    "name": "Geispolsheim",
    "zh_name": "盖斯波尔赛姆",
    "country": "France",
    "aliases": [
      "盖斯波尔赛姆",
      "Geispolsheim"
    ]
  },
  {
    "id": 3185,
    "name": "Granville",
    "zh_name": "格朗维尔",
    "country": "France",
    "aliases": [
      "格朗维尔",
      "Granville"
    ]
  },
  {
    "id": 3188,
    "name": "Houilles",
    "zh_name": "乌耶",
    "country": "France",
    "aliases": [
      "乌耶",
      "Houilles"
    ]
  },
  {
    "id": 3211,
    "name": "Plancoët-Arguenon",
    "zh_name": "普朗科埃特",
    "country": "France",
    "aliases": [
      "普朗科埃特",
      "Plancoët-Arguenon"
    ]
  },
  {
    "id": 3213,
    "name": "Plédran",
    "zh_name": "普莱德朗",
    "country": "France",
    "aliases": [
      "普莱德朗",
      "Plédran"
    ]
  },
  {
    "id": 3215,
    "name": "Porto Portugais Amiens",
    "zh_name": "亚眠葡萄牙人",
    "country": "France",
    "aliases": [
      "亚眠葡萄牙人",
      "Porto Portugais Amiens"
    ]
  },
  {
    "id": 3243,
    "name": "Vire",
    "zh_name": "维尔",
    "country": "France",
    "aliases": [
      "维尔",
      "Vire"
    ]
  },
  {
    "id": 3275,
    "name": "Lunéville",
    "zh_name": "吕内维尔",
    "country": "France",
    "aliases": [
      "吕内维尔",
      "Lunéville"
    ]
  },
  {
    "id": 3285,
    "name": "Phare du Canal",
    "zh_name": "运河灯塔",
    "country": "France",
    "aliases": [
      "运河灯塔",
      "Phare du Canal"
    ]
  },
  {
    "id": 3298,
    "name": "Sarrebourg",
    "zh_name": "萨尔堡",
    "country": "France",
    "aliases": [
      "萨尔堡",
      "Sarrebourg"
    ]
  },
  {
    "id": 3302,
    "name": "St Liguaire Niort",
    "zh_name": "尼奥尔圣利盖尔",
    "country": "France",
    "aliases": [
      "尼奥尔圣利盖尔",
      "St Liguaire Niort"
    ]
  },
  {
    "id": 3308,
    "name": "Sénart Moissy",
    "zh_name": "塞纳尔穆瓦西",
    "country": "France",
    "aliases": [
      "塞纳尔穆瓦西",
      "Sénart Moissy"
    ]
  },
  {
    "id": 3442,
    "name": "Mount Pleasant Academy",
    "zh_name": "芒特普莱森特学院",
    "country": "Jamaica",
    "aliases": [
      "芒特普莱森特学院",
      "Mount Pleasant Academy"
    ]
  },
  {
    "id": 3495,
    "name": "Tychy 71",
    "zh_name": "蒂黑71",
    "country": "Poland",
    "aliases": [
      "蒂黑71",
      "Tychy 71"
    ]
  },
  {
    "id": 3568,
    "name": "Balıkesirspor",
    "zh_name": "巴勒克埃瑟尔体育",
    "country": "Turkey",
    "aliases": [
      "巴勒克埃瑟尔体育",
      "Balıkesirspor"
    ]
  },
  {
    "id": 3572,
    "name": "Eskişehirspor",
    "zh_name": "埃斯基谢希尔体育",
    "country": "Turkey",
    "aliases": [
      "埃斯基谢希尔体育",
      "Eskişehirspor"
    ]
  },
  {
    "id": 3583,
    "name": "Bodrum FK",
    "zh_name": "博德鲁姆体育",
    "country": "Turkey",
    "aliases": [
      "博德鲁姆体育",
      "Bodrum FK"
    ]
  },
  {
    "id": 3597,
    "name": "Manisa F.K.",
    "zh_name": "马尼萨",
    "country": "Turkey",
    "aliases": [
      "马尼萨",
      "Manisa F.K."
    ]
  },
  {
    "id": 3601,
    "name": "Pendikspor",
    "zh_name": "彭迪克体育",
    "country": "Turkey",
    "aliases": [
      "彭迪克体育",
      "Pendikspor"
    ]
  },
  {
    "id": 3667,
    "name": "Xelajú",
    "zh_name": "谢拉胡",
    "country": "Guatemala",
    "aliases": [
      "谢拉胡",
      "Xelajú"
    ]
  },
  {
    "id": 3709,
    "name": "Royal Pari",
    "zh_name": "皇家帕里",
    "country": "World",
    "aliases": [
      "皇家帕里",
      "Royal Pari"
    ]
  },
  {
    "id": 3710,
    "name": "San José",
    "zh_name": "奥鲁罗圣何塞",
    "country": "World",
    "aliases": [
      "奥鲁罗圣何塞",
      "San José"
    ]
  },
  {
    "id": 3718,
    "name": "Příbram",
    "zh_name": "普日布拉姆",
    "country": "Czech-Republic",
    "aliases": [
      "普日布拉姆",
      "Příbram"
    ]
  },
  {
    "id": 3731,
    "name": "Vysočina Jihlava",
    "zh_name": "伊赫拉瓦",
    "country": "Czech-Republic",
    "aliases": [
      "伊赫拉瓦",
      "Vysočina Jihlava"
    ]
  },
  {
    "id": 3738,
    "name": "Iskra",
    "zh_name": "伊斯克拉",
    "country": "World",
    "aliases": [
      "伊斯克拉",
      "Iskra"
    ]
  },
  {
    "id": 3750,
    "name": "Mladost Lješkopolje",
    "zh_name": "莱什科波列姆拉多斯特",
    "country": "World",
    "aliases": [
      "莱什科波列姆拉多斯特",
      "Mladost Lješkopolje"
    ]
  },
  {
    "id": 3924,
    "name": "AFC '34",
    "zh_name": "阿尔克马尔AFC34",
    "country": "Netherlands",
    "aliases": [
      "阿尔克马尔AFC34",
      "AFC '34"
    ]
  },
  {
    "id": 4134,
    "name": "Pohronie",
    "zh_name": "波赫罗涅",
    "country": "Slovakia",
    "aliases": [
      "波赫罗涅",
      "Pohronie"
    ]
  },
  {
    "id": 4196,
    "name": "Makedonija GjP",
    "zh_name": "马其顿尼亚",
    "country": "World",
    "aliases": [
      "马其顿尼亚",
      "Makedonija GjP"
    ]
  },
  {
    "id": 4260,
    "name": "Atlas Delmenhorst",
    "zh_name": "代尔门霍斯特",
    "country": "Germany",
    "aliases": [
      "代尔门霍斯特",
      "Atlas Delmenhorst"
    ]
  },
  {
    "id": 4263,
    "name": "Oberneuland",
    "zh_name": "奥伯诺伊兰",
    "country": "Germany",
    "aliases": [
      "奥伯诺伊兰",
      "Oberneuland"
    ]
  },
  {
    "id": 4327,
    "name": "YSCC",
    "zh_name": "YSCC横滨",
    "country": "Japan",
    "aliases": [
      "YSCC横滨",
      "YSCC"
    ]
  },
  {
    "id": 4330,
    "name": "Renova",
    "zh_name": "雷诺瓦",
    "country": "World",
    "aliases": [
      "雷诺瓦",
      "Renova"
    ]
  },
  {
    "id": 4366,
    "name": "Beltinci",
    "zh_name": "贝尔廷齐",
    "country": "Slovenia",
    "aliases": [
      "贝尔廷齐",
      "Beltinci"
    ]
  },
  {
    "id": 4397,
    "name": "Siroco Les Abymes",
    "zh_name": "西罗科",
    "country": "France",
    "aliases": [
      "西罗科",
      "Siroco Les Abymes"
    ]
  },
  {
    "id": 4398,
    "name": "Solidarité Scolaire",
    "zh_name": "索利达里泰",
    "country": "France",
    "aliases": [
      "索利达里泰",
      "Solidarité Scolaire"
    ]
  },
  {
    "id": 4460,
    "name": "Hong Kong",
    "zh_name": "中国香港",
    "country": "Hong-Kong",
    "aliases": [
      "中国香港",
      "Hong Kong"
    ]
  },
  {
    "id": 4507,
    "name": "Ashdod",
    "zh_name": "阿什杜德",
    "country": "World",
    "aliases": [
      "阿什杜德",
      "Ashdod"
    ]
  },
  {
    "id": 4627,
    "name": "Mosta",
    "zh_name": "莫斯塔",
    "country": "World",
    "aliases": [
      "莫斯塔",
      "Mosta"
    ]
  },
  {
    "id": 4677,
    "name": "Alfreton Town",
    "zh_name": "奥尔弗里顿",
    "country": "England",
    "aliases": [
      "奥尔弗里顿",
      "Alfreton Town"
    ]
  },
  {
    "id": 4692,
    "name": "Hereford",
    "zh_name": "赫里福德",
    "country": "England",
    "aliases": [
      "赫里福德",
      "Hereford"
    ]
  },
  {
    "id": 4746,
    "name": "Fátima",
    "zh_name": "法蒂玛",
    "country": "Portugal",
    "aliases": [
      "法蒂玛",
      "Fátima"
    ]
  },
  {
    "id": 4764,
    "name": "Machico",
    "zh_name": "马希库",
    "country": "World",
    "aliases": [
      "马希库",
      "Machico"
    ]
  },
  {
    "id": 4767,
    "name": "Mação",
    "zh_name": "中国澳门",
    "country": "Portugal",
    "aliases": [
      "中国澳门",
      "Mação"
    ]
  },
  {
    "id": 4792,
    "name": "Sanjoanense",
    "zh_name": "圣若昂内塞",
    "country": "Portugal",
    "aliases": [
      "圣若昂内塞",
      "Sanjoanense"
    ]
  },
  {
    "id": 4946,
    "name": "Kalsdorf",
    "zh_name": "卡尔斯多夫",
    "country": "Austria",
    "aliases": [
      "卡尔斯多夫",
      "Kalsdorf"
    ]
  },
  {
    "id": 5167,
    "name": "Tahiti",
    "zh_name": "塔希提",
    "country": "World",
    "aliases": [
      "塔希提",
      "Tahiti"
    ]
  },
  {
    "id": 5250,
    "name": "Badalona",
    "zh_name": "巴达洛纳",
    "country": "Spain",
    "aliases": [
      "巴达洛纳",
      "Badalona"
    ]
  },
  {
    "id": 5265,
    "name": "Langreo",
    "zh_name": "兰格雷奥",
    "country": "Spain",
    "aliases": [
      "兰格雷奥",
      "Langreo"
    ]
  },
  {
    "id": 5266,
    "name": "Lleida Esportiu",
    "zh_name": "莱里达体育",
    "country": "Spain",
    "aliases": [
      "莱里达体育",
      "Lleida Esportiu"
    ]
  },
  {
    "id": 5298,
    "name": "Cosmos",
    "zh_name": "圣马力诺宇宙",
    "country": "World",
    "aliases": [
      "圣马力诺宇宙",
      "Cosmos"
    ]
  },
  {
    "id": 5527,
    "name": "Barbados",
    "zh_name": "巴巴多斯",
    "country": "Barbados",
    "aliases": [
      "巴巴多斯",
      "Barbados"
    ]
  },
  {
    "id": 5528,
    "name": "Belize",
    "zh_name": "伯利兹",
    "country": "World",
    "aliases": [
      "伯利兹",
      "Belize"
    ]
  },
  {
    "id": 5534,
    "name": "Mongolia",
    "zh_name": "蒙古",
    "country": "World",
    "aliases": [
      "蒙古",
      "Mongolia"
    ]
  },
  {
    "id": 5537,
    "name": "Timor-Leste",
    "zh_name": "东帝汶",
    "country": "East-Timor",
    "aliases": [
      "东帝汶",
      "Timor-Leste"
    ]
  },
  {
    "id": 5610,
    "name": "Caerau (Ely)",
    "zh_name": "凯劳伊利",
    "country": "Wales",
    "aliases": [
      "凯劳伊利",
      "Caerau (Ely)"
    ]
  },
  {
    "id": 5722,
    "name": "Segesta Sisak",
    "zh_name": "锡萨克塞格斯塔",
    "country": "Croatia",
    "aliases": [
      "锡萨克塞格斯塔",
      "Segesta Sisak"
    ]
  },
  {
    "id": 6259,
    "name": "ARC",
    "zh_name": "阿尔芬ARC",
    "country": "Netherlands",
    "aliases": [
      "阿尔芬ARC",
      "ARC"
    ]
  },
  {
    "id": 6267,
    "name": "Mierlo-Hout",
    "zh_name": "米尔洛豪特",
    "country": "Netherlands",
    "aliases": [
      "米尔洛豪特",
      "Mierlo-Hout"
    ]
  },
  {
    "id": 6340,
    "name": "1461 Trabzon FK",
    "zh_name": "1461特拉布宗",
    "country": "Turkey",
    "aliases": [
      "1461特拉布宗",
      "1461 Trabzon FK"
    ]
  },
  {
    "id": 6457,
    "name": "Holyhead Hotspur",
    "zh_name": "霍利黑德热刺",
    "country": "Wales",
    "aliases": [
      "霍利黑德热刺",
      "Holyhead Hotspur"
    ]
  },
  {
    "id": 6533,
    "name": "Mardin 1969",
    "zh_name": "马尔丁1969",
    "country": "Turkey",
    "aliases": [
      "马尔丁1969",
      "Mardin 1969"
    ]
  },
  {
    "id": 6536,
    "name": "Muş Sport Klübü",
    "zh_name": "穆什体育",
    "country": "Turkey",
    "aliases": [
      "穆什体育",
      "Muş Sport Klübü"
    ]
  },
  {
    "id": 6541,
    "name": "Yeşilyurt Belediyespor",
    "zh_name": "耶希尔尤尔特",
    "country": "Turkey",
    "aliases": [
      "耶希尔尤尔特",
      "Yeşilyurt Belediyespor"
    ]
  },
  {
    "id": 6557,
    "name": "Chanthaburi",
    "zh_name": "尖竹汶",
    "country": "Thailand",
    "aliases": [
      "尖竹汶",
      "Chanthaburi"
    ]
  },
  {
    "id": 6718,
    "name": "Bistrica",
    "zh_name": "比斯特里察",
    "country": "Slovenia",
    "aliases": [
      "比斯特里察",
      "Bistrica"
    ]
  },
  {
    "id": 6722,
    "name": "Odranci",
    "zh_name": "奥德兰齐",
    "country": "Slovenia",
    "aliases": [
      "奥德兰齐",
      "Odranci"
    ]
  },
  {
    "id": 6892,
    "name": "Progresul Spartac",
    "zh_name": "布加勒斯特斯巴达进步",
    "country": "Romania",
    "aliases": [
      "布加勒斯特斯巴达进步",
      "Progresul Spartac"
    ]
  },
  {
    "id": 6898,
    "name": "Slatina",
    "zh_name": "斯拉蒂纳",
    "country": "World",
    "aliases": [
      "斯拉蒂纳",
      "Slatina"
    ]
  },
  {
    "id": 6899,
    "name": "Sporting Lieşti",
    "zh_name": "列什蒂体育",
    "country": "Romania",
    "aliases": [
      "列什蒂体育",
      "Sporting Lieşti"
    ]
  },
  {
    "id": 6927,
    "name": "Viitorul Şelimbăr",
    "zh_name": "谢林伯尔未来",
    "country": "Romania",
    "aliases": [
      "谢林伯尔未来",
      "Viitorul Şelimbăr"
    ]
  },
  {
    "id": 6948,
    "name": "Polonia Środa",
    "zh_name": "希罗达波罗尼亚",
    "country": "Poland",
    "aliases": [
      "希罗达波罗尼亚",
      "Polonia Środa"
    ]
  },
  {
    "id": 6961,
    "name": "Unia Skierniewice",
    "zh_name": "斯凯尔涅维采团结",
    "country": "World",
    "aliases": [
      "斯凯尔涅维采团结",
      "Unia Skierniewice"
    ]
  },
  {
    "id": 6998,
    "name": "Hønefoss",
    "zh_name": "霍讷福斯",
    "country": "Norway",
    "aliases": [
      "霍讷福斯",
      "Hønefoss"
    ]
  },
  {
    "id": 7052,
    "name": "Ørn Horten",
    "zh_name": "奥恩霍滕",
    "country": "Norway",
    "aliases": [
      "奥恩霍滕",
      "Ørn Horten"
    ]
  },
  {
    "id": 7059,
    "name": "Changwon City",
    "zh_name": "昌原市",
    "country": "South-Korea",
    "aliases": [
      "昌原市",
      "Changwon City"
    ]
  },
  {
    "id": 7064,
    "name": "Chuncheon",
    "zh_name": "春川FC",
    "country": "South-Korea",
    "aliases": [
      "春川FC",
      "Chuncheon"
    ]
  },
  {
    "id": 7096,
    "name": "Mokpo City",
    "zh_name": "木浦市",
    "country": "South-Korea",
    "aliases": [
      "木浦市",
      "Mokpo City"
    ]
  },
  {
    "id": 7099,
    "name": "Pocheon",
    "zh_name": "抱川FC",
    "country": "South-Korea",
    "aliases": [
      "抱川FC",
      "Pocheon"
    ]
  },
  {
    "id": 7101,
    "name": "Pyeongtaek Citizen",
    "zh_name": "平泽市民",
    "country": "South-Korea",
    "aliases": [
      "平泽市民",
      "Pyeongtaek Citizen"
    ]
  },
  {
    "id": 7111,
    "name": "Yangpyeong",
    "zh_name": "杨平FC",
    "country": "South-Korea",
    "aliases": [
      "杨平FC",
      "Yangpyeong"
    ]
  },
  {
    "id": 7122,
    "name": "Hokuriku University",
    "zh_name": "北陆大学",
    "country": "Japan",
    "aliases": [
      "北陆大学",
      "Hokuriku University"
    ]
  },
  {
    "id": 7124,
    "name": "Honda Lock",
    "zh_name": "本田制锁",
    "country": "Japan",
    "aliases": [
      "本田制锁",
      "Honda Lock"
    ]
  },
  {
    "id": 7130,
    "name": "Kwansei Gakuin",
    "zh_name": "关西学院大学",
    "country": "Japan",
    "aliases": [
      "关西学院大学",
      "Kwansei Gakuin"
    ]
  },
  {
    "id": 7139,
    "name": "Pacific University",
    "zh_name": "太平洋大学",
    "country": "Japan",
    "aliases": [
      "太平洋大学",
      "Pacific University"
    ]
  },
  {
    "id": 7141,
    "name": "Ryutsu Keizai University",
    "zh_name": "流通经济大学",
    "country": "Japan",
    "aliases": [
      "流通经济大学",
      "Ryutsu Keizai University"
    ]
  },
  {
    "id": 7142,
    "name": "SRC Hiroshima",
    "zh_name": "SRC广岛",
    "country": "Japan",
    "aliases": [
      "SRC广岛",
      "SRC Hiroshima"
    ]
  },
  {
    "id": 7146,
    "name": "Toin University",
    "zh_name": "桐荫横滨大学",
    "country": "Japan",
    "aliases": [
      "桐荫横滨大学",
      "Toin University"
    ]
  },
  {
    "id": 7228,
    "name": "Grays Athletic",
    "zh_name": "格雷斯",
    "country": "England",
    "aliases": [
      "格雷斯",
      "Grays Athletic"
    ]
  },
  {
    "id": 7242,
    "name": "Newcastle Town",
    "zh_name": "纽卡斯尔镇",
    "country": "England",
    "aliases": [
      "纽卡斯尔镇",
      "Newcastle Town"
    ]
  },
  {
    "id": 7261,
    "name": "Westfield (Surrey)",
    "zh_name": "韦斯特菲尔德",
    "country": "England",
    "aliases": [
      "韦斯特菲尔德",
      "Westfield (Surrey)"
    ]
  },
  {
    "id": 7264,
    "name": "Witham Town",
    "zh_name": "威特姆",
    "country": "England",
    "aliases": [
      "威特姆",
      "Witham Town"
    ]
  },
  {
    "id": 7267,
    "name": "Yaxley",
    "zh_name": "亚克斯利",
    "country": "England",
    "aliases": [
      "亚克斯利",
      "Yaxley"
    ]
  },
  {
    "id": 7392,
    "name": "24 Erzincanspor",
    "zh_name": "24埃尔津詹体育",
    "country": "Turkey",
    "aliases": [
      "24埃尔津詹体育",
      "24 Erzincanspor"
    ]
  },
  {
    "id": 7395,
    "name": "Batman Petrolspor",
    "zh_name": "巴特曼石油",
    "country": "Turkey",
    "aliases": [
      "巴特曼石油",
      "Batman Petrolspor"
    ]
  },
  {
    "id": 7524,
    "name": "Melilla CD",
    "zh_name": "梅利利亚CD",
    "country": "Spain",
    "aliases": [
      "梅利利亚CD",
      "Melilla CD"
    ]
  },
  {
    "id": 7639,
    "name": "Dunston UTS",
    "zh_name": "邓斯顿UTS",
    "country": "England",
    "aliases": [
      "邓斯顿UTS",
      "Dunston UTS"
    ]
  },
  {
    "id": 7641,
    "name": "Faversham Town",
    "zh_name": "法弗舍姆",
    "country": "England",
    "aliases": [
      "法弗舍姆",
      "Faversham Town"
    ]
  },
  {
    "id": 7642,
    "name": "Felixstowe & Walton Utd",
    "zh_name": "菲利克斯托",
    "country": "England",
    "aliases": [
      "菲利克斯托",
      "Felixstowe & Walton Utd"
    ]
  },
  {
    "id": 7655,
    "name": "Mangotsfield United",
    "zh_name": "曼戈茨菲尔德",
    "country": "England",
    "aliases": [
      "曼戈茨菲尔德",
      "Mangotsfield United"
    ]
  },
  {
    "id": 7662,
    "name": "Ossett United",
    "zh_name": "奥斯特联",
    "country": "England",
    "aliases": [
      "奥斯特联",
      "Ossett United"
    ]
  },
  {
    "id": 7663,
    "name": "Prescot Cables",
    "zh_name": "普雷斯科特",
    "country": "England",
    "aliases": [
      "普雷斯科特",
      "Prescot Cables"
    ]
  },
  {
    "id": 7669,
    "name": "Slimbridge",
    "zh_name": "斯林布里奇",
    "country": "England",
    "aliases": [
      "斯林布里奇",
      "Slimbridge"
    ]
  },
  {
    "id": 7674,
    "name": "Tadcaster Albion",
    "zh_name": "塔德卡斯特",
    "country": "England",
    "aliases": [
      "塔德卡斯特",
      "Tadcaster Albion"
    ]
  },
  {
    "id": 7700,
    "name": "Biggleswade Town",
    "zh_name": "比格尔斯韦德镇",
    "country": "England",
    "aliases": [
      "比格尔斯韦德镇",
      "Biggleswade Town"
    ]
  },
  {
    "id": 7712,
    "name": "Dorchester Town",
    "zh_name": "多切斯特",
    "country": "England",
    "aliases": [
      "多切斯特",
      "Dorchester Town"
    ]
  },
  {
    "id": 7720,
    "name": "Hayes & Yeading United",
    "zh_name": "海耶斯",
    "country": "England",
    "aliases": [
      "海耶斯",
      "Hayes & Yeading United"
    ]
  },
  {
    "id": 7722,
    "name": "Hendon",
    "zh_name": "亨顿",
    "country": "England",
    "aliases": [
      "亨顿",
      "Hendon"
    ]
  },
  {
    "id": 7725,
    "name": "Kingstonian",
    "zh_name": "金斯顿人",
    "country": "England",
    "aliases": [
      "金斯顿人",
      "Kingstonian"
    ]
  },
  {
    "id": 7733,
    "name": "Mickleover Sports",
    "zh_name": "米克尔奥弗",
    "country": "England",
    "aliases": [
      "米克尔奥弗",
      "Mickleover Sports"
    ]
  },
  {
    "id": 7740,
    "name": "Radcliffe",
    "zh_name": "拉德克利夫",
    "country": "England",
    "aliases": [
      "拉德克利夫",
      "Radcliffe"
    ]
  },
  {
    "id": 7753,
    "name": "Tiverton Town",
    "zh_name": "蒂弗顿",
    "country": "England",
    "aliases": [
      "蒂弗顿",
      "Tiverton Town"
    ]
  },
  {
    "id": 7760,
    "name": "Witton Albion",
    "zh_name": "威顿",
    "country": "England",
    "aliases": [
      "威顿",
      "Witton Albion"
    ]
  },
  {
    "id": 7832,
    "name": "Maranhão",
    "zh_name": "马拉尼昂",
    "country": "Brazil",
    "aliases": [
      "马拉尼昂",
      "Maranhão"
    ]
  },
  {
    "id": 7835,
    "name": "Portuguesa RJ",
    "zh_name": "里约葡萄牙人",
    "country": "Brazil",
    "aliases": [
      "里约葡萄牙人",
      "Portuguesa RJ"
    ]
  },
  {
    "id": 7840,
    "name": "Baré",
    "zh_name": "巴雷",
    "country": "Brazil",
    "aliases": [
      "巴雷",
      "Baré"
    ]
  },
  {
    "id": 7856,
    "name": "Desportiva ES",
    "zh_name": "德斯波蒂瓦",
    "country": "Brazil",
    "aliases": [
      "德斯波蒂瓦",
      "Desportiva ES"
    ]
  },
  {
    "id": 7864,
    "name": "Sousa",
    "zh_name": "索萨",
    "country": "Brazil",
    "aliases": [
      "索萨",
      "Sousa"
    ]
  },
  {
    "id": 8118,
    "name": "French Guyana",
    "zh_name": "法属圭亚那",
    "country": "World",
    "aliases": [
      "法属圭亚那",
      "French Guyana"
    ]
  },
  {
    "id": 8143,
    "name": "Pirae",
    "zh_name": "皮莱",
    "country": "Tahiti",
    "aliases": [
      "皮莱",
      "Pirae"
    ]
  },
  {
    "id": 8150,
    "name": "Anguilla",
    "zh_name": "安圭拉",
    "country": "Anguilla",
    "aliases": [
      "安圭拉",
      "Anguilla"
    ]
  },
  {
    "id": 8172,
    "name": "US Virgin Islands",
    "zh_name": "美属维尔京群岛",
    "country": "US-Virgin-Islands",
    "aliases": [
      "美属维尔京群岛",
      "US Virgin Islands"
    ]
  },
  {
    "id": 8173,
    "name": "American Samoa",
    "zh_name": "美属萨摩亚",
    "country": "American-Samoa",
    "aliases": [
      "美属萨摩亚",
      "American Samoa"
    ]
  },
  {
    "id": 8174,
    "name": "Cook Islands",
    "zh_name": "库克群岛",
    "country": "World",
    "aliases": [
      "库克群岛",
      "Cook Islands"
    ]
  },
  {
    "id": 8259,
    "name": "Schwarz-Weiß Bregenz",
    "zh_name": "布雷根茨",
    "country": "Austria",
    "aliases": [
      "布雷根茨",
      "Schwarz-Weiß Bregenz"
    ]
  },
  {
    "id": 8658,
    "name": "Concord Rangers",
    "zh_name": "康科德流浪者",
    "country": "England",
    "aliases": [
      "康科德流浪者",
      "Concord Rangers"
    ]
  },
  {
    "id": 8671,
    "name": "AFC Portchester",
    "zh_name": "AFC波切斯特",
    "country": "England",
    "aliases": [
      "AFC波切斯特",
      "AFC Portchester"
    ]
  },
  {
    "id": 8685,
    "name": "Ascot United",
    "zh_name": "阿斯科特联",
    "country": "England",
    "aliases": [
      "阿斯科特联",
      "Ascot United"
    ]
  },
  {
    "id": 8708,
    "name": "Bishop Auckland",
    "zh_name": "奥克兰主教",
    "country": "England",
    "aliases": [
      "奥克兰主教",
      "Bishop Auckland"
    ]
  },
  {
    "id": 8709,
    "name": "Bishop's Cleeve",
    "zh_name": "比索普斯克利夫",
    "country": "England",
    "aliases": [
      "比索普斯克利夫",
      "Bishop's Cleeve"
    ]
  },
  {
    "id": 8781,
    "name": "Fakenham Town",
    "zh_name": "费克纳姆",
    "country": "England",
    "aliases": [
      "费克纳姆",
      "Fakenham Town"
    ]
  },
  {
    "id": 8793,
    "name": "Gorleston",
    "zh_name": "戈尔斯顿",
    "country": "England",
    "aliases": [
      "戈尔斯顿",
      "Gorleston"
    ]
  },
  {
    "id": 8795,
    "name": "Greenwich Borough",
    "zh_name": "格林威治波罗",
    "country": "England",
    "aliases": [
      "格林威治波罗",
      "Greenwich Borough"
    ]
  },
  {
    "id": 8810,
    "name": "Hanley Town",
    "zh_name": "汉利",
    "country": "England",
    "aliases": [
      "汉利",
      "Hanley Town"
    ]
  },
  {
    "id": 8862,
    "name": "Lower Breck",
    "zh_name": "下布雷克",
    "country": "England",
    "aliases": [
      "下布雷克",
      "Lower Breck"
    ]
  },
  {
    "id": 8903,
    "name": "Quorn",
    "zh_name": "阔恩",
    "country": "England",
    "aliases": [
      "阔恩",
      "Quorn"
    ]
  },
  {
    "id": 8932,
    "name": "Shildon AFC",
    "zh_name": "希尔登",
    "country": "England",
    "aliases": [
      "希尔登",
      "Shildon AFC"
    ]
  },
  {
    "id": 8953,
    "name": "Stockton Town",
    "zh_name": "斯托克顿",
    "country": "England",
    "aliases": [
      "斯托克顿",
      "Stockton Town"
    ]
  },
  {
    "id": 8989,
    "name": "Wellingborough Town",
    "zh_name": "威灵伯勒",
    "country": "England",
    "aliases": [
      "威灵伯勒",
      "Wellingborough Town"
    ]
  },
  {
    "id": 9004,
    "name": "Winslow United",
    "zh_name": "温斯洛联",
    "country": "England",
    "aliases": [
      "温斯洛联",
      "Winslow United"
    ]
  },
  {
    "id": 9009,
    "name": "Woodford Town",
    "zh_name": "伍德福德",
    "country": "England",
    "aliases": [
      "伍德福德",
      "Woodford Town"
    ]
  },
  {
    "id": 9238,
    "name": "Gobelins",
    "zh_name": "戈布兰",
    "country": "France",
    "aliases": [
      "戈布兰",
      "Gobelins"
    ]
  },
  {
    "id": 9242,
    "name": "Poissy",
    "zh_name": "普瓦西",
    "country": "France",
    "aliases": [
      "普瓦西",
      "Poissy"
    ]
  },
  {
    "id": 9267,
    "name": "Boulay",
    "zh_name": "布莱",
    "country": "France",
    "aliases": [
      "布莱",
      "Boulay"
    ]
  },
  {
    "id": 9270,
    "name": "CSC Cayenne",
    "zh_name": "卡宴CSC",
    "country": "France",
    "aliases": [
      "卡宴CSC",
      "CSC Cayenne"
    ]
  },
  {
    "id": 9278,
    "name": "Gonfreville",
    "zh_name": "贡夫勒维尔",
    "country": "France",
    "aliases": [
      "贡夫勒维尔",
      "Gonfreville"
    ]
  },
  {
    "id": 9282,
    "name": "Hombourg-Haut",
    "zh_name": "上翁堡",
    "country": "France",
    "aliases": [
      "上翁堡",
      "Hombourg-Haut"
    ]
  },
  {
    "id": 9283,
    "name": "La Baule-Le Pouliguen",
    "zh_name": "拉博勒",
    "country": "France",
    "aliases": [
      "拉博勒",
      "La Baule-Le Pouliguen"
    ]
  },
  {
    "id": 9290,
    "name": "MJEP Cormontreuil",
    "zh_name": "科尔蒙特勒伊",
    "country": "France",
    "aliases": [
      "科尔蒙特勒伊",
      "MJEP Cormontreuil"
    ]
  },
  {
    "id": 9293,
    "name": "Montlouis",
    "zh_name": "蒙路易",
    "country": "France",
    "aliases": [
      "蒙路易",
      "Montlouis"
    ]
  },
  {
    "id": 9297,
    "name": "Nueillaubiers",
    "zh_name": "尼埃约比耶",
    "country": "France",
    "aliases": [
      "尼埃约比耶",
      "Nueillaubiers"
    ]
  },
  {
    "id": 9312,
    "name": "Sundhoffen",
    "zh_name": "桑多芬",
    "country": "France",
    "aliases": [
      "桑多芬",
      "Sundhoffen"
    ]
  },
  {
    "id": 9314,
    "name": "Tourcoing",
    "zh_name": "图尔宽",
    "country": "France",
    "aliases": [
      "图尔宽",
      "Tourcoing"
    ]
  },
  {
    "id": 9325,
    "name": "Bayreuth",
    "zh_name": "拜罗伊特",
    "country": "Germany",
    "aliases": [
      "拜罗伊特",
      "Bayreuth"
    ]
  },
  {
    "id": 9349,
    "name": "Altglienicke",
    "zh_name": "阿尔特格利尼克",
    "country": "Germany",
    "aliases": [
      "阿尔特格利尼克",
      "Altglienicke"
    ]
  },
  {
    "id": 9359,
    "name": "Bahlinger SC",
    "zh_name": "巴林格",
    "country": "Germany",
    "aliases": [
      "巴林格",
      "Bahlinger SC"
    ]
  },
  {
    "id": 9368,
    "name": "Borussia M'gladbach II",
    "zh_name": "门兴B队",
    "country": "World",
    "aliases": [
      "门兴B队",
      "Borussia M'gladbach II"
    ]
  },
  {
    "id": 9392,
    "name": "L'Hospitalet",
    "zh_name": "奥斯皮塔莱特",
    "country": "Spain",
    "aliases": [
      "奥斯皮塔莱特",
      "L'Hospitalet"
    ]
  },
  {
    "id": 9393,
    "name": "La Nucía",
    "zh_name": "拉努西亚",
    "country": "Spain",
    "aliases": [
      "拉努西亚",
      "La Nucía"
    ]
  },
  {
    "id": 9414,
    "name": "Socuéllamos",
    "zh_name": "索库埃利亚莫斯",
    "country": "Spain",
    "aliases": [
      "索库埃利亚莫斯",
      "Socuéllamos"
    ]
  },
  {
    "id": 9518,
    "name": "Notaresco",
    "zh_name": "诺塔雷斯科",
    "country": "Italy",
    "aliases": [
      "诺塔雷斯科",
      "Notaresco"
    ]
  },
  {
    "id": 9573,
    "name": "Internacional de Madrid",
    "zh_name": "马德里国际",
    "country": "Spain",
    "aliases": [
      "马德里国际",
      "Internacional de Madrid"
    ]
  },
  {
    "id": 9623,
    "name": "Covadonga",
    "zh_name": "科瓦东加",
    "country": "Spain",
    "aliases": [
      "科瓦东加",
      "Covadonga"
    ]
  },
  {
    "id": 9649,
    "name": "Textil Escudo",
    "zh_name": "埃斯库多",
    "country": "Spain",
    "aliases": [
      "埃斯库多",
      "Textil Escudo"
    ]
  },
  {
    "id": 9688,
    "name": "Atzeneta",
    "zh_name": "阿琴塔",
    "country": "Spain",
    "aliases": [
      "阿琴塔",
      "Atzeneta"
    ]
  },
  {
    "id": 9714,
    "name": "RSD Alcalá",
    "zh_name": "RSD阿尔卡拉",
    "country": "Spain",
    "aliases": [
      "RSD阿尔卡拉",
      "RSD Alcalá"
    ]
  },
  {
    "id": 9728,
    "name": "Cristo Atlético",
    "zh_name": "克里斯托竞技",
    "country": "Spain",
    "aliases": [
      "克里斯托竞技",
      "Cristo Atlético"
    ]
  },
  {
    "id": 9764,
    "name": "Puente Genil",
    "zh_name": "蓬特赫尼尔",
    "country": "Spain",
    "aliases": [
      "蓬特赫尼尔",
      "Puente Genil"
    ]
  },
  {
    "id": 9770,
    "name": "Xerez",
    "zh_name": "赫雷斯",
    "country": "Spain",
    "aliases": [
      "赫雷斯",
      "Xerez"
    ]
  },
  {
    "id": 9784,
    "name": "Manacor",
    "zh_name": "马纳科尔",
    "country": "Spain",
    "aliases": [
      "马纳科尔",
      "Manacor"
    ]
  },
  {
    "id": 9787,
    "name": "San Rafael",
    "zh_name": "圣拉斐尔",
    "country": "Spain",
    "aliases": [
      "圣拉斐尔",
      "San Rafael"
    ]
  },
  {
    "id": 9808,
    "name": "Atlético Pulpileño",
    "zh_name": "普尔皮莱尼奥竞技",
    "country": "Spain",
    "aliases": [
      "普尔皮莱尼奥竞技",
      "Atlético Pulpileño"
    ]
  },
  {
    "id": 9826,
    "name": "Azuaga",
    "zh_name": "阿苏亚加",
    "country": "Spain",
    "aliases": [
      "阿苏亚加",
      "Azuaga"
    ]
  },
  {
    "id": 9859,
    "name": "Alberite",
    "zh_name": "阿尔贝里特",
    "country": "Spain",
    "aliases": [
      "阿尔贝里特",
      "Alberite"
    ]
  },
  {
    "id": 9943,
    "name": "Métropole Troyenne",
    "zh_name": "特鲁瓦大都会",
    "country": "France",
    "aliases": [
      "特鲁瓦大都会",
      "Métropole Troyenne"
    ]
  },
  {
    "id": 9959,
    "name": "Drapeau Fougères",
    "zh_name": "富热尔",
    "country": "France",
    "aliases": [
      "富热尔",
      "Drapeau Fougères"
    ]
  },
  {
    "id": 9961,
    "name": "Trégunc",
    "zh_name": "特雷甘克",
    "country": "France",
    "aliases": [
      "特雷甘克",
      "Trégunc"
    ]
  },
  {
    "id": 10041,
    "name": "Velo Clube",
    "zh_name": "维洛俱乐部",
    "country": "Brazil",
    "aliases": [
      "维洛俱乐部",
      "Velo Clube"
    ]
  },
  {
    "id": 10049,
    "name": "Guarany de Bagé",
    "zh_name": "巴热瓜拉尼",
    "country": "Brazil",
    "aliases": [
      "巴热瓜拉尼",
      "Guarany de Bagé"
    ]
  },
  {
    "id": 10167,
    "name": "Évreux 27",
    "zh_name": "埃夫勒27",
    "country": "France",
    "aliases": [
      "埃夫勒27",
      "Évreux 27"
    ]
  },
  {
    "id": 10178,
    "name": "Mexico U23",
    "zh_name": "墨西哥U23",
    "country": "World",
    "aliases": [
      "墨西哥U23",
      "Mexico U23"
    ]
  },
  {
    "id": 10284,
    "name": "Argentina U20",
    "zh_name": "阿根廷U20",
    "country": "Argentina",
    "aliases": [
      "阿根廷U20",
      "Argentina U20"
    ]
  },
  {
    "id": 10287,
    "name": "France U20",
    "zh_name": "法国U20",
    "country": "France",
    "aliases": [
      "法国U20",
      "France U20"
    ]
  },
  {
    "id": 10301,
    "name": "Saudi Arabia U20",
    "zh_name": "沙特阿拉伯U20",
    "country": "Saudi-Arabia",
    "aliases": [
      "沙特阿拉伯U20",
      "Saudi Arabia U20"
    ]
  },
  {
    "id": 10308,
    "name": "Costa Rica U20",
    "zh_name": "哥斯达黎加U20",
    "country": "Costa-Rica",
    "aliases": [
      "哥斯达黎加U20",
      "Costa Rica U20"
    ]
  },
  {
    "id": 10341,
    "name": "North Macedonia U19",
    "zh_name": "北马其顿U19",
    "country": "Macedonia",
    "aliases": [
      "北马其顿U19",
      "North Macedonia U19"
    ]
  },
  {
    "id": 10346,
    "name": "Serbia U19",
    "zh_name": "塞尔维亚U19",
    "country": "Serbia",
    "aliases": [
      "塞尔维亚U19",
      "Serbia U19"
    ]
  },
  {
    "id": 10359,
    "name": "Bosnia-Herzegovina U19",
    "zh_name": "波黑U19",
    "country": "Bosnia",
    "aliases": [
      "波黑U19",
      "Bosnia-Herzegovina U19"
    ]
  },
  {
    "id": 10375,
    "name": "Northern Ireland U19",
    "zh_name": "北爱尔兰U19",
    "country": "Northern-Ireland",
    "aliases": [
      "北爱尔兰U19",
      "Northern Ireland U19"
    ]
  },
  {
    "id": 10587,
    "name": "Brühl",
    "zh_name": "布吕尔",
    "country": "Switzerland",
    "aliases": [
      "布吕尔",
      "Brühl"
    ]
  },
  {
    "id": 10687,
    "name": "Ivinhema",
    "zh_name": "伊维涅马",
    "country": "Brazil",
    "aliases": [
      "伊维涅马",
      "Ivinhema"
    ]
  },
  {
    "id": 10858,
    "name": "Oratório",
    "zh_name": "奥拉托里奥",
    "country": "Brazil",
    "aliases": [
      "奥拉托里奥",
      "Oratório"
    ]
  },
  {
    "id": 10862,
    "name": "Amazonas",
    "zh_name": "亚马逊",
    "country": "Brazil",
    "aliases": [
      "亚马逊",
      "Amazonas"
    ]
  },
  {
    "id": 10929,
    "name": "Bangladesh U23",
    "zh_name": "孟加拉国U23",
    "country": "World",
    "aliases": [
      "孟加拉国U23",
      "Bangladesh U23"
    ]
  },
  {
    "id": 10935,
    "name": "India U23",
    "zh_name": "印度亚",
    "country": "India",
    "aliases": [
      "印度亚",
      "India U23",
      "印度亚运男足"
    ]
  },
  {
    "id": 10982,
    "name": "Bonaire",
    "zh_name": "博内尔",
    "country": "World",
    "aliases": [
      "博内尔",
      "Bonaire"
    ]
  },
  {
    "id": 10983,
    "name": "Guadeloupe",
    "zh_name": "瓜德罗普",
    "country": "World",
    "aliases": [
      "瓜德罗普",
      "Guadeloupe"
    ]
  },
  {
    "id": 10999,
    "name": "Grenada U20",
    "zh_name": "格林纳达U20",
    "country": "Grenada",
    "aliases": [
      "格林纳达U20",
      "Grenada U20"
    ]
  },
  {
    "id": 11010,
    "name": "St. Vincent / Gren. U20",
    "zh_name": "圣文森特和格林纳丁斯U20",
    "country": "Saint-Vincent-and-the-Grenadin",
    "aliases": [
      "圣文森特和格林纳丁斯U20",
      "St. Vincent / Gren. U20"
    ]
  },
  {
    "id": 11012,
    "name": "Trinidad and Tobago U20",
    "zh_name": "特立尼达和多巴哥U20",
    "country": "Trinidad-And-Tobago",
    "aliases": [
      "特立尼达和多巴哥U20",
      "Trinidad and Tobago U20"
    ]
  },
  {
    "id": 11017,
    "name": "Algeria U20",
    "zh_name": "阿尔及利亚U20",
    "country": "Algeria",
    "aliases": [
      "阿尔及利亚U20",
      "Algeria U20"
    ]
  },
  {
    "id": 11027,
    "name": "Egypt U20",
    "zh_name": "埃及U20",
    "country": "Egypt",
    "aliases": [
      "埃及U20",
      "Egypt U20"
    ]
  },
  {
    "id": 11038,
    "name": "Mauritania U20",
    "zh_name": "毛里塔尼亚U20",
    "country": "France",
    "aliases": [
      "毛里塔尼亚U20",
      "Mauritania U20"
    ]
  },
  {
    "id": 11039,
    "name": "Morocco U20",
    "zh_name": "摩洛哥U20",
    "country": "Morocco",
    "aliases": [
      "摩洛哥U20",
      "Morocco U20"
    ]
  },
  {
    "id": 11049,
    "name": "Tunisia U20",
    "zh_name": "突尼斯U20",
    "country": "Tunisia",
    "aliases": [
      "突尼斯U20",
      "Tunisia U20"
    ]
  },
  {
    "id": 11410,
    "name": "Tokai University Kumamot",
    "zh_name": "东海大学熊本",
    "country": "Japan",
    "aliases": [
      "东海大学熊本",
      "Tokai University Kumamot"
    ]
  },
  {
    "id": 11411,
    "name": "VONDS Ichihara",
    "zh_name": "VONDS市原",
    "country": "Japan",
    "aliases": [
      "VONDS市原",
      "VONDS Ichihara"
    ]
  },
  {
    "id": 11414,
    "name": "Biwako Seikei College",
    "zh_name": "琵琶湖成蹊体育大学",
    "country": "Japan",
    "aliases": [
      "琵琶湖成蹊体育大学",
      "Biwako Seikei College"
    ]
  },
  {
    "id": 11441,
    "name": "Sapporo University",
    "zh_name": "札幌大学",
    "country": "Japan",
    "aliases": [
      "札幌大学",
      "Sapporo University"
    ]
  },
  {
    "id": 11986,
    "name": "Heaton Stannington",
    "zh_name": "希顿",
    "country": "England",
    "aliases": [
      "希顿",
      "Heaton Stannington"
    ]
  },
  {
    "id": 12563,
    "name": "Defence Force",
    "zh_name": "国防军",
    "country": "Trinidad-And-Tobago",
    "aliases": [
      "国防军",
      "Defence Force"
    ]
  },
  {
    "id": 12578,
    "name": "Enköping",
    "zh_name": "恩雪平",
    "country": "Sweden",
    "aliases": [
      "恩雪平",
      "Enköping"
    ]
  },
  {
    "id": 12767,
    "name": "FV Engers 07",
    "zh_name": "恩格斯",
    "country": "Germany",
    "aliases": [
      "恩格斯",
      "FV Engers 07"
    ]
  },
  {
    "id": 12783,
    "name": "Hemelingen",
    "zh_name": "赫梅林根",
    "country": "Germany",
    "aliases": [
      "赫梅林根",
      "Hemelingen"
    ]
  },
  {
    "id": 12788,
    "name": "Hessen Kassel",
    "zh_name": "黑森卡塞尔",
    "country": "World",
    "aliases": [
      "黑森卡塞尔",
      "Hessen Kassel"
    ]
  },
  {
    "id": 12831,
    "name": "Phönix Lübeck",
    "zh_name": "吕贝克凤凰",
    "country": "Germany",
    "aliases": [
      "吕贝克凤凰",
      "Phönix Lübeck"
    ]
  },
  {
    "id": 12835,
    "name": "Polonia Bytom",
    "zh_name": "比托姆波罗尼亚",
    "country": "World",
    "aliases": [
      "比托姆波罗尼亚",
      "Polonia Bytom"
    ]
  },
  {
    "id": 12878,
    "name": "Teutonia Ottensen",
    "zh_name": "奥滕森条顿尼亚",
    "country": "Germany",
    "aliases": [
      "奥滕森条顿尼亚",
      "Teutonia Ottensen"
    ]
  },
  {
    "id": 12897,
    "name": "Wiedenbrück",
    "zh_name": "维登布吕克",
    "country": "Germany",
    "aliases": [
      "维登布吕克",
      "Wiedenbrück"
    ]
  },
  {
    "id": 12921,
    "name": "Capital Brasilia",
    "zh_name": "巴西利亚首都",
    "country": "Brazil",
    "aliases": [
      "巴西利亚首都",
      "Capital Brasilia"
    ]
  },
  {
    "id": 12944,
    "name": "Guaporé",
    "zh_name": "瓜波雷",
    "country": "Brazil",
    "aliases": [
      "瓜波雷",
      "Guaporé"
    ]
  },
  {
    "id": 12946,
    "name": "Porto Velho",
    "zh_name": "波多韦柳",
    "country": "Brazil",
    "aliases": [
      "波多韦柳",
      "Porto Velho"
    ]
  },
  {
    "id": 13086,
    "name": "Betim",
    "zh_name": "贝廷",
    "country": "Brazil",
    "aliases": [
      "贝廷",
      "Betim"
    ]
  },
  {
    "id": 13320,
    "name": "Kasem Bundit University",
    "zh_name": "博乐大学",
    "country": "Thailand",
    "aliases": [
      "博乐大学",
      "Kasem Bundit University"
    ]
  },
  {
    "id": 13611,
    "name": "Magny Renaissance",
    "zh_name": "马尼复兴",
    "country": "France",
    "aliases": [
      "马尼复兴",
      "Magny Renaissance"
    ]
  },
  {
    "id": 13636,
    "name": "Yvetot",
    "zh_name": "伊沃托",
    "country": "France",
    "aliases": [
      "伊沃托",
      "Yvetot"
    ]
  },
  {
    "id": 13641,
    "name": "Brive",
    "zh_name": "布里夫",
    "country": "France",
    "aliases": [
      "布里夫",
      "Brive"
    ]
  },
  {
    "id": 13648,
    "name": "Ginglin Cesson",
    "zh_name": "甘格兰塞松",
    "country": "France",
    "aliases": [
      "甘格兰塞松",
      "Ginglin Cesson"
    ]
  },
  {
    "id": 13673,
    "name": "Trouville Deauville",
    "zh_name": "特鲁维尔多维尔",
    "country": "France",
    "aliases": [
      "特鲁维尔多维尔",
      "Trouville Deauville"
    ]
  },
  {
    "id": 13674,
    "name": "US Laon",
    "zh_name": "拉昂",
    "country": "France",
    "aliases": [
      "拉昂",
      "US Laon"
    ]
  },
  {
    "id": 13691,
    "name": "Koetzingue",
    "zh_name": "科青盖",
    "country": "France",
    "aliases": [
      "科青盖",
      "Koetzingue"
    ]
  },
  {
    "id": 13705,
    "name": "Onet-le-Château",
    "zh_name": "奥内堡",
    "country": "France",
    "aliases": [
      "奥内堡",
      "Onet-le-Château"
    ]
  },
  {
    "id": 13708,
    "name": "Plessis Robinson 92",
    "zh_name": "勒普莱西罗班松",
    "country": "France",
    "aliases": [
      "勒普莱西罗班松",
      "Plessis Robinson 92"
    ]
  },
  {
    "id": 13710,
    "name": "Saint-Brieuc",
    "zh_name": "圣布里厄",
    "country": "France",
    "aliases": [
      "圣布里厄",
      "Saint-Brieuc"
    ]
  },
  {
    "id": 13714,
    "name": "Tremblay",
    "zh_name": "特朗布莱",
    "country": "France",
    "aliases": [
      "特朗布莱",
      "Tremblay"
    ]
  },
  {
    "id": 13716,
    "name": "Villenave",
    "zh_name": "维勒纳夫",
    "country": "France",
    "aliases": [
      "维勒纳夫",
      "Villenave"
    ]
  },
  {
    "id": 13721,
    "name": "Camon",
    "zh_name": "卡蒙",
    "country": "France",
    "aliases": [
      "卡蒙",
      "Camon"
    ]
  },
  {
    "id": 13722,
    "name": "Cesson",
    "zh_name": "塞松",
    "country": "France",
    "aliases": [
      "塞松",
      "Cesson"
    ]
  },
  {
    "id": 13741,
    "name": "Neuville",
    "zh_name": "讷维尔",
    "country": "France",
    "aliases": [
      "讷维尔",
      "Neuville"
    ]
  },
  {
    "id": 13765,
    "name": "Castelnau le Cres",
    "zh_name": "卡斯泰尔诺勒克雷斯",
    "country": "France",
    "aliases": [
      "卡斯泰尔诺勒克雷斯",
      "Castelnau le Cres"
    ]
  },
  {
    "id": 13768,
    "name": "Domerat",
    "zh_name": "多梅拉",
    "country": "France",
    "aliases": [
      "多梅拉",
      "Domerat"
    ]
  },
  {
    "id": 13803,
    "name": "Vesoul",
    "zh_name": "沃苏勒",
    "country": "France",
    "aliases": [
      "沃苏勒",
      "Vesoul"
    ]
  },
  {
    "id": 14461,
    "name": "Morocco W",
    "zh_name": "摩洛哥女足",
    "country": "World",
    "aliases": [
      "摩洛哥女足",
      "Morocco W"
    ]
  },
  {
    "id": 14485,
    "name": "FC Gutersloh",
    "zh_name": "居特斯洛",
    "country": "Germany",
    "aliases": [
      "居特斯洛",
      "FC Gutersloh"
    ]
  },
  {
    "id": 14508,
    "name": "Meerssen",
    "zh_name": "梅森",
    "country": "Netherlands",
    "aliases": [
      "梅森",
      "Meerssen"
    ]
  },
  {
    "id": 14750,
    "name": "Pogoń Grod. Mazowiecki",
    "zh_name": "马佐夫舍波贡",
    "country": "World",
    "aliases": [
      "马佐夫舍波贡",
      "Pogoń Grod. Mazowiecki"
    ]
  },
  {
    "id": 15112,
    "name": "J3 Amilly",
    "zh_name": "阿米伊J3",
    "country": "France",
    "aliases": [
      "阿米伊J3",
      "J3 Amilly"
    ]
  },
  {
    "id": 15220,
    "name": "Fuji University",
    "zh_name": "富士大学",
    "country": "Japan",
    "aliases": [
      "富士大学",
      "Fuji University"
    ]
  },
  {
    "id": 15222,
    "name": "TIAMO Hirakata",
    "zh_name": "枚方爱恋",
    "country": "Japan",
    "aliases": [
      "枚方爱恋",
      "TIAMO Hirakata"
    ]
  },
  {
    "id": 15306,
    "name": "Ribadumia",
    "zh_name": "里瓦杜米亚",
    "country": "Spain",
    "aliases": [
      "里瓦杜米亚",
      "Ribadumia"
    ]
  },
  {
    "id": 15311,
    "name": "Cardassar",
    "zh_name": "卡尔达萨尔",
    "country": "Spain",
    "aliases": [
      "卡尔达萨尔",
      "Cardassar"
    ]
  },
  {
    "id": 15317,
    "name": "Racing Murcia",
    "zh_name": "穆尔西亚竞技",
    "country": "Spain",
    "aliases": [
      "穆尔西亚竞技",
      "Racing Murcia"
    ]
  },
  {
    "id": 15318,
    "name": "Campanario",
    "zh_name": "坎帕纳里奥",
    "country": "Spain",
    "aliases": [
      "坎帕纳里奥",
      "Campanario"
    ]
  },
  {
    "id": 15348,
    "name": "Torrent",
    "zh_name": "托伦特",
    "country": "Spain",
    "aliases": [
      "托伦特",
      "Torrent"
    ]
  },
  {
    "id": 15474,
    "name": "Guía",
    "zh_name": "吉亚",
    "country": "Spain",
    "aliases": [
      "吉亚",
      "Guía"
    ]
  },
  {
    "id": 15527,
    "name": "Rincón",
    "zh_name": "林孔",
    "country": "Spain",
    "aliases": [
      "林孔",
      "Rincón"
    ]
  },
  {
    "id": 15584,
    "name": "Zambia W",
    "zh_name": "赞比亚女足",
    "country": "World",
    "aliases": [
      "赞比亚女足",
      "Zambia W"
    ]
  },
  {
    "id": 15592,
    "name": "Samaritaine",
    "zh_name": "萨马里坦",
    "country": "France",
    "aliases": [
      "萨马里坦",
      "Samaritaine"
    ]
  },
  {
    "id": 15611,
    "name": "Tuna Luso",
    "zh_name": "图纳卢索",
    "country": "Brazil",
    "aliases": [
      "图纳卢索",
      "Tuna Luso"
    ]
  },
  {
    "id": 15617,
    "name": "Fluminense PI",
    "zh_name": "皮奥伊弗鲁米嫩塞",
    "country": "Brazil",
    "aliases": [
      "皮奥伊弗鲁米嫩塞",
      "Fluminense PI"
    ]
  },
  {
    "id": 16118,
    "name": "Greifswalder FC",
    "zh_name": "格赖夫斯瓦尔德",
    "country": "Germany",
    "aliases": [
      "格赖夫斯瓦尔德",
      "Greifswalder FC"
    ]
  },
  {
    "id": 16141,
    "name": "Universidad O&M",
    "zh_name": "O&M大学",
    "country": "Dominican-Republic",
    "aliases": [
      "O&M大学",
      "Universidad O&M"
    ]
  },
  {
    "id": 16264,
    "name": "Avia Świdnik",
    "zh_name": "斯维德尼克阿维亚",
    "country": "Poland",
    "aliases": [
      "斯维德尼克阿维亚",
      "Avia Świdnik"
    ]
  },
  {
    "id": 16291,
    "name": "Corona Braşov",
    "zh_name": "布拉索夫科罗纳",
    "country": "Romania",
    "aliases": [
      "布拉索夫科罗纳",
      "Corona Braşov"
    ]
  },
  {
    "id": 16405,
    "name": "Lambresienne",
    "zh_name": "朗布尔",
    "country": "France",
    "aliases": [
      "朗布尔",
      "Lambresienne"
    ]
  },
  {
    "id": 16415,
    "name": "St Clément Montferrier",
    "zh_name": "圣克莱芒蒙费里耶",
    "country": "France",
    "aliases": [
      "圣克莱芒蒙费里耶",
      "St Clément Montferrier"
    ]
  },
  {
    "id": 16926,
    "name": "Dominican Republic W",
    "zh_name": "多米尼加女足",
    "country": "World",
    "aliases": [
      "多米尼加女足",
      "Dominican Republic W"
    ]
  },
  {
    "id": 16987,
    "name": "Jersey Bulls",
    "zh_name": "泽西公牛",
    "country": "England",
    "aliases": [
      "泽西公牛",
      "Jersey Bulls"
    ]
  },
  {
    "id": 16992,
    "name": "North Ferriby",
    "zh_name": "北费里比",
    "country": "England",
    "aliases": [
      "北费里比",
      "North Ferriby"
    ]
  },
  {
    "id": 16993,
    "name": "Prestwich Heys",
    "zh_name": "普雷斯特维奇",
    "country": "England",
    "aliases": [
      "普雷斯特维奇",
      "Prestwich Heys"
    ]
  },
  {
    "id": 16994,
    "name": "Redcar Athletic",
    "zh_name": "雷德卡",
    "country": "England",
    "aliases": [
      "雷德卡",
      "Redcar Athletic"
    ]
  },
  {
    "id": 17121,
    "name": "Congo DR U23",
    "zh_name": "民主刚果U23",
    "country": "World",
    "aliases": [
      "民主刚果U23",
      "Congo DR U23"
    ]
  },
  {
    "id": 17438,
    "name": "Tekstilac Odžaci",
    "zh_name": "奥扎齐纺织工",
    "country": "Serbia",
    "aliases": [
      "奥扎齐纺织工",
      "Tekstilac Odžaci"
    ]
  },
  {
    "id": 17868,
    "name": "Costa Rica U23",
    "zh_name": "哥斯达黎加U23",
    "country": "World",
    "aliases": [
      "哥斯达黎加U23",
      "Costa Rica U23"
    ]
  },
  {
    "id": 17869,
    "name": "Cuba U23",
    "zh_name": "古巴U23",
    "country": "World",
    "aliases": [
      "古巴U23",
      "Cuba U23"
    ]
  },
  {
    "id": 17910,
    "name": "Mahasarakham United",
    "zh_name": "玛哈沙拉堪联",
    "country": "Thailand",
    "aliases": [
      "玛哈沙拉堪联",
      "Mahasarakham United"
    ]
  },
  {
    "id": 17914,
    "name": "Phichit United",
    "zh_name": "披集联",
    "country": "Thailand",
    "aliases": [
      "披集联",
      "Phichit United"
    ]
  },
  {
    "id": 18089,
    "name": "CFI Alicante",
    "zh_name": "阿利坎特独立",
    "country": "Spain",
    "aliases": [
      "阿利坎特独立",
      "CFI Alicante"
    ]
  },
  {
    "id": 18092,
    "name": "Huracán Melilla",
    "zh_name": "梅利利亚飓风",
    "country": "Spain",
    "aliases": [
      "梅利利亚飓风",
      "Huracán Melilla"
    ]
  },
  {
    "id": 18095,
    "name": "Laguna",
    "zh_name": "特内里费拉古纳",
    "country": "Spain",
    "aliases": [
      "特内里费拉古纳",
      "Laguna"
    ]
  },
  {
    "id": 18096,
    "name": "Mollerussa",
    "zh_name": "莫列鲁萨",
    "country": "Spain",
    "aliases": [
      "莫列鲁萨",
      "Mollerussa"
    ]
  },
  {
    "id": 18099,
    "name": "San Agustín",
    "zh_name": "圣阿古斯丁",
    "country": "Spain",
    "aliases": [
      "圣阿古斯丁",
      "San Agustín"
    ]
  },
  {
    "id": 18100,
    "name": "Unami",
    "zh_name": "乌纳米",
    "country": "Spain",
    "aliases": [
      "乌纳米",
      "Unami"
    ]
  },
  {
    "id": 18101,
    "name": "Utrillas",
    "zh_name": "乌特里利亚斯",
    "country": "Spain",
    "aliases": [
      "乌特里利亚斯",
      "Utrillas"
    ]
  },
  {
    "id": 18102,
    "name": "Victoria CF",
    "zh_name": "拉科鲁尼亚维多利亚",
    "country": "Spain",
    "aliases": [
      "拉科鲁尼亚维多利亚",
      "Victoria CF"
    ]
  },
  {
    "id": 18103,
    "name": "Villa de Fortuna",
    "zh_name": "比利亚德福图纳",
    "country": "Spain",
    "aliases": [
      "比利亚德福图纳",
      "Villa de Fortuna"
    ]
  },
  {
    "id": 18129,
    "name": "Cite 6",
    "zh_name": "卡洛讷6区",
    "country": "France",
    "aliases": [
      "卡洛讷6区",
      "Cite 6"
    ]
  },
  {
    "id": 18143,
    "name": "Montchat Lyon",
    "zh_name": "里昂蒙沙",
    "country": "France",
    "aliases": [
      "里昂蒙沙",
      "Montchat Lyon"
    ]
  },
  {
    "id": 18146,
    "name": "Raismes",
    "zh_name": "赖姆",
    "country": "France",
    "aliases": [
      "赖姆",
      "Raismes"
    ]
  },
  {
    "id": 18152,
    "name": "Salouël",
    "zh_name": "萨卢埃尔",
    "country": "France",
    "aliases": [
      "萨卢埃尔",
      "Salouël"
    ]
  },
  {
    "id": 18201,
    "name": "Knowle",
    "zh_name": "诺尔",
    "country": "England",
    "aliases": [
      "诺尔",
      "Knowle"
    ]
  },
  {
    "id": 18308,
    "name": "Manauara",
    "zh_name": "马瑙阿拉",
    "country": "Brazil",
    "aliases": [
      "马瑙阿拉",
      "Manauara"
    ]
  },
  {
    "id": 18799,
    "name": "Tirol/CEFAT",
    "zh_name": "蒂罗尔",
    "country": "Brazil",
    "aliases": [
      "蒂罗尔",
      "Tirol/CEFAT"
    ]
  },
  {
    "id": 18967,
    "name": "North Asia University",
    "zh_name": "北亚大学",
    "country": "Japan",
    "aliases": [
      "北亚大学",
      "North Asia University"
    ]
  },
  {
    "id": 19154,
    "name": "Singapore U19",
    "zh_name": "新加坡U19",
    "country": "Philippines",
    "aliases": [
      "新加坡U19",
      "Singapore U19"
    ]
  },
  {
    "id": 19624,
    "name": "Bahrain U20",
    "zh_name": "巴林U20",
    "country": "Russia",
    "aliases": [
      "巴林U20",
      "Bahrain U20"
    ]
  },
  {
    "id": 19633,
    "name": "Yemen U20",
    "zh_name": "也门U20",
    "country": "Yemen",
    "aliases": [
      "也门U20",
      "Yemen U20"
    ]
  },
  {
    "id": 19877,
    "name": "Bolton Wanderers Res.",
    "zh_name": "博尔顿预备队",
    "country": "England",
    "aliases": [
      "博尔顿预备队",
      "Bolton Wanderers Res."
    ]
  },
  {
    "id": 19914,
    "name": "Beaucouzé",
    "zh_name": "博库泽",
    "country": "France",
    "aliases": [
      "博库泽",
      "Beaucouzé"
    ]
  },
  {
    "id": 20080,
    "name": "Bristol City U21",
    "zh_name": "布城U21",
    "country": "England",
    "aliases": [
      "布城U21",
      "Bristol City U21"
    ]
  },
  {
    "id": 20082,
    "name": "Charlton Athletic U21",
    "zh_name": "查尔顿U21",
    "country": "England",
    "aliases": [
      "查尔顿U21",
      "Charlton Athletic U21"
    ]
  },
  {
    "id": 20085,
    "name": "Queens Park Rangers U21",
    "zh_name": "女王公园巡游者U21",
    "country": "England",
    "aliases": [
      "女王公园巡游者U21",
      "Queens Park Rangers U21"
    ]
  },
  {
    "id": 20092,
    "name": "Coventry City U21",
    "zh_name": "考文垂U21",
    "country": "England",
    "aliases": [
      "考文垂U21",
      "Coventry City U21"
    ]
  },
  {
    "id": 20366,
    "name": "Rockspur",
    "zh_name": "洛克斯珀",
    "country": "Wales",
    "aliases": [
      "洛克斯珀",
      "Rockspur"
    ]
  },
  {
    "id": 20440,
    "name": "Atlético Lugones",
    "zh_name": "卢戈内斯竞技",
    "country": "Spain",
    "aliases": [
      "卢戈内斯竞技",
      "Atlético Lugones"
    ]
  },
  {
    "id": 20449,
    "name": "Turégano",
    "zh_name": "图雷加诺",
    "country": "Spain",
    "aliases": [
      "图雷加诺",
      "Turégano"
    ]
  },
  {
    "id": 20450,
    "name": "Universitario FC",
    "zh_name": "大学生FC",
    "country": "Spain",
    "aliases": [
      "大学生FC",
      "Universitario FC"
    ]
  },
  {
    "id": 20562,
    "name": "Tunisia U23",
    "zh_name": "突尼斯U23",
    "country": "Tunisia",
    "aliases": [
      "突尼斯U23",
      "Tunisia U23"
    ]
  },
  {
    "id": 20563,
    "name": "Zambia U23",
    "zh_name": "赞比亚U23",
    "country": "Zambia",
    "aliases": [
      "赞比亚U23",
      "Zambia U23"
    ]
  },
  {
    "id": 20575,
    "name": "Liancourt Clermont",
    "zh_name": "利扬库尔",
    "country": "France",
    "aliases": [
      "利扬库尔",
      "Liancourt Clermont"
    ]
  },
  {
    "id": 20600,
    "name": "Diables Noirs",
    "zh_name": "黑魔",
    "country": "France",
    "aliases": [
      "黑魔",
      "Diables Noirs"
    ]
  },
  {
    "id": 20611,
    "name": "Redcar Town",
    "zh_name": "雷德卡城",
    "country": "England",
    "aliases": [
      "雷德卡城",
      "Redcar Town"
    ]
  },
  {
    "id": 20781,
    "name": "Maguary PE",
    "zh_name": "马瓜里",
    "country": "Brazil",
    "aliases": [
      "马瓜里",
      "Maguary PE"
    ]
  },
  {
    "id": 20881,
    "name": "Vancouver FC",
    "zh_name": "温哥华FC",
    "country": "Canada",
    "aliases": [
      "温哥华FC",
      "Vancouver FC"
    ]
  },
  {
    "id": 21310,
    "name": "Dragon",
    "zh_name": "龙队",
    "country": "Tahiti",
    "aliases": [
      "龙队",
      "Dragon"
    ]
  },
  {
    "id": 21463,
    "name": "Bulgaria U18",
    "zh_name": "保加利亚U18",
    "country": "Bulgaria",
    "aliases": [
      "保加利亚U18",
      "Bulgaria U18"
    ]
  },
  {
    "id": 21481,
    "name": "Wales U18",
    "zh_name": "威尔士U18",
    "country": "Wales",
    "aliases": [
      "威尔士U18",
      "Wales U18"
    ]
  },
  {
    "id": 21705,
    "name": "Harleston Town",
    "zh_name": "哈勒斯顿",
    "country": "England",
    "aliases": [
      "哈勒斯顿",
      "Harleston Town"
    ]
  },
  {
    "id": 21993,
    "name": "Aliağa FAŞ",
    "zh_name": "阿利亚加",
    "country": "Turkey",
    "aliases": [
      "阿利亚加",
      "Aliağa FAŞ"
    ]
  },
  {
    "id": 22009,
    "name": "Adana 01 FK",
    "zh_name": "阿达纳01",
    "country": "Turkey",
    "aliases": [
      "阿达纳01",
      "Adana 01 FK"
    ]
  },
  {
    "id": 22010,
    "name": "Sebat Gençlikspor",
    "zh_name": "塞巴特青年",
    "country": "Turkey",
    "aliases": [
      "塞巴特青年",
      "Sebat Gençlikspor"
    ]
  },
  {
    "id": 22038,
    "name": "Neuilly sur Marne",
    "zh_name": "马恩河畔讷伊",
    "country": "France",
    "aliases": [
      "马恩河畔讷伊",
      "Neuilly sur Marne"
    ]
  },
  {
    "id": 22213,
    "name": "WSPG Wels",
    "zh_name": "韦尔斯",
    "country": "Austria",
    "aliases": [
      "韦尔斯",
      "WSPG Wels"
    ]
  },
  {
    "id": 22419,
    "name": "Monaco U21",
    "zh_name": "摩纳哥U21",
    "country": "World",
    "aliases": [
      "摩纳哥U21",
      "Monaco U21"
    ]
  },
  {
    "id": 22422,
    "name": "Valencia U21",
    "zh_name": "巴伦西亚U21",
    "country": "World",
    "aliases": [
      "巴伦西亚U21",
      "Valencia U21"
    ]
  },
  {
    "id": 22425,
    "name": "Belgium U18",
    "zh_name": "比利时U18",
    "country": "Belgium",
    "aliases": [
      "比利时U18",
      "Belgium U18"
    ]
  },
  {
    "id": 22489,
    "name": "UCV Moquegua",
    "zh_name": "莫克瓜UCV",
    "country": "Peru",
    "aliases": [
      "莫克瓜UCV",
      "UCV Moquegua"
    ]
  },
  {
    "id": 22566,
    "name": "Boiro",
    "zh_name": "博伊罗",
    "country": "Spain",
    "aliases": [
      "博伊罗",
      "Boiro"
    ]
  },
  {
    "id": 22567,
    "name": "Deportivo Murcia",
    "zh_name": "穆尔西亚体育",
    "country": "Spain",
    "aliases": [
      "穆尔西亚体育",
      "Deportivo Murcia"
    ]
  },
  {
    "id": 22568,
    "name": "Hernán Cortés",
    "zh_name": "埃尔南科尔特斯",
    "country": "Spain",
    "aliases": [
      "埃尔南科尔特斯",
      "Hernán Cortés"
    ]
  },
  {
    "id": 22569,
    "name": "Mijas Las Lagunas",
    "zh_name": "米哈斯拉古纳斯",
    "country": "Spain",
    "aliases": [
      "米哈斯拉古纳斯",
      "Mijas Las Lagunas"
    ]
  },
  {
    "id": 22571,
    "name": "Quintanar",
    "zh_name": "CD金塔纳尔",
    "country": "Spain",
    "aliases": [
      "CD金塔纳尔",
      "Quintanar"
    ]
  },
  {
    "id": 22572,
    "name": "Rubí",
    "zh_name": "鲁比",
    "country": "Spain",
    "aliases": [
      "鲁比",
      "Rubí"
    ]
  },
  {
    "id": 22574,
    "name": "Tardienta",
    "zh_name": "塔尔迪恩塔",
    "country": "Spain",
    "aliases": [
      "塔尔迪恩塔",
      "Tardienta"
    ]
  },
  {
    "id": 22592,
    "name": "South Korea U18",
    "zh_name": "韩国U18",
    "country": "South-Korea",
    "aliases": [
      "韩国U18",
      "South Korea U18"
    ]
  },
  {
    "id": 22728,
    "name": "Blériot-Plage",
    "zh_name": "布莱里奥海滩",
    "country": "France",
    "aliases": [
      "布莱里奥海滩",
      "Blériot-Plage"
    ]
  },
  {
    "id": 22730,
    "name": "Chaponnay-Marennes",
    "zh_name": "沙波奈马雷讷",
    "country": "France",
    "aliases": [
      "沙波奈马雷讷",
      "Chaponnay-Marennes"
    ]
  },
  {
    "id": 22732,
    "name": "Coulaines",
    "zh_name": "库莱讷",
    "country": "France",
    "aliases": [
      "库莱讷",
      "Coulaines"
    ]
  },
  {
    "id": 22735,
    "name": "France Aizenay",
    "zh_name": "艾泽奈",
    "country": "France",
    "aliases": [
      "艾泽奈",
      "France Aizenay"
    ]
  },
  {
    "id": 22738,
    "name": "JS Douvres",
    "zh_name": "杜夫尔",
    "country": "France",
    "aliases": [
      "杜夫尔",
      "JS Douvres"
    ]
  },
  {
    "id": 22753,
    "name": "Étoile Maritime",
    "zh_name": "海星",
    "country": "France",
    "aliases": [
      "海星",
      "Étoile Maritime"
    ]
  },
  {
    "id": 22757,
    "name": "Stade Mayennais",
    "zh_name": "马耶讷体育",
    "country": "France",
    "aliases": [
      "马耶讷体育",
      "Stade Mayennais"
    ]
  },
  {
    "id": 22822,
    "name": "Penedense",
    "zh_name": "佩内登塞",
    "country": "Brazil",
    "aliases": [
      "佩内登塞",
      "Penedense"
    ]
  },
  {
    "id": 22825,
    "name": "Primavera MG",
    "zh_name": "普里马韦拉MG",
    "country": "Brazil",
    "aliases": [
      "普里马韦拉MG",
      "Primavera MG"
    ]
  },
  {
    "id": 23258,
    "name": "Germany U18",
    "zh_name": "德国U18",
    "country": "Germany",
    "aliases": [
      "德国U18",
      "Germany U18"
    ]
  },
  {
    "id": 23540,
    "name": "Korea Republic U21",
    "zh_name": "韩国U21",
    "country": "World",
    "aliases": [
      "韩国U21",
      "Korea Republic U21"
    ]
  },
  {
    "id": 23662,
    "name": "J-Lease FC",
    "zh_name": "J租赁",
    "country": "Japan",
    "aliases": [
      "J租赁",
      "J-Lease FC"
    ]
  },
  {
    "id": 23663,
    "name": "Konan University",
    "zh_name": "甲南大学",
    "country": "Japan",
    "aliases": [
      "甲南大学",
      "Konan University"
    ]
  },
  {
    "id": 24059,
    "name": "Solomon Islands U19",
    "zh_name": "所罗门群岛U19",
    "country": "Solomon-Islands",
    "aliases": [
      "所罗门群岛U19",
      "Solomon Islands U19"
    ]
  },
  {
    "id": 24346,
    "name": "Portishead Town",
    "zh_name": "波蒂斯希德",
    "country": "England",
    "aliases": [
      "波蒂斯希德",
      "Portishead Town"
    ]
  },
  {
    "id": 24371,
    "name": "Minerul Lupeni",
    "zh_name": "卢佩尼矿工",
    "country": "Romania",
    "aliases": [
      "卢佩尼矿工",
      "Minerul Lupeni"
    ]
  },
  {
    "id": 25030,
    "name": "Astur",
    "zh_name": "阿斯图尔",
    "country": "Spain",
    "aliases": [
      "阿斯图尔",
      "Astur"
    ]
  },
  {
    "id": 25032,
    "name": "Gévora",
    "zh_name": "赫沃拉",
    "country": "Spain",
    "aliases": [
      "赫沃拉",
      "Gévora"
    ]
  },
  {
    "id": 25034,
    "name": "Ontiñena",
    "zh_name": "翁蒂涅纳",
    "country": "Spain",
    "aliases": [
      "翁蒂涅纳",
      "Ontiñena"
    ]
  },
  {
    "id": 25035,
    "name": "Parla Escuela",
    "zh_name": "帕尔拉学校",
    "country": "Spain",
    "aliases": [
      "帕尔拉学校",
      "Parla Escuela"
    ]
  },
  {
    "id": 25038,
    "name": "San Tirso",
    "zh_name": "圣蒂尔索",
    "country": "Spain",
    "aliases": [
      "圣蒂尔索",
      "San Tirso"
    ]
  },
  {
    "id": 25041,
    "name": "Vic",
    "zh_name": "比克",
    "country": "Spain",
    "aliases": [
      "比克",
      "Vic"
    ]
  },
  {
    "id": 25042,
    "name": "Villamuriel",
    "zh_name": "比利亚穆列尔",
    "country": "Spain",
    "aliases": [
      "比利亚穆列尔",
      "Villamuriel"
    ]
  },
  {
    "id": 25097,
    "name": "India U20",
    "zh_name": "印度U20",
    "country": "World",
    "aliases": [
      "印度U20",
      "India U20"
    ]
  },
  {
    "id": 25102,
    "name": "Maldives U20",
    "zh_name": "马尔代夫U20",
    "country": "Maldives",
    "aliases": [
      "马尔代夫U20",
      "Maldives U20"
    ]
  },
  {
    "id": 25108,
    "name": "Singapore U20",
    "zh_name": "新加坡U20",
    "country": "Singapore",
    "aliases": [
      "新加坡U20",
      "Singapore U20"
    ]
  },
  {
    "id": 25280,
    "name": "Russia U18",
    "zh_name": "俄罗斯U18",
    "country": "Russia",
    "aliases": [
      "俄罗斯U18",
      "Russia U18"
    ]
  },
  {
    "id": 25326,
    "name": "Beaumont Saint-Cyr",
    "zh_name": "博蒙圣西尔",
    "country": "France",
    "aliases": [
      "博蒙圣西尔",
      "Beaumont Saint-Cyr"
    ]
  },
  {
    "id": 25328,
    "name": "Bolbec",
    "zh_name": "博尔贝克",
    "country": "France",
    "aliases": [
      "博尔贝克",
      "Bolbec"
    ]
  },
  {
    "id": 25329,
    "name": "Calais Beau-Marais",
    "zh_name": "加来博马莱",
    "country": "France",
    "aliases": [
      "加来博马莱",
      "Calais Beau-Marais"
    ]
  },
  {
    "id": 25331,
    "name": "Couzeix-Chaptelat",
    "zh_name": "库泽",
    "country": "France",
    "aliases": [
      "库泽",
      "Couzeix-Chaptelat"
    ]
  },
  {
    "id": 25343,
    "name": "Monnaie",
    "zh_name": "莫奈",
    "country": "France",
    "aliases": [
      "莫奈",
      "Monnaie"
    ]
  },
  {
    "id": 25346,
    "name": "Noyelles sous Lens",
    "zh_name": "努瓦耶勒",
    "country": "France",
    "aliases": [
      "努瓦耶勒",
      "Noyelles sous Lens"
    ]
  },
  {
    "id": 25355,
    "name": "Valence FC",
    "zh_name": "瓦朗斯FC",
    "country": "France",
    "aliases": [
      "瓦朗斯FC",
      "Valence FC"
    ]
  },
  {
    "id": 25358,
    "name": "Grau-du-Roi",
    "zh_name": "格罗迪鲁瓦",
    "country": "France",
    "aliases": [
      "格罗迪鲁瓦",
      "Grau-du-Roi"
    ]
  },
  {
    "id": 25719,
    "name": "Gijang United",
    "zh_name": "机张联",
    "country": "South-Korea",
    "aliases": [
      "机张联",
      "Gijang United"
    ]
  },
  {
    "id": 26057,
    "name": "Basara Hyogo",
    "zh_name": "巴萨拉兵库",
    "country": "Japan",
    "aliases": [
      "巴萨拉兵库",
      "Basara Hyogo"
    ]
  },
  {
    "id": 26079,
    "name": "Bhutan U23",
    "zh_name": "不丹U23",
    "country": "Bhutan",
    "aliases": [
      "不丹U23",
      "Bhutan U23"
    ]
  },
  {
    "id": 26352,
    "name": "Damansara",
    "zh_name": "马大白沙罗联",
    "country": "Malaysia",
    "aliases": [
      "马大白沙罗联",
      "Damansara"
    ]
  },
  {
    "id": 26528,
    "name": "'t Zand",
    "zh_name": "蒂尔堡特赞德",
    "country": "Netherlands",
    "aliases": [
      "蒂尔堡特赞德",
      "'t Zand"
    ]
  },
  {
    "id": 26531,
    "name": "Uzbekistan U19",
    "zh_name": "乌兹别克斯坦U19",
    "country": "Uzbekistan",
    "aliases": [
      "乌兹别克斯坦U19",
      "Uzbekistan U19"
    ]
  },
  {
    "id": 26593,
    "name": "Juventus U21",
    "zh_name": "尤文图斯U21",
    "country": "World",
    "aliases": [
      "尤文图斯U21",
      "Juventus U21"
    ]
  },
  {
    "id": 26728,
    "name": "Betis Valladolid",
    "zh_name": "巴利亚多利德贝蒂斯",
    "country": "Spain",
    "aliases": [
      "巴利亚多利德贝蒂斯",
      "Betis Valladolid"
    ]
  },
  {
    "id": 26737,
    "name": "Sporting Ceuta",
    "zh_name": "休达体育",
    "country": "Spain",
    "aliases": [
      "休达体育",
      "Sporting Ceuta"
    ]
  },
  {
    "id": 27015,
    "name": "Abbeville",
    "zh_name": "阿布维尔",
    "country": "France",
    "aliases": [
      "阿布维尔",
      "Abbeville"
    ]
  },
  {
    "id": 27016,
    "name": "Atlas Paillade",
    "zh_name": "阿特拉斯",
    "country": "France",
    "aliases": [
      "阿特拉斯",
      "Atlas Paillade"
    ]
  },
  {
    "id": 27019,
    "name": "Bogny",
    "zh_name": "博尼",
    "country": "France",
    "aliases": [
      "博尼",
      "Bogny"
    ]
  },
  {
    "id": 27023,
    "name": "Ecotay Moingt",
    "zh_name": "埃科泰",
    "country": "France",
    "aliases": [
      "埃科泰",
      "Ecotay Moingt"
    ]
  },
  {
    "id": 27049,
    "name": "Villeneuve-la-Garenne",
    "zh_name": "新城",
    "country": "France",
    "aliases": [
      "新城",
      "Villeneuve-la-Garenne"
    ]
  },
  {
    "id": 27060,
    "name": "Ireland U18",
    "zh_name": "爱尔兰U18",
    "country": "Ireland",
    "aliases": [
      "爱尔兰U18",
      "Ireland U18"
    ]
  },
  {
    "id": 27062,
    "name": "Luxembourg U18",
    "zh_name": "卢森堡U18",
    "country": "Luxembourg",
    "aliases": [
      "卢森堡U18",
      "Luxembourg U18"
    ]
  },
  {
    "id": 27070,
    "name": "Saudi Arabia U18",
    "zh_name": "沙特阿拉伯U18",
    "country": "Saudi-Arabia",
    "aliases": [
      "沙特阿拉伯U18",
      "Saudi Arabia U18"
    ]
  },
  {
    "id": 27082,
    "name": "Belgium U23 W",
    "zh_name": "比利时女足U23",
    "country": "World",
    "aliases": [
      "比利时女足U23",
      "Belgium U23 W"
    ]
  },
  {
    "id": 27100,
    "name": "England U23 W",
    "zh_name": "英格兰女足U23",
    "country": "World",
    "aliases": [
      "英格兰女足U23",
      "England U23 W"
    ]
  },
  {
    "id": 27235,
    "name": "Espoir Ste Luce",
    "zh_name": "圣吕斯",
    "country": "Martinique",
    "aliases": [
      "圣吕斯",
      "Espoir Ste Luce"
    ]
  },
  {
    "id": 27383,
    "name": "Vanuatu United",
    "zh_name": "瓦努阿图联",
    "country": "World",
    "aliases": [
      "瓦努阿图联",
      "Vanuatu United"
    ]
  },
  {
    "id": 27552,
    "name": "Iraq U19",
    "zh_name": "伊拉克U19",
    "country": "Iraq",
    "aliases": [
      "伊拉克U19",
      "Iraq U19"
    ]
  },
  {
    "id": 28174,
    "name": "Frisia",
    "zh_name": "吕伐登弗里西亚",
    "country": "Netherlands",
    "aliases": [
      "吕伐登弗里西亚",
      "Frisia"
    ]
  },
  {
    "id": 28176,
    "name": "Groesbeek",
    "zh_name": "赫鲁斯贝克",
    "country": "Netherlands",
    "aliases": [
      "赫鲁斯贝克",
      "Groesbeek"
    ]
  },
  {
    "id": 28189,
    "name": "Senshu University",
    "zh_name": "专修大学",
    "country": "Japan",
    "aliases": [
      "专修大学",
      "Senshu University"
    ]
  },
  {
    "id": 28346,
    "name": "Snodland",
    "zh_name": "斯诺德兰",
    "country": "England",
    "aliases": [
      "斯诺德兰",
      "Snodland"
    ]
  },
  {
    "id": 28414,
    "name": "Talayuela",
    "zh_name": "塔拉尤埃拉",
    "country": "Spain",
    "aliases": [
      "塔拉尤埃拉",
      "Talayuela"
    ]
  },
  {
    "id": 28423,
    "name": "CD San Jose",
    "zh_name": "索里亚圣何塞",
    "country": "Spain",
    "aliases": [
      "索里亚圣何塞",
      "CD San Jose"
    ]
  },
  {
    "id": 28468,
    "name": "Llangennech",
    "zh_name": "兰根内赫",
    "country": "Wales",
    "aliases": [
      "兰根内赫",
      "Llangennech"
    ]
  },
  {
    "id": 28628,
    "name": "Kellermann",
    "zh_name": "圣迪耶凯勒曼",
    "country": "France",
    "aliases": [
      "圣迪耶凯勒曼",
      "Kellermann"
    ]
  },
  {
    "id": 28631,
    "name": "US Vermelles",
    "zh_name": "韦尔梅勒",
    "country": "France",
    "aliases": [
      "韦尔梅勒",
      "US Vermelles"
    ]
  },
  {
    "id": 28637,
    "name": "Sottevillais",
    "zh_name": "索特维尔",
    "country": "France",
    "aliases": [
      "索特维尔",
      "Sottevillais"
    ]
  },
  {
    "id": 28638,
    "name": "Massay",
    "zh_name": "谢尔马赛",
    "country": "France",
    "aliases": [
      "谢尔马赛",
      "Massay"
    ]
  },
  {
    "id": 28641,
    "name": "Puissalicon",
    "zh_name": "皮伊萨利孔",
    "country": "France",
    "aliases": [
      "皮伊萨利孔",
      "Puissalicon"
    ]
  },
  {
    "id": 28643,
    "name": "RC Chambery",
    "zh_name": "尚贝里RC",
    "country": "France",
    "aliases": [
      "尚贝里RC",
      "RC Chambery"
    ]
  },
  {
    "id": 28645,
    "name": "Talange",
    "zh_name": "塔朗日",
    "country": "France",
    "aliases": [
      "塔朗日",
      "Talange"
    ]
  },
  {
    "id": 138,
    "name": "Guarani Campinas",
    "zh_name": "瓜拉尼",
    "country": "Brazil",
    "aliases": [
      "瓜拉尼",
      "Guarani Campinas"
    ]
  },
  {
    "id": 150,
    "name": "CSA",
    "zh_name": "阿拉戈亚诺体育",
    "country": "Brazil",
    "aliases": [
      "阿拉戈亚诺体育",
      "CSA"
    ]
  },
  {
    "id": 246,
    "name": "SC Braga B",
    "zh_name": "布拉加B队",
    "country": "World",
    "aliases": [
      "布拉加B队",
      "SC Braga B"
    ]
  },
  {
    "id": 322,
    "name": "Ranheim",
    "zh_name": "兰黑姆",
    "country": "Norway",
    "aliases": [
      "兰黑姆",
      "Ranheim"
    ]
  },
  {
    "id": 335,
    "name": "Miedz Legnica",
    "zh_name": "莱格尼察",
    "country": "World",
    "aliases": [
      "莱格尼察",
      "Miedz Legnica"
    ]
  },
  {
    "id": 342,
    "name": "Zaglebie Sosnowiec",
    "zh_name": "索斯诺维茨",
    "country": "World",
    "aliases": [
      "索斯诺维茨",
      "Zaglebie Sosnowiec"
    ]
  },
  {
    "id": 351,
    "name": "Aberystwyth Town",
    "zh_name": "阿伯里斯特威斯",
    "country": "Wales",
    "aliases": [
      "阿伯里斯特威斯",
      "Aberystwyth Town"
    ]
  },
  {
    "id": 526,
    "name": "PRO Vercelli",
    "zh_name": "普罗韦尔切利",
    "country": "World",
    "aliases": [
      "普罗韦尔切利",
      "PRO Vercelli"
    ]
  },
  {
    "id": 753,
    "name": "Santa Cruz",
    "zh_name": "圣克鲁斯",
    "country": "Brazil",
    "aliases": [
      "圣克鲁斯",
      "Santa Cruz"
    ]
  },
  {
    "id": 765,
    "name": "AFC Eskilstuna",
    "zh_name": "埃斯基尔斯蒂纳",
    "country": "World",
    "aliases": [
      "埃斯基尔斯蒂纳",
      "AFC Eskilstuna"
    ]
  },
  {
    "id": 803,
    "name": "Trapani",
    "zh_name": "特拉帕尼",
    "country": "Italy",
    "aliases": [
      "特拉帕尼",
      "Trapani"
    ]
  },
  {
    "id": 807,
    "name": "Olhanense",
    "zh_name": "奥良人",
    "country": "Portugal",
    "aliases": [
      "奥良人",
      "Olhanense"
    ]
  },
  {
    "id": 872,
    "name": "Piacenza",
    "zh_name": "皮亚琴察",
    "country": "Italy",
    "aliases": [
      "皮亚琴察",
      "Piacenza"
    ]
  },
  {
    "id": 873,
    "name": "Virtus Francavilla",
    "zh_name": "维图斯弗朗卡维拉",
    "country": "Italy",
    "aliases": [
      "维图斯弗朗卡维拉",
      "Virtus Francavilla"
    ]
  },
  {
    "id": 874,
    "name": "Trastevere",
    "zh_name": "特拉斯泰韦雷",
    "country": "Italy",
    "aliases": [
      "特拉斯泰韦雷",
      "Trastevere"
    ]
  },
  {
    "id": 1001,
    "name": "Kayserispor",
    "zh_name": "开塞利体育",
    "country": "Turkey",
    "aliases": [
      "开塞利体育",
      "Kayserispor"
    ]
  },
  {
    "id": 1010,
    "name": "Ankaragücü",
    "zh_name": "安卡拉力量",
    "country": "Turkey",
    "aliases": [
      "安卡拉力量",
      "Ankaragücü"
    ]
  },
  {
    "id": 1027,
    "name": "SKN ST. Polten",
    "zh_name": "圣普尔顿",
    "country": "Austria",
    "aliases": [
      "圣普尔顿",
      "SKN ST. Polten"
    ]
  },
  {
    "id": 1077,
    "name": "Arsenal Tula",
    "zh_name": "图拉兵工厂",
    "country": "World",
    "aliases": [
      "图拉兵工厂",
      "Arsenal Tula"
    ]
  },
  {
    "id": 1088,
    "name": "Dinamo Moscow",
    "zh_name": "莫斯科迪纳摩",
    "country": "World",
    "aliases": [
      "莫斯科迪纳摩",
      "Dinamo Moscow"
    ]
  },
  {
    "id": 1133,
    "name": "Jaguares",
    "zh_name": "科尔多瓦美洲虎",
    "country": "Colombia",
    "aliases": [
      "科尔多瓦美洲虎",
      "Jaguares"
    ]
  },
  {
    "id": 1181,
    "name": "General Caballero",
    "zh_name": "卡巴列罗将军",
    "country": "World",
    "aliases": [
      "卡巴列罗将军",
      "General Caballero"
    ]
  },
  {
    "id": 1194,
    "name": "Cianorte",
    "zh_name": "西亚诺特",
    "country": "Brazil",
    "aliases": [
      "西亚诺特",
      "Cianorte"
    ]
  },
  {
    "id": 1199,
    "name": "Novo Hamburgo",
    "zh_name": "新汉堡",
    "country": "Brazil",
    "aliases": [
      "新汉堡",
      "Novo Hamburgo"
    ]
  },
  {
    "id": 1203,
    "name": "Altos",
    "zh_name": "阿尔托斯",
    "country": "Brazil",
    "aliases": [
      "阿尔托斯",
      "Altos"
    ]
  },
  {
    "id": 1224,
    "name": "Juazeirense",
    "zh_name": "茹阿泽伦塞",
    "country": "Brazil",
    "aliases": [
      "茹阿泽伦塞",
      "Juazeirense"
    ]
  },
  {
    "id": 1266,
    "name": "Ajax Amateurs",
    "zh_name": "阿贾克斯业余队",
    "country": "Netherlands",
    "aliases": [
      "阿贾克斯业余队",
      "Ajax Amateurs"
    ]
  },
  {
    "id": 1290,
    "name": "Huizen",
    "zh_name": "惠曾",
    "country": "Netherlands",
    "aliases": [
      "惠曾",
      "Huizen"
    ]
  },
  {
    "id": 1296,
    "name": "Marignane",
    "zh_name": "马里尼亚纳",
    "country": "France",
    "aliases": [
      "马里尼亚纳",
      "Marignane"
    ]
  },
  {
    "id": 1311,
    "name": "Belfort",
    "zh_name": "贝尔福",
    "country": "France",
    "aliases": [
      "贝尔福",
      "Belfort"
    ]
  },
  {
    "id": 1327,
    "name": "VfR Aalen",
    "zh_name": "阿伦",
    "country": "Germany",
    "aliases": [
      "阿伦",
      "VfR Aalen"
    ]
  },
  {
    "id": 1328,
    "name": "Chemnitzer FC",
    "zh_name": "开姆尼茨",
    "country": "Germany",
    "aliases": [
      "开姆尼茨",
      "Chemnitzer FC"
    ]
  },
  {
    "id": 1396,
    "name": "SC Wiener Neustadt",
    "zh_name": "维也纳新城",
    "country": "World",
    "aliases": [
      "维也纳新城",
      "SC Wiener Neustadt"
    ]
  },
  {
    "id": 1401,
    "name": "SV Kapfenberg",
    "zh_name": "卡芬堡",
    "country": "Austria",
    "aliases": [
      "卡芬堡",
      "SV Kapfenberg"
    ]
  },
  {
    "id": 1410,
    "name": "Nesebar",
    "zh_name": "内塞伯尔",
    "country": "Bulgaria",
    "aliases": [
      "内塞伯尔",
      "Nesebar"
    ]
  },
  {
    "id": 1418,
    "name": "Spartak Pleven",
    "zh_name": "普列文斯巴达",
    "country": "Bulgaria",
    "aliases": [
      "普列文斯巴达",
      "Spartak Pleven"
    ]
  },
  {
    "id": 1420,
    "name": "Lokomotiv G. Oryahovitsa",
    "zh_name": "戈尔纳火车头",
    "country": "Bulgaria",
    "aliases": [
      "戈尔纳火车头",
      "Lokomotiv G. Oryahovitsa"
    ]
  },
  {
    "id": 1427,
    "name": "Dobrudzha",
    "zh_name": "多布鲁贾",
    "country": "Bulgaria",
    "aliases": [
      "多布鲁贾",
      "Dobrudzha"
    ]
  },
  {
    "id": 1452,
    "name": "Cooma Tigers FC",
    "zh_name": "库马老虎",
    "country": "Australia",
    "aliases": [
      "库马老虎",
      "Cooma Tigers FC"
    ]
  },
  {
    "id": 1465,
    "name": "Union Magdalena",
    "zh_name": "马格达莱纳联",
    "country": "Colombia",
    "aliases": [
      "马格达莱纳联",
      "Union Magdalena"
    ]
  },
  {
    "id": 1591,
    "name": "Pontedera",
    "zh_name": "蓬泰代拉",
    "country": "Italy",
    "aliases": [
      "蓬泰代拉",
      "Pontedera"
    ]
  },
  {
    "id": 1626,
    "name": "FC Astoria Walldorf",
    "zh_name": "瓦尔多夫",
    "country": "Germany",
    "aliases": [
      "瓦尔多夫",
      "FC Astoria Walldorf"
    ]
  },
  {
    "id": 1627,
    "name": "Eintracht Trier",
    "zh_name": "特里尔",
    "country": "Germany",
    "aliases": [
      "特里尔",
      "Eintracht Trier"
    ]
  },
  {
    "id": 1629,
    "name": "SG Wattenscheid 09",
    "zh_name": "瓦滕沙伊德",
    "country": "World",
    "aliases": [
      "瓦滕沙伊德",
      "SG Wattenscheid 09"
    ]
  },
  {
    "id": 1642,
    "name": "FC Rielasingen-Arlen",
    "zh_name": "里拉辛根阿尔伦",
    "country": "Germany",
    "aliases": [
      "里拉辛根阿尔伦",
      "FC Rielasingen-Arlen"
    ]
  },
  {
    "id": 1645,
    "name": "Lüneburger SK Hansa",
    "zh_name": "吕讷堡汉萨",
    "country": "Germany",
    "aliases": [
      "吕讷堡汉萨",
      "Lüneburger SK Hansa"
    ]
  },
  {
    "id": 1648,
    "name": "TuS Koblenz",
    "zh_name": "科布伦茨",
    "country": "Germany",
    "aliases": [
      "科布伦茨",
      "TuS Koblenz"
    ]
  },
  {
    "id": 1649,
    "name": "Weiche Flensburg",
    "zh_name": "弗伦斯堡魏歇",
    "country": "Germany",
    "aliases": [
      "弗伦斯堡魏歇",
      "Weiche Flensburg"
    ]
  },
  {
    "id": 1656,
    "name": "TSV Steinbach",
    "zh_name": "施泰因巴赫",
    "country": "Germany",
    "aliases": [
      "施泰因巴赫",
      "TSV Steinbach"
    ]
  },
  {
    "id": 1658,
    "name": "Rot-weiss Oberhausen",
    "zh_name": "红白奥伯豪森",
    "country": "World",
    "aliases": [
      "红白奥伯豪森",
      "Rot-weiss Oberhausen"
    ]
  },
  {
    "id": 1689,
    "name": "Lumezzane",
    "zh_name": "卢梅扎内",
    "country": "World",
    "aliases": [
      "卢梅扎内",
      "Lumezzane"
    ]
  },
  {
    "id": 1705,
    "name": "Ravenna",
    "zh_name": "拉韦纳",
    "country": "Italy",
    "aliases": [
      "拉韦纳",
      "Ravenna"
    ]
  },
  {
    "id": 1707,
    "name": "Virtus Verona",
    "zh_name": "维图斯维罗纳",
    "country": "World",
    "aliases": [
      "维图斯维罗纳",
      "Virtus Verona"
    ]
  },
  {
    "id": 1708,
    "name": "Vis Pesaro",
    "zh_name": "维斯佩萨罗",
    "country": "World",
    "aliases": [
      "维斯佩萨罗",
      "Vis Pesaro"
    ]
  },
  {
    "id": 1709,
    "name": "Rimini",
    "zh_name": "里米尼",
    "country": "Italy",
    "aliases": [
      "里米尼",
      "Rimini"
    ]
  },
  {
    "id": 1717,
    "name": "Canada W",
    "zh_name": "加拿大女足",
    "country": "World",
    "aliases": [
      "加拿大女足",
      "Canada W"
    ]
  },
  {
    "id": 1779,
    "name": "Denmark W",
    "zh_name": "丹麦女足",
    "country": "World",
    "aliases": [
      "丹麦女足",
      "Denmark W"
    ]
  },
  {
    "id": 2032,
    "name": "Union Titus Petange",
    "zh_name": "蒂图斯佩唐日",
    "country": "World",
    "aliases": [
      "蒂图斯佩唐日",
      "Union Titus Petange"
    ]
  },
  {
    "id": 2067,
    "name": "Roskilde",
    "zh_name": "罗斯基勒",
    "country": "Denmark",
    "aliases": [
      "罗斯基勒",
      "Roskilde"
    ]
  },
  {
    "id": 2135,
    "name": "Resistencia",
    "zh_name": "雷西斯滕西亚",
    "country": "Paraguay",
    "aliases": [
      "雷西斯滕西亚",
      "Resistencia"
    ]
  },
  {
    "id": 2168,
    "name": "Angelholms FF",
    "zh_name": "恩厄尔霍尔姆",
    "country": "Sweden",
    "aliases": [
      "恩厄尔霍尔姆",
      "Angelholms FF"
    ]
  },
  {
    "id": 2175,
    "name": "IK brage",
    "zh_name": "布拉格IK",
    "country": "World",
    "aliases": [
      "布拉格IK",
      "IK brage"
    ]
  },
  {
    "id": 2204,
    "name": "AO Itabaiana",
    "zh_name": "伊塔巴亚纳",
    "country": "Brazil",
    "aliases": [
      "伊塔巴亚纳",
      "AO Itabaiana"
    ]
  },
  {
    "id": 2207,
    "name": "Bragantino PA",
    "zh_name": "布拉甘蒂诺PA",
    "country": "Brazil",
    "aliases": [
      "布拉甘蒂诺PA",
      "Bragantino PA"
    ]
  },
  {
    "id": 2213,
    "name": "Imperatriz",
    "zh_name": "因佩拉特里斯",
    "country": "Brazil",
    "aliases": [
      "因佩拉特里斯",
      "Imperatriz"
    ]
  },
  {
    "id": 2268,
    "name": "UE Engordany",
    "zh_name": "恩戈尔达尼",
    "country": "World",
    "aliases": [
      "恩戈尔达尼",
      "UE Engordany"
    ]
  },
  {
    "id": 2340,
    "name": "Union San Felipe",
    "zh_name": "圣费利佩联",
    "country": "Chile",
    "aliases": [
      "圣费利佩联",
      "Union San Felipe"
    ]
  },
  {
    "id": 2456,
    "name": "Semen Padang",
    "zh_name": "巴东水泥",
    "country": "Indonesia",
    "aliases": [
      "巴东水泥",
      "Semen Padang"
    ]
  },
  {
    "id": 2616,
    "name": "CSM Ramnicu Valcea",
    "zh_name": "勒姆尼库沃尔恰",
    "country": "World",
    "aliases": [
      "勒姆尼库沃尔恰",
      "CSM Ramnicu Valcea"
    ]
  },
  {
    "id": 2775,
    "name": "Police Tero",
    "zh_name": "警察特罗",
    "country": "Thailand",
    "aliases": [
      "警察特罗",
      "Police Tero"
    ]
  },
  {
    "id": 2786,
    "name": "Muangthong United",
    "zh_name": "蒙通联",
    "country": "Thailand",
    "aliases": [
      "蒙通联",
      "Muangthong United"
    ]
  },
  {
    "id": 2860,
    "name": "Austria Vienna (Am)",
    "zh_name": "奥地利维也纳B队",
    "country": "World",
    "aliases": [
      "奥地利维也纳B队",
      "Austria Vienna (Am)"
    ]
  },
  {
    "id": 2926,
    "name": "Al Baten",
    "zh_name": "巴廷",
    "country": "Saudi-Arabia",
    "aliases": [
      "巴廷",
      "Al Baten"
    ]
  },
  {
    "id": 3008,
    "name": "Aiglon",
    "zh_name": "莱芒坦白隼",
    "country": "France",
    "aliases": [
      "莱芒坦白隼",
      "Aiglon"
    ]
  },
  {
    "id": 3015,
    "name": "Aurillac Arpajon",
    "zh_name": "欧里亚克",
    "country": "France",
    "aliases": [
      "欧里亚克",
      "Aurillac Arpajon"
    ]
  },
  {
    "id": 3017,
    "name": "Avion",
    "zh_name": "阿维翁",
    "country": "France",
    "aliases": [
      "阿维翁",
      "Avion"
    ]
  },
  {
    "id": 3037,
    "name": "Chauray",
    "zh_name": "绍赖",
    "country": "France",
    "aliases": [
      "绍赖",
      "Chauray"
    ]
  },
  {
    "id": 3039,
    "name": "Cheminots Paray",
    "zh_name": "帕赖铁路",
    "country": "France",
    "aliases": [
      "帕赖铁路",
      "Cheminots Paray"
    ]
  },
  {
    "id": 3046,
    "name": "Entente Crest-Aouste",
    "zh_name": "克雷斯特奥斯特",
    "country": "France",
    "aliases": [
      "克雷斯特奥斯特",
      "Entente Crest-Aouste"
    ]
  },
  {
    "id": 3056,
    "name": "Gueugnon",
    "zh_name": "格尼翁",
    "country": "France",
    "aliases": [
      "格尼翁",
      "Gueugnon"
    ]
  },
  {
    "id": 3061,
    "name": "Hyères",
    "zh_name": "耶尔",
    "country": "France",
    "aliases": [
      "耶尔",
      "Hyères"
    ]
  },
  {
    "id": 3062,
    "name": "Illkirch Graffenstaden",
    "zh_name": "伊尔基希",
    "country": "France",
    "aliases": [
      "伊尔基希",
      "Illkirch Graffenstaden"
    ]
  },
  {
    "id": 3076,
    "name": "Magenta",
    "zh_name": "马根塔",
    "country": "New-Caledonia",
    "aliases": [
      "马根塔",
      "Magenta"
    ]
  },
  {
    "id": 3091,
    "name": "Olympique St Quentin",
    "zh_name": "圣康坦",
    "country": "France",
    "aliases": [
      "圣康坦",
      "Olympique St Quentin"
    ]
  },
  {
    "id": 3095,
    "name": "Pays Neslois",
    "zh_name": "内勒",
    "country": "France",
    "aliases": [
      "内勒",
      "Pays Neslois"
    ]
  },
  {
    "id": 3102,
    "name": "Riom",
    "zh_name": "里永",
    "country": "France",
    "aliases": [
      "里永",
      "Riom"
    ]
  },
  {
    "id": 3105,
    "name": "Saint-Amand",
    "zh_name": "圣阿芒",
    "country": "France",
    "aliases": [
      "圣阿芒",
      "Saint-Amand"
    ]
  },
  {
    "id": 3118,
    "name": "Stade Beaucairois",
    "zh_name": "博凯尔",
    "country": "France",
    "aliases": [
      "博凯尔",
      "Stade Beaucairois"
    ]
  },
  {
    "id": 3125,
    "name": "Toulon",
    "zh_name": "土伦",
    "country": "France",
    "aliases": [
      "土伦",
      "Toulon"
    ]
  },
  {
    "id": 3126,
    "name": "USR Sainte-Rose",
    "zh_name": "圣罗斯",
    "country": "France",
    "aliases": [
      "圣罗斯",
      "USR Sainte-Rose"
    ]
  },
  {
    "id": 3139,
    "name": "Volvic",
    "zh_name": "沃尔维克",
    "country": "France",
    "aliases": [
      "沃尔维克",
      "Volvic"
    ]
  },
  {
    "id": 3141,
    "name": "Épernay",
    "zh_name": "埃佩尔奈",
    "country": "France",
    "aliases": [
      "埃佩尔奈",
      "Épernay"
    ]
  },
  {
    "id": 3146,
    "name": "Anduzien",
    "zh_name": "安迪兹",
    "country": "France",
    "aliases": [
      "安迪兹",
      "Anduzien"
    ]
  },
  {
    "id": 3152,
    "name": "Balma",
    "zh_name": "巴尔马",
    "country": "France",
    "aliases": [
      "巴尔马",
      "Balma"
    ]
  },
  {
    "id": 3161,
    "name": "Changé",
    "zh_name": "尚热",
    "country": "France",
    "aliases": [
      "尚热",
      "Changé"
    ]
  },
  {
    "id": 3167,
    "name": "Club Colonial",
    "zh_name": "科洛尼亚尔",
    "country": "France",
    "aliases": [
      "科洛尼亚尔",
      "Club Colonial"
    ]
  },
  {
    "id": 3170,
    "name": "Diables Noirs",
    "zh_name": "孔巴尼黑魔鬼",
    "country": "France",
    "aliases": [
      "孔巴尼黑魔鬼",
      "Diables Noirs"
    ]
  },
  {
    "id": 3184,
    "name": "Grandvillars",
    "zh_name": "格朗维拉尔",
    "country": "France",
    "aliases": [
      "格朗维拉尔",
      "Grandvillars"
    ]
  },
  {
    "id": 3207,
    "name": "Nœux-les-Mines",
    "zh_name": "讷莱米讷",
    "country": "France",
    "aliases": [
      "讷莱米讷",
      "Nœux-les-Mines"
    ]
  },
  {
    "id": 3226,
    "name": "Senlis",
    "zh_name": "桑利斯",
    "country": "France",
    "aliases": [
      "桑利斯",
      "Senlis"
    ]
  },
  {
    "id": 3235,
    "name": "Tarbes",
    "zh_name": "塔尔布",
    "country": "World",
    "aliases": [
      "塔尔布",
      "Tarbes"
    ]
  },
  {
    "id": 3237,
    "name": "Tefana",
    "zh_name": "特法纳",
    "country": "France",
    "aliases": [
      "特法纳",
      "Tefana"
    ]
  },
  {
    "id": 3242,
    "name": "Vierzon",
    "zh_name": "维耶尔宗",
    "country": "France",
    "aliases": [
      "维耶尔宗",
      "Vierzon"
    ]
  },
  {
    "id": 3247,
    "name": "Aixoise",
    "zh_name": "艾克斯",
    "country": "France",
    "aliases": [
      "艾克斯",
      "Aixoise"
    ]
  },
  {
    "id": 3248,
    "name": "Alençon",
    "zh_name": "阿朗松",
    "country": "France",
    "aliases": [
      "阿朗松",
      "Alençon"
    ]
  },
  {
    "id": 3256,
    "name": "Chauny",
    "zh_name": "绍尼",
    "country": "France",
    "aliases": [
      "绍尼",
      "Chauny"
    ]
  },
  {
    "id": 3259,
    "name": "Côte Chaude",
    "zh_name": "科特绍德",
    "country": "France",
    "aliases": [
      "科特绍德",
      "Côte Chaude"
    ]
  },
  {
    "id": 3265,
    "name": "Frontignan",
    "zh_name": "弗龙蒂尼昂",
    "country": "France",
    "aliases": [
      "弗龙蒂尼昂",
      "Frontignan"
    ]
  },
  {
    "id": 3268,
    "name": "Jarville",
    "zh_name": "雅尔维尔",
    "country": "France",
    "aliases": [
      "雅尔维尔",
      "Jarville"
    ]
  },
  {
    "id": 3287,
    "name": "Plouzané",
    "zh_name": "普卢扎内",
    "country": "France",
    "aliases": [
      "普卢扎内",
      "Plouzané"
    ]
  },
  {
    "id": 3299,
    "name": "Savigneux Montbrison",
    "zh_name": "萨维尼厄",
    "country": "France",
    "aliases": [
      "萨维尼厄",
      "Savigneux Montbrison"
    ]
  },
  {
    "id": 3316,
    "name": "Étaples",
    "zh_name": "埃塔普勒",
    "country": "France",
    "aliases": [
      "埃塔普勒",
      "Étaples"
    ]
  },
  {
    "id": 3483,
    "name": "Chrobry Głogów",
    "zh_name": "格沃古夫克罗布里",
    "country": "Poland",
    "aliases": [
      "格沃古夫克罗布里",
      "Chrobry Głogów"
    ]
  },
  {
    "id": 3489,
    "name": "Podbeskidzie",
    "zh_name": "波德比斯基",
    "country": "World",
    "aliases": [
      "波德比斯基",
      "Podbeskidzie"
    ]
  },
  {
    "id": 3490,
    "name": "Puszcza Niepołomice",
    "zh_name": "涅波沃米采",
    "country": "Poland",
    "aliases": [
      "涅波沃米采",
      "Puszcza Niepołomice"
    ]
  },
  {
    "id": 3498,
    "name": "ŁKS Łódź",
    "zh_name": "LKS罗兹",
    "country": "World",
    "aliases": [
      "LKS罗兹",
      "ŁKS Łódź"
    ]
  },
  {
    "id": 3514,
    "name": "Afturelding",
    "zh_name": "阿夫图雷尔丁",
    "country": "Iceland",
    "aliases": [
      "阿夫图雷尔丁",
      "Afturelding"
    ]
  },
  {
    "id": 3547,
    "name": "Nitra",
    "zh_name": "尼特拉",
    "country": "Slovakia",
    "aliases": [
      "尼特拉",
      "Nitra"
    ]
  },
  {
    "id": 3569,
    "name": "Boluspor",
    "zh_name": "博卢体育",
    "country": "World",
    "aliases": [
      "博卢体育",
      "Boluspor"
    ]
  },
  {
    "id": 3578,
    "name": "İstanbulspor",
    "zh_name": "伊斯坦布尔体育",
    "country": "Turkey",
    "aliases": [
      "伊斯坦布尔体育",
      "İstanbulspor"
    ]
  },
  {
    "id": 3590,
    "name": "Fethiyespor",
    "zh_name": "费特希耶体育",
    "country": "Turkey",
    "aliases": [
      "费特希耶体育",
      "Fethiyespor"
    ]
  },
  {
    "id": 3605,
    "name": "Sarıyer",
    "zh_name": "萨勒耶尔",
    "country": "Turkey",
    "aliases": [
      "萨勒耶尔",
      "Sarıyer"
    ]
  },
  {
    "id": 3616,
    "name": "Desna",
    "zh_name": "切尔尼戈夫德斯纳",
    "country": "World",
    "aliases": [
      "切尔尼戈夫德斯纳",
      "Desna"
    ]
  },
  {
    "id": 3725,
    "name": "Prostějov",
    "zh_name": "普罗斯捷约夫",
    "country": "World",
    "aliases": [
      "普罗斯捷约夫",
      "Prostějov"
    ]
  },
  {
    "id": 3727,
    "name": "Třinec",
    "zh_name": "特日内茨",
    "country": "Czech-Republic",
    "aliases": [
      "特日内茨",
      "Třinec"
    ]
  },
  {
    "id": 3728,
    "name": "Varnsdorf",
    "zh_name": "瓦恩斯多夫",
    "country": "Czech-Republic",
    "aliases": [
      "瓦恩斯多夫",
      "Varnsdorf"
    ]
  },
  {
    "id": 3732,
    "name": "Vítkovice",
    "zh_name": "维特科维采",
    "country": "Czech-Republic",
    "aliases": [
      "维特科维采",
      "Vítkovice"
    ]
  },
  {
    "id": 3756,
    "name": "Caboolture",
    "zh_name": "卡布尔彻",
    "country": "World",
    "aliases": [
      "卡布尔彻",
      "Caboolture"
    ]
  },
  {
    "id": 3774,
    "name": "Sydney Olympic",
    "zh_name": "悉尼奥林匹克",
    "country": "Australia",
    "aliases": [
      "悉尼奥林匹克",
      "Sydney Olympic"
    ]
  },
  {
    "id": 3783,
    "name": "Uni Azzurri",
    "zh_name": "达尔文蓝军",
    "country": "Australia",
    "aliases": [
      "达尔文蓝军",
      "Uni Azzurri"
    ]
  },
  {
    "id": 3808,
    "name": "Oakleigh Cannons",
    "zh_name": "奥克莱大炮",
    "country": "World",
    "aliases": [
      "奥克莱大炮",
      "Oakleigh Cannons"
    ]
  },
  {
    "id": 3811,
    "name": "South Melbourne",
    "zh_name": "南墨尔本",
    "country": "Australia",
    "aliases": [
      "南墨尔本",
      "South Melbourne"
    ]
  },
  {
    "id": 3814,
    "name": "Bayswater City",
    "zh_name": "贝斯沃特城",
    "country": "Australia",
    "aliases": [
      "贝斯沃特城",
      "Bayswater City"
    ]
  },
  {
    "id": 3860,
    "name": "Džiugas Telšiai",
    "zh_name": "德祖加斯",
    "country": "Lithuania",
    "aliases": [
      "德祖加斯",
      "Džiugas Telšiai"
    ]
  },
  {
    "id": 3890,
    "name": "FC 's-Gravenzande",
    "zh_name": "斯格拉芬赞德",
    "country": "Netherlands",
    "aliases": [
      "斯格拉芬赞德",
      "FC 's-Gravenzande"
    ]
  },
  {
    "id": 3905,
    "name": "SteDoCo",
    "zh_name": "斯特多科",
    "country": "Netherlands",
    "aliases": [
      "斯特多科",
      "SteDoCo"
    ]
  },
  {
    "id": 3907,
    "name": "VVOG",
    "zh_name": "哈尔德韦克VVOG",
    "country": "Netherlands",
    "aliases": [
      "哈尔德韦克VVOG",
      "VVOG"
    ]
  },
  {
    "id": 3914,
    "name": "Be Quick 1887",
    "zh_name": "贝奎克1887",
    "country": "Netherlands",
    "aliases": [
      "贝奎克1887",
      "Be Quick 1887"
    ]
  },
  {
    "id": 3916,
    "name": "Chevremont",
    "zh_name": "谢弗雷蒙特",
    "country": "World",
    "aliases": [
      "谢弗雷蒙特",
      "Chevremont"
    ]
  },
  {
    "id": 3919,
    "name": "Olde Veste '54",
    "zh_name": "斯滕韦克奥尔德韦斯特54",
    "country": "Netherlands",
    "aliases": [
      "斯滕韦克奥尔德韦斯特54",
      "Olde Veste '54"
    ]
  },
  {
    "id": 3927,
    "name": "Bennekom",
    "zh_name": "本内科姆",
    "country": "Netherlands",
    "aliases": [
      "本内科姆",
      "Bennekom"
    ]
  },
  {
    "id": 3929,
    "name": "Juliana '31",
    "zh_name": "朱莉安娜31",
    "country": "Netherlands",
    "aliases": [
      "朱莉安娜31",
      "Juliana '31"
    ]
  },
  {
    "id": 3988,
    "name": "Philadelphia Union II",
    "zh_name": "费城B队",
    "country": "World",
    "aliases": [
      "费城B队",
      "Philadelphia Union II"
    ]
  },
  {
    "id": 3998,
    "name": "Las Vegas Lights",
    "zh_name": "拉斯维加斯之光",
    "country": "USA",
    "aliases": [
      "拉斯维加斯之光",
      "Las Vegas Lights"
    ]
  },
  {
    "id": 4000,
    "name": "Louisville City",
    "zh_name": "路易斯维尔城",
    "country": "World",
    "aliases": [
      "路易斯维尔城",
      "Louisville City"
    ]
  },
  {
    "id": 4017,
    "name": "San Antonio",
    "zh_name": "圣安东尼奥",
    "country": "World",
    "aliases": [
      "圣安东尼奥",
      "San Antonio"
    ]
  },
  {
    "id": 4138,
    "name": "Grobiņa",
    "zh_name": "格罗比尼亚",
    "country": "Latvia",
    "aliases": [
      "格罗比尼亚",
      "Grobiņa"
    ]
  },
  {
    "id": 4143,
    "name": "Super Nova",
    "zh_name": "超新星",
    "country": "Latvia",
    "aliases": [
      "超新星",
      "Super Nova"
    ]
  },
  {
    "id": 4174,
    "name": "07 Vestur",
    "zh_name": "07维斯图尔",
    "country": "Faroe-Islands",
    "aliases": [
      "07维斯图尔",
      "07 Vestur"
    ]
  },
  {
    "id": 4186,
    "name": "B68",
    "zh_name": "托夫蒂尔B68",
    "country": "Faroe-Islands",
    "aliases": [
      "托夫蒂尔B68",
      "B68"
    ]
  },
  {
    "id": 4191,
    "name": "Skála",
    "zh_name": "斯卡拉",
    "country": "Faroe-Islands",
    "aliases": [
      "斯卡拉",
      "Skála"
    ]
  },
  {
    "id": 4232,
    "name": "PSBS Biak Numfor",
    "zh_name": "比亚克农福尔",
    "country": "Indonesia",
    "aliases": [
      "比亚克农福尔",
      "PSBS Biak Numfor"
    ]
  },
  {
    "id": 4243,
    "name": "Persis Solo",
    "zh_name": "梭罗",
    "country": "Indonesia",
    "aliases": [
      "梭罗",
      "Persis Solo"
    ]
  },
  {
    "id": 4266,
    "name": "Viktoria Berlin",
    "zh_name": "柏林维多利亚",
    "country": "Germany",
    "aliases": [
      "柏林维多利亚",
      "Viktoria Berlin"
    ]
  },
  {
    "id": 4363,
    "name": "Triglav",
    "zh_name": "特里格拉夫",
    "country": "Slovenia",
    "aliases": [
      "特里格拉夫",
      "Triglav"
    ]
  },
  {
    "id": 4369,
    "name": "Brežice",
    "zh_name": "布雷日采",
    "country": "Slovenia",
    "aliases": [
      "布雷日采",
      "Brežice"
    ]
  },
  {
    "id": 4370,
    "name": "Dekani",
    "zh_name": "德卡尼",
    "country": "World",
    "aliases": [
      "德卡尼",
      "Dekani"
    ]
  },
  {
    "id": 4371,
    "name": "Dob",
    "zh_name": "多布",
    "country": "Slovenia",
    "aliases": [
      "多布",
      "Dob"
    ]
  },
  {
    "id": 4562,
    "name": "Kaisar",
    "zh_name": "凯萨尔",
    "country": "Kazakhstan",
    "aliases": [
      "凯萨尔",
      "Kaisar"
    ]
  },
  {
    "id": 4619,
    "name": "Sirens",
    "zh_name": "塞伦斯",
    "country": "World",
    "aliases": [
      "塞伦斯",
      "Sirens"
    ]
  },
  {
    "id": 4631,
    "name": "Dinamo-Auto",
    "zh_name": "迪纳摩奥托",
    "country": "World",
    "aliases": [
      "迪纳摩奥托",
      "Dinamo-Auto"
    ]
  },
  {
    "id": 4659,
    "name": "Hebar 1918",
    "zh_name": "赫巴",
    "country": "Bulgaria",
    "aliases": [
      "赫巴",
      "Hebar 1918"
    ]
  },
  {
    "id": 4664,
    "name": "Naval 1893",
    "zh_name": "纳瓦尔",
    "country": "Portugal",
    "aliases": [
      "纳瓦尔",
      "Naval 1893"
    ]
  },
  {
    "id": 4694,
    "name": "Hyde United",
    "zh_name": "海德联",
    "country": "England",
    "aliases": [
      "海德联",
      "Hyde United"
    ]
  },
  {
    "id": 4703,
    "name": "Curzon Ashton",
    "zh_name": "柯曾阿什顿",
    "country": "England",
    "aliases": [
      "柯曾阿什顿",
      "Curzon Ashton"
    ]
  },
  {
    "id": 4705,
    "name": "Harrow Borough",
    "zh_name": "哈罗",
    "country": "England",
    "aliases": [
      "哈罗",
      "Harrow Borough"
    ]
  },
  {
    "id": 4737,
    "name": "Cinfães",
    "zh_name": "辛丰伊斯",
    "country": "Portugal",
    "aliases": [
      "辛丰伊斯",
      "Cinfães"
    ]
  },
  {
    "id": 4776,
    "name": "Os Limianos",
    "zh_name": "利米亚诺斯",
    "country": "Portugal",
    "aliases": [
      "利米亚诺斯",
      "Os Limianos"
    ]
  },
  {
    "id": 4791,
    "name": "Sacavenense",
    "zh_name": "萨卡韦嫩塞",
    "country": "Portugal",
    "aliases": [
      "萨卡韦嫩塞",
      "Sacavenense"
    ]
  },
  {
    "id": 4796,
    "name": "Sintrense",
    "zh_name": "辛特伦塞",
    "country": "Portugal",
    "aliases": [
      "辛特伦塞",
      "Sintrense"
    ]
  },
  {
    "id": 4827,
    "name": "Bragança",
    "zh_name": "布拉干萨",
    "country": "Portugal",
    "aliases": [
      "布拉干萨",
      "Bragança"
    ]
  },
  {
    "id": 4828,
    "name": "Camacha",
    "zh_name": "卡马沙",
    "country": "World",
    "aliases": [
      "卡马沙",
      "Camacha"
    ]
  },
  {
    "id": 4859,
    "name": "Salgueiros",
    "zh_name": "萨尔盖鲁斯",
    "country": "Portugal",
    "aliases": [
      "萨尔盖鲁斯",
      "Salgueiros"
    ]
  },
  {
    "id": 4883,
    "name": "Fazendense",
    "zh_name": "法曾登塞",
    "country": "Portugal",
    "aliases": [
      "法曾登塞",
      "Fazendense"
    ]
  },
  {
    "id": 4947,
    "name": "Kitzbühel",
    "zh_name": "基茨比厄尔",
    "country": "Austria",
    "aliases": [
      "基茨比厄尔",
      "Kitzbühel"
    ]
  },
  {
    "id": 4957,
    "name": "Schwaz",
    "zh_name": "施瓦兹",
    "country": "Austria",
    "aliases": [
      "施瓦兹",
      "Schwaz"
    ]
  },
  {
    "id": 4958,
    "name": "Seekirchen",
    "zh_name": "泽基兴",
    "country": "Austria",
    "aliases": [
      "泽基兴",
      "Seekirchen"
    ]
  },
  {
    "id": 4972,
    "name": "Deutschlandsberger SC",
    "zh_name": "德意志兰茨贝格",
    "country": "Austria",
    "aliases": [
      "德意志兰茨贝格",
      "Deutschlandsberger SC"
    ]
  },
  {
    "id": 5082,
    "name": "DEAC",
    "zh_name": "德布勒森大学",
    "country": "Hungary",
    "aliases": [
      "德布勒森大学",
      "DEAC"
    ]
  },
  {
    "id": 5538,
    "name": "Brunei",
    "zh_name": "文莱",
    "country": "Brunei",
    "aliases": [
      "文莱",
      "Brunei"
    ]
  },
  {
    "id": 5730,
    "name": "Vukovar",
    "zh_name": "武科瓦尔",
    "country": "Croatia",
    "aliases": [
      "武科瓦尔",
      "Vukovar"
    ]
  },
  {
    "id": 5883,
    "name": "Nijlen",
    "zh_name": "奈伦",
    "country": "Belgium",
    "aliases": [
      "奈伦",
      "Nijlen"
    ]
  },
  {
    "id": 6006,
    "name": "Avarta",
    "zh_name": "阿瓦塔",
    "country": "Denmark",
    "aliases": [
      "阿瓦塔",
      "Avarta"
    ]
  },
  {
    "id": 6038,
    "name": "Lyseng",
    "zh_name": "吕森",
    "country": "Denmark",
    "aliases": [
      "吕森",
      "Lyseng"
    ]
  },
  {
    "id": 6055,
    "name": "Skjold Sæby",
    "zh_name": "斯基奥尔德赛比",
    "country": "Denmark",
    "aliases": [
      "斯基奥尔德赛比",
      "Skjold Sæby"
    ]
  },
  {
    "id": 6056,
    "name": "Skovshoved",
    "zh_name": "斯科夫绍韦德",
    "country": "Denmark",
    "aliases": [
      "斯科夫绍韦德",
      "Skovshoved"
    ]
  },
  {
    "id": 6064,
    "name": "VSK Århus",
    "zh_name": "奥胡斯VSK",
    "country": "Denmark",
    "aliases": [
      "奥胡斯VSK",
      "VSK Århus"
    ]
  },
  {
    "id": 6067,
    "name": "Vatanspor",
    "zh_name": "华坦士邦",
    "country": "Denmark",
    "aliases": [
      "华坦士邦",
      "Vatanspor"
    ]
  },
  {
    "id": 6217,
    "name": "Heist",
    "zh_name": "海斯特",
    "country": "Belgium",
    "aliases": [
      "海斯特",
      "Heist"
    ]
  },
  {
    "id": 6250,
    "name": "Slavonija Požega",
    "zh_name": "波热加斯拉沃尼亚",
    "country": "Croatia",
    "aliases": [
      "波热加斯拉沃尼亚",
      "Slavonija Požega"
    ]
  },
  {
    "id": 6256,
    "name": "Orijent 1919",
    "zh_name": "东方1919",
    "country": "World",
    "aliases": [
      "东方1919",
      "Orijent 1919"
    ]
  },
  {
    "id": 6327,
    "name": "Jeunesse Evolution",
    "zh_name": "青年进化",
    "country": "Guadeloupe",
    "aliases": [
      "青年进化",
      "Jeunesse Evolution"
    ]
  },
  {
    "id": 6348,
    "name": "Alcochetense",
    "zh_name": "阿尔科谢滕塞",
    "country": "Portugal",
    "aliases": [
      "阿尔科谢滕塞",
      "Alcochetense"
    ]
  },
  {
    "id": 6370,
    "name": "Vasco da Gama AC",
    "zh_name": "瓦斯科达伽马AC",
    "country": "Brazil",
    "aliases": [
      "瓦斯科达伽马AC",
      "Vasco da Gama AC"
    ]
  },
  {
    "id": 6443,
    "name": "Brickfield Rangers",
    "zh_name": "布里克菲尔德流浪",
    "country": "Wales",
    "aliases": [
      "布里克菲尔德流浪",
      "Brickfield Rangers"
    ]
  },
  {
    "id": 6448,
    "name": "Coedpoeth United",
    "zh_name": "科伊德波伊斯联",
    "country": "Wales",
    "aliases": [
      "科伊德波伊斯联",
      "Coedpoeth United"
    ]
  },
  {
    "id": 6453,
    "name": "Dolgellau Athletic",
    "zh_name": "多尔盖莱竞技",
    "country": "Wales",
    "aliases": [
      "多尔盖莱竞技",
      "Dolgellau Athletic"
    ]
  },
  {
    "id": 6494,
    "name": "Nyva Vinnytsya",
    "zh_name": "文尼察尼瓦",
    "country": "World",
    "aliases": [
      "文尼察尼瓦",
      "Nyva Vinnytsya"
    ]
  },
  {
    "id": 6513,
    "name": "Bitlis Özgüzelderespor",
    "zh_name": "比特利斯",
    "country": "Turkey",
    "aliases": [
      "比特利斯",
      "Bitlis Özgüzelderespor"
    ]
  },
  {
    "id": 6517,
    "name": "Bursa Yıldırımspor",
    "zh_name": "布尔萨耶尔德勒姆",
    "country": "Turkey",
    "aliases": [
      "布尔萨耶尔德勒姆",
      "Bursa Yıldırımspor"
    ]
  },
  {
    "id": 6523,
    "name": "Isparta 32 Spor",
    "zh_name": "伊斯帕尔塔32",
    "country": "Turkey",
    "aliases": [
      "伊斯帕尔塔32",
      "Isparta 32 Spor"
    ]
  },
  {
    "id": 6583,
    "name": "Phitsanulok",
    "zh_name": "彭世洛",
    "country": "Thailand",
    "aliases": [
      "彭世洛",
      "Phitsanulok"
    ]
  },
  {
    "id": 6640,
    "name": "Rotkreuz",
    "zh_name": "罗特克罗伊茨",
    "country": "Switzerland",
    "aliases": [
      "罗特克罗伊茨",
      "Rotkreuz"
    ]
  },
  {
    "id": 6641,
    "name": "Saxon Sports",
    "zh_name": "萨克森体育",
    "country": "Switzerland",
    "aliases": [
      "萨克森体育",
      "Saxon Sports"
    ]
  },
  {
    "id": 6672,
    "name": "Haninge",
    "zh_name": "哈宁厄",
    "country": "Sweden",
    "aliases": [
      "哈宁厄",
      "Haninge"
    ]
  },
  {
    "id": 6675,
    "name": "Husqvarna",
    "zh_name": "胡斯克瓦纳",
    "country": "Sweden",
    "aliases": [
      "胡斯克瓦纳",
      "Husqvarna"
    ]
  },
  {
    "id": 6681,
    "name": "IFK Östersund",
    "zh_name": "厄斯特松德IFK",
    "country": "Sweden",
    "aliases": [
      "厄斯特松德IFK",
      "IFK Östersund"
    ]
  },
  {
    "id": 6688,
    "name": "Mora",
    "zh_name": "托莱多莫拉",
    "country": "Spain",
    "aliases": [
      "托莱多莫拉",
      "Mora"
    ]
  },
  {
    "id": 6706,
    "name": "Utsikten",
    "zh_name": "乌特斯克腾",
    "country": "Sweden",
    "aliases": [
      "乌特斯克腾",
      "Utsikten"
    ]
  },
  {
    "id": 6724,
    "name": "Tolmin",
    "zh_name": "托尔明",
    "country": "Slovenia",
    "aliases": [
      "托尔明",
      "Tolmin"
    ]
  },
  {
    "id": 6727,
    "name": "Šencur",
    "zh_name": "申丘尔",
    "country": "Slovenia",
    "aliases": [
      "申丘尔",
      "Šencur"
    ]
  },
  {
    "id": 6773,
    "name": "Kelty Hearts",
    "zh_name": "凯尔蒂之心",
    "country": "Scotland",
    "aliases": [
      "凯尔蒂之心",
      "Kelty Hearts"
    ]
  },
  {
    "id": 6785,
    "name": "Stranraer",
    "zh_name": "斯特兰拉尔",
    "country": "Scotland",
    "aliases": [
      "斯特兰拉尔",
      "Stranraer"
    ]
  },
  {
    "id": 6798,
    "name": "Druzhba",
    "zh_name": "迈科普德鲁日巴",
    "country": "World",
    "aliases": [
      "迈科普德鲁日巴",
      "Druzhba"
    ]
  },
  {
    "id": 6853,
    "name": "Cetate Deva",
    "zh_name": "德瓦切塔特",
    "country": "World",
    "aliases": [
      "德瓦切塔特",
      "Cetate Deva"
    ]
  },
  {
    "id": 6891,
    "name": "Popești-Leordeni",
    "zh_name": "波佩什蒂莱奥尔代尼",
    "country": "World",
    "aliases": [
      "波佩什蒂莱奥尔代尼",
      "Popești-Leordeni"
    ]
  },
  {
    "id": 6934,
    "name": "Chemik Bydgoszcz",
    "zh_name": "比德哥什化学",
    "country": "Poland",
    "aliases": [
      "比德哥什化学",
      "Chemik Bydgoszcz"
    ]
  },
  {
    "id": 6957,
    "name": "Stal Rzeszów",
    "zh_name": "热舒夫钢铁",
    "country": "Poland",
    "aliases": [
      "热舒夫钢铁",
      "Stal Rzeszów"
    ]
  },
  {
    "id": 6965,
    "name": "Alta",
    "zh_name": "阿尔塔",
    "country": "Norway",
    "aliases": [
      "阿尔塔",
      "Alta"
    ]
  },
  {
    "id": 6970,
    "name": "Brattvåg",
    "zh_name": "布拉特沃格",
    "country": "Norway",
    "aliases": [
      "布拉特沃格",
      "Brattvåg"
    ]
  },
  {
    "id": 6971,
    "name": "Brodd",
    "zh_name": "布罗德",
    "country": "Norway",
    "aliases": [
      "布罗德",
      "Brodd"
    ]
  },
  {
    "id": 6978,
    "name": "Eidsvold",
    "zh_name": "埃兹沃尔图恩",
    "country": "Norway",
    "aliases": [
      "埃兹沃尔图恩",
      "Eidsvold"
    ]
  },
  {
    "id": 6985,
    "name": "Follo",
    "zh_name": "福洛",
    "country": "Norway",
    "aliases": [
      "福洛",
      "Follo"
    ]
  },
  {
    "id": 6999,
    "name": "IF Ready",
    "zh_name": "雷迪",
    "country": "Norway",
    "aliases": [
      "雷迪",
      "IF Ready"
    ]
  },
  {
    "id": 7005,
    "name": "Lokomotiv Oslo",
    "zh_name": "奥斯陆火车头",
    "country": "Norway",
    "aliases": [
      "奥斯陆火车头",
      "Lokomotiv Oslo"
    ]
  },
  {
    "id": 7009,
    "name": "Madla",
    "zh_name": "马德拉",
    "country": "Norway",
    "aliases": [
      "马德拉",
      "Madla"
    ]
  },
  {
    "id": 7029,
    "name": "Sparta Sarpsborg",
    "zh_name": "萨普斯堡斯巴达",
    "country": "Norway",
    "aliases": [
      "萨普斯堡斯巴达",
      "Sparta Sarpsborg"
    ]
  },
  {
    "id": 7039,
    "name": "Trygg/Lade",
    "zh_name": "特里格拉德",
    "country": "Norway",
    "aliases": [
      "特里格拉德",
      "Trygg/Lade"
    ]
  },
  {
    "id": 7047,
    "name": "Vindbjart",
    "zh_name": "温德比亚特",
    "country": "Norway",
    "aliases": [
      "温德比亚特",
      "Vindbjart"
    ]
  },
  {
    "id": 7092,
    "name": "Jungnang Chorus Mustang",
    "zh_name": "中浪野马",
    "country": "South-Korea",
    "aliases": [
      "中浪野马",
      "Jungnang Chorus Mustang"
    ]
  },
  {
    "id": 7125,
    "name": "Hosei University",
    "zh_name": "法政大学",
    "country": "Japan",
    "aliases": [
      "法政大学",
      "Hosei University"
    ]
  },
  {
    "id": 7128,
    "name": "Kariya",
    "zh_name": "刈谷",
    "country": "Japan",
    "aliases": [
      "刈谷",
      "Kariya"
    ]
  },
  {
    "id": 7133,
    "name": "Matsuyama University",
    "zh_name": "松山大学",
    "country": "Japan",
    "aliases": [
      "松山大学",
      "Matsuyama University"
    ]
  },
  {
    "id": 7134,
    "name": "Meiji University",
    "zh_name": "明治大学",
    "country": "Japan",
    "aliases": [
      "明治大学",
      "Meiji University"
    ]
  },
  {
    "id": 7152,
    "name": "Yamagata University",
    "zh_name": "山形大学",
    "country": "Japan",
    "aliases": [
      "山形大学",
      "Yamagata University"
    ]
  },
  {
    "id": 7213,
    "name": "Bedworth United",
    "zh_name": "贝德沃思",
    "country": "England",
    "aliases": [
      "贝德沃思",
      "Bedworth United"
    ]
  },
  {
    "id": 7222,
    "name": "Didcot Town",
    "zh_name": "迪德科特",
    "country": "England",
    "aliases": [
      "迪德科特",
      "Didcot Town"
    ]
  },
  {
    "id": 7224,
    "name": "East Grinstead Town",
    "zh_name": "东格林斯特德",
    "country": "England",
    "aliases": [
      "东格林斯特德",
      "East Grinstead Town"
    ]
  },
  {
    "id": 7232,
    "name": "Herne Bay",
    "zh_name": "赫恩湾",
    "country": "England",
    "aliases": [
      "赫恩湾",
      "Herne Bay"
    ]
  },
  {
    "id": 7236,
    "name": "Ilkeston Town",
    "zh_name": "伊尔基斯顿",
    "country": "England",
    "aliases": [
      "伊尔基斯顿",
      "Ilkeston Town"
    ]
  },
  {
    "id": 7247,
    "name": "Pontefract Collieries",
    "zh_name": "庞蒂弗拉克特",
    "country": "England",
    "aliases": [
      "庞蒂弗拉克特",
      "Pontefract Collieries"
    ]
  },
  {
    "id": 7248,
    "name": "Romford",
    "zh_name": "罗姆福德",
    "country": "England",
    "aliases": [
      "罗姆福德",
      "Romford"
    ]
  },
  {
    "id": 7250,
    "name": "Sittingbourne",
    "zh_name": "锡廷伯恩",
    "country": "England",
    "aliases": [
      "锡廷伯恩",
      "Sittingbourne"
    ]
  },
  {
    "id": 7252,
    "name": "Stocksbridge Park Steels",
    "zh_name": "斯托克斯",
    "country": "England",
    "aliases": [
      "斯托克斯",
      "Stocksbridge Park Steels"
    ]
  },
  {
    "id": 7293,
    "name": "Havířov",
    "zh_name": "哈维尔若夫",
    "country": "Czech-Republic",
    "aliases": [
      "哈维尔若夫",
      "Havířov"
    ]
  },
  {
    "id": 7307,
    "name": "Kladno",
    "zh_name": "克拉德诺",
    "country": "World",
    "aliases": [
      "克拉德诺",
      "Kladno"
    ]
  },
  {
    "id": 7311,
    "name": "Kozlovice",
    "zh_name": "科兹洛维采",
    "country": "Czech-Republic",
    "aliases": [
      "科兹洛维采",
      "Kozlovice"
    ]
  },
  {
    "id": 7312,
    "name": "Králův Dvůr",
    "zh_name": "克拉卢夫德武尔",
    "country": "Czech-Republic",
    "aliases": [
      "克拉卢夫德武尔",
      "Králův Dvůr"
    ]
  },
  {
    "id": 7318,
    "name": "Meteor Praha",
    "zh_name": "布拉格流星",
    "country": "Czech-Republic",
    "aliases": [
      "布拉格流星",
      "Meteor Praha"
    ]
  },
  {
    "id": 7336,
    "name": "Přepeře",
    "zh_name": "普热佩热",
    "country": "Czech-Republic",
    "aliases": [
      "普热佩热",
      "Přepeře"
    ]
  },
  {
    "id": 7356,
    "name": "Sokol Zápy",
    "zh_name": "扎皮索科尔",
    "country": "Czech-Republic",
    "aliases": [
      "扎皮索科尔",
      "Sokol Zápy"
    ]
  },
  {
    "id": 7377,
    "name": "Vsetín",
    "zh_name": "弗塞廷",
    "country": "Czech-Republic",
    "aliases": [
      "弗塞廷",
      "Vsetín"
    ]
  },
  {
    "id": 7402,
    "name": "Esenler Erokspor",
    "zh_name": "埃森勒尔埃罗克体育",
    "country": "Turkey",
    "aliases": [
      "埃森勒尔埃罗克体育",
      "Esenler Erokspor"
    ]
  },
  {
    "id": 7407,
    "name": "Karacabey Belediyespor",
    "zh_name": "卡拉贾贝伊",
    "country": "Turkey",
    "aliases": [
      "卡拉贾贝伊",
      "Karacabey Belediyespor"
    ]
  },
  {
    "id": 7409,
    "name": "Karsiyaka",
    "zh_name": "卡尔希亚卡",
    "country": "Turkey",
    "aliases": [
      "卡尔希亚卡",
      "Karsiyaka"
    ]
  },
  {
    "id": 7414,
    "name": "Muğlaspor",
    "zh_name": "穆拉体育",
    "country": "Turkey",
    "aliases": [
      "穆拉体育",
      "Muğlaspor"
    ]
  },
  {
    "id": 7421,
    "name": "Serik Spor",
    "zh_name": "塞里克体育",
    "country": "Turkey",
    "aliases": [
      "塞里克体育",
      "Serik Spor"
    ]
  },
  {
    "id": 7422,
    "name": "Silivrispor",
    "zh_name": "西利夫里体育",
    "country": "Turkey",
    "aliases": [
      "西利夫里体育",
      "Silivrispor"
    ]
  },
  {
    "id": 7469,
    "name": "Dumbrăviţa",
    "zh_name": "敦布勒维察",
    "country": "World",
    "aliases": [
      "敦布勒维察",
      "Dumbrăviţa"
    ]
  },
  {
    "id": 7536,
    "name": "Bicskei",
    "zh_name": "比奇凯",
    "country": "Hungary",
    "aliases": [
      "比奇凯",
      "Bicskei"
    ]
  },
  {
    "id": 7581,
    "name": "Bangor City 1876 FC",
    "zh_name": "班戈城1876",
    "country": "Wales",
    "aliases": [
      "班戈城1876",
      "Bangor City 1876 FC"
    ]
  },
  {
    "id": 7586,
    "name": "Cardiff Draconians",
    "zh_name": "卡迪夫德拉科尼亚",
    "country": "Wales",
    "aliases": [
      "卡迪夫德拉科尼亚",
      "Cardiff Draconians"
    ]
  },
  {
    "id": 7610,
    "name": "AFC Dunstable",
    "zh_name": "AFC邓斯特布尔",
    "country": "England",
    "aliases": [
      "AFC邓斯特布尔",
      "AFC Dunstable"
    ]
  },
  {
    "id": 7617,
    "name": "Belper Town",
    "zh_name": "贝尔珀",
    "country": "England",
    "aliases": [
      "贝尔珀",
      "Belper Town"
    ]
  },
  {
    "id": 7631,
    "name": "Cleethorpes Town",
    "zh_name": "克利索普斯",
    "country": "England",
    "aliases": [
      "克利索普斯",
      "Cleethorpes Town"
    ]
  },
  {
    "id": 7647,
    "name": "Haywards Heath Town",
    "zh_name": "海沃兹希斯",
    "country": "England",
    "aliases": [
      "海沃兹希斯",
      "Haywards Heath Town"
    ]
  },
  {
    "id": 7649,
    "name": "Hullbridge Sports",
    "zh_name": "赫尔布里奇体育",
    "country": "England",
    "aliases": [
      "赫尔布里奇体育",
      "Hullbridge Sports"
    ]
  },
  {
    "id": 7658,
    "name": "Marske United",
    "zh_name": "马斯克联",
    "country": "England",
    "aliases": [
      "马斯克联",
      "Marske United"
    ]
  },
  {
    "id": 7680,
    "name": "Whitstable Town",
    "zh_name": "惠特斯特布尔",
    "country": "England",
    "aliases": [
      "惠特斯特布尔",
      "Whitstable Town"
    ]
  },
  {
    "id": 7695,
    "name": "Bamber Bridge",
    "zh_name": "班伯布里奇",
    "country": "England",
    "aliases": [
      "班伯布里奇",
      "Bamber Bridge"
    ]
  },
  {
    "id": 7698,
    "name": "Basford United",
    "zh_name": "巴斯福德",
    "country": "England",
    "aliases": [
      "巴斯福德",
      "Basford United"
    ]
  },
  {
    "id": 7730,
    "name": "Margate",
    "zh_name": "马盖特",
    "country": "England",
    "aliases": [
      "马盖特",
      "Margate"
    ]
  },
  {
    "id": 7742,
    "name": "Royston Town",
    "zh_name": "罗伊斯顿",
    "country": "England",
    "aliases": [
      "罗伊斯顿",
      "Royston Town"
    ]
  },
  {
    "id": 7757,
    "name": "Whitby Town",
    "zh_name": "惠特比",
    "country": "England",
    "aliases": [
      "惠特比",
      "Whitby Town"
    ]
  },
  {
    "id": 7771,
    "name": "Ceilândia",
    "zh_name": "塞兰迪亚",
    "country": "Brazil",
    "aliases": [
      "塞兰迪亚",
      "Ceilândia"
    ]
  },
  {
    "id": 7781,
    "name": "Nacional AM",
    "zh_name": "亚马逊国民",
    "country": "Brazil",
    "aliases": [
      "亚马逊国民",
      "Nacional AM"
    ]
  },
  {
    "id": 7868,
    "name": "Trem",
    "zh_name": "特雷姆",
    "country": "Brazil",
    "aliases": [
      "特雷姆",
      "Trem"
    ]
  },
  {
    "id": 7878,
    "name": "Tocantinópolis",
    "zh_name": "托坎蒂诺波利斯",
    "country": "Brazil",
    "aliases": [
      "托坎蒂诺波利斯",
      "Tocantinópolis"
    ]
  },
  {
    "id": 8002,
    "name": "Hienghène Sport",
    "zh_name": "延根体育",
    "country": "France",
    "aliases": [
      "延根体育",
      "Hienghène Sport"
    ]
  },
  {
    "id": 8168,
    "name": "British Virgin Islands",
    "zh_name": "英属维尔京群岛",
    "country": "British-Virgin-Islands",
    "aliases": [
      "英属维尔京群岛",
      "British Virgin Islands"
    ]
  },
  {
    "id": 8205,
    "name": "Liechtenstein U21",
    "zh_name": "列支敦士登U21",
    "country": "Liechtenstein",
    "aliases": [
      "列支敦士登U21",
      "Liechtenstein U21"
    ]
  },
  {
    "id": 8247,
    "name": "Rapid Wien II",
    "zh_name": "维也纳快速B队",
    "country": "World",
    "aliases": [
      "维也纳快速B队",
      "Rapid Wien II"
    ]
  },
  {
    "id": 8251,
    "name": "Sturm Graz II",
    "zh_name": "格拉茨风暴B队",
    "country": "World",
    "aliases": [
      "格拉茨风暴B队",
      "Sturm Graz II"
    ]
  },
  {
    "id": 8332,
    "name": "Voitsberg",
    "zh_name": "福伊茨贝格",
    "country": "Austria",
    "aliases": [
      "福伊茨贝格",
      "Voitsberg"
    ]
  },
  {
    "id": 8365,
    "name": "Donau",
    "zh_name": "多瑙",
    "country": "Austria",
    "aliases": [
      "多瑙",
      "Donau"
    ]
  },
  {
    "id": 8366,
    "name": "Fach-Donaufeld",
    "zh_name": "多纳费尔德",
    "country": "Austria",
    "aliases": [
      "多纳费尔德",
      "Fach-Donaufeld"
    ]
  },
  {
    "id": 8582,
    "name": "Uljanik",
    "zh_name": "乌利亚尼克",
    "country": "World",
    "aliases": [
      "乌利亚尼克",
      "Uljanik"
    ]
  },
  {
    "id": 8608,
    "name": "Vrbovec",
    "zh_name": "弗尔博韦茨",
    "country": "Croatia",
    "aliases": [
      "弗尔博韦茨",
      "Vrbovec"
    ]
  },
  {
    "id": 8610,
    "name": "Bedem Ivankovo",
    "zh_name": "伊万科沃贝德姆",
    "country": "Croatia",
    "aliases": [
      "伊万科沃贝德姆",
      "Bedem Ivankovo"
    ]
  },
  {
    "id": 8624,
    "name": "Uherský Brod",
    "zh_name": "乌赫尔布罗德",
    "country": "Czech-Republic",
    "aliases": [
      "乌赫尔布罗德",
      "Uherský Brod"
    ]
  },
  {
    "id": 8635,
    "name": "Næsby",
    "zh_name": "奈斯比",
    "country": "Denmark",
    "aliases": [
      "奈斯比",
      "Næsby"
    ]
  },
  {
    "id": 8650,
    "name": "Blyth Spartans",
    "zh_name": "布莱斯",
    "country": "England",
    "aliases": [
      "布莱斯",
      "Blyth Spartans"
    ]
  },
  {
    "id": 8680,
    "name": "Andover New Street",
    "zh_name": "安多弗新街",
    "country": "England",
    "aliases": [
      "安多弗新街",
      "Andover New Street"
    ]
  },
  {
    "id": 8693,
    "name": "Baffins Milton Rovers",
    "zh_name": "巴芬斯米尔顿",
    "country": "England",
    "aliases": [
      "巴芬斯米尔顿",
      "Baffins Milton Rovers"
    ]
  },
  {
    "id": 8717,
    "name": "Brantham Athletic",
    "zh_name": "布兰瑟姆",
    "country": "England",
    "aliases": [
      "布兰瑟姆",
      "Brantham Athletic"
    ]
  },
  {
    "id": 8725,
    "name": "Broadfields United",
    "zh_name": "布罗德菲尔兹联",
    "country": "England",
    "aliases": [
      "布罗德菲尔兹联",
      "Broadfields United"
    ]
  },
  {
    "id": 8733,
    "name": "Camberley Town",
    "zh_name": "坎伯利",
    "country": "England",
    "aliases": [
      "坎伯利",
      "Camberley Town"
    ]
  },
  {
    "id": 8746,
    "name": "Cobham",
    "zh_name": "科巴姆",
    "country": "England",
    "aliases": [
      "科巴姆",
      "Cobham"
    ]
  },
  {
    "id": 8764,
    "name": "Desborough Town",
    "zh_name": "德斯伯勒城",
    "country": "England",
    "aliases": [
      "德斯伯勒城",
      "Desborough Town"
    ]
  },
  {
    "id": 8773,
    "name": "Egham Town",
    "zh_name": "埃格姆",
    "country": "England",
    "aliases": [
      "埃格姆",
      "Egham Town"
    ]
  },
  {
    "id": 8777,
    "name": "Erith Town",
    "zh_name": "埃里思镇",
    "country": "England",
    "aliases": [
      "埃里思镇",
      "Erith Town"
    ]
  },
  {
    "id": 8785,
    "name": "Flackwell Heath",
    "zh_name": "弗莱克韦尔希思",
    "country": "England",
    "aliases": [
      "弗莱克韦尔希思",
      "Flackwell Heath"
    ]
  },
  {
    "id": 8789,
    "name": "Garforth Town",
    "zh_name": "加尔福斯",
    "country": "England",
    "aliases": [
      "加尔福斯",
      "Garforth Town"
    ]
  },
  {
    "id": 8841,
    "name": "Knaresborough Town",
    "zh_name": "纳尔斯伯勒",
    "country": "England",
    "aliases": [
      "纳尔斯伯勒",
      "Knaresborough Town"
    ]
  },
  {
    "id": 8866,
    "name": "Lye Town",
    "zh_name": "莱伊",
    "country": "England",
    "aliases": [
      "莱伊",
      "Lye Town"
    ]
  },
  {
    "id": 8884,
    "name": "Northampton ON Chenecks",
    "zh_name": "北安普顿ON",
    "country": "England",
    "aliases": [
      "北安普顿ON",
      "Northampton ON Chenecks"
    ]
  },
  {
    "id": 8885,
    "name": "Northwich Victoria",
    "zh_name": "诺斯维奇",
    "country": "England",
    "aliases": [
      "诺斯维奇",
      "Northwich Victoria"
    ]
  },
  {
    "id": 8900,
    "name": "Portland United",
    "zh_name": "波特兰联",
    "country": "England",
    "aliases": [
      "波特兰联",
      "Portland United"
    ]
  },
  {
    "id": 8907,
    "name": "Reading City",
    "zh_name": "雷丁城",
    "country": "England",
    "aliases": [
      "雷丁城",
      "Reading City"
    ]
  },
  {
    "id": 8909,
    "name": "Redhill",
    "zh_name": "雷德希尔",
    "country": "England",
    "aliases": [
      "雷德希尔",
      "Redhill"
    ]
  },
  {
    "id": 8929,
    "name": "Shepshed Dynamo",
    "zh_name": "谢普希德",
    "country": "England",
    "aliases": [
      "谢普希德",
      "Shepshed Dynamo"
    ]
  },
  {
    "id": 8931,
    "name": "Sherwood Colliery",
    "zh_name": "舍伍德",
    "country": "England",
    "aliases": [
      "舍伍德",
      "Sherwood Colliery"
    ]
  },
  {
    "id": 8945,
    "name": "Sporting Khalsa",
    "zh_name": "卡尔萨体育",
    "country": "England",
    "aliases": [
      "卡尔萨体育",
      "Sporting Khalsa"
    ]
  },
  {
    "id": 8955,
    "name": "Stotfold",
    "zh_name": "斯托特福德",
    "country": "England",
    "aliases": [
      "斯托特福德",
      "Stotfold"
    ]
  },
  {
    "id": 8970,
    "name": "Thornaby",
    "zh_name": "索纳比",
    "country": "England",
    "aliases": [
      "索纳比",
      "Thornaby"
    ]
  },
  {
    "id": 8981,
    "name": "Vauxhall Motors",
    "zh_name": "沃克斯豪尔",
    "country": "England",
    "aliases": [
      "沃克斯豪尔",
      "Vauxhall Motors"
    ]
  },
  {
    "id": 9257,
    "name": "Grasse",
    "zh_name": "格拉斯",
    "country": "France",
    "aliases": [
      "格拉斯",
      "Grasse"
    ]
  },
  {
    "id": 9273,
    "name": "Cournon",
    "zh_name": "库尔农",
    "country": "France",
    "aliases": [
      "库尔农",
      "Cournon"
    ]
  },
  {
    "id": 9289,
    "name": "Lons",
    "zh_name": "隆斯勒索涅",
    "country": "France",
    "aliases": [
      "隆斯勒索涅",
      "Lons"
    ]
  },
  {
    "id": 9291,
    "name": "Marssac SRDT",
    "zh_name": "马萨克",
    "country": "France",
    "aliases": [
      "马萨克",
      "Marssac SRDT"
    ]
  },
  {
    "id": 9296,
    "name": "Nanterre",
    "zh_name": "楠泰尔",
    "country": "France",
    "aliases": [
      "楠泰尔",
      "Nanterre"
    ]
  },
  {
    "id": 9300,
    "name": "Olympique Lumbrois",
    "zh_name": "兰布尔奥林匹克",
    "country": "France",
    "aliases": [
      "兰布尔奥林匹克",
      "Olympique Lumbrois"
    ]
  },
  {
    "id": 9316,
    "name": "Vandœuvre",
    "zh_name": "旺德夫尔",
    "country": "France",
    "aliases": [
      "旺德夫尔",
      "Vandœuvre"
    ]
  },
  {
    "id": 9335,
    "name": "Türkgücü-Ataspor",
    "zh_name": "慕尼黑土耳其力量",
    "country": "Germany",
    "aliases": [
      "慕尼黑土耳其力量",
      "Türkgücü-Ataspor"
    ]
  },
  {
    "id": 9357,
    "name": "Union Fürstenwalde",
    "zh_name": "菲尔斯滕瓦尔德联",
    "country": "Germany",
    "aliases": [
      "菲尔斯滕瓦尔德联",
      "Union Fürstenwalde"
    ]
  },
  {
    "id": 9358,
    "name": "ZFC Meuselwitz",
    "zh_name": "ZFC莫伊塞爾維茨",
    "country": "Germany",
    "aliases": [
      "ZFC莫伊塞爾維茨",
      "ZFC Meuselwitz"
    ]
  },
  {
    "id": 9360,
    "name": "Balingen",
    "zh_name": "巴林根",
    "country": "Germany",
    "aliases": [
      "巴林根",
      "Balingen"
    ]
  },
  {
    "id": 9365,
    "name": "Pirmasens",
    "zh_name": "皮尔马森斯",
    "country": "Germany",
    "aliases": [
      "皮尔马森斯",
      "Pirmasens"
    ]
  },
  {
    "id": 9366,
    "name": "Bergisch Gladbach",
    "zh_name": "贝吉施格拉德巴赫",
    "country": "World",
    "aliases": [
      "贝吉施格拉德巴赫",
      "Bergisch Gladbach"
    ]
  },
  {
    "id": 9375,
    "name": "Wuppertaler SV",
    "zh_name": "伍珀塔尔",
    "country": "Germany",
    "aliases": [
      "伍珀塔尔",
      "Wuppertaler SV"
    ]
  },
  {
    "id": 9377,
    "name": "Sainte-Marienne",
    "zh_name": "圣玛丽安",
    "country": "France",
    "aliases": [
      "圣玛丽安",
      "Sainte-Marienne"
    ]
  },
  {
    "id": 9396,
    "name": "Lealtad",
    "zh_name": "莱阿尔塔德",
    "country": "Spain",
    "aliases": [
      "莱阿尔塔德",
      "Lealtad"
    ]
  },
  {
    "id": 9399,
    "name": "Llagostera",
    "zh_name": "利亚戈斯特拉",
    "country": "Spain",
    "aliases": [
      "利亚戈斯特拉",
      "Llagostera"
    ]
  },
  {
    "id": 9450,
    "name": "Folgore Caratese",
    "zh_name": "福尔戈雷卡拉泰塞",
    "country": "World",
    "aliases": [
      "福尔戈雷卡拉泰塞",
      "Folgore Caratese"
    ]
  },
  {
    "id": 9459,
    "name": "Tritium",
    "zh_name": "特里蒂姆",
    "country": "Italy",
    "aliases": [
      "特里蒂姆",
      "Tritium"
    ]
  },
  {
    "id": 9463,
    "name": "Ambrosiana",
    "zh_name": "维罗纳安布罗西亚纳",
    "country": "Italy",
    "aliases": [
      "维罗纳安布罗西亚纳",
      "Ambrosiana"
    ]
  },
  {
    "id": 9481,
    "name": "Breno",
    "zh_name": "布雷诺",
    "country": "Italy",
    "aliases": [
      "布雷诺",
      "Breno"
    ]
  },
  {
    "id": 9514,
    "name": "Pineto",
    "zh_name": "皮内托",
    "country": "Italy",
    "aliases": [
      "皮内托",
      "Pineto"
    ]
  },
  {
    "id": 9528,
    "name": "Latte Dolce",
    "zh_name": "萨萨里拉泰多尔切",
    "country": "Italy",
    "aliases": [
      "萨萨里拉泰多尔切",
      "Latte Dolce"
    ]
  },
  {
    "id": 9530,
    "name": "Ostia Mare",
    "zh_name": "奥斯蒂亚马雷",
    "country": "World",
    "aliases": [
      "奥斯蒂亚马雷",
      "Ostia Mare"
    ]
  },
  {
    "id": 9534,
    "name": "Torres",
    "zh_name": "托雷斯",
    "country": "Italy",
    "aliases": [
      "托雷斯",
      "Torres"
    ]
  },
  {
    "id": 9544,
    "name": "Gelbison",
    "zh_name": "杰尔比松",
    "country": "Italy",
    "aliases": [
      "杰尔比松",
      "Gelbison"
    ]
  },
  {
    "id": 9619,
    "name": "Caudal",
    "zh_name": "考达尔",
    "country": "Spain",
    "aliases": [
      "考达尔",
      "Caudal"
    ]
  },
  {
    "id": 9620,
    "name": "Ceares",
    "zh_name": "塞亚雷斯",
    "country": "Spain",
    "aliases": [
      "塞亚雷斯",
      "Ceares"
    ]
  },
  {
    "id": 9640,
    "name": "Cartes",
    "zh_name": "卡尔特斯",
    "country": "Spain",
    "aliases": [
      "卡尔特斯",
      "Cartes"
    ]
  },
  {
    "id": 9684,
    "name": "Roda",
    "zh_name": "罗达",
    "country": "Spain",
    "aliases": [
      "罗达",
      "Roda"
    ]
  },
  {
    "id": 9687,
    "name": "Alzira",
    "zh_name": "阿尔西拉",
    "country": "Spain",
    "aliases": [
      "阿尔西拉",
      "Alzira"
    ]
  },
  {
    "id": 9694,
    "name": "Jove Español",
    "zh_name": "祖维艾斯潘诺",
    "country": "Spain",
    "aliases": [
      "祖维艾斯潘诺",
      "Jove Español"
    ]
  },
  {
    "id": 9712,
    "name": "Móstoles",
    "zh_name": "莫斯托莱斯",
    "country": "Spain",
    "aliases": [
      "莫斯托莱斯",
      "Móstoles"
    ]
  },
  {
    "id": 9718,
    "name": "Trival Valderas",
    "zh_name": "特里瓦尔瓦尔德拉斯",
    "country": "Spain",
    "aliases": [
      "特里瓦尔瓦尔德拉斯",
      "Trival Valderas"
    ]
  },
  {
    "id": 9719,
    "name": "Unión Adarve",
    "zh_name": "阿达尔韦联",
    "country": "Spain",
    "aliases": [
      "阿达尔韦联",
      "Unión Adarve"
    ]
  },
  {
    "id": 9739,
    "name": "Vélez",
    "zh_name": "贝莱斯",
    "country": "Spain",
    "aliases": [
      "贝莱斯",
      "Vélez"
    ]
  },
  {
    "id": 9744,
    "name": "El Ejido",
    "zh_name": "埃尔埃希多",
    "country": "Spain",
    "aliases": [
      "埃尔埃希多",
      "El Ejido"
    ]
  },
  {
    "id": 9754,
    "name": "Torreperogil",
    "zh_name": "托雷佩罗希尔",
    "country": "Spain",
    "aliases": [
      "托雷佩罗希尔",
      "Torreperogil"
    ]
  },
  {
    "id": 9758,
    "name": "Coria CF",
    "zh_name": "里约科里亚",
    "country": "Spain",
    "aliases": [
      "里约科里亚",
      "Coria CF"
    ]
  },
  {
    "id": 9776,
    "name": "Constància",
    "zh_name": "康斯坦西亚",
    "country": "Spain",
    "aliases": [
      "康斯坦西亚",
      "Constància"
    ]
  },
  {
    "id": 9796,
    "name": "La Cuadra",
    "zh_name": "拉夸德拉",
    "country": "Spain",
    "aliases": [
      "拉夸德拉",
      "La Cuadra"
    ]
  },
  {
    "id": 9833,
    "name": "Llerenense",
    "zh_name": "列雷嫩塞",
    "country": "Spain",
    "aliases": [
      "列雷嫩塞",
      "Llerenense"
    ]
  },
  {
    "id": 9835,
    "name": "Montijo",
    "zh_name": "蒙蒂霍",
    "country": "Spain",
    "aliases": [
      "蒙蒂霍",
      "Montijo"
    ]
  },
  {
    "id": 9848,
    "name": "Corellano",
    "zh_name": "科雷利亚诺",
    "country": "Spain",
    "aliases": [
      "科雷利亚诺",
      "Corellano"
    ]
  },
  {
    "id": 9905,
    "name": "Manchego",
    "zh_name": "曼切戈",
    "country": "Spain",
    "aliases": [
      "曼切戈",
      "Manchego"
    ]
  },
  {
    "id": 9907,
    "name": "Tarancón",
    "zh_name": "塔兰孔",
    "country": "Spain",
    "aliases": [
      "塔兰孔",
      "Tarancón"
    ]
  },
  {
    "id": 9908,
    "name": "Toledo",
    "zh_name": "托莱多",
    "country": "Spain",
    "aliases": [
      "托莱多",
      "Toledo"
    ]
  },
  {
    "id": 9919,
    "name": "Bourges 18",
    "zh_name": "布尔日18",
    "country": "France",
    "aliases": [
      "布尔日18",
      "Bourges 18"
    ]
  },
  {
    "id": 9931,
    "name": "Balagne",
    "zh_name": "巴拉涅",
    "country": "France",
    "aliases": [
      "巴拉涅",
      "Balagne"
    ]
  },
  {
    "id": 9941,
    "name": "Valdahon Vercel",
    "zh_name": "瓦尔达洪",
    "country": "France",
    "aliases": [
      "瓦尔达洪",
      "Valdahon Vercel"
    ]
  },
  {
    "id": 9947,
    "name": "Muret",
    "zh_name": "米雷",
    "country": "France",
    "aliases": [
      "米雷",
      "Muret"
    ]
  },
  {
    "id": 9963,
    "name": "Ivry",
    "zh_name": "伊夫里",
    "country": "France",
    "aliases": [
      "伊夫里",
      "Ivry"
    ]
  },
  {
    "id": 9968,
    "name": "Ain Sud",
    "zh_name": "安省南部",
    "country": "France",
    "aliases": [
      "安省南部",
      "Ain Sud"
    ]
  },
  {
    "id": 9997,
    "name": "Atlético Alagoinhas",
    "zh_name": "阿拉戈伊尼亚斯竞技",
    "country": "Brazil",
    "aliases": [
      "阿拉戈伊尼亚斯竞技",
      "Atlético Alagoinhas"
    ]
  },
  {
    "id": 9999,
    "name": "CEOV Operário",
    "zh_name": "CEOV工人",
    "country": "Brazil",
    "aliases": [
      "CEOV工人",
      "CEOV Operário"
    ]
  },
  {
    "id": 10002,
    "name": "Lagarto",
    "zh_name": "拉加尔图",
    "country": "Brazil",
    "aliases": [
      "拉加尔图",
      "Lagarto"
    ]
  },
  {
    "id": 10004,
    "name": "São Luiz",
    "zh_name": "圣路易斯",
    "country": "Brazil",
    "aliases": [
      "圣路易斯",
      "São Luiz"
    ]
  },
  {
    "id": 10131,
    "name": "Hyochang",
    "zh_name": "孝昌",
    "country": "South-Korea",
    "aliases": [
      "孝昌",
      "Hyochang"
    ]
  },
  {
    "id": 10159,
    "name": "Nuneaton Town",
    "zh_name": "纳尼顿",
    "country": "England",
    "aliases": [
      "纳尼顿",
      "Nuneaton Town"
    ]
  },
  {
    "id": 10161,
    "name": "Vénus",
    "zh_name": "大溪地维纳斯",
    "country": "France",
    "aliases": [
      "大溪地维纳斯",
      "Vénus"
    ]
  },
  {
    "id": 10195,
    "name": "South Africa U23",
    "zh_name": "南非U23",
    "country": "World",
    "aliases": [
      "南非U23",
      "South Africa U23"
    ]
  },
  {
    "id": 10210,
    "name": "Weston Bears",
    "zh_name": "韦斯顿熊",
    "country": "Australia",
    "aliases": [
      "韦斯顿熊",
      "Weston Bears"
    ]
  },
  {
    "id": 10217,
    "name": "Lions",
    "zh_name": "昆士兰狮",
    "country": "Australia",
    "aliases": [
      "昆士兰狮",
      "Lions"
    ]
  },
  {
    "id": 10220,
    "name": "Olympic",
    "zh_name": "布里斯班奥林匹克",
    "country": "World",
    "aliases": [
      "布里斯班奥林匹克",
      "Olympic"
    ]
  },
  {
    "id": 10289,
    "name": "Italy U20",
    "zh_name": "意大利U20",
    "country": "Italy",
    "aliases": [
      "意大利U20",
      "Italy U20"
    ]
  },
  {
    "id": 10309,
    "name": "England U20",
    "zh_name": "英格兰U20",
    "country": "England",
    "aliases": [
      "英格兰U20",
      "England U20"
    ]
  },
  {
    "id": 10312,
    "name": "Iran U20",
    "zh_name": "伊朗U20",
    "country": "Iran",
    "aliases": [
      "伊朗U20",
      "Iran U20"
    ]
  },
  {
    "id": 10344,
    "name": "Russia U19",
    "zh_name": "俄罗斯U19",
    "country": "Russia",
    "aliases": [
      "俄罗斯U19",
      "Russia U19"
    ]
  },
  {
    "id": 10369,
    "name": "Liechtenstein U19",
    "zh_name": "列支敦士登U19",
    "country": "Liechtenstein",
    "aliases": [
      "列支敦士登U19",
      "Liechtenstein U19"
    ]
  },
  {
    "id": 10371,
    "name": "Luxembourg U19",
    "zh_name": "卢森堡U19",
    "country": "World",
    "aliases": [
      "卢森堡U19",
      "Luxembourg U19"
    ]
  },
  {
    "id": 10373,
    "name": "Moldova U19",
    "zh_name": "摩尔多瓦U19",
    "country": "Poland",
    "aliases": [
      "摩尔多瓦U19",
      "Moldova U19"
    ]
  },
  {
    "id": 10544,
    "name": "Slovan Bratislava II",
    "zh_name": "布拉迪斯B队",
    "country": "Slovakia",
    "aliases": [
      "布拉迪斯B队",
      "Slovan Bratislava II"
    ]
  },
  {
    "id": 10545,
    "name": "Šamorín",
    "zh_name": "沙莫林",
    "country": "Slovakia",
    "aliases": [
      "沙莫林",
      "Šamorín"
    ]
  },
  {
    "id": 10552,
    "name": "Lokomotíva Zvolen",
    "zh_name": "兹沃伦火车头",
    "country": "Slovakia",
    "aliases": [
      "兹沃伦火车头",
      "Lokomotíva Zvolen"
    ]
  },
  {
    "id": 10690,
    "name": "Rio Branco ES",
    "zh_name": "里奥布兰科ES",
    "country": "Brazil",
    "aliases": [
      "里奥布兰科ES",
      "Rio Branco ES"
    ]
  },
  {
    "id": 10853,
    "name": "Independência",
    "zh_name": "独立",
    "country": "Brazil",
    "aliases": [
      "独立",
      "Independência"
    ]
  },
  {
    "id": 10861,
    "name": "Independente AP",
    "zh_name": "阿马帕独立",
    "country": "Brazil",
    "aliases": [
      "阿马帕独立",
      "Independente AP"
    ]
  },
  {
    "id": 10949,
    "name": "Nepal U23",
    "zh_name": "尼泊尔U23",
    "country": "World",
    "aliases": [
      "尼泊尔U23",
      "Nepal U23"
    ]
  },
  {
    "id": 10950,
    "name": "Oman U23",
    "zh_name": "阿曼亚运男足",
    "country": "Oman",
    "aliases": [
      "阿曼亚运男足",
      "Oman U23"
    ]
  },
  {
    "id": 11200,
    "name": "Oberwart",
    "zh_name": "奥博瓦特",
    "country": "Austria",
    "aliases": [
      "奥博瓦特",
      "Oberwart"
    ]
  },
  {
    "id": 11283,
    "name": "Caerphilly Athletic",
    "zh_name": "卡菲利竞技",
    "country": "Wales",
    "aliases": [
      "卡菲利竞技",
      "Caerphilly Athletic"
    ]
  },
  {
    "id": 11292,
    "name": "Mochdre Sports",
    "zh_name": "莫赫德雷体育",
    "country": "Wales",
    "aliases": [
      "莫赫德雷体育",
      "Mochdre Sports"
    ]
  },
  {
    "id": 11400,
    "name": "Kanazawa Seiryo Uni",
    "zh_name": "金泽星棱大学",
    "country": "Japan",
    "aliases": [
      "金泽星棱大学",
      "Kanazawa Seiryo Uni"
    ]
  },
  {
    "id": 11402,
    "name": "Komazawa University",
    "zh_name": "驹泽大学",
    "country": "Japan",
    "aliases": [
      "驹泽大学",
      "Komazawa University"
    ]
  },
  {
    "id": 11418,
    "name": "Kumamoto Teachers",
    "zh_name": "熊本教师",
    "country": "Japan",
    "aliases": [
      "熊本教师",
      "Kumamoto Teachers"
    ]
  },
  {
    "id": 11462,
    "name": "Takamatsu High School",
    "zh_name": "高松商业高校",
    "country": "Japan",
    "aliases": [
      "高松商业高校",
      "Takamatsu High School"
    ]
  },
  {
    "id": 11566,
    "name": "Sundby",
    "zh_name": "松比",
    "country": "Denmark",
    "aliases": [
      "松比",
      "Sundby"
    ]
  },
  {
    "id": 11671,
    "name": "Piteå",
    "zh_name": "皮特奥",
    "country": "Sweden",
    "aliases": [
      "皮特奥",
      "Piteå"
    ]
  },
  {
    "id": 11991,
    "name": "Holmesdale",
    "zh_name": "霍姆斯代尔",
    "country": "England",
    "aliases": [
      "霍姆斯代尔",
      "Holmesdale"
    ]
  },
  {
    "id": 11996,
    "name": "Ipswich Wanderers",
    "zh_name": "伊普斯维奇流浪者",
    "country": "England",
    "aliases": [
      "伊普斯维奇流浪者",
      "Ipswich Wanderers"
    ]
  },
  {
    "id": 12028,
    "name": "Sileby Rangers",
    "zh_name": "赛利比",
    "country": "England",
    "aliases": [
      "赛利比",
      "Sileby Rangers"
    ]
  },
  {
    "id": 12059,
    "name": "Croydon Athletic",
    "zh_name": "克罗伊登竞技",
    "country": "England",
    "aliases": [
      "克罗伊登竞技",
      "Croydon Athletic"
    ]
  },
  {
    "id": 12104,
    "name": "London Lions",
    "zh_name": "伦敦狮",
    "country": "England",
    "aliases": [
      "伦敦狮",
      "London Lions"
    ]
  },
  {
    "id": 12118,
    "name": "Wells City",
    "zh_name": "韦尔斯城",
    "country": "England",
    "aliases": [
      "韦尔斯城",
      "Wells City"
    ]
  },
  {
    "id": 12268,
    "name": "Regar-TadAZ",
    "zh_name": "雷加塔吉冶铝",
    "country": "Tajikistan",
    "aliases": [
      "雷加塔吉冶铝",
      "Regar-TadAZ"
    ]
  },
  {
    "id": 12290,
    "name": "Araguaína",
    "zh_name": "阿拉瓜伊纳",
    "country": "Brazil",
    "aliases": [
      "阿拉瓜伊纳",
      "Araguaína"
    ]
  },
  {
    "id": 12312,
    "name": "Dubočica",
    "zh_name": "杜博契察",
    "country": "Serbia",
    "aliases": [
      "杜博契察",
      "Dubočica"
    ]
  },
  {
    "id": 12319,
    "name": "Jedinstvo Ub",
    "zh_name": "乌布耶丁斯托沃",
    "country": "Serbia",
    "aliases": [
      "乌布耶丁斯托沃",
      "Jedinstvo Ub"
    ]
  },
  {
    "id": 12513,
    "name": "Mexico W U17",
    "zh_name": "墨西哥女足U17",
    "country": "Mexico",
    "aliases": [
      "墨西哥女足U17",
      "Mexico W U17"
    ]
  },
  {
    "id": 12517,
    "name": "Paraguay U17",
    "zh_name": "巴拉圭U17",
    "country": "Paraguay",
    "aliases": [
      "巴拉圭U17",
      "Paraguay U17"
    ]
  },
  {
    "id": 12585,
    "name": "Stockholm Internazionale",
    "zh_name": "斯德哥尔摩国际",
    "country": "Sweden",
    "aliases": [
      "斯德哥尔摩国际",
      "Stockholm Internazionale"
    ]
  },
  {
    "id": 12586,
    "name": "Friska Viljor",
    "zh_name": "弗里斯卡维尔约尔",
    "country": "Sweden",
    "aliases": [
      "弗里斯卡维尔约尔",
      "Friska Viljor"
    ]
  },
  {
    "id": 12601,
    "name": "Olympic",
    "zh_name": "马尔默奥林匹克",
    "country": "Sweden",
    "aliases": [
      "马尔默奥林匹克",
      "Olympic"
    ]
  },
  {
    "id": 12609,
    "name": "Västra Frölunda",
    "zh_name": "西弗罗伦达",
    "country": "Sweden",
    "aliases": [
      "西弗罗伦达",
      "Västra Frölunda"
    ]
  },
  {
    "id": 12742,
    "name": "Borussia Hildesheim",
    "zh_name": "希尔德斯海姆",
    "country": "Germany",
    "aliases": [
      "希尔德斯海姆",
      "Borussia Hildesheim"
    ]
  },
  {
    "id": 12747,
    "name": "Budissa Bautzen",
    "zh_name": "包岑布迪萨",
    "country": "World",
    "aliases": [
      "包岑布迪萨",
      "Budissa Bautzen"
    ]
  },
  {
    "id": 12754,
    "name": "Düren Merzenich",
    "zh_name": "迪伦梅尔策尼希",
    "country": "Germany",
    "aliases": [
      "迪伦梅尔策尼希",
      "Düren Merzenich"
    ]
  },
  {
    "id": 12757,
    "name": "Eintracht Bamberg",
    "zh_name": "班贝格",
    "country": "World",
    "aliases": [
      "班贝格",
      "Eintracht Bamberg"
    ]
  },
  {
    "id": 12758,
    "name": "Eintracht Celle",
    "zh_name": "策勒",
    "country": "Germany",
    "aliases": [
      "策勒",
      "Eintracht Celle"
    ]
  },
  {
    "id": 12762,
    "name": "Eltersdorf",
    "zh_name": "埃尔特斯多夫",
    "country": "World",
    "aliases": [
      "埃尔特斯多夫",
      "Eltersdorf"
    ]
  },
  {
    "id": 12804,
    "name": "Kickers Emden",
    "zh_name": "埃姆登踢球者",
    "country": "World",
    "aliases": [
      "埃姆登踢球者",
      "Kickers Emden"
    ]
  },
  {
    "id": 12814,
    "name": "Meinerzhagen",
    "zh_name": "迈讷茨哈根",
    "country": "Germany",
    "aliases": [
      "迈讷茨哈根",
      "Meinerzhagen"
    ]
  },
  {
    "id": 12822,
    "name": "Oberachern",
    "zh_name": "奥伯阿赫恩",
    "country": "Germany",
    "aliases": [
      "奥伯阿赫恩",
      "Oberachern"
    ]
  },
  {
    "id": 12825,
    "name": "Os",
    "zh_name": "奥斯图恩",
    "country": "Norway",
    "aliases": [
      "奥斯图恩",
      "Os"
    ]
  },
  {
    "id": 12847,
    "name": "SSVg Velbert",
    "zh_name": "费尔伯特",
    "country": "World",
    "aliases": [
      "费尔伯特",
      "SSVg Velbert"
    ]
  },
  {
    "id": 12874,
    "name": "Tasmania Berlin",
    "zh_name": "塔斯马尼亚柏林",
    "country": "World",
    "aliases": [
      "塔斯马尼亚柏林",
      "Tasmania Berlin"
    ]
  },
  {
    "id": 12880,
    "name": "Todesfelde",
    "zh_name": "托德斯费尔德",
    "country": "Germany",
    "aliases": [
      "托德斯费尔德",
      "Todesfelde"
    ]
  },
  {
    "id": 12888,
    "name": "VfL Oldenburg",
    "zh_name": "VfL奥尔登堡",
    "country": "Germany",
    "aliases": [
      "VfL奥尔登堡",
      "VfL Oldenburg"
    ]
  },
  {
    "id": 12916,
    "name": "GAS",
    "zh_name": "罗赖马GAS",
    "country": "Brazil",
    "aliases": [
      "罗赖马GAS",
      "GAS"
    ]
  },
  {
    "id": 12939,
    "name": "Azuriz",
    "zh_name": "阿祖里兹",
    "country": "Brazil",
    "aliases": [
      "阿祖里兹",
      "Azuriz"
    ]
  },
  {
    "id": 13089,
    "name": "Maracanã",
    "zh_name": "马拉卡纳",
    "country": "Brazil",
    "aliases": [
      "马拉卡纳",
      "Maracanã"
    ]
  },
  {
    "id": 13094,
    "name": "Piauí",
    "zh_name": "皮奥伊",
    "country": "Brazil",
    "aliases": [
      "皮奥伊",
      "Piauí"
    ]
  },
  {
    "id": 13115,
    "name": "Sampaio Corrêa RJ",
    "zh_name": "里约桑帕约科雷亚",
    "country": "Brazil",
    "aliases": [
      "里约桑帕约科雷亚",
      "Sampaio Corrêa RJ"
    ]
  },
  {
    "id": 13134,
    "name": "Capital",
    "zh_name": "首都",
    "country": "Brazil",
    "aliases": [
      "首都",
      "Capital"
    ]
  },
  {
    "id": 13309,
    "name": "Esan Pattaya",
    "zh_name": "伊桑芭堤雅",
    "country": "Thailand",
    "aliases": [
      "伊桑芭堤雅",
      "Esan Pattaya"
    ]
  },
  {
    "id": 13584,
    "name": "Luçon",
    "zh_name": "吕松",
    "country": "France",
    "aliases": [
      "吕松",
      "Luçon"
    ]
  },
  {
    "id": 13585,
    "name": "Carquefou",
    "zh_name": "卡尔克富",
    "country": "France",
    "aliases": [
      "卡尔克富",
      "Carquefou"
    ]
  },
  {
    "id": 13592,
    "name": "Brétigny Foot",
    "zh_name": "布雷蒂尼",
    "country": "France",
    "aliases": [
      "布雷蒂尼",
      "Brétigny Foot"
    ]
  },
  {
    "id": 13604,
    "name": "Guéret",
    "zh_name": "盖雷",
    "country": "France",
    "aliases": [
      "盖雷",
      "Guéret"
    ]
  },
  {
    "id": 13612,
    "name": "Mainvilliers",
    "zh_name": "曼维利耶",
    "country": "France",
    "aliases": [
      "曼维利耶",
      "Mainvilliers"
    ]
  },
  {
    "id": 13615,
    "name": "Noisy-le-Sec",
    "zh_name": "努瓦西勒塞克",
    "country": "France",
    "aliases": [
      "努瓦西勒塞克",
      "Noisy-le-Sec"
    ]
  },
  {
    "id": 13616,
    "name": "Orvault SF",
    "zh_name": "奥沃",
    "country": "France",
    "aliases": [
      "奥沃",
      "Orvault SF"
    ]
  },
  {
    "id": 13659,
    "name": "Morhange",
    "zh_name": "莫朗日",
    "country": "France",
    "aliases": [
      "莫朗日",
      "Morhange"
    ]
  },
  {
    "id": 13663,
    "name": "RC Vichy",
    "zh_name": "维希竞技",
    "country": "France",
    "aliases": [
      "维希竞技",
      "RC Vichy"
    ]
  },
  {
    "id": 13675,
    "name": "Villerupt Thil",
    "zh_name": "维勒吕普蒂尔",
    "country": "France",
    "aliases": [
      "维勒吕普蒂尔",
      "Villerupt Thil"
    ]
  },
  {
    "id": 13679,
    "name": "Avenir Sportif de Gouzon",
    "zh_name": "古宗",
    "country": "France",
    "aliases": [
      "古宗",
      "Avenir Sportif de Gouzon"
    ]
  },
  {
    "id": 13688,
    "name": "Juventus Papus",
    "zh_name": "图卢兹帕皮尤文",
    "country": "France",
    "aliases": [
      "图卢兹帕皮尤文",
      "Juventus Papus"
    ]
  },
  {
    "id": 13697,
    "name": "Marboz",
    "zh_name": "马尔博",
    "country": "France",
    "aliases": [
      "马尔博",
      "Marboz"
    ]
  },
  {
    "id": 13709,
    "name": "Roche Saint-Genest",
    "zh_name": "罗什圣热内斯特",
    "country": "France",
    "aliases": [
      "罗什圣热内斯特",
      "Roche Saint-Genest"
    ]
  },
  {
    "id": 13731,
    "name": "Illzach Modenheim",
    "zh_name": "伊尔扎克",
    "country": "France",
    "aliases": [
      "伊尔扎克",
      "Illzach Modenheim"
    ]
  },
  {
    "id": 13734,
    "name": "Lesquin",
    "zh_name": "勒坎",
    "country": "France",
    "aliases": [
      "勒坎",
      "Lesquin"
    ]
  },
  {
    "id": 13739,
    "name": "Montmorillon",
    "zh_name": "蒙莫里永",
    "country": "France",
    "aliases": [
      "蒙莫里永",
      "Montmorillon"
    ]
  },
  {
    "id": 13742,
    "name": "Nord Lozère",
    "zh_name": "北洛泽尔",
    "country": "France",
    "aliases": [
      "北洛泽尔",
      "Nord Lozère"
    ]
  },
  {
    "id": 13745,
    "name": "Quetigny",
    "zh_name": "屈埃蒂尼",
    "country": "France",
    "aliases": [
      "屈埃蒂尼",
      "Quetigny"
    ]
  },
  {
    "id": 13753,
    "name": "Vitry",
    "zh_name": "维特里",
    "country": "France",
    "aliases": [
      "维特里",
      "Vitry"
    ]
  },
  {
    "id": 13780,
    "name": "Longuenesse",
    "zh_name": "隆格内斯",
    "country": "France",
    "aliases": [
      "隆格内斯",
      "Longuenesse"
    ]
  },
  {
    "id": 13935,
    "name": "Sportfreunde Siegen",
    "zh_name": "锡根",
    "country": "World",
    "aliases": [
      "锡根",
      "Sportfreunde Siegen"
    ]
  },
  {
    "id": 14007,
    "name": "Primorje",
    "zh_name": "普里莫里耶",
    "country": "Slovenia",
    "aliases": [
      "普里莫里耶",
      "Primorje"
    ]
  },
  {
    "id": 14058,
    "name": "Malženice",
    "zh_name": "马尔热尼采",
    "country": "Slovakia",
    "aliases": [
      "马尔热尼采",
      "Malženice"
    ]
  },
  {
    "id": 14061,
    "name": "Nové Zámky",
    "zh_name": "新扎姆基",
    "country": "Slovakia",
    "aliases": [
      "新扎姆基",
      "Nové Zámky"
    ]
  },
  {
    "id": 14068,
    "name": "Humenné",
    "zh_name": "胡门内",
    "country": "Slovakia",
    "aliases": [
      "胡门内",
      "Humenné"
    ]
  },
  {
    "id": 14092,
    "name": "Čadca",
    "zh_name": "恰德察",
    "country": "Slovakia",
    "aliases": [
      "恰德察",
      "Čadca"
    ]
  },
  {
    "id": 14102,
    "name": "Kingborough Lions",
    "zh_name": "金伯勒狮",
    "country": "Australia",
    "aliases": [
      "金伯勒狮",
      "Kingborough Lions"
    ]
  },
  {
    "id": 14227,
    "name": "AWC",
    "zh_name": "维亨AWC",
    "country": "Netherlands",
    "aliases": [
      "维亨AWC",
      "AWC"
    ]
  },
  {
    "id": 14232,
    "name": "Erp",
    "zh_name": "埃尔普",
    "country": "Netherlands",
    "aliases": [
      "埃尔普",
      "Erp"
    ]
  },
  {
    "id": 14242,
    "name": "Venray",
    "zh_name": "芬赖",
    "country": "Netherlands",
    "aliases": [
      "芬赖",
      "Venray"
    ]
  },
  {
    "id": 14416,
    "name": "Millbrook",
    "zh_name": "米尔布鲁克",
    "country": "England",
    "aliases": [
      "米尔布鲁克",
      "Millbrook"
    ]
  },
  {
    "id": 14428,
    "name": "Wythenshawe Amateurs",
    "zh_name": "威森肖业余",
    "country": "England",
    "aliases": [
      "威森肖业余",
      "Wythenshawe Amateurs"
    ]
  },
  {
    "id": 14512,
    "name": "Nordlingen",
    "zh_name": "讷德林根",
    "country": "World",
    "aliases": [
      "讷德林根",
      "Nordlingen"
    ]
  },
  {
    "id": 14621,
    "name": "Ansbach",
    "zh_name": "安斯巴赫",
    "country": "World",
    "aliases": [
      "安斯巴赫",
      "Ansbach"
    ]
  },
  {
    "id": 14629,
    "name": "BW Lohne",
    "zh_name": "蓝白洛讷",
    "country": "Germany",
    "aliases": [
      "蓝白洛讷",
      "BW Lohne"
    ]
  },
  {
    "id": 14635,
    "name": "Bersenbrück",
    "zh_name": "贝尔森布吕克",
    "country": "Germany",
    "aliases": [
      "贝尔森布吕克",
      "Bersenbrück"
    ]
  },
  {
    "id": 14713,
    "name": "Krieschow",
    "zh_name": "克里绍",
    "country": "Germany",
    "aliases": [
      "克里绍",
      "Krieschow"
    ]
  },
  {
    "id": 14716,
    "name": "LONGA '30",
    "zh_name": "利希滕福德隆加30",
    "country": "Netherlands",
    "aliases": [
      "利希滕福德隆加30",
      "LONGA '30"
    ]
  },
  {
    "id": 14754,
    "name": "RSV Eintracht",
    "zh_name": "RSV法兰克福",
    "country": "Germany",
    "aliases": [
      "RSV法兰克福",
      "RSV Eintracht"
    ]
  },
  {
    "id": 14762,
    "name": "Rostocker FC",
    "zh_name": "罗斯托克FC",
    "country": "Germany",
    "aliases": [
      "罗斯托克FC",
      "Rostocker FC"
    ]
  },
  {
    "id": 14775,
    "name": "Saint-Apollinaire",
    "zh_name": "圣阿波利奈尔",
    "country": "France",
    "aliases": [
      "圣阿波利奈尔",
      "Saint-Apollinaire"
    ]
  },
  {
    "id": 14787,
    "name": "Spelle-Venhaus",
    "zh_name": "施佩勒文豪斯",
    "country": "World",
    "aliases": [
      "施佩勒文豪斯",
      "Spelle-Venhaus"
    ]
  },
  {
    "id": 14826,
    "name": "Westfalia Rhynern",
    "zh_name": "威斯特法伦里讷恩",
    "country": "Germany",
    "aliases": [
      "威斯特法伦里讷恩",
      "Westfalia Rhynern"
    ]
  },
  {
    "id": 15121,
    "name": "Velay",
    "zh_name": "韦莱",
    "country": "France",
    "aliases": [
      "韦莱",
      "Velay"
    ]
  },
  {
    "id": 15208,
    "name": "Madalena",
    "zh_name": "马达莱纳",
    "country": "Portugal",
    "aliases": [
      "马达莱纳",
      "Madalena"
    ]
  },
  {
    "id": 15212,
    "name": "Artista Asama",
    "zh_name": "浅间艺者",
    "country": "Japan",
    "aliases": [
      "浅间艺者",
      "Artista Asama"
    ]
  },
  {
    "id": 15214,
    "name": "EV Internacional",
    "zh_name": "EV国际",
    "country": "Japan",
    "aliases": [
      "EV国际",
      "EV Internacional"
    ]
  },
  {
    "id": 15218,
    "name": "Tokoha University",
    "zh_name": "常叶大学",
    "country": "Japan",
    "aliases": [
      "常叶大学",
      "Tokoha University"
    ]
  },
  {
    "id": 15219,
    "name": "Yonago Genki",
    "zh_name": "米子元气",
    "country": "Japan",
    "aliases": [
      "米子元气",
      "Yonago Genki"
    ]
  },
  {
    "id": 15221,
    "name": "Nagara Club",
    "zh_name": "长良",
    "country": "Japan",
    "aliases": [
      "长良",
      "Nagara Club"
    ]
  },
  {
    "id": 15284,
    "name": "Udon United",
    "zh_name": "乌隆联",
    "country": "Thailand",
    "aliases": [
      "乌隆联",
      "Udon United"
    ]
  },
  {
    "id": 15295,
    "name": "Karlovac 1919",
    "zh_name": "卡尔洛瓦茨1919",
    "country": "Croatia",
    "aliases": [
      "卡尔洛瓦茨1919",
      "Karlovac 1919"
    ]
  },
  {
    "id": 15309,
    "name": "Castilleja",
    "zh_name": "卡斯蒂列哈",
    "country": "Spain",
    "aliases": [
      "卡斯蒂列哈",
      "Castilleja"
    ]
  },
  {
    "id": 15310,
    "name": "La Palma",
    "zh_name": "拉帕尔马",
    "country": "Spain",
    "aliases": [
      "拉帕尔马",
      "La Palma"
    ]
  },
  {
    "id": 15315,
    "name": "La Unión Atlético",
    "zh_name": "拉乌尼昂",
    "country": "Spain",
    "aliases": [
      "拉乌尼昂",
      "La Unión Atlético"
    ]
  },
  {
    "id": 15319,
    "name": "Chinato",
    "zh_name": "奇纳托",
    "country": "Spain",
    "aliases": [
      "奇纳托",
      "Chinato"
    ]
  },
  {
    "id": 15322,
    "name": "River Ega",
    "zh_name": "埃加河",
    "country": "Spain",
    "aliases": [
      "埃加河",
      "River Ega"
    ]
  },
  {
    "id": 15334,
    "name": "Real Titánico",
    "zh_name": "皇家蒂塔尼科",
    "country": "Spain",
    "aliases": [
      "皇家蒂塔尼科",
      "Real Titánico"
    ]
  },
  {
    "id": 15345,
    "name": "Montañesa",
    "zh_name": "蒙塔涅萨",
    "country": "Spain",
    "aliases": [
      "蒙塔涅萨",
      "Montañesa"
    ]
  },
  {
    "id": 15351,
    "name": "Móstoles CF",
    "zh_name": "莫斯托莱斯CF",
    "country": "Spain",
    "aliases": [
      "莫斯托莱斯CF",
      "Móstoles CF"
    ]
  },
  {
    "id": 15354,
    "name": "Colegios Diocesanos",
    "zh_name": "教区学院",
    "country": "Spain",
    "aliases": [
      "教区学院",
      "Colegios Diocesanos"
    ]
  },
  {
    "id": 15472,
    "name": "Arucas",
    "zh_name": "阿鲁卡斯",
    "country": "Spain",
    "aliases": [
      "阿鲁卡斯",
      "Arucas"
    ]
  },
  {
    "id": 15523,
    "name": "AUGC Deportiva",
    "zh_name": "休达国民警卫队体育",
    "country": "Spain",
    "aliases": [
      "休达国民警卫队体育",
      "AUGC Deportiva"
    ]
  },
  {
    "id": 15525,
    "name": "CF Rusadir",
    "zh_name": "鲁萨迪尔",
    "country": "Spain",
    "aliases": [
      "鲁萨迪尔",
      "CF Rusadir"
    ]
  },
  {
    "id": 15526,
    "name": "Miengo",
    "zh_name": "米恩戈",
    "country": "Spain",
    "aliases": [
      "米恩戈",
      "Miengo"
    ]
  },
  {
    "id": 15587,
    "name": "Grand Santi",
    "zh_name": "大桑蒂",
    "country": "France",
    "aliases": [
      "大桑蒂",
      "Grand Santi"
    ]
  },
  {
    "id": 15588,
    "name": "Pamandzi",
    "zh_name": "帕芒济",
    "country": "France",
    "aliases": [
      "帕芒济",
      "Pamandzi"
    ]
  },
  {
    "id": 15606,
    "name": "IAPE",
    "zh_name": "马拉尼昂IAPE",
    "country": "Brazil",
    "aliases": [
      "马拉尼昂IAPE",
      "IAPE"
    ]
  },
  {
    "id": 15623,
    "name": "San Marino W",
    "zh_name": "圣马力诺女足",
    "country": "World",
    "aliases": [
      "圣马力诺女足",
      "San Marino W"
    ]
  },
  {
    "id": 16078,
    "name": "HEBC",
    "zh_name": "汉堡HEBC",
    "country": "Germany",
    "aliases": [
      "汉堡HEBC",
      "HEBC"
    ]
  },
  {
    "id": 16158,
    "name": "Schaan II",
    "zh_name": "沙恩B队",
    "country": "Liechtenstein",
    "aliases": [
      "沙恩B队",
      "Schaan II"
    ]
  },
  {
    "id": 16255,
    "name": "Sokół Kleczew",
    "zh_name": "克莱切夫猎鹰",
    "country": "Poland",
    "aliases": [
      "克莱切夫猎鹰",
      "Sokół Kleczew"
    ]
  },
  {
    "id": 16267,
    "name": "Korona Kielce II",
    "zh_name": "凯尔采科罗纳B队",
    "country": "Poland",
    "aliases": [
      "凯尔采科罗纳B队",
      "Korona Kielce II"
    ]
  },
  {
    "id": 16269,
    "name": "Podlasie Biała Podlaska",
    "zh_name": "比亚瓦波德拉斯卡",
    "country": "World",
    "aliases": [
      "比亚瓦波德拉斯卡",
      "Podlasie Biała Podlaska"
    ]
  },
  {
    "id": 16279,
    "name": "CSM Satu Mare",
    "zh_name": "萨图马雷",
    "country": "World",
    "aliases": [
      "萨图马雷",
      "CSM Satu Mare"
    ]
  },
  {
    "id": 16303,
    "name": "Korotan Prevalje",
    "zh_name": "普雷瓦列科罗坦",
    "country": "Slovenia",
    "aliases": [
      "普雷瓦列科罗坦",
      "Korotan Prevalje"
    ]
  },
  {
    "id": 16310,
    "name": "Svoboda",
    "zh_name": "斯沃博达",
    "country": "Slovenia",
    "aliases": [
      "斯沃博达",
      "Svoboda"
    ]
  },
  {
    "id": 16403,
    "name": "Bailleulois",
    "zh_name": "巴约勒",
    "country": "France",
    "aliases": [
      "巴约勒",
      "Bailleulois"
    ]
  },
  {
    "id": 16404,
    "name": "Falaise",
    "zh_name": "法莱斯",
    "country": "France",
    "aliases": [
      "法莱斯",
      "Falaise"
    ]
  },
  {
    "id": 16406,
    "name": "Maximoise",
    "zh_name": "圣马克西姆",
    "country": "France",
    "aliases": [
      "圣马克西姆",
      "Maximoise"
    ]
  },
  {
    "id": 16407,
    "name": "Nord Vignoble",
    "zh_name": "北维尼奥布尔",
    "country": "France",
    "aliases": [
      "北维尼奥布尔",
      "Nord Vignoble"
    ]
  },
  {
    "id": 16408,
    "name": "Obermodern",
    "zh_name": "上莫登",
    "country": "France",
    "aliases": [
      "上莫登",
      "Obermodern"
    ]
  },
  {
    "id": 16409,
    "name": "Portugais Saint-Francois",
    "zh_name": "蒂永维尔葡萄牙人",
    "country": "France",
    "aliases": [
      "蒂永维尔葡萄牙人",
      "Portugais Saint-Francois"
    ]
  },
  {
    "id": 16410,
    "name": "Ribeauvillé",
    "zh_name": "里博维莱",
    "country": "France",
    "aliases": [
      "里博维莱",
      "Ribeauvillé"
    ]
  },
  {
    "id": 16411,
    "name": "Saint-Laurent Billère",
    "zh_name": "圣洛朗比耶尔",
    "country": "France",
    "aliases": [
      "圣洛朗比耶尔",
      "Saint-Laurent Billère"
    ]
  },
  {
    "id": 16412,
    "name": "Saint-Maurice Loos",
    "zh_name": "圣莫里斯洛斯",
    "country": "France",
    "aliases": [
      "圣莫里斯洛斯",
      "Saint-Maurice Loos"
    ]
  },
  {
    "id": 16414,
    "name": "Saint-Zacharie",
    "zh_name": "圣扎卡里",
    "country": "France",
    "aliases": [
      "圣扎卡里",
      "Saint-Zacharie"
    ]
  },
  {
    "id": 16438,
    "name": "Élan de Gorges",
    "zh_name": "戈尔日埃朗",
    "country": "France",
    "aliases": [
      "戈尔日埃朗",
      "Élan de Gorges"
    ]
  },
  {
    "id": 16448,
    "name": "Daegu Cheongsol",
    "zh_name": "大邱青松",
    "country": "South-Korea",
    "aliases": [
      "大邱青松",
      "Daegu Cheongsol"
    ]
  },
  {
    "id": 16450,
    "name": "Gimhae Jaemics",
    "zh_name": "金海Jaemics",
    "country": "South-Korea",
    "aliases": [
      "金海Jaemics",
      "Gimhae Jaemics"
    ]
  },
  {
    "id": 16455,
    "name": "Together",
    "zh_name": "图格瑟",
    "country": "South-Korea",
    "aliases": [
      "图格瑟",
      "Together"
    ]
  },
  {
    "id": 16591,
    "name": "Olympique Cayenne",
    "zh_name": "卡宴奥林匹克",
    "country": "France",
    "aliases": [
      "卡宴奥林匹克",
      "Olympique Cayenne"
    ]
  },
  {
    "id": 16691,
    "name": "Aventura Kawaguchi",
    "zh_name": "川口冒险",
    "country": "Japan",
    "aliases": [
      "川口冒险",
      "Aventura Kawaguchi"
    ]
  },
  {
    "id": 16694,
    "name": "Nippon Bunri University",
    "zh_name": "日本文理大学",
    "country": "Japan",
    "aliases": [
      "日本文理大学",
      "Nippon Bunri University"
    ]
  },
  {
    "id": 16695,
    "name": "Porvenir Asuka",
    "zh_name": "波尔韦尼尔飞鸟",
    "country": "Japan",
    "aliases": [
      "波尔韦尼尔飞鸟",
      "Porvenir Asuka"
    ]
  },
  {
    "id": 16768,
    "name": "Playford City Patriots",
    "zh_name": "普莱福德城爱国者",
    "country": "World",
    "aliases": [
      "普莱福德城爱国者",
      "Playford City Patriots"
    ]
  },
  {
    "id": 16777,
    "name": "SD Raiders",
    "zh_name": "悉尼突袭者",
    "country": "Australia",
    "aliases": [
      "悉尼突袭者",
      "SD Raiders"
    ]
  },
  {
    "id": 16835,
    "name": "Skanste",
    "zh_name": "斯坎斯特",
    "country": "Latvia",
    "aliases": [
      "斯坎斯特",
      "Skanste"
    ]
  },
  {
    "id": 16868,
    "name": "SF Grei",
    "zh_name": "格雷",
    "country": "Norway",
    "aliases": [
      "格雷",
      "SF Grei"
    ]
  },
  {
    "id": 16929,
    "name": "Gibraltar W",
    "zh_name": "直布罗陀女足",
    "country": "World",
    "aliases": [
      "直布罗陀女足",
      "Gibraltar W"
    ]
  },
  {
    "id": 16936,
    "name": "Liechtenstein W",
    "zh_name": "列支敦士登女足",
    "country": "World",
    "aliases": [
      "列支敦士登女足",
      "Liechtenstein W"
    ]
  },
  {
    "id": 16977,
    "name": "Montigny",
    "zh_name": "蒙蒂尼",
    "country": "France",
    "aliases": [
      "蒙蒂尼",
      "Montigny"
    ]
  },
  {
    "id": 16980,
    "name": "Roeselare Daisel",
    "zh_name": "鲁瑟拉勒戴瑟尔",
    "country": "Belgium",
    "aliases": [
      "鲁瑟拉勒戴瑟尔",
      "Roeselare Daisel"
    ]
  },
  {
    "id": 16984,
    "name": "Brixham",
    "zh_name": "布里克瑟姆",
    "country": "England",
    "aliases": [
      "布里克瑟姆",
      "Brixham"
    ]
  },
  {
    "id": 17127,
    "name": "Tanzania U23",
    "zh_name": "坦桑尼亚U23",
    "country": "World",
    "aliases": [
      "坦桑尼亚U23",
      "Tanzania U23"
    ]
  },
  {
    "id": 17147,
    "name": "Trento",
    "zh_name": "特伦托",
    "country": "World",
    "aliases": [
      "特伦托",
      "Trento"
    ]
  },
  {
    "id": 17261,
    "name": "Orduspor 1967",
    "zh_name": "奥尔杜1967",
    "country": "Turkey",
    "aliases": [
      "奥尔杜1967",
      "Orduspor 1967"
    ]
  },
  {
    "id": 17354,
    "name": "Y Felinheli",
    "zh_name": "费林赫利",
    "country": "Wales",
    "aliases": [
      "费林赫利",
      "Y Felinheli"
    ]
  },
  {
    "id": 17360,
    "name": "Bourges Foot 18",
    "zh_name": "布尔日足协18",
    "country": "France",
    "aliases": [
      "布尔日足协18",
      "Bourges Foot 18"
    ]
  },
  {
    "id": 17385,
    "name": "Imortal Albufeira",
    "zh_name": "阿尔布费拉伊莫尔塔尔",
    "country": "Portugal",
    "aliases": [
      "阿尔布费拉伊莫尔塔尔",
      "Imortal Albufeira"
    ]
  },
  {
    "id": 17388,
    "name": "O Elvas",
    "zh_name": "埃尔瓦什",
    "country": "Portugal",
    "aliases": [
      "埃尔瓦什",
      "O Elvas"
    ]
  },
  {
    "id": 17499,
    "name": "Atarfe Industrial",
    "zh_name": "阿塔费工业",
    "country": "Spain",
    "aliases": [
      "阿塔费工业",
      "Atarfe Industrial"
    ]
  },
  {
    "id": 17591,
    "name": "Ursaria",
    "zh_name": "乌尔萨里亚",
    "country": "Spain",
    "aliases": [
      "乌尔萨里亚",
      "Ursaria"
    ]
  },
  {
    "id": 17600,
    "name": "Rotlet Molinar",
    "zh_name": "罗特莱特莫利纳尔",
    "country": "Spain",
    "aliases": [
      "罗特莱特莫利纳尔",
      "Rotlet Molinar"
    ]
  },
  {
    "id": 17775,
    "name": "Alpendorada",
    "zh_name": "阿尔彭多拉达",
    "country": "Portugal",
    "aliases": [
      "阿尔彭多拉达",
      "Alpendorada"
    ]
  },
  {
    "id": 17824,
    "name": "Alcione",
    "zh_name": "阿尔奇奥内",
    "country": "World",
    "aliases": [
      "阿尔奇奥内",
      "Alcione"
    ]
  },
  {
    "id": 17871,
    "name": "Dominican Republic U23",
    "zh_name": "多米尼加共和国U23",
    "country": "Dominican-Republic",
    "aliases": [
      "多米尼加共和国U23",
      "Dominican Republic U23"
    ]
  },
  {
    "id": 18051,
    "name": "Kanchanaburi",
    "zh_name": "北碧",
    "country": "Thailand",
    "aliases": [
      "北碧",
      "Kanchanaburi"
    ]
  },
  {
    "id": 18087,
    "name": "Aldeano",
    "zh_name": "阿尔德亚诺",
    "country": "Spain",
    "aliases": [
      "阿尔德亚诺",
      "Aldeano"
    ]
  },
  {
    "id": 18088,
    "name": "Atlético Espeleño",
    "zh_name": "埃斯佩莱尼奥竞技",
    "country": "Spain",
    "aliases": [
      "埃斯佩莱尼奥竞技",
      "Atlético Espeleño"
    ]
  },
  {
    "id": 18091,
    "name": "Hernani",
    "zh_name": "埃尔纳尼",
    "country": "Spain",
    "aliases": [
      "埃尔纳尼",
      "Hernani"
    ]
  },
  {
    "id": 18093,
    "name": "Injerto",
    "zh_name": "因赫尔托",
    "country": "Spain",
    "aliases": [
      "因赫尔托",
      "Injerto"
    ]
  },
  {
    "id": 18094,
    "name": "Jaraíz",
    "zh_name": "哈赖斯",
    "country": "Spain",
    "aliases": [
      "哈赖斯",
      "Jaraíz"
    ]
  },
  {
    "id": 18097,
    "name": "Nalón",
    "zh_name": "纳隆",
    "country": "Spain",
    "aliases": [
      "纳隆",
      "Nalón"
    ]
  },
  {
    "id": 18098,
    "name": "Penya Independent",
    "zh_name": "佩尼亚独立",
    "country": "Spain",
    "aliases": [
      "佩尼亚独立",
      "Penya Independent"
    ]
  },
  {
    "id": 18123,
    "name": "Bresse Jura Foot",
    "zh_name": "布雷斯汝拉",
    "country": "France",
    "aliases": [
      "布雷斯汝拉",
      "Bresse Jura Foot"
    ]
  },
  {
    "id": 18124,
    "name": "Cergy-Pontoise",
    "zh_name": "塞尔吉蓬图瓦兹",
    "country": "France",
    "aliases": [
      "塞尔吉蓬图瓦兹",
      "Cergy-Pontoise"
    ]
  },
  {
    "id": 18125,
    "name": "Champigneulles",
    "zh_name": "尚皮尼厄勒",
    "country": "France",
    "aliases": [
      "尚皮尼厄勒",
      "Champigneulles"
    ]
  },
  {
    "id": 18128,
    "name": "Chusclan-Laudun-l'Ardois",
    "zh_name": "许斯克朗洛丹",
    "country": "France",
    "aliases": [
      "许斯克朗洛丹",
      "Chusclan-Laudun-l'Ardois"
    ]
  },
  {
    "id": 18130,
    "name": "Dutemple",
    "zh_name": "杜唐普尔",
    "country": "France",
    "aliases": [
      "杜唐普尔",
      "Dutemple"
    ]
  },
  {
    "id": 18131,
    "name": "ES Anzin-Saint-Aubin",
    "zh_name": "昂赞圣奥班",
    "country": "France",
    "aliases": [
      "昂赞圣奥班",
      "ES Anzin-Saint-Aubin"
    ]
  },
  {
    "id": 18132,
    "name": "ES Bully-les-Mines",
    "zh_name": "比伊莱米讷",
    "country": "France",
    "aliases": [
      "比伊莱米讷",
      "ES Bully-les-Mines"
    ]
  },
  {
    "id": 18133,
    "name": "Esperance Aulnay",
    "zh_name": "欧奈希望",
    "country": "France",
    "aliases": [
      "欧奈希望",
      "Esperance Aulnay"
    ]
  },
  {
    "id": 18134,
    "name": "Esquelbecq",
    "zh_name": "埃斯凯尔贝克",
    "country": "France",
    "aliases": [
      "埃斯凯尔贝克",
      "Esquelbecq"
    ]
  },
  {
    "id": 18135,
    "name": "FC 93 B-B-G",
    "zh_name": "博比尼FC93",
    "country": "France",
    "aliases": [
      "博比尼FC93",
      "FC 93 B-B-G"
    ]
  },
  {
    "id": 18136,
    "name": "Hamel",
    "zh_name": "阿梅尔",
    "country": "France",
    "aliases": [
      "阿梅尔",
      "Hamel"
    ]
  },
  {
    "id": 18137,
    "name": "Langlade",
    "zh_name": "朗格拉德",
    "country": "France",
    "aliases": [
      "朗格拉德",
      "Langlade"
    ]
  },
  {
    "id": 18138,
    "name": "Limens",
    "zh_name": "利芒斯",
    "country": "France",
    "aliases": [
      "利芒斯",
      "Limens"
    ]
  },
  {
    "id": 18139,
    "name": "Lorraine de Plantières",
    "zh_name": "普朗蒂耶尔洛林",
    "country": "France",
    "aliases": [
      "普朗蒂耶尔洛林",
      "Lorraine de Plantières"
    ]
  },
  {
    "id": 18140,
    "name": "Makes",
    "zh_name": "莱马克",
    "country": "France",
    "aliases": [
      "莱马克",
      "Makes"
    ]
  },
  {
    "id": 18141,
    "name": "Mineurs Waziers",
    "zh_name": "瓦济耶矿工",
    "country": "France",
    "aliases": [
      "瓦济耶矿工",
      "Mineurs Waziers"
    ]
  },
  {
    "id": 18142,
    "name": "Molsheim Ernolsheim",
    "zh_name": "莫尔赛姆",
    "country": "France",
    "aliases": [
      "莫尔赛姆",
      "Molsheim Ernolsheim"
    ]
  },
  {
    "id": 18144,
    "name": "Nogentais",
    "zh_name": "诺让",
    "country": "France",
    "aliases": [
      "诺让",
      "Nogentais"
    ]
  },
  {
    "id": 18150,
    "name": "Saint-Julien",
    "zh_name": "圣于连",
    "country": "France",
    "aliases": [
      "圣于连",
      "Saint-Julien"
    ]
  },
  {
    "id": 18151,
    "name": "Saint-Marcel",
    "zh_name": "圣马塞尔",
    "country": "France",
    "aliases": [
      "圣马塞尔",
      "Saint-Marcel"
    ]
  },
  {
    "id": 18154,
    "name": "Thionville",
    "zh_name": "蒂永维尔FC",
    "country": "France",
    "aliases": [
      "蒂永维尔FC",
      "Thionville"
    ]
  },
  {
    "id": 18156,
    "name": "US Blavozy",
    "zh_name": "布拉沃齐",
    "country": "France",
    "aliases": [
      "布拉沃齐",
      "US Blavozy"
    ]
  },
  {
    "id": 18157,
    "name": "Val de Reuil",
    "zh_name": "瓦尔德勒伊",
    "country": "France",
    "aliases": [
      "瓦尔德勒伊",
      "Val de Reuil"
    ]
  },
  {
    "id": 18158,
    "name": "Éloyes",
    "zh_name": "埃卢瓦",
    "country": "France",
    "aliases": [
      "埃卢瓦",
      "Éloyes"
    ]
  },
  {
    "id": 18160,
    "name": "ASC Ouest",
    "zh_name": "圭亚那西部",
    "country": "France",
    "aliases": [
      "圭亚那西部",
      "ASC Ouest"
    ]
  },
  {
    "id": 18187,
    "name": "Sporting Baie-Mahault",
    "zh_name": "贝马奥体育",
    "country": "France",
    "aliases": [
      "贝马奥体育",
      "Sporting Baie-Mahault"
    ]
  },
  {
    "id": 18298,
    "name": "América SE",
    "zh_name": "塞尔希培美洲",
    "country": "Brazil",
    "aliases": [
      "塞尔希培美洲",
      "América SE"
    ]
  },
  {
    "id": 18451,
    "name": "San Diego Wave W",
    "zh_name": "圣地亚哥波浪女足",
    "country": "World",
    "aliases": [
      "圣地亚哥波浪女足",
      "San Diego Wave W"
    ]
  },
  {
    "id": 18518,
    "name": "Inter Turku II",
    "zh_name": "国际图尔B队",
    "country": "World",
    "aliases": [
      "国际图尔B队",
      "Inter Turku II"
    ]
  },
  {
    "id": 18655,
    "name": "Incheon Seogot",
    "zh_name": "仁川西区",
    "country": "South-Korea",
    "aliases": [
      "仁川西区",
      "Incheon Seogot"
    ]
  },
  {
    "id": 18806,
    "name": "Anzoátegui FC",
    "zh_name": "安索阿特吉",
    "country": "Venezuela",
    "aliases": [
      "安索阿特吉",
      "Anzoátegui FC"
    ]
  },
  {
    "id": 18837,
    "name": "Tukums II",
    "zh_name": "图库姆斯B队",
    "country": "Latvia",
    "aliases": [
      "图库姆斯B队",
      "Tukums II"
    ]
  },
  {
    "id": 18936,
    "name": "Ogre United",
    "zh_name": "奥格雷联",
    "country": "Latvia",
    "aliases": [
      "奥格雷联",
      "Ogre United"
    ]
  },
  {
    "id": 19068,
    "name": "Algeria U18",
    "zh_name": "阿尔及利亚U18",
    "country": "World",
    "aliases": [
      "阿尔及利亚U18",
      "Algeria U18"
    ]
  },
  {
    "id": 19070,
    "name": "Greece U18",
    "zh_name": "希腊U18",
    "country": "Greece",
    "aliases": [
      "希腊U18",
      "Greece U18"
    ]
  },
  {
    "id": 19157,
    "name": "Vietnam U19",
    "zh_name": "越南U19",
    "country": "World",
    "aliases": [
      "越南U19",
      "Vietnam U19"
    ]
  },
  {
    "id": 19247,
    "name": "Laakkwartier",
    "zh_name": "拉克夸蒂尔",
    "country": "World",
    "aliases": [
      "拉克夸蒂尔",
      "Laakkwartier"
    ]
  },
  {
    "id": 19390,
    "name": "Slovan Nitra-Chrenová",
    "zh_name": "尼特拉赫雷诺瓦",
    "country": "Slovakia",
    "aliases": [
      "尼特拉赫雷诺瓦",
      "Slovan Nitra-Chrenová"
    ]
  },
  {
    "id": 19415,
    "name": "Congo W",
    "zh_name": "刚果女足",
    "country": "World",
    "aliases": [
      "刚果女足",
      "Congo W"
    ]
  },
  {
    "id": 19466,
    "name": "SC St. Tönis",
    "zh_name": "圣特尼斯",
    "country": "Germany",
    "aliases": [
      "圣特尼斯",
      "SC St. Tönis"
    ]
  },
  {
    "id": 19552,
    "name": "Falmouth Town",
    "zh_name": "法尔茅斯",
    "country": "England",
    "aliases": [
      "法尔茅斯",
      "Falmouth Town"
    ]
  },
  {
    "id": 19556,
    "name": "Laverstock & Ford",
    "zh_name": "拉沃斯托克",
    "country": "England",
    "aliases": [
      "拉沃斯托克",
      "Laverstock & Ford"
    ]
  },
  {
    "id": 19630,
    "name": "Palestine U20",
    "zh_name": "巴勒斯坦U20",
    "country": "World",
    "aliases": [
      "巴勒斯坦U20",
      "Palestine U20"
    ]
  },
  {
    "id": 19693,
    "name": "Luzino",
    "zh_name": "卢济诺",
    "country": "Poland",
    "aliases": [
      "卢济诺",
      "Luzino"
    ]
  },
  {
    "id": 19705,
    "name": "Preston Lions",
    "zh_name": "普雷斯顿狮",
    "country": "Australia",
    "aliases": [
      "普雷斯顿狮",
      "Preston Lions"
    ]
  },
  {
    "id": 19759,
    "name": "Kornburg",
    "zh_name": "科恩堡",
    "country": "World",
    "aliases": [
      "科恩堡",
      "Kornburg"
    ]
  },
  {
    "id": 20038,
    "name": "Os Marialvas",
    "zh_name": "马里亚尔瓦斯",
    "country": "Portugal",
    "aliases": [
      "马里亚尔瓦斯",
      "Os Marialvas"
    ]
  },
  {
    "id": 20042,
    "name": "UD da Serra",
    "zh_name": "莱里亚塞拉",
    "country": "Portugal",
    "aliases": [
      "莱里亚塞拉",
      "UD da Serra"
    ]
  },
  {
    "id": 20285,
    "name": "Peña Balsamaiso",
    "zh_name": "佩尼亚巴尔萨迈索",
    "country": "Spain",
    "aliases": [
      "佩尼亚巴尔萨迈索",
      "Peña Balsamaiso"
    ]
  },
  {
    "id": 20294,
    "name": "Karabük İdman Yurdu",
    "zh_name": "卡拉比克伊德曼",
    "country": "Turkey",
    "aliases": [
      "卡拉比克伊德曼",
      "Karabük İdman Yurdu"
    ]
  },
  {
    "id": 20295,
    "name": "Mazıdağı Fosfatspor",
    "zh_name": "马泽达厄磷矿",
    "country": "Turkey",
    "aliases": [
      "马泽达厄磷矿",
      "Mazıdağı Fosfatspor"
    ]
  },
  {
    "id": 20353,
    "name": "Recreativa de Lamelas",
    "zh_name": "拉梅拉斯",
    "country": "Portugal",
    "aliases": [
      "拉梅拉斯",
      "Recreativa de Lamelas"
    ]
  },
  {
    "id": 20358,
    "name": "Baglan Dragons",
    "zh_name": "巴格兰龙",
    "country": "Wales",
    "aliases": [
      "巴格兰龙",
      "Baglan Dragons"
    ]
  },
  {
    "id": 20364,
    "name": "Newport City",
    "zh_name": "纽波特城",
    "country": "Wales",
    "aliases": [
      "纽波特城",
      "Newport City"
    ]
  },
  {
    "id": 20409,
    "name": "Bangkapi",
    "zh_name": "邦加比",
    "country": "Thailand",
    "aliases": [
      "邦加比",
      "Bangkapi"
    ]
  },
  {
    "id": 20433,
    "name": "Warin Chamrap",
    "zh_name": "瓦林占拉",
    "country": "Thailand",
    "aliases": [
      "瓦林占拉",
      "Warin Chamrap"
    ]
  },
  {
    "id": 20437,
    "name": "Alcora",
    "zh_name": "阿尔科拉",
    "country": "Spain",
    "aliases": [
      "阿尔科拉",
      "Alcora"
    ]
  },
  {
    "id": 20528,
    "name": "India U17",
    "zh_name": "印度U17",
    "country": "World",
    "aliases": [
      "印度U17",
      "India U17"
    ]
  },
  {
    "id": 20541,
    "name": "Botswana U23",
    "zh_name": "博茨瓦纳U23",
    "country": "World",
    "aliases": [
      "博茨瓦纳U23",
      "Botswana U23"
    ]
  },
  {
    "id": 20551,
    "name": "Mali U23",
    "zh_name": "马里U23",
    "country": "Mali",
    "aliases": [
      "马里U23",
      "Mali U23"
    ]
  },
  {
    "id": 20552,
    "name": "Mauritania U23",
    "zh_name": "毛里塔尼亚U23",
    "country": "World",
    "aliases": [
      "毛里塔尼亚U23",
      "Mauritania U23"
    ]
  },
  {
    "id": 20554,
    "name": "Mozambique U23",
    "zh_name": "莫桑比克U23",
    "country": "World",
    "aliases": [
      "莫桑比克U23",
      "Mozambique U23"
    ]
  },
  {
    "id": 20567,
    "name": "AC Paris 15",
    "zh_name": "巴黎15区",
    "country": "France",
    "aliases": [
      "巴黎15区",
      "AC Paris 15"
    ]
  },
  {
    "id": 20569,
    "name": "Boé Bon Encontre",
    "zh_name": "博埃",
    "country": "France",
    "aliases": [
      "博埃",
      "Boé Bon Encontre"
    ]
  },
  {
    "id": 20580,
    "name": "Pays de Cassel",
    "zh_name": "卡塞勒",
    "country": "France",
    "aliases": [
      "卡塞勒",
      "Pays de Cassel"
    ]
  },
  {
    "id": 20710,
    "name": "Serra Branca",
    "zh_name": "塞拉布兰卡",
    "country": "Brazil",
    "aliases": [
      "塞拉布兰卡",
      "Serra Branca"
    ]
  },
  {
    "id": 20717,
    "name": "Porto Vitória",
    "zh_name": "维多利亚港",
    "country": "Brazil",
    "aliases": [
      "维多利亚港",
      "Porto Vitória"
    ]
  },
  {
    "id": 20872,
    "name": "Trønder-Lyn",
    "zh_name": "特伦德利恩",
    "country": "Norway",
    "aliases": [
      "特伦德利恩",
      "Trønder-Lyn"
    ]
  },
  {
    "id": 21202,
    "name": "JFK Ventspils",
    "zh_name": "JFK文茨皮尔斯",
    "country": "Latvia",
    "aliases": [
      "JFK文茨皮尔斯",
      "JFK Ventspils"
    ]
  },
  {
    "id": 21233,
    "name": "Monsoon",
    "zh_name": "阿雷格里港蒙松",
    "country": "Brazil",
    "aliases": [
      "阿雷格里港蒙松",
      "Monsoon"
    ]
  },
  {
    "id": 21300,
    "name": "South Africa U17",
    "zh_name": "南非U17",
    "country": "South-Africa",
    "aliases": [
      "南非U17",
      "South Africa U17"
    ]
  },
  {
    "id": 21328,
    "name": "Rizhao Yuqi",
    "zh_name": "日照宇启",
    "country": "China",
    "aliases": [
      "日照宇启",
      "Rizhao Yuqi"
    ]
  },
  {
    "id": 21345,
    "name": "Laranja Kyoto",
    "zh_name": "京都橙色",
    "country": "Japan",
    "aliases": [
      "京都橙色",
      "Laranja Kyoto"
    ]
  },
  {
    "id": 21346,
    "name": "Mitsubishi Nagasaki",
    "zh_name": "三菱重工长崎",
    "country": "Japan",
    "aliases": [
      "三菱重工长崎",
      "Mitsubishi Nagasaki"
    ]
  },
  {
    "id": 21372,
    "name": "Guam U23",
    "zh_name": "关岛U23",
    "country": "World",
    "aliases": [
      "关岛U23",
      "Guam U23"
    ]
  },
  {
    "id": 21421,
    "name": "Kampong",
    "zh_name": "坎彭",
    "country": "Netherlands",
    "aliases": [
      "坎彭",
      "Kampong"
    ]
  },
  {
    "id": 21461,
    "name": "Bosnia & Herzegovina U18",
    "zh_name": "波黑U18",
    "country": "Bosnia",
    "aliases": [
      "波黑U18",
      "Bosnia & Herzegovina U18"
    ]
  },
  {
    "id": 21599,
    "name": "Calcutta Customs",
    "zh_name": "加尔各答海关",
    "country": "India",
    "aliases": [
      "加尔各答海关",
      "Calcutta Customs"
    ]
  },
  {
    "id": 21645,
    "name": "Zwaluw VFC",
    "zh_name": "菲赫特茨瓦卢",
    "country": "Netherlands",
    "aliases": [
      "菲赫特茨瓦卢",
      "Zwaluw VFC"
    ]
  },
  {
    "id": 21656,
    "name": "Łomża",
    "zh_name": "沃姆扎",
    "country": "World",
    "aliases": [
      "沃姆扎",
      "Łomża"
    ]
  },
  {
    "id": 21704,
    "name": "Frenford",
    "zh_name": "弗伦福德",
    "country": "England",
    "aliases": [
      "弗伦福德",
      "Frenford"
    ]
  },
  {
    "id": 21910,
    "name": "K-League Stars",
    "zh_name": "K联赛全明星",
    "country": "World",
    "aliases": [
      "K联赛全明星",
      "K-League Stars"
    ]
  },
  {
    "id": 21995,
    "name": "Talasgücü Belediyespor",
    "zh_name": "塔拉斯力量",
    "country": "Turkey",
    "aliases": [
      "塔拉斯力量",
      "Talasgücü Belediyespor"
    ]
  },
  {
    "id": 21997,
    "name": "Anadolu Üniversitesi",
    "zh_name": "安纳托利亚大学",
    "country": "Turkey",
    "aliases": [
      "安纳托利亚大学",
      "Anadolu Üniversitesi"
    ]
  },
  {
    "id": 22030,
    "name": "Fos",
    "zh_name": "滨海福斯",
    "country": "France",
    "aliases": [
      "滨海福斯",
      "Fos"
    ]
  },
  {
    "id": 22036,
    "name": "Flers",
    "zh_name": "弗莱尔",
    "country": "France",
    "aliases": [
      "弗莱尔",
      "Flers"
    ]
  },
  {
    "id": 22091,
    "name": "Florgrade",
    "zh_name": "弗洛格拉德",
    "country": "Portugal",
    "aliases": [
      "弗洛格拉德",
      "Florgrade"
    ]
  },
  {
    "id": 22133,
    "name": "Añorga",
    "zh_name": "阿尼奥尔加",
    "country": "Spain",
    "aliases": [
      "阿尼奥尔加",
      "Añorga"
    ]
  },
  {
    "id": 22138,
    "name": "Castellonense",
    "zh_name": "卡斯特略嫩塞",
    "country": "Spain",
    "aliases": [
      "卡斯特略嫩塞",
      "Castellonense"
    ]
  },
  {
    "id": 22368,
    "name": "Pattaya City",
    "zh_name": "芭堤雅城",
    "country": "Thailand",
    "aliases": [
      "芭堤雅城",
      "Pattaya City"
    ]
  },
  {
    "id": 22389,
    "name": "Romklao United",
    "zh_name": "隆格劳联",
    "country": "Thailand",
    "aliases": [
      "隆格劳联",
      "Romklao United"
    ]
  },
  {
    "id": 22439,
    "name": "United Arab Emirates U19",
    "zh_name": "阿联酋U19",
    "country": "United-Arab-Emirates",
    "aliases": [
      "阿联酋U19",
      "United Arab Emirates U19"
    ]
  },
  {
    "id": 22502,
    "name": "Indonesia U17",
    "zh_name": "印度尼西亚U17",
    "country": "Indonesia",
    "aliases": [
      "印度尼西亚U17",
      "Indonesia U17"
    ]
  },
  {
    "id": 22570,
    "name": "Monte",
    "zh_name": "桑坦德蒙特",
    "country": "Spain",
    "aliases": [
      "桑坦德蒙特",
      "Monte"
    ]
  },
  {
    "id": 22573,
    "name": "Sauzal",
    "zh_name": "绍萨尔",
    "country": "Spain",
    "aliases": [
      "绍萨尔",
      "Sauzal"
    ]
  },
  {
    "id": 22575,
    "name": "Unión Zona Norte",
    "zh_name": "马德里北区联",
    "country": "Spain",
    "aliases": [
      "马德里北区联",
      "Unión Zona Norte"
    ]
  },
  {
    "id": 22576,
    "name": "Zirauki",
    "zh_name": "西劳基",
    "country": "Spain",
    "aliases": [
      "西劳基",
      "Zirauki"
    ]
  },
  {
    "id": 22715,
    "name": "Chad W",
    "zh_name": "乍得女足",
    "country": "World",
    "aliases": [
      "乍得女足",
      "Chad W"
    ]
  },
  {
    "id": 22729,
    "name": "Brissac",
    "zh_name": "布里萨克",
    "country": "France",
    "aliases": [
      "布里萨克",
      "Brissac"
    ]
  },
  {
    "id": 22731,
    "name": "Châteaugiron",
    "zh_name": "沙托日龙",
    "country": "France",
    "aliases": [
      "沙托日龙",
      "Châteaugiron"
    ]
  },
  {
    "id": 22733,
    "name": "Doullens",
    "zh_name": "杜朗",
    "country": "France",
    "aliases": [
      "杜朗",
      "Doullens"
    ]
  },
  {
    "id": 22734,
    "name": "FC Equeurdreville",
    "zh_name": "埃克尔德勒维尔",
    "country": "France",
    "aliases": [
      "埃克尔德勒维尔",
      "FC Equeurdreville"
    ]
  },
  {
    "id": 22737,
    "name": "Isle",
    "zh_name": "伊勒",
    "country": "France",
    "aliases": [
      "伊勒",
      "Isle"
    ]
  },
  {
    "id": 22739,
    "name": "Le Quesnoy",
    "zh_name": "勒凯努瓦",
    "country": "France",
    "aliases": [
      "勒凯努瓦",
      "Le Quesnoy"
    ]
  },
  {
    "id": 22740,
    "name": "Montdidier",
    "zh_name": "蒙迪迪耶",
    "country": "France",
    "aliases": [
      "蒙迪迪耶",
      "Montdidier"
    ]
  },
  {
    "id": 22741,
    "name": "Morlaas Est-Bearn",
    "zh_name": "莫尔拉斯",
    "country": "France",
    "aliases": [
      "莫尔拉斯",
      "Morlaas Est-Bearn"
    ]
  },
  {
    "id": 22742,
    "name": "Plougastel",
    "zh_name": "普卢加斯泰勒",
    "country": "France",
    "aliases": [
      "普卢加斯泰勒",
      "Plougastel"
    ]
  },
  {
    "id": 22743,
    "name": "Provin",
    "zh_name": "普罗万",
    "country": "France",
    "aliases": [
      "普罗万",
      "Provin"
    ]
  },
  {
    "id": 22746,
    "name": "Roannais Foot",
    "zh_name": "罗阿讷",
    "country": "France",
    "aliases": [
      "罗阿讷",
      "Roannais Foot"
    ]
  },
  {
    "id": 22747,
    "name": "Rosador",
    "zh_name": "罗萨多尔",
    "country": "France",
    "aliases": [
      "罗萨多尔",
      "Rosador"
    ]
  },
  {
    "id": 22748,
    "name": "Schweighouse s/Moder",
    "zh_name": "什韦古斯",
    "country": "France",
    "aliases": [
      "什韦古斯",
      "Schweighouse s/Moder"
    ]
  },
  {
    "id": 22749,
    "name": "Seyssins",
    "zh_name": "塞桑",
    "country": "France",
    "aliases": [
      "塞桑",
      "Seyssins"
    ]
  },
  {
    "id": 22750,
    "name": "Squadra Valincu ARR",
    "zh_name": "瓦林库",
    "country": "France",
    "aliases": [
      "瓦林库",
      "Squadra Valincu ARR"
    ]
  },
  {
    "id": 22751,
    "name": "St-Aubin Guérande",
    "zh_name": "盖朗德圣欧班",
    "country": "France",
    "aliases": [
      "盖朗德圣欧班",
      "St-Aubin Guérande"
    ]
  },
  {
    "id": 22752,
    "name": "Villejuif",
    "zh_name": "维勒瑞夫",
    "country": "France",
    "aliases": [
      "维勒瑞夫",
      "Villejuif"
    ]
  },
  {
    "id": 22755,
    "name": "Saint-Michel 91",
    "zh_name": "圣米歇尔91",
    "country": "France",
    "aliases": [
      "圣米歇尔91",
      "Saint-Michel 91"
    ]
  },
  {
    "id": 22756,
    "name": "Aunis Avenir",
    "zh_name": "奥尼斯未来",
    "country": "France",
    "aliases": [
      "奥尼斯未来",
      "Aunis Avenir"
    ]
  },
  {
    "id": 22806,
    "name": "Lavernose Lherm",
    "zh_name": "拉韦尔诺斯",
    "country": "France",
    "aliases": [
      "拉韦尔诺斯",
      "Lavernose Lherm"
    ]
  },
  {
    "id": 22828,
    "name": "Pantanal",
    "zh_name": "潘塔纳尔",
    "country": "Brazil",
    "aliases": [
      "潘塔纳尔",
      "Pantanal"
    ]
  },
  {
    "id": 22867,
    "name": "Ulfstind",
    "zh_name": "乌尔夫斯廷",
    "country": "Norway",
    "aliases": [
      "乌尔夫斯廷",
      "Ulfstind"
    ]
  },
  {
    "id": 22895,
    "name": "Ipswich",
    "zh_name": "澳洲伊普斯维奇",
    "country": "World",
    "aliases": [
      "澳洲伊普斯维奇",
      "Ipswich"
    ]
  },
  {
    "id": 23088,
    "name": "Jeonju Original",
    "zh_name": "全州市民",
    "country": "South-Korea",
    "aliases": [
      "全州市民",
      "Jeonju Original"
    ]
  },
  {
    "id": 23093,
    "name": "Yangsan Eogok",
    "zh_name": "梁山",
    "country": "South-Korea",
    "aliases": [
      "梁山",
      "Yangsan Eogok"
    ]
  },
  {
    "id": 23158,
    "name": "Monte Roraima",
    "zh_name": "罗赖马山",
    "country": "Brazil",
    "aliases": [
      "罗赖马山",
      "Monte Roraima"
    ]
  },
  {
    "id": 23263,
    "name": "Basque Country",
    "zh_name": "巴斯克代表队",
    "country": "World",
    "aliases": [
      "巴斯克代表队",
      "Basque Country"
    ]
  },
  {
    "id": 23266,
    "name": "Leevon / PPK",
    "zh_name": "利翁PPK",
    "country": "Latvia",
    "aliases": [
      "利翁PPK",
      "Leevon / PPK"
    ]
  },
  {
    "id": 23431,
    "name": "Türkiye U20",
    "zh_name": "土耳其U20",
    "country": "World",
    "aliases": [
      "土耳其U20",
      "Türkiye U20"
    ]
  },
  {
    "id": 23538,
    "name": "Egypt U21",
    "zh_name": "埃及U21",
    "country": "World",
    "aliases": [
      "埃及U21",
      "Egypt U21"
    ]
  },
  {
    "id": 23749,
    "name": "Albion San Diego W",
    "zh_name": "阿尔比恩圣地亚哥女足",
    "country": "World",
    "aliases": [
      "阿尔比恩圣地亚哥女足",
      "Albion San Diego W"
    ]
  },
  {
    "id": 24054,
    "name": "Fiji U19",
    "zh_name": "斐济U19",
    "country": "Fiji",
    "aliases": [
      "斐济U19",
      "Fiji U19"
    ]
  },
  {
    "id": 24337,
    "name": "Cornard United",
    "zh_name": "科纳德联",
    "country": "England",
    "aliases": [
      "科纳德联",
      "Cornard United"
    ]
  },
  {
    "id": 24430,
    "name": "Bochum II",
    "zh_name": "波鸿B队",
    "country": "World",
    "aliases": [
      "波鸿B队",
      "Bochum II"
    ]
  },
  {
    "id": 24535,
    "name": "Guarda",
    "zh_name": "瓜尔达",
    "country": "Portugal",
    "aliases": [
      "瓜尔达",
      "Guarda"
    ]
  },
  {
    "id": 24570,
    "name": "Vilkhivtsi",
    "zh_name": "维尔希夫齐",
    "country": "Ukraine",
    "aliases": [
      "维尔希夫齐",
      "Vilkhivtsi"
    ]
  },
  {
    "id": 24574,
    "name": "Atlètic Lleida",
    "zh_name": "莱里达竞技",
    "country": "Spain",
    "aliases": [
      "莱里达竞技",
      "Atlètic Lleida"
    ]
  },
  {
    "id": 24601,
    "name": "Kahramanmaraş İstiklal Spor",
    "zh_name": "卡赫拉曼马拉什独立",
    "country": "Turkey",
    "aliases": [
      "卡赫拉曼马拉什独立",
      "Kahramanmaraş İstiklal Spor"
    ]
  },
  {
    "id": 24602,
    "name": "Nilüfer Belediye",
    "zh_name": "尼吕费尔市政",
    "country": "Turkey",
    "aliases": [
      "尼吕费尔市政",
      "Nilüfer Belediye"
    ]
  },
  {
    "id": 24628,
    "name": "Elinkwijk",
    "zh_name": "埃林克韦克",
    "country": "Netherlands",
    "aliases": [
      "埃林克韦克",
      "Elinkwijk"
    ]
  },
  {
    "id": 24631,
    "name": "Heerjansdam",
    "zh_name": "赫尔扬斯丹",
    "country": "Netherlands",
    "aliases": [
      "赫尔扬斯丹",
      "Heerjansdam"
    ]
  },
  {
    "id": 25031,
    "name": "Dolorense",
    "zh_name": "多洛伦塞",
    "country": "Spain",
    "aliases": [
      "多洛伦塞",
      "Dolorense"
    ]
  },
  {
    "id": 25037,
    "name": "Promesas EDF",
    "zh_name": "普罗梅萨斯EDF",
    "country": "Spain",
    "aliases": [
      "普罗梅萨斯EDF",
      "Promesas EDF"
    ]
  },
  {
    "id": 25039,
    "name": "Sonseca",
    "zh_name": "松塞卡",
    "country": "Spain",
    "aliases": [
      "松塞卡",
      "Sonseca"
    ]
  },
  {
    "id": 25040,
    "name": "Sporting Mahón",
    "zh_name": "马翁体育",
    "country": "Spain",
    "aliases": [
      "马翁体育",
      "Sporting Mahón"
    ]
  },
  {
    "id": 25123,
    "name": "Laguna",
    "zh_name": "拉古纳",
    "country": "Brazil",
    "aliases": [
      "拉古纳",
      "Laguna"
    ]
  },
  {
    "id": 25285,
    "name": "Phetchabun United",
    "zh_name": "碧差汶联",
    "country": "Thailand",
    "aliases": [
      "碧差汶联",
      "Phetchabun United"
    ]
  },
  {
    "id": 25325,
    "name": "Allobroges Asafia",
    "zh_name": "阿洛布罗日",
    "country": "France",
    "aliases": [
      "阿洛布罗日",
      "Allobroges Asafia"
    ]
  },
  {
    "id": 25327,
    "name": "Blenod",
    "zh_name": "布莱诺",
    "country": "France",
    "aliases": [
      "布莱诺",
      "Blenod"
    ]
  },
  {
    "id": 25330,
    "name": "Comtal",
    "zh_name": "孔塔",
    "country": "France",
    "aliases": [
      "孔塔",
      "Comtal"
    ]
  },
  {
    "id": 25332,
    "name": "ETC Anstaing Chéreng",
    "zh_name": "安斯坦",
    "country": "France",
    "aliases": [
      "安斯坦",
      "ETC Anstaing Chéreng"
    ]
  },
  {
    "id": 25333,
    "name": "FCSR Obernai",
    "zh_name": "奥贝奈",
    "country": "France",
    "aliases": [
      "奥贝奈",
      "FCSR Obernai"
    ]
  },
  {
    "id": 25334,
    "name": "Fief-Gesté",
    "zh_name": "菲耶夫",
    "country": "France",
    "aliases": [
      "菲耶夫",
      "Fief-Gesté"
    ]
  },
  {
    "id": 25335,
    "name": "Foron",
    "zh_name": "福龙",
    "country": "France",
    "aliases": [
      "福龙",
      "Foron"
    ]
  },
  {
    "id": 25337,
    "name": "Guéreins Genouilleux",
    "zh_name": "盖兰",
    "country": "France",
    "aliases": [
      "盖兰",
      "Guéreins Genouilleux"
    ]
  },
  {
    "id": 25338,
    "name": "Haubourdin",
    "zh_name": "奥布尔丹",
    "country": "France",
    "aliases": [
      "奥布尔丹",
      "Haubourdin"
    ]
  },
  {
    "id": 25339,
    "name": "Hettange-Grande",
    "zh_name": "埃唐格",
    "country": "France",
    "aliases": [
      "埃唐格",
      "Hettange-Grande"
    ]
  },
  {
    "id": 25340,
    "name": "Labourse",
    "zh_name": "拉布尔斯",
    "country": "France",
    "aliases": [
      "拉布尔斯",
      "Labourse"
    ]
  },
  {
    "id": 25341,
    "name": "Lempdes",
    "zh_name": "朗普德",
    "country": "France",
    "aliases": [
      "朗普德",
      "Lempdes"
    ]
  },
  {
    "id": 25342,
    "name": "Maladrerie",
    "zh_name": "马拉德雷",
    "country": "France",
    "aliases": [
      "马拉德雷",
      "Maladrerie"
    ]
  },
  {
    "id": 25344,
    "name": "Montferrand",
    "zh_name": "蒙费朗",
    "country": "France",
    "aliases": [
      "蒙费朗",
      "Montferrand"
    ]
  },
  {
    "id": 25345,
    "name": "Nousseviller",
    "zh_name": "努斯维莱",
    "country": "France",
    "aliases": [
      "努斯维莱",
      "Nousseviller"
    ]
  },
  {
    "id": 25347,
    "name": "Olympique Cazaux",
    "zh_name": "卡佐奥林匹克",
    "country": "France",
    "aliases": [
      "卡佐奥林匹克",
      "Olympique Cazaux"
    ]
  },
  {
    "id": 25348,
    "name": "Roubaix",
    "zh_name": "鲁贝",
    "country": "France",
    "aliases": [
      "鲁贝",
      "Roubaix"
    ]
  },
  {
    "id": 25349,
    "name": "Ruffiac Malestroit",
    "zh_name": "吕菲亚克",
    "country": "France",
    "aliases": [
      "吕菲亚克",
      "Ruffiac Malestroit"
    ]
  },
  {
    "id": 25350,
    "name": "Sauveteurs Brivois",
    "zh_name": "布里瓦",
    "country": "France",
    "aliases": [
      "布里瓦",
      "Sauveteurs Brivois"
    ]
  },
  {
    "id": 25351,
    "name": "Serquigny Nassandres",
    "zh_name": "塞尔基尼",
    "country": "France",
    "aliases": [
      "塞尔基尼",
      "Serquigny Nassandres"
    ]
  },
  {
    "id": 25352,
    "name": "St-Just St-Rambert",
    "zh_name": "圣瑞斯特",
    "country": "France",
    "aliases": [
      "圣瑞斯特",
      "St-Just St-Rambert"
    ]
  },
  {
    "id": 25353,
    "name": "St-Philbert Réorthe JA",
    "zh_name": "圣菲尔贝尔",
    "country": "France",
    "aliases": [
      "圣菲尔贝尔",
      "St-Philbert Réorthe JA"
    ]
  },
  {
    "id": 25354,
    "name": "Thouars",
    "zh_name": "图阿尔",
    "country": "France",
    "aliases": [
      "图阿尔",
      "Thouars"
    ]
  },
  {
    "id": 25356,
    "name": "Avenir Mourenxois",
    "zh_name": "穆朗克斯",
    "country": "France",
    "aliases": [
      "穆朗克斯",
      "Avenir Mourenxois"
    ]
  },
  {
    "id": 25357,
    "name": "Crépy-en-Valois",
    "zh_name": "克雷皮",
    "country": "France",
    "aliases": [
      "克雷皮",
      "Crépy-en-Valois"
    ]
  },
  {
    "id": 25359,
    "name": "China U19",
    "zh_name": "中国U19",
    "country": "World",
    "aliases": [
      "中国U19",
      "China U19"
    ]
  },
  {
    "id": 25369,
    "name": "Aigles d'Or de Mana",
    "zh_name": "玛娜金鹰",
    "country": "France",
    "aliases": [
      "玛娜金鹰",
      "Aigles d'Or de Mana"
    ]
  },
  {
    "id": 25459,
    "name": "The Cove",
    "zh_name": "阿德莱德科夫",
    "country": "World",
    "aliases": [
      "阿德莱德科夫",
      "The Cove"
    ]
  },
  {
    "id": 25718,
    "name": "Geonyung",
    "zh_name": "建荣",
    "country": "South-Korea",
    "aliases": [
      "建荣",
      "Geonyung"
    ]
  },
  {
    "id": 25721,
    "name": "Yeoncheon",
    "zh_name": "涟川",
    "country": "South-Korea",
    "aliases": [
      "涟川",
      "Yeoncheon"
    ]
  },
  {
    "id": 26058,
    "name": "Hirondelle Kumamoto",
    "zh_name": "熊本燕",
    "country": "Japan",
    "aliases": [
      "熊本燕",
      "Hirondelle Kumamoto"
    ]
  },
  {
    "id": 26059,
    "name": "Lavenirosso",
    "zh_name": "拉维尼罗索",
    "country": "Japan",
    "aliases": [
      "拉维尼罗索",
      "Lavenirosso"
    ]
  },
  {
    "id": 26060,
    "name": "Moriyama Samurai",
    "zh_name": "守山武士",
    "country": "Japan",
    "aliases": [
      "守山武士",
      "Moriyama Samurai"
    ]
  },
  {
    "id": 26096,
    "name": "Heino",
    "zh_name": "海诺",
    "country": "Netherlands",
    "aliases": [
      "海诺",
      "Heino"
    ]
  },
  {
    "id": 26116,
    "name": "Sendai Uni",
    "zh_name": "仙台大学",
    "country": "Japan",
    "aliases": [
      "仙台大学",
      "Sendai Uni"
    ]
  },
  {
    "id": 26209,
    "name": "Abbey Hulton",
    "zh_name": "阿比赫尔顿",
    "country": "England",
    "aliases": [
      "阿比赫尔顿",
      "Abbey Hulton"
    ]
  },
  {
    "id": 26216,
    "name": "Horbury Town",
    "zh_name": "霍伯里",
    "country": "England",
    "aliases": [
      "霍伯里",
      "Horbury Town"
    ]
  },
  {
    "id": 26228,
    "name": "Křimice",
    "zh_name": "克日米采",
    "country": "Czech-Republic",
    "aliases": [
      "克日米采",
      "Křimice"
    ]
  },
  {
    "id": 26356,
    "name": "Union Brescia",
    "zh_name": "布雷西亚联",
    "country": "Italy",
    "aliases": [
      "布雷西亚联",
      "Union Brescia"
    ]
  },
  {
    "id": 26529,
    "name": "Canada U18",
    "zh_name": "加拿大U18",
    "country": "Canada",
    "aliases": [
      "加拿大U18",
      "Canada U18"
    ]
  },
  {
    "id": 26701,
    "name": "Aalsmeer",
    "zh_name": "阿尔斯梅尔",
    "country": "Netherlands",
    "aliases": [
      "阿尔斯梅尔",
      "Aalsmeer"
    ]
  },
  {
    "id": 26702,
    "name": "DVO",
    "zh_name": "锡塔德DVO",
    "country": "Netherlands",
    "aliases": [
      "锡塔德DVO",
      "DVO"
    ]
  },
  {
    "id": 26703,
    "name": "De Foresters",
    "zh_name": "海洛福雷斯特斯",
    "country": "Netherlands",
    "aliases": [
      "海洛福雷斯特斯",
      "De Foresters"
    ]
  },
  {
    "id": 26704,
    "name": "Sportclub 25",
    "zh_name": "博霍尔茨SC25",
    "country": "Netherlands",
    "aliases": [
      "博霍尔茨SC25",
      "Sportclub 25"
    ]
  },
  {
    "id": 26705,
    "name": "Velocitas",
    "zh_name": "格罗宁根维洛西塔斯",
    "country": "Netherlands",
    "aliases": [
      "格罗宁根维洛西塔斯",
      "Velocitas"
    ]
  },
  {
    "id": 26706,
    "name": "Walcheren",
    "zh_name": "瓦尔赫伦",
    "country": "Netherlands",
    "aliases": [
      "瓦尔赫伦",
      "Walcheren"
    ]
  },
  {
    "id": 27001,
    "name": "Samui United",
    "zh_name": "苏梅联",
    "country": "Thailand",
    "aliases": [
      "苏梅联",
      "Samui United"
    ]
  },
  {
    "id": 27004,
    "name": "Yala FC",
    "zh_name": "也拉",
    "country": "Thailand",
    "aliases": [
      "也拉",
      "Yala FC"
    ]
  },
  {
    "id": 27017,
    "name": "Auby",
    "zh_name": "欧比",
    "country": "France",
    "aliases": [
      "欧比",
      "Auby"
    ]
  },
  {
    "id": 27018,
    "name": "Bandrele",
    "zh_name": "班德雷利",
    "country": "France",
    "aliases": [
      "班德雷利",
      "Bandrele"
    ]
  },
  {
    "id": 27021,
    "name": "Dominicaine",
    "zh_name": "多米尼加",
    "country": "France",
    "aliases": [
      "多米尼加",
      "Dominicaine"
    ]
  },
  {
    "id": 27022,
    "name": "ES Cappelle",
    "zh_name": "卡佩勒",
    "country": "France",
    "aliases": [
      "卡佩勒",
      "ES Cappelle"
    ]
  },
  {
    "id": 27024,
    "name": "Etoile Bobigny",
    "zh_name": "博比尼星",
    "country": "France",
    "aliases": [
      "博比尼星",
      "Etoile Bobigny"
    ]
  },
  {
    "id": 27025,
    "name": "Eveil",
    "zh_name": "埃韦伊",
    "country": "France",
    "aliases": [
      "埃韦伊",
      "Eveil"
    ]
  },
  {
    "id": 27027,
    "name": "GSA Tomblaine",
    "zh_name": "通布莱恩",
    "country": "France",
    "aliases": [
      "通布莱恩",
      "GSA Tomblaine"
    ]
  },
  {
    "id": 27028,
    "name": "L'Etrat La Tour",
    "zh_name": "莱特拉",
    "country": "France",
    "aliases": [
      "莱特拉",
      "L'Etrat La Tour"
    ]
  },
  {
    "id": 27029,
    "name": "Lapalisse",
    "zh_name": "拉帕利斯",
    "country": "France",
    "aliases": [
      "拉帕利斯",
      "Lapalisse"
    ]
  },
  {
    "id": 27030,
    "name": "Lavaur",
    "zh_name": "拉沃尔",
    "country": "France",
    "aliases": [
      "拉沃尔",
      "Lavaur"
    ]
  },
  {
    "id": 27031,
    "name": "Le Cellier Mauves",
    "zh_name": "塞利耶",
    "country": "France",
    "aliases": [
      "塞利耶",
      "Le Cellier Mauves"
    ]
  },
  {
    "id": 27032,
    "name": "Le Poinconnet",
    "zh_name": "普万索内",
    "country": "France",
    "aliases": [
      "普万索内",
      "Le Poinconnet"
    ]
  },
  {
    "id": 27033,
    "name": "Les Bleuets",
    "zh_name": "莱布鲁埃",
    "country": "France",
    "aliases": [
      "莱布鲁埃",
      "Les Bleuets"
    ]
  },
  {
    "id": 27034,
    "name": "Mauguio Carnon",
    "zh_name": "莫吉奥",
    "country": "France",
    "aliases": [
      "莫吉奥",
      "Mauguio Carnon"
    ]
  },
  {
    "id": 27036,
    "name": "Montreal-la-Cluse",
    "zh_name": "蒙特利尔克吕斯",
    "country": "France",
    "aliases": [
      "蒙特利尔克吕斯",
      "Montreal-la-Cluse"
    ]
  },
  {
    "id": 27038,
    "name": "Olympique de Villefontaine",
    "zh_name": "维勒丰丹",
    "country": "France",
    "aliases": [
      "维勒丰丹",
      "Olympique de Villefontaine"
    ]
  },
  {
    "id": 27039,
    "name": "Pen Hir",
    "zh_name": "庞伊尔",
    "country": "France",
    "aliases": [
      "庞伊尔",
      "Pen Hir"
    ]
  },
  {
    "id": 27040,
    "name": "Pierrelatte",
    "zh_name": "皮埃尔拉特",
    "country": "France",
    "aliases": [
      "皮埃尔拉特",
      "Pierrelatte"
    ]
  },
  {
    "id": 27041,
    "name": "Premontre",
    "zh_name": "普雷蒙特",
    "country": "France",
    "aliases": [
      "普雷蒙特",
      "Premontre"
    ]
  },
  {
    "id": 27042,
    "name": "SA Beaumont",
    "zh_name": "博蒙",
    "country": "France",
    "aliases": [
      "博蒙",
      "SA Beaumont"
    ]
  },
  {
    "id": 27043,
    "name": "SS Allinges",
    "zh_name": "阿兰热",
    "country": "France",
    "aliases": [
      "阿兰热",
      "SS Allinges"
    ]
  },
  {
    "id": 27044,
    "name": "Saint-Brice Courcelles",
    "zh_name": "圣布里斯",
    "country": "France",
    "aliases": [
      "圣布里斯",
      "Saint-Brice Courcelles"
    ]
  },
  {
    "id": 27045,
    "name": "Seignosse Capbreton",
    "zh_name": "塞尼奥斯",
    "country": "France",
    "aliases": [
      "塞尼奥斯",
      "Seignosse Capbreton"
    ]
  },
  {
    "id": 27046,
    "name": "Stade Quimperlois",
    "zh_name": "坎佩尔莱",
    "country": "France",
    "aliases": [
      "坎佩尔莱",
      "Stade Quimperlois"
    ]
  },
  {
    "id": 27047,
    "name": "US Chateau-Malo",
    "zh_name": "圣马洛堡",
    "country": "France",
    "aliases": [
      "圣马洛堡",
      "US Chateau-Malo"
    ]
  },
  {
    "id": 27048,
    "name": "Villars-l'Isle",
    "zh_name": "维拉尔利勒",
    "country": "France",
    "aliases": [
      "维拉尔利勒",
      "Villars-l'Isle"
    ]
  },
  {
    "id": 27050,
    "name": "Wittenheim",
    "zh_name": "维滕海姆",
    "country": "France",
    "aliases": [
      "维滕海姆",
      "Wittenheim"
    ]
  },
  {
    "id": 27069,
    "name": "Peru U18",
    "zh_name": "秘鲁U18",
    "country": "Peru",
    "aliases": [
      "秘鲁U18",
      "Peru U18"
    ]
  },
  {
    "id": 27257,
    "name": "Ghana B",
    "zh_name": "加纳B队",
    "country": "Ghana",
    "aliases": [
      "加纳B队",
      "Ghana B"
    ]
  },
  {
    "id": 27260,
    "name": "North Macedonia U20",
    "zh_name": "北马其顿U20",
    "country": "Macedonia",
    "aliases": [
      "北马其顿U20",
      "North Macedonia U20"
    ]
  },
  {
    "id": 27277,
    "name": "Fauske Sprint",
    "zh_name": "福斯克冲刺",
    "country": "Norway",
    "aliases": [
      "福斯克冲刺",
      "Fauske Sprint"
    ]
  },
  {
    "id": 27308,
    "name": "Lindo FF",
    "zh_name": "林多",
    "country": "Sweden",
    "aliases": [
      "林多",
      "Lindo FF"
    ]
  },
  {
    "id": 27409,
    "name": "Rangers U17",
    "zh_name": "格拉斯哥流浪者U17",
    "country": "Scotland",
    "aliases": [
      "格拉斯哥流浪者U17",
      "Rangers U17"
    ]
  },
  {
    "id": 27431,
    "name": "PSG U17",
    "zh_name": "巴黎圣日耳曼U17",
    "country": "France",
    "aliases": [
      "巴黎圣日耳曼U17",
      "PSG U17"
    ]
  },
  {
    "id": 27565,
    "name": "Super Nova 2",
    "zh_name": "超新星B队",
    "country": "Latvia",
    "aliases": [
      "超新星B队",
      "Super Nova 2"
    ]
  },
  {
    "id": 27990,
    "name": "Nordhorn",
    "zh_name": "诺德霍恩",
    "country": "World",
    "aliases": [
      "诺德霍恩",
      "Nordhorn"
    ]
  },
  {
    "id": 28053,
    "name": "Estrela Calheta",
    "zh_name": "卡尔耶塔星",
    "country": "World",
    "aliases": [
      "卡尔耶塔星",
      "Estrela Calheta"
    ]
  },
  {
    "id": 28132,
    "name": "Bombarralense",
    "zh_name": "邦巴拉伦塞",
    "country": "Portugal",
    "aliases": [
      "邦巴拉伦塞",
      "Bombarralense"
    ]
  },
  {
    "id": 28172,
    "name": "ATC 65",
    "zh_name": "亨厄洛ATC65",
    "country": "Netherlands",
    "aliases": [
      "亨厄洛ATC65",
      "ATC 65"
    ]
  },
  {
    "id": 28173,
    "name": "Almkerk",
    "zh_name": "阿尔姆凯尔克",
    "country": "Netherlands",
    "aliases": [
      "阿尔姆凯尔克",
      "Almkerk"
    ]
  },
  {
    "id": 28175,
    "name": "GSV 28",
    "zh_name": "根豪特GSV28",
    "country": "Netherlands",
    "aliases": [
      "根豪特GSV28",
      "GSV 28"
    ]
  },
  {
    "id": 28177,
    "name": "Lierop",
    "zh_name": "利罗普",
    "country": "Netherlands",
    "aliases": [
      "利罗普",
      "Lierop"
    ]
  },
  {
    "id": 28178,
    "name": "NSVV",
    "zh_name": "努曼斯多普NSVV",
    "country": "Netherlands",
    "aliases": [
      "努曼斯多普NSVV",
      "NSVV"
    ]
  },
  {
    "id": 28179,
    "name": "Rkvv Spartaan",
    "zh_name": "鹿特丹斯巴达人",
    "country": "Netherlands",
    "aliases": [
      "鹿特丹斯巴达人",
      "Rkvv Spartaan"
    ]
  },
  {
    "id": 28180,
    "name": "Surhusterfean",
    "zh_name": "叙尔许斯特芬",
    "country": "Netherlands",
    "aliases": [
      "叙尔许斯特芬",
      "Surhusterfean"
    ]
  },
  {
    "id": 28187,
    "name": "Akita University",
    "zh_name": "秋田大学",
    "country": "Japan",
    "aliases": [
      "秋田大学",
      "Akita University"
    ]
  },
  {
    "id": 28188,
    "name": "Nagasaki Intl University",
    "zh_name": "长崎国际大学",
    "country": "Japan",
    "aliases": [
      "长崎国际大学",
      "Nagasaki Intl University"
    ]
  },
  {
    "id": 28190,
    "name": "Tohoku Gakuin University",
    "zh_name": "东北学院大学",
    "country": "Japan",
    "aliases": [
      "东北学院大学",
      "Tohoku Gakuin University"
    ]
  },
  {
    "id": 28255,
    "name": "Langevag",
    "zh_name": "朗格沃格",
    "country": "Norway",
    "aliases": [
      "朗格沃格",
      "Langevag"
    ]
  },
  {
    "id": 28257,
    "name": "Midsund",
    "zh_name": "米德松",
    "country": "Norway",
    "aliases": [
      "米德松",
      "Midsund"
    ]
  },
  {
    "id": 28258,
    "name": "National Kameratene",
    "zh_name": "纳蒂奥纳尔",
    "country": "Norway",
    "aliases": [
      "纳蒂奥纳尔",
      "National Kameratene"
    ]
  },
  {
    "id": 28261,
    "name": "Trysil FK",
    "zh_name": "特吕西尔",
    "country": "Norway",
    "aliases": [
      "特吕西尔",
      "Trysil FK"
    ]
  },
  {
    "id": 28263,
    "name": "Eidanger",
    "zh_name": "艾丹格尔",
    "country": "Norway",
    "aliases": [
      "艾丹格尔",
      "Eidanger"
    ]
  },
  {
    "id": 28264,
    "name": "Fyllingen",
    "zh_name": "卑尔根菲林根",
    "country": "Norway",
    "aliases": [
      "卑尔根菲林根",
      "Fyllingen"
    ]
  },
  {
    "id": 28265,
    "name": "Aurskog Finstadbru",
    "zh_name": "奥尔斯库格",
    "country": "Norway",
    "aliases": [
      "奥尔斯库格",
      "Aurskog Finstadbru"
    ]
  },
  {
    "id": 28333,
    "name": "Tunisia U21",
    "zh_name": "突尼斯U21",
    "country": "World",
    "aliases": [
      "突尼斯U21",
      "Tunisia U21"
    ]
  },
  {
    "id": 28339,
    "name": "Kelantan City",
    "zh_name": "吉兰丹城",
    "country": "Malaysia",
    "aliases": [
      "吉兰丹城",
      "Kelantan City"
    ]
  },
  {
    "id": 28341,
    "name": "Devizes Town",
    "zh_name": "迪韦齐斯城",
    "country": "England",
    "aliases": [
      "迪韦齐斯城",
      "Devizes Town"
    ]
  },
  {
    "id": 28342,
    "name": "Fleetlands",
    "zh_name": "弗利特兰兹",
    "country": "England",
    "aliases": [
      "弗利特兰兹",
      "Fleetlands"
    ]
  },
  {
    "id": 28343,
    "name": "Wolverhampton City",
    "zh_name": "伍尔弗汉普顿城",
    "country": "England",
    "aliases": [
      "伍尔弗汉普顿城",
      "Wolverhampton City"
    ]
  },
  {
    "id": 28344,
    "name": "St. Blazey",
    "zh_name": "圣布莱齐",
    "country": "England",
    "aliases": [
      "圣布莱齐",
      "St. Blazey"
    ]
  },
  {
    "id": 28467,
    "name": "Blaen-y-Maes",
    "zh_name": "布莱奈迈斯",
    "country": "Wales",
    "aliases": [
      "布莱奈迈斯",
      "Blaen-y-Maes"
    ]
  },
  {
    "id": 28470,
    "name": "Pontarddulais",
    "zh_name": "蓬塔杜莱斯",
    "country": "Wales",
    "aliases": [
      "蓬塔杜莱斯",
      "Pontarddulais"
    ]
  },
  {
    "id": 28516,
    "name": "DPU Thayang FC",
    "zh_name": "博仁大学塔扬",
    "country": "Thailand",
    "aliases": [
      "博仁大学塔扬",
      "DPU Thayang FC"
    ]
  },
  {
    "id": 28519,
    "name": "Nakhon Phanom United",
    "zh_name": "那空帕农联",
    "country": "Thailand",
    "aliases": [
      "那空帕农联",
      "Nakhon Phanom United"
    ]
  },
  {
    "id": 28521,
    "name": "Phetchaburi",
    "zh_name": "碧武里",
    "country": "Thailand",
    "aliases": [
      "碧武里",
      "Phetchaburi"
    ]
  },
  {
    "id": 28528,
    "name": "Central Africa W",
    "zh_name": "中非女足",
    "country": "World",
    "aliases": [
      "中非女足",
      "Central Africa W"
    ]
  },
  {
    "id": 28530,
    "name": "Cazin",
    "zh_name": "卡津",
    "country": "Bosnia",
    "aliases": [
      "卡津",
      "Cazin"
    ]
  },
  {
    "id": 28617,
    "name": "Baume Dames",
    "zh_name": "博姆莱达姆",
    "country": "France",
    "aliases": [
      "博姆莱达姆",
      "Baume Dames"
    ]
  },
  {
    "id": 28618,
    "name": "Boulazac",
    "zh_name": "布拉扎克",
    "country": "France",
    "aliases": [
      "布拉扎克",
      "Boulazac"
    ]
  },
  {
    "id": 28619,
    "name": "Buxerolles",
    "zh_name": "比克塞罗勒",
    "country": "France",
    "aliases": [
      "比克塞罗勒",
      "Buxerolles"
    ]
  },
  {
    "id": 28620,
    "name": "CPB Brequigny",
    "zh_name": "雷恩布雷基尼",
    "country": "France",
    "aliases": [
      "雷恩布雷基尼",
      "CPB Brequigny"
    ]
  },
  {
    "id": 28621,
    "name": "Castelbourgeois",
    "zh_name": "沙托堡",
    "country": "France",
    "aliases": [
      "沙托堡",
      "Castelbourgeois"
    ]
  },
  {
    "id": 28622,
    "name": "Cheruy",
    "zh_name": "蓬德谢吕",
    "country": "France",
    "aliases": [
      "蓬德谢吕",
      "Cheruy"
    ]
  },
  {
    "id": 28623,
    "name": "Claira/Laurent",
    "zh_name": "克莱拉圣洛朗",
    "country": "France",
    "aliases": [
      "克莱拉圣洛朗",
      "Claira/Laurent"
    ]
  },
  {
    "id": 28624,
    "name": "Fecamp",
    "zh_name": "费康",
    "country": "France",
    "aliases": [
      "费康",
      "Fecamp"
    ]
  },
  {
    "id": 28625,
    "name": "Contres",
    "zh_name": "孔特尔",
    "country": "France",
    "aliases": [
      "孔特尔",
      "Contres"
    ]
  },
  {
    "id": 28626,
    "name": "Firminy",
    "zh_name": "菲尔米尼",
    "country": "France",
    "aliases": [
      "菲尔米尼",
      "Firminy"
    ]
  },
  {
    "id": 28627,
    "name": "Horizon Patho",
    "zh_name": "帕托地平线",
    "country": "France",
    "aliases": [
      "帕托地平线",
      "Horizon Patho"
    ]
  },
  {
    "id": 28629,
    "name": "La Neuvillette",
    "zh_name": "拉讷维莱特",
    "country": "France",
    "aliases": [
      "拉讷维莱特",
      "La Neuvillette"
    ]
  },
  {
    "id": 28630,
    "name": "Macaire",
    "zh_name": "圣马凯尔",
    "country": "France",
    "aliases": [
      "圣马凯尔",
      "Macaire"
    ]
  },
  {
    "id": 28632,
    "name": "Violaines",
    "zh_name": "维奥莱讷",
    "country": "France",
    "aliases": [
      "维奥莱讷",
      "Violaines"
    ]
  },
  {
    "id": 28633,
    "name": "Tinteniac",
    "zh_name": "坦泰尼亚克",
    "country": "France",
    "aliases": [
      "坦泰尼亚克",
      "Tinteniac"
    ]
  },
  {
    "id": 28634,
    "name": "Yerres Crosne",
    "zh_name": "耶尔克罗讷",
    "country": "France",
    "aliases": [
      "耶尔克罗讷",
      "Yerres Crosne"
    ]
  },
  {
    "id": 28635,
    "name": "Verson",
    "zh_name": "韦尔松",
    "country": "France",
    "aliases": [
      "韦尔松",
      "Verson"
    ]
  },
  {
    "id": 28636,
    "name": "Maisons Alfort",
    "zh_name": "迈松阿尔福",
    "country": "France",
    "aliases": [
      "迈松阿尔福",
      "Maisons Alfort"
    ]
  },
  {
    "id": 28639,
    "name": "Veauche",
    "zh_name": "沃什",
    "country": "France",
    "aliases": [
      "沃什",
      "Veauche"
    ]
  },
  {
    "id": 28640,
    "name": "OM Cambrai",
    "zh_name": "康布雷OM",
    "country": "France",
    "aliases": [
      "康布雷OM",
      "OM Cambrai"
    ]
  },
  {
    "id": 28642,
    "name": "Metz ESAP",
    "zh_name": "梅斯ESAP",
    "country": "France",
    "aliases": [
      "梅斯ESAP",
      "Metz ESAP"
    ]
  },
  {
    "id": 28644,
    "name": "Rhone-Crussol",
    "zh_name": "罗讷克吕索尔",
    "country": "France",
    "aliases": [
      "罗讷克吕索尔",
      "Rhone-Crussol"
    ]
  },
  {
    "id": 28648,
    "name": "St Sebastien",
    "zh_name": "卢瓦尔圣塞巴斯蒂安",
    "country": "France",
    "aliases": [
      "卢瓦尔圣塞巴斯蒂安",
      "St Sebastien"
    ]
  },
  {
    "id": 28653,
    "name": "Tatinghem",
    "zh_name": "塔坦盖姆",
    "country": "France",
    "aliases": [
      "塔坦盖姆",
      "Tatinghem"
    ]
  },
  {
    "id": 28654,
    "name": "US Montreuil-sur-Mer",
    "zh_name": "滨海蒙特勒伊",
    "country": "France",
    "aliases": [
      "滨海蒙特勒伊",
      "US Montreuil-sur-Mer"
    ]
  },
  {
    "id": 28684,
    "name": "Gabon W",
    "zh_name": "加蓬女足",
    "country": "World",
    "aliases": [
      "加蓬女足",
      "Gabon W"
    ]
  },
  {
    "id": 141,
    "name": "Brasil DE Pelotas",
    "zh_name": "佩洛塔斯巴西",
    "country": "Brazil",
    "aliases": [
      "佩洛塔斯巴西",
      "Brasil DE Pelotas"
    ]
  },
  {
    "id": 668,
    "name": "Ballymena United",
    "zh_name": "巴利米纳联",
    "country": "Northern-Ireland",
    "aliases": [
      "巴利米纳联",
      "Ballymena United"
    ]
  },
  {
    "id": 815,
    "name": "CS Herediano",
    "zh_name": "埃雷迪亚诺",
    "country": "Costa-Rica",
    "aliases": [
      "埃雷迪亚诺",
      "CS Herediano"
    ]
  },
  {
    "id": 834,
    "name": "Changchun Yatai",
    "zh_name": "长春亚泰",
    "country": "China",
    "aliases": [
      "长春亚泰",
      "Changchun Yatai"
    ]
  },
  {
    "id": 849,
    "name": "Shijiazhuang Y. J.",
    "zh_name": "石家庄永昌",
    "country": "China",
    "aliases": [
      "石家庄永昌",
      "Shijiazhuang Y. J."
    ]
  },
  {
    "id": 981,
    "name": "CA Bizertin",
    "zh_name": "比塞大",
    "country": "Tunisia",
    "aliases": [
      "比塞大",
      "CA Bizertin"
    ]
  },
  {
    "id": 983,
    "name": "CS Sfaxien",
    "zh_name": "斯法克西恩",
    "country": "Tunisia",
    "aliases": [
      "斯法克西恩",
      "CS Sfaxien"
    ]
  },
  {
    "id": 984,
    "name": "ES Metlaoui",
    "zh_name": "迈特劳维",
    "country": "Tunisia",
    "aliases": [
      "迈特劳维",
      "ES Metlaoui"
    ]
  },
  {
    "id": 985,
    "name": "Stade Gabesien",
    "zh_name": "加贝斯体育场",
    "country": "Tunisia",
    "aliases": [
      "加贝斯体育场",
      "Stade Gabesien"
    ]
  },
  {
    "id": 986,
    "name": "US Ben Guerdane",
    "zh_name": "本加尔丹",
    "country": "Tunisia",
    "aliases": [
      "本加尔丹",
      "US Ben Guerdane"
    ]
  },
  {
    "id": 987,
    "name": "AS Gabes",
    "zh_name": "加贝斯",
    "country": "Tunisia",
    "aliases": [
      "加贝斯",
      "AS Gabes"
    ]
  },
  {
    "id": 988,
    "name": "Club Africain",
    "zh_name": "突尼斯非洲人",
    "country": "Tunisia",
    "aliases": [
      "突尼斯非洲人",
      "Club Africain"
    ]
  },
  {
    "id": 989,
    "name": "ES Zarzis",
    "zh_name": "扎尔齐斯",
    "country": "Tunisia",
    "aliases": [
      "扎尔齐斯",
      "ES Zarzis"
    ]
  },
  {
    "id": 990,
    "name": "ES Sahel",
    "zh_name": "沙希尔星",
    "country": "Tunisia",
    "aliases": [
      "沙希尔星",
      "ES Sahel"
    ]
  },
  {
    "id": 991,
    "name": "Stade Tunisien",
    "zh_name": "突尼斯体育",
    "country": "Tunisia",
    "aliases": [
      "突尼斯体育",
      "Stade Tunisien"
    ]
  },
  {
    "id": 992,
    "name": "US Monastirienne",
    "zh_name": "莫纳斯提尔",
    "country": "Tunisia",
    "aliases": [
      "莫纳斯提尔",
      "US Monastirienne"
    ]
  },
  {
    "id": 993,
    "name": "JS Kairouanaise",
    "zh_name": "凯鲁万",
    "country": "Tunisia",
    "aliases": [
      "凯鲁万",
      "JS Kairouanaise"
    ]
  },
  {
    "id": 1023,
    "name": "Admira Wacker",
    "zh_name": "艾德米拉",
    "country": "Austria",
    "aliases": [
      "艾德米拉",
      "Admira Wacker"
    ]
  },
  {
    "id": 1073,
    "name": "Wacker Innsbruck",
    "zh_name": "因斯布鲁克",
    "country": "Austria",
    "aliases": [
      "因斯布鲁克",
      "Wacker Innsbruck"
    ]
  },
  {
    "id": 1140,
    "name": "Patriotas",
    "zh_name": "博亚卡爱国者",
    "country": "Colombia",
    "aliases": [
      "博亚卡爱国者",
      "Patriotas"
    ]
  },
  {
    "id": 1143,
    "name": "Leones FC",
    "zh_name": "伊塔圭雄狮",
    "country": "Colombia",
    "aliases": [
      "伊塔圭雄狮",
      "Leones FC"
    ]
  },
  {
    "id": 1190,
    "name": "US Tataouine",
    "zh_name": "泰塔温",
    "country": "Tunisia",
    "aliases": [
      "泰塔温",
      "US Tataouine"
    ]
  },
  {
    "id": 1191,
    "name": "CS Hammam-Lif",
    "zh_name": "哈马姆利夫",
    "country": "Tunisia",
    "aliases": [
      "哈马姆利夫",
      "CS Hammam-Lif"
    ]
  },
  {
    "id": 1397,
    "name": "SV Horn",
    "zh_name": "霍恩",
    "country": "Austria",
    "aliases": [
      "霍恩",
      "SV Horn"
    ]
  },
  {
    "id": 1402,
    "name": "SV Lafnitz",
    "zh_name": "拉夫尼茨",
    "country": "Austria",
    "aliases": [
      "拉夫尼茨",
      "SV Lafnitz"
    ]
  },
  {
    "id": 1404,
    "name": "SKU Amstetten",
    "zh_name": "阿姆斯泰滕",
    "country": "Austria",
    "aliases": [
      "阿姆斯泰滕",
      "SKU Amstetten"
    ]
  },
  {
    "id": 1405,
    "name": "Austria Klagenfurt",
    "zh_name": "奥地利克拉根福",
    "country": "Austria",
    "aliases": [
      "奥地利克拉根福",
      "Austria Klagenfurt"
    ]
  },
  {
    "id": 1439,
    "name": "Meizhou Kejia",
    "zh_name": "梅州客家",
    "country": "China",
    "aliases": [
      "梅州客家",
      "Meizhou Kejia"
    ]
  },
  {
    "id": 1460,
    "name": "Popayan",
    "zh_name": "波帕扬",
    "country": "Colombia",
    "aliases": [
      "波帕扬",
      "Popayan"
    ]
  },
  {
    "id": 1463,
    "name": "Real Santander",
    "zh_name": "皇家桑坦德",
    "country": "Colombia",
    "aliases": [
      "皇家桑坦德",
      "Real Santander"
    ]
  },
  {
    "id": 1468,
    "name": "Depor FC",
    "zh_name": "卡利德波尔",
    "country": "Colombia",
    "aliases": [
      "卡利德波尔",
      "Depor FC"
    ]
  },
  {
    "id": 1469,
    "name": "Orsomarso",
    "zh_name": "奥尔索马索",
    "country": "Colombia",
    "aliases": [
      "奥尔索马索",
      "Orsomarso"
    ]
  },
  {
    "id": 1545,
    "name": "Nepal",
    "zh_name": "尼泊尔",
    "country": "Nepal",
    "aliases": [
      "尼泊尔",
      "Nepal"
    ]
  },
  {
    "id": 1558,
    "name": "Laos",
    "zh_name": "老挝",
    "country": "Laos",
    "aliases": [
      "老挝",
      "Laos"
    ]
  },
  {
    "id": 2205,
    "name": "Avenida",
    "zh_name": "阿韦尼达",
    "country": "Brazil",
    "aliases": [
      "阿韦尼达",
      "Avenida"
    ]
  },
  {
    "id": 2232,
    "name": "Sao Jose",
    "zh_name": "阿雷格里港圣若泽",
    "country": "Brazil",
    "aliases": [
      "阿雷格里港圣若泽",
      "Sao Jose"
    ]
  },
  {
    "id": 2626,
    "name": "Nantong Zhiyun",
    "zh_name": "南通支云",
    "country": "China",
    "aliases": [
      "南通支云",
      "Nantong Zhiyun"
    ]
  },
  {
    "id": 2773,
    "name": "Nakhon Ratchasima FC",
    "zh_name": "呵叻",
    "country": "Thailand",
    "aliases": [
      "呵叻",
      "Nakhon Ratchasima FC"
    ]
  },
  {
    "id": 2815,
    "name": "Trujillanos FC",
    "zh_name": "特鲁希利亚诺斯",
    "country": "Venezuela",
    "aliases": [
      "特鲁希利亚诺斯",
      "Trujillanos FC"
    ]
  },
  {
    "id": 3437,
    "name": "Cavalier",
    "zh_name": "牙买加骑兵",
    "country": "Jamaica",
    "aliases": [
      "牙买加骑兵",
      "Cavalier"
    ]
  },
  {
    "id": 3476,
    "name": "Jamshedpur",
    "zh_name": "贾姆谢德布尔",
    "country": "India",
    "aliases": [
      "贾姆谢德布尔",
      "Jamshedpur"
    ]
  },
  {
    "id": 3493,
    "name": "Stal Mielec",
    "zh_name": "米列茨",
    "country": "Poland",
    "aliases": [
      "米列茨",
      "Stal Mielec"
    ]
  },
  {
    "id": 3656,
    "name": "Antigua GFC",
    "zh_name": "安提瓜GFC",
    "country": "Guatemala",
    "aliases": [
      "安提瓜GFC",
      "Antigua GFC"
    ]
  },
  {
    "id": 4184,
    "name": "AB",
    "zh_name": "阿吉尔AB",
    "country": "Faroe-Islands",
    "aliases": [
      "阿吉尔AB",
      "AB"
    ]
  },
  {
    "id": 4255,
    "name": "Dornbirn",
    "zh_name": "多恩比恩",
    "country": "Austria",
    "aliases": [
      "多恩比恩",
      "Dornbirn"
    ]
  },
  {
    "id": 4438,
    "name": "Real du Cap",
    "zh_name": "海地角皇家",
    "country": "Haiti",
    "aliases": [
      "海地角皇家",
      "Real du Cap"
    ]
  },
  {
    "id": 4560,
    "name": "Zhetysu",
    "zh_name": "杰特苏",
    "country": "Kazakhstan",
    "aliases": [
      "杰特苏",
      "Zhetysu"
    ]
  },
  {
    "id": 4645,
    "name": "Real Estelí",
    "zh_name": "皇家埃斯特利",
    "country": "Nicaragua",
    "aliases": [
      "皇家埃斯特利",
      "Real Estelí"
    ]
  },
  {
    "id": 4655,
    "name": "Grêmio Barueri",
    "zh_name": "巴鲁埃里格雷米奥",
    "country": "Brazil",
    "aliases": [
      "巴鲁埃里格雷米奥",
      "Grêmio Barueri"
    ]
  },
  {
    "id": 4681,
    "name": "Haringey Borough",
    "zh_name": "哈林盖",
    "country": "England",
    "aliases": [
      "哈林盖",
      "Haringey Borough"
    ]
  },
  {
    "id": 4683,
    "name": "Metropolitan Police",
    "zh_name": "警察",
    "country": "England",
    "aliases": [
      "警察",
      "Metropolitan Police"
    ]
  },
  {
    "id": 4693,
    "name": "Heybridge Swifts",
    "zh_name": "海布里奇",
    "country": "England",
    "aliases": [
      "海布里奇",
      "Heybridge Swifts"
    ]
  },
  {
    "id": 4697,
    "name": "Nantwich Town",
    "zh_name": "楠特威奇",
    "country": "England",
    "aliases": [
      "楠特威奇",
      "Nantwich Town"
    ]
  },
  {
    "id": 4706,
    "name": "Merstham",
    "zh_name": "梅尔斯特姆",
    "country": "England",
    "aliases": [
      "梅尔斯特姆",
      "Merstham"
    ]
  },
  {
    "id": 4712,
    "name": "Westfields",
    "zh_name": "韦斯特菲尔德",
    "country": "England",
    "aliases": [
      "韦斯特菲尔德",
      "Westfields"
    ]
  },
  {
    "id": 4942,
    "name": "Gurten",
    "zh_name": "古尔滕",
    "country": "Austria",
    "aliases": [
      "古尔滕",
      "Gurten"
    ]
  },
  {
    "id": 4945,
    "name": "Hohenems",
    "zh_name": "霍恩姆斯",
    "country": "Austria",
    "aliases": [
      "霍恩姆斯",
      "Hohenems"
    ]
  },
  {
    "id": 4952,
    "name": "Mannsdorf-Großenzersdorf",
    "zh_name": "曼斯多夫",
    "country": "Austria",
    "aliases": [
      "曼斯多夫",
      "Mannsdorf-Großenzersdorf"
    ]
  },
  {
    "id": 4954,
    "name": "Neusiedl",
    "zh_name": "诺伊赛德尔",
    "country": "Austria",
    "aliases": [
      "诺伊赛德尔",
      "Neusiedl"
    ]
  },
  {
    "id": 4955,
    "name": "Parndorf",
    "zh_name": "潘多夫",
    "country": "Austria",
    "aliases": [
      "潘多夫",
      "Parndorf"
    ]
  },
  {
    "id": 4961,
    "name": "Traiskirchen",
    "zh_name": "特赖斯基兴",
    "country": "Austria",
    "aliases": [
      "特赖斯基兴",
      "Traiskirchen"
    ]
  },
  {
    "id": 4962,
    "name": "Treibach",
    "zh_name": "特雷巴赫",
    "country": "Austria",
    "aliases": [
      "特雷巴赫",
      "Treibach"
    ]
  },
  {
    "id": 4964,
    "name": "Union Vöcklamarkt",
    "zh_name": "弗克拉马克特",
    "country": "Austria",
    "aliases": [
      "弗克拉马克特",
      "Union Vöcklamarkt"
    ]
  },
  {
    "id": 4965,
    "name": "Wiener SC",
    "zh_name": "维也纳SC",
    "country": "Austria",
    "aliases": [
      "维也纳SC",
      "Wiener SC"
    ]
  },
  {
    "id": 4967,
    "name": "Wolfsberg",
    "zh_name": "沃尔夫斯贝格",
    "country": "Austria",
    "aliases": [
      "沃尔夫斯贝格",
      "Wolfsberg"
    ]
  },
  {
    "id": 4975,
    "name": "Lendorf",
    "zh_name": "伦多夫",
    "country": "Austria",
    "aliases": [
      "伦多夫",
      "Lendorf"
    ]
  },
  {
    "id": 4979,
    "name": "Oedt",
    "zh_name": "奥特",
    "country": "Austria",
    "aliases": [
      "奥特",
      "Oedt"
    ]
  },
  {
    "id": 4980,
    "name": "Pinzgau Saalfelden",
    "zh_name": "萨尔费尔登",
    "country": "Austria",
    "aliases": [
      "萨尔费尔登",
      "Pinzgau Saalfelden"
    ]
  },
  {
    "id": 4981,
    "name": "SVG Reichenau",
    "zh_name": "赖谢瑙",
    "country": "Austria",
    "aliases": [
      "赖谢瑙",
      "SVG Reichenau"
    ]
  },
  {
    "id": 4993,
    "name": "Stripfing",
    "zh_name": "斯特里平",
    "country": "Austria",
    "aliases": [
      "斯特里平",
      "Stripfing"
    ]
  },
  {
    "id": 4996,
    "name": "Weiz",
    "zh_name": "魏茨",
    "country": "Austria",
    "aliases": [
      "魏茨",
      "Weiz"
    ]
  },
  {
    "id": 5000,
    "name": "Austria Salzburg",
    "zh_name": "奥地利萨尔茨堡",
    "country": "Austria",
    "aliases": [
      "奥地利萨尔茨堡",
      "Austria Salzburg"
    ]
  },
  {
    "id": 5169,
    "name": "Turks and Caicos Islands",
    "zh_name": "特克斯和凯科斯群岛",
    "country": "Turks-and-Caicos-Islands",
    "aliases": [
      "特克斯和凯科斯群岛",
      "Turks and Caicos Islands"
    ]
  },
  {
    "id": 5313,
    "name": "Espoir",
    "zh_name": "希望",
    "country": "Rwanda",
    "aliases": [
      "希望",
      "Espoir"
    ]
  },
  {
    "id": 6252,
    "name": "CS Chebba",
    "zh_name": "切巴",
    "country": "Tunisia",
    "aliases": [
      "切巴",
      "CS Chebba"
    ]
  },
  {
    "id": 6253,
    "name": "AS Soliman",
    "zh_name": "索利曼",
    "country": "Tunisia",
    "aliases": [
      "索利曼",
      "AS Soliman"
    ]
  },
  {
    "id": 6972,
    "name": "Brumunddal",
    "zh_name": "布鲁蒙达尔",
    "country": "Norway",
    "aliases": [
      "布鲁蒙达尔",
      "Brumunddal"
    ]
  },
  {
    "id": 6986,
    "name": "Fram",
    "zh_name": "拉尔维克弗拉姆",
    "country": "Norway",
    "aliases": [
      "拉尔维克弗拉姆",
      "Fram"
    ]
  },
  {
    "id": 7018,
    "name": "Oppsal",
    "zh_name": "奥普萨尔",
    "country": "Norway",
    "aliases": [
      "奥普萨尔",
      "Oppsal"
    ]
  },
  {
    "id": 7205,
    "name": "AFC Sudbury",
    "zh_name": "AFC萨德伯里",
    "country": "England",
    "aliases": [
      "AFC萨德伯里",
      "AFC Sudbury"
    ]
  },
  {
    "id": 7206,
    "name": "Ashford United",
    "zh_name": "阿什福德联",
    "country": "England",
    "aliases": [
      "阿什福德联",
      "Ashford United"
    ]
  },
  {
    "id": 7208,
    "name": "Aylesbury United",
    "zh_name": "艾尔斯伯里联",
    "country": "England",
    "aliases": [
      "艾尔斯伯里联",
      "Aylesbury United"
    ]
  },
  {
    "id": 7209,
    "name": "Barking",
    "zh_name": "巴尔金",
    "country": "England",
    "aliases": [
      "巴尔金",
      "Barking"
    ]
  },
  {
    "id": 7210,
    "name": "Barnstaple Town",
    "zh_name": "巴恩斯特普尔",
    "country": "England",
    "aliases": [
      "巴恩斯特普尔",
      "Barnstaple Town"
    ]
  },
  {
    "id": 7211,
    "name": "Basildon United",
    "zh_name": "巴西尔登联",
    "country": "England",
    "aliases": [
      "巴西尔登联",
      "Basildon United"
    ]
  },
  {
    "id": 7212,
    "name": "Bedfont Sports",
    "zh_name": "贝德冯特",
    "country": "England",
    "aliases": [
      "贝德冯特",
      "Bedfont Sports"
    ]
  },
  {
    "id": 7215,
    "name": "Bideford",
    "zh_name": "比德福德",
    "country": "England",
    "aliases": [
      "比德福德",
      "Bideford"
    ]
  },
  {
    "id": 7219,
    "name": "Chipstead",
    "zh_name": "奇普斯特德",
    "country": "England",
    "aliases": [
      "奇普斯特德",
      "Chipstead"
    ]
  },
  {
    "id": 7220,
    "name": "Cinderford Town",
    "zh_name": "辛德福德",
    "country": "England",
    "aliases": [
      "辛德福德",
      "Cinderford Town"
    ]
  },
  {
    "id": 7221,
    "name": "Corby Town",
    "zh_name": "考比",
    "country": "England",
    "aliases": [
      "考比",
      "Corby Town"
    ]
  },
  {
    "id": 7227,
    "name": "Glossop North End",
    "zh_name": "格洛索普",
    "country": "England",
    "aliases": [
      "格洛索普",
      "Glossop North End"
    ]
  },
  {
    "id": 7229,
    "name": "Great Wakering Rovers",
    "zh_name": "大韦克林",
    "country": "England",
    "aliases": [
      "大韦克林",
      "Great Wakering Rovers"
    ]
  },
  {
    "id": 7230,
    "name": "Guernsey",
    "zh_name": "根西",
    "country": "England",
    "aliases": [
      "根西",
      "Guernsey"
    ]
  },
  {
    "id": 7231,
    "name": "Hastings United",
    "zh_name": "黑斯廷斯",
    "country": "England",
    "aliases": [
      "黑斯廷斯",
      "Hastings United"
    ]
  },
  {
    "id": 7233,
    "name": "Highworth Town",
    "zh_name": "海沃思",
    "country": "England",
    "aliases": [
      "海沃思",
      "Highworth Town"
    ]
  },
  {
    "id": 7234,
    "name": "Histon",
    "zh_name": "希斯顿",
    "country": "England",
    "aliases": [
      "希斯顿",
      "Histon"
    ]
  },
  {
    "id": 7235,
    "name": "Hythe Town",
    "zh_name": "海斯",
    "country": "England",
    "aliases": [
      "海斯",
      "Hythe Town"
    ]
  },
  {
    "id": 7237,
    "name": "Kendal Town",
    "zh_name": "肯德尔",
    "country": "England",
    "aliases": [
      "肯德尔",
      "Kendal Town"
    ]
  },
  {
    "id": 7238,
    "name": "Larkhall Athletic",
    "zh_name": "拉克哈尔",
    "country": "England",
    "aliases": [
      "拉克哈尔",
      "Larkhall Athletic"
    ]
  },
  {
    "id": 7241,
    "name": "Melksham Town",
    "zh_name": "梅尔克舍姆",
    "country": "England",
    "aliases": [
      "梅尔克舍姆",
      "Melksham Town"
    ]
  },
  {
    "id": 7243,
    "name": "Northwood",
    "zh_name": "诺斯伍德",
    "country": "England",
    "aliases": [
      "诺斯伍德",
      "Northwood"
    ]
  },
  {
    "id": 7244,
    "name": "Paulton Rovers",
    "zh_name": "波尔顿",
    "country": "England",
    "aliases": [
      "波尔顿",
      "Paulton Rovers"
    ]
  },
  {
    "id": 7245,
    "name": "Phoenix Sports",
    "zh_name": "菲尼克斯体育",
    "country": "England",
    "aliases": [
      "菲尼克斯体育",
      "Phoenix Sports"
    ]
  },
  {
    "id": 7246,
    "name": "Pickering Town",
    "zh_name": "皮克林",
    "country": "England",
    "aliases": [
      "皮克林",
      "Pickering Town"
    ]
  },
  {
    "id": 7249,
    "name": "Sevenoaks Town",
    "zh_name": "七橡树",
    "country": "England",
    "aliases": [
      "七橡树",
      "Sevenoaks Town"
    ]
  },
  {
    "id": 7251,
    "name": "South Park",
    "zh_name": "南公园",
    "country": "England",
    "aliases": [
      "南公园",
      "South Park"
    ]
  },
  {
    "id": 7253,
    "name": "Sutton Coldfield Town",
    "zh_name": "萨顿科尔菲尔德",
    "country": "England",
    "aliases": [
      "萨顿科尔菲尔德",
      "Sutton Coldfield Town"
    ]
  },
  {
    "id": 7254,
    "name": "Thatcham Town",
    "zh_name": "萨彻姆",
    "country": "England",
    "aliases": [
      "萨彻姆",
      "Thatcham Town"
    ]
  },
  {
    "id": 7255,
    "name": "Tilbury",
    "zh_name": "蒂尔伯里",
    "country": "England",
    "aliases": [
      "蒂尔伯里",
      "Tilbury"
    ]
  },
  {
    "id": 7256,
    "name": "Tooting & Mitcham United",
    "zh_name": "图廷米查姆",
    "country": "England",
    "aliases": [
      "图廷米查姆",
      "Tooting & Mitcham United"
    ]
  },
  {
    "id": 7258,
    "name": "VCD Athletic",
    "zh_name": "VCD竞技",
    "country": "England",
    "aliases": [
      "VCD竞技",
      "VCD Athletic"
    ]
  },
  {
    "id": 7263,
    "name": "Willand Rovers",
    "zh_name": "威兰德",
    "country": "England",
    "aliases": [
      "威兰德",
      "Willand Rovers"
    ]
  },
  {
    "id": 7611,
    "name": "AFC Kempston Rovers",
    "zh_name": "肯普斯顿流浪者",
    "country": "England",
    "aliases": [
      "肯普斯顿流浪者",
      "AFC Kempston Rovers"
    ]
  },
  {
    "id": 7613,
    "name": "Ashford Town (Middlesex)",
    "zh_name": "阿什福德(米德尔塞克斯)",
    "country": "England",
    "aliases": [
      "阿什福德(米德尔塞克斯)",
      "Ashford Town (Middlesex)"
    ]
  },
  {
    "id": 7614,
    "name": "Barton Rovers",
    "zh_name": "巴顿流浪者",
    "country": "England",
    "aliases": [
      "巴顿流浪者",
      "Barton Rovers"
    ]
  },
  {
    "id": 7618,
    "name": "Biggleswade",
    "zh_name": "比格尔斯韦德",
    "country": "England",
    "aliases": [
      "比格尔斯韦德",
      "Biggleswade"
    ]
  },
  {
    "id": 7620,
    "name": "Brighouse Town",
    "zh_name": "布里格豪斯",
    "country": "England",
    "aliases": [
      "布里格豪斯",
      "Brighouse Town"
    ]
  },
  {
    "id": 7621,
    "name": "Bristol Manor Farm",
    "zh_name": "布里斯托尔庄园农场",
    "country": "England",
    "aliases": [
      "布里斯托尔庄园农场",
      "Bristol Manor Farm"
    ]
  },
  {
    "id": 7624,
    "name": "Carlton Town",
    "zh_name": "卡尔顿",
    "country": "England",
    "aliases": [
      "卡尔顿",
      "Carlton Town"
    ]
  },
  {
    "id": 7626,
    "name": "Chasetown",
    "zh_name": "蔡斯敦",
    "country": "England",
    "aliases": [
      "蔡斯敦",
      "Chasetown"
    ]
  },
  {
    "id": 7630,
    "name": "City of Liverpool",
    "zh_name": "利物浦城",
    "country": "England",
    "aliases": [
      "利物浦城",
      "City of Liverpool"
    ]
  },
  {
    "id": 7632,
    "name": "Clitheroe",
    "zh_name": "克利瑟罗",
    "country": "England",
    "aliases": [
      "克利瑟罗",
      "Clitheroe"
    ]
  },
  {
    "id": 7634,
    "name": "Coleshill Town",
    "zh_name": "科尔斯希尔",
    "country": "England",
    "aliases": [
      "科尔斯希尔",
      "Coleshill Town"
    ]
  },
  {
    "id": 7636,
    "name": "Cray Valley PM",
    "zh_name": "克雷谷PM",
    "country": "England",
    "aliases": [
      "克雷谷PM",
      "Cray Valley PM"
    ]
  },
  {
    "id": 7637,
    "name": "Daventry Town",
    "zh_name": "达文特里",
    "country": "England",
    "aliases": [
      "达文特里",
      "Daventry Town"
    ]
  },
  {
    "id": 7638,
    "name": "Dereham Town",
    "zh_name": "迪勒姆",
    "country": "England",
    "aliases": [
      "迪勒姆",
      "Dereham Town"
    ]
  },
  {
    "id": 7643,
    "name": "Frickley Athletic",
    "zh_name": "弗里克利",
    "country": "England",
    "aliases": [
      "弗里克利",
      "Frickley Athletic"
    ]
  },
  {
    "id": 7646,
    "name": "Harlow Town",
    "zh_name": "哈洛",
    "country": "England",
    "aliases": [
      "哈洛",
      "Harlow Town"
    ]
  },
  {
    "id": 7648,
    "name": "Hertford Town",
    "zh_name": "赫特福德",
    "country": "England",
    "aliases": [
      "赫特福德",
      "Hertford Town"
    ]
  },
  {
    "id": 7650,
    "name": "Kidlington",
    "zh_name": "基德灵顿",
    "country": "England",
    "aliases": [
      "基德灵顿",
      "Kidlington"
    ]
  },
  {
    "id": 7651,
    "name": "Kidsgrove Athletic",
    "zh_name": "基兹格罗夫",
    "country": "England",
    "aliases": [
      "基兹格罗夫",
      "Kidsgrove Athletic"
    ]
  },
  {
    "id": 7652,
    "name": "Lincoln United",
    "zh_name": "林肯联",
    "country": "England",
    "aliases": [
      "林肯联",
      "Lincoln United"
    ]
  },
  {
    "id": 7657,
    "name": "Marlow",
    "zh_name": "马洛",
    "country": "England",
    "aliases": [
      "马洛",
      "Marlow"
    ]
  },
  {
    "id": 7659,
    "name": "Moneyfields",
    "zh_name": "莫尼菲尔兹",
    "country": "England",
    "aliases": [
      "莫尼菲尔兹",
      "Moneyfields"
    ]
  },
  {
    "id": 7660,
    "name": "Mossley",
    "zh_name": "莫斯利",
    "country": "England",
    "aliases": [
      "莫斯利",
      "Mossley"
    ]
  },
  {
    "id": 7661,
    "name": "North Leigh",
    "zh_name": "诺斯利",
    "country": "England",
    "aliases": [
      "诺斯利",
      "North Leigh"
    ]
  },
  {
    "id": 7664,
    "name": "Ramsbottom United",
    "zh_name": "拉姆斯博特姆",
    "country": "England",
    "aliases": [
      "拉姆斯博特姆",
      "Ramsbottom United"
    ]
  },
  {
    "id": 7666,
    "name": "Runcorn Linnets",
    "zh_name": "朗科恩",
    "country": "England",
    "aliases": [
      "朗科恩",
      "Runcorn Linnets"
    ]
  },
  {
    "id": 7667,
    "name": "Sheffield",
    "zh_name": "谢菲尔德FC",
    "country": "England",
    "aliases": [
      "谢菲尔德FC",
      "Sheffield"
    ]
  },
  {
    "id": 7670,
    "name": "Soham Town Rangers",
    "zh_name": "索汉姆",
    "country": "England",
    "aliases": [
      "索汉姆",
      "Soham Town Rangers"
    ]
  },
  {
    "id": 7672,
    "name": "St Neots Town",
    "zh_name": "圣尼茨",
    "country": "England",
    "aliases": [
      "圣尼茨",
      "St Neots Town"
    ]
  },
  {
    "id": 7679,
    "name": "Welwyn Garden City",
    "zh_name": "韦林花园城",
    "country": "England",
    "aliases": [
      "韦林花园城",
      "Welwyn Garden City"
    ]
  },
  {
    "id": 7681,
    "name": "Widnes",
    "zh_name": "威德尼斯",
    "country": "England",
    "aliases": [
      "威德尼斯",
      "Widnes"
    ]
  },
  {
    "id": 7682,
    "name": "Winchester City",
    "zh_name": "温切斯特城",
    "country": "England",
    "aliases": [
      "温切斯特城",
      "Winchester City"
    ]
  },
  {
    "id": 7683,
    "name": "Wisbech Town",
    "zh_name": "威斯比奇",
    "country": "England",
    "aliases": [
      "威斯比奇",
      "Wisbech Town"
    ]
  },
  {
    "id": 7697,
    "name": "Barwell",
    "zh_name": "巴威尔",
    "country": "England",
    "aliases": [
      "巴威尔",
      "Barwell"
    ]
  },
  {
    "id": 7699,
    "name": "Beaconsfield Town",
    "zh_name": "比肯斯菲尔德",
    "country": "England",
    "aliases": [
      "比肯斯菲尔德",
      "Beaconsfield Town"
    ]
  },
  {
    "id": 7703,
    "name": "Bognor Regis Town",
    "zh_name": "博格诺里吉斯",
    "country": "England",
    "aliases": [
      "博格诺里吉斯",
      "Bognor Regis Town"
    ]
  },
  {
    "id": 7704,
    "name": "Brightlingsea Regent",
    "zh_name": "布莱特灵西",
    "country": "England",
    "aliases": [
      "布莱特灵西",
      "Brightlingsea Regent"
    ]
  },
  {
    "id": 7710,
    "name": "Corinthian-Casuals",
    "zh_name": "科林蒂安-卡苏奥斯",
    "country": "England",
    "aliases": [
      "科林蒂安-卡苏奥斯",
      "Corinthian-Casuals"
    ]
  },
  {
    "id": 7718,
    "name": "Grantham Town",
    "zh_name": "格兰瑟姆",
    "country": "England",
    "aliases": [
      "格兰瑟姆",
      "Grantham Town"
    ]
  },
  {
    "id": 7719,
    "name": "Hartley Wintney",
    "zh_name": "哈特利温特尼",
    "country": "England",
    "aliases": [
      "哈特利温特尼",
      "Hartley Wintney"
    ]
  },
  {
    "id": 7724,
    "name": "Kings Langley",
    "zh_name": "金斯兰利",
    "country": "England",
    "aliases": [
      "金斯兰利",
      "Kings Langley"
    ]
  },
  {
    "id": 7729,
    "name": "Lowestoft Town",
    "zh_name": "洛斯托夫特",
    "country": "England",
    "aliases": [
      "洛斯托夫特",
      "Lowestoft Town"
    ]
  },
  {
    "id": 7731,
    "name": "Matlock Town",
    "zh_name": "马特洛克",
    "country": "England",
    "aliases": [
      "马特洛克",
      "Matlock Town"
    ]
  },
  {
    "id": 7734,
    "name": "Morpeth Town",
    "zh_name": "莫佩斯",
    "country": "England",
    "aliases": [
      "莫佩斯",
      "Morpeth Town"
    ]
  },
  {
    "id": 7739,
    "name": "Potters Bar Town",
    "zh_name": "波特斯巴",
    "country": "England",
    "aliases": [
      "波特斯巴",
      "Potters Bar Town"
    ]
  },
  {
    "id": 7747,
    "name": "St Ives Town",
    "zh_name": "圣艾夫斯",
    "country": "England",
    "aliases": [
      "圣艾夫斯",
      "St Ives Town"
    ]
  },
  {
    "id": 7749,
    "name": "Stalybridge Celtic",
    "zh_name": "斯泰利布里奇",
    "country": "England",
    "aliases": [
      "斯泰利布里奇",
      "Stalybridge Celtic"
    ]
  },
  {
    "id": 7764,
    "name": "Bowers & Pitsea",
    "zh_name": "鲍尔斯皮特西",
    "country": "England",
    "aliases": [
      "鲍尔斯皮特西",
      "Bowers & Pitsea"
    ]
  },
  {
    "id": 8004,
    "name": "Cibao",
    "zh_name": "锡瓦奥",
    "country": "Dominican-Republic",
    "aliases": [
      "锡瓦奥",
      "Cibao"
    ]
  },
  {
    "id": 8255,
    "name": "Lauterach",
    "zh_name": "劳特阿赫",
    "country": "Austria",
    "aliases": [
      "劳特阿赫",
      "Lauterach"
    ]
  },
  {
    "id": 8258,
    "name": "Röthis",
    "zh_name": "罗西斯",
    "country": "Austria",
    "aliases": [
      "罗西斯",
      "Röthis"
    ]
  },
  {
    "id": 8260,
    "name": "Bischofshofen",
    "zh_name": "比绍夫斯霍芬",
    "country": "Austria",
    "aliases": [
      "比绍夫斯霍芬",
      "Bischofshofen"
    ]
  },
  {
    "id": 8261,
    "name": "Wals-Grünau",
    "zh_name": "瓦尔斯",
    "country": "Austria",
    "aliases": [
      "瓦尔斯",
      "Wals-Grünau"
    ]
  },
  {
    "id": 8288,
    "name": "Retz",
    "zh_name": "雷茨",
    "country": "Austria",
    "aliases": [
      "雷茨",
      "Retz"
    ]
  },
  {
    "id": 8666,
    "name": "1874 Northwich",
    "zh_name": "1874诺斯维奇",
    "country": "England",
    "aliases": [
      "1874诺斯维奇",
      "1874 Northwich"
    ]
  },
  {
    "id": 8667,
    "name": "AFC Croydon Athletic",
    "zh_name": "AFC克罗伊登",
    "country": "England",
    "aliases": [
      "AFC克罗伊登",
      "AFC Croydon Athletic"
    ]
  },
  {
    "id": 8669,
    "name": "AFC Liverpool",
    "zh_name": "利物浦",
    "country": "England",
    "aliases": [
      "利物浦",
      "AFC Liverpool"
    ]
  },
  {
    "id": 8670,
    "name": "AFC Mansfield",
    "zh_name": "AFC曼斯菲尔德",
    "country": "England",
    "aliases": [
      "AFC曼斯菲尔德",
      "AFC Mansfield"
    ]
  },
  {
    "id": 8673,
    "name": "AFC Wulfrunians",
    "zh_name": "AFC伍尔弗鲁尼安",
    "country": "England",
    "aliases": [
      "AFC伍尔弗鲁尼安",
      "AFC Wulfrunians"
    ]
  },
  {
    "id": 8674,
    "name": "Abbey Hey",
    "zh_name": "阿比嘿",
    "country": "England",
    "aliases": [
      "阿比嘿",
      "Abbey Hey"
    ]
  },
  {
    "id": 8675,
    "name": "Abbey Rangers",
    "zh_name": "阿比流浪者",
    "country": "England",
    "aliases": [
      "阿比流浪者",
      "Abbey Rangers"
    ]
  },
  {
    "id": 8676,
    "name": "Abingdon United",
    "zh_name": "阿宾登联",
    "country": "England",
    "aliases": [
      "阿宾登联",
      "Abingdon United"
    ]
  },
  {
    "id": 8677,
    "name": "Albion Sports",
    "zh_name": "阿尔比恩体育",
    "country": "England",
    "aliases": [
      "阿尔比恩体育",
      "Albion Sports"
    ]
  },
  {
    "id": 8682,
    "name": "Ardley United",
    "zh_name": "阿德利联",
    "country": "England",
    "aliases": [
      "阿德利联",
      "Ardley United"
    ]
  },
  {
    "id": 8683,
    "name": "Arlesey Town",
    "zh_name": "阿利塞",
    "country": "England",
    "aliases": [
      "阿利塞",
      "Arlesey Town"
    ]
  },
  {
    "id": 8686,
    "name": "Ashington AFC",
    "zh_name": "阿辛顿",
    "country": "England",
    "aliases": [
      "阿辛顿",
      "Ashington AFC"
    ]
  },
  {
    "id": 8689,
    "name": "Atherstone Town",
    "zh_name": "阿瑟斯通",
    "country": "England",
    "aliases": [
      "阿瑟斯通",
      "Atherstone Town"
    ]
  },
  {
    "id": 8691,
    "name": "Aylesbury Vale Dynamos",
    "zh_name": "艾尔斯伯里",
    "country": "England",
    "aliases": [
      "艾尔斯伯里",
      "Aylesbury Vale Dynamos"
    ]
  },
  {
    "id": 8692,
    "name": "Badshot Lea",
    "zh_name": "巴德肖特利",
    "country": "England",
    "aliases": [
      "巴德肖特利",
      "Badshot Lea"
    ]
  },
  {
    "id": 8694,
    "name": "Baldock Town",
    "zh_name": "鲍多克",
    "country": "England",
    "aliases": [
      "鲍多克",
      "Baldock Town"
    ]
  },
  {
    "id": 8695,
    "name": "Balham",
    "zh_name": "巴勒姆",
    "country": "England",
    "aliases": [
      "巴勒姆",
      "Balham"
    ]
  },
  {
    "id": 8698,
    "name": "Barnoldswick Town",
    "zh_name": "巴诺尔德斯威克",
    "country": "England",
    "aliases": [
      "巴诺尔德斯威克",
      "Barnoldswick Town"
    ]
  },
  {
    "id": 8700,
    "name": "Bashley",
    "zh_name": "巴什利",
    "country": "England",
    "aliases": [
      "巴什利",
      "Bashley"
    ]
  },
  {
    "id": 8701,
    "name": "Bearsted",
    "zh_name": "贝尔斯特德",
    "country": "England",
    "aliases": [
      "贝尔斯特德",
      "Bearsted"
    ]
  },
  {
    "id": 8702,
    "name": "Beckenham Town",
    "zh_name": "贝肯汉姆",
    "country": "England",
    "aliases": [
      "贝肯汉姆",
      "Beckenham Town"
    ]
  },
  {
    "id": 8703,
    "name": "Bemerton Heath Harleq.",
    "zh_name": "贝默顿",
    "country": "England",
    "aliases": [
      "贝默顿",
      "Bemerton Heath Harleq."
    ]
  },
  {
    "id": 8704,
    "name": "Bexhill United",
    "zh_name": "贝克斯希尔联",
    "country": "England",
    "aliases": [
      "贝克斯希尔联",
      "Bexhill United"
    ]
  },
  {
    "id": 8705,
    "name": "Biggleswade United",
    "zh_name": "比格尔斯韦德联",
    "country": "England",
    "aliases": [
      "比格尔斯韦德联",
      "Biggleswade United"
    ]
  },
  {
    "id": 8707,
    "name": "Binfield",
    "zh_name": "宾菲尔德",
    "country": "England",
    "aliases": [
      "宾菲尔德",
      "Binfield"
    ]
  },
  {
    "id": 8712,
    "name": "Bootle",
    "zh_name": "布特尔",
    "country": "England",
    "aliases": [
      "布特尔",
      "Bootle"
    ]
  },
  {
    "id": 8713,
    "name": "Bottesford Town",
    "zh_name": "博特斯福德",
    "country": "England",
    "aliases": [
      "博特斯福德",
      "Bottesford Town"
    ]
  },
  {
    "id": 8714,
    "name": "Bournemouth FC",
    "zh_name": "伯恩茅斯",
    "country": "England",
    "aliases": [
      "伯恩茅斯",
      "Bournemouth FC"
    ]
  },
  {
    "id": 8716,
    "name": "Bradford Town",
    "zh_name": "布拉德福德镇",
    "country": "England",
    "aliases": [
      "布拉德福德镇",
      "Bradford Town"
    ]
  },
  {
    "id": 8718,
    "name": "Bridgwater Town",
    "zh_name": "布里奇沃特",
    "country": "England",
    "aliases": [
      "布里奇沃特",
      "Bridgwater Town"
    ]
  },
  {
    "id": 8723,
    "name": "Brislington",
    "zh_name": "布里斯灵顿",
    "country": "England",
    "aliases": [
      "布里斯灵顿",
      "Brislington"
    ]
  },
  {
    "id": 8724,
    "name": "Broadbridge Heath",
    "zh_name": "布罗德布里奇",
    "country": "England",
    "aliases": [
      "布罗德布里奇",
      "Broadbridge Heath"
    ]
  },
  {
    "id": 8726,
    "name": "Brockenhurst",
    "zh_name": "布罗肯赫斯特",
    "country": "England",
    "aliases": [
      "布罗肯赫斯特",
      "Brockenhurst"
    ]
  },
  {
    "id": 8727,
    "name": "Buckland Athletic",
    "zh_name": "巴克兰",
    "country": "England",
    "aliases": [
      "巴克兰",
      "Buckland Athletic"
    ]
  },
  {
    "id": 8728,
    "name": "Bugbrooke St Michaels",
    "zh_name": "巴格布鲁克",
    "country": "England",
    "aliases": [
      "巴格布鲁克",
      "Bugbrooke St Michaels"
    ]
  },
  {
    "id": 8729,
    "name": "Burnham",
    "zh_name": "伯纳姆",
    "country": "England",
    "aliases": [
      "伯纳姆",
      "Burnham"
    ]
  },
  {
    "id": 8730,
    "name": "Burscough",
    "zh_name": "伯斯科",
    "country": "England",
    "aliases": [
      "伯斯科",
      "Burscough"
    ]
  },
  {
    "id": 8734,
    "name": "Campion",
    "zh_name": "坎皮恩",
    "country": "England",
    "aliases": [
      "坎皮恩",
      "Campion"
    ]
  },
  {
    "id": 8736,
    "name": "Charnock Richard",
    "zh_name": "查诺克·理查德",
    "country": "England",
    "aliases": [
      "查诺克·理查德",
      "Charnock Richard"
    ]
  },
  {
    "id": 8741,
    "name": "Christchurch",
    "zh_name": "基督城",
    "country": "England",
    "aliases": [
      "基督城",
      "Christchurch"
    ]
  },
  {
    "id": 8745,
    "name": "Clevedon Town",
    "zh_name": "克利夫登",
    "country": "England",
    "aliases": [
      "克利夫登",
      "Clevedon Town"
    ]
  },
  {
    "id": 8747,
    "name": "Cockfosters",
    "zh_name": "考克福斯特斯",
    "country": "England",
    "aliases": [
      "考克福斯特斯",
      "Cockfosters"
    ]
  },
  {
    "id": 8750,
    "name": "Colney Heath",
    "zh_name": "科尔尼希思",
    "country": "England",
    "aliases": [
      "科尔尼希思",
      "Colney Heath"
    ]
  },
  {
    "id": 8751,
    "name": "Congleton Town",
    "zh_name": "康格尔顿",
    "country": "England",
    "aliases": [
      "康格尔顿",
      "Congleton Town"
    ]
  },
  {
    "id": 8752,
    "name": "Consett",
    "zh_name": "康塞特",
    "country": "England",
    "aliases": [
      "康塞特",
      "Consett"
    ]
  },
  {
    "id": 8753,
    "name": "Corinthian",
    "zh_name": "英格兰科林蒂安",
    "country": "England",
    "aliases": [
      "英格兰科林蒂安",
      "Corinthian"
    ]
  },
  {
    "id": 8754,
    "name": "Coventry Sphinx",
    "zh_name": "考文垂狮身人面",
    "country": "England",
    "aliases": [
      "考文垂狮身人面",
      "Coventry Sphinx"
    ]
  },
  {
    "id": 8756,
    "name": "Cowes Sports",
    "zh_name": "考斯体育",
    "country": "England",
    "aliases": [
      "考斯体育",
      "Cowes Sports"
    ]
  },
  {
    "id": 8757,
    "name": "Crawley Down Gatwick",
    "zh_name": "克劳利盖特威克",
    "country": "England",
    "aliases": [
      "克劳利盖特威克",
      "Crawley Down Gatwick"
    ]
  },
  {
    "id": 8758,
    "name": "Crawley Green",
    "zh_name": "克劳利格林",
    "country": "England",
    "aliases": [
      "克劳利格林",
      "Crawley Green"
    ]
  },
  {
    "id": 8759,
    "name": "Cribbs",
    "zh_name": "克里布斯",
    "country": "England",
    "aliases": [
      "克里布斯",
      "Cribbs"
    ]
  },
  {
    "id": 8762,
    "name": "Deal Town",
    "zh_name": "迪尔",
    "country": "England",
    "aliases": [
      "迪尔",
      "Deal Town"
    ]
  },
  {
    "id": 8763,
    "name": "Deeping Rangers",
    "zh_name": "迪平流浪者",
    "country": "England",
    "aliases": [
      "迪平流浪者",
      "Deeping Rangers"
    ]
  },
  {
    "id": 8766,
    "name": "Dunstable Town",
    "zh_name": "邓斯特布尔",
    "country": "England",
    "aliases": [
      "邓斯特布尔",
      "Dunstable Town"
    ]
  },
  {
    "id": 8767,
    "name": "Easington Sports",
    "zh_name": "伊辛顿体育",
    "country": "England",
    "aliases": [
      "伊辛顿体育",
      "Easington Sports"
    ]
  },
  {
    "id": 8769,
    "name": "Eastbourne Town",
    "zh_name": "伊斯特本镇",
    "country": "England",
    "aliases": [
      "伊斯特本镇",
      "Eastbourne Town"
    ]
  },
  {
    "id": 8770,
    "name": "Eastbourne United",
    "zh_name": "伊斯特本联",
    "country": "England",
    "aliases": [
      "伊斯特本联",
      "Eastbourne United"
    ]
  },
  {
    "id": 8771,
    "name": "Eccleshill United",
    "zh_name": "埃克尔斯希尔联",
    "country": "England",
    "aliases": [
      "埃克尔斯希尔联",
      "Eccleshill United"
    ]
  },
  {
    "id": 8772,
    "name": "Edgware Town",
    "zh_name": "埃奇韦尔",
    "country": "England",
    "aliases": [
      "埃奇韦尔",
      "Edgware Town"
    ]
  },
  {
    "id": 8774,
    "name": "Ely City",
    "zh_name": "伊利城",
    "country": "England",
    "aliases": [
      "伊利城",
      "Ely City"
    ]
  },
  {
    "id": 8775,
    "name": "Enfield 1893",
    "zh_name": "恩菲尔德1893",
    "country": "England",
    "aliases": [
      "恩菲尔德1893",
      "Enfield 1893"
    ]
  },
  {
    "id": 8776,
    "name": "Erith & Belvedere",
    "zh_name": "埃里思",
    "country": "England",
    "aliases": [
      "埃里思",
      "Erith & Belvedere"
    ]
  },
  {
    "id": 8779,
    "name": "Eynesbury Rovers",
    "zh_name": "恩兹伯里",
    "country": "England",
    "aliases": [
      "恩兹伯里",
      "Eynesbury Rovers"
    ]
  },
  {
    "id": 8780,
    "name": "Fairford Town",
    "zh_name": "费尔福德",
    "country": "England",
    "aliases": [
      "费尔福德",
      "Fairford Town"
    ]
  },
  {
    "id": 8782,
    "name": "Fareham Town",
    "zh_name": "费勒姆",
    "country": "England",
    "aliases": [
      "费勒姆",
      "Fareham Town"
    ]
  },
  {
    "id": 8784,
    "name": "Fisher",
    "zh_name": "费舍尔",
    "country": "England",
    "aliases": [
      "费舍尔",
      "Fisher"
    ]
  },
  {
    "id": 8786,
    "name": "Fleet Town",
    "zh_name": "弗利特",
    "country": "England",
    "aliases": [
      "弗利特",
      "Fleet Town"
    ]
  },
  {
    "id": 8790,
    "name": "Glebe",
    "zh_name": "格莱贝",
    "country": "England",
    "aliases": [
      "格莱贝",
      "Glebe"
    ]
  },
  {
    "id": 8791,
    "name": "Godmanchester Rovers",
    "zh_name": "戈德曼彻斯特",
    "country": "England",
    "aliases": [
      "戈德曼彻斯特",
      "Godmanchester Rovers"
    ]
  },
  {
    "id": 8794,
    "name": "Great Yarmouth Town",
    "zh_name": "大雅茅斯",
    "country": "England",
    "aliases": [
      "大雅茅斯",
      "Great Yarmouth Town"
    ]
  },
  {
    "id": 8796,
    "name": "Gresley",
    "zh_name": "格雷斯利",
    "country": "England",
    "aliases": [
      "格雷斯利",
      "Gresley"
    ]
  },
  {
    "id": 8797,
    "name": "Grimsby Borough",
    "zh_name": "格里姆斯比自治市",
    "country": "England",
    "aliases": [
      "格里姆斯比自治市",
      "Grimsby Borough"
    ]
  },
  {
    "id": 8798,
    "name": "Guildford City",
    "zh_name": "吉尔福德城",
    "country": "England",
    "aliases": [
      "吉尔福德城",
      "Guildford City"
    ]
  },
  {
    "id": 8799,
    "name": "Guisborough Town",
    "zh_name": "吉斯伯勒",
    "country": "England",
    "aliases": [
      "吉斯伯勒",
      "Guisborough Town"
    ]
  },
  {
    "id": 8800,
    "name": "Hackney Wick",
    "zh_name": "哈克尼维克",
    "country": "England",
    "aliases": [
      "哈克尼维克",
      "Hackney Wick"
    ]
  },
  {
    "id": 8801,
    "name": "Hadleigh United",
    "zh_name": "哈德利联",
    "country": "England",
    "aliases": [
      "哈德利联",
      "Hadleigh United"
    ]
  },
  {
    "id": 8802,
    "name": "Hadley",
    "zh_name": "哈德利",
    "country": "England",
    "aliases": [
      "哈德利",
      "Hadley"
    ]
  },
  {
    "id": 8804,
    "name": "Hallam",
    "zh_name": "哈勒姆",
    "country": "England",
    "aliases": [
      "哈勒姆",
      "Hallam"
    ]
  },
  {
    "id": 8805,
    "name": "Hallen",
    "zh_name": "哈伦",
    "country": "England",
    "aliases": [
      "哈伦",
      "Hallen"
    ]
  },
  {
    "id": 8806,
    "name": "Halstead Town",
    "zh_name": "霍尔斯特德",
    "country": "England",
    "aliases": [
      "霍尔斯特德",
      "Halstead Town"
    ]
  },
  {
    "id": 8807,
    "name": "Hamble Club",
    "zh_name": "汉布尔",
    "country": "England",
    "aliases": [
      "汉布尔",
      "Hamble Club"
    ]
  },
  {
    "id": 8809,
    "name": "Handsworth Parramore",
    "zh_name": "汉兹沃斯",
    "country": "England",
    "aliases": [
      "汉兹沃斯",
      "Handsworth Parramore"
    ]
  },
  {
    "id": 8813,
    "name": "Harefield United",
    "zh_name": "哈菲尔德联",
    "country": "England",
    "aliases": [
      "哈菲尔德联",
      "Harefield United"
    ]
  },
  {
    "id": 8814,
    "name": "Harpenden Town",
    "zh_name": "哈彭登",
    "country": "England",
    "aliases": [
      "哈彭登",
      "Harpenden Town"
    ]
  },
  {
    "id": 8816,
    "name": "Harwich & Parkeston",
    "zh_name": "哈里奇",
    "country": "England",
    "aliases": [
      "哈里奇",
      "Harwich & Parkeston"
    ]
  },
  {
    "id": 8817,
    "name": "Hassocks",
    "zh_name": "哈索克斯",
    "country": "England",
    "aliases": [
      "哈索克斯",
      "Hassocks"
    ]
  },
  {
    "id": 8819,
    "name": "Haverhill Rovers",
    "zh_name": "哈弗希尔",
    "country": "England",
    "aliases": [
      "哈弗希尔",
      "Haverhill Rovers"
    ]
  },
  {
    "id": 8820,
    "name": "Heanor Town",
    "zh_name": "希纳",
    "country": "England",
    "aliases": [
      "希纳",
      "Heanor Town"
    ]
  },
  {
    "id": 8828,
    "name": "Hollands & Blair",
    "zh_name": "霍兰布莱尔",
    "country": "England",
    "aliases": [
      "霍兰布莱尔",
      "Hollands & Blair"
    ]
  },
  {
    "id": 8830,
    "name": "Horley Town",
    "zh_name": "霍利",
    "country": "England",
    "aliases": [
      "霍利",
      "Horley Town"
    ]
  },
  {
    "id": 8831,
    "name": "Horndean",
    "zh_name": "霍恩丁",
    "country": "England",
    "aliases": [
      "霍恩丁",
      "Horndean"
    ]
  },
  {
    "id": 8832,
    "name": "Horsham YMCA",
    "zh_name": "霍舍姆YMCA",
    "country": "England",
    "aliases": [
      "霍舍姆YMCA",
      "Horsham YMCA"
    ]
  },
  {
    "id": 8833,
    "name": "Hythe & Dibden",
    "zh_name": "海斯迪布登",
    "country": "England",
    "aliases": [
      "海斯迪布登",
      "Hythe & Dibden"
    ]
  },
  {
    "id": 8834,
    "name": "Ilford",
    "zh_name": "伊尔福德",
    "country": "England",
    "aliases": [
      "伊尔福德",
      "Ilford"
    ]
  },
  {
    "id": 8835,
    "name": "Irlam",
    "zh_name": "厄拉姆",
    "country": "England",
    "aliases": [
      "厄拉姆",
      "Irlam"
    ]
  },
  {
    "id": 8839,
    "name": "Kirkley & Pakefield",
    "zh_name": "柯克利",
    "country": "England",
    "aliases": [
      "柯克利",
      "Kirkley & Pakefield"
    ]
  },
  {
    "id": 8840,
    "name": "Knaphill",
    "zh_name": "纳普希尔",
    "country": "England",
    "aliases": [
      "纳普希尔",
      "Knaphill"
    ]
  },
  {
    "id": 8842,
    "name": "Lancing",
    "zh_name": "兰辛",
    "country": "England",
    "aliases": [
      "兰辛",
      "Lancing"
    ]
  },
  {
    "id": 8844,
    "name": "Leicester Nirvana",
    "zh_name": "莱斯特涅槃",
    "country": "England",
    "aliases": [
      "莱斯特涅槃",
      "Leicester Nirvana"
    ]
  },
  {
    "id": 8847,
    "name": "Leverstock Green",
    "zh_name": "利弗斯托克",
    "country": "England",
    "aliases": [
      "利弗斯托克",
      "Leverstock Green"
    ]
  },
  {
    "id": 8849,
    "name": "Lichfield City",
    "zh_name": "利奇菲尔德城",
    "country": "England",
    "aliases": [
      "利奇菲尔德城",
      "Lichfield City"
    ]
  },
  {
    "id": 8850,
    "name": "Lingfield",
    "zh_name": "灵菲尔德",
    "country": "England",
    "aliases": [
      "灵菲尔德",
      "Lingfield"
    ]
  },
  {
    "id": 8851,
    "name": "Litherland Remyca",
    "zh_name": "利瑟兰",
    "country": "England",
    "aliases": [
      "利瑟兰",
      "Litherland Remyca"
    ]
  },
  {
    "id": 8852,
    "name": "Little Common",
    "zh_name": "利特尔科蒙",
    "country": "England",
    "aliases": [
      "利特尔科蒙",
      "Little Common"
    ]
  },
  {
    "id": 8853,
    "name": "Liversedge",
    "zh_name": "利夫赛格",
    "country": "England",
    "aliases": [
      "利夫赛格",
      "Liversedge"
    ]
  },
  {
    "id": 8856,
    "name": "Long Eaton United",
    "zh_name": "朗伊顿联",
    "country": "England",
    "aliases": [
      "朗伊顿联",
      "Long Eaton United"
    ]
  },
  {
    "id": 8858,
    "name": "Longlevens",
    "zh_name": "朗利文斯",
    "country": "England",
    "aliases": [
      "朗利文斯",
      "Longlevens"
    ]
  },
  {
    "id": 8859,
    "name": "Longridge Town",
    "zh_name": "朗里奇",
    "country": "England",
    "aliases": [
      "朗里奇",
      "Longridge Town"
    ]
  },
  {
    "id": 8861,
    "name": "Loughborough University",
    "zh_name": "拉夫堡大学",
    "country": "England",
    "aliases": [
      "拉夫堡大学",
      "Loughborough University"
    ]
  },
  {
    "id": 8864,
    "name": "Lutterworth Town",
    "zh_name": "拉特沃思",
    "country": "England",
    "aliases": [
      "拉特沃思",
      "Lutterworth Town"
    ]
  },
  {
    "id": 8865,
    "name": "Lydney Town",
    "zh_name": "利德尼",
    "country": "England",
    "aliases": [
      "利德尼",
      "Lydney Town"
    ]
  },
  {
    "id": 8871,
    "name": "March Town United",
    "zh_name": "马奇",
    "country": "England",
    "aliases": [
      "马奇",
      "March Town United"
    ]
  },
  {
    "id": 8872,
    "name": "Melton Town",
    "zh_name": "梅尔顿",
    "country": "England",
    "aliases": [
      "梅尔顿",
      "Melton Town"
    ]
  },
  {
    "id": 8873,
    "name": "Mildenhall Town",
    "zh_name": "米尔登霍尔",
    "country": "England",
    "aliases": [
      "米尔登霍尔",
      "Mildenhall Town"
    ]
  },
  {
    "id": 8876,
    "name": "Newcastle Benfield",
    "zh_name": "纽卡斯尔本菲尔德",
    "country": "England",
    "aliases": [
      "纽卡斯尔本菲尔德",
      "Newcastle Benfield"
    ]
  },
  {
    "id": 8877,
    "name": "Newhaven",
    "zh_name": "纽黑文",
    "country": "England",
    "aliases": [
      "纽黑文",
      "Newhaven"
    ]
  },
  {
    "id": 8878,
    "name": "Newmarket Town",
    "zh_name": "纽马克特",
    "country": "England",
    "aliases": [
      "纽马克特",
      "Newmarket Town"
    ]
  },
  {
    "id": 8879,
    "name": "Newport Pagnell Town",
    "zh_name": "纽波特帕格内尔",
    "country": "England",
    "aliases": [
      "纽波特帕格内尔",
      "Newport Pagnell Town"
    ]
  },
  {
    "id": 8880,
    "name": "Newton Aycliffe",
    "zh_name": "牛顿艾克利夫",
    "country": "England",
    "aliases": [
      "牛顿艾克利夫",
      "Newton Aycliffe"
    ]
  },
  {
    "id": 8881,
    "name": "North Greenford United",
    "zh_name": "北格林福德联",
    "country": "England",
    "aliases": [
      "北格林福德联",
      "North Greenford United"
    ]
  },
  {
    "id": 8882,
    "name": "North Shields",
    "zh_name": "北希尔兹",
    "country": "England",
    "aliases": [
      "北希尔兹",
      "North Shields"
    ]
  },
  {
    "id": 8883,
    "name": "Northallerton Town",
    "zh_name": "诺萨勒顿",
    "country": "England",
    "aliases": [
      "诺萨勒顿",
      "Northallerton Town"
    ]
  },
  {
    "id": 8889,
    "name": "Oadby Town",
    "zh_name": "奥德比",
    "country": "England",
    "aliases": [
      "奥德比",
      "Oadby Town"
    ]
  },
  {
    "id": 8892,
    "name": "Padiham",
    "zh_name": "帕迪汉姆",
    "country": "England",
    "aliases": [
      "帕迪汉姆",
      "Padiham"
    ]
  },
  {
    "id": 8894,
    "name": "Peacehaven & Telscombe",
    "zh_name": "皮斯黑文",
    "country": "England",
    "aliases": [
      "皮斯黑文",
      "Peacehaven & Telscombe"
    ]
  },
  {
    "id": 8895,
    "name": "Penistone Church",
    "zh_name": "佩尼斯通",
    "country": "England",
    "aliases": [
      "佩尼斯通",
      "Penistone Church"
    ]
  },
  {
    "id": 8896,
    "name": "Penrith AFC",
    "zh_name": "彭里思",
    "country": "England",
    "aliases": [
      "彭里思",
      "Penrith AFC"
    ]
  },
  {
    "id": 8901,
    "name": "Potton United",
    "zh_name": "波顿联",
    "country": "England",
    "aliases": [
      "波顿联",
      "Potton United"
    ]
  },
  {
    "id": 8902,
    "name": "Punjab United",
    "zh_name": "旁遮普联",
    "country": "England",
    "aliases": [
      "旁遮普联",
      "Punjab United"
    ]
  },
  {
    "id": 8906,
    "name": "Raynes Park Vale",
    "zh_name": "雷恩斯公园",
    "country": "England",
    "aliases": [
      "雷恩斯公园",
      "Raynes Park Vale"
    ]
  },
  {
    "id": 8908,
    "name": "Redbridge",
    "zh_name": "雷德布里奇",
    "country": "England",
    "aliases": [
      "雷德布里奇",
      "Redbridge"
    ]
  },
  {
    "id": 8910,
    "name": "Roman Glass St George",
    "zh_name": "罗马玻璃圣乔治",
    "country": "England",
    "aliases": [
      "罗马玻璃圣乔治",
      "Roman Glass St George"
    ]
  },
  {
    "id": 8912,
    "name": "Romulus",
    "zh_name": "罗穆卢斯",
    "country": "England",
    "aliases": [
      "罗穆卢斯",
      "Romulus"
    ]
  },
  {
    "id": 8914,
    "name": "Royal Wootton",
    "zh_name": "皇家伍顿",
    "country": "England",
    "aliases": [
      "皇家伍顿",
      "Royal Wootton"
    ]
  },
  {
    "id": 8915,
    "name": "Rugby Town",
    "zh_name": "拉格比",
    "country": "England",
    "aliases": [
      "拉格比",
      "Rugby Town"
    ]
  },
  {
    "id": 8917,
    "name": "Rusthall",
    "zh_name": "拉斯特霍尔",
    "country": "England",
    "aliases": [
      "拉斯特霍尔",
      "Rusthall"
    ]
  },
  {
    "id": 8919,
    "name": "Saffron Walden Town",
    "zh_name": "萨弗伦沃尔登",
    "country": "England",
    "aliases": [
      "萨弗伦沃尔登",
      "Saffron Walden Town"
    ]
  },
  {
    "id": 8920,
    "name": "Saltash United",
    "zh_name": "萨尔塔什联",
    "country": "England",
    "aliases": [
      "萨尔塔什联",
      "Saltash United"
    ]
  },
  {
    "id": 8922,
    "name": "Sawbridgeworth Town",
    "zh_name": "索布里奇沃思",
    "country": "England",
    "aliases": [
      "索布里奇沃思",
      "Sawbridgeworth Town"
    ]
  },
  {
    "id": 8926,
    "name": "Shaftesbury Town",
    "zh_name": "沙夫茨伯里",
    "country": "England",
    "aliases": [
      "沙夫茨伯里",
      "Shaftesbury Town"
    ]
  },
  {
    "id": 8927,
    "name": "Sheerwater",
    "zh_name": "希尔沃特",
    "country": "England",
    "aliases": [
      "希尔沃特",
      "Sheerwater"
    ]
  },
  {
    "id": 8930,
    "name": "Shepton Mallet",
    "zh_name": "谢普顿马利特",
    "country": "England",
    "aliases": [
      "谢普顿马利特",
      "Shepton Mallet"
    ]
  },
  {
    "id": 8933,
    "name": "Shoreham",
    "zh_name": "肖勒姆",
    "country": "England",
    "aliases": [
      "肖勒姆",
      "Shoreham"
    ]
  },
  {
    "id": 8936,
    "name": "Silsden",
    "zh_name": "西尔斯登",
    "country": "England",
    "aliases": [
      "西尔斯登",
      "Silsden"
    ]
  },
  {
    "id": 8944,
    "name": "Sporting Bengal United",
    "zh_name": "孟加拉体育联",
    "country": "England",
    "aliases": [
      "孟加拉体育联",
      "Sporting Bengal United"
    ]
  },
  {
    "id": 8947,
    "name": "St Austell",
    "zh_name": "圣奥斯特尔",
    "country": "England",
    "aliases": [
      "圣奥斯特尔",
      "St Austell"
    ]
  },
  {
    "id": 8952,
    "name": "Steyning Town",
    "zh_name": "斯特宁",
    "country": "England",
    "aliases": [
      "斯特宁",
      "Steyning Town"
    ]
  },
  {
    "id": 8954,
    "name": "Stone Old Alleynians",
    "zh_name": "斯通",
    "country": "England",
    "aliases": [
      "斯通",
      "Stone Old Alleynians"
    ]
  },
  {
    "id": 8956,
    "name": "Stourport Swifts",
    "zh_name": "斯陶尔波特",
    "country": "England",
    "aliases": [
      "斯陶尔波特",
      "Stourport Swifts"
    ]
  },
  {
    "id": 8957,
    "name": "Stowmarket Town",
    "zh_name": "斯托马基特",
    "country": "England",
    "aliases": [
      "斯托马基特",
      "Stowmarket Town"
    ]
  },
  {
    "id": 8958,
    "name": "Street",
    "zh_name": "斯特里特",
    "country": "England",
    "aliases": [
      "斯特里特",
      "Street"
    ]
  },
  {
    "id": 8961,
    "name": "Sutton Athletic",
    "zh_name": "萨顿竞技",
    "country": "England",
    "aliases": [
      "萨顿竞技",
      "Sutton Athletic"
    ]
  },
  {
    "id": 8962,
    "name": "Sutton Common Rovers",
    "zh_name": "萨顿流浪者",
    "country": "England",
    "aliases": [
      "萨顿流浪者",
      "Sutton Common Rovers"
    ]
  },
  {
    "id": 8965,
    "name": "Takeley",
    "zh_name": "塔克利",
    "country": "England",
    "aliases": [
      "塔克利",
      "Takeley"
    ]
  },
  {
    "id": 8966,
    "name": "Tavistock",
    "zh_name": "塔维斯托克",
    "country": "England",
    "aliases": [
      "塔维斯托克",
      "Tavistock"
    ]
  },
  {
    "id": 8967,
    "name": "Thackley",
    "zh_name": "萨克雷",
    "country": "England",
    "aliases": [
      "萨克雷",
      "Thackley"
    ]
  },
  {
    "id": 8969,
    "name": "Thetford Town",
    "zh_name": "塞特福德",
    "country": "England",
    "aliases": [
      "塞特福德",
      "Thetford Town"
    ]
  },
  {
    "id": 8971,
    "name": "Thornbury Town",
    "zh_name": "索恩伯里",
    "country": "England",
    "aliases": [
      "索恩伯里",
      "Thornbury Town"
    ]
  },
  {
    "id": 8972,
    "name": "Tividale",
    "zh_name": "蒂维代尔",
    "country": "England",
    "aliases": [
      "蒂维代尔",
      "Tividale"
    ]
  },
  {
    "id": 8974,
    "name": "Tower Hamlets",
    "zh_name": "陶尔哈姆莱茨",
    "country": "England",
    "aliases": [
      "陶尔哈姆莱茨",
      "Tower Hamlets"
    ]
  },
  {
    "id": 8975,
    "name": "Tring Athletic",
    "zh_name": "特林",
    "country": "England",
    "aliases": [
      "特林",
      "Tring Athletic"
    ]
  },
  {
    "id": 8976,
    "name": "Tuffley Rovers",
    "zh_name": "塔夫利流浪者",
    "country": "England",
    "aliases": [
      "塔夫利流浪者",
      "Tuffley Rovers"
    ]
  },
  {
    "id": 8977,
    "name": "Tunbridge Wells",
    "zh_name": "坦布里奇韦尔斯",
    "country": "England",
    "aliases": [
      "坦布里奇韦尔斯",
      "Tunbridge Wells"
    ]
  },
  {
    "id": 8980,
    "name": "Varndeanians",
    "zh_name": "瓦恩迪尼安斯",
    "country": "England",
    "aliases": [
      "瓦恩迪尼安斯",
      "Varndeanians"
    ]
  },
  {
    "id": 8982,
    "name": "Virginia Water",
    "zh_name": "弗吉尼亚沃特",
    "country": "England",
    "aliases": [
      "弗吉尼亚沃特",
      "Virginia Water"
    ]
  },
  {
    "id": 8984,
    "name": "Walsham Le Willows",
    "zh_name": "沃尔舍姆",
    "country": "England",
    "aliases": [
      "沃尔舍姆",
      "Walsham Le Willows"
    ]
  },
  {
    "id": 8985,
    "name": "Walthamstow",
    "zh_name": "沃尔瑟姆斯托",
    "country": "England",
    "aliases": [
      "沃尔瑟姆斯托",
      "Walthamstow"
    ]
  },
  {
    "id": 8990,
    "name": "Wellington AFC",
    "zh_name": "惠灵顿AFC",
    "country": "England",
    "aliases": [
      "惠灵顿AFC",
      "Wellington AFC"
    ]
  },
  {
    "id": 8992,
    "name": "West Auckland Town",
    "zh_name": "西奥克兰",
    "country": "England",
    "aliases": [
      "西奥克兰",
      "West Auckland Town"
    ]
  },
  {
    "id": 8993,
    "name": "West Didsbury & Chorlton",
    "zh_name": "西迪兹伯里",
    "country": "England",
    "aliases": [
      "西迪兹伯里",
      "West Didsbury & Chorlton"
    ]
  },
  {
    "id": 8994,
    "name": "West Essex",
    "zh_name": "西埃塞克斯",
    "country": "England",
    "aliases": [
      "西埃塞克斯",
      "West Essex"
    ]
  },
  {
    "id": 8995,
    "name": "Westbury United",
    "zh_name": "韦斯特伯里联",
    "country": "England",
    "aliases": [
      "韦斯特伯里联",
      "Westbury United"
    ]
  },
  {
    "id": 8996,
    "name": "Whickham",
    "zh_name": "威克姆",
    "country": "England",
    "aliases": [
      "威克姆",
      "Whickham"
    ]
  },
  {
    "id": 8997,
    "name": "Whitchurch Alport",
    "zh_name": "惠特彻奇",
    "country": "England",
    "aliases": [
      "惠特彻奇",
      "Whitchurch Alport"
    ]
  },
  {
    "id": 8998,
    "name": "White Ensign",
    "zh_name": "白军旗",
    "country": "England",
    "aliases": [
      "白军旗",
      "White Ensign"
    ]
  },
  {
    "id": 8999,
    "name": "Whitley Bay",
    "zh_name": "惠特利湾",
    "country": "England",
    "aliases": [
      "惠特利湾",
      "Whitley Bay"
    ]
  },
  {
    "id": 9003,
    "name": "Winsford United",
    "zh_name": "温斯福德联",
    "country": "England",
    "aliases": [
      "温斯福德联",
      "Winsford United"
    ]
  },
  {
    "id": 9008,
    "name": "Woodbridge Town",
    "zh_name": "伍德布里奇",
    "country": "England",
    "aliases": [
      "伍德布里奇",
      "Woodbridge Town"
    ]
  },
  {
    "id": 9011,
    "name": "Wroxham",
    "zh_name": "罗克瑟姆",
    "country": "England",
    "aliases": [
      "罗克瑟姆",
      "Wroxham"
    ]
  },
  {
    "id": 10043,
    "name": "Pelotas",
    "zh_name": "佩洛塔斯",
    "country": "Brazil",
    "aliases": [
      "佩洛塔斯",
      "Pelotas"
    ]
  },
  {
    "id": 10051,
    "name": "Inter Santa Maria",
    "zh_name": "圣玛丽亚国际",
    "country": "Brazil",
    "aliases": [
      "圣玛丽亚国际",
      "Inter Santa Maria"
    ]
  },
  {
    "id": 10285,
    "name": "Colombia U20",
    "zh_name": "哥伦比亚U20",
    "country": "Colombia",
    "aliases": [
      "哥伦比亚U20",
      "Colombia U20"
    ]
  },
  {
    "id": 10290,
    "name": "Japan U20",
    "zh_name": "日本U20",
    "country": "Japan",
    "aliases": [
      "日本U20",
      "Japan U20"
    ]
  },
  {
    "id": 10291,
    "name": "Korea Republic U20",
    "zh_name": "韩国U20",
    "country": "South-Korea",
    "aliases": [
      "韩国U20",
      "Korea Republic U20"
    ]
  },
  {
    "id": 10295,
    "name": "Nigeria U20",
    "zh_name": "尼日利亚U20",
    "country": "Nigeria",
    "aliases": [
      "尼日利亚U20",
      "Nigeria U20"
    ]
  },
  {
    "id": 10305,
    "name": "Ukraine U20",
    "zh_name": "乌克兰U20",
    "country": "Ukraine",
    "aliases": [
      "乌克兰U20",
      "Ukraine U20"
    ]
  },
  {
    "id": 10335,
    "name": "Georgia U19",
    "zh_name": "格鲁吉亚U19",
    "country": "Georgia",
    "aliases": [
      "格鲁吉亚U19",
      "Georgia U19"
    ]
  },
  {
    "id": 10356,
    "name": "Armenia U19",
    "zh_name": "亚美尼亚U19",
    "country": "Armenia",
    "aliases": [
      "亚美尼亚U19",
      "Armenia U19"
    ]
  },
  {
    "id": 10357,
    "name": "Azerbaijan U19",
    "zh_name": "阿塞拜疆U19",
    "country": "Azerbaijan",
    "aliases": [
      "阿塞拜疆U19",
      "Azerbaijan U19"
    ]
  },
  {
    "id": 10368,
    "name": "AS Marsa",
    "zh_name": "拉马尔萨",
    "country": "Tunisia",
    "aliases": [
      "拉马尔萨",
      "AS Marsa"
    ]
  },
  {
    "id": 10372,
    "name": "Malta U19",
    "zh_name": "马耳他U19",
    "country": "Malta",
    "aliases": [
      "马耳他U19",
      "Malta U19"
    ]
  },
  {
    "id": 10595,
    "name": "AS Agareb",
    "zh_name": "阿加雷布",
    "country": "Tunisia",
    "aliases": [
      "阿加雷布",
      "AS Agareb"
    ]
  },
  {
    "id": 10598,
    "name": "Ariana",
    "zh_name": "阿里亚纳",
    "country": "Tunisia",
    "aliases": [
      "阿里亚纳",
      "Ariana"
    ]
  },
  {
    "id": 10599,
    "name": "BS Bouhajla",
    "zh_name": "布哈杰拉",
    "country": "Tunisia",
    "aliases": [
      "布哈杰拉",
      "BS Bouhajla"
    ]
  },
  {
    "id": 10604,
    "name": "EGS Gafsa",
    "zh_name": "加夫萨",
    "country": "Tunisia",
    "aliases": [
      "加夫萨",
      "EGS Gafsa"
    ]
  },
  {
    "id": 10605,
    "name": "EM Mahdia",
    "zh_name": "马赫迪耶",
    "country": "Tunisia",
    "aliases": [
      "马赫迪耶",
      "EM Mahdia"
    ]
  },
  {
    "id": 10606,
    "name": "EO Sidi Bouzid",
    "zh_name": "西迪布济德",
    "country": "Tunisia",
    "aliases": [
      "西迪布济德",
      "EO Sidi Bouzid"
    ]
  },
  {
    "id": 10609,
    "name": "ES Hammam-Sousse",
    "zh_name": "哈马姆苏斯",
    "country": "Tunisia",
    "aliases": [
      "哈马姆苏斯",
      "ES Hammam-Sousse"
    ]
  },
  {
    "id": 10611,
    "name": "Jendouba Sport",
    "zh_name": "坚杜拜体育",
    "country": "Tunisia",
    "aliases": [
      "坚杜拜体育",
      "Jendouba Sport"
    ]
  },
  {
    "id": 10614,
    "name": "Kalaâ Sport",
    "zh_name": "卡拉体育",
    "country": "Tunisia",
    "aliases": [
      "卡拉体育",
      "Kalaâ Sport"
    ]
  },
  {
    "id": 10615,
    "name": "AS Kasserine",
    "zh_name": "卡塞林",
    "country": "Tunisia",
    "aliases": [
      "卡塞林",
      "AS Kasserine"
    ]
  },
  {
    "id": 10616,
    "name": "Kerkennah",
    "zh_name": "凯尔肯纳",
    "country": "Tunisia",
    "aliases": [
      "凯尔肯纳",
      "Kerkennah"
    ]
  },
  {
    "id": 10617,
    "name": "Korba",
    "zh_name": "科尔巴",
    "country": "Tunisia",
    "aliases": [
      "科尔巴",
      "Korba"
    ]
  },
  {
    "id": 10620,
    "name": "M'saken",
    "zh_name": "姆萨肯",
    "country": "Tunisia",
    "aliases": [
      "姆萨肯",
      "M'saken"
    ]
  },
  {
    "id": 10621,
    "name": "Menzel Bourguiba",
    "zh_name": "门泽尔布尔吉巴",
    "country": "Tunisia",
    "aliases": [
      "门泽尔布尔吉巴",
      "Menzel Bourguiba"
    ]
  },
  {
    "id": 10624,
    "name": "Moknine",
    "zh_name": "莫克宁",
    "country": "Tunisia",
    "aliases": [
      "莫克宁",
      "Moknine"
    ]
  },
  {
    "id": 10625,
    "name": "Olympique Béja",
    "zh_name": "贝贾奥林匹克",
    "country": "Tunisia",
    "aliases": [
      "贝贾奥林匹克",
      "Olympique Béja"
    ]
  },
  {
    "id": 10626,
    "name": "Oued Ellil",
    "zh_name": "韦德利勒",
    "country": "Tunisia",
    "aliases": [
      "韦德利勒",
      "Oued Ellil"
    ]
  },
  {
    "id": 10627,
    "name": "Radès",
    "zh_name": "拉德斯",
    "country": "Tunisia",
    "aliases": [
      "拉德斯",
      "Radès"
    ]
  },
  {
    "id": 10633,
    "name": "Sfax Railways",
    "zh_name": "斯法克斯铁路",
    "country": "Tunisia",
    "aliases": [
      "斯法克斯铁路",
      "Sfax Railways"
    ]
  },
  {
    "id": 10634,
    "name": "Sporting Ben Arous",
    "zh_name": "本阿鲁斯体育",
    "country": "Tunisia",
    "aliases": [
      "本阿鲁斯体育",
      "Sporting Ben Arous"
    ]
  },
  {
    "id": 10636,
    "name": "WS Al Hamma",
    "zh_name": "哈马体育",
    "country": "Tunisia",
    "aliases": [
      "哈马体育",
      "WS Al Hamma"
    ]
  },
  {
    "id": 10640,
    "name": "Ajim Djerba",
    "zh_name": "杰尔巴阿吉姆",
    "country": "Tunisia",
    "aliases": [
      "杰尔巴阿吉姆",
      "Ajim Djerba"
    ]
  },
  {
    "id": 10643,
    "name": "Bouchamma",
    "zh_name": "布沙马",
    "country": "Tunisia",
    "aliases": [
      "布沙马",
      "Bouchamma"
    ]
  },
  {
    "id": 10649,
    "name": "Ksour Essef",
    "zh_name": "克苏尔埃塞夫",
    "country": "Tunisia",
    "aliases": [
      "克苏尔埃塞夫",
      "Ksour Essef"
    ]
  },
  {
    "id": 10654,
    "name": "Sportive Kebili",
    "zh_name": "吉比利体育",
    "country": "Tunisia",
    "aliases": [
      "吉比利体育",
      "Sportive Kebili"
    ]
  },
  {
    "id": 10658,
    "name": "Chebika",
    "zh_name": "舍比卡",
    "country": "Tunisia",
    "aliases": [
      "舍比卡",
      "Chebika"
    ]
  },
  {
    "id": 10661,
    "name": "Djelma",
    "zh_name": "杰勒马",
    "country": "Tunisia",
    "aliases": [
      "杰勒马",
      "Djelma"
    ]
  },
  {
    "id": 10665,
    "name": "Redeyef",
    "zh_name": "雷代耶夫",
    "country": "Tunisia",
    "aliases": [
      "雷代耶夫",
      "Redeyef"
    ]
  },
  {
    "id": 10666,
    "name": "Zarzouna",
    "zh_name": "扎尔祖纳",
    "country": "Tunisia",
    "aliases": [
      "扎尔祖纳",
      "Zarzouna"
    ]
  },
  {
    "id": 10936,
    "name": "Indonesia U23",
    "zh_name": "印尼亚",
    "country": "Indonesia",
    "aliases": [
      "印尼亚",
      "Indonesia U23",
      "印尼亚运男足",
      "印度尼西亚亚运男足"
    ]
  },
  {
    "id": 11001,
    "name": "Guatemala U20",
    "zh_name": "危地马拉U20",
    "country": "Guatemala",
    "aliases": [
      "危地马拉U20",
      "Guatemala U20"
    ]
  },
  {
    "id": 11028,
    "name": "Eswatini U20",
    "zh_name": "斯威士兰U20",
    "country": "Eswatini",
    "aliases": [
      "斯威士兰U20",
      "Eswatini U20"
    ]
  },
  {
    "id": 11040,
    "name": "Mozambique U20",
    "zh_name": "莫桑比克U20",
    "country": "Mozambique",
    "aliases": [
      "莫桑比克U20",
      "Mozambique U20"
    ]
  },
  {
    "id": 11956,
    "name": "Brocton",
    "zh_name": "布罗克顿",
    "country": "England",
    "aliases": [
      "布罗克顿",
      "Brocton"
    ]
  },
  {
    "id": 11960,
    "name": "Chadderton",
    "zh_name": "查德顿",
    "country": "England",
    "aliases": [
      "查德顿",
      "Chadderton"
    ]
  },
  {
    "id": 11968,
    "name": "Crook Town AFC",
    "zh_name": "克鲁克",
    "country": "England",
    "aliases": [
      "克鲁克",
      "Crook Town AFC"
    ]
  },
  {
    "id": 11974,
    "name": "Epsom & Ewell FC",
    "zh_name": "埃普索姆",
    "country": "England",
    "aliases": [
      "埃普索姆",
      "Epsom & Ewell FC"
    ]
  },
  {
    "id": 11983,
    "name": "Harrowby United",
    "zh_name": "哈罗比联",
    "country": "England",
    "aliases": [
      "哈罗比联",
      "Harrowby United"
    ]
  },
  {
    "id": 11989,
    "name": "Hinckley AFC",
    "zh_name": "欣克利AFC",
    "country": "England",
    "aliases": [
      "欣克利AFC",
      "Hinckley AFC"
    ]
  },
  {
    "id": 11993,
    "name": "Holyport",
    "zh_name": "霍利波特",
    "country": "England",
    "aliases": [
      "霍利波特",
      "Holyport"
    ]
  },
  {
    "id": 11998,
    "name": "Littlehampton Town",
    "zh_name": "利特尔汉普顿",
    "country": "England",
    "aliases": [
      "利特尔汉普顿",
      "Littlehampton Town"
    ]
  },
  {
    "id": 12004,
    "name": "Milton United",
    "zh_name": "米尔顿联",
    "country": "England",
    "aliases": [
      "米尔顿联",
      "Milton United"
    ]
  },
  {
    "id": 12007,
    "name": "New Milton Town",
    "zh_name": "新米尔顿",
    "country": "England",
    "aliases": [
      "新米尔顿",
      "New Milton Town"
    ]
  },
  {
    "id": 12013,
    "name": "Parkgate",
    "zh_name": "帕克盖特",
    "country": "England",
    "aliases": [
      "帕克盖特",
      "Parkgate"
    ]
  },
  {
    "id": 12015,
    "name": "Petersfield Town",
    "zh_name": "彼得斯菲尔德",
    "country": "England",
    "aliases": [
      "彼得斯菲尔德",
      "Petersfield Town"
    ]
  },
  {
    "id": 12021,
    "name": "Risborough Rangers",
    "zh_name": "里斯伯勒",
    "country": "England",
    "aliases": [
      "里斯伯勒",
      "Risborough Rangers"
    ]
  },
  {
    "id": 12026,
    "name": "Sherborne Town",
    "zh_name": "舍伯恩",
    "country": "England",
    "aliases": [
      "舍伯恩",
      "Sherborne Town"
    ]
  },
  {
    "id": 12041,
    "name": "West Allotment Celtic",
    "zh_name": "西阿洛特门",
    "country": "England",
    "aliases": [
      "西阿洛特门",
      "West Allotment Celtic"
    ]
  },
  {
    "id": 12044,
    "name": "Wincanton Town",
    "zh_name": "温坎顿",
    "country": "England",
    "aliases": [
      "温坎顿",
      "Wincanton Town"
    ]
  },
  {
    "id": 12049,
    "name": "Alton Town",
    "zh_name": "奥尔顿",
    "country": "England",
    "aliases": [
      "奥尔顿",
      "Alton Town"
    ]
  },
  {
    "id": 12057,
    "name": "Corsham Town",
    "zh_name": "科舍姆",
    "country": "England",
    "aliases": [
      "科舍姆",
      "Corsham Town"
    ]
  },
  {
    "id": 12060,
    "name": "Downton",
    "zh_name": "唐顿",
    "country": "England",
    "aliases": [
      "唐顿",
      "Downton"
    ]
  },
  {
    "id": 12061,
    "name": "Dudley Town",
    "zh_name": "达德利",
    "country": "England",
    "aliases": [
      "达德利",
      "Dudley Town"
    ]
  },
  {
    "id": 12078,
    "name": "Studley",
    "zh_name": "斯塔德利",
    "country": "England",
    "aliases": [
      "斯塔德利",
      "Studley"
    ]
  },
  {
    "id": 12080,
    "name": "Torpoint Athletic",
    "zh_name": "托波因特",
    "country": "England",
    "aliases": [
      "托波因特",
      "Torpoint Athletic"
    ]
  },
  {
    "id": 12088,
    "name": "Blackstones",
    "zh_name": "布莱克斯通",
    "country": "England",
    "aliases": [
      "布莱克斯通",
      "Blackstones"
    ]
  },
  {
    "id": 12091,
    "name": "Cheadle Town",
    "zh_name": "奇德尔",
    "country": "England",
    "aliases": [
      "奇德尔",
      "Cheadle Town"
    ]
  },
  {
    "id": 12095,
    "name": "East Cowes Victoria",
    "zh_name": "东考斯",
    "country": "England",
    "aliases": [
      "东考斯",
      "East Cowes Victoria"
    ]
  },
  {
    "id": 12101,
    "name": "Hucknall Town",
    "zh_name": "哈克诺",
    "country": "England",
    "aliases": [
      "哈克诺",
      "Hucknall Town"
    ]
  },
  {
    "id": 12106,
    "name": "Oldland Abbotonians",
    "zh_name": "奥德兰",
    "country": "England",
    "aliases": [
      "奥德兰",
      "Oldland Abbotonians"
    ]
  },
  {
    "id": 12112,
    "name": "St Blazey",
    "zh_name": "圣布莱齐",
    "country": "England",
    "aliases": [
      "圣布莱齐",
      "St Blazey"
    ]
  },
  {
    "id": 12123,
    "name": "Atherton Laburnum Rovers",
    "zh_name": "阿瑟顿LR",
    "country": "England",
    "aliases": [
      "阿瑟顿LR",
      "Atherton Laburnum Rovers"
    ]
  },
  {
    "id": 12126,
    "name": "Birtley Town",
    "zh_name": "伯特利",
    "country": "England",
    "aliases": [
      "伯特利",
      "Birtley Town"
    ]
  },
  {
    "id": 12147,
    "name": "Rossington Main",
    "zh_name": "罗辛顿",
    "country": "England",
    "aliases": [
      "罗辛顿",
      "Rossington Main"
    ]
  },
  {
    "id": 12149,
    "name": "Shifnal Town FC",
    "zh_name": "什夫诺",
    "country": "England",
    "aliases": [
      "什夫诺",
      "Shifnal Town FC"
    ]
  },
  {
    "id": 12504,
    "name": "Canada W U17",
    "zh_name": "加拿大女足U17",
    "country": "Canada",
    "aliases": [
      "加拿大女足U17",
      "Canada W U17"
    ]
  },
  {
    "id": 13352,
    "name": "Feriana",
    "zh_name": "费里亚纳",
    "country": "Tunisia",
    "aliases": [
      "费里亚纳",
      "Feriana"
    ]
  },
  {
    "id": 13355,
    "name": "MS Métlaoui",
    "zh_name": "迈特劳维MS",
    "country": "Tunisia",
    "aliases": [
      "迈特劳维MS",
      "MS Métlaoui"
    ]
  },
  {
    "id": 13358,
    "name": "Progrès Sakiet Eddaïer",
    "zh_name": "萨基耶特代尔进步",
    "country": "Tunisia",
    "aliases": [
      "萨基耶特代尔进步",
      "Progrès Sakiet Eddaïer"
    ]
  },
  {
    "id": 14406,
    "name": "Benfleet",
    "zh_name": "本弗利特",
    "country": "England",
    "aliases": [
      "本弗利特",
      "Benfleet"
    ]
  },
  {
    "id": 14412,
    "name": "Helston Athletic",
    "zh_name": "赫尔斯顿",
    "country": "England",
    "aliases": [
      "赫尔斯顿",
      "Helston Athletic"
    ]
  },
  {
    "id": 14413,
    "name": "Kennington",
    "zh_name": "肯宁顿",
    "country": "England",
    "aliases": [
      "肯宁顿",
      "Kennington"
    ]
  },
  {
    "id": 14414,
    "name": "Little Oakley",
    "zh_name": "利特尔奥克利",
    "country": "England",
    "aliases": [
      "利特尔奥克利",
      "Little Oakley"
    ]
  },
  {
    "id": 14418,
    "name": "Newark Flowserve",
    "zh_name": "纽瓦克",
    "country": "England",
    "aliases": [
      "纽瓦克",
      "Newark Flowserve"
    ]
  },
  {
    "id": 14424,
    "name": "Stansfeld",
    "zh_name": "斯坦斯菲尔德",
    "country": "England",
    "aliases": [
      "斯坦斯菲尔德",
      "Stansfeld"
    ]
  },
  {
    "id": 14429,
    "name": "Highgate United",
    "zh_name": "海格特联",
    "country": "England",
    "aliases": [
      "海格特联",
      "Highgate United"
    ]
  },
  {
    "id": 14709,
    "name": "Imst",
    "zh_name": "伊姆斯特",
    "country": "Austria",
    "aliases": [
      "伊姆斯特",
      "Imst"
    ]
  },
  {
    "id": 14714,
    "name": "Kuchl",
    "zh_name": "库赫尔",
    "country": "Austria",
    "aliases": [
      "库赫尔",
      "Kuchl"
    ]
  },
  {
    "id": 15585,
    "name": "Mohammedan",
    "zh_name": "莫哈末丹",
    "country": "India",
    "aliases": [
      "莫哈末丹",
      "Mohammedan"
    ]
  },
  {
    "id": 16197,
    "name": "Lesotho U20",
    "zh_name": "莱索托U20",
    "country": "Lesotho",
    "aliases": [
      "莱索托U20",
      "Lesotho U20"
    ]
  },
  {
    "id": 16215,
    "name": "Sarpsborg 08 II",
    "zh_name": "萨普斯堡B队",
    "country": "Norway",
    "aliases": [
      "萨普斯堡B队",
      "Sarpsborg 08 II"
    ]
  },
  {
    "id": 16983,
    "name": "Athletic Newham",
    "zh_name": "纽汉姆",
    "country": "England",
    "aliases": [
      "纽汉姆",
      "Athletic Newham"
    ]
  },
  {
    "id": 16985,
    "name": "Eastwood Community",
    "zh_name": "伊斯特伍德",
    "country": "England",
    "aliases": [
      "伊斯特伍德",
      "Eastwood Community"
    ]
  },
  {
    "id": 16989,
    "name": "Lakenheath",
    "zh_name": "拉肯希思",
    "country": "England",
    "aliases": [
      "拉肯希思",
      "Lakenheath"
    ]
  },
  {
    "id": 16990,
    "name": "Milton Keynes Irish",
    "zh_name": "米尔顿凯恩斯爱尔兰",
    "country": "England",
    "aliases": [
      "米尔顿凯恩斯爱尔兰",
      "Milton Keynes Irish"
    ]
  },
  {
    "id": 16991,
    "name": "Mousehole",
    "zh_name": "毛斯尔",
    "country": "England",
    "aliases": [
      "毛斯尔",
      "Mousehole"
    ]
  },
  {
    "id": 16995,
    "name": "Skegness Town",
    "zh_name": "斯凯格内斯",
    "country": "England",
    "aliases": [
      "斯凯格内斯",
      "Skegness Town"
    ]
  },
  {
    "id": 16997,
    "name": "Uttoxeter Town",
    "zh_name": "阿托克塞特",
    "country": "England",
    "aliases": [
      "阿托克塞特",
      "Uttoxeter Town"
    ]
  },
  {
    "id": 16998,
    "name": "Wythenshawe Town",
    "zh_name": "威森肖",
    "country": "England",
    "aliases": [
      "威森肖",
      "Wythenshawe Town"
    ]
  },
  {
    "id": 17044,
    "name": "Golcar United",
    "zh_name": "戈尔卡联",
    "country": "England",
    "aliases": [
      "戈尔卡联",
      "Golcar United"
    ]
  },
  {
    "id": 17078,
    "name": "Rayners Lane",
    "zh_name": "雷纳斯巷",
    "country": "England",
    "aliases": [
      "雷纳斯巷",
      "Rayners Lane"
    ]
  },
  {
    "id": 17304,
    "name": "Dinamo Helfort",
    "zh_name": "迪纳摩赫尔福特",
    "country": "Austria",
    "aliases": [
      "迪纳摩赫尔福特",
      "Dinamo Helfort"
    ]
  },
  {
    "id": 18281,
    "name": "ES Fahs",
    "zh_name": "法赫斯",
    "country": "Tunisia",
    "aliases": [
      "法赫斯",
      "ES Fahs"
    ]
  },
  {
    "id": 18284,
    "name": "Jeunesse Sportive Omrane",
    "zh_name": "奥姆兰青年",
    "country": "Tunisia",
    "aliases": [
      "奥姆兰青年",
      "Jeunesse Sportive Omrane"
    ]
  },
  {
    "id": 18288,
    "name": "Sahline",
    "zh_name": "萨赫林",
    "country": "Tunisia",
    "aliases": [
      "萨赫林",
      "Sahline"
    ]
  },
  {
    "id": 18834,
    "name": "FS Jelgava",
    "zh_name": "叶尔加瓦",
    "country": "Latvia",
    "aliases": [
      "叶尔加瓦",
      "FS Jelgava"
    ]
  },
  {
    "id": 18930,
    "name": "Råde",
    "zh_name": "罗德",
    "country": "Norway",
    "aliases": [
      "罗德",
      "Råde"
    ]
  },
  {
    "id": 19193,
    "name": "Wohnbau Dietach",
    "zh_name": "迪塔赫",
    "country": "Austria",
    "aliases": [
      "迪塔赫",
      "Wohnbau Dietach"
    ]
  },
  {
    "id": 19265,
    "name": "Roffey",
    "zh_name": "罗菲",
    "country": "England",
    "aliases": [
      "罗菲",
      "Roffey"
    ]
  },
  {
    "id": 19548,
    "name": "Belper United",
    "zh_name": "贝尔珀联",
    "country": "England",
    "aliases": [
      "贝尔珀联",
      "Belper United"
    ]
  },
  {
    "id": 19550,
    "name": "Carlisle City",
    "zh_name": "卡莱尔城",
    "country": "England",
    "aliases": [
      "卡莱尔城",
      "Carlisle City"
    ]
  },
  {
    "id": 19551,
    "name": "Darlaston Town",
    "zh_name": "达拉aston",
    "country": "England",
    "aliases": [
      "达拉aston",
      "Darlaston Town"
    ]
  },
  {
    "id": 19553,
    "name": "Hereford Pegasus",
    "zh_name": "赫里福德飞马",
    "country": "England",
    "aliases": [
      "赫里福德飞马",
      "Hereford Pegasus"
    ]
  },
  {
    "id": 19554,
    "name": "Hilltop",
    "zh_name": "希尔托普",
    "country": "England",
    "aliases": [
      "希尔托普",
      "Hilltop"
    ]
  },
  {
    "id": 19555,
    "name": "Kimberley Miners Welfare",
    "zh_name": "金伯利",
    "country": "England",
    "aliases": [
      "金伯利",
      "Kimberley Miners Welfare"
    ]
  },
  {
    "id": 19557,
    "name": "Midhurst & Easebourne",
    "zh_name": "米德赫斯特",
    "country": "England",
    "aliases": [
      "米德赫斯特",
      "Midhurst & Easebourne"
    ]
  },
  {
    "id": 19560,
    "name": "Worcester Raiders",
    "zh_name": "伍斯特突袭者",
    "country": "England",
    "aliases": [
      "伍斯特突袭者",
      "Worcester Raiders"
    ]
  },
  {
    "id": 19629,
    "name": "Oman U20",
    "zh_name": "阿曼U20",
    "country": "Oman",
    "aliases": [
      "阿曼U20",
      "Oman U20"
    ]
  },
  {
    "id": 19684,
    "name": "Jennersdorf",
    "zh_name": "延纳斯多夫",
    "country": "Austria",
    "aliases": [
      "延纳斯多夫",
      "Jennersdorf"
    ]
  },
  {
    "id": 20785,
    "name": "Kosovo U19",
    "zh_name": "科索沃U19",
    "country": "Kosovo",
    "aliases": [
      "科索沃U19",
      "Kosovo U19"
    ]
  },
  {
    "id": 20832,
    "name": "Black Cross",
    "zh_name": "黑十字",
    "country": "South-Africa",
    "aliases": [
      "黑十字",
      "Black Cross"
    ]
  },
  {
    "id": 20846,
    "name": "Mégrine",
    "zh_name": "梅格林",
    "country": "Tunisia",
    "aliases": [
      "梅格林",
      "Mégrine"
    ]
  },
  {
    "id": 21060,
    "name": "Tajikistan U20",
    "zh_name": "塔吉克斯坦U20",
    "country": "Tajikistan",
    "aliases": [
      "塔吉克斯坦U20",
      "Tajikistan U20"
    ]
  },
  {
    "id": 21229,
    "name": "Vietnam U22",
    "zh_name": "越南U22",
    "country": "Vietnam",
    "aliases": [
      "越南U22",
      "Vietnam U22"
    ]
  },
  {
    "id": 21296,
    "name": "Burkina Faso U17",
    "zh_name": "布基纳法索U17",
    "country": "Burkina-Faso",
    "aliases": [
      "布基纳法索U17",
      "Burkina Faso U17"
    ]
  },
  {
    "id": 21349,
    "name": "Drøbak / Frogn",
    "zh_name": "德勒巴克弗龙",
    "country": "Norway",
    "aliases": [
      "德勒巴克弗龙",
      "Drøbak / Frogn"
    ]
  },
  {
    "id": 21390,
    "name": "Velden",
    "zh_name": "费尔登",
    "country": "Austria",
    "aliases": [
      "费尔登",
      "Velden"
    ]
  },
  {
    "id": 21418,
    "name": "Sandefjord II",
    "zh_name": "桑纳菲B队",
    "country": "Norway",
    "aliases": [
      "桑纳菲B队",
      "Sandefjord II"
    ]
  },
  {
    "id": 21464,
    "name": "China U22",
    "zh_name": "中国U22",
    "country": "China",
    "aliases": [
      "中国U22",
      "China U22"
    ]
  },
  {
    "id": 21513,
    "name": "Droitwich Spa",
    "zh_name": "德罗伊特威奇",
    "country": "England",
    "aliases": [
      "德罗伊特威奇",
      "Droitwich Spa"
    ]
  },
  {
    "id": 21515,
    "name": "Euxton Villa",
    "zh_name": "尤克斯顿",
    "country": "England",
    "aliases": [
      "尤克斯顿",
      "Euxton Villa"
    ]
  },
  {
    "id": 21533,
    "name": "Tillmitsch",
    "zh_name": "提尔米奇",
    "country": "Austria",
    "aliases": [
      "提尔米奇",
      "Tillmitsch"
    ]
  },
  {
    "id": 21534,
    "name": "Wallern / Marienkirchen",
    "zh_name": "瓦勒恩",
    "country": "Austria",
    "aliases": [
      "瓦勒恩",
      "Wallern / Marienkirchen"
    ]
  },
  {
    "id": 21700,
    "name": "Ashby Ivanhoe",
    "zh_name": "阿什比",
    "country": "England",
    "aliases": [
      "阿什比",
      "Ashby Ivanhoe"
    ]
  },
  {
    "id": 21701,
    "name": "Aylestone Park",
    "zh_name": "艾尔斯通公园",
    "country": "England",
    "aliases": [
      "艾尔斯通公园",
      "Aylestone Park"
    ]
  },
  {
    "id": 21702,
    "name": "Boro Rangers",
    "zh_name": "博罗流浪者",
    "country": "England",
    "aliases": [
      "博罗流浪者",
      "Boro Rangers"
    ]
  },
  {
    "id": 21703,
    "name": "Downham Town",
    "zh_name": "唐纳姆",
    "country": "England",
    "aliases": [
      "唐纳姆",
      "Downham Town"
    ]
  },
  {
    "id": 21706,
    "name": "Hartpury University",
    "zh_name": "哈特伯里大学",
    "country": "England",
    "aliases": [
      "哈特伯里大学",
      "Hartpury University"
    ]
  },
  {
    "id": 21707,
    "name": "Heacham",
    "zh_name": "希查姆",
    "country": "England",
    "aliases": [
      "希查姆",
      "Heacham"
    ]
  },
  {
    "id": 21709,
    "name": "Nailsea & Tickenham",
    "zh_name": "奈尔西",
    "country": "England",
    "aliases": [
      "奈尔西",
      "Nailsea & Tickenham"
    ]
  },
  {
    "id": 21711,
    "name": "Pilkington",
    "zh_name": "皮尔金顿",
    "country": "England",
    "aliases": [
      "皮尔金顿",
      "Pilkington"
    ]
  },
  {
    "id": 21713,
    "name": "Rugby Borough",
    "zh_name": "拉格比自治市",
    "country": "England",
    "aliases": [
      "拉格比自治市",
      "Rugby Borough"
    ]
  },
  {
    "id": 21714,
    "name": "Snodland Town",
    "zh_name": "斯诺德兰",
    "country": "England",
    "aliases": [
      "斯诺德兰",
      "Snodland Town"
    ]
  },
  {
    "id": 21715,
    "name": "Stockport Town",
    "zh_name": "斯托克波特",
    "country": "England",
    "aliases": [
      "斯托克波特",
      "Stockport Town"
    ]
  },
  {
    "id": 21716,
    "name": "Wallingford & Crowmarsh",
    "zh_name": "沃林福德",
    "country": "England",
    "aliases": [
      "沃林福德",
      "Wallingford & Crowmarsh"
    ]
  },
  {
    "id": 22099,
    "name": "Real Cundinamarca",
    "zh_name": "皇家昆迪纳马卡",
    "country": "Colombia",
    "aliases": [
      "皇家昆迪纳马卡",
      "Real Cundinamarca"
    ]
  },
  {
    "id": 22254,
    "name": "England U16",
    "zh_name": "英格兰U16",
    "country": "England",
    "aliases": [
      "英格兰U16",
      "England U16"
    ]
  },
  {
    "id": 22434,
    "name": "Moldova U18",
    "zh_name": "摩尔多瓦U18",
    "country": "Moldova",
    "aliases": [
      "摩尔多瓦U18",
      "Moldova U18"
    ]
  },
  {
    "id": 22436,
    "name": "Saudi Arabia U19",
    "zh_name": "沙特阿拉伯U19",
    "country": "Saudi-Arabia",
    "aliases": [
      "沙特阿拉伯U19",
      "Saudi Arabia U19"
    ]
  },
  {
    "id": 22722,
    "name": "Chapecoense B",
    "zh_name": "沙佩科恩斯B队",
    "country": "Brazil",
    "aliases": [
      "沙佩科恩斯B队",
      "Chapecoense B"
    ]
  },
  {
    "id": 22868,
    "name": "Bjørkelangen",
    "zh_name": "比约克朗根",
    "country": "Norway",
    "aliases": [
      "比约克朗根",
      "Bjørkelangen"
    ]
  },
  {
    "id": 22930,
    "name": "Tunisia U17",
    "zh_name": "突尼斯U17",
    "country": "Tunisia",
    "aliases": [
      "突尼斯U17",
      "Tunisia U17"
    ]
  },
  {
    "id": 23256,
    "name": "Cyprus U18",
    "zh_name": "塞浦路斯U18",
    "country": "Cyprus",
    "aliases": [
      "塞浦路斯U18",
      "Cyprus U18"
    ]
  },
  {
    "id": 24331,
    "name": "Amersham Town",
    "zh_name": "阿默舍姆",
    "country": "England",
    "aliases": [
      "阿默舍姆",
      "Amersham Town"
    ]
  },
  {
    "id": 24333,
    "name": "Beverley Town",
    "zh_name": "贝弗利",
    "country": "England",
    "aliases": [
      "贝弗利",
      "Beverley Town"
    ]
  },
  {
    "id": 24334,
    "name": "Blyth Town",
    "zh_name": "布莱斯",
    "country": "England",
    "aliases": [
      "布莱斯",
      "Blyth Town"
    ]
  },
  {
    "id": 24336,
    "name": "British Airways",
    "zh_name": "英国航空",
    "country": "England",
    "aliases": [
      "英国航空",
      "British Airways"
    ]
  },
  {
    "id": 24338,
    "name": "Easington Colliery",
    "zh_name": "伊辛顿",
    "country": "England",
    "aliases": [
      "伊辛顿",
      "Easington Colliery"
    ]
  },
  {
    "id": 24339,
    "name": "Hamworthy Recreation",
    "zh_name": "汉姆沃西",
    "country": "England",
    "aliases": [
      "汉姆沃西",
      "Hamworthy Recreation"
    ]
  },
  {
    "id": 24340,
    "name": "Ivybridge Town",
    "zh_name": "艾维布里奇",
    "country": "England",
    "aliases": [
      "艾维布里奇",
      "Ivybridge Town"
    ]
  },
  {
    "id": 24341,
    "name": "Larkfield & New Hythe",
    "zh_name": "拉克菲尔德",
    "country": "England",
    "aliases": [
      "拉克菲尔德",
      "Larkfield & New Hythe"
    ]
  },
  {
    "id": 24342,
    "name": "Millbrook FC",
    "zh_name": "米尔布鲁克",
    "country": "England",
    "aliases": [
      "米尔布鲁克",
      "Millbrook FC"
    ]
  },
  {
    "id": 24343,
    "name": "Newark Town",
    "zh_name": "纽瓦克",
    "country": "England",
    "aliases": [
      "纽瓦克",
      "Newark Town"
    ]
  },
  {
    "id": 24344,
    "name": "Newcastle Blue Star",
    "zh_name": "纽卡斯尔蓝星",
    "country": "England",
    "aliases": [
      "纽卡斯尔蓝星",
      "Newcastle Blue Star"
    ]
  },
  {
    "id": 24345,
    "name": "Pershore Town",
    "zh_name": "珀肖尔",
    "country": "England",
    "aliases": [
      "珀肖尔",
      "Pershore Town"
    ]
  },
  {
    "id": 24348,
    "name": "Sporting Club Inkberrow",
    "zh_name": "因克伯罗",
    "country": "England",
    "aliases": [
      "因克伯罗",
      "Sporting Club Inkberrow"
    ]
  },
  {
    "id": 24349,
    "name": "St Helens",
    "zh_name": "圣海伦斯",
    "country": "England",
    "aliases": [
      "圣海伦斯",
      "St Helens"
    ]
  },
  {
    "id": 24350,
    "name": "Wick",
    "zh_name": "威克",
    "country": "England",
    "aliases": [
      "威克",
      "Wick"
    ]
  },
  {
    "id": 24351,
    "name": "Wormley Rovers",
    "zh_name": "沃姆利",
    "country": "England",
    "aliases": [
      "沃姆利",
      "Wormley Rovers"
    ]
  },
  {
    "id": 24354,
    "name": "AFC Whyteleafe",
    "zh_name": "AFC怀特利夫",
    "country": "England",
    "aliases": [
      "AFC怀特利夫",
      "AFC Whyteleafe"
    ]
  },
  {
    "id": 24355,
    "name": "Boston Town",
    "zh_name": "波士顿",
    "country": "England",
    "aliases": [
      "波士顿",
      "Boston Town"
    ]
  },
  {
    "id": 25089,
    "name": "Afghanistan U20",
    "zh_name": "阿富汗U20",
    "country": "Afghanistan",
    "aliases": [
      "阿富汗U20",
      "Afghanistan U20"
    ]
  },
  {
    "id": 25112,
    "name": "Turkmenistan U20",
    "zh_name": "土库曼斯坦U20",
    "country": "Turkmenistan",
    "aliases": [
      "土库曼斯坦U20",
      "Turkmenistan U20"
    ]
  },
  {
    "id": 25119,
    "name": "Krems / Rehberg",
    "zh_name": "克雷姆斯",
    "country": "Austria",
    "aliases": [
      "克雷姆斯",
      "Krems / Rehberg"
    ]
  },
  {
    "id": 25122,
    "name": "Wokingham Town",
    "zh_name": "沃金厄姆",
    "country": "England",
    "aliases": [
      "沃金厄姆",
      "Wokingham Town"
    ]
  },
  {
    "id": 25281,
    "name": "Switzerland U20",
    "zh_name": "瑞士U20",
    "country": "Switzerland",
    "aliases": [
      "瑞士U20",
      "Switzerland U20"
    ]
  },
  {
    "id": 25283,
    "name": "Wales U16",
    "zh_name": "威尔士U16",
    "country": "Wales",
    "aliases": [
      "威尔士U16",
      "Wales U16"
    ]
  },
  {
    "id": 25499,
    "name": "Lyn II",
    "zh_name": "利恩B队",
    "country": "Norway",
    "aliases": [
      "利恩B队",
      "Lyn II"
    ]
  },
  {
    "id": 25557,
    "name": "Djebel Jelloud",
    "zh_name": "杰贝勒杰卢德",
    "country": "Tunisia",
    "aliases": [
      "杰贝勒杰卢德",
      "Djebel Jelloud"
    ]
  },
  {
    "id": 25560,
    "name": "Mornag",
    "zh_name": "莫尔纳格",
    "country": "Tunisia",
    "aliases": [
      "莫尔纳格",
      "Mornag"
    ]
  },
  {
    "id": 25809,
    "name": "ABFF U19",
    "zh_name": "白俄罗斯U19",
    "country": "Belarus",
    "aliases": [
      "白俄罗斯U19",
      "ABFF U19"
    ]
  },
  {
    "id": 26047,
    "name": "Intl Pacific UFC",
    "zh_name": "国际太平洋大学",
    "country": "Japan",
    "aliases": [
      "国际太平洋大学",
      "Intl Pacific UFC"
    ]
  },
  {
    "id": 26086,
    "name": "Spain U20",
    "zh_name": "西班牙U20",
    "country": "Spain",
    "aliases": [
      "西班牙U20",
      "Spain U20"
    ]
  },
  {
    "id": 26141,
    "name": "Hirschwang",
    "zh_name": "希尔施旺",
    "country": "Austria",
    "aliases": [
      "希尔施旺",
      "Hirschwang"
    ]
  },
  {
    "id": 26210,
    "name": "Clay Cross",
    "zh_name": "克莱克罗斯",
    "country": "England",
    "aliases": [
      "克莱克罗斯",
      "Clay Cross"
    ]
  },
  {
    "id": 26211,
    "name": "Coton Green",
    "zh_name": "科顿格林",
    "country": "England",
    "aliases": [
      "科顿格林",
      "Coton Green"
    ]
  },
  {
    "id": 26212,
    "name": "Eversley & Cal",
    "zh_name": "埃弗斯利",
    "country": "England",
    "aliases": [
      "埃弗斯利",
      "Eversley & Cal"
    ]
  },
  {
    "id": 26213,
    "name": "Faversham SF",
    "zh_name": "法弗舍姆SF",
    "country": "England",
    "aliases": [
      "法弗舍姆SF",
      "Faversham SF"
    ]
  },
  {
    "id": 26215,
    "name": "Forest Row",
    "zh_name": "福里斯特罗",
    "country": "England",
    "aliases": [
      "福里斯特罗",
      "Forest Row"
    ]
  },
  {
    "id": 26217,
    "name": "Horden CW",
    "zh_name": "霍登CW",
    "country": "England",
    "aliases": [
      "霍登CW",
      "Horden CW"
    ]
  },
  {
    "id": 26218,
    "name": "Moulton",
    "zh_name": "莫尔顿",
    "country": "England",
    "aliases": [
      "莫尔顿",
      "Moulton"
    ]
  },
  {
    "id": 26219,
    "name": "Newquay",
    "zh_name": "纽基",
    "country": "England",
    "aliases": [
      "纽基",
      "Newquay"
    ]
  },
  {
    "id": 26220,
    "name": "Seaford Town",
    "zh_name": "西福德",
    "country": "England",
    "aliases": [
      "西福德",
      "Seaford Town"
    ]
  },
  {
    "id": 26221,
    "name": "Sidmouth Town",
    "zh_name": "西德茅斯",
    "country": "England",
    "aliases": [
      "西德茅斯",
      "Sidmouth Town"
    ]
  },
  {
    "id": 26222,
    "name": "Welwyn",
    "zh_name": "韦林",
    "country": "England",
    "aliases": [
      "韦林",
      "Welwyn"
    ]
  },
  {
    "id": 26223,
    "name": "Wombwell Town",
    "zh_name": "沃姆韦尔",
    "country": "England",
    "aliases": [
      "沃姆韦尔",
      "Wombwell Town"
    ]
  },
  {
    "id": 26226,
    "name": "Windsor & Eton",
    "zh_name": "温莎伊顿",
    "country": "England",
    "aliases": [
      "温莎伊顿",
      "Windsor & Eton"
    ]
  },
  {
    "id": 26276,
    "name": "Touraine",
    "zh_name": "图赖讷",
    "country": "France",
    "aliases": [
      "图赖讷",
      "Touraine"
    ]
  },
  {
    "id": 26530,
    "name": "United Arab Emirates U18",
    "zh_name": "阿联酋U18",
    "country": "United-Arab-Emirates",
    "aliases": [
      "阿联酋U18",
      "United Arab Emirates U18"
    ]
  },
  {
    "id": 26723,
    "name": "CD Guadalajara",
    "zh_name": "CD瓜达拉哈拉",
    "country": "Bolivia",
    "aliases": [
      "CD瓜达拉哈拉",
      "CD Guadalajara"
    ]
  },
  {
    "id": 27054,
    "name": "Algeria B",
    "zh_name": "阿尔及利亚B队",
    "country": "Algeria",
    "aliases": [
      "阿尔及利亚B队",
      "Algeria B"
    ]
  },
  {
    "id": 27055,
    "name": "Egypt B",
    "zh_name": "埃及B队",
    "country": "Egypt",
    "aliases": [
      "埃及B队",
      "Egypt B"
    ]
  },
  {
    "id": 27056,
    "name": "Azerbaijan U18",
    "zh_name": "阿塞拜疆U18",
    "country": "Azerbaijan",
    "aliases": [
      "阿塞拜疆U18",
      "Azerbaijan U18"
    ]
  },
  {
    "id": 27057,
    "name": "Canada U19",
    "zh_name": "加拿大U19",
    "country": "Canada",
    "aliases": [
      "加拿大U19",
      "Canada U19"
    ]
  },
  {
    "id": 27058,
    "name": "Catalonia Selection",
    "zh_name": "加泰罗尼亚联队",
    "country": "Catalonia",
    "aliases": [
      "加泰罗尼亚联队",
      "Catalonia Selection"
    ]
  },
  {
    "id": 27059,
    "name": "Indonesia U18",
    "zh_name": "印度尼西亚U18",
    "country": "Indonesia",
    "aliases": [
      "印度尼西亚U18",
      "Indonesia U18"
    ]
  },
  {
    "id": 27061,
    "name": "Kosovo U20",
    "zh_name": "科索沃U20",
    "country": "Kosovo",
    "aliases": [
      "科索沃U20",
      "Kosovo U20"
    ]
  },
  {
    "id": 27063,
    "name": "Malawi U17",
    "zh_name": "马拉维U17",
    "country": "Malawi",
    "aliases": [
      "马拉维U17",
      "Malawi U17"
    ]
  },
  {
    "id": 27064,
    "name": "Morocco B",
    "zh_name": "摩洛哥B队",
    "country": "Morocco",
    "aliases": [
      "摩洛哥B队",
      "Morocco B"
    ]
  },
  {
    "id": 27065,
    "name": "Papua New Guinea U20",
    "zh_name": "巴布亚新几内亚U20",
    "country": "Papua-New-Guinea",
    "aliases": [
      "巴布亚新几内亚U20",
      "Papua New Guinea U20"
    ]
  },
  {
    "id": 27066,
    "name": "Uzbekistan U22",
    "zh_name": "乌兹别克斯坦U22",
    "country": "Uzbekistan",
    "aliases": [
      "乌兹别克斯坦U22",
      "Uzbekistan U22"
    ]
  },
  {
    "id": 27071,
    "name": "South Korea U22",
    "zh_name": "韩国U22",
    "country": "South-Korea",
    "aliases": [
      "韩国U22",
      "South Korea U22"
    ]
  },
  {
    "id": 27253,
    "name": "Costa Rica U19",
    "zh_name": "哥斯达黎加U19",
    "country": "Costa-Rica",
    "aliases": [
      "哥斯达黎加U19",
      "Costa Rica U19"
    ]
  },
  {
    "id": 27254,
    "name": "Cuba U19",
    "zh_name": "古巴U19",
    "country": "Cuba",
    "aliases": [
      "古巴U19",
      "Cuba U19"
    ]
  },
  {
    "id": 27255,
    "name": "El Salvador U19",
    "zh_name": "萨尔瓦多U19",
    "country": "El-Salvador",
    "aliases": [
      "萨尔瓦多U19",
      "El Salvador U19"
    ]
  },
  {
    "id": 27256,
    "name": "Puerto Rico U19",
    "zh_name": "波多黎各U19",
    "country": "Puerto-Rico",
    "aliases": [
      "波多黎各U19",
      "Puerto Rico U19"
    ]
  },
  {
    "id": 27258,
    "name": "Guatemala U19",
    "zh_name": "危地马拉U19",
    "country": "Guatemala",
    "aliases": [
      "危地马拉U19",
      "Guatemala U19"
    ]
  },
  {
    "id": 27259,
    "name": "Panama U19",
    "zh_name": "巴拿马U19",
    "country": "Panama",
    "aliases": [
      "巴拿马U19",
      "Panama U19"
    ]
  },
  {
    "id": 27261,
    "name": "Nicaragua U19",
    "zh_name": "尼加拉瓜U19",
    "country": "Nicaragua",
    "aliases": [
      "尼加拉瓜U19",
      "Nicaragua U19"
    ]
  },
  {
    "id": 27262,
    "name": "Honduras U19",
    "zh_name": "洪都拉斯U19",
    "country": "Honduras",
    "aliases": [
      "洪都拉斯U19",
      "Honduras U19"
    ]
  },
  {
    "id": 27278,
    "name": "Raelingen",
    "zh_name": "赖林根",
    "country": "Norway",
    "aliases": [
      "赖林根",
      "Raelingen"
    ]
  },
  {
    "id": 27411,
    "name": "Ind. Yumbo",
    "zh_name": "云博独立",
    "country": "Colombia",
    "aliases": [
      "云博独立",
      "Ind. Yumbo"
    ]
  },
  {
    "id": 27447,
    "name": "Gafsa Ksar",
    "zh_name": "加夫萨克萨尔",
    "country": "Tunisia",
    "aliases": [
      "加夫萨克萨尔",
      "Gafsa Ksar"
    ]
  },
  {
    "id": 27448,
    "name": "Hassi Amor",
    "zh_name": "哈西阿穆尔",
    "country": "Tunisia",
    "aliases": [
      "哈西阿穆尔",
      "Hassi Amor"
    ]
  },
  {
    "id": 27449,
    "name": "Nefza",
    "zh_name": "内夫扎",
    "country": "Tunisia",
    "aliases": [
      "内夫扎",
      "Nefza"
    ]
  },
  {
    "id": 27460,
    "name": "CO Kram",
    "zh_name": "克拉姆",
    "country": "Tunisia",
    "aliases": [
      "克拉姆",
      "CO Kram"
    ]
  }
];

function clean(str) {
  return String(str || "").replace(/[\s\-_'·.]+/g, "").toLowerCase();
}

function normalizeTeam(query) {
  if (!query) return null;
  const k = clean(query);
  for (const t of TEAMS_DATA) {
    if (clean(t.name) === k || clean(t.zh_name) === k) return t;
    if (t.aliases.some(a => clean(a) === k)) return t;
  }
  for (const t of TEAMS_DATA) {
    if (clean(t.name).includes(k) || clean(t.zh_name).includes(k)) return t;
    if (t.aliases.some(a => clean(a).includes(k) || k.includes(clean(a)))) return t;
  }
  return null;
}

function searchTeams(query, limit = 5) {
  if (!query) return [];
  const k = clean(query);
  const results = [];
  for (const t of TEAMS_DATA) {
    if (
      clean(t.name).includes(k) ||
      clean(t.zh_name).includes(k) ||
      t.aliases.some(a => clean(a).includes(k) || k.includes(clean(a)))
    ) {
      results.push(t);
      if (results.length >= limit) break;
    }
  }
  return results;
}

function normalizeLeague(query) {
  if (!query) return null;
  const k = clean(query);
  for (const l of LEAGUES_DATA) {
    if (clean(l.name) === k || clean(l.zh_name) === k) return l;
    if (l.aliases.some(a => clean(a) === k)) return l;
  }
  for (const l of LEAGUES_DATA) {
    if (clean(l.name).includes(k) || clean(l.zh_name).includes(k)) return l;
    if (l.aliases.some(a => clean(a).includes(k) || k.includes(clean(a)))) return l;
  }
  return null;
}

module.exports = {
  TEAMS_DATA,
  LEAGUES_DATA,
  normalizeTeam,
  searchTeams,
  normalizeLeague
};
