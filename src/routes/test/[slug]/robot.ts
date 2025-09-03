export interface Stock {
  name: string;
  code: number;
}

export interface SubCategory {
  title: string;
  element: Stock[];
}

export interface Category {
  category: string;
  sub: SubCategory[];
}

export const robotData: Category[] = [
  {
    "category": "決策系統",
    "sub": [
      {
        "title": "晶片/半導體",
        "element": [
          {"name": "台積電", "code": 2330},
          {"name": "聯發科", "code": 2454},
          {"name": "益登",  "code": 3048}
        ]
      },
      {
        "title": "IPC / 工業電腦",
        "element": [
          {"name": "艾訊",  "code": 3088},
          {"name": "台達電", "code": 2308},
          {"name": "安勤",  "code": 3479},
          {"name": "欣技",  "code": 6160},
          {"name": "威強電", "code": 3022},
          {"name": "研華",  "code": 2395},
          {"name": "研揚",  "code": 6579},
          {"name": "凌華",  "code": 6166},
          {"name": "宸曜",  "code": 6922},
          {"name": "盟立",  "code": 2464},
          {"name": "新漢",  "code": 8234},
          {"name": "廣積",  "code": 8050},
          {"name": "融程電", "code": 3416}
        ]
      },
      {
        "title": "PLC / 控制器",
        "element": [
          {"name": "士林電機", "code": 1503},
          {"name": "艾訊",   "code": 3088},
          {"name": "泓格",   "code": 3577},
          {"name": "宸曜",   "code": 6922},
          {"name": "新漢",   "code": 8234},
          {"name": "融程電",  "code": 3416}
        ]
      },
      {
        "title": "工控系統",
        "element": [
          {"name": "大銀微",  "code": 4576},
          {"name": "台達",   "code": 2308},
          {"name": "泓格",   "code": 3577},
          {"name": "研華",   "code": 2395},
          {"name": "威強電",  "code": 3022},
          {"name": "振樺電",  "code": 8144},
          {"name": "盟立",   "code": 2464},
          {"name": "新代",   "code": 7750},
          {"name": "新漢",   "code": 8234},
          {"name": "樺漢",   "code": 6414},
          {"name": "羅昇",   "code": 8374},
          {"name": "寶元數控", "code": 4587}
        ]
      },
      {
        "title": "AI 軟體 / 系統",
        "element": [
          {"name": "大銀微", "code": 4576},
          {"name": "和碩",  "code": 4938},
          {"name": "虎門",  "code": 6791},
          {"name": "凌群",  "code": 2453},
          {"name": "達明",  "code": 4585},
          {"name": "麗臺",  "code": 2465}
        ]
      },
      {
        "title": "數位孿生軟體",
        "element": [ {"name": "達明", "code": 4585} ]
      }
    ]
  },
  {
    "category": "傳輸連線系統",
    "sub": [
      {
        "title": "通訊模組",
        "element": [ {"name": "正基", "code": 6546} ]
      }
    ]
  },
  {
    "category": "人機溝通系統",
    "sub": [
      {
        "title": "微機電麥克風",
        "element": [
          {"name": "同欣電", "code": 6271},
          {"name": "美律",  "code": 2439},
          {"name": "鈺太",  "code": 6679}
        ]
      }
    ]
  },
  {
    "category": "動力與能源系統",
    "sub": [
      {
        "title": "馬達",
        "element": [
          {"name": "士林電機", "code": 1503},
          {"name": "大同",   "code": 2371},
          {"name": "大銀微",  "code": 4576},
          {"name": "台達電",  "code": 2308},
          {"name": "東元",   "code": 1504},
          {"name": "和碩",   "code": 4938}
        ]
      },
      {
        "title": "減速機",
        "element": [
          {"name": "上銀",    "code": 2049},
          {"name": "台灣精銳",  "code": 4583},
          {"name": "宇隆",    "code": 2233},
          {"name": "和大",    "code": 1536},
          {"name": "鈞興-KY", "code": 4571},
          {"name": "盟立",    "code": 2464}
        ]
      },
      {
        "title": "驅動器",
        "element": [
          {"name": "士林電機", "code": 1503},
          {"name": "上銀",   "code": 2049},
          {"name": "大銀微",  "code": 4576},
          {"name": "台達電",  "code": 2308},
          {"name": "東元",   "code": 1504},
          {"name": "和椿",   "code": 6215},
          {"name": "直得",   "code": 1597},
          {"name": "盟立",   "code": 2464}
        ]
      },
      {
        "title": "動力與電池",
        "element": [
          {"name": "正崴",   "code": 2392},
          {"name": "台達電",  "code": 2308},
          {"name": "時碩工業", "code": 4566},
          {"name": "健和興",  "code": 3003}
        ]
      },
      {
        "title": "熱管理",
        "element": [
          {"name": "台達電", "code": 2308},
          {"name": "奇鋐",  "code": 3017},
          {"name": "雙鴻",  "code": 3324}
        ]
      }
    ]
  },
  {
    "category": "運動系統",
    "sub": [
      {
        "title": "軸承與齒輪",
        "element": [
          {"name": "上銀",    "code": 2049},
          {"name": "台灣精銳",  "code": 4583},
          {"name": "鈞興-KY", "code": 4571},
          {"name": "瑞穎",    "code": 8083},
          {"name": "羅昇",    "code": 8374}
        ]
      },
      {
        "title": "滾珠螺桿",
        "element": [
          {"name": "上銀",     "code": 2049},
          {"name": "全球傳動",   "code": 4540},
          {"name": "亞德客-KY", "code": 1590}
        ]
      },
      {
        "title": "夾爪",
        "element": [
          {"name": "氣立",     "code": 4555},
          {"name": "君帆",     "code": 4584},
          {"name": "亞德客-KY", "code": 1590},
          {"name": "信邦",     "code": 3023},
          {"name": "正淩",     "code": 8147},
          {"name": "正崴",     "code": 2392}
        ]
      },
      {
        "title": "線性滑軌",
        "element": [
          {"name": "上銀",   "code": 2049},
          {"name": "全球傳動", "code": 4540},
          {"name": "直得",   "code": 1597}
        ]
      },
      {
        "title": "連接器",
        "element": [
          {"name": "信邦", "code": 3023},
          {"name": "正淩", "code": 8147},
          {"name": "正崴", "code": 2392}
        ]
      },
      {
        "title": "線束",
        "element": [ {"name": "信邦", "code": 3023} ]
      }
    ]
  },
  {
    "category": "感測系統",
    "sub": [
      {
        "title": "機器視覺",
        "element": [
          {"name": "大立光",   "code": 3008},
          {"name": "中光電",   "code": 5371},
          {"name": "亞光",    "code": 3019},
          {"name": "所羅門",   "code": 2359},
          {"name": "佳能",    "code": 2374},
          {"name": "昆盈",    "code": 2365},
          {"name": "凌華",    "code": 6166},
          {"name": "原相",    "code": 3227},
          {"name": "宸曜",    "code": 6922},
          {"name": "華晶科",   "code": 3059},
          {"name": "鈺創",    "code": 5351},
          {"name": "圓剛",    "code": 2417},
          {"name": "廣華-KY", "code": 1338},
          {"name": "慧友",    "code": 5484}
        ]
      },
      {
        "title": "語音感知與辨識",
        "element": [
          {"name": "聰泰",  "code": 5474},
          {"name": "揚明光", "code": 3504},
          {"name": "正崴",  "code": 2392}
        ]
      },
      {
        "title": "距離感測模組",
        "element": [
          {"name": "桓達",   "code": 4549},
          {"name": "原相",   "code": 3227},
          {"name": "昇佳電子", "code": 6732},
          {"name": "亞光",   "code": 3019}
        ]
      }
    ]
  }
]
