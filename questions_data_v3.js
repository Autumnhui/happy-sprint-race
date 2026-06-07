const QUESTIONS = [
  {
    "id": 1001,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个字读作 tiān？",
    "options": [
      "天",
      "地",
      "人",
      "大"
    ],
    "answer": "天",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1002,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"你我他\"中表示自己的是哪个字？",
    "options": [
      "你",
      "我",
      "他",
      "她"
    ],
    "answer": "我",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1003,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个字是数字？",
    "options": [
      "山",
      "水",
      "三",
      "花"
    ],
    "answer": "三",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1004,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"金木水火土\"中，哪个字表示金属？",
    "options": [
      "金",
      "木",
      "水",
      "火"
    ],
    "answer": "金",
    "correctMessage": "真棒！"
  },
  {
    "id": 1005,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"山清对水秀\"的前一句是？",
    "options": [
      "云对雨",
      "雪对风",
      "花对树",
      "鸟对虫"
    ],
    "answer": "云对雨",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1006,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"日月水火\"中哪个字像月牙？",
    "options": [
      "日",
      "月",
      "水",
      "火"
    ],
    "answer": "月",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1007,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "下面哪个字不是象形字？",
    "options": [
      "日",
      "月",
      "水",
      "花"
    ],
    "answer": "花",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1008,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"天地人\"中的\"地\"读作 dì。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1009,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"一二三四五\"中\"四\"是数字 3。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1010,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"金\"字共有 8 画。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1011,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "\"口耳目\"中的\"目\"是眼睛的意思。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1012,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "\"天\"字的第四笔是___。",
    "answer": [
      "捺"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "捺",
      "横",
      "竖",
      "撇",
      "点",
      "横折"
    ]
  },
  {
    "id": 1013,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "\"火\"字共___画。",
    "answer": [
      "4"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "4",
      "1",
      "2",
      "3",
      "5",
      "6"
    ]
  },
  {
    "id": 1014,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "\"一二三四五\"中排在第二的是___。",
    "answer": [
      "二"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "二",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1015,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "\"山\"字的第一笔是___。",
    "answer": [
      "竖"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "竖",
      "横",
      "撇",
      "捺",
      "点",
      "横折"
    ]
  },
  {
    "id": 1016,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "笔画笔顺",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "\"水\"字的笔顺是：竖钩、___、撇、捺。",
    "answer": [
      "横撇"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "横撇",
      "横",
      "竖",
      "撇",
      "捺",
      "点"
    ]
  },
  {
    "id": 1017,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "笔画笔顺",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "请将\"人\"字的笔画按正确顺序排列。",
    "answer": [
      "撇",
      "捺"
    ],
    "correctMessage": "好样的！",
    "options": [
      "撇",
      "捺"
    ]
  },
  {
    "id": 1018,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "笔画笔顺",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "请将\"火\"字的笔画按正确顺序排列。",
    "answer": [
      "点",
      "撇",
      "撇",
      "捺"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "点",
      "撇",
      "撇",
      "捺"
    ]
  },
  {
    "id": 1019,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "笔画笔顺",
    "type": "drag_sort",
    "difficulty": "hard",
    "score": 30,
    "question": "请将\"水\"字的笔画按正确顺序排列。",
    "answer": [
      "竖钩",
      "横撇",
      "撇",
      "捺"
    ],
    "correctMessage": "真棒！",
    "options": [
      "竖钩",
      "横撇",
      "撇",
      "捺"
    ]
  },
  {
    "id": 1020,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "云对雨__雪对风__",
    "answer": [
      "，",
      "。"
    ],
    "correctMessage": "你太厉害啦！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1021,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把下面的生字和它的意思连起来。",
    "answer": [
      [
        "日",
        "太阳"
      ],
      [
        "月",
        "月亮"
      ],
      [
        "水",
        "流水"
      ],
      [
        "火",
        "火焰"
      ]
    ],
    "correctMessage": "好样的！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1022,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把下面的人和对应的字连起来。",
    "answer": [
      [
        "你",
        "对方"
      ],
      [
        "我",
        "自己"
      ],
      [
        "他",
        "别人"
      ]
    ],
    "correctMessage": "回答正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1023,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把下面的数字和汉字连起来。",
    "answer": [
      [
        "一",
        "1"
      ],
      [
        "二",
        "2"
      ],
      [
        "三",
        "3"
      ],
      [
        "四",
        "4"
      ]
    ],
    "correctMessage": "加油加油！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1024,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把下面的象形字和图片描述连起来。",
    "answer": [
      [
        "口",
        "嘴巴的形状"
      ],
      [
        "耳",
        "耳朵的形状"
      ],
      [
        "目",
        "眼睛的形状"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1025,
    "grade": "1A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把对韵歌上下句连起来。",
    "answer": [
      [
        "云对雨",
        "雪对风"
      ],
      [
        "花对树",
        "鸟对虫"
      ],
      [
        "山清对水秀",
        "柳绿对桃红"
      ]
    ],
    "correctMessage": "加油加油！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1026,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "韵母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个是单韵母？",
    "options": [
      "b",
      "a",
      "m",
      "f"
    ],
    "answer": "a",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1027,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "韵母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "ü 的头上有什么？",
    "options": [
      "一个点",
      "两个点",
      "没有点",
      "一横"
    ],
    "answer": "两个点",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1028,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个是声母？",
    "options": [
      "a",
      "o",
      "e",
      "b"
    ],
    "answer": "b",
    "correctMessage": "真棒！"
  },
  {
    "id": 1029,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"b p m f\"中哪个声母送气？",
    "options": [
      "b",
      "p",
      "m",
      "f"
    ],
    "answer": "p",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1030,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "韵母",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "下面哪个韵母可以和 b 拼读？",
    "options": [
      "ü",
      "a",
      "e",
      "o"
    ],
    "answer": "a",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1031,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"d t n l\"中哪个是鼻音？",
    "options": [
      "d",
      "t",
      "n",
      "l"
    ],
    "answer": "n",
    "correctMessage": "真棒！"
  },
  {
    "id": 1032,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "整体认读",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "\"i\"作为整体认读音节是什么？",
    "options": [
      "i",
      "yi",
      "y",
      "ī"
    ],
    "answer": "yi",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1033,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "韵母",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "a、o、e 都是单韵母。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1034,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "b 和 d 的读音是一样的。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1035,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "\"m\"是声母，发音时嘴唇要闭上。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1036,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "ü 和 j、q、x 拼读时要去掉两点。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1037,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "b ___ f d t n l",
    "answer": [
      "p m"
    ],
    "correctMessage": "继续保持！",
    "options": [
      "p m",
      "b",
      "p",
      "m",
      "f",
      "d"
    ]
  },
  {
    "id": 1038,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "韵母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "单韵母一共有___个。",
    "answer": "6",
    "correctMessage": "继续保持！",
    "options": [
      "6",
      "1",
      "2",
      "3",
      "4",
      "5"
    ]
  },
  {
    "id": 1039,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"波浪\"的拼音声母是___。",
    "answer": "b",
    "correctMessage": "越来越棒！",
    "options": [
      "b",
      "p",
      "m",
      "f",
      "d",
      "t"
    ]
  },
  {
    "id": 1040,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"妈妈\"的拼音声母是___。",
    "answer": "m",
    "correctMessage": "完全正确！",
    "options": [
      "m",
      "b",
      "p",
      "f",
      "d",
      "t"
    ]
  },
  {
    "id": 1041,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "韵母",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "i u ___ 是三个特别的单韵母。",
    "answer": [
      "ü"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "ü",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1042,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "韵母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "将单韵母 a o e i u ü 排序。",
    "answer": [
      "a",
      "o",
      "e",
      "i",
      "u",
      "ü"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "a",
      "o",
      "e",
      "i",
      "u",
      "ü"
    ]
  },
  {
    "id": 1043,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "请将声母 b p m f 按顺序排列。",
    "answer": [
      "b",
      "p",
      "m",
      "f"
    ],
    "correctMessage": "真棒！",
    "options": [
      "b",
      "p",
      "m",
      "f"
    ]
  },
  {
    "id": 1044,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "请将声母 d t n l 按顺序排列。",
    "answer": [
      "d",
      "t",
      "n",
      "l"
    ],
    "correctMessage": "真棒！",
    "options": [
      "d",
      "t",
      "n",
      "l"
    ]
  },
  {
    "id": 1045,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "韵母",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "张大嘴巴aaa__圆圆嘴巴ooo__",
    "answer": [
      "，",
      "。"
    ],
    "correctMessage": "继续保持！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1046,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把下面的声母和词语连起来。",
    "answer": [
      [
        "b",
        "爸爸"
      ],
      [
        "m",
        "妈妈"
      ],
      [
        "p",
        "婆婆"
      ],
      [
        "f",
        "大佛"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1047,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "韵母",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把下面的单韵母和口型连起来。",
    "answer": [
      [
        "a",
        "嘴巴张大"
      ],
      [
        "o",
        "嘴巴圆圆"
      ],
      [
        "e",
        "嘴巴扁扁"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1048,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把下面的大小写连起来。",
    "answer": [
      [
        "b",
        "B"
      ],
      [
        "p",
        "P"
      ],
      [
        "m",
        "M"
      ],
      [
        "f",
        "F"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1049,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把声母和对应的音节连起来。",
    "answer": [
      [
        "d",
        "da"
      ],
      [
        "t",
        "ta"
      ],
      [
        "n",
        "na"
      ],
      [
        "l",
        "la"
      ]
    ],
    "correctMessage": "语文小达人！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1050,
    "grade": "1A",
    "unit": "第二单元",
    "subject": "拼音",
    "knowledge": "韵母",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把韵母和四声调号连起来。",
    "answer": [
      [
        "ā",
        "第一声"
      ],
      [
        "á",
        "第二声"
      ],
      [
        "ǎ",
        "第三声"
      ],
      [
        "à",
        "第四声"
      ]
    ],
    "correctMessage": "加油加油！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1051,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"g k h\"中哪个从喉咙出气？",
    "options": [
      "g",
      "k",
      "h",
      "j"
    ],
    "answer": "h",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1052,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "j q x 和 ü 拼读时两点会怎样？",
    "options": [
      "不变",
      "去掉",
      "变成一点",
      "变成一横"
    ],
    "answer": "去掉",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1053,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个是平舌音？",
    "options": [
      "zh",
      "ch",
      "sh",
      "z"
    ],
    "answer": "z",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1054,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个是翘舌音？",
    "options": [
      "z",
      "c",
      "s",
      "zh"
    ],
    "answer": "zh",
    "correctMessage": "真棒！"
  },
  {
    "id": 1055,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"西瓜\"的拼音声母是？",
    "options": [
      "j",
      "q",
      "x",
      "g"
    ],
    "answer": "x",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1056,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"日出\"的拼音声母是？",
    "options": [
      "zh",
      "ch",
      "sh",
      "r"
    ],
    "answer": "r",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1057,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "整体认读",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "\"zi ci si\"属于什么音节？",
    "options": [
      "两拼音节",
      "三拼音节",
      "整体认读音节",
      "零声母音节"
    ],
    "answer": "整体认读音节",
    "correctMessage": "好样的！"
  },
  {
    "id": 1058,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "g k h 都是声母。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1059,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"z c s\"是翘舌音。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1060,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "j、q、x 不能和 u 直接拼读。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1061,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "整体认读",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "整体认读：zhi chi shi ri",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1062,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"鸽子\"的拼音声母是___。",
    "answer": "g",
    "correctMessage": "回答正确！",
    "options": [
      "g",
      "b",
      "p",
      "m",
      "f",
      "d"
    ]
  },
  {
    "id": 1063,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"气球\"的拼音声母是___。",
    "answer": "q",
    "correctMessage": "你真聪明！",
    "options": [
      "q",
      "b",
      "p",
      "m",
      "f",
      "d"
    ]
  },
  {
    "id": 1064,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "zh ch ___ r",
    "answer": "sh",
    "correctMessage": "真棒！",
    "options": [
      "sh",
      "b",
      "p",
      "m",
      "f",
      "d"
    ]
  },
  {
    "id": 1065,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"小草\"的拼音声母是___。",
    "answer": "c",
    "correctMessage": "越来越棒！",
    "options": [
      "c",
      "b",
      "p",
      "m",
      "f",
      "d"
    ]
  },
  {
    "id": 1066,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "整体认读",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "zi ci ___ 是平舌整体认读音节。",
    "answer": "si",
    "correctMessage": "你真聪明！",
    "options": [
      "si",
      "shi",
      "ci",
      "zi",
      "chi"
    ]
  },
  {
    "id": 1067,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "请将声母 g k h 按顺序排列。",
    "answer": [
      "g",
      "k",
      "h"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "g",
      "k",
      "h"
    ]
  },
  {
    "id": 1068,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "请将声母 j q x 按顺序排列。",
    "answer": [
      "j",
      "q",
      "x"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "j",
      "q",
      "x"
    ]
  },
  {
    "id": 1069,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "请将平舌音和翘舌音排列，先平舌后翘舌。",
    "answer": [
      "z",
      "c",
      "s",
      "zh",
      "ch",
      "sh",
      "r"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "z",
      "c",
      "s",
      "zh",
      "ch",
      "sh",
      "r"
    ]
  },
  {
    "id": 1070,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "j q x__小淘气__见ü点就省去__",
    "answer": [
      "，",
      "，",
      "。"
    ],
    "correctMessage": "真棒！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1072,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把声母和它的类型连起来。",
    "answer": [
      [
        "z",
        "平舌音"
      ],
      [
        "c",
        "平舌音(2)"
      ],
      [
        "zh",
        "翘舌音"
      ],
      [
        "ch",
        "翘舌音(2)"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1073,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "整体认读",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把声母和对应的整体认读音节连起来。",
    "answer": [
      [
        "z",
        "zi"
      ],
      [
        "c",
        "ci"
      ],
      [
        "s",
        "si"
      ],
      [
        "zh",
        "zhi"
      ]
    ],
    "correctMessage": "语文小达人！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1075,
    "grade": "1A",
    "unit": "第三单元",
    "subject": "拼音",
    "knowledge": "整体认读",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把整体认读音节和对应的声母连起来。",
    "answer": [
      [
        "chi",
        "ch"
      ],
      [
        "shi",
        "sh"
      ],
      [
        "ri",
        "r"
      ],
      [
        "zhi",
        "zh"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1076,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "复韵母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个是复韵母？",
    "options": [
      "a",
      "b",
      "ai",
      "g"
    ],
    "answer": "ai",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1077,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "复韵母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"ei\"是由哪两个单韵母组成的？",
    "options": [
      "a和i",
      "e和i",
      "u和i",
      "o和u"
    ],
    "answer": "e和i",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1078,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "鼻韵母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个是前鼻韵母？",
    "options": [
      "ang",
      "eng",
      "ing",
      "an"
    ],
    "answer": "an",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1079,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "鼻韵母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个是后鼻韵母？",
    "options": [
      "an",
      "en",
      "in",
      "ang"
    ],
    "answer": "ang",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1080,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "复韵母",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"月\"的韵母是？",
    "options": [
      "ie",
      "üe",
      "er",
      "ei"
    ],
    "answer": "üe",
    "correctMessage": "真棒！"
  },
  {
    "id": 1081,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "鼻韵母",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"春风\"的\"春\"韵母是？",
    "options": [
      "un",
      "ün",
      "en",
      "in"
    ],
    "answer": "un",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1082,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "整体认读",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "下面哪个是后鼻韵母对应的整体认读音节？",
    "options": [
      "yin",
      "ying",
      "yun",
      "yuan"
    ],
    "answer": "ying",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1083,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "复韵母",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "ai 是由 a 和 i 组成的复韵母。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1084,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "鼻韵母",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "an 是后鼻韵母。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1085,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "复韵母",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "er 是特殊复韵母，不和声母拼读。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1086,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "鼻韵母",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "后鼻韵母ang eng ing ong？",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1087,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "复韵母",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "ai ei ui __ iu ie üe",
    "answer": [
      "ou"
    ],
    "correctMessage": "你太厉害啦！",
    "options": [
      "ou",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1088,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "鼻韵母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"春天\"的\"春\"韵母是___。",
    "answer": "un",
    "correctMessage": "回答正确！",
    "options": [
      "en",
      "an",
      "in",
      "ün",
      "un"
    ]
  },
  {
    "id": 1089,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "复韵母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"白云\"的\"白\"韵母是___。",
    "answer": "ai",
    "correctMessage": "真棒！",
    "options": [
      "ei",
      "ui",
      "ao",
      "an",
      "ai"
    ]
  },
  {
    "id": 1090,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "鼻韵母",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "\"星星\"的\"星\"韵母是___。",
    "answer": [
      "ing"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "ing",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1091,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "整体认读",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "ing 的整体认读音节是___。",
    "answer": [
      "ying"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "ying",
      "b",
      "p",
      "m",
      "f",
      "d"
    ]
  },
  {
    "id": 1092,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "复韵母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "将复韵母 ai ei ui 排序。",
    "answer": [
      "ai",
      "ei",
      "ui"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "ai",
      "ei",
      "ui"
    ]
  },
  {
    "id": 1093,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "复韵母",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "将复韵母 ao ou iu 排序。",
    "answer": [
      "ao",
      "ou",
      "iu"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "ao",
      "ou",
      "iu"
    ]
  },
  {
    "id": 1094,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "鼻韵母",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "请将后鼻韵母按顺序排列。",
    "answer": [
      "ang",
      "eng",
      "ing",
      "ong"
    ],
    "correctMessage": "语文小达人！",
    "options": [
      "ang",
      "eng",
      "ing",
      "ong"
    ]
  },
  {
    "id": 1095,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "鼻韵母",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "前鼻韵母：an en in un ün",
    "answer": [
      "，",
      "。"
    ],
    "correctMessage": "继续保持！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1096,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "复韵母",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把复韵母和组成的单韵母连起来。",
    "answer": [
      [
        "ai",
        "a+i"
      ],
      [
        "ei",
        "e+i"
      ],
      [
        "ui",
        "u+i"
      ]
    ],
    "correctMessage": "语文小达人！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1097,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "复韵母",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把复韵母和词语连起来。",
    "answer": [
      [
        "ao",
        "小袄"
      ],
      [
        "ou",
        "海鸥"
      ],
      [
        "iu",
        "气球"
      ],
      [
        "ie",
        "蝴蝶"
      ]
    ],
    "correctMessage": "你真聪明！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1098,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "鼻韵母",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把前鼻韵母和词语连起来。",
    "answer": [
      [
        "an",
        "蓝天"
      ],
      [
        "en",
        "树根"
      ],
      [
        "in",
        "森林"
      ],
      [
        "un",
        "春天"
      ]
    ],
    "correctMessage": "加油加油！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1099,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "鼻韵母",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把后鼻韵母和词语连起来。",
    "answer": [
      [
        "ang",
        "水缸"
      ],
      [
        "eng",
        "风筝"
      ],
      [
        "ing",
        "星星"
      ],
      [
        "ong",
        "恐龙"
      ]
    ],
    "correctMessage": "继续保持！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1100,
    "grade": "1A",
    "unit": "第四单元",
    "subject": "拼音",
    "knowledge": "整体认读",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把鼻韵母和整体认读音节连起来。",
    "answer": [
      [
        "in",
        "yin"
      ],
      [
        "ing",
        "ying"
      ],
      [
        "ün",
        "yun"
      ],
      [
        "üan",
        "yuan"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1101,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "古诗《画》中\"远看山有色\"的下一句是？",
    "options": [
      "近听水无声",
      "人来鸟不惊",
      "春去花还在",
      "处处闻啼鸟"
    ],
    "answer": "近听水无声",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1102,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"大小多少\"中表示少的字是？",
    "options": [
      "大",
      "小",
      "多",
      "少"
    ],
    "answer": "少",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1103,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"日月明\"中的\"明\"由哪两个字组成？",
    "options": [
      "日和月",
      "日和目",
      "月和日",
      "口和月"
    ],
    "answer": "日和月",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1104,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "升国旗时要怎样？",
    "options": [
      "坐着",
      "躺着",
      "立正敬礼",
      "说话"
    ],
    "answer": "立正敬礼",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1105,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"小书包\"的正确读音是？",
    "options": [
      "xiǎo shū bǎo",
      "xiǎo shū bāo",
      "xiǎo sū bāo",
      "xiào shū bāo"
    ],
    "answer": "xiǎo shū bāo",
    "correctMessage": "好样的！"
  },
  {
    "id": 1106,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"日月明\"、\"田力男\"这种字叫什么？",
    "options": [
      "象形字",
      "指事字",
      "会意字",
      "形声字"
    ],
    "answer": "会意字",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1107,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "古诗《画》中花为何不会凋谢？",
    "options": [
      "已经谢了",
      "永远不会谢",
      "还没有开",
      "只有一朵"
    ],
    "answer": "永远不会谢",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1108,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "古诗背诵",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《画》是一首描写画中景色的诗。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "真棒！"
  },
  {
    "id": 1109,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"大小多少\"中的\"大\"和\"小\"意思一样。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1110,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "\"二人从、三人众\"也是一种会意字。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1111,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "\"升国旗\"中\"升\"的意思是降下来。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "真棒！"
  },
  {
    "id": 1112,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "\"明\"字由\"日\"和___组成。",
    "answer": [
      "月"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "月",
      "用",
      "朋",
      "明",
      "有",
      "目"
    ]
  },
  {
    "id": 1113,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "\"远看山有色\"的下一句是什么？",
    "answer": [
      "近"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "近",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1114,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "一个___，一个小，一头黄牛一只猫。",
    "answer": [
      "大"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "大",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1115,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "\"尘\"字由___和土组成。",
    "answer": [
      "小"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "小",
      "日",
      "月",
      "木",
      "水",
      "火"
    ]
  },
  {
    "id": 1116,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "国旗是___色的，上面有五颗五角星。",
    "answer": [
      "红"
    ],
    "correctMessage": "语文小达人！",
    "options": [
      "红",
      "绿",
      "黄",
      "蓝",
      "白",
      "黑"
    ]
  },
  {
    "id": 1117,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "笔画笔顺",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "请将\"大\"字的笔画按正确顺序排列。",
    "answer": [
      "横",
      "撇",
      "捺"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "横",
      "撇",
      "捺"
    ]
  },
  {
    "id": 1118,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "笔画笔顺",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "将\"明\"字笔画排序（先左后右）。",
    "answer": [
      "竖",
      "横折",
      "横",
      "横",
      "撇",
      "横折钩",
      "横",
      "横"
    ],
    "correctMessage": "真棒！",
    "options": [
      "竖",
      "横折",
      "横",
      "横",
      "撇",
      "横折钩",
      "横",
      "横"
    ]
  },
  {
    "id": 1119,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "古诗背诵",
    "type": "drag_sort",
    "difficulty": "hard",
    "score": 30,
    "question": "请将古诗《画》的第一句按顺序排列。",
    "answer": [
      "远",
      "看",
      "山",
      "有",
      "色"
    ],
    "correctMessage": "继续保持！",
    "options": [
      "远",
      "看",
      "山",
      "有",
      "色"
    ]
  },
  {
    "id": 1120,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "古诗背诵",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "远看山有色__近听水无声__",
    "answer": [
      "，",
      "。"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1121,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把会意字和组成的字连起来。",
    "answer": [
      [
        "明",
        "日+月"
      ],
      [
        "男",
        "田+力"
      ],
      [
        "尖",
        "小+大"
      ],
      [
        "尘",
        "小+土"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1122,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把反义词连起来。",
    "answer": [
      [
        "大",
        "小"
      ],
      [
        "多",
        "少"
      ],
      [
        "远",
        "近"
      ],
      [
        "有",
        "无"
      ]
    ],
    "correctMessage": "加油加油！",
    "pairs": [
      {
        "left": "大",
        "right": "小"
      },
      {
        "left": "多",
        "right": "少"
      },
      {
        "left": "上",
        "right": "下"
      }
    ]
  },
  {
    "id": 1123,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把量词和对应的动物连起来。",
    "answer": [
      [
        "一头",
        "黄牛"
      ],
      [
        "一只",
        "猫"
      ],
      [
        "一群",
        "鸭子"
      ],
      [
        "一条",
        "鱼"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1124,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把会意字的组成连起来。",
    "answer": [
      [
        "从",
        "人+人"
      ],
      [
        "众",
        "人+人+人"
      ],
      [
        "林",
        "木+木"
      ],
      [
        "森",
        "木+木+木"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1125,
    "grade": "1A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "古诗背诵",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把古诗《画》上下句连起来。",
    "answer": [
      [
        "远看山有色",
        "近听水无声"
      ],
      [
        "春去花还在",
        "人来鸟不惊"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1126,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《影子》中，影子像一条什么？",
    "options": [
      "小猫",
      "小黑狗",
      "小鸟",
      "小鱼"
    ],
    "answer": "小黑狗",
    "correctMessage": "好样的！"
  },
  {
    "id": 1127,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《比尾巴》中，谁的尾巴长？",
    "options": [
      "兔子",
      "猴子",
      "松鼠",
      "公鸡"
    ],
    "answer": "猴子",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1128,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《青蛙写诗》中，小蝌蚪当什么？",
    "options": [
      "逗号",
      "句号",
      "感叹号",
      "问号"
    ],
    "answer": "逗号",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1129,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《雨点儿》中，大雨点儿去了哪里？",
    "options": [
      "有花有草的地方",
      "没有花没有草的地方",
      "山上",
      "海边"
    ],
    "answer": "没有花没有草的地方",
    "correctMessage": "真棒！"
  },
  {
    "id": 1130,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "《比尾巴》中，谁的尾巴好像一把伞？",
    "options": [
      "猴子",
      "兔子",
      "松鼠",
      "孔雀"
    ],
    "answer": "松鼠",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1131,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "《青蛙写诗》中，水泡泡当什么？",
    "options": [
      "逗号",
      "句号",
      "省略号",
      "问号"
    ],
    "answer": "句号",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1132,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "《影子》中，影子在什么方向？",
    "options": [
      "只在前面",
      "只在后面",
      "有时在前有时在后",
      "只在左边"
    ],
    "answer": "有时在前有时在后",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1133,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《影子》中的影子像一只小黑狗。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1134,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《比尾巴》中，公鸡的尾巴最长。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1135,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "《青蛙写诗》中，一串水珠当省略号。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "好样的！"
  },
  {
    "id": 1136,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "小雨点儿去了没花没草的地方。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1137,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "影子在___，影子在右，影子常常陪着我。",
    "answer": [
      "左"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "左",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1138,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "《比尾巴》中，孔雀的尾巴最___看。",
    "answer": [
      "好"
    ],
    "correctMessage": "语文小达人！",
    "options": [
      "好",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1139,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "青蛙写的诗里有___号和句号。",
    "answer": [
      "逗"
    ],
    "correctMessage": "真棒！",
    "options": [
      "逗",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1140,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "小雨点儿要去___花有草的地方。",
    "answer": [
      "有"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "有",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1141,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "数不清的雨点儿，从___彩里飘落下来。",
    "answer": [
      "云"
    ],
    "correctMessage": "你太厉害啦！",
    "options": [
      "云",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1142,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "请将\"猴子尾巴长\"按正确语序排列。",
    "answer": [
      "猴子",
      "的",
      "尾巴",
      "长"
    ],
    "correctMessage": "你太厉害啦！",
    "options": [
      "猴子",
      "的",
      "尾巴",
      "长"
    ]
  },
  {
    "id": 1143,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "请将句子\"公鸡的尾巴弯\"按语序排列。",
    "answer": [
      "公鸡",
      "的",
      "尾巴",
      "弯"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "公鸡",
      "的",
      "尾巴",
      "弯"
    ]
  },
  {
    "id": 1144,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "请将《青蛙写诗》的角色排列。",
    "answer": [
      "小蝌蚪",
      "水泡泡",
      "一串水珠"
    ],
    "correctMessage": "语文小达人！",
    "options": [
      "小蝌蚪",
      "水泡泡",
      "一串水珠"
    ]
  },
  {
    "id": 1145,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "青蛙说__我要写诗啦__",
    "answer": [
      "：",
      "！"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1146,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把《比尾巴》中的动物和尾巴特点连起来。",
    "answer": [
      [
        "猴子",
        "长"
      ],
      [
        "兔子",
        "短"
      ],
      [
        "松鼠",
        "像伞"
      ],
      [
        "孔雀",
        "最好看"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1147,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把《青蛙写诗》中的角色和标点连起来。",
    "answer": [
      [
        "小蝌蚪",
        "逗号"
      ],
      [
        "水泡泡",
        "句号"
      ],
      [
        "一串水珠",
        "省略号"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1148,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把《雨点儿》中的雨点儿和去处连起来。",
    "answer": [
      [
        "大雨点儿",
        "没有花没有草的地方"
      ],
      [
        "小雨点儿",
        "有花有草的地方"
      ]
    ],
    "correctMessage": "回答正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1149,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把《比尾巴》的问答连起来。",
    "answer": [
      [
        "谁的尾巴长？",
        "猴子的尾巴长。"
      ],
      [
        "谁的尾巴短？",
        "兔子的尾巴短。"
      ],
      [
        "谁的尾巴好像一把伞？",
        "松鼠的尾巴好像一把伞。"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1150,
    "grade": "1A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把《影子》中的方向和句子连起来。",
    "answer": [
      [
        "在左",
        "影子在左"
      ],
      [
        "在右",
        "影子在右"
      ],
      [
        "在前",
        "影子在前"
      ],
      [
        "在后",
        "影子在后"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1151,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《明天要远足》中，小朋友为什么睡不着？",
    "options": [
      "害怕",
      "太兴奋",
      "肚子饿",
      "不舒服"
    ],
    "answer": "太兴奋",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1152,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《项链》中，大海的项链是什么？",
    "options": [
      "珍珠",
      "贝壳",
      "小朋友的脚印",
      "石头"
    ],
    "answer": "小朋友的脚印",
    "correctMessage": "真棒！"
  },
  {
    "id": 1153,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"我\"什么时候觉得自己很大？",
    "options": [
      "穿衣服的时候",
      "自己穿衣的时候",
      "够不到按钮的时候",
      "害怕的时候"
    ],
    "answer": "自己穿衣的时候",
    "correctMessage": "好样的！"
  },
  {
    "id": 1154,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《明天要远足》中，小朋友想去哪里？",
    "options": [
      "公园",
      "海边",
      "学校",
      "山上"
    ],
    "answer": "海边",
    "correctMessage": "真棒！"
  },
  {
    "id": 1155,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《项链》中，大海蓝蓝的，又宽又什么？",
    "options": [
      "长",
      "远",
      "深",
      "大"
    ],
    "answer": "远",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1156,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "什么情况下\"我\"觉得自己很小？",
    "options": [
      "自己穿衣时",
      "够不到按钮时",
      "帮妈妈做事时",
      "自己走路时"
    ],
    "answer": "够不到按钮时",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1157,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "《项链》中，沙滩上的脚印被比作什么？",
    "options": [
      "金色的项链",
      "金色的贝壳",
      "小小的船",
      "彩色的花"
    ],
    "answer": "金色的项链",
    "correctMessage": "好样的！"
  },
  {
    "id": 1158,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "去远足的小朋友睡不着。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1159,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《项链》中大海的项链是贝壳做的。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1160,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "小朋友穿衣服时觉得自己很大。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "好样的！"
  },
  {
    "id": 1161,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "《明天要远足》中的小朋友一点儿也不期待。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1162,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "翻过来翻过去怎么也睡不___。",
    "answer": [
      "着"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "着",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1163,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "《项链》：大海___的，又宽又远。",
    "answer": [
      "蓝蓝"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "蓝蓝",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1164,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "《大还是小》：有时候我觉得自己很___。",
    "answer": [
      "大"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "大",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1165,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "《项链》：沙滩___的，又松又软。",
    "answer": [
      "黄黄"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "黄黄",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1166,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "那地方的___像老师说的那么多颜色吗？",
    "answer": [
      "海"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "海",
      "红",
      "黄",
      "蓝",
      "绿",
      "白"
    ]
  },
  {
    "id": 1167,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "请将\"大海蓝蓝的\"按正确语序排列。",
    "answer": [
      "大海",
      "蓝蓝",
      "的"
    ],
    "correctMessage": "继续保持！",
    "options": [
      "大海",
      "蓝蓝",
      "的"
    ]
  },
  {
    "id": 1168,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "请将\"有时候我觉得自己很大\"按语序排列。",
    "answer": [
      "有时候",
      "我",
      "觉得",
      "自己",
      "很大"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "有时候",
      "我",
      "觉得",
      "自己",
      "很大"
    ]
  },
  {
    "id": 1169,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "hard",
    "score": 30,
    "question": "请将\"又宽又远\"按顺序排列。",
    "answer": [
      "又",
      "宽",
      "又",
      "远"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "又",
      "宽",
      "又",
      "远"
    ]
  },
  {
    "id": 1170,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "翻过来__翻过去__怎么也睡不着__",
    "answer": [
      "，",
      "，",
      "。"
    ],
    "correctMessage": "继续保持！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1171,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把《项链》中的形容词和名词连起来。",
    "answer": [
      [
        "蓝蓝的",
        "大海"
      ],
      [
        "黄黄的",
        "沙滩"
      ],
      [
        "小小的",
        "贝壳"
      ],
      [
        "雪白的",
        "浪花"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1172,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把《大还是小》中的情况和感受连起来。",
    "answer": [
      [
        "自己穿衣",
        "觉得自己很大"
      ],
      [
        "够不到按钮",
        "觉得自己很小"
      ],
      [
        "帮妈妈做事",
        "觉得自己很大(2)"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1173,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把《明天要远足》的句子和动作连起来。",
    "answer": [
      [
        "翻过来",
        "睡不着"
      ],
      [
        "翻过去",
        "睡不着(2)"
      ]
    ],
    "correctMessage": "你真聪明！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1174,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把《项链》中的短语搭配连起来。",
    "answer": [
      [
        "又宽又远",
        "大海"
      ],
      [
        "又松又软",
        "沙滩"
      ],
      [
        "雪白雪白",
        "浪花"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1175,
    "grade": "1A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把《大还是小》的反义情境连起来。",
    "answer": [
      [
        "够不到门铃",
        "小"
      ],
      [
        "自己穿衣服",
        "大"
      ],
      [
        "害怕雷声",
        "小(2)"
      ],
      [
        "帮妈妈",
        "大(2)"
      ]
    ],
    "correctMessage": "语文小达人！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1176,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《雪地里的小画家》中，小鸡画了什么？",
    "options": [
      "梅花",
      "竹叶",
      "枫叶",
      "月牙"
    ],
    "answer": "竹叶",
    "correctMessage": "好样的！"
  },
  {
    "id": 1177,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《乌鸦喝水》中，乌鸦用什么办法喝到了水？",
    "options": [
      "打碎瓶子",
      "叫别人帮忙",
      "放进小石子",
      "用吸管"
    ],
    "answer": "放进小石子",
    "correctMessage": "好样的！"
  },
  {
    "id": 1178,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "小蜗牛去树林里看到了什么？",
    "options": [
      "春天",
      "夏天",
      "秋天",
      "冬天"
    ],
    "answer": "夏天",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1179,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《雪地里的小画家》中，谁没参加？",
    "options": [
      "小鸡",
      "小狗",
      "小鸭",
      "青蛙"
    ],
    "answer": "青蛙",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1180,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "《雪地里的小画家》中，小马画了什么？",
    "options": [
      "竹叶",
      "梅花",
      "枫叶",
      "月牙"
    ],
    "answer": "月牙",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1181,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《乌鸦喝水》告诉我们什么道理？",
    "options": [
      "喝水很难",
      "遇到困难要多动脑筋",
      "不要喝水",
      "石子很重"
    ],
    "answer": "遇到困难要多动脑筋",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1182,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "蜗牛妈妈让小蜗牛摘草莓，回来是何时？",
    "options": [
      "春天",
      "夏天",
      "秋天",
      "冬天"
    ],
    "answer": "秋天",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1183,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "青蛙没参加雪地画画是因为冬眠。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1184,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "乌鸦往瓶里放石头，水就升高了。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "好样的！"
  },
  {
    "id": 1185,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "《小蜗牛》中，小蜗牛爬得很快。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "真棒！"
  },
  {
    "id": 1186,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "《雪地里的小画家》中，小狗画的是竹叶。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "好样的！"
  },
  {
    "id": 1187,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "《雪地里的小画家》：小鸡画___叶。",
    "answer": [
      "竹"
    ],
    "correctMessage": "好样的！",
    "options": [
      "竹",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1188,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "乌鸦看见瓶子里有___。",
    "answer": [
      "水"
    ],
    "correctMessage": "好样的！",
    "options": [
      "水",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1189,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "《小蜗牛》：小蜗牛爬呀爬，爬得真___。",
    "answer": [
      "慢"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "慢",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1190,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "hard",
    "score": 30,
    "question": "___蛙为啥没参加？它睡着了。",
    "answer": [
      "青"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "青",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1191,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "乌鸦把___子一颗颗放进瓶子里。",
    "answer": [
      "石"
    ],
    "correctMessage": "好样的！",
    "options": [
      "石",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1192,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "请将\"小青蛙睡着了\"按正确语序排列。",
    "answer": [
      "小",
      "青蛙",
      "睡",
      "着",
      "了"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "小",
      "青蛙",
      "睡",
      "着",
      "了"
    ]
  },
  {
    "id": 1193,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "请将《乌鸦喝水》的情节排序。",
    "answer": [
      "找水喝",
      "看见瓶子",
      "放进石子",
      "喝到水"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "找水喝",
      "看见瓶子",
      "放进石子",
      "喝到水"
    ]
  },
  {
    "id": 1194,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "请将\"瓶子里的水渐渐升高了\"按语序排列。",
    "answer": [
      "瓶子",
      "里",
      "的",
      "水",
      "渐渐",
      "升高",
      "了"
    ],
    "correctMessage": "真棒！",
    "options": [
      "瓶子",
      "里",
      "的",
      "水",
      "渐渐",
      "升高",
      "了"
    ]
  },
  {
    "id": 1195,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "下雪啦__下雪啦__来了一群小画家__",
    "answer": [
      "，",
      "，",
      "。"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1196,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把动物和画的雪地内容连起来。",
    "answer": [
      [
        "小鸡",
        "竹叶"
      ],
      [
        "小狗",
        "梅花"
      ],
      [
        "小鸭",
        "枫叶"
      ],
      [
        "小马",
        "月牙"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1197,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把《乌鸦喝水》的步骤和动作连起来。",
    "answer": [
      [
        "第一步",
        "看见瓶子"
      ],
      [
        "第二步",
        "想办法"
      ],
      [
        "第三步",
        "放进石子"
      ],
      [
        "第四步",
        "喝到水"
      ]
    ],
    "correctMessage": "加油加油！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1198,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把《小蜗牛》中的季节和看到的景物连起来。",
    "answer": [
      [
        "春天",
        "小树发芽"
      ],
      [
        "夏天",
        "树叶碧绿"
      ],
      [
        "秋天",
        "树叶变黄"
      ],
      [
        "冬天",
        "树叶落光"
      ]
    ],
    "correctMessage": "你真聪明！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1199,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把课文和告诉我们的道理连起来。",
    "answer": [
      [
        "乌鸦喝水",
        "遇到困难要多动脑筋"
      ],
      [
        "小蜗牛",
        "做事要坚持不懈"
      ],
      [
        "雪地里的小画家",
        "动物有不同的脚印"
      ]
    ],
    "correctMessage": "加油加油！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1200,
    "grade": "1A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把雪地画家的脚印形状连起来。",
    "answer": [
      [
        "小鸡的脚印",
        "像竹叶"
      ],
      [
        "小狗的脚印",
        "像梅花"
      ],
      [
        "小鸭的脚印",
        "像枫叶"
      ],
      [
        "小马的脚印",
        "像月牙"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1201,
    "grade": "1A",
    "unit": "语文园地一",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"一片两片三四片\"的下一句是？",
    "options": [
      "五片六片七八片",
      "九片十片无数片",
      "飞入水中都不见",
      "千片万片无数片"
    ],
    "answer": "五片六片七八片",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1202,
    "grade": "1A",
    "unit": "语文园地一",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"飞入水中都不见\"说的是雪花。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1203,
    "grade": "1A",
    "unit": "语文园地一",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "一片两片三四片，五片六片___八片。",
    "answer": [
      "七"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "七",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1204,
    "grade": "1A",
    "unit": "语文园地一",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "请将\"一二三四五\"按顺序排列。",
    "answer": [
      "一",
      "二",
      "三",
      "四",
      "五"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "一",
      "二",
      "三",
      "四",
      "五"
    ]
  },
  {
    "id": 1205,
    "grade": "1A",
    "unit": "语文园地一",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把数字生字连起来。",
    "answer": [
      [
        "六",
        "6"
      ],
      [
        "七",
        "7"
      ],
      [
        "八",
        "8"
      ],
      [
        "九",
        "9"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1206,
    "grade": "1A",
    "unit": "语文园地二",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个拼音是按顺序排列的？",
    "options": [
      "b p d f",
      "b p m f",
      "p b m f",
      "m f b p"
    ],
    "answer": "b p m f",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1207,
    "grade": "1A",
    "unit": "语文园地二",
    "subject": "拼音",
    "knowledge": "韵母",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "用拼音可以读出生字的读音。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1208,
    "grade": "1A",
    "unit": "语文园地二",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "b p ___ f d t n l",
    "answer": "m",
    "correctMessage": "加油加油！",
    "options": [
      "m",
      "b",
      "p",
      "f",
      "d",
      "t"
    ]
  },
  {
    "id": 1209,
    "grade": "1A",
    "unit": "语文园地二",
    "subject": "拼音",
    "knowledge": "韵母",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "学好拼音__才能读好书__",
    "answer": [
      "，",
      "。"
    ],
    "correctMessage": "你太厉害啦！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1210,
    "grade": "1A",
    "unit": "语文园地二",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把声母按顺序连起来。",
    "answer": [
      [
        "b",
        "p"
      ],
      [
        "m",
        "f"
      ],
      [
        "d",
        "t"
      ],
      [
        "n",
        "l"
      ]
    ],
    "correctMessage": "继续保持！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1211,
    "grade": "1A",
    "unit": "语文园地三",
    "subject": "拼音",
    "knowledge": "整体认读",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"zhi\"是整体认读音节吗？",
    "options": [
      "是",
      "不是",
      "不一定",
      "看情况"
    ],
    "answer": "是",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1212,
    "grade": "1A",
    "unit": "语文园地三",
    "subject": "拼音",
    "knowledge": "复韵母",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"ai ei ui\"都是复韵母。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "真棒！"
  },
  {
    "id": 1213,
    "grade": "1A",
    "unit": "语文园地三",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "j q ___ 见了ü点就省去。",
    "answer": [
      "x"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "x",
      "b",
      "p",
      "m",
      "f",
      "d"
    ]
  },
  {
    "id": 1214,
    "grade": "1A",
    "unit": "语文园地三",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "zcs平舌__zhchshr翘舌__",
    "answer": [
      "，",
      "；",
      "，",
      "。"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1215,
    "grade": "1A",
    "unit": "语文园地三",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把平舌音和翘舌音分类。",
    "answer": [
      [
        "z",
        "平舌音"
      ],
      [
        "zh",
        "翘舌音"
      ],
      [
        "c",
        "平舌音(2)"
      ],
      [
        "ch",
        "翘舌音(2)"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1216,
    "grade": "1A",
    "unit": "语文园地四",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"一年之计在于春\"的下一句是？",
    "options": [
      "一日之计在于晨",
      "一生之计在于勤",
      "一家之计在于和",
      "一时之计在于早"
    ],
    "answer": "一日之计在于晨",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1217,
    "grade": "1A",
    "unit": "语文园地四",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"一寸光阴一寸金\"告诉我们要珍惜时间。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1218,
    "grade": "1A",
    "unit": "语文园地四",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "一年之计在于___，一日之计在于晨。",
    "answer": [
      "春"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "春",
      "夏",
      "秋",
      "冬",
      "香",
      "看"
    ]
  },
  {
    "id": 1219,
    "grade": "1A",
    "unit": "语文园地四",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "一寸___阴一寸金，寸金难买寸光阴。",
    "answer": [
      "光"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "光",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1220,
    "grade": "1A",
    "unit": "语文园地四",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把谚语上下句连起来。",
    "answer": [
      [
        "一年之计在于春",
        "一日之计在于晨"
      ],
      [
        "一寸光阴一寸金",
        "寸金难买寸光阴"
      ]
    ],
    "correctMessage": "加油加油！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1221,
    "grade": "1A",
    "unit": "语文园地五",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个字和\"包\"可以组成新字？",
    "options": [
      "月",
      "火",
      "水",
      "山"
    ],
    "answer": "月",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1222,
    "grade": "1A",
    "unit": "语文园地五",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"他\"和\"她\"读音相同。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1223,
    "grade": "1A",
    "unit": "语文园地五",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "\"们\"字的偏旁是___。",
    "answer": [
      "亻"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "亻",
      "氵",
      "日",
      "目",
      "讠",
      "木"
    ]
  },
  {
    "id": 1224,
    "grade": "1A",
    "unit": "语文园地五",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "男孩用\"他\"__女孩用\"她\"__",
    "answer": [
      "，",
      "；",
      "，",
      "。"
    ],
    "correctMessage": "语文小达人！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1225,
    "grade": "1A",
    "unit": "语文园地五",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把偏旁和例字连起来。",
    "answer": [
      [
        "亻",
        "们"
      ],
      [
        "口",
        "叫"
      ],
      [
        "木",
        "林"
      ],
      [
        "女",
        "好"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "江",
        "right": "氵"
      },
      {
        "left": "花",
        "right": "艹"
      },
      {
        "left": "打",
        "right": "扌"
      }
    ]
  },
  {
    "id": 1226,
    "grade": "1A",
    "unit": "语文园地六",
    "subject": "课文阅读",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "古诗《静夜思》的作者是？",
    "options": [
      "李白",
      "杜甫",
      "白居易",
      "王维"
    ],
    "answer": "李白",
    "correctMessage": "好样的！"
  },
  {
    "id": 1227,
    "grade": "1A",
    "unit": "语文园地六",
    "subject": "阅读理解",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"床前明月光\"的下一句是？",
    "options": [
      "疑是地上霜",
      "低头思故乡",
      "举头望明月",
      "月是故乡明"
    ],
    "answer": "疑是地上霜",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1228,
    "grade": "1A",
    "unit": "语文园地六",
    "subject": "阅读理解",
    "knowledge": "古诗背诵",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "床前___月光，疑是地上霜。",
    "answer": [
      "明"
    ],
    "correctMessage": "真棒！",
    "options": [
      "明",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1229,
    "grade": "1A",
    "unit": "语文园地六",
    "subject": "阅读理解",
    "knowledge": "古诗背诵",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "举___望明月，低头思故乡。",
    "answer": [
      "头"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "头",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1230,
    "grade": "1A",
    "unit": "语文园地六",
    "subject": "课文阅读",
    "knowledge": "古诗背诵",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把《静夜思》的诗句连起来。",
    "answer": [
      [
        "床前明月光",
        "疑是地上霜"
      ],
      [
        "举头望明月",
        "低头思故乡"
      ]
    ],
    "correctMessage": "你真聪明！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1231,
    "grade": "1A",
    "unit": "语文园地七",
    "subject": "课文阅读",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《悯农》中\"谁知盘中餐\"的下一句是？",
    "options": [
      "粒粒皆辛苦",
      "汗滴禾下土",
      "春种一粒粟",
      "秋收万颗子"
    ],
    "answer": "粒粒皆辛苦",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1232,
    "grade": "1A",
    "unit": "语文园地七",
    "subject": "阅读理解",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"锄禾日当午\"的下一句是？",
    "options": [
      "汗滴禾下土",
      "粒粒皆辛苦",
      "春种一粒粟",
      "秋收万颗子"
    ],
    "answer": "汗滴禾下土",
    "correctMessage": "真棒！"
  },
  {
    "id": 1233,
    "grade": "1A",
    "unit": "语文园地七",
    "subject": "阅读理解",
    "knowledge": "古诗背诵",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "\"汗滴禾___土\"，粒粒皆辛苦。",
    "answer": [
      "下"
    ],
    "correctMessage": "好样的！",
    "options": [
      "下",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1234,
    "grade": "1A",
    "unit": "语文园地七",
    "subject": "课文阅读",
    "knowledge": "古诗背诵",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把《悯农》描写的劳动场景连起来。",
    "answer": [
      [
        "锄禾",
        "锄草"
      ],
      [
        "日当午",
        "中午"
      ],
      [
        "汗滴",
        "汗水滴落"
      ],
      [
        "禾下土",
        "禾苗下的泥土"
      ]
    ],
    "correctMessage": "你真聪明！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1235,
    "grade": "1A",
    "unit": "语文园地七",
    "subject": "课文阅读",
    "knowledge": "古诗背诵",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把《悯农》的句子连起来。",
    "answer": [
      [
        "锄禾日当午",
        "汗滴禾下土"
      ],
      [
        "谁知盘中餐",
        "粒粒皆辛苦"
      ]
    ],
    "correctMessage": "语文小达人！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1236,
    "grade": "1A",
    "unit": "语文园地八",
    "subject": "阅读理解",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《咏鹅》中\"鹅鹅鹅\"的下一句是？",
    "options": [
      "曲项向天歌",
      "白毛浮绿水",
      "红掌拨清波",
      "低头思故乡"
    ],
    "answer": "曲项向天歌",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1237,
    "grade": "1A",
    "unit": "语文园地八",
    "subject": "阅读理解",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《咏鹅》的作者是唐代的谁？",
    "options": [
      "李白",
      "杜甫",
      "骆宾王",
      "白居易"
    ],
    "answer": "骆宾王",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1238,
    "grade": "1A",
    "unit": "语文园地八",
    "subject": "阅读理解",
    "knowledge": "古诗背诵",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___毛浮绿水，红掌拨清波。",
    "answer": [
      "白"
    ],
    "correctMessage": "好样的！",
    "options": [
      "白",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1239,
    "grade": "1A",
    "unit": "语文园地八",
    "subject": "阅读理解",
    "knowledge": "古诗背诵",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "鹅__鹅__鹅__曲项向天歌__",
    "answer": [
      "，",
      "，",
      "，",
      "。"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1240,
    "grade": "1A",
    "unit": "语文园地八",
    "subject": "阅读理解",
    "knowledge": "古诗背诵",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把《咏鹅》的诗句连起来。",
    "answer": [
      [
        "白毛浮绿水",
        "红掌拨清波"
      ],
      [
        "鹅鹅鹅",
        "曲项向天歌"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1241,
    "grade": "1A",
    "unit": "专项复习",
    "subject": "拼音",
    "knowledge": "整体认读",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "下面哪个不是整体认读音节？",
    "options": [
      "zhi",
      "ci",
      "si",
      "bo"
    ],
    "answer": "bo",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1242,
    "grade": "1A",
    "unit": "专项复习",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "汉语拼音中共有多少个声母？",
    "options": [
      "21",
      "23",
      "24",
      "26"
    ],
    "answer": "23",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1243,
    "grade": "1A",
    "unit": "专项复习",
    "subject": "拼音",
    "knowledge": "韵母",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "下面哪个韵母不能和声母 j 拼读？",
    "options": [
      "i",
      "ü",
      "a",
      "u"
    ],
    "answer": "u",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1244,
    "grade": "1A",
    "unit": "专项复习",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "哪篇课文告诉我们要多动脑筋？",
    "options": [
      "影子",
      "乌鸦喝水",
      "比尾巴",
      "青蛙写诗"
    ],
    "answer": "乌鸦喝水",
    "correctMessage": "好样的！"
  },
  {
    "id": 1245,
    "grade": "1A",
    "unit": "专项复习",
    "subject": "拼音",
    "knowledge": "声母",
    "type": "drag_punctuation",
    "difficulty": "hard",
    "score": 30,
    "question": "声母23__韵母24__整体认读16__",
    "answer": [
      "，",
      "，",
      "，",
      "。"
    ],
    "correctMessage": "好样的！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1246,
    "grade": "1A",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "课外阅读",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《小猪唏哩呼噜》中，小猪的名字怎么来的？",
    "options": [
      "因为爱睡觉",
      "因为吃饭唏哩呼噜响",
      "因为跑得快",
      "因为声音大"
    ],
    "answer": "因为吃饭唏哩呼噜响",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1247,
    "grade": "1A",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "课外阅读",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"没头脑\"是一个怎样的人？",
    "options": [
      "真的没头脑",
      "总是丢三落四的人",
      "不爱说话的人",
      "跑得慢的人"
    ],
    "answer": "总是丢三落四的人",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1248,
    "grade": "1A",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "课外阅读",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《小猪唏哩呼噜》的作者是谁？",
    "options": [
      "郑渊洁",
      "孙幼军",
      "曹文轩",
      "杨红樱"
    ],
    "answer": "孙幼军",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1249,
    "grade": "1A",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "课外阅读",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "《没头脑和不高兴》告诉我们什么道理？",
    "options": [
      "要多吃水果",
      "从小养成好习惯很重要",
      "要多睡觉",
      "要多运动"
    ],
    "answer": "从小养成好习惯很重要",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1250,
    "grade": "1A",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "课外阅读",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"没头脑\"真的没有头脑。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1251,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "四季词语",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「春风」下面两个字组成什么词？",
    "options": [
      "春雪",
      "春雨",
      "春风",
      "春花"
    ],
    "answer": "春风",
    "correctMessage": "真棒！"
  },
  {
    "id": 1252,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "四季词语",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把季节和现象连起来：",
    "answer": [
      [
        "秋天",
        "秋霜"
      ],
      [
        "冬天",
        "冬雪"
      ],
      [
        "春天",
        "春风"
      ],
      [
        "夏天",
        "夏雨"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1253,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "四季词语",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "春天来了，___开了，___绿了。",
    "answer": [
      "花",
      "草"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "花",
      "草",
      "化",
      "华",
      "茶",
      "药"
    ]
  },
  {
    "id": 1254,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "四季词语",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把季节和对应的词连起来：",
    "answer": [
      [
        "春天",
        "春暖"
      ],
      [
        "夏天",
        "夏热"
      ],
      [
        "秋天",
        "秋凉"
      ],
      [
        "冬天",
        "冬雪"
      ]
    ],
    "correctMessage": "好样的！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1255,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "四季词语",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把季节和特点连起来：",
    "answer": [
      [
        "春天",
        "万物复苏"
      ],
      [
        "夏天",
        "烈日炎炎"
      ],
      [
        "秋天",
        "果实累累"
      ],
      [
        "冬天",
        "雪花飘飘"
      ]
    ],
    "correctMessage": "语文小达人！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1256,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "姓氏文化",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个是中国常见的姓氏？",
    "options": [
      "李",
      "春",
      "花",
      "草"
    ],
    "answer": "李",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1257,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "姓氏文化",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "你___什么？我姓___。",
    "answer": [
      "姓",
      "李"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "姓",
      "李",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1258,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "姓氏文化",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把描述和姓氏连起来：",
    "answer": [
      [
        "木子",
        "李"
      ],
      [
        "弓长",
        "张"
      ],
      [
        "古月",
        "胡"
      ],
      [
        "口天",
        "吴"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1259,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "姓氏文化",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「木子」组成哪个姓？",
    "options": [
      "王",
      "李",
      "张",
      "刘"
    ],
    "answer": "李",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1260,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "姓氏文化",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把姓氏和拆字连起来：",
    "answer": [
      [
        "李",
        "木子"
      ],
      [
        "张",
        "弓长"
      ],
      [
        "胡",
        "古月"
      ],
      [
        "吴",
        "口天"
      ]
    ],
    "correctMessage": "回答正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1261,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "形声字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「请」字和什么有关？",
    "options": [
      "水",
      "火",
      "说话",
      "树木"
    ],
    "answer": "说话",
    "correctMessage": "真棒！"
  },
  {
    "id": 1262,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "形声字",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "「青」字加上不同的偏旁可以组成不同的字。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1263,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "形声字",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "河水___，天气___，___你帮我。",
    "answer": [
      "清",
      "晴",
      "请"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "清",
      "晴",
      "睛",
      "请",
      "情",
      "精"
    ]
  },
  {
    "id": 1264,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "形声字",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把字和偏旁连起来：",
    "answer": [
      [
        "清",
        "氵"
      ],
      [
        "晴",
        "日"
      ],
      [
        "睛",
        "目"
      ],
      [
        "请",
        "讠"
      ]
    ],
    "correctMessage": "继续保持！",
    "pairs": [
      {
        "left": "江",
        "right": "氵"
      },
      {
        "left": "花",
        "right": "艹"
      },
      {
        "left": "打",
        "right": "扌"
      }
    ]
  },
  {
    "id": 1265,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "形声字",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把青字家族和意思连起来：",
    "answer": [
      [
        "清",
        "河水清"
      ],
      [
        "晴",
        "天气晴"
      ],
      [
        "睛",
        "大眼睛"
      ],
      [
        "请",
        "请坐下"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1266,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "字谜",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「一口吃掉牛尾巴」打一字？",
    "options": [
      "生",
      "告",
      "先",
      "失"
    ],
    "answer": "告",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1267,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "字谜",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "左边___右边___左右相遇起___。",
    "answer": [
      "绿",
      "红",
      "凉风"
    ],
    "correctMessage": "真棒！",
    "options": [
      "绿",
      "红",
      "凉风",
      "天",
      "地",
      "人"
    ]
  },
  {
    "id": 1268,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "字谜",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "「言来互相尊重」说的是「请」字。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1269,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "字谜",
    "type": "match",
    "difficulty": "hard",
    "score": 30,
    "question": "把字谜和答案连起来：",
    "answer": [
      [
        "有水养鱼虾",
        "也"
      ],
      [
        "有土种庄稼",
        "地"
      ],
      [
        "有人不是你我",
        "他"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1271,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "笔画笔顺",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「风」的第二笔是什么？",
    "options": [
      "横",
      "撇",
      "横折弯钩",
      "点"
    ],
    "answer": "横折弯钩",
    "correctMessage": "真棒！"
  },
  {
    "id": 1273,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "笔画笔顺",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___对雨，___对风，___对长空。",
    "answer": [
      "雪",
      "花",
      "山"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "雪",
      "花",
      "山",
      "天",
      "地",
      "人"
    ]
  },
  {
    "id": 1274,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "笔画笔顺",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按正确笔顺排列「飞」字：",
    "answer": [
      "横折弯钩",
      "撇",
      "点"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "横折弯钩",
      "撇",
      "点"
    ]
  },
  {
    "id": 1275,
    "grade": "1B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个字和「入」最像？",
    "options": [
      "人",
      "八",
      "大",
      "天"
    ],
    "answer": "人",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1276,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《吃水不忘挖井人》中，谁带领大家挖井？",
    "options": [
      "爸爸",
      "毛主席",
      "老师",
      "村长"
    ],
    "answer": "毛主席",
    "correctMessage": "真棒！"
  },
  {
    "id": 1277,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《吃水不忘挖井人》告诉我们要懂得感恩。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "好样的！"
  },
  {
    "id": 1278,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "吃水___挖井人，时刻___毛主席。",
    "answer": [
      "不忘",
      "想念"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "不忘",
      "想念",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1279,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《我多想去看看》中，孩子想去看什么？",
    "options": [
      "大海",
      "天安门",
      "高山",
      "森林"
    ],
    "answer": "天安门",
    "correctMessage": "真棒！"
  },
  {
    "id": 1280,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把词语和对应的描述连起来：",
    "answer": [
      [
        "遥远",
        "很远很远"
      ],
      [
        "雄伟",
        "壮丽高大"
      ],
      [
        "壮观",
        "景象宏大"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1281,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "北京是我国的首都。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1282,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "我多想去看看，看看___的天安门。",
    "answer": [
      "雄伟"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "雄伟",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1283,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「井」字共有几画？",
    "options": [
      "5",
      "6",
      "4",
      "7"
    ],
    "answer": "4",
    "correctMessage": "好样的！"
  },
  {
    "id": 1284,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按正确笔顺排列「水」字：",
    "answer": [
      "竖钩",
      "横撇",
      "撇",
      "捺"
    ],
    "correctMessage": "语文小达人！",
    "options": [
      "竖钩",
      "横撇",
      "撇",
      "捺"
    ]
  },
  {
    "id": 1285,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把四个太阳和对应的季节连起来：",
    "answer": [
      [
        "绿绿的太阳",
        "夏天"
      ],
      [
        "金黄的太阳",
        "秋天"
      ],
      [
        "红红的太阳",
        "冬天"
      ],
      [
        "彩色的太阳",
        "春天"
      ]
    ],
    "correctMessage": "好样的！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1286,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "我画了个___的太阳，送给___天。",
    "answer": [
      "绿绿",
      "夏"
    ],
    "correctMessage": "真棒！",
    "options": [
      "绿绿",
      "夏",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1287,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把四个太阳和季节连起来：",
    "answer": [
      [
        "绿绿的",
        "夏天"
      ],
      [
        "金黄的",
        "秋天"
      ],
      [
        "红红的",
        "冬天"
      ],
      [
        "彩色的",
        "春天"
      ]
    ],
    "correctMessage": "加油加油！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1289,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按正确笔顺排列「阳」字：",
    "answer": [
      "横撇弯钩",
      "竖",
      "竖",
      "横折",
      "横",
      "横"
    ],
    "correctMessage": "你太厉害啦！",
    "options": [
      "横撇弯钩",
      "竖",
      "竖",
      "横折",
      "横",
      "横"
    ]
  },
  {
    "id": 1290,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___球、___包、___话",
    "answer": [
      "足",
      "面",
      "电"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "足",
      "面",
      "电",
      "天",
      "地",
      "人"
    ]
  },
  {
    "id": 1291,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《吃水不忘挖井人》中的井在什么地方？",
    "options": [
      "北京",
      "瑞金",
      "上海",
      "延安"
    ],
    "answer": "瑞金",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1292,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "连接相关的事物：",
    "answer": [
      [
        "天安门",
        "北京"
      ],
      [
        "升旗仪式",
        "天安门"
      ],
      [
        "首都",
        "北京(2)"
      ]
    ],
    "correctMessage": "语文小达人！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1293,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "北京真美啊__",
    "answer": [
      "！"
    ],
    "correctMessage": "继续保持！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1294,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按正确笔顺排列「为」字：",
    "answer": [
      "点",
      "撇",
      "横折钩",
      "点"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "点",
      "撇",
      "横折钩",
      "点"
    ]
  },
  {
    "id": 1295,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "秋天画金黄的太阳是因为什么？",
    "options": [
      "秋天很冷",
      "秋天是丰收的季节",
      "秋天叶子黄了",
      "秋天太阳变小了"
    ],
    "answer": "秋天是丰收的季节",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1296,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「广」加一笔变成什么字？",
    "options": [
      "厂",
      "床",
      "庄",
      "庆"
    ],
    "answer": "庄",
    "correctMessage": "真棒！"
  },
  {
    "id": 1297,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "多音字",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "我___妈妈去___场。",
    "answer": [
      "和",
      "广"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "和",
      "广",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1298,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "沿着弯弯小路就能走出大山。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1299,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "量词",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把量词和事物连起来：",
    "answer": [
      [
        "一口",
        "井"
      ],
      [
        "一座",
        "天安门"
      ],
      [
        "一条",
        "小路"
      ],
      [
        "一个",
        "太阳"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1300,
    "grade": "1B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪篇课文告诉我们要帮助别人？",
    "options": [
      "《四个太阳》",
      "《吃水不忘挖井人》",
      "《春夏秋冬》",
      "《猜字谜》"
    ],
    "answer": "《吃水不忘挖井人》",
    "correctMessage": "好样的！"
  },
  {
    "id": 1301,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《树和喜鹊》中，树和喜鹊一开始是怎样的？",
    "options": [
      "很快乐",
      "很孤单",
      "很热闹",
      "很生气"
    ],
    "answer": "很孤单",
    "correctMessage": "真棒！"
  },
  {
    "id": 1302,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "后来树和喜鹊变多了，它们很快乐。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "真棒！"
  },
  {
    "id": 1303,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "树很___，喜鹊也很___。",
    "answer": [
      "孤单",
      "孤单"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "孤单",
      "孤单",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1304,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把课文和道理连起来：",
    "answer": [
      [
        "《树和喜鹊》",
        "有朋友才快乐"
      ],
      [
        "《文具的家》",
        "爱惜文具"
      ],
      [
        "《一分钟》",
        "珍惜时间"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1305,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "反义词",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把反义词连起来：",
    "answer": [
      [
        "孤单",
        "快乐"
      ],
      [
        "安静",
        "热闹"
      ],
      [
        "从前",
        "后来"
      ]
    ],
    "correctMessage": "继续保持！",
    "pairs": [
      {
        "left": "大",
        "right": "小"
      },
      {
        "left": "多",
        "right": "少"
      },
      {
        "left": "上",
        "right": "下"
      }
    ]
  },
  {
    "id": 1306,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《荷叶圆圆》中，荷叶是什么形状的？",
    "options": [
      "方方的",
      "圆圆的",
      "长长的",
      "尖尖的"
    ],
    "answer": "圆圆的",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1307,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "荷叶___的，___的。",
    "answer": [
      "圆圆",
      "绿绿"
    ],
    "correctMessage": "你太厉害啦！",
    "options": [
      "圆圆",
      "绿绿",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1308,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《荷叶圆圆》中，小水珠把荷叶当作摇篮。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "真棒！"
  },
  {
    "id": 1309,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "小动物们把荷叶当成了什么？",
    "answer": [
      [
        "小水珠",
        "摇篮"
      ],
      [
        "小蜻蜓",
        "停机坪"
      ],
      [
        "小青蛙",
        "歌台"
      ],
      [
        "小鱼儿",
        "凉伞"
      ]
    ],
    "correctMessage": "语文小达人！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1311,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《要下雨了》中，燕子为什么飞得很低？",
    "options": [
      "太累了",
      "虫子飞得低",
      "翅膀湿了",
      "在练习飞行"
    ],
    "answer": "虫子飞得低",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1312,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "要下雨了___低飞___游到水面。",
    "answer": [
      "燕子",
      "小鱼"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "燕子",
      "小鱼",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1313,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "连一连自然现象：",
    "answer": [
      [
        "燕子低飞",
        "快要下雨"
      ],
      [
        "小鱼出水",
        "天要下雨"
      ],
      [
        "蚂蚁搬家",
        "即将下雨"
      ],
      [
        "彩虹",
        "雨停了"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1314,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按正确笔顺排列「雨」字：",
    "answer": [
      "横",
      "竖",
      "横折钩",
      "竖",
      "点",
      "点",
      "点",
      "点"
    ],
    "correctMessage": "语文小达人！",
    "options": [
      "横",
      "竖",
      "横折钩",
      "竖",
      "点",
      "点",
      "点",
      "点"
    ]
  },
  {
    "id": 1315,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "hard",
    "score": 30,
    "question": "哪些现象预示要下雨？连一连：",
    "answer": [
      [
        "燕子低飞",
        "预示有雨"
      ],
      [
        "蚂蚁搬家",
        "雨前征兆"
      ],
      [
        "小鱼出水",
        "天将下雨"
      ],
      [
        "蝴蝶飞舞",
        "不预示"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1316,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按正确笔顺排列「直」字：",
    "answer": [
      "横",
      "竖",
      "竖",
      "横折",
      "横",
      "横",
      "横",
      "横"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "横",
      "竖",
      "竖",
      "横折",
      "横",
      "横",
      "横",
      "横"
    ]
  },
  {
    "id": 1317,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "蚂蚁忙着___家，___子低飞。",
    "answer": [
      "搬",
      "燕"
    ],
    "correctMessage": "你太厉害啦！",
    "options": [
      "搬",
      "燕",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1318,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《要下雨了》中小白兔最后相信要下雨了。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1319,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "燕子__你为什么飞得这么低呀__",
    "answer": [
      "，",
      "？"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1320,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把偏旁和字连起来：",
    "answer": [
      [
        "口",
        "吗"
      ],
      [
        "虫",
        "蚂"
      ],
      [
        "氵",
        "河"
      ],
      [
        "木",
        "林"
      ]
    ],
    "correctMessage": "回答正确！",
    "pairs": [
      {
        "left": "江",
        "right": "氵"
      },
      {
        "left": "花",
        "right": "艹"
      },
      {
        "left": "打",
        "right": "扌"
      }
    ]
  },
  {
    "id": 1321,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按课文顺序排列《树和喜鹊》中的变化：",
    "answer": [
      "只有一棵树",
      "只有一只喜鹊",
      "种了很多树",
      "来了很多喜鹊"
    ],
    "correctMessage": "真棒！",
    "options": [
      "只有一棵树",
      "只有一只喜鹊",
      "种了很多树",
      "来了很多喜鹊"
    ]
  },
  {
    "id": 1322,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「腰」字是什么偏旁？",
    "options": [
      "月",
      "女",
      "要",
      "西"
    ],
    "answer": "月",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1323,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "小水珠___在荷叶上，___眼睛。",
    "answer": [
      "躺",
      "眨着"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "躺",
      "眨着",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1324,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "量词",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个量词使用正确？",
    "options": [
      "一棵喜鹊",
      "一只树",
      "一朵水珠",
      "一片荷叶"
    ],
    "answer": "一片荷叶",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1325,
    "grade": "1B",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "下雨前空气会很干燥。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "好样的！"
  },
  {
    "id": 1326,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「床前明月光」的下一句是什么？",
    "options": [
      "低头思故乡",
      "疑是地上霜",
      "举头望明月",
      "月是故乡明"
    ],
    "answer": "疑是地上霜",
    "correctMessage": "真棒！"
  },
  {
    "id": 1327,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "床前___光，疑是___霜。",
    "answer": [
      "明月",
      "地上"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "明月",
      "地上",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1328,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《静夜思》表达了诗人思念家乡的感情。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1329,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把古诗和作者连起来：",
    "answer": [
      [
        "《静夜思》",
        "李白"
      ],
      [
        "《春晓》",
        "孟浩然"
      ],
      [
        "《池上》",
        "白居易"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "李白",
        "right": "《静夜思》"
      },
      {
        "left": "孟浩然",
        "right": "《春晓》"
      },
      {
        "left": "骆宾王",
        "right": "《咏鹅》"
      }
    ]
  },
  {
    "id": 1330,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《夜色》中，我从前胆子很___？",
    "options": [
      "大",
      "小",
      "多",
      "少"
    ],
    "answer": "小",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1331,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "我从前胆子___天黑不敢往外___。",
    "answer": [
      "很小",
      "瞧"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "很小",
      "瞧",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1332,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "爸爸晚上拉我去散步后我不怕黑了。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1333,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按正确笔顺排列「色」字：",
    "answer": [
      "撇",
      "横撇",
      "横折",
      "竖",
      "横",
      "竖弯钩"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "撇",
      "横撇",
      "横折",
      "竖",
      "横",
      "竖弯钩"
    ]
  },
  {
    "id": 1334,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把《夜色》中的变化连起来：",
    "answer": [
      [
        "从前",
        "胆子很小"
      ],
      [
        "后来",
        "不再害怕"
      ],
      [
        "爸爸",
        "拉我散步"
      ],
      [
        "夜晚",
        "花草微笑"
      ]
    ],
    "correctMessage": "回答正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1335,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《端午粽》中，外婆包的粽子用什么叶子？",
    "options": [
      "荷叶",
      "竹叶",
      "箬竹叶",
      "芭蕉叶"
    ],
    "answer": "箬竹叶",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1336,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "粽子用___箬竹叶包的，裹着___糯米。",
    "answer": [
      "青青",
      "白白"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "青青",
      "白白",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1337,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "连一连传统节日：",
    "answer": [
      [
        "端午美食",
        "粽子"
      ],
      [
        "端午活动",
        "赛龙舟"
      ],
      [
        "中秋节",
        "月饼"
      ],
      [
        "春节",
        "贴春联"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "春节",
        "right": "贴春联"
      },
      {
        "left": "端午",
        "right": "赛龙舟"
      },
      {
        "left": "中秋",
        "right": "吃月饼"
      }
    ]
  },
  {
    "id": 1338,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "识字写字",
    "knowledge": "传统文化",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "端午节除了吃粽子，还有什么习俗？",
    "options": [
      "贴春联",
      "赛龙舟",
      "赏月",
      "登高"
    ],
    "answer": "赛龙舟",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1339,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《彩虹》中，彩虹有几种颜色？",
    "options": [
      "五种",
      "六种",
      "七种",
      "八种"
    ],
    "answer": "七种",
    "correctMessage": "真棒！"
  },
  {
    "id": 1340,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "雨停了，___上有一座___的桥。",
    "answer": [
      "天",
      "美丽"
    ],
    "correctMessage": "好样的！",
    "options": [
      "天",
      "美丽",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1341,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "彩虹真美啊__",
    "answer": [
      "！"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1344,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按顺序排列《静夜思》前两句：",
    "answer": [
      "床前明月光",
      "疑是地上霜",
      "举头望明月",
      "低头思故乡"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "床前明月光",
      "疑是地上霜",
      "举头望明月",
      "低头思故乡"
    ]
  },
  {
    "id": 1345,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "《端午粽》表达了怎样的感情？",
    "options": [
      "外婆对外孙的爱",
      "粽子的美味",
      "端午节的由来",
      "包粽子的方法"
    ],
    "answer": "外婆对外孙的爱",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1346,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把形近字和词语连起来：",
    "answer": [
      [
        "午",
        "中午"
      ],
      [
        "牛",
        "水牛"
      ],
      [
        "干",
        "干活"
      ],
      [
        "千",
        "千万"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1347,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___节到，吃___子。",
    "answer": [
      "端午",
      "粽"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "端午",
      "粽",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1348,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "《彩虹》中的小女孩想把秋千挂在彩虹上。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1349,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "识字写字",
    "knowledge": "量词",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按正确笔顺排列「道」字：",
    "answer": [
      "点",
      "撇",
      "横",
      "撇",
      "竖",
      "横折",
      "横",
      "横",
      "横",
      "点",
      "横折折撇",
      "捺"
    ],
    "correctMessage": "继续保持！",
    "options": [
      "点",
      "撇",
      "横",
      "撇",
      "竖",
      "横折",
      "横",
      "横",
      "横",
      "点",
      "横折折撇",
      "捺"
    ]
  },
  {
    "id": 1350,
    "grade": "1B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把课文和主题连起来：",
    "answer": [
      [
        "《静夜思》",
        "思念家乡"
      ],
      [
        "《夜色》",
        "克服恐惧"
      ],
      [
        "《端午粽》",
        "亲情与传统"
      ],
      [
        "《彩虹》",
        "美好的想象"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1351,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "儿歌识字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《动物儿歌》中，蜻蜓在做什么？",
    "options": [
      "采蜜",
      "展翅飞",
      "结网忙",
      "捉迷藏"
    ],
    "answer": "展翅飞",
    "correctMessage": "真棒！"
  },
  {
    "id": 1352,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "儿歌识字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "蜻蜓半空___翅飞，蝴蝶花间___迷藏。",
    "answer": [
      "展",
      "捉"
    ],
    "correctMessage": "你太厉害啦！",
    "options": [
      "展",
      "捉",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1353,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "儿歌识字",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"蚯蚓土里造宫殿\"指蚯蚓钻的洞。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1354,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "儿歌识字",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把动物和它做的事情连起来：",
    "answer": [
      [
        "蜻蜓",
        "展翅飞"
      ],
      [
        "蝴蝶",
        "捉迷藏"
      ],
      [
        "蚯蚓",
        "造宫殿"
      ],
      [
        "蚂蚁",
        "运食粮"
      ],
      [
        "蝌蚪",
        "游得欢"
      ],
      [
        "蜘蛛",
        "结网忙"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1355,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按正确笔顺排列「蜻」字：",
    "answer": [
      "竖",
      "横折",
      "横",
      "竖",
      "横",
      "点",
      "横",
      "横",
      "竖",
      "横",
      "竖",
      "横折钩",
      "横",
      "横"
    ],
    "correctMessage": "真棒！",
    "options": [
      "竖",
      "横折",
      "横",
      "竖",
      "横",
      "点",
      "横",
      "横",
      "竖",
      "横",
      "竖",
      "横折钩",
      "横",
      "横"
    ]
  },
  {
    "id": 1356,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "对对子",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《古对今》中，「古」对什么？",
    "options": [
      "明",
      "今",
      "来",
      "去"
    ],
    "answer": "今",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1357,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "对对子",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "古对___，圆对___，严寒对___。",
    "answer": [
      "今",
      "方",
      "酷暑"
    ],
    "correctMessage": "你太厉害啦！",
    "options": [
      "今",
      "方",
      "酷暑",
      "天",
      "地",
      "人"
    ]
  },
  {
    "id": 1358,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "对对子",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "「和风对细雨」是正确的对子。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1359,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "对对子",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把对子连起来：",
    "answer": [
      [
        "古",
        "今"
      ],
      [
        "圆",
        "方"
      ],
      [
        "严寒",
        "酷暑"
      ],
      [
        "春暖",
        "秋凉"
      ]
    ],
    "correctMessage": "回答正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1360,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「朝霞」的「霞」是什么偏旁？",
    "options": [
      "雨",
      "日",
      "月",
      "云"
    ],
    "answer": "雨",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1361,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "体育活动",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《操场上》中，下面哪项不是体育活动？",
    "options": [
      "打球",
      "拔河",
      "拍皮球",
      "写作业"
    ],
    "answer": "写作业",
    "correctMessage": "真棒！"
  },
  {
    "id": 1362,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "体育活动",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "操场上，真热闹，___绳___毽子。",
    "answer": [
      "跳",
      "踢"
    ],
    "correctMessage": "真棒！",
    "options": [
      "跳",
      "踢",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1363,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按正确笔顺排列「足」字：",
    "answer": [
      "竖",
      "横折",
      "横",
      "竖",
      "横",
      "撇",
      "捺"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "竖",
      "横折",
      "横",
      "竖",
      "横",
      "撇",
      "捺"
    ]
  },
  {
    "id": 1364,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "体育活动",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "「拔河」的「拔」是提手旁。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1365,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把运动项目和对应的偏旁连起来：",
    "answer": [
      [
        "打球",
        "扌"
      ],
      [
        "跑步",
        "足"
      ],
      [
        "跳绳",
        "纟"
      ],
      [
        "踢球",
        "足(2)"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "江",
        "right": "氵"
      },
      {
        "left": "花",
        "right": "艹"
      },
      {
        "left": "打",
        "right": "扌"
      }
    ]
  },
  {
    "id": 1366,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "传统文化",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《人之初》选自哪本书？",
    "options": [
      "《三字经》",
      "《弟子规》",
      "《千字文》",
      "《百家姓》"
    ],
    "answer": "《三字经》",
    "correctMessage": "真棒！"
  },
  {
    "id": 1367,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "传统文化",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "人之初，性本___。性相近，___相远。",
    "answer": [
      "善",
      "习"
    ],
    "correctMessage": "真棒！",
    "options": [
      "善",
      "习",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1368,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "传统文化",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "\"苟不教性乃迁\"指不教育本性会变。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1369,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "传统文化",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "「子不学，非所宜」的下一句是什么？",
    "options": [
      "幼不学，老何为",
      "人不学，不知义",
      "教之道，贵以专",
      "玉不琢，不成器"
    ],
    "answer": "幼不学，老何为",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1370,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "你最喜欢什么运动呢__",
    "answer": [
      "？"
    ],
    "correctMessage": "语文小达人！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1371,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "把笔画数和字连起来：",
    "answer": [
      [
        "7画",
        "运"
      ],
      [
        "8画",
        "足"
      ],
      [
        "6画",
        "网"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1372,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "对对子",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按课文顺序排列《古对今》：",
    "answer": [
      "古对今",
      "圆对方",
      "严寒对酷暑",
      "春暖对秋凉"
    ],
    "correctMessage": "继续保持！",
    "options": [
      "古对今",
      "圆对方",
      "严寒对酷暑",
      "春暖对秋凉"
    ]
  },
  {
    "id": 1373,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把形近字和区别连起来：",
    "answer": [
      [
        "人",
        "捺不出头"
      ],
      [
        "入",
        "捺出头"
      ],
      [
        "八",
        "分开写"
      ]
    ],
    "correctMessage": "你真聪明！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1374,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "传统文化",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___不琢不成___人不学不知___。",
    "answer": [
      "玉",
      "器",
      "义"
    ],
    "correctMessage": "语文小达人！",
    "options": [
      "玉",
      "器",
      "义",
      "天",
      "地",
      "人"
    ]
  },
  {
    "id": 1375,
    "grade": "1B",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "「网」字是半包围结构。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1376,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「小娃撑小艇」的下一句是什么？",
    "options": [
      "偷采白莲回",
      "浮萍一道开",
      "不解藏踪迹",
      "池上"
    ],
    "answer": "偷采白莲回",
    "correctMessage": "真棒！"
  },
  {
    "id": 1377,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "小娃撑小艇，偷___白莲回。",
    "answer": [
      "采"
    ],
    "correctMessage": "语文小达人！",
    "options": [
      "采",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1378,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《池上》描写了一个小孩偷采白莲的情景。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1380,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___才露尖尖角，早有___立上头。",
    "answer": [
      "小荷",
      "蜻蜓"
    ],
    "correctMessage": "你太厉害啦！",
    "options": [
      "小荷",
      "蜻蜓",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1381,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"泉眼无声惜细流\"的\"惜\"是何意？",
    "options": [
      "可惜",
      "爱惜",
      "珍惜",
      "可惜"
    ],
    "answer": "爱惜",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1382,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《小池》描写的是什么季节？",
    "options": [
      "春天",
      "夏天",
      "秋天",
      "冬天"
    ],
    "answer": "夏天",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1383,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按顺序排列《小池》诗句：",
    "answer": [
      "泉眼无声惜细流",
      "树阴照水爱晴柔",
      "小荷才露尖尖角",
      "早有蜻蜓立上头"
    ],
    "correctMessage": "真棒！",
    "options": [
      "泉眼无声惜细流",
      "树阴照水爱晴柔",
      "小荷才露尖尖角",
      "早有蜻蜓立上头"
    ]
  },
  {
    "id": 1384,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把古诗和对应的诗人连起来：",
    "answer": [
      [
        "《池上》",
        "白居易"
      ],
      [
        "《小池》",
        "杨万里"
      ],
      [
        "《静夜思》",
        "李白"
      ]
    ],
    "correctMessage": "加油加油！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1385,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「荷」字的部首是什么？",
    "options": [
      "亻",
      "氵",
      "艹",
      "木"
    ],
    "answer": "艹",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1386,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___眼无声惜___流。",
    "answer": [
      "泉",
      "细"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "泉",
      "细",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1387,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《池上》中「不解藏踪迹」是什么意思？",
    "options": [
      "不知道隐藏行踪",
      "不了解秘密",
      "不能解决问题",
      "不会游泳"
    ],
    "answer": "不知道隐藏行踪",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1388,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "小荷才露尖尖角__",
    "answer": [
      "。"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1389,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个字和「采」最像？",
    "options": [
      "菜",
      "彩",
      "踩",
      "睬"
    ],
    "answer": "彩",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1390,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《小池》中出现了蜻蜓。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1391,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "多音字",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "「不解藏踪迹」中「藏」的读音是什么？",
    "options": [
      "zàng",
      "cáng",
      "cháng",
      "zhàng"
    ],
    "answer": "cáng",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1392,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按正确笔顺排列「尖」字：",
    "answer": [
      "竖",
      "点",
      "撇",
      "横",
      "撇",
      "捺"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "竖",
      "点",
      "撇",
      "横",
      "撇",
      "捺"
    ]
  },
  {
    "id": 1393,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___照水爱___柔。",
    "answer": [
      "树阴",
      "晴"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "树阴",
      "晴",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1394,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "同音字",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把同音字和词连起来：",
    "answer": [
      [
        "和",
        "和平"
      ],
      [
        "河",
        "小河"
      ],
      [
        "荷",
        "荷花"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1395,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《池上》中的小孩很会隐藏自己的行踪。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1396,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "笔画笔顺",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "泉眼无声惜细流__树阴照水爱晴柔__",
    "answer": [
      "，",
      "。"
    ],
    "correctMessage": "真棒！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1397,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "下面哪首不是描写夏天的古诗？",
    "options": [
      "《池上》",
      "《小池》",
      "《静夜思》",
      "以上都是"
    ],
    "answer": "《静夜思》",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1398,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___露尖尖角，___浮萍开。",
    "answer": [
      "小荷",
      "一道"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "小荷",
      "一道",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1399,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「蜓」字是什么偏旁？",
    "options": [
      "虫",
      "廷",
      "壬",
      "干"
    ],
    "answer": "虫",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1400,
    "grade": "1B",
    "unit": "第六单元",
    "subject": "古诗文",
    "knowledge": "古诗比较",
    "type": "match",
    "difficulty": "hard",
    "score": 30,
    "question": "把诗句和描写的景物连起来：",
    "answer": [
      [
        "小荷才露尖尖角",
        "初夏"
      ],
      [
        "小娃撑小艇",
        "池塘"
      ],
      [
        "泉眼无声惜细流",
        "泉水"
      ],
      [
        "树阴照水爱晴柔",
        "树影"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1401,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《文具的家》中，贝贝总是丢什么？",
    "options": [
      "书包",
      "铅笔",
      "橡皮",
      "玩具"
    ],
    "answer": "铅笔",
    "correctMessage": "真棒！"
  },
  {
    "id": 1402,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___是文具的家，每天把它们___好。",
    "answer": [
      "文具盒",
      "放"
    ],
    "correctMessage": "语文小达人！",
    "options": [
      "文具盒",
      "放",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1403,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《文具的家》告诉我们要整理文具。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1404,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "元元多睡一分钟，结果怎样？",
    "options": [
      "很早就到了",
      "迟到了二十分钟",
      "正好赶上",
      "不用上学"
    ],
    "answer": "迟到了二十分钟",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1405,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "元元多睡一___却___了二十分钟。",
    "answer": [
      "分钟",
      "迟到"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "分钟",
      "迟到",
      "个",
      "只",
      "条",
      "头"
    ]
  },
  {
    "id": 1406,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《一分钟》告诉我们不能浪费时间。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1407,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按正确笔顺排列「钟」字：",
    "answer": [
      "撇",
      "横",
      "横",
      "横",
      "竖提",
      "竖",
      "横折",
      "竖",
      "点"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "撇",
      "横",
      "横",
      "横",
      "竖提",
      "竖",
      "横折",
      "竖",
      "点"
    ]
  },
  {
    "id": 1408,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「松下问童子」的下一句是什么？",
    "options": [
      "言师采药去",
      "云深不知处",
      "只在此山中",
      "花落知多少"
    ],
    "answer": "言师采药去",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1409,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___下问童子，言师___药去。",
    "answer": [
      "松",
      "采"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "松",
      "采",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1411,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《寻隐者不遇》中诗人找到了隐者。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1412,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按顺序排列《寻隐者不遇》：",
    "answer": [
      "松下问童子",
      "言师采药去",
      "只在此山中",
      "云深不知处"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "松下问童子",
      "言师采药去",
      "只在此山中",
      "云深不知处"
    ]
  },
  {
    "id": 1413,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "识字写字",
    "knowledge": "时间概念",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "一分钟等于多少秒？",
    "options": [
      "30秒",
      "60秒",
      "100秒",
      "120秒"
    ],
    "answer": "60秒",
    "correctMessage": "好样的！"
  },
  {
    "id": 1415,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "你的文具盒在哪里__",
    "answer": [
      "？"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1416,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "元元迟到的根本原因是什么？",
    "options": [
      "闹钟坏了",
      "路上堵车",
      "不珍惜时间",
      "走得太慢"
    ],
    "answer": "不珍惜时间",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1417,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "识字写字",
    "knowledge": "时间表达",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___点钟了，___该起床了。",
    "answer": [
      "七",
      "元元"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "七",
      "元元",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1418,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个字和「元」最像？",
    "options": [
      "无",
      "天",
      "远",
      "园"
    ],
    "answer": "无",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1419,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "贝贝最后学会了整理自己的文具。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1420,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把古诗和主题连起来：",
    "answer": [
      [
        "《寻隐者不遇》",
        "寻找隐士"
      ],
      [
        "《静夜思》",
        "思念家乡"
      ],
      [
        "《池上》",
        "儿童趣事"
      ],
      [
        "《小池》",
        "夏日风光"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1421,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "识字写字",
    "knowledge": "同音字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个字和「工」读音相同？",
    "options": [
      "公",
      "王",
      "土",
      "干"
    ],
    "answer": "公",
    "correctMessage": "真棒！"
  },
  {
    "id": 1422,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___后的___分钟很重要。",
    "answer": [
      "起床",
      "第一"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "起床",
      "第一",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1423,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "「已」和「己」是同一个字。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1424,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "识字写字",
    "knowledge": "量词",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "一___铅笔",
    "options": [
      "个",
      "支",
      "块",
      "条"
    ],
    "answer": "支",
    "correctMessage": "真棒！"
  },
  {
    "id": 1425,
    "grade": "1B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按课文顺序排列《一分钟》情节：",
    "answer": [
      "多睡一分钟",
      "没赶上绿灯",
      "没赶上公共汽车",
      "走到学校",
      "迟到二十分钟"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "多睡一分钟",
      "没赶上绿灯",
      "没赶上公共汽车",
      "走到学校",
      "迟到二十分钟"
    ]
  },
  {
    "id": 1426,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "狗熊第一次通知少了什么？",
    "options": [
      "时间",
      "地点",
      "参加人",
      "内容"
    ],
    "answer": "时间",
    "correctMessage": "真棒！"
  },
  {
    "id": 1427,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "动物王国要开___，___来通知大家。",
    "answer": [
      "大会",
      "狗熊"
    ],
    "correctMessage": "越来越棒！",
    "options": [
      "大会",
      "狗熊",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1428,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "狗熊一次就把通知说清楚了。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1429,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "狗熊最后把通知说清楚了吗？为什么？",
    "options": [
      "说清楚了，因为包含了时间地点",
      "没说清楚",
      "不知道",
      "通知不重要"
    ],
    "answer": "说清楚了，因为包含了时间地点",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1430,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按顺序排列狗熊通知大家的过程：",
    "answer": [
      "狗熊第一次通知",
      "狗熊第二次通知",
      "狗熊第三次通知",
      "动物们来开会"
    ],
    "correctMessage": "好样的！",
    "options": [
      "狗熊第一次通知",
      "狗熊第二次通知",
      "狗熊第三次通知",
      "动物们来开会"
    ]
  },
  {
    "id": 1431,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "小壁虎为什么要借尾巴？",
    "options": [
      "被咬断了",
      "不好看",
      "太短了",
      "被偷了"
    ],
    "answer": "被咬断了",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1432,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "壁虎___断了向__、__、__借。",
    "answer": [
      "尾巴",
      "小鱼",
      "老牛",
      "燕子"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "尾巴",
      "小鱼",
      "老牛",
      "燕子",
      "天",
      "地"
    ]
  },
  {
    "id": 1433,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "小壁虎最后长出了新尾巴。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1434,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "小壁虎向谁借尾巴？结果怎样？",
    "answer": [
      [
        "小鱼",
        "要用尾巴拨水"
      ],
      [
        "老牛",
        "要用尾巴赶蝇子"
      ],
      [
        "燕子",
        "要用尾巴掌握方向"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1435,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "识字写字",
    "knowledge": "动物知识",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "下面哪种动物的尾巴可以再生？",
    "options": [
      "小鱼",
      "老牛",
      "壁虎",
      "燕子"
    ],
    "answer": "壁虎",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1436,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「春眠不觉晓」的下一句是什么？",
    "options": [
      "处处闻啼鸟",
      "夜来风雨声",
      "花落知多少",
      "春眠不觉晓"
    ],
    "answer": "处处闻啼鸟",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1437,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "春眠不觉晓，处处闻___鸟。",
    "answer": [
      "啼"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "啼",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1438,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《春晓》描写的是春天的早晨。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1439,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按顺序排列《春晓》：",
    "answer": [
      "春眠不觉晓",
      "处处闻啼鸟",
      "夜来风雨声",
      "花落知多少"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "春眠不觉晓",
      "处处闻啼鸟",
      "夜来风雨声",
      "花落知多少"
    ]
  },
  {
    "id": 1440,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《春晓》的作者是谁？",
    "options": [
      "李白",
      "杜甫",
      "孟浩然",
      "白居易"
    ],
    "answer": "孟浩然",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1441,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「李白乘舟将欲行」的下一句是什么？",
    "options": [
      "忽闻岸上踏歌声",
      "桃花潭水深千尺",
      "不及汪伦送我情",
      "轻舟已过万重山"
    ],
    "answer": "忽闻岸上踏歌声",
    "correctMessage": "真棒！"
  },
  {
    "id": 1442,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___潭水深千尺，不及___送我情。",
    "answer": [
      "桃花",
      "汪伦"
    ],
    "correctMessage": "继续保持！",
    "options": [
      "桃花",
      "汪伦",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1443,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《赠汪伦》表达了朋友之间的深厚情谊。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1444,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "桃花潭水深千尺__不及汪伦送我情__",
    "answer": [
      "，",
      "。"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1445,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「头上红冠不用裁」描写的是什么动物？",
    "options": [
      "公鸡",
      "孔雀",
      "凤凰",
      "鸭子"
    ],
    "answer": "公鸡",
    "correctMessage": "真棒！"
  },
  {
    "id": 1446,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___红冠不用裁，满身___走将来。",
    "answer": [
      "头上",
      "雪白"
    ],
    "correctMessage": "真棒！",
    "options": [
      "头上",
      "雪白",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1447,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "《画鸡》是唐寅（唐伯虎）写的。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1448,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "古诗文",
    "knowledge": "古诗比较",
    "type": "match",
    "difficulty": "hard",
    "score": 30,
    "question": "把古诗和名句连起来：",
    "answer": [
      [
        "《春晓》",
        "春眠不觉晓"
      ],
      [
        "《赠汪伦》",
        "桃花潭水深千尺"
      ],
      [
        "《画鸡》",
        "头上红冠不用裁"
      ],
      [
        "《静夜思》",
        "床前明月光"
      ]
    ],
    "correctMessage": "你真聪明！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1449,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "「壁」字共有几画？",
    "options": [
      "15",
      "16",
      "17",
      "18"
    ],
    "answer": "16",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1450,
    "grade": "1B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "小壁虎的尾巴怎么不见了__",
    "answer": [
      "？"
    ],
    "correctMessage": "你太厉害啦！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1451,
    "grade": "1B",
    "unit": "语文园地一",
    "subject": "综合复习",
    "knowledge": "音序查字法",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "音序查字法先查什么？",
    "options": [
      "声母",
      "音节",
      "音序（首字母大写）",
      "部首"
    ],
    "answer": "音序（首字母大写）",
    "correctMessage": "真棒！"
  },
  {
    "id": 1452,
    "grade": "1B",
    "unit": "语文园地一",
    "subject": "综合复习",
    "knowledge": "音序查字法",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "用音序查\"春\"字先查___再查___。",
    "answer": [
      "C",
      "chun"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "C",
      "chun",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1453,
    "grade": "1B",
    "unit": "语文园地一",
    "subject": "综合复习",
    "knowledge": "汉语拼音字母表",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "按顺序排列前六个大写字母：",
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F"
    ]
  },
  {
    "id": 1454,
    "grade": "1B",
    "unit": "语文园地一",
    "subject": "综合复习",
    "knowledge": "音序查字法",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "查字典只能用音序查字法。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1455,
    "grade": "1B",
    "unit": "语文园地一",
    "subject": "综合复习",
    "knowledge": "音序查字法",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "「张」的音序是什么？",
    "options": [
      "ZH",
      "Z",
      "zh",
      "z"
    ],
    "answer": "Z",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1456,
    "grade": "1B",
    "unit": "语文园地二",
    "subject": "综合复习",
    "knowledge": "量词",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "一___书",
    "options": [
      "个",
      "本",
      "张",
      "条"
    ],
    "answer": "本",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1457,
    "grade": "1B",
    "unit": "语文园地二",
    "subject": "综合复习",
    "knowledge": "量词",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "一___牛，一___马，一___鱼。",
    "answer": [
      "头",
      "匹",
      "条"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "头",
      "匹",
      "条",
      "个",
      "只",
      "本"
    ]
  },
  {
    "id": 1459,
    "grade": "1B",
    "unit": "语文园地二",
    "subject": "综合复习",
    "knowledge": "量词",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "可以说「一张桌子」。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "真棒！"
  },
  {
    "id": 1460,
    "grade": "1B",
    "unit": "语文园地二",
    "subject": "综合复习",
    "knowledge": "量词",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "下面哪个量词使用不恰当？",
    "options": [
      "一朵花",
      "一条河",
      "一只飞机",
      "一张纸"
    ],
    "answer": "一只飞机",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1461,
    "grade": "1B",
    "unit": "语文园地三",
    "subject": "综合复习",
    "knowledge": "礼貌用语",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "别人帮助了你，你应该说什么？",
    "options": [
      "你好",
      "谢谢",
      "再见",
      "对不起"
    ],
    "answer": "谢谢",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1462,
    "grade": "1B",
    "unit": "语文园地三",
    "subject": "综合复习",
    "knowledge": "礼貌用语",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___你好！___再见！___谢谢你！",
    "answer": [
      "请",
      "再见",
      "谢谢"
    ],
    "correctMessage": "完全正确！",
    "options": [
      "请",
      "再见",
      "谢谢",
      "天",
      "地",
      "人"
    ]
  },
  {
    "id": 1463,
    "grade": "1B",
    "unit": "语文园地三",
    "subject": "综合复习",
    "knowledge": "礼貌用语",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "你好__请问图书馆怎么走__",
    "answer": [
      "，",
      "？"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1464,
    "grade": "1B",
    "unit": "语文园地三",
    "subject": "综合复习",
    "knowledge": "礼貌用语",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "做错了事应该说「对不起」。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1465,
    "grade": "1B",
    "unit": "语文园地三",
    "subject": "综合复习",
    "knowledge": "礼貌用语",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把场景和礼貌用语连起来：",
    "answer": [
      [
        "得到帮助",
        "谢谢"
      ],
      [
        "打扰别人",
        "对不起"
      ],
      [
        "见面问候",
        "你好"
      ],
      [
        "与人告别",
        "再见"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1471,
    "grade": "1B",
    "unit": "语文园地五",
    "subject": "综合复习",
    "knowledge": "识字方法",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "加一加识字法中，「口+天」是什么字？",
    "options": [
      "吴",
      "吞",
      "田",
      "杏"
    ],
    "answer": "吴",
    "correctMessage": "真棒！"
  },
  {
    "id": 1472,
    "grade": "1B",
    "unit": "语文园地五",
    "subject": "综合复习",
    "knowledge": "识字方法",
    "type": "drag",
    "difficulty": "hard",
    "score": 30,
    "question": "___+___=明，___+___=早。",
    "answer": [
      "日",
      "月",
      "日",
      "十"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "日",
      "月",
      "日",
      "十",
      "天",
      "地"
    ]
  },
  {
    "id": 1473,
    "grade": "1B",
    "unit": "语文园地五",
    "subject": "综合复习",
    "knowledge": "偏旁归类",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把偏旁相同的字放在一起：",
    "answer": [
      [
        "口字旁",
        "吃叫吹"
      ],
      [
        "提手旁",
        "打拍找"
      ],
      [
        "足字旁",
        "跑跳跟"
      ]
    ],
    "correctMessage": "你真聪明！",
    "pairs": [
      {
        "left": "江",
        "right": "氵"
      },
      {
        "left": "花",
        "right": "艹"
      },
      {
        "left": "打",
        "right": "扌"
      }
    ]
  },
  {
    "id": 1474,
    "grade": "1B",
    "unit": "语文园地五",
    "subject": "综合复习",
    "knowledge": "日积月累",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "小葱拌豆腐__一清二白__",
    "answer": [
      "——",
      "。"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1475,
    "grade": "1B",
    "unit": "语文园地五",
    "subject": "综合复习",
    "knowledge": "词语积累",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "下面哪些是描写春天的词语？",
    "options": [
      "春暖花开",
      "万物复苏",
      "秋高气爽",
      "冰天雪地",
      "莺歌燕舞"
    ],
    "answer": "春暖花开",
    "correctMessage": "春天真美呀！"
  },
  {
    "id": 1476,
    "grade": "1B",
    "unit": "语文园地六",
    "subject": "综合复习",
    "knowledge": "仿写",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "「小白兔割草」加上「在山坡上」怎么说？",
    "options": [
      "小白兔在山坡上割草",
      "在山坡上小白兔割草",
      "小白兔割在山坡上草",
      "割草小白兔在山坡上"
    ],
    "answer": "小白兔在山坡上割草",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1477,
    "grade": "1B",
    "unit": "语文园地六",
    "subject": "综合复习",
    "knowledge": "扩句",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "小鸭子___。→ 小鸭子___在___。",
    "answer": [
      "游泳",
      "快活地",
      "小河里"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "游泳",
      "快活地",
      "小河里",
      "天",
      "地",
      "人"
    ]
  },
  {
    "id": 1478,
    "grade": "1B",
    "unit": "语文园地六",
    "subject": "综合复习",
    "knowledge": "标点",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "夏天的夜晚真美啊__",
    "answer": [
      "！"
    ],
    "correctMessage": "真棒！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1479,
    "grade": "1B",
    "unit": "语文园地六",
    "subject": "综合复习",
    "knowledge": "造句",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "把词语排成一句通顺的话：",
    "answer": [
      "我",
      "在",
      "操场上",
      "跑步"
    ],
    "correctMessage": "语文小达人！",
    "options": [
      "我",
      "在",
      "操场上",
      "跑步"
    ]
  },
  {
    "id": 1480,
    "grade": "1B",
    "unit": "语文园地六",
    "subject": "综合复习",
    "knowledge": "气象谚语",
    "type": "truefalse",
    "difficulty": "hard",
    "score": 30,
    "question": "\"朝霞不出门\"是关于天气的谚语。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1481,
    "grade": "1B",
    "unit": "语文园地七",
    "subject": "综合复习",
    "knowledge": "词语搭配",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "下面哪个搭配是正确的？",
    "options": [
      "碧绿的草地",
      "弯弯的月亮",
      "红红的天空",
      "方方的太阳"
    ],
    "answer": "弯弯的月亮",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1482,
    "grade": "1B",
    "unit": "语文园地七",
    "subject": "综合复习",
    "knowledge": "词语积累",
    "type": "drag",
    "difficulty": "hard",
    "score": 30,
    "question": "___的草地___的天空___的太阳。",
    "answer": [
      "碧绿",
      "蓝蓝",
      "红红"
    ],
    "correctMessage": "加油加油！",
    "options": [
      "碧绿",
      "蓝蓝",
      "红红",
      "天",
      "地",
      "人"
    ]
  },
  {
    "id": 1483,
    "grade": "1B",
    "unit": "语文园地七",
    "subject": "综合复习",
    "knowledge": "ABB式词语",
    "type": "match",
    "difficulty": "hard",
    "score": 30,
    "question": "把ABB式词语连起来：",
    "answer": [
      [
        "红",
        "彤彤"
      ],
      [
        "绿",
        "油油"
      ],
      [
        "亮",
        "晶晶"
      ],
      [
        "胖",
        "乎乎"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1484,
    "grade": "1B",
    "unit": "语文园地七",
    "subject": "综合复习",
    "knowledge": "名言",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___不琢不成___；人不学不知___。",
    "answer": [
      "玉",
      "器",
      "人",
      "义"
    ],
    "correctMessage": "真棒！",
    "options": [
      "玉",
      "器",
      "人",
      "义",
      "天",
      "地"
    ]
  },
  {
    "id": 1485,
    "grade": "1B",
    "unit": "语文园地七",
    "subject": "综合复习",
    "knowledge": "名言",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "\"读书百遍而义自见\"指多读能明白。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "真棒！"
  },
  {
    "id": 1486,
    "grade": "1B",
    "unit": "语文园地八",
    "subject": "综合复习",
    "knowledge": "偏旁",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "「猫」「狗」「猪」的共同偏旁是什么？",
    "options": [
      "犭",
      "豸",
      "饣",
      "衤"
    ],
    "answer": "犭",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1487,
    "grade": "1B",
    "unit": "语文园地八",
    "subject": "综合复习",
    "knowledge": "心情表达",
    "type": "drag",
    "difficulty": "hard",
    "score": 30,
    "question": "我今天很___，因为我___了。",
    "answer": [
      "开心",
      "进步"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "开心",
      "进步",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1488,
    "grade": "1B",
    "unit": "语文园地八",
    "subject": "综合复习",
    "knowledge": "看图说话",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "排列句子顺序：",
    "answer": [
      "放学了",
      "小明回到家",
      "先写作业",
      "然后看书"
    ],
    "correctMessage": "回答正确！",
    "options": [
      "放学了",
      "小明回到家",
      "先写作业",
      "然后看书"
    ]
  },
  {
    "id": 1489,
    "grade": "1B",
    "unit": "语文园地八",
    "subject": "综合复习",
    "knowledge": "书写规则",
    "type": "truefalse",
    "difficulty": "hard",
    "score": 30,
    "question": "书写汉字时要先横后竖。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1490,
    "grade": "1B",
    "unit": "语文园地八",
    "subject": "综合复习",
    "knowledge": "词语接龙",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "\"春天→天空→___→气球\"填什么？",
    "options": [
      "气体",
      "空中",
      "天上",
      "空气"
    ],
    "answer": "空气",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1491,
    "grade": "1B",
    "unit": "专项复习",
    "subject": "综合复习",
    "knowledge": "综合复习",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "下面哪个不是描写春天的词语？",
    "options": [
      "春暖花开",
      "百花齐放",
      "果实累累",
      "万物复苏"
    ],
    "answer": "果实累累",
    "correctMessage": "真棒！"
  },
  {
    "id": 1492,
    "grade": "1B",
    "unit": "专项复习",
    "subject": "综合复习",
    "knowledge": "综合复习",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "一___之计在于春，一___之计在于晨。",
    "answer": [
      "年",
      "日"
    ],
    "correctMessage": "你太厉害啦！",
    "options": [
      "年",
      "日",
      "个",
      "只",
      "条",
      "头"
    ]
  },
  {
    "id": 1493,
    "grade": "1B",
    "unit": "专项复习",
    "subject": "综合复习",
    "knowledge": "综合复习",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "按音序排列这些字：",
    "answer": [
      "春",
      "花",
      "秋",
      "月"
    ],
    "correctMessage": "你真聪明！",
    "options": [
      "春",
      "花",
      "秋",
      "月"
    ]
  },
  {
    "id": 1494,
    "grade": "1B",
    "unit": "专项复习",
    "subject": "综合复习",
    "knowledge": "综合复习",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "把季节和相关词语连起来：",
    "answer": [
      [
        "春天",
        "桃红柳绿"
      ],
      [
        "夏天",
        "电闪雷鸣"
      ],
      [
        "秋天",
        "果实累累"
      ],
      [
        "冬天",
        "冰天雪地"
      ]
    ],
    "correctMessage": "继续保持！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1495,
    "grade": "1B",
    "unit": "专项复习",
    "subject": "综合复习",
    "knowledge": "综合复习",
    "type": "truefalse",
    "difficulty": "hard",
    "score": 30,
    "question": "「冰」和「冷」的偏旁都是两点水。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1496,
    "grade": "1B",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "课外阅读",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "小豆豆是几年级的学生？",
    "options": [
      "幼儿园",
      "一年级",
      "二年级",
      "三年级"
    ],
    "answer": "一年级",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1497,
    "grade": "1B",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "课外阅读",
    "type": "truefalse",
    "difficulty": "hard",
    "score": 30,
    "question": "小豆豆在学校里发生了很多趣事。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "真棒！"
  },
  {
    "id": 1498,
    "grade": "1B",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "课外阅读",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___的小豆豆有很多___的故事。",
    "answer": [
      "一年级",
      "有趣"
    ],
    "correctMessage": "好样的！",
    "options": [
      "一年级",
      "有趣",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1499,
    "grade": "1B",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "课外阅读",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "下面哪本是一年级必读书目？",
    "options": [
      "《西游记》",
      "《一年级的小豆豆》",
      "《红楼梦》",
      "《水浒传》"
    ],
    "answer": "《一年级的小豆豆》",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1500,
    "grade": "1B",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "课外阅读",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "小豆豆真是一个可爱的孩子__",
    "answer": [
      "！"
    ],
    "correctMessage": "语文小达人！",
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1501,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "小蝌蚪找妈妈",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "小蝌蚪的妈妈是谁？",
    "correctMessage": "你真聪明！",
    "options": [
      "青蛙",
      "鲤鱼",
      "乌龟",
      "螃蟹"
    ],
    "answer": "青蛙"
  },
  {
    "id": 1502,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "小蝌蚪找妈妈",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "小蝌蚪先长出什么？",
    "correctMessage": "真棒！",
    "options": [
      "两条后腿",
      "两条前腿",
      "尾巴",
      "眼睛"
    ],
    "answer": "两条后腿"
  },
  {
    "id": 1503,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "我是什么",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《我是什么》这篇课文中的\"我\"指的是什么？",
    "correctMessage": "越来越棒！",
    "options": [
      "水",
      "风",
      "云",
      "雨"
    ],
    "answer": "水"
  },
  {
    "id": 1504,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "我是什么",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "水加热后会变成什么？",
    "correctMessage": "加油加油！",
    "options": [
      "冰",
      "水蒸气",
      "雪",
      "霜"
    ],
    "answer": "水蒸气"
  },
  {
    "id": 1505,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "植物妈妈有办法",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "蒲公英靠什么传播种子？",
    "correctMessage": "加油加油！",
    "options": [
      "风",
      "动物",
      "水",
      "太阳"
    ],
    "answer": "风"
  },
  {
    "id": 1506,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "植物妈妈有办法",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "苍耳靠什么传播种子？",
    "correctMessage": "继续保持！",
    "options": [
      "风",
      "挂住动物的皮毛",
      "水",
      "弹射"
    ],
    "answer": "挂住动物的皮毛"
  },
  {
    "id": 1507,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "植物妈妈有办法",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "豌豆传播种子的方法是什么？",
    "correctMessage": "你真聪明！",
    "options": [
      "靠风吹走",
      "豆荚炸开",
      "动物带走",
      "水流冲走"
    ],
    "answer": "豆荚炸开"
  },
  {
    "id": 1508,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "多音字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"长大\"的\"长\"读什么？",
    "correctMessage": "真棒！",
    "options": [
      "cháng",
      "zhǎng",
      "zhàng",
      "chāng"
    ],
    "answer": "zhǎng"
  },
  {
    "id": 1509,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "小蝌蚪找妈妈",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "小蝌蚪最后变成了青蛙。",
    "correctMessage": "好样的！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1510,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "我是什么",
    "type": "truefalse",
    "difficulty": "hard",
    "score": 30,
    "question": "水只能变成雨落下来。",
    "correctMessage": "语文小达人！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1511,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "植物妈妈有办法",
    "type": "truefalse",
    "difficulty": "hard",
    "score": 30,
    "question": "蒲公英的种子像降落伞一样随风飘走。",
    "correctMessage": "真棒！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1512,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "植物妈妈有办法",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "所有的植物都靠风传播种子。",
    "correctMessage": "加油加油！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1513,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "小蝌蚪找妈妈",
    "type": "drag",
    "difficulty": "hard",
    "score": 30,
    "question": "小蝌蚪长着大大的___。",
    "correctMessage": "加油加油！",
    "answer": [
      "脑袋"
    ],
    "options": [
      "脑袋",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1514,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "我是什么",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "我在空中越升越高，变成无数___。",
    "correctMessage": "真棒！",
    "answer": [
      "小水滴"
    ],
    "options": [
      "小水滴",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1515,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "植物妈妈有办法",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "蒲公英妈妈准备了___。",
    "correctMessage": "加油加油！",
    "answer": [
      "降落伞"
    ],
    "options": [
      "降落伞",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1516,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___游来游去的小蝌蚪真可爱。",
    "correctMessage": "越来越棒！",
    "answer": [
      "一群"
    ],
    "options": [
      "一群",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1517,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___的妈妈有办法。",
    "correctMessage": "真棒！",
    "answer": [
      "植物"
    ],
    "options": [
      "植物",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1518,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "小蝌蚪找妈妈",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按顺序排列小蝌蚪的变化过程：",
    "correctMessage": "语文小达人！",
    "answer": [
      "长出两条后腿",
      "长出两条前腿",
      "尾巴变短",
      "变成青蛙"
    ],
    "options": [
      "长出两条后腿",
      "长出两条前腿",
      "尾巴变短",
      "变成青蛙"
    ]
  },
  {
    "id": 1519,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "我是什么",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "按水的循环顺序排列：",
    "correctMessage": "回答正确！",
    "answer": [
      "地面上的水受热变成水蒸气",
      "水蒸气升到空中变成云",
      "云遇到冷风变成雨落下来",
      "雨汇入江河流入大海"
    ],
    "options": [
      "地面上的水受热变成水蒸气",
      "水蒸气升到空中变成云",
      "云遇到冷风变成雨落下来",
      "雨汇入江河流入大海"
    ]
  },
  {
    "id": 1520,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "小蝌蚪找妈妈",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "妈妈__妈妈__你在哪里__",
    "correctMessage": "你真聪明！",
    "answer": [
      "，",
      "，",
      "？"
    ],
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1521,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "植物妈妈有办法",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将植物与传播方式连起来：",
    "correctMessage": "继续保持！",
    "answer": [
      [
        "蒲公英",
        "苍耳",
        "豌豆",
        "椰子"
      ],
      [
        "靠风吹",
        "挂住动物皮毛",
        "豆荚炸开",
        "顺水漂流"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1522,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将下列词语与意思连起来：",
    "correctMessage": "真棒！",
    "answer": [
      [
        "观察",
        "仔细",
        "旅行",
        "准备"
      ],
      [
        "仔细观看",
        "认真细致",
        "到外地去",
        "预先安排"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1523,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "我是什么",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将水的形态与对应状态连起来：",
    "correctMessage": "好样的！",
    "answer": [
      [
        "雨",
        "冰雹",
        "雪",
        "云"
      ],
      [
        "小水滴",
        "小硬球",
        "小花朵",
        "水蒸气"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1524,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将字与组词连起来：",
    "correctMessage": "加油加油！",
    "answer": [
      [
        "脑",
        "眼",
        "肚",
        "脚"
      ],
      [
        "脑袋",
        "眼睛",
        "肚皮",
        "脚丫"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "天空"
      },
      {
        "left": "大",
        "right": "大小"
      },
      {
        "left": "人",
        "right": "人们"
      }
    ]
  },
  {
    "id": 1525,
    "grade": "2A",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "近反义词",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将词语与反义词连起来：",
    "correctMessage": "完全正确！",
    "answer": [
      [
        "宽",
        "长",
        "仔细",
        "高兴"
      ],
      [
        "窄",
        "短",
        "粗心",
        "难过"
      ]
    ],
    "pairs": [
      {
        "left": "大",
        "right": "小"
      },
      {
        "left": "多",
        "right": "少"
      },
      {
        "left": "上",
        "right": "下"
      }
    ]
  },
  {
    "id": 1526,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "场景歌",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"一只海鸥\"中的量词是什么？",
    "correctMessage": "回答正确！",
    "options": [
      "只",
      "海鸥",
      "一",
      "鸥"
    ],
    "answer": "只"
  },
  {
    "id": 1527,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "树之歌",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"杨树高，榕树壮\"中描写榕树特点的词是？",
    "correctMessage": "好样的！",
    "options": [
      "高",
      "壮",
      "绿",
      "大"
    ],
    "answer": "壮"
  },
  {
    "id": 1528,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "拍手歌",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"你拍一，我拍一\"属于什么形式？",
    "correctMessage": "越来越棒！",
    "options": [
      "儿歌",
      "古诗",
      "故事",
      "谜语"
    ],
    "answer": "儿歌"
  },
  {
    "id": 1529,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "田家四季歌",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "春季农民在做什么？",
    "correctMessage": "你太厉害啦！",
    "options": [
      "播种",
      "收割",
      "打场",
      "积肥"
    ],
    "answer": "播种"
  },
  {
    "id": 1530,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "田家四季歌",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"谷像黄金粒粒香\"描写的是哪个季节？",
    "correctMessage": "你真聪明！",
    "options": [
      "春季",
      "夏季",
      "秋季",
      "冬季"
    ],
    "answer": "秋季"
  },
  {
    "id": 1531,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "树之歌",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "下面哪种树四季常青？",
    "correctMessage": "完全正确！",
    "options": [
      "梧桐",
      "枫树",
      "松柏",
      "银杏"
    ],
    "answer": "松柏"
  },
  {
    "id": 1533,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"杨\"和\"扬\"的区别是什么？",
    "correctMessage": "你太厉害啦！",
    "options": [
      "偏旁不同",
      "读音不同",
      "意思相同",
      "笔画数不同"
    ],
    "answer": "偏旁不同"
  },
  {
    "id": 1534,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "树之歌",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "梧桐树叶像手掌。",
    "correctMessage": "你太厉害啦！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1535,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "田家四季歌",
    "type": "truefalse",
    "difficulty": "hard",
    "score": 30,
    "question": "冬季农民要忙着收割庄稼。",
    "correctMessage": "加油加油！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1536,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "拍手歌",
    "type": "truefalse",
    "difficulty": "hard",
    "score": 30,
    "question": "《拍手歌》是两个人一起玩的游戏歌谣。",
    "correctMessage": "你真聪明！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1537,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "场景歌",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "\"一方鱼塘\"中的量词使用是正确的。",
    "correctMessage": "完全正确！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1538,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "场景歌",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "一艘___，一条___。",
    "correctMessage": "语文小达人！",
    "answer": [
      "军舰",
      "帆船"
    ],
    "options": [
      "军舰",
      "帆船",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1539,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "树之歌",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___树叶像手掌。",
    "correctMessage": "越来越棒！",
    "answer": [
      "梧桐"
    ],
    "options": [
      "梧桐",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1540,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "田家四季歌",
    "type": "drag",
    "difficulty": "hard",
    "score": 30,
    "question": "夏季里，___忙。",
    "correctMessage": "越来越棒！",
    "answer": [
      "农事"
    ],
    "options": [
      "农事",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1541,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "量词",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "一___铜号，一___红领巾。",
    "correctMessage": "继续保持！",
    "answer": [
      "把",
      "条"
    ],
    "options": [
      "把",
      "条",
      "个",
      "只",
      "头",
      "匹"
    ]
  },
  {
    "id": 1542,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "拍手歌",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___是伙伴，___是朋友。",
    "correctMessage": "你真聪明！",
    "answer": [
      "动物",
      "人类"
    ],
    "options": [
      "动物",
      "人类",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1543,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "田家四季歌",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按顺序排列四季农事活动：",
    "correctMessage": "真棒！",
    "answer": [
      "春季播种",
      "夏季采桑养蚕",
      "秋季收割打场",
      "冬季积肥"
    ],
    "options": [
      "春季播种",
      "夏季采桑养蚕",
      "秋季收割打场",
      "冬季积肥"
    ]
  },
  {
    "id": 1544,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "场景歌",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按课文顺序排列场景歌第二节：",
    "correctMessage": "语文小达人！",
    "answer": [
      "一方鱼塘",
      "一块稻田",
      "一行垂柳",
      "一座花园"
    ],
    "options": [
      "一方鱼塘",
      "一块稻田",
      "一行垂柳",
      "一座花园"
    ]
  },
  {
    "id": 1545,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "按笔画数从少到多排列：",
    "correctMessage": "真棒！",
    "answer": [
      "巾",
      "队",
      "铜",
      "旗"
    ],
    "options": [
      "巾",
      "队",
      "铜",
      "旗"
    ]
  },
  {
    "id": 1546,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "拍手歌",
    "type": "drag_punctuation",
    "difficulty": "hard",
    "score": 30,
    "question": "你拍一__我拍一__动物世界很新奇__",
    "correctMessage": "真棒！",
    "answer": [
      "，",
      "，",
      "。"
    ],
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1547,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "树之歌",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将树木与特点连起来：",
    "correctMessage": "继续保持！",
    "answer": [
      [
        "杨树",
        "榕树",
        "梧桐",
        "枫树"
      ],
      [
        "高",
        "壮",
        "叶如掌",
        "叶儿红"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1548,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "场景歌",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将量词与事物连起来：",
    "correctMessage": "真棒！",
    "answer": [
      [
        "一只",
        "一条",
        "一艘",
        "一方"
      ],
      [
        "海鸥",
        "帆船",
        "军舰",
        "鱼塘"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1549,
    "grade": "2A",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "田家四季歌",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将季节与特点连起来：",
    "correctMessage": "你真聪明！",
    "answer": [
      [
        "春季",
        "夏季",
        "秋季",
        "冬季"
      ],
      [
        "花开草长",
        "采桑养蚕",
        "稻谷金黄",
        "雪花飞扬"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1551,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "曹冲称象",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将《曹冲称象》的相关内容连起来：",
    "correctMessage": "真棒！",
    "answer": [
      [
        "称象办法",
        "用石头和船"
      ],
      [
        "称象人物",
        "曹冲"
      ],
      [
        "称象原因",
        "想知道大象重量"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1552,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "玲玲的画",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "玲玲的画被什么弄脏了？",
    "correctMessage": "真棒！",
    "answer": [
      "墨汁"
    ],
    "options": [
      "墨汁",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1553,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "一封信",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《一封信》中露西给谁写信？",
    "correctMessage": "加油加油！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1554,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "妈妈睡了",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "妈妈睡着时眼睛是什么样子的？",
    "correctMessage": "继续保持！",
    "options": [
      "睁得大大的",
      "紧紧地闭着",
      "微微睁着",
      "一眨一眨"
    ],
    "answer": "紧紧地闭着"
  },
  {
    "id": 1555,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "曹冲称象",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "曹冲称象先做了什么？",
    "correctMessage": "回答正确！",
    "options": [
      "把大象赶上船",
      "往船上装石头",
      "称石头的重量",
      "画记号"
    ],
    "answer": "把大象赶上船"
  },
  {
    "id": 1556,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "玲玲的画",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "玲玲最后在弄脏的地方画了什么？",
    "correctMessage": "继续保持！",
    "options": [
      "一朵花",
      "一只小狗",
      "一棵树",
      "一个太阳"
    ],
    "answer": "一只小狗"
  },
  {
    "id": 1557,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "一封信",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "露西一共写了几封信？",
    "correctMessage": "好样的！",
    "options": [
      "一封",
      "两封",
      "三封",
      "四封"
    ],
    "answer": "两封"
  },
  {
    "id": 1558,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"称象\"的\"称\"是什么意思？",
    "correctMessage": "真棒！",
    "options": [
      "称呼",
      "测量重量",
      "称赞",
      "名称"
    ],
    "answer": "测量重量"
  },
  {
    "id": 1559,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "曹冲称象",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "曹冲是曹操的儿子。",
    "correctMessage": "回答正确！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1560,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "妈妈睡了",
    "type": "truefalse",
    "difficulty": "hard",
    "score": 30,
    "question": "妈妈睡着时头发是干枯的。",
    "correctMessage": "语文小达人！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1561,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "玲玲的画",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "坏事有时也能变成好事。",
    "correctMessage": "回答正确！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1562,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "曹冲称象",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "曹冲让人把大象赶到一艘___上。",
    "correctMessage": "回答正确！",
    "answer": [
      "大船"
    ],
    "options": [
      "大船",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1563,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "玲玲的画",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "玲玲___地端详着自己的画。",
    "correctMessage": "加油加油！",
    "answer": [
      "得意"
    ],
    "options": [
      "得意",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1564,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "妈妈睡了",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "妈妈睡了，睡得很___。",
    "correctMessage": "真棒！",
    "answer": [
      "熟"
    ],
    "options": [
      "熟",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1565,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "一封信",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "我们家的___又大又漂亮。",
    "correctMessage": "你真聪明！",
    "answer": [
      "台灯"
    ],
    "options": [
      "台灯",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1566,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___眼睛紧紧地闭着。",
    "correctMessage": "语文小达人！",
    "answer": [
      "妈妈的"
    ],
    "options": [
      "妈妈的",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1567,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "曹冲称象",
    "type": "drag_sort",
    "difficulty": "hard",
    "score": 30,
    "question": "按顺序排列曹冲称象的步骤：",
    "correctMessage": "加油加油！",
    "answer": [
      "把大象赶上船，画记号",
      "赶下大象，往船上装石头",
      "石头装到记号处称重",
      "得出大象重量"
    ],
    "options": [
      "把大象赶上船，画记号",
      "赶下大象，往船上装石头",
      "石头装到记号处称重",
      "得出大象重量"
    ]
  },
  {
    "id": 1568,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "按课文出现的顺序排列词语：",
    "correctMessage": "继续保持！",
    "answer": [
      "得意",
      "端详",
      "弄脏",
      "满意"
    ],
    "options": [
      "得意",
      "端详",
      "弄脏",
      "满意"
    ]
  },
  {
    "id": 1569,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "玲玲的画",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "我的画弄脏了__再画一张也来不及了__",
    "correctMessage": "语文小达人！",
    "answer": [
      "，",
      "。"
    ],
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1570,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "一封信",
    "type": "drag_punctuation",
    "difficulty": "medium",
    "score": 20,
    "question": "亲爱的爸爸__你好__",
    "correctMessage": "你真聪明！",
    "answer": [
      "：",
      "！"
    ],
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1571,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "曹冲称象",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将人物与特点连起来：",
    "correctMessage": "真棒！",
    "answer": [
      [
        "曹操",
        "曹冲",
        "官员们"
      ],
      [
        "高兴",
        "聪明",
        "没有办法"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1572,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "妈妈睡了",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将部位与描写连起来：",
    "correctMessage": "回答正确！",
    "answer": [
      [
        "眼睛",
        "眉毛",
        "嘴巴",
        "头发"
      ],
      [
        "紧闭",
        "弯弯",
        "微微笑着",
        "粘在额头上"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1573,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "近反义词",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将词语与近义词连起来：",
    "correctMessage": "好样的！",
    "answer": [
      [
        "高兴",
        "仔细",
        "漂亮",
        "温柔"
      ],
      [
        "开心",
        "认真",
        "美丽",
        "温和"
      ]
    ],
    "pairs": [
      {
        "left": "高兴",
        "right": "快乐"
      },
      {
        "left": "美丽",
        "right": "漂亮"
      },
      {
        "left": "马上",
        "right": "立刻"
      }
    ]
  },
  {
    "id": 1574,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "多音字",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将多音字与正确读音连起来：",
    "correctMessage": "语文小达人！",
    "answer": [
      [
        "发现",
        "头发",
        "重要",
        "重新"
      ],
      [
        "fā",
        "fà",
        "zhòng",
        "chóng"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1575,
    "grade": "2A",
    "unit": "第三单元",
    "subject": "课文阅读",
    "knowledge": "一封信",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将事物与描述连起来：",
    "correctMessage": "越来越棒！",
    "answer": [
      [
        "第一封信",
        "第二封信",
        "台灯",
        "小狗"
      ],
      [
        "不开心的事",
        "开心的事",
        "又大又漂亮",
        "又蹦又跳"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1576,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "登鹳雀楼",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"白日依山尽\"的下一句是什么？",
    "correctMessage": "越来越棒！",
    "options": [
      "黄河入海流",
      "更上一层楼",
      "春风花草香",
      "疑是银河落九天"
    ],
    "answer": "黄河入海流"
  },
  {
    "id": 1577,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "望庐山瀑布",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"飞流直下三千尺\"的下一句是？",
    "correctMessage": "回答正确！",
    "options": [
      "疑是银河落九天",
      "黄河入海流",
      "更上一层楼",
      "春风吹又生"
    ],
    "answer": "疑是银河落九天"
  },
  {
    "id": 1578,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "黄山奇石",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "黄山奇石中最著名的是什么？",
    "correctMessage": "越来越棒！",
    "options": [
      "仙桃石",
      "猴子观海",
      "仙人指路",
      "金鸡叫天都"
    ],
    "answer": "猴子观海"
  },
  {
    "id": 1579,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "日月潭",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "日月潭在我国哪个省？",
    "correctMessage": "回答正确！",
    "options": [
      "福建",
      "广东",
      "台湾",
      "浙江"
    ],
    "answer": "台湾"
  },
  {
    "id": 1580,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "葡萄沟",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "葡萄沟在哪个地方？",
    "correctMessage": "真棒！",
    "options": [
      "新疆吐鲁番",
      "陕西西安",
      "四川成都",
      "云南昆明"
    ],
    "answer": "新疆吐鲁番"
  },
  {
    "id": 1581,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "登鹳雀楼",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"欲穷千里目\"表达的是什么意思？",
    "correctMessage": "完全正确！",
    "options": [
      "想看得更远",
      "想要很多钱",
      "走路千里",
      "眼睛疲劳"
    ],
    "answer": "想看得更远"
  },
  {
    "id": 1582,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "望庐山瀑布",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"遥看瀑布挂前川\"中\"川\"指的是什么？",
    "correctMessage": "加油加油！",
    "options": [
      "山川",
      "河流",
      "草原",
      "道路"
    ],
    "answer": "河流"
  },
  {
    "id": 1583,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "日月潭",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "日月潭名字的由来是因为什么？",
    "correctMessage": "语文小达人！",
    "options": [
      "形状像日月",
      "北半湖像日南半湖像月",
      "出太阳和月亮",
      "有两个岛叫日月岛"
    ],
    "answer": "北半湖像日南半湖像月"
  },
  {
    "id": 1584,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "登鹳雀楼",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《登鹳雀楼》的作者是王之涣。",
    "correctMessage": "语文小达人！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1585,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "望庐山瀑布",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《望庐山瀑布》是杜甫写的。",
    "correctMessage": "完全正确！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1586,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "葡萄沟",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "葡萄沟的葡萄五光十色，非常美丽。",
    "correctMessage": "你太厉害啦！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1587,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "黄山奇石",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "黄山奇石只有四种有名的石头。",
    "correctMessage": "真棒！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1588,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "登鹳雀楼",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___依山尽，黄河入海流。",
    "correctMessage": "真棒！",
    "answer": [
      "白日"
    ],
    "options": [
      "白日",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1589,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "望庐山瀑布",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "日照香炉生___。",
    "correctMessage": "回答正确！",
    "answer": [
      "紫烟"
    ],
    "options": [
      "紫烟",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1590,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "黄山奇石",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "那里的___真奇特啊！",
    "correctMessage": "回答正确！",
    "answer": [
      "石头"
    ],
    "options": [
      "石头",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1591,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "葡萄沟",
    "type": "drag",
    "difficulty": "hard",
    "score": 30,
    "question": "___的葡萄一大串一大串地挂在绿叶底下。",
    "correctMessage": "真棒！",
    "answer": [
      "茂密"
    ],
    "options": [
      "茂密",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1592,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "日月潭___秀丽，吸引了无数游客。",
    "correctMessage": "好样的！",
    "answer": [
      "风光"
    ],
    "options": [
      "风光",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1593,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "日月潭",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按课文顺序排列日月潭的景色：",
    "correctMessage": "回答正确！",
    "answer": [
      "日月潭很深",
      "湖水碧绿",
      "湖中央有个美丽的小岛",
      "周围群山环绕"
    ],
    "options": [
      "日月潭很深",
      "湖水碧绿",
      "湖中央有个美丽的小岛",
      "周围群山环绕"
    ]
  },
  {
    "id": 1594,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "古诗二首",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "按作者年代先后排列：",
    "correctMessage": "完全正确！",
    "answer": [
      "王之涣（登鹳雀楼）",
      "李白（望庐山瀑布）"
    ],
    "options": [
      "王之涣（登鹳雀楼）",
      "李白（望庐山瀑布）"
    ]
  },
  {
    "id": 1595,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "望庐山瀑布",
    "type": "drag_punctuation",
    "difficulty": "medium",
    "score": 20,
    "question": "飞流直下三千尺__疑是银河落九天__",
    "correctMessage": "你真聪明！",
    "answer": [
      "，",
      "。"
    ],
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1596,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "黄山奇石",
    "type": "match",
    "difficulty": "hard",
    "score": 30,
    "question": "将奇石与名字连起来：",
    "correctMessage": "加油加油！",
    "answer": [
      [
        "仙桃石",
        "猴子观海",
        "仙人指路",
        "金鸡叫天都"
      ],
      [
        "像仙桃",
        "像猴子",
        "像仙人",
        "像金鸡"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1597,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "葡萄沟",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将颜色与葡萄连起来：",
    "correctMessage": "继续保持！",
    "answer": [
      [
        "红的",
        "白的",
        "紫的",
        "暗红的"
      ],
      [
        "红葡萄",
        "白葡萄",
        "紫葡萄",
        "深红葡萄"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1599,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "古诗文",
    "knowledge": "古诗二首",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将诗句与作者连起来：",
    "correctMessage": "你真聪明！",
    "answer": [
      [
        "白日依山尽",
        "飞流直下三千尺",
        "欲穷千里目",
        "疑是银河落九天"
      ],
      [
        "王之涣",
        "李白",
        "王之涣",
        "李白"
      ]
    ],
    "pairs": [
      {
        "left": "李白",
        "right": "《静夜思》"
      },
      {
        "left": "孟浩然",
        "right": "《春晓》"
      },
      {
        "left": "骆宾王",
        "right": "《咏鹅》"
      }
    ]
  },
  {
    "id": 1600,
    "grade": "2A",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "日月潭",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将景物与描写连起来：",
    "correctMessage": "你真聪明！",
    "answer": [
      [
        "湖水",
        "小岛",
        "群山",
        "晨星"
      ],
      [
        "碧绿",
        "美丽",
        "环绕",
        "点点"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1601,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "坐井观天",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《坐井观天》中青蛙认为天有多大？",
    "correctMessage": "真棒！",
    "options": [
      "无边无际",
      "只有井口那么大",
      "比井口大一点",
      "看不到边"
    ],
    "answer": "只有井口那么大"
  },
  {
    "id": 1602,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "寒号鸟",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "寒号鸟最后怎么样了？",
    "correctMessage": "你真聪明！",
    "options": [
      "冻死了",
      "飞走了",
      "找到了窝",
      "得救了"
    ],
    "answer": "冻死了"
  },
  {
    "id": 1603,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "我要的是葫芦",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "那个人最后得到葫芦了吗？",
    "correctMessage": "你太厉害啦！",
    "options": [
      "得到了",
      "没有得到",
      "得到了很多",
      "得到了一个"
    ],
    "answer": "没有得到"
  },
  {
    "id": 1604,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "坐井观天",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"坐井观天\"这个成语比喻什么？",
    "correctMessage": "你太厉害啦！",
    "options": [
      "眼界狭窄",
      "站得高看得远",
      "勤劳勇敢",
      "聪明伶俐"
    ],
    "answer": "眼界狭窄"
  },
  {
    "id": 1605,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "寒号鸟",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "喜鹊劝寒号鸟做什么？",
    "correctMessage": "真棒！",
    "options": [
      "赶快做窝",
      "一起找食物",
      "去南方",
      "学唱歌"
    ],
    "answer": "赶快做窝"
  },
  {
    "id": 1606,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "我要的是葫芦",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "葫芦叶子上的蚜虫说明什么？",
    "correctMessage": "你真聪明！",
    "options": [
      "事物之间是有联系的",
      "虫子很讨厌",
      "葫芦不甜",
      "需要浇水"
    ],
    "answer": "事物之间是有联系的"
  },
  {
    "id": 1607,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"无边无际\"的\"际\"是什么意思？",
    "correctMessage": "你真聪明！",
    "options": [
      "边际",
      "国际",
      "交际",
      "实际"
    ],
    "answer": "边际"
  },
  {
    "id": 1608,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "坐井观天",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "青蛙说的话是正确的，天只有井口大。",
    "correctMessage": "真棒！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1609,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "寒号鸟",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "喜鹊勤劳，寒号鸟懒惰。",
    "correctMessage": "继续保持！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1610,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "我要的是葫芦",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "叶子上的蚜虫和葫芦没有关系。",
    "correctMessage": "回答正确！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1611,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "传统文化",
    "knowledge": "寓言道理",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "《坐井观天》告诉我们看问题要全面。",
    "correctMessage": "继续保持！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1612,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "坐井观天",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "天___，大得很哪！",
    "correctMessage": "真棒！",
    "answer": [
      "无边无际"
    ],
    "options": [
      "无边无际",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1613,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "寒号鸟",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___，寒风呼呼地刮着。",
    "correctMessage": "越来越棒！",
    "answer": [
      "冬天到了"
    ],
    "options": [
      "冬天到了",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1614,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "我要的是葫芦",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "他___葫芦，对叶子上的蚜虫不理不睬。",
    "correctMessage": "语文小达人！",
    "answer": [
      "一心只想"
    ],
    "options": [
      "一心只想",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1615,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "hard",
    "score": 30,
    "question": "___的喜鹊在树枝上唱歌。",
    "correctMessage": "你真聪明！",
    "answer": [
      "勤劳"
    ],
    "options": [
      "勤劳",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1616,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "那个人___地说：\"我的小葫芦，快长啊！\"",
    "correctMessage": "你真聪明！",
    "answer": [
      "自言自语"
    ],
    "options": [
      "自言自语",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1617,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "寒号鸟",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按季节顺序排列寒号鸟的经历：",
    "correctMessage": "继续保持！",
    "answer": [
      "秋天喜鹊劝做窝",
      "寒号鸟说\"明天做\"",
      "冬天来临",
      "寒号鸟冻死了"
    ],
    "options": [
      "秋天喜鹊劝做窝",
      "寒号鸟说\"明天做\"",
      "冬天来临",
      "寒号鸟冻死了"
    ]
  },
  {
    "id": 1618,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "我要的是葫芦",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "按事情发展顺序排列：",
    "correctMessage": "你真聪明！",
    "answer": [
      "种下葫芦",
      "葫芦长叶开花",
      "叶子上生了蚜虫",
      "小葫芦都落了"
    ],
    "options": [
      "种下葫芦",
      "葫芦长叶开花",
      "叶子上生了蚜虫",
      "小葫芦都落了"
    ]
  },
  {
    "id": 1619,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "坐井观天",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "朋友__你是弄错了吧__",
    "correctMessage": "语文小达人！",
    "answer": [
      "，",
      "？"
    ],
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1620,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "寒号鸟",
    "type": "drag_punctuation",
    "difficulty": "medium",
    "score": 20,
    "question": "哆啰啰__哆啰啰__寒风冻死我__明天就做窝__",
    "correctMessage": "回答正确！",
    "answer": [
      "，",
      "，",
      "，",
      "。"
    ],
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1621,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "坐井观天",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将角色与观点连起来：",
    "correctMessage": "真棒！",
    "answer": [
      [
        "青蛙",
        "小鸟"
      ],
      [
        "天只有井口大",
        "天无边无际"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1622,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "寒号鸟",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将角色与特点连起来：",
    "correctMessage": "真棒！",
    "answer": [
      [
        "喜鹊",
        "寒号鸟"
      ],
      [
        "勤劳",
        "懒惰"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1623,
    "grade": "2A",
    "unit": "第五单元",
    "subject": "传统文化",
    "knowledge": "寓言道理",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将寓言与道理连起来：",
    "correctMessage": "完全正确！",
    "answer": [
      [
        "坐井观天",
        "寒号鸟",
        "我要的是葫芦"
      ],
      [
        "看问题要全面",
        "不能懒惰拖延",
        "事物之间是有联系的"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1626,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "大禹治水",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "大禹治水用的是什么方法？",
    "correctMessage": "你真聪明！",
    "options": [
      "堵住洪水",
      "疏导洪水",
      "筑堤坝",
      "抽水"
    ],
    "answer": "疏导洪水"
  },
  {
    "id": 1627,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "朱德的扁担",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "朱德是谁？",
    "correctMessage": "语文小达人！",
    "options": [
      "一位将军",
      "一位老师",
      "一位农民",
      "一位商人"
    ],
    "answer": "一位将军"
  },
  {
    "id": 1628,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "难忘的泼水节",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "泼水节是哪个民族的节日？",
    "correctMessage": "好样的！",
    "options": [
      "傣族",
      "汉族",
      "苗族",
      "藏族"
    ],
    "answer": "傣族"
  },
  {
    "id": 1629,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "大禹治水",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "大禹治水三过什么而不入？",
    "correctMessage": "你真聪明！",
    "options": [
      "家门",
      "城门",
      "庙门",
      "校门"
    ],
    "answer": "家门"
  },
  {
    "id": 1630,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "朱德的扁担",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "战士们为什么把朱德的扁担藏起来？",
    "correctMessage": "真棒！",
    "options": [
      "怕他太辛苦",
      "想和他开玩笑",
      "扁担坏了",
      "要换新的"
    ],
    "answer": "怕他太辛苦"
  },
  {
    "id": 1631,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "难忘的泼水节",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "周总理和傣族人民一起过泼水节，说明了什么？",
    "correctMessage": "越来越棒！",
    "options": [
      "民族团结",
      "节日有趣",
      "天气好",
      "水很多"
    ],
    "answer": "民族团结"
  },
  {
    "id": 1632,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"疏导\"的\"疏\"是什么意思？",
    "correctMessage": "你太厉害啦！",
    "options": [
      "疏通",
      "稀疏",
      "疏忽",
      "生疏"
    ],
    "answer": "疏通"
  },
  {
    "id": 1633,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "大禹治水",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "大禹的父亲鲧用堵的方法治水成功了。",
    "correctMessage": "语文小达人！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1634,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "朱德的扁担",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "朱德同志和战士们一起挑粮食。",
    "correctMessage": "语文小达人！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1635,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "难忘的泼水节",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "泼水节是汉族的传统节日。",
    "correctMessage": "好样的！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1636,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "大禹治水",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "大禹治水成功了，老百姓过上了安定的生活。",
    "correctMessage": "越来越棒！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1637,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "大禹治水",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "大禹___了洪水，百姓过上了安定的生活。",
    "correctMessage": "加油加油！",
    "answer": [
      "治理好"
    ],
    "options": [
      "治理好",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1638,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "朱德的扁担",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "朱德同志的___上写着\"朱德记\"三个字。",
    "correctMessage": "真棒！",
    "answer": [
      "扁担"
    ],
    "options": [
      "扁担",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1639,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "难忘的泼水节",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___的凤凰花开了，泼水节到了。",
    "correctMessage": "继续保持！",
    "answer": [
      "火红火红"
    ],
    "options": [
      "火红火红",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1640,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___的人们从四面八方赶来了。",
    "correctMessage": "语文小达人！",
    "answer": [
      "傣族"
    ],
    "options": [
      "傣族",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1641,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "洪水给百姓带来了___的灾难。",
    "correctMessage": "语文小达人！",
    "answer": [
      "无穷无尽"
    ],
    "options": [
      "无穷无尽",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1642,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "大禹治水",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按顺序排列大禹治水的过程：",
    "correctMessage": "完全正确！",
    "answer": [
      "洪水泛滥",
      "鲧治水失败",
      "大禹采用疏导方法",
      "洪水被治好"
    ],
    "options": [
      "洪水泛滥",
      "鲧治水失败",
      "大禹采用疏导方法",
      "洪水被治好"
    ]
  },
  {
    "id": 1643,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "难忘的泼水节",
    "type": "drag_sort",
    "difficulty": "hard",
    "score": 30,
    "question": "按课文顺序排列泼水节场景：",
    "correctMessage": "你真聪明！",
    "answer": [
      "凤凰花开了",
      "人们欢迎周总理",
      "周总理和傣族人民泼水",
      "大家欢呼"
    ],
    "options": [
      "凤凰花开了",
      "人们欢迎周总理",
      "周总理和傣族人民泼水",
      "大家欢呼"
    ]
  },
  {
    "id": 1644,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "大禹治水",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "大禹治水__三过家门而不入__",
    "correctMessage": "你太厉害啦！",
    "answer": [
      "，",
      "。"
    ],
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1645,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "难忘的泼水节",
    "type": "drag_punctuation",
    "difficulty": "medium",
    "score": 20,
    "question": "多么幸福啊__1961年的泼水节__",
    "correctMessage": "完全正确！",
    "answer": [
      "，",
      "！"
    ],
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1646,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "大禹治水",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将人物与做法连起来：",
    "correctMessage": "你真聪明！",
    "answer": [
      [
        "鲧",
        "大禹"
      ],
      [
        "堵",
        "疏导"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1647,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "朱德的扁担",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将人物与行为连起来：",
    "correctMessage": "你太厉害啦！",
    "answer": [
      [
        "朱德",
        "战士们"
      ],
      [
        "挑粮",
        "藏扁担"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1648,
    "grade": "2A",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "难忘的泼水节",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将元素与描写连起来：",
    "correctMessage": "完全正确！",
    "answer": [
      [
        "凤凰花",
        "象脚鼓",
        "龙船",
        "周总理"
      ],
      [
        "火红火红",
        "敲起来",
        "驶过来",
        "笑容满面"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1651,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "夜宿山寺",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"危楼高百尺\"的\"危\"是什么意思？",
    "correctMessage": "回答正确！",
    "options": [
      "危险",
      "高",
      "旧",
      "破"
    ],
    "answer": "高"
  },
  {
    "id": 1652,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "敕勒歌",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"天似穹庐，笼盖四野\"描写的是什么？",
    "correctMessage": "继续保持！",
    "options": [
      "草原",
      "高山",
      "大海",
      "沙漠"
    ],
    "answer": "草原"
  },
  {
    "id": 1653,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "雾在哪里",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "雾把什么藏了起来？",
    "correctMessage": "继续保持！",
    "options": [
      "大海",
      "高山",
      "城市和田地",
      "天空"
    ],
    "answer": "城市和田地"
  },
  {
    "id": 1654,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "雪孩子",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "雪孩子最后变成了什么？",
    "correctMessage": "真棒！",
    "options": [
      "一朵白云",
      "一滩水",
      "一个雪人",
      "一块冰"
    ],
    "answer": "一朵白云"
  },
  {
    "id": 1655,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "夜宿山寺",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"不敢高声语，恐惊天上人\"表达了什么？",
    "correctMessage": "你真聪明！",
    "options": [
      "害怕",
      "楼很高离天很近",
      "天上有坏人",
      "寺庙规矩多"
    ],
    "answer": "楼很高离天很近"
  },
  {
    "id": 1656,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "雪孩子",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "雪孩子为什么会融化？",
    "correctMessage": "完全正确！",
    "options": [
      "太阳出来太热了",
      "被水冲了",
      "被风吹散了",
      "自然融化了"
    ],
    "answer": "太阳出来太热了"
  },
  {
    "id": 1657,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "雾在哪里",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "雾最后去了哪里？",
    "correctMessage": "完全正确！",
    "options": [
      "消失了",
      "飞到天上",
      "藏在山里",
      "去了大海"
    ],
    "answer": "消失了"
  },
  {
    "id": 1658,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "识字写字",
    "knowledge": "多音字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"天似穹庐\"中\"似\"的读音是？",
    "correctMessage": "越来越棒！",
    "options": [
      "sì",
      "shì",
      "sǐ",
      "shǐ"
    ],
    "answer": "sì"
  },
  {
    "id": 1659,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "夜宿山寺",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《夜宿山寺》是唐代诗人李白写的。",
    "correctMessage": "你太厉害啦！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1660,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "敕勒歌",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《敕勒歌》是一首北朝民歌。",
    "correctMessage": "回答正确！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1661,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "雪孩子",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "雪孩子教了小白兔后消失了。",
    "correctMessage": "完全正确！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1662,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "雾在哪里",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "雾最后把大海也藏了起来。",
    "correctMessage": "完全正确！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1663,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "夜宿山寺",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "危楼高___，手可摘星辰。",
    "correctMessage": "好样的！",
    "answer": [
      "百尺"
    ],
    "options": [
      "百尺",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1664,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "敕勒歌",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "天___，野茫茫，风吹草低见牛羊。",
    "correctMessage": "你太厉害啦！",
    "answer": [
      "苍苍"
    ],
    "options": [
      "苍苍",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1665,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "雾在哪里",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "雾是个___的孩子。",
    "correctMessage": "你真聪明！",
    "answer": [
      "淘气"
    ],
    "options": [
      "淘气",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1666,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "雪孩子",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "雪孩子___地飞走了。",
    "correctMessage": "好样的！",
    "answer": [
      "轻轻"
    ],
    "options": [
      "轻轻",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1667,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___上的草一望无际。",
    "correctMessage": "你真聪明！",
    "answer": [
      "草原"
    ],
    "options": [
      "草原",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1668,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "雪孩子",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按顺序排列雪孩子的变化：",
    "correctMessage": "你真聪明！",
    "answer": [
      "小白兔堆雪人",
      "雪孩子跳舞",
      "雪孩子救小白兔",
      "雪孩子化成白云"
    ],
    "options": [
      "小白兔堆雪人",
      "雪孩子跳舞",
      "雪孩子救小白兔",
      "雪孩子化成白云"
    ]
  },
  {
    "id": 1669,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "雾在哪里",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按顺序排列雾藏东西的顺序：",
    "correctMessage": "越来越棒！",
    "answer": [
      "藏起大海",
      "藏起天空",
      "藏起城市",
      "雾消失了"
    ],
    "options": [
      "藏起大海",
      "藏起天空",
      "藏起城市",
      "雾消失了"
    ]
  },
  {
    "id": 1670,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "古诗二首",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "按诗歌描写场景从近到远排列：",
    "correctMessage": "加油加油！",
    "answer": [
      "摘星辰",
      "恐惊天上人",
      "天苍苍",
      "风吹草低见牛羊"
    ],
    "options": [
      "摘星辰",
      "恐惊天上人",
      "天苍苍",
      "风吹草低见牛羊"
    ]
  },
  {
    "id": 1671,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "夜宿山寺",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "不敢高声语__恐惊天上人__",
    "correctMessage": "回答正确！",
    "answer": [
      "，",
      "。"
    ],
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1672,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "雾在哪里",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将雾藏的事物与结果连起来：",
    "correctMessage": "你太厉害啦！",
    "answer": [
      [
        "大海",
        "天空",
        "城市",
        "自己"
      ],
      [
        "看不见了",
        "看不见了",
        "看不见了",
        "消失了"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1674,
    "grade": "2A",
    "unit": "第七单元",
    "subject": "古诗文",
    "knowledge": "古诗二首",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将诗句与描写对象连起来：",
    "correctMessage": "完全正确！",
    "answer": [
      [
        "危楼高百尺",
        "天似穹庐",
        "风吹草低见牛羊",
        "恐惊天上人"
      ],
      [
        "山寺",
        "草原天空",
        "草原牛羊",
        "仙人"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1676,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "狐假虎威",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"狐假虎威\"中狐狸借了什么？",
    "correctMessage": "越来越棒！",
    "options": [
      "老虎的威风",
      "狮子的威风",
      "自己的本事",
      "朋友的帮助"
    ],
    "answer": "老虎的威风"
  },
  {
    "id": 1677,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "狐狸分奶酪",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "狐狸帮谁分奶酪？",
    "correctMessage": "语文小达人！",
    "options": [
      "两只小熊",
      "两只小兔",
      "两只小猴",
      "两只小狗"
    ],
    "answer": "两只小熊"
  },
  {
    "id": 1678,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "纸船和风筝",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "松鼠和小熊是怎样成为好朋友的？",
    "correctMessage": "真棒！",
    "options": [
      "纸船和风筝传递友谊",
      "打架认识的",
      "老师介绍的",
      "一起上学"
    ],
    "answer": "纸船和风筝传递友谊"
  },
  {
    "id": 1679,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "风娃娃",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "风娃娃帮人们做了什么？",
    "correctMessage": "你太厉害啦！",
    "options": [
      "吹风车",
      "下雨",
      "下雪",
      "打雷"
    ],
    "answer": "吹风车"
  },
  {
    "id": 1680,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "狐假虎威",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "狐狸是怎样让老虎相信它的？",
    "correctMessage": "真棒！",
    "options": [
      "走在老虎前面，百兽都吓跑了",
      "和老虎打了一架",
      "请百兽来说话",
      "躲起来了"
    ],
    "answer": "走在老虎前面，百兽都吓跑了"
  },
  {
    "id": 1681,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "狐狸分奶酪",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "狐狸分奶酪的结果是什么？",
    "correctMessage": "继续保持！",
    "options": [
      "奶酪被狐狸吃光了",
      "两只小熊各得一半",
      "奶酪掉地上了",
      "分得很公平"
    ],
    "answer": "奶酪被狐狸吃光了"
  },
  {
    "id": 1682,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "纸船和风筝",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "松鼠和小熊吵架后谁先主动和好？",
    "correctMessage": "越来越棒！",
    "options": [
      "松鼠",
      "小熊",
      "狐狸",
      "小鸟"
    ],
    "answer": "松鼠"
  },
  {
    "id": 1683,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"狐假虎威\"的\"假\"是什么意思？",
    "correctMessage": "回答正确！",
    "options": [
      "借",
      "假的",
      "假装",
      "假期"
    ],
    "answer": "借"
  },
  {
    "id": 1684,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "狐假虎威",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "狐狸真的比老虎厉害。",
    "correctMessage": "真棒！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1685,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "狐狸分奶酪",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "狐狸是真心帮小熊分奶酪的。",
    "correctMessage": "真棒！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1686,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "纸船和风筝",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "松鼠和小熊是好朋友。",
    "correctMessage": "你真聪明！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1687,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "风娃娃",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "风娃娃只做好事，不做坏事。",
    "correctMessage": "完全正确！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1688,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "狐假虎威",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "狐狸___，摇头摆尾地走在老虎前面。",
    "correctMessage": "完全正确！",
    "answer": [
      "神气活现"
    ],
    "options": [
      "神气活现",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1689,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "狐狸分奶酪",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "两只小熊___地吵了起来。",
    "correctMessage": "好样的！",
    "answer": "为了一块奶酪",
    "options": [
      "为了一块奶酪",
      "为了一条小鱼",
      "为了一棵树",
      "为了一朵花"
    ]
  },
  {
    "id": 1690,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "纸船和风筝",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___顺着小溪漂到了小熊家门口。",
    "correctMessage": "你真聪明！",
    "answer": [
      "纸船"
    ],
    "options": [
      "纸船",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1691,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "风娃娃",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "风娃娃来到___上，看见风车慢慢转动。",
    "correctMessage": "加油加油！",
    "answer": [
      "田野"
    ],
    "options": [
      "田野",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1692,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "狐狸___地走在老虎前面。",
    "correctMessage": "继续保持！",
    "answer": [
      "大摇大摆"
    ],
    "options": [
      "大摇大摆",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1693,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "狐假虎威",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按顺序排列《狐假虎威》的故事：",
    "correctMessage": "完全正确！",
    "answer": [
      "老虎抓住狐狸",
      "狐狸骗老虎走在前面",
      "百兽看到老虎吓得逃跑",
      "老虎以为狐狸很厉害"
    ],
    "options": [
      "老虎抓住狐狸",
      "狐狸骗老虎走在前面",
      "百兽看到老虎吓得逃跑",
      "老虎以为狐狸很厉害"
    ]
  },
  {
    "id": 1694,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "纸船和风筝",
    "type": "drag_sort",
    "difficulty": "hard",
    "score": 30,
    "question": "按故事发展顺序排列：",
    "correctMessage": "你真聪明！",
    "answer": [
      "松鼠折纸船送给小熊",
      "小熊扎风筝送给松鼠",
      "两人吵架",
      "松鼠主动写信和好"
    ],
    "options": [
      "松鼠折纸船送给小熊",
      "小熊扎风筝送给松鼠",
      "两人吵架",
      "松鼠主动写信和好"
    ]
  },
  {
    "id": 1695,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "狐假虎威",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "老虎__你被狐狸骗啦__",
    "correctMessage": "你真聪明！",
    "answer": [
      "，",
      "！"
    ],
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1696,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "纸船和风筝",
    "type": "drag_punctuation",
    "difficulty": "medium",
    "score": 20,
    "question": "如果你愿意和好__就放一只风筝吧__",
    "correctMessage": "回答正确！",
    "answer": [
      "，",
      "！"
    ],
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1698,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "纸船和风筝",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将物品与用途连起来：",
    "correctMessage": "真棒！",
    "answer": [
      [
        "纸船",
        "风筝"
      ],
      [
        "松鼠送给小熊",
        "小熊送给松鼠"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1699,
    "grade": "2A",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "风娃娃",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将风的行为与结果连起来：",
    "correctMessage": "你太厉害啦！",
    "answer": [
      [
        "吹风车",
        "吹帆船",
        "吹风筝",
        "吹衣服"
      ],
      [
        "好事",
        "好事",
        "坏事",
        "坏事"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1701,
    "grade": "2A",
    "unit": "语文园地一",
    "subject": "综合复习",
    "knowledge": "部首查字法",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "\"狐\"字用部首查字法应查什么部首？",
    "correctMessage": "继续保持！",
    "answer": [
      "犭"
    ],
    "options": [
      "犭",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1702,
    "grade": "2A",
    "unit": "语文园地一",
    "subject": "综合复习",
    "knowledge": "成语积累",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___活现、___半疑。",
    "correctMessage": "好样的！",
    "answer": [
      "神气",
      "半信"
    ],
    "options": [
      "神气",
      "半信",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1703,
    "grade": "2A",
    "unit": "语文园地一",
    "subject": "综合复习",
    "knowledge": "口语交际",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "别人帮助你时，你应该说什么？",
    "correctMessage": "语文小达人！",
    "answer": [
      "谢谢"
    ],
    "options": [
      "谢谢",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1704,
    "grade": "2A",
    "unit": "语文园地一",
    "subject": "综合复习",
    "knowledge": "识字方法",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "部首查字法要先查部首，再查除去部首的笔画数。",
    "correctMessage": "加油加油！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1705,
    "grade": "2A",
    "unit": "语文园地一",
    "subject": "综合复习",
    "knowledge": "谚语",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将谚语上下句连起来：",
    "correctMessage": "完全正确！",
    "answer": [
      [
        "十年树木",
        "树高百尺",
        "树无根不长",
        "前人栽树"
      ],
      [
        "百年树人",
        "叶落归根",
        "人无志不立",
        "后人乘凉"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1706,
    "grade": "2A",
    "unit": "语文园地二",
    "subject": "综合复习",
    "knowledge": "形声字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪个字是形声字？",
    "correctMessage": "越来越棒！",
    "options": [
      "桐",
      "日",
      "月",
      "山"
    ],
    "answer": "桐"
  },
  {
    "id": 1707,
    "grade": "2A",
    "unit": "语文园地二",
    "subject": "综合复习",
    "knowledge": "古诗积累",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "___，万条垂下绿丝绦。",
    "correctMessage": "真棒！",
    "answer": "碧玉妆成一树高",
    "options": [
      "碧玉妆成一树高",
      "万条垂下绿丝绦",
      "不知细叶谁裁出",
      "二月春风似剪刀"
    ]
  },
  {
    "id": 1708,
    "grade": "2A",
    "unit": "语文园地二",
    "subject": "综合复习",
    "knowledge": "词语积累",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "将下面词语按ABCC式排列：",
    "correctMessage": "你真聪明！",
    "answer": [
      "金光闪闪",
      "白发苍苍",
      "得意洋洋",
      "议论纷纷"
    ],
    "options": [
      "金光闪闪",
      "白发苍苍",
      "得意洋洋",
      "议论纷纷"
    ]
  },
  {
    "id": 1709,
    "grade": "2A",
    "unit": "语文园地二",
    "subject": "综合复习",
    "knowledge": "部首查字法",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"杨\"字的部首是什么？",
    "correctMessage": "语文小达人！",
    "options": [
      "木",
      "扌",
      "日",
      "月"
    ],
    "answer": "木"
  },
  {
    "id": 1710,
    "grade": "2A",
    "unit": "语文园地二",
    "subject": "综合复习",
    "knowledge": "成语",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___满园、___争艳。",
    "correctMessage": "语文小达人！",
    "answer": [
      "春色",
      "百花"
    ],
    "options": [
      "春色",
      "百花",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1711,
    "grade": "2A",
    "unit": "语文园地三",
    "subject": "综合复习",
    "knowledge": "同音字",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "\"在\"和\"再\"中表示又一次的是哪个？",
    "correctMessage": "你真聪明！",
    "options": [
      "再",
      "在",
      "载",
      "栽"
    ],
    "answer": "再"
  },
  {
    "id": 1712,
    "grade": "2A",
    "unit": "语文园地三",
    "subject": "综合复习",
    "knowledge": "日记格式",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "写日记时第一行要写日期和天气。",
    "correctMessage": "继续保持！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1713,
    "grade": "2A",
    "unit": "语文园地三",
    "subject": "综合复习",
    "knowledge": "古诗积累",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___谁裁出，二月春风似剪刀。",
    "correctMessage": "越来越棒！",
    "answer": [
      "不知细叶"
    ],
    "options": [
      "不知细叶",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1714,
    "grade": "2A",
    "unit": "语文园地三",
    "subject": "综合复习",
    "knowledge": "成语",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将成语与意思连起来：",
    "correctMessage": "越来越棒！",
    "answer": [
      [
        "自言自语",
        "半信半疑",
        "大摇大摆",
        "神气活现"
      ],
      [
        "自己对自己说",
        "有点相信又有点怀疑",
        "走路摇摇摆摆",
        "自以为很了不起"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1715,
    "grade": "2A",
    "unit": "语文园地三",
    "subject": "综合复习",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "今天__我和妈妈去公园玩__真开心啊__",
    "correctMessage": "越来越棒！",
    "answer": [
      "，",
      "，",
      "！"
    ],
    "options": [
      "，",
      "。",
      "？",
      "！",
      "、",
      "：",
      "；",
      "“",
      "”"
    ]
  },
  {
    "id": 1716,
    "grade": "2A",
    "unit": "语文园地四",
    "subject": "综合复习",
    "knowledge": "词语分类",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "将词语按「描写景色」分类排列：",
    "correctMessage": "回答正确！",
    "answer": [
      "山清水秀",
      "风景如画",
      "名胜古迹",
      "一枝独秀"
    ],
    "options": [
      "山清水秀",
      "风景如画",
      "名胜古迹",
      "一枝独秀"
    ]
  },
  {
    "id": 1717,
    "grade": "2A",
    "unit": "语文园地四",
    "subject": "综合复习",
    "knowledge": "多音字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"好客\"的\"好\"读什么？",
    "correctMessage": "真棒！",
    "options": [
      "hǎo",
      "hào",
      "háo",
      "hāo"
    ],
    "answer": "hào"
  },
  {
    "id": 1718,
    "grade": "2A",
    "unit": "语文园地四",
    "subject": "综合复习",
    "knowledge": "名言警句",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___甲天下。",
    "correctMessage": "真棒！",
    "answer": [
      "桂林山水"
    ],
    "options": [
      "桂林山水",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1720,
    "grade": "2A",
    "unit": "语文园地四",
    "subject": "综合复习",
    "knowledge": "部首查字法",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"潭\"字除去部首有几画？",
    "correctMessage": "好样的！",
    "options": [
      "12画",
      "10画",
      "8画",
      "15画"
    ],
    "answer": "12画"
  },
  {
    "id": 1721,
    "grade": "2A",
    "unit": "语文园地五",
    "subject": "综合复习",
    "knowledge": "词语搭配",
    "type": "match",
    "difficulty": "hard",
    "score": 30,
    "question": "将词语正确搭配：",
    "correctMessage": "真棒！",
    "answer": [
      [
        "细长的",
        "雪白的",
        "茂密的",
        "绿色的"
      ],
      [
        "葫芦藤",
        "小花",
        "枝叶",
        "凉棚"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1722,
    "grade": "2A",
    "unit": "语文园地五",
    "subject": "综合复习",
    "knowledge": "寓言故事",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"揠苗助长\"出自哪个时期的故事？",
    "correctMessage": "继续保持！",
    "options": [
      "古代寓言",
      "现代故事",
      "外国童话",
      "神话传说"
    ],
    "answer": "古代寓言"
  },
  {
    "id": 1723,
    "grade": "2A",
    "unit": "语文园地五",
    "subject": "综合复习",
    "knowledge": "成语理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"揠苗助长\"比喻违反事物发展规律，急于求成。",
    "correctMessage": "越来越棒！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1724,
    "grade": "2A",
    "unit": "语文园地五",
    "subject": "综合复习",
    "knowledge": "古诗积累",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___皆图画，___不文章。",
    "correctMessage": "好样的！",
    "answer": [
      "有山",
      "无水"
    ],
    "options": [
      "有山",
      "无水",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1725,
    "grade": "2A",
    "unit": "语文园地五",
    "subject": "综合复习",
    "knowledge": "标点符号",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "天不过井口那么大__还用飞那么远吗__",
    "correctMessage": "好样的！",
    "answer": [
      [
        "第一个空",
        "，"
      ],
      [
        "第二个空",
        "？"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1726,
    "grade": "2A",
    "unit": "语文园地六",
    "subject": "综合复习",
    "knowledge": "多音字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"困难\"的\"难\"读什么？",
    "correctMessage": "真棒！",
    "options": [
      "nán",
      "nàn",
      "nǎn",
      "nāng"
    ],
    "answer": "nán"
  },
  {
    "id": 1727,
    "grade": "2A",
    "unit": "语文园地六",
    "subject": "综合复习",
    "knowledge": "词语积累",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___独放不是春，___齐放春满园。",
    "correctMessage": "回答正确！",
    "answer": [
      "一花",
      "百花"
    ],
    "options": [
      "一花",
      "百花",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1728,
    "grade": "2A",
    "unit": "语文园地六",
    "subject": "综合复习",
    "knowledge": "陈述与感叹",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"多么幸福啊！\"这是一个感叹句。",
    "correctMessage": "完全正确！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1729,
    "grade": "2A",
    "unit": "语文园地六",
    "subject": "综合复习",
    "knowledge": "部首查字法",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "按部首查字法的步骤排列：",
    "correctMessage": "完全正确！",
    "answer": [
      "确定部首",
      "数部首笔画",
      "查部首目录",
      "数剩余笔画",
      "找到字"
    ],
    "options": [
      "确定部首",
      "数部首笔画",
      "查部首目录",
      "数剩余笔画",
      "找到字"
    ]
  },
  {
    "id": 1730,
    "grade": "2A",
    "unit": "语文园地六",
    "subject": "综合复习",
    "knowledge": "名言",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将名言与出处连起来：",
    "correctMessage": "你太厉害啦！",
    "answer": [
      [
        "有志者事竟成",
        "志当存高远",
        "穷且益坚",
        "不坠青云之志"
      ],
      [
        "《后汉书》",
        "诸葛亮",
        "王勃",
        "王勃"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1731,
    "grade": "2A",
    "unit": "语文园地七",
    "subject": "综合复习",
    "knowledge": "拟人句",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下面哪句是拟人句？",
    "correctMessage": "越来越棒！",
    "options": [
      "雾是个淘气的孩子",
      "天无边无际",
      "日月潭很深",
      "葡萄一大串一大串"
    ],
    "answer": "雾是个淘气的孩子"
  },
  {
    "id": 1732,
    "grade": "2A",
    "unit": "语文园地七",
    "subject": "综合复习",
    "knowledge": "成语",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___交加、___刺骨。",
    "correctMessage": "完全正确！",
    "answer": [
      "风雪",
      "寒风"
    ],
    "options": [
      "风雪",
      "寒风",
      "天",
      "地",
      "人",
      "日"
    ]
  },
  {
    "id": 1733,
    "grade": "2A",
    "unit": "语文园地七",
    "subject": "综合复习",
    "knowledge": "天气成语",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将天气成语分类：",
    "correctMessage": "真棒！",
    "answer": [
      [
        "云开雾散",
        "微风习习",
        "冰天雪地",
        "风雨交加"
      ],
      [
        "晴天",
        "微风",
        "寒冷",
        "恶劣天气"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1734,
    "grade": "2A",
    "unit": "语文园地七",
    "subject": "综合复习",
    "knowledge": "口语交际",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "向别人请教问题时，应该怎么做？",
    "correctMessage": "真棒！",
    "options": [
      "有礼貌地提问",
      "大声喊叫",
      "不理别人",
      "自己猜"
    ],
    "answer": "有礼貌地提问"
  },
  {
    "id": 1735,
    "grade": "2A",
    "unit": "语文园地七",
    "subject": "综合复习",
    "knowledge": "标点",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "你知道吗__雾把大海藏起来了__",
    "correctMessage": "加油加油！",
    "answer": [
      [
        "第一个空",
        "，"
      ],
      [
        "第二个空",
        "。"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1736,
    "grade": "2A",
    "unit": "语文园地八",
    "subject": "综合复习",
    "knowledge": "拟声词",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "下面哪个是拟声词？",
    "correctMessage": "语文小达人！",
    "options": [
      "哗啦哗啦",
      "美丽",
      "高兴",
      "跑"
    ],
    "answer": "哗啦哗啦"
  },
  {
    "id": 1737,
    "grade": "2A",
    "unit": "语文园地八",
    "subject": "综合复习",
    "knowledge": "成语故事",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___，虎不知其然也。",
    "correctMessage": "真棒！",
    "answer": [
      "狐假虎威"
    ],
    "options": [
      "狐假虎威",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1738,
    "grade": "2A",
    "unit": "语文园地八",
    "subject": "综合复习",
    "knowledge": "词语分类",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将词语按动物分类：",
    "correctMessage": "完全正确！",
    "answer": [
      [
        "狼吞虎咽",
        "龙飞凤舞",
        "鸡鸣狗吠",
        "惊弓之鸟"
      ],
      [
        "含狼和虎",
        "含龙和凤",
        "含鸡和狗",
        "含鸟"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1739,
    "grade": "2A",
    "unit": "语文园地八",
    "subject": "综合复习",
    "knowledge": "ABB式词语",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "按ABB式排列：",
    "correctMessage": "加油加油！",
    "answer": [
      "懒洋洋",
      "绿油油",
      "红彤彤",
      "金灿灿"
    ],
    "options": [
      "懒洋洋",
      "绿油油",
      "红彤彤",
      "金灿灿"
    ]
  },
  {
    "id": 1740,
    "grade": "2A",
    "unit": "语文园地八",
    "subject": "综合复习",
    "knowledge": "名言警句",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___不在年高。",
    "correctMessage": "语文小达人！",
    "answer": [
      "有志"
    ],
    "options": [
      "有志",
      "天",
      "地",
      "人",
      "日",
      "月"
    ]
  },
  {
    "id": 1741,
    "grade": "2A",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "安徒生童话",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将童话故事与相关内容连起来：",
    "correctMessage": "真棒！",
    "answer": [
      [
        "《丑小鸭》作者",
        "安徒生"
      ],
      [
        "《格林童话》作者",
        "格林兄弟"
      ],
      [
        "丑小鸭变成了",
        "白天鹅"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1742,
    "grade": "2A",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "安徒生童话",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将《卖火柴的小女孩》相关内容连起来：",
    "correctMessage": "越来越棒！",
    "answer": [
      [
        "小女孩擦火柴次数",
        "五次"
      ],
      [
        "第一次看到",
        "大火炉"
      ],
      [
        "最后看到",
        "奶奶"
      ]
    ],
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1743,
    "grade": "2A",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "安徒生童话",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《皇帝的新装》中皇帝最后发现自己没穿衣服。",
    "correctMessage": "真棒！",
    "answer": "对",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1744,
    "grade": "2A",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "格林童话",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《白雪公主》中，皇后用什么害白雪公主？",
    "correctMessage": "好样的！",
    "options": [
      "毒苹果",
      "毒酒",
      "匕首",
      "绳子"
    ],
    "answer": "毒苹果"
  },
  {
    "id": 1745,
    "grade": "2A",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "格林童话",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《灰姑娘》的水晶鞋最后被姐姐穿上了。",
    "correctMessage": "好样的！",
    "answer": "错",
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 1746,
    "grade": "2A",
    "unit": "课外拓展",
    "subject": "课文阅读",
    "knowledge": "愿望的实现",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《愿望的实现》中爸爸和儿子互换身份后觉得怎样？",
    "correctMessage": "加油加油！",
    "options": [
      "都不开心",
      "都很开心",
      "爸爸开心",
      "儿子开心"
    ],
    "answer": "都不开心"
  },
  {
    "id": 1747,
    "grade": "2A",
    "unit": "课外拓展",
    "subject": "课文阅读",
    "knowledge": "七色花",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《七色花》中最后一瓣花瓣用来做了什么？",
    "correctMessage": "你太厉害啦！",
    "options": [
      "帮助残疾男孩",
      "买玩具",
      "去北极",
      "修花瓶"
    ],
    "answer": "帮助残疾男孩"
  },
  {
    "id": 1748,
    "grade": "2A",
    "unit": "课外拓展",
    "subject": "古诗文",
    "knowledge": "赠汪伦",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"桃花潭水深千尺\"的下一句是什么？",
    "correctMessage": "继续保持！",
    "options": [
      "不及汪伦送我情",
      "疑是银河落九天",
      "春风吹又生",
      "处处闻啼鸟"
    ],
    "answer": "不及汪伦送我情"
  },
  {
    "id": 1749,
    "grade": "2A",
    "unit": "课外拓展",
    "subject": "古诗文",
    "knowledge": "草",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"离离原上草\"的下一句是什么？",
    "correctMessage": "真棒！",
    "options": [
      "一岁一枯荣",
      "春风吹又生",
      "野火烧不尽",
      "萋萋满别情"
    ],
    "answer": "一岁一枯荣"
  },
  {
    "id": 1750,
    "grade": "2A",
    "unit": "课外拓展",
    "subject": "古诗文",
    "knowledge": "宿新市徐公店",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"儿童急走追黄蝶\"的下一句是什么？",
    "correctMessage": "加油加油！",
    "options": [
      "飞入菜花无处寻",
      "忙趁东风放纸鸢",
      "忽然闭口立",
      "歌声振林樾"
    ],
    "answer": "飞入菜花无处寻"
  },
  {
    "id": 1751,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "古诗文",
    "knowledge": "作者识记",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《村居》的作者是谁？",
    "options": [
      "高鼎",
      "李白",
      "杜甫",
      "白居易"
    ],
    "answer": "高鼎",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1752,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "古诗文",
    "knowledge": "诗句理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"草长莺飞二月天\"描写的是什么季节？",
    "options": [
      "春天",
      "夏天",
      "秋天",
      "冬天"
    ],
    "answer": "春天",
    "correctMessage": "真棒！"
  },
  {
    "id": 1753,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"拂堤杨柳醉春烟\"的上一句是什么？",
    "options": [
      "草长莺飞二月天",
      "碧玉妆成一树高",
      "两个黄鹂鸣翠柳",
      "拂堤杨柳醉春烟"
    ],
    "answer": "草长莺飞二月天",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1754,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "\"碧玉妆成一树高\"中\"妆\"是什么意思？",
    "options": [
      "打扮",
      "化妆台",
      "假装",
      "装饰品"
    ],
    "answer": "打扮",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1755,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《找春天》中，孩子们在哪里找到了春天？",
    "options": [
      "大自然中",
      "书本里",
      "教室里",
      "家里"
    ],
    "answer": "大自然中",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1756,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "课文人物",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《开满鲜花的小路》中，谁收到了一包花籽？",
    "options": [
      "鼹鼠",
      "松鼠",
      "兔子",
      "刺猬"
    ],
    "answer": "鼹鼠",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1757,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"春天来了\"这句话应该用什么标点？",
    "options": [
      "感叹号",
      "问号",
      "逗号",
      "省略号"
    ],
    "answer": "感叹号",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1758,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"村\"和\"林\"都是什么偏旁？",
    "options": [
      "木字旁",
      "土字旁",
      "人字旁",
      "口字旁"
    ],
    "answer": "木字旁",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1759,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "词语积累",
    "knowledge": "组词",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"春\"可以组成哪个词？",
    "options": [
      "春天",
      "夏天",
      "秋天",
      "冬天"
    ],
    "answer": "春天",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1760,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文人物",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《雷锋叔叔，你在哪里》中，我们要学习雷锋的什么品质？",
    "options": [
      "助人为乐",
      "聪明伶俐",
      "勇敢无畏",
      "努力学习"
    ],
    "answer": "助人为乐",
    "correctMessage": "好样的！"
  },
  {
    "id": 1761,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《千人糕》告诉我们什么道理？",
    "options": [
      "很多东西需要很多人的劳动",
      "糕很好吃",
      "要多买糕",
      "做糕很容易"
    ],
    "answer": "很多东西需要很多人的劳动",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1762,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "词语积累",
    "knowledge": "近义词",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"温暖\"的近义词是什么？",
    "options": [
      "暖和",
      "寒冷",
      "凉爽",
      "炎热"
    ],
    "answer": "暖和",
    "correctMessage": "真棒！"
  },
  {
    "id": 1763,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "识字写字",
    "knowledge": "拼音运用",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "读拼音：fēnɡ lì，正确写法是？",
    "options": [
      "锋利",
      "风力",
      "丰利",
      "峰立"
    ],
    "answer": "锋利",
    "correctMessage": "真棒！"
  },
  {
    "id": 1765,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"神州\"指的是什么？",
    "options": [
      "中国",
      "月球",
      "火星",
      "地球"
    ],
    "answer": "中国",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1766,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "传统文化",
    "knowledge": "传统节日",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "哪个节日有吃粽子的习俗？",
    "options": [
      "端午节",
      "春节",
      "中秋节",
      "元宵节"
    ],
    "answer": "端午节",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1767,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "传统文化",
    "knowledge": "传统节日",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "元宵节一般吃什么？",
    "options": [
      "元宵",
      "粽子",
      "月饼",
      "饺子"
    ],
    "answer": "元宵",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1768,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "传统文化",
    "knowledge": "传统文化常识",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"贝\"在古代被用作什么？",
    "options": [
      "钱币",
      "食物",
      "玩具",
      "武器"
    ],
    "answer": "钱币",
    "correctMessage": "好样的！"
  },
  {
    "id": 1769,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "词语积累",
    "knowledge": "组词",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"贝\"字旁的字大多和什么有关？",
    "options": [
      "钱财",
      "树木",
      "水",
      "火"
    ],
    "answer": "钱财",
    "correctMessage": "真棒！"
  },
  {
    "id": 1770,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《彩色的梦》中，\"我\"用铅笔画出了什么？",
    "options": [
      "彩色的世界",
      "黑白的世界",
      "灰色的世界",
      "红色的世界"
    ],
    "answer": "彩色的世界",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1771,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文人物",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《枫树上的喜鹊》中，喜鹊住在哪里？",
    "options": [
      "枫树上",
      "杨树上",
      "柳树上",
      "松树上"
    ],
    "answer": "枫树上",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1772,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"这真是太好啦\"应该用什么标点？",
    "options": [
      "感叹号",
      "句号",
      "问号",
      "逗号"
    ],
    "answer": "感叹号",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1773,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "词语积累",
    "knowledge": "AABB式词语",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下列哪个是AABB式词语？",
    "options": [
      "高高兴兴",
      "高兴",
      "快乐",
      "开心"
    ],
    "answer": "高高兴兴",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1774,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《亡羊补牢》中，那个人后来怎么样了？",
    "options": [
      "修好了羊圈",
      "继续丢羊",
      "卖了羊",
      "不管了"
    ],
    "answer": "修好了羊圈",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1775,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"揠苗助长\"告诉我们的道理是什么？",
    "options": [
      "做事不能急于求成",
      "要多种庄稼",
      "要和邻居比赛",
      "要多浇水"
    ],
    "answer": "做事不能急于求成",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1776,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "\"亡羊补牢\"中\"亡\"是什么意思？",
    "options": [
      "丢失",
      "死亡",
      "逃跑",
      "生病"
    ],
    "answer": "丢失",
    "correctMessage": "好样的！"
  },
  {
    "id": 1777,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "词语积累",
    "knowledge": "近义词",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "\"劝告\"的近义词是什么？",
    "options": [
      "劝说",
      "命令",
      "斥责",
      "表扬"
    ],
    "answer": "劝说",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1778,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "语言表达",
    "knowledge": "口语表达",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "别人做错事时，你应该怎么说？",
    "options": [
      "没关系，下次注意",
      "你真笨",
      "活该",
      "不理你"
    ],
    "answer": "没关系，下次注意",
    "correctMessage": "真棒！"
  },
  {
    "id": 1779,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《雷雨》中，雷雨前天气有什么变化？",
    "options": [
      "乌云密布",
      "阳光明媚",
      "大雪纷飞",
      "微风习习"
    ],
    "answer": "乌云密布",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1780,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《要是你在野外迷了路》，用什么可以辨别方向？",
    "options": [
      "北极星",
      "月亮",
      "云朵",
      "彩虹"
    ],
    "answer": "北极星",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1781,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "在太空中，宇航员怎么睡觉？",
    "options": [
      "在睡袋里绑着睡",
      "躺在床上睡",
      "站着睡",
      "不用睡"
    ],
    "answer": "在睡袋里绑着睡",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1782,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "传统文化",
    "knowledge": "二十四节气",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "哪个节气表示天气开始变热？",
    "options": [
      "立夏",
      "立春",
      "立秋",
      "立冬"
    ],
    "answer": "立夏",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1783,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "语言表达",
    "knowledge": "连词成句",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下列句子正确的是？",
    "options": [
      "我在家里看书。",
      "看书我在家里。",
      "家里看我在书。",
      "在看书我家里。"
    ],
    "answer": "我在家里看书。",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1784,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文人物",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《大象的耳朵》中，大象的耳朵有什么特点？",
    "options": [
      "像扇子一样大",
      "很小",
      "很长",
      "很尖"
    ],
    "answer": "像扇子一样大",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1785,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《蜘蛛开店》中，蜘蛛卖了什么？",
    "options": [
      "口罩",
      "帽子",
      "衣服",
      "鞋子"
    ],
    "answer": "口罩",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1786,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《青蛙卖泥塘》最后怎么样了？",
    "options": [
      "青蛙不卖泥塘了",
      "青蛙卖掉了",
      "泥塘干了",
      "没人买"
    ],
    "answer": "青蛙不卖泥塘了",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1787,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "词语积累",
    "knowledge": "ABB式词语",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下列哪个是ABB式词语？",
    "options": [
      "绿油油",
      "绿色",
      "绿绿的",
      "绿叶"
    ],
    "answer": "绿油油",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1788,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "词语积累",
    "knowledge": "反义词",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"大\"的反义词是什么？",
    "options": [
      "小",
      "多",
      "长",
      "胖"
    ],
    "answer": "小",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1789,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《祖先的摇篮》中，祖先的摇篮是什么？",
    "options": [
      "原始森林",
      "大海",
      "草原",
      "山顶"
    ],
    "answer": "原始森林",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1790,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《后羿射日》中，后羿射下了几个太阳？",
    "options": [
      "九个",
      "十个",
      "一个",
      "三个"
    ],
    "answer": "九个",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1791,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "《当世界年纪还小的时候》，世界一开始是什么样的？",
    "options": [
      "很混乱",
      "很有秩序",
      "很热闹",
      "很安静"
    ],
    "answer": "很混乱",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1792,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "词语积累",
    "knowledge": "反义词",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"黑暗\"的反义词是什么？",
    "options": [
      "光明",
      "白天",
      "明亮",
      "白色"
    ],
    "answer": "光明",
    "correctMessage": "好样的！"
  },
  {
    "id": 1793,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "识字写字",
    "knowledge": "多音字",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "\"长\"在\"长江\"中读什么？",
    "options": [
      "cháng",
      "zhǎng",
      "cáng",
      "zàng"
    ],
    "answer": "cháng",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1794,
    "grade": "2B",
    "unit": "语文园地一",
    "subject": "词语积累",
    "knowledge": "词语搭配",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "一（  ）鲜花",
    "options": [
      "束",
      "个",
      "只",
      "条"
    ],
    "answer": "束",
    "correctMessage": "真棒！"
  },
  {
    "id": 1795,
    "grade": "2B",
    "unit": "语文园地二",
    "subject": "词语积累",
    "knowledge": "近义词",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"著名\"的近义词是什么？",
    "options": [
      "有名",
      "无名",
      "普通",
      "平凡"
    ],
    "answer": "有名",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1796,
    "grade": "2B",
    "unit": "语文园地三",
    "subject": "传统文化",
    "knowledge": "二十四节气",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "一年有多少个节气？",
    "options": [
      "24个",
      "12个",
      "36个",
      "48个"
    ],
    "answer": "24个",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1797,
    "grade": "2B",
    "unit": "语文园地四",
    "subject": "词语积累",
    "knowledge": "量词搭配",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "一（  ）马",
    "options": [
      "匹",
      "头",
      "只",
      "条"
    ],
    "answer": "匹",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1798,
    "grade": "2B",
    "unit": "语文园地五",
    "subject": "语言表达",
    "knowledge": "礼貌用语",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "不小心踩到别人，应该说什么？",
    "options": [
      "对不起",
      "没关系",
      "谢谢",
      "你好"
    ],
    "answer": "对不起",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1799,
    "grade": "2B",
    "unit": "语文园地六",
    "subject": "词语积累",
    "knowledge": "ABAB式词语",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "下列哪个是ABAB式？",
    "options": [
      "火红火红",
      "红红",
      "红火",
      "火红"
    ],
    "answer": "火红火红",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1800,
    "grade": "2B",
    "unit": "语文园地七",
    "subject": "语言表达",
    "knowledge": "病句修改",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "哪个句子是正确的？",
    "options": [
      "我吃了一个大苹果。",
      "我苹果吃了一个大。",
      "吃了一个大我苹果。",
      "苹果大一个我吃了。"
    ],
    "answer": "我吃了一个大苹果。",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1801,
    "grade": "2B",
    "unit": "语文园地八",
    "subject": "课文阅读",
    "knowledge": "故事情节",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "读故事时，最重要的是？",
    "options": [
      "理解故事内容",
      "数字数",
      "找生字",
      "背下来"
    ],
    "answer": "理解故事内容",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1802,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "必读书目",
    "knowledge": "故事人物",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《神笔马良》中，马良用什么画画？",
    "options": [
      "神笔",
      "毛笔",
      "铅笔",
      "钢笔"
    ],
    "answer": "神笔",
    "correctMessage": "好样的！"
  },
  {
    "id": 1803,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "必读书目",
    "knowledge": "故事情节",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "马良用神笔给穷人画了什么？",
    "options": [
      "粮食和农具",
      "金银财宝",
      "玩具",
      "糖果"
    ],
    "answer": "粮食和农具",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1804,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "传统文化",
    "knowledge": "传统节日",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "中秋节有什么习俗？",
    "options": [
      "吃月饼赏月",
      "吃粽子",
      "吃元宵",
      "放鞭炮"
    ],
    "answer": "吃月饼赏月",
    "correctMessage": "好样的！"
  },
  {
    "id": 1805,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "传统文化",
    "knowledge": "传统文化常识",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "端午节是为了纪念谁？",
    "options": [
      "屈原",
      "李白",
      "杜甫",
      "孔子"
    ],
    "answer": "屈原",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1806,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "古诗文",
    "knowledge": "诗句理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"万条垂下绿丝绦\"描写的是什么？",
    "options": [
      "柳树",
      "杨树",
      "松树",
      "桃树"
    ],
    "answer": "柳树",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1807,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "《一匹出色的马》中，\"马\"其实是什么？",
    "options": [
      "一根柳枝",
      "一匹真的马",
      "一辆车",
      "玩具马"
    ],
    "answer": "一根柳枝",
    "correctMessage": "真棒！"
  },
  {
    "id": 1808,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"铜\"字的偏旁是什么？",
    "options": [
      "钅",
      "木",
      "水",
      "火"
    ],
    "answer": "钅",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1809,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "词语积累",
    "knowledge": "词语搭配",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "（  ）的天空",
    "options": [
      "蓝蓝",
      "绿绿",
      "红红",
      "黄黄"
    ],
    "answer": "蓝蓝",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1810,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "《画杨桃》告诉我们要？",
    "options": [
      "从不同角度看问题",
      "只画正面",
      "只画侧面",
      "不用认真画"
    ],
    "answer": "从不同角度看问题",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1811,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"乌\"和\"鸟\"的区别是什么？",
    "options": [
      "乌没有点，鸟有点",
      "一样",
      "乌有角",
      "鸟没眼睛"
    ],
    "answer": "乌没有点，鸟有点",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1812,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《小毛虫》最后变成了什么？",
    "options": [
      "蝴蝶",
      "蜻蜓",
      "蜜蜂",
      "飞蛾"
    ],
    "answer": "蝴蝶",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1813,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "后羿射日是为了什么？",
    "options": [
      "让人们好好生活",
      "好玩",
      "比赛",
      "练习"
    ],
    "answer": "让人们好好生活",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1814,
    "grade": "2B",
    "unit": "语文园地一",
    "subject": "词语积累",
    "knowledge": "组词",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"花\"可以组成哪个词？",
    "options": [
      "花朵",
      "花香",
      "花园",
      "以上都是"
    ],
    "answer": "以上都是",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1815,
    "grade": "2B",
    "unit": "语文园地二",
    "subject": "识字写字",
    "knowledge": "同音字",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "\"风\"和\"锋\"，哪个表示锐利？",
    "options": [
      "锋",
      "风",
      "封",
      "峰"
    ],
    "answer": "锋",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1816,
    "grade": "2B",
    "unit": "语文园地三",
    "subject": "传统文化",
    "knowledge": "传统节日",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "春节人们一般会做什么？",
    "options": [
      "贴春联放鞭炮",
      "吃月饼",
      "吃粽子",
      "吃元宵"
    ],
    "answer": "贴春联放鞭炮",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1817,
    "grade": "2B",
    "unit": "语文园地四",
    "subject": "词语积累",
    "knowledge": "词语归类",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "哪个不是水果？",
    "options": [
      "白菜",
      "苹果",
      "香蕉",
      "橘子"
    ],
    "answer": "白菜",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1818,
    "grade": "2B",
    "unit": "语文园地五",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"你吃了吗\"应该用什么标点？",
    "options": [
      "问号",
      "句号",
      "感叹号",
      "省略号"
    ],
    "answer": "问号",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1819,
    "grade": "2B",
    "unit": "语文园地六",
    "subject": "识字写字",
    "knowledge": "笔顺规则",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"口\"字有几笔？",
    "options": [
      "三笔",
      "两笔",
      "四笔",
      "五笔"
    ],
    "answer": "三笔",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1820,
    "grade": "2B",
    "unit": "语文园地七",
    "subject": "语言表达",
    "knowledge": "口语表达",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "介绍自己时，应该先说什么？",
    "options": [
      "我叫什么名字",
      "我几岁了",
      "我喜欢什么",
      "我住在哪里"
    ],
    "answer": "我叫什么名字",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1821,
    "grade": "2B",
    "unit": "语文园地八",
    "subject": "词语积累",
    "knowledge": "近义词",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "\"漂亮\"的近义词是什么？",
    "options": [
      "美丽",
      "丑陋",
      "普通",
      "一般"
    ],
    "answer": "美丽",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1822,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "必读书目",
    "knowledge": "故事人物",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "《神笔马良》中，马良为什么不给皇帝画画？",
    "options": [
      "皇帝是坏人",
      "他不喜欢皇帝",
      "他累了",
      "他画不出"
    ],
    "answer": "皇帝是坏人",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1823,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "课外阅读",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "读书时遇到不认识的字怎么办？",
    "options": [
      "查字典",
      "跳过不管",
      "乱猜",
      "问电脑"
    ],
    "answer": "查字典",
    "correctMessage": "好样的！"
  },
  {
    "id": 1824,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "语言表达",
    "knowledge": "看图说话",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "看图说话时，最重要的是？",
    "options": [
      "观察图画内容",
      "随便说",
      "只讲故事",
      "只认字"
    ],
    "answer": "观察图画内容",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1825,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "传统文化",
    "knowledge": "二十四节气",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "清明节一般在哪个季节？",
    "options": [
      "春季",
      "夏季",
      "秋季",
      "冬季"
    ],
    "answer": "春季",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1826,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "古诗文",
    "knowledge": "古诗背诵",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《村居》描写的是夏天的景色。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1827,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《找春天》中孩子们是在书本里找到春天的。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1828,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "古诗文",
    "knowledge": "作者识记",
    "type": "truefalse",
    "difficulty": "hard",
    "score": 30,
    "question": "《咏柳》是唐代诗人贺知章写的。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1829,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"村\"和\"材\"是形近字。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1830,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文人物",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "雷锋叔叔是助人为乐的好榜样。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1831,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "千人糕是一个人做的。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1832,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "词语积累",
    "knowledge": "反义词",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"温暖\"和\"寒冷\"是反义词。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1833,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "传统文化",
    "knowledge": "传统节日",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "元宵节有赏灯猜谜的习俗。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1834,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"贝\"字旁的字大多与钱财有关。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "真棒！"
  },
  {
    "id": 1835,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "传统文化",
    "knowledge": "传统文化常识",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"神州\"指的是月球。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1836,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "《彩色的梦》中\"我\"用蜡笔画画。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "真棒！"
  },
  {
    "id": 1837,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "词语积累",
    "knowledge": "AABB式词语",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"开心开心\"是AABB式词语。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1838,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"亡羊补牢\"的意思是事情做错了要赶快补救。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1839,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "揠苗助长让禾苗长得更快更好。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1840,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "词语积累",
    "knowledge": "反义词",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"快\"的反义词是\"慢\"。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "回答正确！"
  },
  {
    "id": 1841,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "在野外可以用太阳辨别方向。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1842,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "在太空中宇航员可以像在地球上一样走路。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "好样的！"
  },
  {
    "id": 1843,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文人物",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "《蜘蛛开店》中蜘蛛最后开了一家袜子店。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1844,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "青蛙卖掉泥塘后搬到了城里。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1845,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "词语积累",
    "knowledge": "ABB式词语",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "\"绿油油\"和\"红通通\"都是ABB式词语。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1846,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "后羿把十个太阳都射下来了。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1847,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《祖先的摇篮》中的摇篮指的是海洋。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1848,
    "grade": "2B",
    "unit": "语文园地一",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "陈述句末尾应该用句号。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1849,
    "grade": "2B",
    "unit": "语文园地二",
    "subject": "词语积累",
    "knowledge": "近义词",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "\"连忙\"和\"赶快\"是近义词。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1850,
    "grade": "2B",
    "unit": "语文园地三",
    "subject": "传统文化",
    "knowledge": "二十四节气",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "一年有24个节气。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1851,
    "grade": "2B",
    "unit": "语文园地四",
    "subject": "词语积累",
    "knowledge": "量词搭配",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"一头牛\"的说法是正确的。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1852,
    "grade": "2B",
    "unit": "语文园地五",
    "subject": "语言表达",
    "knowledge": "礼貌用语",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "对长辈说话要有礼貌。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1853,
    "grade": "2B",
    "unit": "语文园地六",
    "subject": "识字写字",
    "knowledge": "多音字",
    "type": "truefalse",
    "difficulty": "hard",
    "score": 30,
    "question": "\"好\"在\"好奇\"中读hǎo。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1854,
    "grade": "2B",
    "unit": "语文园地七",
    "subject": "语言表达",
    "knowledge": "病句修改",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "\"我昨天去了公园\"是正确的句子。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1855,
    "grade": "2B",
    "unit": "语文园地八",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "\"日积月累\"就是每天积累一点点。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "好样的！"
  },
  {
    "id": 1856,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "必读书目",
    "knowledge": "故事人物",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "马良的神笔是别人送的。",
    "options": [
      "对",
      "错"
    ],
    "answer": "错",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1857,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "传统文化",
    "knowledge": "传统节日",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "春节是中国的传统节日。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "好样的！"
  },
  {
    "id": 1858,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "阅读理解",
    "knowledge": "课外阅读",
    "type": "truefalse",
    "difficulty": "hard",
    "score": 30,
    "question": "读书时轻声读比大声喊读效果好。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1859,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "《大象的耳朵》中大象一开始不喜欢自己的大耳朵。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "加油加油！"
  },
  {
    "id": 1860,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "传统文化",
    "knowledge": "二十四节气",
    "type": "truefalse",
    "difficulty": "medium",
    "score": 20,
    "question": "谷雨是春季的最后一个节气。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1861,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "\"烧\"字的偏旁是火字旁。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "继续保持！"
  },
  {
    "id": 1862,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "语言表达",
    "knowledge": "礼貌用语",
    "type": "truefalse",
    "difficulty": "easy",
    "score": 10,
    "question": "接受别人的礼物时应该说谢谢。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1863,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "故事情节",
    "type": "truefalse",
    "difficulty": "hard",
    "score": 30,
    "question": "《后羿射日》是一个神话故事。",
    "options": [
      "对",
      "错"
    ],
    "answer": "对",
    "correctMessage": "完全正确！"
  },
  {
    "id": 1864,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "古诗文",
    "knowledge": "古诗填空",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "草长莺飞二月天，拂堤杨柳醉___。",
    "options": [
      "春烟",
      "春风",
      "春天",
      "春雷"
    ],
    "answer": [
      "春烟"
    ],
    "correctMessage": "回答正确！"
  },
  {
    "id": 1865,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "古诗文",
    "knowledge": "古诗填空",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "碧玉妆成一树高，万条垂下绿___。",
    "options": [
      "丝绦",
      "丝带",
      "枝条",
      "清凉",
      "清早"
    ],
    "answer": [
      "丝绦"
    ],
    "correctMessage": "真棒！"
  },
  {
    "id": 1866,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "春天来了！我们___了她，我们___了她。",
    "options": [
      "看到",
      "听到",
      "时时",
      "处处",
      "从从"
    ],
    "answer": [
      "看到",
      "听到"
    ],
    "correctMessage": "回答正确！"
  },
  {
    "id": 1867,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "hard",
    "score": 30,
    "question": "人的生命是___的，为人民服务是___的。",
    "options": [
      "有限",
      "无限",
      "短暂",
      "漫长",
      "普通"
    ],
    "answer": [
      "有限",
      "无限"
    ],
    "correctMessage": "继续保持！"
  },
  {
    "id": 1868,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "词语积累",
    "knowledge": "词语搭配",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___的阳光，___的春风",
    "options": [
      "温暖",
      "温暖",
      "太阳",
      "月亮",
      "地球"
    ],
    "answer": [
      "温暖",
      "温暖"
    ],
    "correctMessage": "继续保持！"
  },
  {
    "id": 1869,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "我___州，称___夏。",
    "options": [
      "神",
      "华",
      "白天",
      "早晨",
      "中午"
    ],
    "answer": [
      "神",
      "华"
    ],
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1870,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "传统文化",
    "knowledge": "传统节日",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "春节到，人___笑，贴窗花，放鞭___。",
    "options": [
      "欢",
      "炮",
      "河流",
      "山脉",
      "道路"
    ],
    "answer": [
      "欢",
      "炮"
    ],
    "correctMessage": "好样的！"
  },
  {
    "id": 1871,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "我有一大把___的梦，有的___，有的___。",
    "options": [
      "彩色",
      "长",
      "圆",
      "禾苗",
      "麦苗",
      "豆苗"
    ],
    "answer": [
      "彩色",
      "长",
      "圆"
    ],
    "correctMessage": "回答正确！"
  },
  {
    "id": 1872,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "词语积累",
    "knowledge": "词语搭配",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___的草地，___的天空",
    "options": [
      "绿绿",
      "蓝蓝",
      "冬天",
      "夏天",
      "秋天"
    ],
    "answer": [
      "绿绿",
      "蓝蓝"
    ],
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1873,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___补牢，___不晚。",
    "options": [
      "亡羊",
      "为时",
      "挂住",
      "弹射",
      "风吹"
    ],
    "answer": [
      "亡羊",
      "为时"
    ],
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1874,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "词语积累",
    "knowledge": "近义词",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___ — 高兴，___ — 难过",
    "options": [
      "快乐",
      "悲伤",
      "一条",
      "一片",
      "一株"
    ],
    "answer": [
      "快乐",
      "悲伤"
    ],
    "correctMessage": "好样的！"
  },
  {
    "id": 1875,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "满天的___，黑沉沉地___下来。",
    "options": [
      "乌云",
      "压",
      "长颈鹿",
      "小白兔",
      "小猴子"
    ],
    "answer": [
      "乌云",
      "压"
    ],
    "correctMessage": "完全正确！"
  },
  {
    "id": 1876,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "野外迷路别___，大自然有天然___。",
    "options": [
      "慌张",
      "指南针",
      "轻松",
      "快乐",
      "开心"
    ],
    "answer": [
      "慌张",
      "指南针"
    ],
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1877,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "大象的___像扇子，___像柱子。",
    "options": [
      "耳朵",
      "腿",
      "乌云",
      "白云",
      "彩云"
    ],
    "answer": [
      "耳朵",
      "腿"
    ],
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1878,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "青蛙住在___里。他想把泥塘___掉。",
    "options": [
      "泥塘",
      "卖",
      "夏天",
      "秋天",
      "冬天"
    ],
    "answer": [
      "泥塘",
      "卖"
    ],
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1879,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "爷爷说：那___森林是我们___的摇篮。",
    "options": [
      "原始",
      "祖先",
      "小学",
      "中学",
      "大学"
    ],
    "answer": [
      "原始",
      "祖先"
    ],
    "correctMessage": "真棒！"
  },
  {
    "id": 1880,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "后羿___下了___个太阳。",
    "options": [
      "射",
      "九",
      "绿叶",
      "红花",
      "青草"
    ],
    "answer": [
      "射",
      "九"
    ],
    "correctMessage": "回答正确！"
  },
  {
    "id": 1881,
    "grade": "2B",
    "unit": "语文园地一",
    "subject": "词语积累",
    "knowledge": "词语搭配",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "一___花，一___鸟",
    "options": [
      "朵",
      "只",
      "小河",
      "湖泊",
      "大海"
    ],
    "answer": [
      "朵",
      "只"
    ],
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1882,
    "grade": "2B",
    "unit": "语文园地三",
    "subject": "传统文化",
    "knowledge": "二十四节气",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "春雨惊春___，夏满芒夏___。",
    "options": [
      "清谷天",
      "暑相连",
      "凉风",
      "暖风",
      "寒风"
    ],
    "answer": [
      "清谷天",
      "暑相连"
    ],
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1883,
    "grade": "2B",
    "unit": "语文园地五",
    "subject": "语言表达",
    "knowledge": "礼貌用语",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___您，___谢！",
    "options": [
      "请",
      "谢",
      "苹果",
      "梨子",
      "桃子"
    ],
    "answer": [
      "请",
      "谢"
    ],
    "correctMessage": "加油加油！"
  },
  {
    "id": 1884,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "必读书目",
    "knowledge": "故事人物",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___有一个___的画笔。",
    "options": [
      "马良",
      "神奇",
      "雪白",
      "金黄",
      "火红"
    ],
    "answer": [
      "马良",
      "神奇"
    ],
    "correctMessage": "回答正确！"
  },
  {
    "id": 1885,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "古诗文",
    "knowledge": "古诗填空",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "不知细叶谁裁出，二月___似剪刀。",
    "options": [
      "春风",
      "春风",
      "田野",
      "树林",
      "花园"
    ],
    "answer": [
      "春风",
      "春风"
    ],
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1886,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___叔叔，你在哪里？小溪说：昨天他曾___这里。",
    "options": [
      "雷锋",
      "路过",
      "老师",
      "农民",
      "同学"
    ],
    "answer": [
      "雷锋",
      "路过"
    ],
    "correctMessage": "你真聪明！"
  },
  {
    "id": 1887,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "过端午，赛龙___。粽香___满堂飘。",
    "options": [
      "舟",
      "艾",
      "小树",
      "小草",
      "花朵"
    ],
    "answer": [
      "舟",
      "艾"
    ],
    "correctMessage": "继续保持！"
  },
  {
    "id": 1888,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "脚尖滑过的地方，大块的___，绿了；大朵的___，红了。",
    "options": [
      "草坪",
      "野花",
      "粉红",
      "雪白",
      "金黄"
    ],
    "answer": [
      "草坪",
      "野花"
    ],
    "correctMessage": "完全正确！"
  },
  {
    "id": 1889,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "揠苗___长，___力不讨好。",
    "options": [
      "助",
      "费",
      "奔跑",
      "飞翔",
      "爬行"
    ],
    "answer": [
      "助",
      "费"
    ],
    "correctMessage": "真棒！"
  },
  {
    "id": 1890,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "在太空中，___和___都会四处飘浮。",
    "options": [
      "水",
      "食物",
      "下课",
      "上学",
      "吃饭"
    ],
    "answer": [
      "水",
      "食物"
    ],
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1891,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "hard",
    "score": 30,
    "question": "蜘蛛开了___次店，第一次卖___。",
    "options": [
      "三",
      "口罩",
      "踢球",
      "跑步",
      "唱歌"
    ],
    "answer": [
      "三",
      "口罩"
    ],
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1892,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "hard",
    "score": 30,
    "question": "当世界年纪还___的时候，每样东西都必须___怎么生活。",
    "options": [
      "小",
      "学习",
      "哥哥",
      "爸爸",
      "爷爷"
    ],
    "answer": [
      "小",
      "学习"
    ],
    "correctMessage": "继续保持！"
  },
  {
    "id": 1893,
    "grade": "2B",
    "unit": "语文园地八",
    "subject": "词语积累",
    "knowledge": "近义词",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___ — 忽然，___ — 马上",
    "options": [
      "突然",
      "立刻",
      "小马",
      "小鹿",
      "小兔"
    ],
    "answer": [
      "突然",
      "立刻"
    ],
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1894,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "传统文化",
    "knowledge": "传统节日",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "元宵节，___花灯。大街小巷人如___。",
    "options": [
      "看",
      "潮",
      "雪花",
      "雨点",
      "冰雹"
    ],
    "answer": [
      "看",
      "潮"
    ],
    "correctMessage": "回答正确！"
  },
  {
    "id": 1895,
    "grade": "2B",
    "unit": "语文园地二",
    "subject": "词语积累",
    "knowledge": "词语搭配",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___的田野，___的小河",
    "options": [
      "碧绿",
      "弯弯",
      "傍晚",
      "深夜",
      "中午"
    ],
    "answer": [
      "碧绿",
      "弯弯"
    ],
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1896,
    "grade": "2B",
    "unit": "语文园地四",
    "subject": "词语积累",
    "knowledge": "ABAB式词语",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "火___火___，碧___碧___",
    "options": [
      "红",
      "红",
      "绿",
      "绿",
      "松鼠",
      "狐狸",
      "兔子"
    ],
    "answer": [
      "红",
      "红",
      "绿",
      "绿"
    ],
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1897,
    "grade": "2B",
    "unit": "语文园地六",
    "subject": "语言表达",
    "knowledge": "连词成句",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___是我国的___。",
    "options": [
      "台湾",
      "宝岛",
      "蓝天",
      "白云",
      "星星"
    ],
    "answer": [
      "台湾",
      "宝岛"
    ],
    "correctMessage": "好样的！"
  },
  {
    "id": 1898,
    "grade": "2B",
    "unit": "语文园地七",
    "subject": "语言表达",
    "knowledge": "看图说话",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___在___上___地跑着。",
    "options": [
      "小朋友",
      "操场",
      "快乐",
      "松树",
      "柳树",
      "桃树"
    ],
    "answer": [
      "小朋友",
      "操场",
      "快乐"
    ],
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1899,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "必读书目",
    "knowledge": "故事情节",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "马良用神笔给___画了___。",
    "options": [
      "穷人",
      "耕牛",
      "小河",
      "池塘",
      "湖泊"
    ],
    "answer": [
      "穷人",
      "耕牛"
    ],
    "correctMessage": "继续保持！"
  },
  {
    "id": 1900,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___和___是形近字，要注意区分。",
    "options": [
      "人",
      "入",
      "菜园",
      "果园",
      "花园"
    ],
    "answer": [
      "人",
      "入"
    ],
    "correctMessage": "加油加油！"
  },
  {
    "id": 1901,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "词语积累",
    "knowledge": "反义词",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___ — 罚，___ — 苦",
    "options": [
      "奖",
      "甜",
      "公鸡",
      "鸭子",
      "小鸟"
    ],
    "answer": [
      "奖",
      "甜"
    ],
    "correctMessage": "继续保持！"
  },
  {
    "id": 1902,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "拼音运用",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "táo huā — ___花，liǔ shù — ___树",
    "options": [
      "桃",
      "柳",
      "梨子",
      "桃子",
      "葡萄"
    ],
    "answer": [
      "桃",
      "柳"
    ],
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1903,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "传统文化",
    "knowledge": "传统文化常识",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___月___日是端午节。",
    "options": [
      "五",
      "五",
      "春天",
      "秋天",
      "冬天"
    ],
    "answer": [
      "五",
      "五"
    ],
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1904,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "传统文化",
    "knowledge": "二十四节气",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___节气在端午节前后。",
    "options": [
      "芒种",
      "金黄",
      "火红",
      "雪白"
    ],
    "answer": [
      "芒种"
    ],
    "correctMessage": "真棒！"
  },
  {
    "id": 1905,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "词语积累",
    "knowledge": "组词",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "用\"梦\"组词：___想，___境",
    "options": [
      "梦",
      "梦",
      "语文",
      "英语",
      "科学"
    ],
    "answer": [
      "梦",
      "梦"
    ],
    "correctMessage": "好样的！"
  },
  {
    "id": 1906,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "同音字",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___在（xiàn zài），___见（zài jiàn）",
    "options": [
      "现",
      "再",
      "稻田",
      "果园",
      "菜园"
    ],
    "answer": [
      "现",
      "再"
    ],
    "correctMessage": "加油加油！"
  },
  {
    "id": 1907,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "词语积累",
    "knowledge": "ABB式词语",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "大象的耳朵___的，青蛙的皮肤___的。",
    "options": [
      "大",
      "绿",
      "粉笔",
      "书本",
      "书包"
    ],
    "answer": [
      "大",
      "绿"
    ],
    "correctMessage": "完全正确！"
  },
  {
    "id": 1908,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "词语积累",
    "knowledge": "反义词",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "___ — 旧，___ — 坏",
    "options": [
      "新",
      "好",
      "朝霞",
      "夕阳",
      "星空"
    ],
    "answer": [
      "新",
      "好"
    ],
    "correctMessage": "真棒！"
  },
  {
    "id": 1909,
    "grade": "2B",
    "unit": "语文园地一",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "今天天气真好___ — 这里应该填___号。",
    "options": [
      "！",
      "感叹",
      "唱歌",
      "跳舞",
      "画画"
    ],
    "answer": [
      "！",
      "感叹"
    ],
    "correctMessage": "回答正确！"
  },
  {
    "id": 1910,
    "grade": "2B",
    "unit": "语文园地三",
    "subject": "传统文化",
    "knowledge": "传统节日",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "中秋节是农历___月___日。",
    "options": [
      "八",
      "十五",
      "小树",
      "小花",
      "小草"
    ],
    "answer": [
      "八",
      "十五"
    ],
    "correctMessage": "加油加油！"
  },
  {
    "id": 1911,
    "grade": "2B",
    "unit": "语文园地五",
    "subject": "语言表达",
    "knowledge": "口语表达",
    "type": "drag",
    "difficulty": "easy",
    "score": 10,
    "question": "我___岁了，我___二年级。",
    "options": [
      "八",
      "上",
      "下雪",
      "刮风",
      "下雨"
    ],
    "answer": [
      "八",
      "上"
    ],
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1912,
    "grade": "2B",
    "unit": "语文园地七",
    "subject": "识字写字",
    "knowledge": "笔顺规则",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "\"火\"字的笔顺：___、___、___、___。",
    "options": [
      "点",
      "撇",
      "撇",
      "捺",
      "荷叶",
      "桃花",
      "菊花"
    ],
    "answer": [
      "点",
      "撇",
      "撇",
      "捺"
    ],
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1913,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag",
    "difficulty": "medium",
    "score": 20,
    "question": "___变呀变，最后变成了___。",
    "options": [
      "小毛虫",
      "蝴蝶",
      "黄牛",
      "山羊",
      "白马"
    ],
    "answer": [
      "小毛虫",
      "蝴蝶"
    ],
    "correctMessage": "真棒！"
  },
  {
    "id": 1914,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "将《找春天》的句子按顺序排列：",
    "options": [
      "孩子们脱掉棉袄",
      "冲出家门",
      "奔向田野",
      "去寻找春天"
    ],
    "answer": [
      "孩子们脱掉棉袄",
      "冲出家门",
      "奔向田野",
      "去寻找春天"
    ],
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1915,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "语言表达",
    "knowledge": "句子排序",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "将句子排成一段通顺的话：",
    "options": [
      "早上",
      "我背着书包",
      "高高兴兴地",
      "去上学"
    ],
    "answer": [
      "早上",
      "我背着书包",
      "高高兴兴地",
      "去上学"
    ],
    "correctMessage": "好样的！"
  },
  {
    "id": 1916,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "按顺序排列传统节日：",
    "options": [
      "春节",
      "元宵节",
      "清明节",
      "端午节"
    ],
    "answer": [
      "春节",
      "元宵节",
      "清明节",
      "端午节"
    ],
    "correctMessage": "回答正确！"
  },
  {
    "id": 1917,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "将《亡羊补牢》的情节排序：",
    "options": [
      "羊圈破了",
      "丢了羊",
      "修好羊圈",
      "不再丢羊"
    ],
    "answer": [
      "羊圈破了",
      "丢了羊",
      "修好羊圈",
      "不再丢羊"
    ],
    "correctMessage": "回答正确！"
  },
  {
    "id": 1918,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "将《雷雨》的过程排序：",
    "options": [
      "乌云密布",
      "下起大雨",
      "雨停",
      "太阳出来"
    ],
    "answer": [
      "乌云密布",
      "下起大雨",
      "雨停",
      "太阳出来"
    ],
    "correctMessage": "完全正确！"
  },
  {
    "id": 1919,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "将《蜘蛛开店》开店顺序排列：",
    "options": [
      "卖口罩",
      "卖围巾",
      "卖袜子",
      "吓得跑回网上"
    ],
    "answer": [
      "卖口罩",
      "卖围巾",
      "卖袜子",
      "吓得跑回网上"
    ],
    "correctMessage": "回答正确！"
  },
  {
    "id": 1920,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "将后羿射日的过程排序：",
    "options": [
      "天上十个太阳",
      "大地干旱",
      "后羿射日",
      "九个太阳落下"
    ],
    "answer": [
      "天上十个太阳",
      "大地干旱",
      "后羿射日",
      "九个太阳落下"
    ],
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1921,
    "grade": "2B",
    "unit": "语文园地三",
    "subject": "传统文化",
    "knowledge": "二十四节气",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "按顺序排列春季的节气：",
    "options": [
      "立春",
      "雨水",
      "惊蛰",
      "春分"
    ],
    "answer": [
      "立春",
      "雨水",
      "惊蛰",
      "春分"
    ],
    "correctMessage": "继续保持！"
  },
  {
    "id": 1922,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "古诗文",
    "knowledge": "诗句理解",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "将《咏柳》诗句按顺序排列：",
    "options": [
      "碧玉妆成一树高",
      "万条垂下绿丝绦",
      "不知细叶谁裁出",
      "二月春风似剪刀"
    ],
    "answer": [
      "碧玉妆成一树高",
      "万条垂下绿丝绦",
      "不知细叶谁裁出",
      "二月春风似剪刀"
    ],
    "correctMessage": "继续保持！"
  },
  {
    "id": 1923,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "语言表达",
    "knowledge": "连词成句",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "连词成句：",
    "options": [
      "在草地上",
      "小兔子",
      "蹦蹦跳跳地",
      "玩耍"
    ],
    "answer": [
      "小兔子",
      "在草地上",
      "蹦蹦跳跳地",
      "玩耍"
    ],
    "correctMessage": "完全正确！"
  },
  {
    "id": 1924,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "将《揠苗助长》的情节排序：",
    "options": [
      "种下禾苗",
      "嫌禾苗长得慢",
      "把禾苗拔高",
      "禾苗都死了"
    ],
    "answer": [
      "种下禾苗",
      "嫌禾苗长得慢",
      "把禾苗拔高",
      "禾苗都死了"
    ],
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1925,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "语言表达",
    "knowledge": "句子排序",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "排成通顺的句子：",
    "options": [
      "放学后",
      "我和同学",
      "在操场上",
      "踢足球"
    ],
    "answer": [
      "放学后",
      "我和同学",
      "在操场上",
      "踢足球"
    ],
    "correctMessage": "继续保持！"
  },
  {
    "id": 1926,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "将《青蛙卖泥塘》的情节排序：",
    "options": [
      "青蛙想卖泥塘",
      "种了花草",
      "引来蝴蝶",
      "不卖泥塘了"
    ],
    "answer": [
      "青蛙想卖泥塘",
      "种了花草",
      "引来蝴蝶",
      "不卖泥塘了"
    ],
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1927,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "easy",
    "score": 10,
    "question": "将《小毛虫》的成长过程排序：",
    "options": [
      "小小的卵",
      "变成幼虫",
      "结茧",
      "变成蝴蝶"
    ],
    "answer": [
      "小小的卵",
      "变成幼虫",
      "结茧",
      "变成蝴蝶"
    ],
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1928,
    "grade": "2B",
    "unit": "语文园地五",
    "subject": "语言表达",
    "knowledge": "句子排序",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "排成完整句子：",
    "options": [
      "小妹妹",
      "认真地",
      "在灯下",
      "看图画书"
    ],
    "answer": [
      "小妹妹",
      "在灯下",
      "认真地",
      "看图画书"
    ],
    "correctMessage": "好样的！"
  },
  {
    "id": 1930,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "必读书目",
    "knowledge": "故事情节",
    "type": "drag_sort",
    "difficulty": "medium",
    "score": 20,
    "question": "将马良的故事排序：",
    "options": [
      "马良得到神笔",
      "给穷人画画",
      "皇帝要马良画画",
      "马良画了大海淹死皇帝"
    ],
    "answer": [
      "马良得到神笔",
      "给穷人画画",
      "皇帝要马良画画",
      "马良画了大海淹死皇帝"
    ],
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1932,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "语言表达",
    "knowledge": "句子排序",
    "type": "choice",
    "difficulty": "easy",
    "score": 10,
    "question": "排序：",
    "options": [
      "春天来了",
      "花儿开了",
      "小草绿了",
      "燕子飞回来了"
    ],
    "answer": [
      "春天来了",
      "小草绿了",
      "花儿开了",
      "燕子飞回来了"
    ],
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1933,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "choice",
    "difficulty": "hard",
    "score": 30,
    "question": "将太空生活的描述排序：",
    "options": [
      "宇航员进入太空",
      "身体飘浮起来",
      "在睡袋里睡觉",
      "用吸管喝水"
    ],
    "answer": [
      "宇航员进入太空",
      "身体飘浮起来",
      "在睡袋里睡觉",
      "用吸管喝水"
    ],
    "correctMessage": "语文小达人！"
  },
  {
    "id": 1937,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "drag_sort",
    "difficulty": "hard",
    "score": 30,
    "question": "将《画杨桃》的情节排序：",
    "options": [
      "老师让画杨桃",
      "我画成了五角星",
      "同学们笑我",
      "老师让同学们换个角度看"
    ],
    "answer": [
      "老师让画杨桃",
      "我画成了五角星",
      "同学们笑我",
      "老师让同学们换个角度看"
    ],
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1939,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "春天真美啊__",
    "options": [
      "！",
      "。",
      "？"
    ],
    "answer": [
      "！"
    ],
    "correctMessage": "回答正确！"
  },
  {
    "id": 1940,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "你叫什么名字__",
    "options": [
      "？",
      "。",
      "！"
    ],
    "answer": [
      "？"
    ],
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1941,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "我是中国人__",
    "options": [
      "。",
      "！",
      "？"
    ],
    "answer": [
      "。"
    ],
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1942,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "这朵花真漂亮__",
    "options": [
      "！",
      "。",
      "？"
    ],
    "answer": [
      "！"
    ],
    "correctMessage": "回答正确！"
  },
  {
    "id": 1943,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "hard",
    "score": 30,
    "question": "你听过《亡羊补牢》这个故事吗__",
    "options": [
      "？",
      "。",
      "！"
    ],
    "answer": [
      "？"
    ],
    "correctMessage": "加油加油！"
  },
  {
    "id": 1944,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "快要下雨了__",
    "options": [
      "。",
      "？",
      "！"
    ],
    "answer": [
      "。"
    ],
    "correctMessage": "真棒！"
  },
  {
    "id": 1945,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "medium",
    "score": 20,
    "question": "哇__蜘蛛开店太有趣了__",
    "options": [
      "！",
      "！",
      "。"
    ],
    "answer": [
      "！",
      "！"
    ],
    "correctMessage": "好样的！"
  },
  {
    "id": 1946,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "后羿真了不起啊__",
    "options": [
      "！",
      "。",
      "？"
    ],
    "answer": [
      "！"
    ],
    "correctMessage": "越来越棒！"
  },
  {
    "id": 1947,
    "grade": "2B",
    "unit": "语文园地一",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "medium",
    "score": 20,
    "question": "今天___我去上学了___",
    "options": [
      "，",
      "。"
    ],
    "answer": [
      ",",
      "。"
    ],
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1948,
    "grade": "2B",
    "unit": "语文园地五",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "hard",
    "score": 30,
    "question": "对不起__我不是故意的__",
    "options": [
      "，",
      "。",
      "！"
    ],
    "answer": [
      "，",
      "。"
    ],
    "correctMessage": "好样的！"
  },
  {
    "id": 1949,
    "grade": "2B",
    "unit": "语文园地七",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "medium",
    "score": 20,
    "question": "妈妈问__作业写完了吗__",
    "options": [
      "：",
      "？",
      "。"
    ],
    "answer": [
      "：",
      "？"
    ],
    "correctMessage": "你太厉害啦！"
  },
  {
    "id": 1950,
    "grade": "2B",
    "unit": "语文园地八",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "medium",
    "score": 20,
    "question": "小明说__我们去踢球吧__",
    "options": [
      "：",
      "！",
      "。"
    ],
    "answer": [
      "：",
      "！"
    ],
    "correctMessage": "真棒！"
  },
  {
    "id": 1951,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "easy",
    "score": 10,
    "question": "你好__我叫小红__",
    "options": [
      "，",
      "。",
      "！"
    ],
    "answer": [
      "，",
      "。"
    ],
    "correctMessage": "回答正确！"
  },
  {
    "id": 1952,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "拼音运用",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将拼音与对应的字配对：",
    "options": [
      "cūn",
      "zhuāng",
      "yǒng",
      "liǔ",
      "村",
      "妆",
      "咏",
      "柳"
    ],
    "answer": [
      [
        "cūn",
        "村"
      ],
      [
        "zhuāng",
        "妆"
      ],
      [
        "yǒng",
        "咏"
      ],
      [
        "liǔ",
        "柳"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1953,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "词语积累",
    "knowledge": "组词",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将字与正确的组词配对：",
    "options": [
      "春",
      "花",
      "草",
      "树",
      "天",
      "朵",
      "地",
      "叶"
    ],
    "answer": [
      [
        "春",
        "天"
      ],
      [
        "花",
        "朵"
      ],
      [
        "草",
        "地"
      ],
      [
        "树",
        "叶"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "天空"
      },
      {
        "left": "大",
        "right": "大小"
      },
      {
        "left": "人",
        "right": "人们"
      }
    ]
  },
  {
    "id": 1954,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "古诗文",
    "knowledge": "作者识记",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将古诗与作者配对：",
    "options": [
      "《村居》",
      "《咏柳》",
      "高鼎",
      "贺知章"
    ],
    "answer": [
      [
        "《村居》",
        "高鼎"
      ],
      [
        "《咏柳》",
        "贺知章"
      ]
    ],
    "correctMessage": "回答正确！",
    "pairs": [
      {
        "left": "李白",
        "right": "《静夜思》"
      },
      {
        "left": "孟浩然",
        "right": "《春晓》"
      },
      {
        "left": "骆宾王",
        "right": "《咏鹅》"
      }
    ]
  },
  {
    "id": 1955,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "词语积累",
    "knowledge": "近义词",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将近义词配对：",
    "options": [
      "温暖",
      "连忙",
      "特别",
      "暖和",
      "赶快",
      "非常"
    ],
    "answer": [
      [
        "温暖",
        "暖和"
      ],
      [
        "连忙",
        "赶快"
      ],
      [
        "特别",
        "非常"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "高兴",
        "right": "快乐"
      },
      {
        "left": "美丽",
        "right": "漂亮"
      },
      {
        "left": "马上",
        "right": "立刻"
      }
    ]
  },
  {
    "id": 1956,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "词语积累",
    "knowledge": "反义词",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将反义词配对：",
    "options": [
      "温暖",
      "快",
      "高",
      "寒冷",
      "慢",
      "矮"
    ],
    "answer": [
      [
        "温暖",
        "寒冷"
      ],
      [
        "快",
        "慢"
      ],
      [
        "高",
        "矮"
      ]
    ],
    "correctMessage": "加油加油！",
    "pairs": [
      {
        "left": "大",
        "right": "小"
      },
      {
        "left": "多",
        "right": "少"
      },
      {
        "left": "上",
        "right": "下"
      }
    ]
  },
  {
    "id": 1957,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "传统文化",
    "knowledge": "传统节日",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将节日与习俗配对：",
    "options": [
      "春节",
      "元宵节",
      "端午节",
      "中秋节",
      "贴春联",
      "赏花灯",
      "赛龙舟",
      "吃月饼"
    ],
    "answer": [
      [
        "春节",
        "贴春联"
      ],
      [
        "元宵节",
        "赏花灯"
      ],
      [
        "端午节",
        "赛龙舟"
      ],
      [
        "中秋节",
        "吃月饼"
      ]
    ],
    "correctMessage": "回答正确！",
    "pairs": [
      {
        "left": "春节",
        "right": "贴春联"
      },
      {
        "left": "端午",
        "right": "赛龙舟"
      },
      {
        "left": "中秋",
        "right": "吃月饼"
      }
    ]
  },
  {
    "id": 1958,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将偏旁与含义配对：",
    "options": [
      "钅",
      "贝",
      "火",
      "木",
      "金属",
      "钱财",
      "火焰",
      "树木"
    ],
    "answer": [
      [
        "钅",
        "金属"
      ],
      [
        "贝",
        "钱财"
      ],
      [
        "火",
        "火焰"
      ],
      [
        "木",
        "树木"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "江",
        "right": "氵"
      },
      {
        "left": "花",
        "right": "艹"
      },
      {
        "left": "打",
        "right": "扌"
      }
    ]
  },
  {
    "id": 1959,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "词语积累",
    "knowledge": "ABB式词语",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将ABB词语与描述的事物配对：",
    "options": [
      "绿油油",
      "红彤彤",
      "金灿灿",
      "白茫茫",
      "草地",
      "太阳",
      "稻田",
      "云朵"
    ],
    "answer": [
      [
        "绿油油",
        "草地"
      ],
      [
        "红彤彤",
        "太阳"
      ],
      [
        "金灿灿",
        "稻田"
      ],
      [
        "白茫茫",
        "云朵"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1960,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "词语积累",
    "knowledge": "词语搭配",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将量词与名词配对：",
    "options": [
      "一朵",
      "一棵",
      "一只",
      "一条",
      "花",
      "树",
      "鸟",
      "鱼"
    ],
    "answer": [
      [
        "一朵",
        "花"
      ],
      [
        "一棵",
        "树"
      ],
      [
        "一只",
        "鸟"
      ],
      [
        "一条",
        "鱼"
      ]
    ],
    "correctMessage": "语文小达人！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1962,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "hard",
    "score": 30,
    "question": "将寓言与道理配对：",
    "options": [
      "亡羊补牢",
      "揠苗助长",
      "知错就改",
      "不能急于求成"
    ],
    "answer": [
      [
        "亡羊补牢",
        "知错就改"
      ],
      [
        "揠苗助长",
        "不能急于求成"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1963,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将课文与主要内容配对：",
    "options": [
      "《雷雨》",
      "《太空生活趣事多》",
      "《要是你在野外迷了路》",
      "自然现象",
      "宇航员生活",
      "辨别方向"
    ],
    "answer": [
      [
        "《雷雨》",
        "自然现象"
      ],
      [
        "《太空生活趣事多》",
        "宇航员生活"
      ],
      [
        "《要是你在野外迷了路》",
        "辨别方向"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1964,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "同音字",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将同音字与意思配对：",
    "options": [
      "锋",
      "峰",
      "风",
      "锋利",
      "山峰",
      "刮风"
    ],
    "answer": [
      [
        "锋",
        "锋利"
      ],
      [
        "峰",
        "山峰"
      ],
      [
        "风",
        "刮风"
      ]
    ],
    "correctMessage": "继续保持！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1965,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "课文阅读",
    "knowledge": "课文人物",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将课文与动物主角配对：",
    "options": [
      "《大象的耳朵》",
      "《蜘蛛开店》",
      "《青蛙卖泥塘》",
      "《小毛虫》",
      "大象",
      "蜘蛛",
      "青蛙",
      "小毛虫"
    ],
    "answer": [
      [
        "《大象的耳朵》",
        "大象"
      ],
      [
        "《蜘蛛开店》",
        "蜘蛛"
      ],
      [
        "《青蛙卖泥塘》",
        "青蛙"
      ],
      [
        "《小毛虫》",
        "小毛虫"
      ]
    ],
    "correctMessage": "好样的！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1967,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将课文与主题配对：",
    "options": [
      "《祖先的摇篮》",
      "《当世界年纪还小的时候》",
      "《后羿射日》",
      "人与自然",
      "万物起源",
      "神话故事"
    ],
    "answer": [
      [
        "《祖先的摇篮》",
        "人与自然"
      ],
      [
        "《当世界年纪还小的时候》",
        "万物起源"
      ],
      [
        "《后羿射日》",
        "神话故事"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1968,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "词语积累",
    "knowledge": "AABB式词语",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将AABB词语配对：",
    "options": [
      "明明白白",
      "干干净净",
      "整整齐齐",
      "清楚",
      "清洁",
      "整齐"
    ],
    "answer": [
      [
        "明明白白",
        "清楚"
      ],
      [
        "干干净净",
        "清洁"
      ],
      [
        "整整齐齐",
        "整齐"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1969,
    "grade": "2B",
    "unit": "语文园地一",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将形近字配对：",
    "options": [
      "人",
      "入",
      "大",
      "太",
      "从外到内",
      "人类",
      "很大",
      "太阳"
    ],
    "answer": [
      [
        "人",
        "人类"
      ],
      [
        "入",
        "从外到内"
      ],
      [
        "大",
        "很大"
      ],
      [
        "太",
        "太阳"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1970,
    "grade": "2B",
    "unit": "语文园地二",
    "subject": "词语积累",
    "knowledge": "词语搭配",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将形容词与名词配对：",
    "options": [
      "碧绿的",
      "火红的",
      "金黄的",
      "雪白的",
      "草地",
      "枫叶",
      "稻谷",
      "棉花"
    ],
    "answer": [
      [
        "碧绿的",
        "草地"
      ],
      [
        "火红的",
        "枫叶"
      ],
      [
        "金黄的",
        "稻谷"
      ],
      [
        "雪白的",
        "棉花"
      ]
    ],
    "correctMessage": "你真聪明！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1971,
    "grade": "2B",
    "unit": "语文园地三",
    "subject": "传统文化",
    "knowledge": "二十四节气",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将节气与季节配对：",
    "options": [
      "立春",
      "立夏",
      "立秋",
      "立冬",
      "春季开始",
      "夏季开始",
      "秋季开始",
      "冬季开始"
    ],
    "answer": [
      [
        "立春",
        "春季开始"
      ],
      [
        "立夏",
        "夏季开始"
      ],
      [
        "立秋",
        "秋季开始"
      ],
      [
        "立冬",
        "冬季开始"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1972,
    "grade": "2B",
    "unit": "语文园地四",
    "subject": "词语积累",
    "knowledge": "量词搭配",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将量词与事物配对：",
    "options": [
      "一头",
      "一匹",
      "一条",
      "一只",
      "牛",
      "马",
      "鱼",
      "鸡"
    ],
    "answer": [
      [
        "一头",
        "牛"
      ],
      [
        "一匹",
        "马"
      ],
      [
        "一条",
        "鱼"
      ],
      [
        "一只",
        "鸡"
      ]
    ],
    "correctMessage": "回答正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1973,
    "grade": "2B",
    "unit": "语文园地五",
    "subject": "语言表达",
    "knowledge": "礼貌用语",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将情景与礼貌用语配对：",
    "options": [
      "见面",
      "道歉",
      "感谢",
      "告别",
      "你好",
      "对不起",
      "谢谢",
      "再见"
    ],
    "answer": [
      [
        "见面",
        "你好"
      ],
      [
        "道歉",
        "对不起"
      ],
      [
        "感谢",
        "谢谢"
      ],
      [
        "告别",
        "再见"
      ]
    ],
    "correctMessage": "回答正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1974,
    "grade": "2B",
    "unit": "语文园地六",
    "subject": "识字写字",
    "knowledge": "多音字",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将多音字与读音配对：",
    "options": [
      "好（好人）",
      "好（好奇）",
      "长（长大）",
      "长（长江）",
      "hǎo",
      "hào",
      "zhǎng",
      "cháng"
    ],
    "answer": [
      [
        "好（好人）",
        "hǎo"
      ],
      [
        "好（好奇）",
        "hào"
      ],
      [
        "长（长大）",
        "zhǎng"
      ],
      [
        "长（长江）",
        "cháng"
      ]
    ],
    "correctMessage": "你真聪明！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1975,
    "grade": "2B",
    "unit": "语文园地七",
    "subject": "词语积累",
    "knowledge": "ABAB式词语",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将ABAB词语配对：",
    "options": [
      "碧绿碧绿",
      "火红火红",
      "金黄金黄",
      "非常绿",
      "非常红",
      "非常黄"
    ],
    "answer": [
      [
        "碧绿碧绿",
        "非常绿"
      ],
      [
        "火红火红",
        "非常红"
      ],
      [
        "金黄金黄",
        "非常黄"
      ]
    ],
    "correctMessage": "加油加油！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1976,
    "grade": "2B",
    "unit": "语文园地八",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将标点与作用配对：",
    "options": [
      "。",
      "？",
      "！",
      "陈述句",
      "疑问句",
      "感叹句"
    ],
    "answer": [
      [
        "。",
        "陈述句"
      ],
      [
        "？",
        "疑问句"
      ],
      [
        "！",
        "感叹句"
      ]
    ],
    "correctMessage": "你真聪明！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1977,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "必读书目",
    "knowledge": "故事人物",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将书与主人公配对：",
    "options": [
      "《神笔马良》",
      "《安徒生童话》",
      "马良",
      "丑小鸭"
    ],
    "answer": [
      [
        "《神笔马良》",
        "马良"
      ],
      [
        "《安徒生童话》",
        "丑小鸭"
      ]
    ],
    "correctMessage": "你真聪明！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1978,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "传统文化",
    "knowledge": "传统文化常识",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将传统与象征配对：",
    "options": [
      "龙",
      "凤",
      "麒麟",
      "吉祥",
      "美好",
      "平安"
    ],
    "answer": [
      [
        "龙",
        "吉祥"
      ],
      [
        "凤",
        "美好"
      ],
      [
        "麒麟",
        "平安"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1979,
    "grade": "2B",
    "unit": "第一单元",
    "subject": "识字写字",
    "knowledge": "拼音运用",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将韵母与例字配对：",
    "options": [
      "an",
      "en",
      "in",
      "un",
      "天",
      "人",
      "音",
      "云"
    ],
    "answer": [
      [
        "an",
        "天"
      ],
      [
        "en",
        "人"
      ],
      [
        "in",
        "音"
      ],
      [
        "un",
        "云"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1980,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "词语积累",
    "knowledge": "词语搭配",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将动作与名词配对：",
    "options": [
      "踢",
      "打",
      "拍",
      "跳",
      "足球",
      "篮球",
      "手",
      "绳"
    ],
    "answer": [
      [
        "踢",
        "足球"
      ],
      [
        "打",
        "篮球"
      ],
      [
        "拍",
        "手"
      ],
      [
        "跳",
        "绳"
      ]
    ],
    "correctMessage": "回答正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1981,
    "grade": "2B",
    "unit": "第四单元",
    "subject": "词语积累",
    "knowledge": "词汇",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将词语与类别配对：",
    "options": [
      "苹果",
      "白菜",
      "金鱼",
      "小猫",
      "水果",
      "蔬菜",
      "鱼类",
      "动物"
    ],
    "answer": [
      [
        "苹果",
        "水果"
      ],
      [
        "白菜",
        "蔬菜"
      ],
      [
        "金鱼",
        "鱼类"
      ],
      [
        "小猫",
        "动物"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1983,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将形近字与意思配对：",
    "options": [
      "乌",
      "鸟",
      "干",
      "于",
      "黑色",
      "动物",
      "干燥",
      "于是"
    ],
    "answer": [
      [
        "乌",
        "黑色"
      ],
      [
        "鸟",
        "动物"
      ],
      [
        "干",
        "干燥"
      ],
      [
        "于",
        "于是"
      ]
    ],
    "correctMessage": "加油加油！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1985,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "词语积累",
    "knowledge": "组词",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将字与正确的词配对：",
    "options": [
      "祖",
      "组",
      "姐",
      "且",
      "祖先",
      "组织",
      "姐姐",
      "而且"
    ],
    "answer": [
      [
        "祖",
        "祖先"
      ],
      [
        "组",
        "组织"
      ],
      [
        "姐",
        "姐姐"
      ],
      [
        "且",
        "而且"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1987,
    "grade": "2B",
    "unit": "语文园地三",
    "subject": "传统文化",
    "knowledge": "传统节日",
    "type": "match",
    "difficulty": "hard",
    "score": 30,
    "question": "将节日与日期配对：",
    "options": [
      "春节",
      "中秋节",
      "端午节",
      "正月初一",
      "八月十五",
      "五月初五"
    ],
    "answer": [
      [
        "春节",
        "正月初一"
      ],
      [
        "中秋节",
        "八月十五"
      ],
      [
        "端午节",
        "五月初五"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "春节",
        "right": "贴春联"
      },
      {
        "left": "端午",
        "right": "赛龙舟"
      },
      {
        "left": "中秋",
        "right": "吃月饼"
      }
    ]
  },
  {
    "id": 1988,
    "grade": "2B",
    "unit": "语文园地五",
    "subject": "语言表达",
    "knowledge": "口语表达",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将情景与回答配对：",
    "options": [
      "你叫什么名字",
      "你几岁了",
      "你喜欢什么",
      "我叫小明",
      "我八岁了",
      "我喜欢画画"
    ],
    "answer": [
      [
        "你叫什么名字",
        "我叫小明"
      ],
      [
        "你几岁了",
        "我八岁了"
      ],
      [
        "你喜欢什么",
        "我喜欢画画"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1989,
    "grade": "2B",
    "unit": "语文园地六",
    "subject": "词语积累",
    "knowledge": "词语搭配",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将形容词与季节配对：",
    "options": [
      "温暖的",
      "炎热的",
      "凉爽的",
      "寒冷的",
      "春天",
      "夏天",
      "秋天",
      "冬天"
    ],
    "answer": [
      [
        "温暖的",
        "春天"
      ],
      [
        "炎热的",
        "夏天"
      ],
      [
        "凉爽的",
        "秋天"
      ],
      [
        "寒冷的",
        "冬天"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1990,
    "grade": "2B",
    "unit": "语文园地七",
    "subject": "识字写字",
    "knowledge": "偏旁部首",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将偏旁与例字配对：",
    "options": [
      "扌",
      "氵",
      "艹",
      "口",
      "打",
      "河",
      "花",
      "叫"
    ],
    "answer": [
      [
        "扌",
        "打"
      ],
      [
        "氵",
        "河"
      ],
      [
        "艹",
        "花"
      ],
      [
        "口",
        "叫"
      ]
    ],
    "correctMessage": "继续保持！",
    "pairs": [
      {
        "left": "江",
        "right": "氵"
      },
      {
        "left": "花",
        "right": "艹"
      },
      {
        "left": "打",
        "right": "扌"
      }
    ]
  },
  {
    "id": 1992,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "必读书目",
    "knowledge": "故事情节",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "将童话与其道理配对：",
    "options": [
      "《丑小鸭》",
      "《卖火柴的小女孩》",
      "《皇帝的新装》",
      "不要自卑",
      "要善良",
      "要诚实"
    ],
    "answer": [
      [
        "《丑小鸭》",
        "不要自卑"
      ],
      [
        "《卖火柴的小女孩》",
        "要善良"
      ],
      [
        "《皇帝的新装》",
        "要诚实"
      ]
    ],
    "correctMessage": "继续保持！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1993,
    "grade": "2B",
    "unit": "课外拓展",
    "subject": "传统文化",
    "knowledge": "二十四节气",
    "type": "match",
    "difficulty": "hard",
    "score": 30,
    "question": "将节气与农事活动配对：",
    "options": [
      "清明",
      "谷雨",
      "芒种",
      "种瓜点豆",
      "播种移苗",
      "收割麦子"
    ],
    "answer": [
      [
        "清明",
        "种瓜点豆"
      ],
      [
        "谷雨",
        "播种移苗"
      ],
      [
        "芒种",
        "收割麦子"
      ]
    ],
    "correctMessage": "语文小达人！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1994,
    "grade": "2B",
    "unit": "第二单元",
    "subject": "词语积累",
    "knowledge": "组词",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将字与组词配对：",
    "options": [
      "锋",
      "蜂",
      "峰",
      "刀锋",
      "蜜蜂",
      "山峰"
    ],
    "answer": [
      [
        "锋",
        "刀锋"
      ],
      [
        "蜂",
        "蜜蜂"
      ],
      [
        "峰",
        "山峰"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "天空"
      },
      {
        "left": "大",
        "right": "大小"
      },
      {
        "left": "人",
        "right": "人们"
      }
    ]
  },
  {
    "id": 1995,
    "grade": "2B",
    "unit": "第三单元",
    "subject": "识字写字",
    "knowledge": "识字认字",
    "type": "match",
    "difficulty": "hard",
    "score": 30,
    "question": "将字与繁体/含义配对：",
    "options": [
      "岛",
      "峡",
      "陆",
      "海岛",
      "峡谷",
      "大陆"
    ],
    "answer": [
      [
        "岛",
        "海岛"
      ],
      [
        "峡",
        "峡谷"
      ],
      [
        "陆",
        "大陆"
      ]
    ],
    "correctMessage": "你太厉害啦！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1996,
    "grade": "2B",
    "unit": "第五单元",
    "subject": "词语积累",
    "knowledge": "词语归类",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将词语归类：",
    "options": [
      "焦急",
      "高兴",
      "伤心",
      "生气",
      "着急",
      "开心",
      "难过",
      "愤怒"
    ],
    "answer": [
      [
        "焦急",
        "着急"
      ],
      [
        "高兴",
        "开心"
      ],
      [
        "伤心",
        "难过"
      ],
      [
        "生气",
        "愤怒"
      ]
    ],
    "correctMessage": "回答正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1997,
    "grade": "2B",
    "unit": "第六单元",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将标点与使用场景配对：",
    "options": [
      "？",
      "！",
      "。",
      "提问",
      "赞美",
      "叙述"
    ],
    "answer": [
      [
        "？",
        "提问"
      ],
      [
        "！",
        "赞美"
      ],
      [
        "。",
        "叙述"
      ]
    ],
    "correctMessage": "完全正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1998,
    "grade": "2B",
    "unit": "第七单元",
    "subject": "词语积累",
    "knowledge": "词语搭配",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将修饰词与名词配对：",
    "options": [
      "长长的",
      "圆圆的",
      "扁扁的",
      "耳朵",
      "脑袋",
      "嘴巴"
    ],
    "answer": [
      [
        "长长的",
        "耳朵"
      ],
      [
        "圆圆的",
        "脑袋"
      ],
      [
        "扁扁的",
        "嘴巴"
      ]
    ],
    "correctMessage": "越来越棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 1999,
    "grade": "2B",
    "unit": "第八单元",
    "subject": "课文阅读",
    "knowledge": "课文理解",
    "type": "match",
    "difficulty": "easy",
    "score": 10,
    "question": "将神话人物与事迹配对：",
    "options": [
      "后羿",
      "女娲",
      "盘古",
      "射日",
      "补天",
      "开天地"
    ],
    "answer": [
      [
        "后羿",
        "射日"
      ],
      [
        "女娲",
        "补天"
      ],
      [
        "盘古",
        "开天地"
      ]
    ],
    "correctMessage": "回答正确！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 2000,
    "grade": "2B",
    "unit": "语文园地四",
    "subject": "语言表达",
    "knowledge": "看图说话",
    "type": "match",
    "difficulty": "hard",
    "score": 30,
    "question": "将动作与词语配对：",
    "options": [
      "跑",
      "跳",
      "飞",
      "游",
      "飞快",
      "高高",
      "自由",
      "慢慢"
    ],
    "answer": [
      [
        "跑",
        "飞快"
      ],
      [
        "跳",
        "高高"
      ],
      [
        "飞",
        "自由"
      ],
      [
        "游",
        "慢慢"
      ]
    ],
    "correctMessage": "真棒！",
    "pairs": [
      {
        "left": "天",
        "right": "地"
      },
      {
        "left": "日",
        "right": "月"
      },
      {
        "left": "山",
        "right": "水"
      }
    ]
  },
  {
    "id": 2001,
    "grade": "1A",
    "unit": "综合练习",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "找出下面句子中的错别字：\n\"今田天气很好。\"",
    "options": [
      "今→令",
      "田→天",
      "气→汽",
      "很→得"
    ],
    "answer": "田→天",
    "correctMessage": "火眼金睛！"
  },
  {
    "id": 2002,
    "grade": "1B",
    "unit": "综合练习",
    "subject": "识字写字",
    "knowledge": "形近字",
    "type": "choice",
    "difficulty": "medium",
    "score": 20,
    "question": "找出下面句子中的错别字：\n\"我门的学校很大。\"",
    "options": [
      "我→找",
      "门→们",
      "学→字",
      "大→太"
    ],
    "answer": "门→们",
    "correctMessage": "真细心！"
  },
  {
    "id": 2003,
    "grade": "1B",
    "unit": "综合练习",
    "subject": "古诗文",
    "knowledge": "作者识记",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "请将作者和作品连线。",
    "pairs": [
      {
        "left": "李白",
        "right": "《静夜思》"
      },
      {
        "left": "孟浩然",
        "right": "《春晓》"
      },
      {
        "left": "白居易",
        "right": "《草》"
      }
    ],
    "correctMessage": "配对成功！"
  },
  {
    "id": 2004,
    "grade": "1B",
    "unit": "综合练习",
    "subject": "传统文化",
    "knowledge": "传统节日",
    "type": "match",
    "difficulty": "medium",
    "score": 20,
    "question": "请将节日和对应习俗连线。",
    "pairs": [
      {
        "left": "春节",
        "right": "贴窗花放鞭炮"
      },
      {
        "left": "端午节",
        "right": "吃粽子赛龙舟"
      },
      {
        "left": "中秋节",
        "right": "吃月饼赏月亮"
      }
    ],
    "correctMessage": "全连对啦！"
  },
  {
    "id": 2005,
    "grade": "1B",
    "unit": "综合练习",
    "subject": "语言表达",
    "knowledge": "标点符号",
    "type": "drag_punctuation",
    "difficulty": "medium",
    "score": 20,
    "question": "请给句子加上合适的标点符号：\n今天天气真好___\n这是你的书吗___\n春天真美啊___",
    "answer": [
      "。",
      "？",
      "！"
    ],
    "options": [
      "。",
      "？",
      "！",
      "，",
      "、",
      "……"
    ],
    "correctMessage": "标点全对！"
  }
];
