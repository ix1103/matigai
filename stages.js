// 全126ステージのデータ定義（構造差スキャン補完＋リアルタイム差分対応 v20）
const STAGES = [
  {
    "id": "stage1",
    "level": "easy",
    "style": "flat",
    "title": "いぬの ピクニック",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐶",
    "stampName": "ピクニック いぬ",
    "origImage": "assets/stage1_orig.jpg?v=20",
    "diffImage": "assets/stage1_diff.jpg?v=20",
    "differences": [
      {
        "id": "beret",
        "x": 34.4,
        "y": 34.2,
        "rx": 9.5,
        "ry": 6.5,
        "label": "ベレーぼうの いろ（あか → きいろ）"
      },
      {
        "id": "hat_ribbon",
        "x": 70.9,
        "y": 34,
        "rx": 9.5,
        "ry": 5.5,
        "label": "むぎわらぼうしの リボン（あか → みずいろ）"
      },
      {
        "id": "mole_flower",
        "x": 11.5,
        "y": 41.2,
        "rx": 5.5,
        "ry": 5.5,
        "label": "モグラの あたまの おはな"
      },
      {
        "id": "apple",
        "x": 41.6,
        "y": 65.6,
        "rx": 5.5,
        "ry": 5.5,
        "label": "りんごの いろ（あか → みどり）"
      },
      {
        "id": "bottle",
        "x": 55.3,
        "y": 55.7,
        "rx": 5,
        "ry": 7,
        "label": "みずいろの ペットボトル"
      },
      {
        "id": "drink_donut",
        "x": 25.8,
        "y": 77.7,
        "rx": 7,
        "ry": 7,
        "label": "てに もっている もの（ジュース → ドーナツ）"
      },
      {
        "id": "dress_pattern",
        "x": 80.5,
        "y": 81.5,
        "rx": 9.5,
        "ry": 7.5,
        "label": "きいろい ワンピースの はながら"
      }
    ]
  },
  {
    "id": "stage_01",
    "level": "easy",
    "style": "flat",
    "title": "いちごがり",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🍓",
    "stampName": "いちご くま",
    "origImage": "assets/zip/stage_01_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_01_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 24.3,
        "y": 6.6,
        "rx": 17.2,
        "ry": 11.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 68.4,
        "y": 90.9,
        "rx": 12.6,
        "ry": 9.8,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 47.6,
        "y": 56.3,
        "rx": 11.2,
        "ry": 8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 30.8,
        "y": 77.5,
        "rx": 10.5,
        "ry": 10.3,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 10.2,
        "y": 51.2,
        "rx": 8.3,
        "ry": 7.6,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 54.9,
        "y": 11.4,
        "rx": 11.2,
        "ry": 8.9,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 79,
        "y": 7,
        "rx": 13.5,
        "ry": 10.6,
        "label": "まちがい 7"
      }
    ]
  },
  {
    "id": "stage_02",
    "level": "easy",
    "style": "flat",
    "title": "いぬの サーカス",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎪",
    "stampName": "サーカス いぬ",
    "origImage": "assets/zip/stage_02_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_02_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 15.4,
        "y": 91.7,
        "rx": 12.9,
        "ry": 10.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 17.6,
        "y": 16.1,
        "rx": 9.6,
        "ry": 9,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 49.2,
        "y": 87.3,
        "rx": 10,
        "ry": 6.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 4.1,
        "y": 55.4,
        "rx": 6.8,
        "ry": 6.8,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 61.5,
        "y": 51.8,
        "rx": 8.2,
        "ry": 8.2,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 42.2,
        "y": 24,
        "rx": 6.3,
        "ry": 5.5,
        "label": "まちがい 6"
      },
      {
        "id": "d_st_1",
        "x": 33.6,
        "y": 96.1,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 7"
      },
      {
        "id": "d_st_2",
        "x": 16.4,
        "y": 69.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_fix_hat_stripe",
        "x": 80.5,
        "y": 19,
        "rx": 7.5,
        "ry": 8,
        "label": "みぎうえの いぬの ぼうしの しましま"
      }
    ]
  },
  {
    "id": "stage_03",
    "level": "easy",
    "style": "flat",
    "title": "こぶたの おやすみ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐷",
    "stampName": "おやすみ こぶた",
    "origImage": "assets/zip/stage_03_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_03_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 27.1,
        "y": 78.8,
        "rx": 11.1,
        "ry": 8.7,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 80.9,
        "y": 12.3,
        "rx": 5.6,
        "ry": 6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 55.4,
        "y": 30.2,
        "rx": 7.2,
        "ry": 7.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 28.9,
        "y": 16.1,
        "rx": 6.9,
        "ry": 7.6,
        "label": "まちがい 4"
      },
      {
        "id": "d_add_1",
        "x": 89.4,
        "y": 70.6,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 5"
      },
      {
        "id": "d_fix_6",
        "x": 94.5,
        "y": 60,
        "rx": 6,
        "ry": 7.5,
        "label": "ランプシェードの いろ"
      },
      {
        "id": "d_st_1",
        "x": 33.6,
        "y": 53.9,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 7"
      },
      {
        "id": "d_st_2",
        "x": 11.7,
        "y": 86.7,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      }
    ]
  },
  {
    "id": "stage_04",
    "level": "easy",
    "style": "flat",
    "title": "ねこの パンやさん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🥐",
    "stampName": "パンや ねこ",
    "origImage": "assets/zip/stage_04_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_04_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 50.2,
        "y": 62.3,
        "rx": 13.5,
        "ry": 8.8,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 12.3,
        "y": 26,
        "rx": 9.3,
        "ry": 7.3,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 24.5,
        "y": 48,
        "rx": 5.5,
        "ry": 8.1,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 96.1,
        "y": 39.3,
        "rx": 6.1,
        "ry": 6.4,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 24.2,
        "y": 89.3,
        "rx": 7.4,
        "ry": 7.8,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 50,
        "y": 33.7,
        "rx": 7.4,
        "ry": 5,
        "label": "まちがい 6"
      },
      {
        "id": "d_fix_7",
        "x": 87,
        "y": 28,
        "rx": 7,
        "ry": 7,
        "label": "とけいの はり"
      }
    ]
  },
  {
    "id": "stage_05",
    "level": "easy",
    "style": "flat",
    "title": "たのしい きしゃの たび",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🚂",
    "stampName": "きしゃ ぽっぽ",
    "origImage": "assets/zip/stage_05_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_05_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 40.2,
        "y": 76.1,
        "rx": 18,
        "ry": 13.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 81.4,
        "y": 30.7,
        "rx": 18,
        "ry": 9.9,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 73.6,
        "y": 6.9,
        "rx": 8.9,
        "ry": 10.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 15.3,
        "y": 67.5,
        "rx": 9.2,
        "ry": 9.1,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 55.4,
        "y": 15.7,
        "rx": 7.6,
        "ry": 7.3,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 57.4,
        "y": 51.4,
        "rx": 13.2,
        "ry": 9.7,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 69,
        "y": 75.3,
        "rx": 6,
        "ry": 6.2,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 92.5,
        "y": 72.3,
        "rx": 5.6,
        "ry": 5.9,
        "label": "まちがい 8"
      },
      {
        "id": "d_add_1",
        "x": 27.8,
        "y": 48.6,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "stage_06",
    "level": "easy",
    "style": "flat",
    "title": "うみの なかまたち",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐙",
    "stampName": "うみの たこさん",
    "origImage": "assets/zip/stage_06_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_06_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 27.1,
        "y": 75.7,
        "rx": 16.2,
        "ry": 18.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 60.5,
        "y": 50.9,
        "rx": 12.5,
        "ry": 9.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 71,
        "y": 88.7,
        "rx": 11.5,
        "ry": 9.7,
        "label": "カニの いろ（あか → オレンジ）"
      },
      {
        "id": "d4",
        "x": 50.4,
        "y": 88.5,
        "rx": 5.7,
        "ry": 5.4,
        "label": "ヒトデの いろ（オレンジ → きいろ）"
      },
      {
        "id": "d5",
        "x": 54.3,
        "y": 95.1,
        "rx": 5,
        "ry": 5.2,
        "label": "むらさきの かいがら"
      },
      {
        "id": "d6",
        "x": 50.8,
        "y": 5.1,
        "rx": 12.7,
        "ry": 7,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 91,
        "y": 61.7,
        "rx": 13.4,
        "ry": 19.1,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 36.7,
        "y": 42.6,
        "rx": 7.1,
        "ry": 6.7,
        "label": "まちがい 8"
      },
      {
        "id": "d9",
        "x": 87.9,
        "y": 26.1,
        "rx": 6.5,
        "ry": 5.4,
        "label": "まちがい 9"
      },
      {
        "id": "d_add_1",
        "x": 9.6,
        "y": 90.1,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 10"
      },
      {
        "id": "d_add_2",
        "x": 87.3,
        "y": 95.3,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 11"
      },
      {
        "id": "d_fix_12",
        "x": 81.5,
        "y": 78,
        "rx": 6.5,
        "ry": 6,
        "label": "かいの いろ"
      }
    ]
  },
  {
    "id": "stage_07",
    "level": "easy",
    "style": "flat",
    "title": "ゆうえんちで あそぼう",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎡",
    "stampName": "ゆうえんち",
    "origImage": "assets/zip/stage_07_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_07_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 13.6,
        "y": 87.3,
        "rx": 16.8,
        "ry": 13.2,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 87.5,
        "y": 45.4,
        "rx": 14.1,
        "ry": 8.5,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 12.7,
        "y": 47.9,
        "rx": 12.3,
        "ry": 16.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 87.8,
        "y": 64.8,
        "rx": 12.8,
        "ry": 7.2,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 23.6,
        "y": 22.7,
        "rx": 8.7,
        "ry": 7.9,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 72.6,
        "y": 4.6,
        "rx": 5.1,
        "ry": 5.1,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 59.1,
        "y": 75.9,
        "rx": 6.4,
        "ry": 6.1,
        "label": "まちがい 7"
      },
      {
        "id": "d_add_1",
        "x": 25.2,
        "y": 60,
        "rx": 7.4,
        "ry": 6.6,
        "label": "ちがい 8"
      },
      {
        "id": "d_add_2",
        "x": 58.2,
        "y": 40.2,
        "rx": 5.5,
        "ry": 6.1,
        "label": "ちがい 9"
      },
      {
        "id": "d_fix_10",
        "x": 44,
        "y": 83,
        "rx": 7.5,
        "ry": 7.5,
        "label": "ねずみの ぼうし"
      },
      {
        "id": "d_st_1",
        "x": 25.8,
        "y": 69.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 11"
      }
    ]
  },
  {
    "id": "stage_08",
    "level": "easy",
    "style": "flat",
    "title": "もりの キャンプ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "⛺",
    "stampName": "キャンプ うさぎ",
    "origImage": "assets/zip/stage_08_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_08_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 46.4,
        "y": 65.3,
        "rx": 13.6,
        "ry": 10.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 84.4,
        "y": 6.4,
        "rx": 7.8,
        "ry": 5.4,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 25.8,
        "y": 89.4,
        "rx": 7.5,
        "ry": 5,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 42.5,
        "y": 41.5,
        "rx": 6,
        "ry": 7.3,
        "label": "まちがい 4"
      },
      {
        "id": "d_fix_5",
        "x": 25,
        "y": 16,
        "rx": 6.5,
        "ry": 6,
        "label": "ふくろうの め"
      },
      {
        "id": "d_fix_6",
        "x": 79,
        "y": 88.5,
        "rx": 7.5,
        "ry": 6.5,
        "label": "ねぶくろの もよう"
      },
      {
        "id": "d_st_1",
        "x": 53.9,
        "y": 47.7,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 7"
      },
      {
        "id": "d_st_2",
        "x": 72.7,
        "y": 66.4,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_st_3",
        "x": 16.4,
        "y": 69.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "stage_09",
    "level": "easy",
    "style": "flat",
    "title": "ペンギンの アイスやさん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐧",
    "stampName": "アイス ペンギン",
    "origImage": "assets/zip/stage_09_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_09_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 54.6,
        "y": 92,
        "rx": 14.8,
        "ry": 9,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 35.9,
        "y": 66.8,
        "rx": 15.7,
        "ry": 11.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 85.8,
        "y": 28.5,
        "rx": 7.8,
        "ry": 9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 8.6,
        "y": 33.6,
        "rx": 8.7,
        "ry": 7.4,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 55.7,
        "y": 49.3,
        "rx": 15.5,
        "ry": 6.8,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 80.4,
        "y": 72.3,
        "rx": 7.6,
        "ry": 7.4,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 30.8,
        "y": 37.3,
        "rx": 5.4,
        "ry": 5.3,
        "label": "まちがい 7"
      }
    ]
  },
  {
    "id": "stage_10",
    "level": "easy",
    "style": "flat",
    "title": "なつの かいすいよく",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🏖️",
    "stampName": "なつの うみ",
    "origImage": "assets/zip/stage_10_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_10_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 34.4,
        "y": 35.2,
        "rx": 18,
        "ry": 11.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 90.6,
        "y": 37.7,
        "rx": 13.8,
        "ry": 11.1,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 61.1,
        "y": 62.2,
        "rx": 15.1,
        "ry": 11.1,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 86,
        "y": 83.2,
        "rx": 14.9,
        "ry": 9.3,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 40.5,
        "y": 95.7,
        "rx": 8.9,
        "ry": 7.7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 13.8,
        "y": 15.6,
        "rx": 5.5,
        "ry": 5.9,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 34.4,
        "y": 60.4,
        "rx": 5.5,
        "ry": 5.5,
        "label": "まちがい 7"
      }
    ]
  },
  {
    "id": "prototype_01",
    "level": "easy",
    "style": "flat",
    "title": "もりの すべりだい 1",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🌳",
    "stampName": "すべりだい 1",
    "origImage": "assets/zip/prototype_01_orig.jpg?v=20",
    "diffImage": "assets/zip/prototype_01_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 16,
        "y": 18.8,
        "rx": 12.5,
        "ry": 9.5,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 86.2,
        "y": 92.7,
        "rx": 16.1,
        "ry": 9.1,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 23.6,
        "y": 91.9,
        "rx": 8.5,
        "ry": 9.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 50,
        "y": 7,
        "rx": 8.5,
        "ry": 8,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 44.5,
        "y": 71,
        "rx": 6.6,
        "ry": 7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 39.2,
        "y": 35.1,
        "rx": 5.5,
        "ry": 5.7,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 77,
        "y": 46.3,
        "rx": 5.8,
        "ry": 5,
        "label": "まちがい 7"
      }
    ]
  },
  {
    "id": "prototype_02",
    "level": "easy",
    "style": "flat",
    "title": "もりの すべりだい 2",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐿️",
    "stampName": "すべりだい 2",
    "origImage": "assets/zip/prototype_02_orig.jpg?v=20",
    "diffImage": "assets/zip/prototype_02_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 87.8,
        "y": 91.2,
        "rx": 13.7,
        "ry": 10.9,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 18,
        "y": 19.3,
        "rx": 12.6,
        "ry": 12.5,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 17.2,
        "y": 74.2,
        "rx": 12.8,
        "ry": 12.3,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 37.6,
        "y": 93.3,
        "rx": 8.2,
        "ry": 9.4,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 58.9,
        "y": 7.5,
        "rx": 8.4,
        "ry": 8.5,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 85.7,
        "y": 9.9,
        "rx": 5.8,
        "ry": 6.3,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 51.3,
        "y": 72.5,
        "rx": 6.1,
        "ry": 5.7,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 48.1,
        "y": 32.5,
        "rx": 5,
        "ry": 5.4,
        "label": "まちがい 8"
      },
      {
        "id": "d9",
        "x": 80.5,
        "y": 50.9,
        "rx": 5.8,
        "ry": 6.5,
        "label": "まちがい 9"
      },
      {
        "id": "d10",
        "x": 85.5,
        "y": 25.9,
        "rx": 5.5,
        "ry": 5,
        "label": "まちがい 10"
      }
    ]
  },
  {
    "id": "stage_11",
    "level": "normal",
    "style": "flat",
    "title": "さくらの おはなみ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🌸",
    "stampName": "おはなみ くま",
    "origImage": "assets/zip/stage_11_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_11_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 52,
        "y": 71.9,
        "rx": 14.4,
        "ry": 8.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 19.7,
        "y": 28,
        "rx": 14.6,
        "ry": 14.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 60.5,
        "y": 29.9,
        "rx": 7.3,
        "ry": 7.2,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 47.5,
        "y": 87.5,
        "rx": 8.5,
        "ry": 4.9,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 78,
        "y": 93.7,
        "rx": 6.3,
        "ry": 4.9,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 60.3,
        "y": 9.2,
        "rx": 7.6,
        "ry": 5.1,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 80.1,
        "y": 74,
        "rx": 5,
        "ry": 4.9,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 81.8,
        "y": 56.3,
        "rx": 5,
        "ry": 4.9,
        "label": "まちがい 8"
      },
      {
        "id": "d_add_1",
        "x": 24.2,
        "y": 52.8,
        "rx": 6,
        "ry": 5.5,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "stage_12",
    "level": "normal",
    "style": "flat",
    "title": "もりの おんがくかい",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎵",
    "stampName": "おんがくかい",
    "origImage": "assets/zip/stage_12_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_12_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 78.9,
        "y": 51.5,
        "rx": 14.4,
        "ry": 6.2,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 54.1,
        "y": 10.8,
        "rx": 5.2,
        "ry": 5.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 68.5,
        "y": 73.2,
        "rx": 5,
        "ry": 5.2,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 66.1,
        "y": 29.9,
        "rx": 5,
        "ry": 5,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 43.9,
        "y": 78.6,
        "rx": 5,
        "ry": 5,
        "label": "まちがい 5"
      },
      {
        "id": "d_add_1",
        "x": 86.4,
        "y": 8.9,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 6"
      },
      {
        "id": "d_add_2",
        "x": 13.4,
        "y": 8.6,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 7"
      },
      {
        "id": "d_fix_8",
        "x": 50,
        "y": 51,
        "rx": 7.5,
        "ry": 6.5,
        "label": "ふめんだいの おんぷ"
      },
      {
        "id": "d_st_1",
        "x": 32,
        "y": 24.2,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 9"
      },
      {
        "id": "d_st_2",
        "x": 33.6,
        "y": 66.4,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 10"
      },
      {
        "id": "d_st_3",
        "x": 72.7,
        "y": 3.9,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 11"
      },
      {
        "id": "d_st_4",
        "x": 22.7,
        "y": 75.8,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 12"
      }
    ]
  },
  {
    "id": "stage_13",
    "level": "normal",
    "style": "flat",
    "title": "うちゅう ステーション",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🚀",
    "stampName": "うちゅう くま",
    "origImage": "assets/zip/stage_13_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_13_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 19.2,
        "y": 24.3,
        "rx": 15.1,
        "ry": 10.1,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 43.5,
        "y": 58.9,
        "rx": 8.1,
        "ry": 6.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 65.5,
        "y": 78.1,
        "rx": 10.9,
        "ry": 11.1,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 56.2,
        "y": 22.2,
        "rx": 6.8,
        "ry": 6.4,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 65.8,
        "y": 40.4,
        "rx": 7.5,
        "ry": 6.2,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 84.1,
        "y": 44.2,
        "rx": 5,
        "ry": 5.3,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 17.1,
        "y": 61.3,
        "rx": 5,
        "ry": 4.9,
        "label": "まちがい 7"
      },
      {
        "id": "d_add_1",
        "x": 96.4,
        "y": 31.7,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_add_2",
        "x": 33.3,
        "y": 81.5,
        "rx": 8.1,
        "ry": 12.6,
        "label": "ちがい 9"
      },
      {
        "id": "d_add_3",
        "x": 68.7,
        "y": 27.1,
        "rx": 5.5,
        "ry": 6.9,
        "label": "ちがい 10"
      },
      {
        "id": "d_st_1",
        "x": 8.6,
        "y": 83.6,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 11"
      }
    ]
  },
  {
    "id": "stage_14",
    "level": "normal",
    "style": "flat",
    "title": "あきの くりひろい",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🌰",
    "stampName": "あきの もり",
    "origImage": "assets/zip/stage_14_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_14_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 52.5,
        "y": 88.6,
        "rx": 14.1,
        "ry": 7.7,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 17.3,
        "y": 51.5,
        "rx": 11.7,
        "ry": 6.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 42.4,
        "y": 67.3,
        "rx": 7.1,
        "ry": 7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 78.1,
        "y": 93.5,
        "rx": 9.9,
        "ry": 6.4,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 64.6,
        "y": 12.4,
        "rx": 5.7,
        "ry": 7.7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 53.6,
        "y": 8.6,
        "rx": 6.8,
        "ry": 8,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 15.6,
        "y": 78,
        "rx": 5,
        "ry": 6,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 79.7,
        "y": 22.4,
        "rx": 5,
        "ry": 5.4,
        "label": "まちがい 8"
      },
      {
        "id": "d_add_1",
        "x": 68,
        "y": 72,
        "rx": 5.5,
        "ry": 6.2,
        "label": "ちがい 9"
      },
      {
        "id": "d_st_1",
        "x": 27.3,
        "y": 28.9,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 10"
      }
    ]
  },
  {
    "id": "stage_15",
    "level": "normal",
    "style": "flat",
    "title": "ゆきやまの スキー",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "⛷️",
    "stampName": "スキー くま",
    "origImage": "assets/zip/stage_15_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_15_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 78,
        "y": 60.2,
        "rx": 11.4,
        "ry": 7.3,
        "label": "スノーボードと くつの いろ"
      },
      {
        "id": "d2",
        "x": 98,
        "y": 62.5,
        "rx": 6.3,
        "ry": 5.7,
        "label": "きに とまった ことり"
      },
      {
        "id": "d3",
        "x": 59.1,
        "y": 72.1,
        "rx": 10.3,
        "ry": 7.9,
        "label": "ペンギンの ぼうし"
      },
      {
        "id": "d4",
        "x": 56.3,
        "y": 40.6,
        "rx": 13.2,
        "ry": 11.1,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 7.1,
        "y": 72.3,
        "rx": 8,
        "ry": 7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 78.6,
        "y": 40.6,
        "rx": 8,
        "ry": 6.6,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 28.8,
        "y": 11.9,
        "rx": 5.7,
        "ry": 5.4,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 47.7,
        "y": 12.7,
        "rx": 9.7,
        "ry": 5.7,
        "label": "まちがい 8"
      },
      {
        "id": "d9",
        "x": 24.3,
        "y": 73.8,
        "rx": 5.5,
        "ry": 5.4,
        "label": "まちがい 9"
      },
      {
        "id": "d_add_1",
        "x": 29.7,
        "y": 51.5,
        "rx": 7.4,
        "ry": 5.5,
        "label": "ちがい 10"
      },
      {
        "id": "d_add_2",
        "x": 21.1,
        "y": 23.7,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 11"
      }
    ]
  },
  {
    "id": "stage_16",
    "level": "normal",
    "style": "flat",
    "title": "おへやで おもちゃあそび",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🧸",
    "stampName": "おもちゃ ばこ",
    "origImage": "assets/zip/stage_16_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_16_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 14.7,
        "y": 48.7,
        "rx": 7.9,
        "ry": 8.6,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 55.2,
        "y": 87,
        "rx": 7.6,
        "ry": 12,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 55.6,
        "y": 55.4,
        "rx": 11.4,
        "ry": 6.5,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 83.7,
        "y": 82.1,
        "rx": 10.3,
        "ry": 7.1,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 91.5,
        "y": 21,
        "rx": 7.6,
        "ry": 10.6,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 94.4,
        "y": 59.6,
        "rx": 7.4,
        "ry": 6.5,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 74.6,
        "y": 3,
        "rx": 5.1,
        "ry": 5,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 18.7,
        "y": 20.6,
        "rx": 5.1,
        "ry": 5,
        "label": "まちがい 8"
      },
      {
        "id": "d_add_1",
        "x": 22.8,
        "y": 92.2,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 9"
      },
      {
        "id": "d_fix_10",
        "x": 40.5,
        "y": 13,
        "rx": 7,
        "ry": 7,
        "label": "ねことけいの はり"
      }
    ]
  },
  {
    "id": "stage_17",
    "level": "normal",
    "style": "flat",
    "title": "なつの むしとり",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🌻",
    "stampName": "むしとり",
    "origImage": "assets/zip/stage_17_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_17_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 50.4,
        "y": 39.6,
        "rx": 9.3,
        "ry": 15.1,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 21,
        "y": 41.8,
        "rx": 6.7,
        "ry": 8.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 65.2,
        "y": 87.9,
        "rx": 8.5,
        "ry": 5.3,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 73.9,
        "y": 36.7,
        "rx": 8.5,
        "ry": 5.1,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 64.9,
        "y": 8.4,
        "rx": 13.9,
        "ry": 8.4,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 87.3,
        "y": 74.3,
        "rx": 6.4,
        "ry": 4.9,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 10.2,
        "y": 25.7,
        "rx": 5.7,
        "ry": 8,
        "label": "まちがい 7"
      },
      {
        "id": "d_st_1",
        "x": 16.4,
        "y": 83.6,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      }
    ]
  },
  {
    "id": "stage_18",
    "level": "normal",
    "style": "flat",
    "title": "うみの ゆうえんち",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐢",
    "stampName": "うみの ゆうえんち",
    "origImage": "assets/zip/stage_18_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_18_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 73.9,
        "y": 48.9,
        "rx": 16.3,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 17.8,
        "y": 86.4,
        "rx": 11.1,
        "ry": 6.4,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 49.5,
        "y": 92.9,
        "rx": 6.5,
        "ry": 5.9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 29.7,
        "y": 56.1,
        "rx": 8.9,
        "ry": 5.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 19.7,
        "y": 3.4,
        "rx": 6.5,
        "ry": 5.9,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 46,
        "y": 5.3,
        "rx": 5.2,
        "ry": 5.6,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 74.5,
        "y": 89.3,
        "rx": 5.2,
        "ry": 5.6,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 20.6,
        "y": 36.8,
        "rx": 9.5,
        "ry": 6.2,
        "label": "まちがい 8"
      },
      {
        "id": "d9",
        "x": 46,
        "y": 77.1,
        "rx": 5.2,
        "ry": 5.1,
        "label": "まちがい 9"
      },
      {
        "id": "d_add_1",
        "x": 19.9,
        "y": 22.7,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 10"
      },
      {
        "id": "d_add_2",
        "x": 32.7,
        "y": 30.8,
        "rx": 5.5,
        "ry": 5.7,
        "label": "ちがい 11"
      }
    ]
  },
  {
    "id": "stage_19",
    "level": "normal",
    "style": "flat",
    "title": "ハロウィン パーティー",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎃",
    "stampName": "ハロウィン",
    "origImage": "assets/zip/stage_19_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_19_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 84.3,
        "y": 67.1,
        "rx": 12.7,
        "ry": 10.8,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 74.3,
        "y": 26.4,
        "rx": 6.1,
        "ry": 6.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 39.8,
        "y": 4.9,
        "rx": 9.7,
        "ry": 8.4,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 36.5,
        "y": 69.5,
        "rx": 14.8,
        "ry": 8.4,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 17.9,
        "y": 26,
        "rx": 17.2,
        "ry": 9.9,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 13.5,
        "y": 4.7,
        "rx": 5.5,
        "ry": 5.9,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 85.2,
        "y": 95.3,
        "rx": 6.4,
        "ry": 6.2,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 38.9,
        "y": 50.1,
        "rx": 5.5,
        "ry": 6.2,
        "label": "まちがい 8"
      },
      {
        "id": "d9",
        "x": 20.3,
        "y": 46.1,
        "rx": 5.8,
        "ry": 5.2,
        "label": "まちがい 9"
      },
      {
        "id": "d10",
        "x": 37.3,
        "y": 37,
        "rx": 8.3,
        "ry": 5.2,
        "label": "まちがい 10"
      },
      {
        "id": "d_add_1",
        "x": 13,
        "y": 72.8,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 11"
      },
      {
        "id": "d_add_2",
        "x": 22.2,
        "y": 62.8,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 12"
      }
    ]
  },
  {
    "id": "stage_20",
    "level": "normal",
    "style": "flat",
    "title": "まちの パンやさん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🥖",
    "stampName": "まちの パンや",
    "origImage": "assets/zip/stage_20_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_20_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 35.1,
        "y": 10.9,
        "rx": 20,
        "ry": 7.7,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 15.8,
        "y": 80.7,
        "rx": 13.5,
        "ry": 8.4,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 41.6,
        "y": 53.4,
        "rx": 9.2,
        "ry": 10.2,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 76.7,
        "y": 34.8,
        "rx": 17.4,
        "ry": 15.3,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 75.8,
        "y": 87.9,
        "rx": 8,
        "ry": 6.2,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 95.4,
        "y": 43.3,
        "rx": 5,
        "ry": 5.8,
        "label": "まちがい 6"
      },
      {
        "id": "d_add_1",
        "x": 6.8,
        "y": 8.7,
        "rx": 9,
        "ry": 10.7,
        "label": "ちがい 7"
      },
      {
        "id": "d_add_2",
        "x": 97.2,
        "y": 19.1,
        "rx": 5.5,
        "ry": 5.8,
        "label": "ちがい 8"
      },
      {
        "id": "d_add_3",
        "x": 82.8,
        "y": 61.2,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 9"
      },
      {
        "id": "d_add_4",
        "x": 10.1,
        "y": 32.9,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 10"
      },
      {
        "id": "d_fix_11",
        "x": 12.5,
        "y": 60,
        "rx": 6.5,
        "ry": 8,
        "label": "こくばんの え"
      }
    ]
  },
  {
    "id": "stage_21",
    "level": "hard",
    "style": "flat",
    "title": "もりの としょかん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "📚",
    "stampName": "としょかん",
    "origImage": "assets/zip/stage_21_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_21_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 15,
        "y": 6,
        "rx": 8.6,
        "ry": 9.5,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 60.9,
        "y": 88.8,
        "rx": 6,
        "ry": 8.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 55.9,
        "y": 65.4,
        "rx": 13.7,
        "ry": 6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 93.2,
        "y": 78.5,
        "rx": 9.9,
        "ry": 7.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 32.6,
        "y": 61.1,
        "rx": 8.6,
        "ry": 5.4,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 45.5,
        "y": 47,
        "rx": 7.7,
        "ry": 7.1,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 3.3,
        "y": 51.1,
        "rx": 5.3,
        "ry": 5.2,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 93.2,
        "y": 7.1,
        "rx": 5.3,
        "ry": 5.2,
        "label": "まちがい 8"
      },
      {
        "id": "d_fix_9",
        "x": 38,
        "y": 11,
        "rx": 7,
        "ry": 7,
        "label": "とけいの はり"
      }
    ]
  },
  {
    "id": "stage_22",
    "level": "hard",
    "style": "flat",
    "title": "スーパーで おかいもの",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🛒",
    "stampName": "おかいもの",
    "origImage": "assets/zip/stage_22_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_22_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 15.7,
        "y": 90.8,
        "rx": 6.6,
        "ry": 5.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 28.8,
        "y": 21.8,
        "rx": 5.3,
        "ry": 6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 31.4,
        "y": 47.5,
        "rx": 11.1,
        "ry": 11.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 91.6,
        "y": 43.5,
        "rx": 7.6,
        "ry": 6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 5,
        "y": 20.8,
        "rx": 5.3,
        "ry": 6.4,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 64.8,
        "y": 7.2,
        "rx": 6.6,
        "ry": 5.6,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 2.8,
        "y": 45.2,
        "rx": 5.3,
        "ry": 5.2,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 53.4,
        "y": 77.9,
        "rx": 8.3,
        "ry": 8.3,
        "label": "まちがい 8"
      },
      {
        "id": "d9",
        "x": 66.2,
        "y": 56.8,
        "rx": 9.1,
        "ry": 6.4,
        "label": "まちがい 9"
      },
      {
        "id": "d10",
        "x": 70.4,
        "y": 92.5,
        "rx": 6.1,
        "ry": 5.2,
        "label": "まちがい 10"
      }
    ]
  },
  {
    "id": "stage_23",
    "level": "hard",
    "style": "flat",
    "title": "クリスマス パーティー",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎄",
    "stampName": "クリスマス",
    "origImage": "assets/zip/stage_23_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_23_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 26.3,
        "y": 89.8,
        "rx": 8.6,
        "ry": 10.7,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 70.7,
        "y": 41,
        "rx": 12.7,
        "ry": 9.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 12.7,
        "y": 12,
        "rx": 7.5,
        "ry": 10.2,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 47.4,
        "y": 22.7,
        "rx": 7.3,
        "ry": 18,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 95.4,
        "y": 32.6,
        "rx": 6.3,
        "ry": 8.4,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 11.4,
        "y": 32.4,
        "rx": 12,
        "ry": 7,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 94,
        "y": 14.6,
        "rx": 5,
        "ry": 5.2,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 81.3,
        "y": 66.7,
        "rx": 5.7,
        "ry": 7,
        "label": "まちがい 8"
      },
      {
        "id": "d9",
        "x": 18.9,
        "y": 58.4,
        "rx": 5,
        "ry": 5.6,
        "label": "まちがい 9"
      },
      {
        "id": "d_add_1",
        "x": 3.5,
        "y": 46,
        "rx": 5.7,
        "ry": 5.5,
        "label": "ちがい 10"
      },
      {
        "id": "d_add_2",
        "x": 51,
        "y": 58.8,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 11"
      }
    ]
  },
  {
    "id": "stage_24",
    "level": "hard",
    "style": "flat",
    "title": "たのしい なつまつり",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🏮",
    "stampName": "なつまつり",
    "origImage": "assets/zip/stage_24_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_24_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 52.5,
        "y": 64.5,
        "rx": 18,
        "ry": 20,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 18.9,
        "y": 87.7,
        "rx": 17.3,
        "ry": 8.5,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 50.8,
        "y": 8.4,
        "rx": 7.1,
        "ry": 7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 95,
        "y": 87.7,
        "rx": 5.2,
        "ry": 8.5,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 89.2,
        "y": 8.4,
        "rx": 9.8,
        "ry": 9.5,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 88.9,
        "y": 53.3,
        "rx": 7.5,
        "ry": 6.1,
        "label": "まちがい 6"
      },
      {
        "id": "d_add_1",
        "x": 77.9,
        "y": 78.7,
        "rx": 6.7,
        "ry": 8.6,
        "label": "ちがい 7"
      },
      {
        "id": "d_add_2",
        "x": 3.3,
        "y": 45.9,
        "rx": 5.5,
        "ry": 6.2,
        "label": "ちがい 8"
      },
      {
        "id": "d_fix_9",
        "x": 12,
        "y": 12.5,
        "rx": 8,
        "ry": 8,
        "label": "ひだりうえの はなび"
      },
      {
        "id": "d_st_1",
        "x": 28.9,
        "y": 53.9,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 10"
      }
    ]
  },
  {
    "id": "stage_25",
    "level": "hard",
    "style": "flat",
    "title": "すいぞくかん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐬",
    "stampName": "すいぞくかん",
    "origImage": "assets/zip/stage_25_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_25_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 11.8,
        "y": 89.1,
        "rx": 15.1,
        "ry": 11.8,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 85.1,
        "y": 28.4,
        "rx": 15.1,
        "ry": 10,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 12.9,
        "y": 35.6,
        "rx": 6.6,
        "ry": 5.3,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 40.8,
        "y": 69.4,
        "rx": 14.3,
        "ry": 9.4,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 46.4,
        "y": 8,
        "rx": 6.2,
        "ry": 4.9,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 64.4,
        "y": 71.7,
        "rx": 6.2,
        "ry": 6.7,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 7.1,
        "y": 66,
        "rx": 6.2,
        "ry": 5.1,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 63.1,
        "y": 89.6,
        "rx": 5.1,
        "ry": 4.9,
        "label": "まちがい 8"
      },
      {
        "id": "d_st_1",
        "x": 78.9,
        "y": 66.4,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "stage_26",
    "level": "hard",
    "style": "flat",
    "title": "みんなで クッキング",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🍕",
    "stampName": "クッキング",
    "origImage": "assets/zip/stage_26_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_26_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 8.7,
        "y": 68,
        "rx": 12.6,
        "ry": 7.5,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 92.1,
        "y": 8.3,
        "rx": 7.9,
        "ry": 6.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 71.1,
        "y": 90.6,
        "rx": 7,
        "ry": 6.2,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 30,
        "y": 78.1,
        "rx": 6.5,
        "ry": 5.1,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 44.4,
        "y": 29,
        "rx": 5.4,
        "ry": 5.9,
        "label": "まちがい 5"
      },
      {
        "id": "d_add_1",
        "x": 10.7,
        "y": 53.7,
        "rx": 10.1,
        "ry": 6.2,
        "label": "ちがい 6"
      },
      {
        "id": "d_add_2",
        "x": 58.4,
        "y": 18.1,
        "rx": 5.6,
        "ry": 5.5,
        "label": "ちがい 7"
      },
      {
        "id": "d_st_1",
        "x": 82,
        "y": 33.6,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_st_2",
        "x": 25.8,
        "y": 66.4,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 9"
      },
      {
        "id": "d_st_3",
        "x": 39.8,
        "y": 39.8,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 10"
      }
    ]
  },
  {
    "id": "stage_27",
    "level": "hard",
    "style": "flat",
    "title": "サファリ パーク",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🦒",
    "stampName": "サファリ",
    "origImage": "assets/zip/stage_27_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_27_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 33.5,
        "y": 82.7,
        "rx": 18,
        "ry": 13.7,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 22.2,
        "y": 53.1,
        "rx": 14.3,
        "ry": 5.8,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 70.7,
        "y": 13.3,
        "rx": 7.2,
        "ry": 10.2,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 30.6,
        "y": 33,
        "rx": 7.2,
        "ry": 5.3,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 60.1,
        "y": 32.1,
        "rx": 9.1,
        "ry": 6.2,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 48.1,
        "y": 54.9,
        "rx": 5.1,
        "ry": 4.9,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 60.4,
        "y": 53.3,
        "rx": 5.1,
        "ry": 4.9,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 3.8,
        "y": 86.3,
        "rx": 5.1,
        "ry": 5.1,
        "label": "まちがい 8"
      },
      {
        "id": "d_st_1",
        "x": 11.7,
        "y": 96.1,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "stage_28",
    "level": "hard",
    "style": "flat",
    "title": "どうぶつの がっこう",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🏫",
    "stampName": "がっこう",
    "origImage": "assets/zip/stage_28_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_28_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 28.8,
        "y": 24.3,
        "rx": 14.5,
        "ry": 12,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 54.3,
        "y": 91.9,
        "rx": 6.4,
        "ry": 8.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 58.5,
        "y": 63.5,
        "rx": 12.6,
        "ry": 10.4,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 29.8,
        "y": 70.6,
        "rx": 5.7,
        "ry": 4.9,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 90.4,
        "y": 53.9,
        "rx": 7.2,
        "ry": 8,
        "label": "まちがい 5"
      },
      {
        "id": "d_fix_6",
        "x": 87,
        "y": 30,
        "rx": 6.5,
        "ry": 6.5,
        "label": "まどべの はな"
      },
      {
        "id": "d_st_1",
        "x": 64.8,
        "y": 11.7,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 7"
      },
      {
        "id": "d_st_2",
        "x": 75.8,
        "y": 74.2,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_st_3",
        "x": 86.7,
        "y": 86.7,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 9"
      },
      {
        "id": "d_st_4",
        "x": 88.3,
        "y": 75.8,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 10"
      }
    ]
  },
  {
    "id": "stage_29",
    "level": "hard",
    "style": "flat",
    "title": "くうこうで りょこう",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "✈️",
    "stampName": "ひこうき",
    "origImage": "assets/zip/stage_29_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_29_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 63,
        "y": 86.4,
        "rx": 18,
        "ry": 15.2,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 93.9,
        "y": 94.8,
        "rx": 7.2,
        "ry": 6.8,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 26.9,
        "y": 29,
        "rx": 14.4,
        "ry": 9.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 14.6,
        "y": 86.6,
        "rx": 6.7,
        "ry": 7.5,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 73.8,
        "y": 67.8,
        "rx": 6.7,
        "ry": 7.1,
        "label": "まちがい 5"
      },
      {
        "id": "d_add_4",
        "x": 2.4,
        "y": 34.7,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 9"
      },
      {
        "id": "d_st_1",
        "x": 24.2,
        "y": 85.2,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 7"
      },
      {
        "id": "d_st_2",
        "x": 55.5,
        "y": 30.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      }
    ]
  },
  {
    "id": "stage_30",
    "level": "hard",
    "style": "flat",
    "title": "わふう おちゃかい",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🍵",
    "stampName": "おちゃかい",
    "origImage": "assets/zip/stage_30_orig.jpg?v=20",
    "diffImage": "assets/zip/stage_30_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 45.1,
        "y": 59.8,
        "rx": 13.8,
        "ry": 12,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 92.4,
        "y": 80.1,
        "rx": 9.4,
        "ry": 8.9,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 81.3,
        "y": 57.2,
        "rx": 18,
        "ry": 10.4,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 88.3,
        "y": 18,
        "rx": 8.9,
        "ry": 5.7,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 96.6,
        "y": 96.3,
        "rx": 5.2,
        "ry": 5,
        "label": "まちがい 5"
      },
      {
        "id": "d_add_1",
        "x": 57,
        "y": 17.8,
        "rx": 10.7,
        "ry": 5.5,
        "label": "ちがい 6"
      },
      {
        "id": "d_fix_7",
        "x": 20,
        "y": 78,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ねこの ゆのみ"
      }
    ]
  },
  {
    "id": "watercolor_sample",
    "level": "normal",
    "style": "watercolor",
    "title": "もりの パンやさん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🥖",
    "stampName": "もりの パンや",
    "origImage": "assets/styles3/watercolor_sample_orig.jpg?v=20",
    "diffImage": "assets/styles3/watercolor_sample_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 31.4,
        "y": 67.1,
        "rx": 8.4,
        "ry": 5.6,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 87.1,
        "y": 5,
        "rx": 8.8,
        "ry": 6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 31.2,
        "y": 55.3,
        "rx": 6.7,
        "ry": 5.3,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 59.7,
        "y": 48.4,
        "rx": 8.8,
        "ry": 4.7,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 72.8,
        "y": 71.1,
        "rx": 4.7,
        "ry": 4.7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 75.5,
        "y": 85.9,
        "rx": 4.7,
        "ry": 4.7,
        "label": "まちがい 6"
      },
      {
        "id": "d_add_1",
        "x": 32.9,
        "y": 95.8,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 7"
      },
      {
        "id": "d_add_2",
        "x": 20.5,
        "y": 61.1,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_fix_9",
        "x": 27.5,
        "y": 83,
        "rx": 7.5,
        "ry": 6.5,
        "label": "ておしぐるまの なかみ"
      },
      {
        "id": "d_st_1",
        "x": 60.2,
        "y": 22.7,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 10"
      },
      {
        "id": "d_st_2",
        "x": 57,
        "y": 66.4,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 11"
      }
    ]
  },
  {
    "id": "watercolor_01",
    "level": "normal",
    "style": "watercolor",
    "title": "あきの おんがくかい",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎻",
    "stampName": "あきの バイオリン",
    "origImage": "assets/styles3/watercolor_01_orig.jpg?v=20",
    "diffImage": "assets/styles3/watercolor_01_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 88.8,
        "y": 25.9,
        "rx": 6,
        "ry": 8.5,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 21.7,
        "y": 83.5,
        "rx": 7.2,
        "ry": 4.9,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 95.8,
        "y": 70.3,
        "rx": 6.8,
        "ry": 4.9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 80.9,
        "y": 55.6,
        "rx": 6.8,
        "ry": 4.9,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 50.6,
        "y": 4.5,
        "rx": 6.2,
        "ry": 4.9,
        "label": "まちがい 5"
      },
      {
        "id": "d_fix_6",
        "x": 66.5,
        "y": 80.5,
        "rx": 7,
        "ry": 7,
        "label": "ねこの エプロン"
      },
      {
        "id": "d_st_1",
        "x": 43,
        "y": 38.3,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 7"
      },
      {
        "id": "d_st_2",
        "x": 27.3,
        "y": 16.4,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_st_3",
        "x": 27.3,
        "y": 47.7,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 9"
      },
      {
        "id": "d_st_4",
        "x": 35.2,
        "y": 72.7,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 10"
      }
    ]
  },
  {
    "id": "watercolor_02",
    "level": "normal",
    "style": "watercolor",
    "title": "はちみつ やさん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🍯",
    "stampName": "はちみつ くま",
    "origImage": "assets/styles3/watercolor_02_orig.jpg?v=20",
    "diffImage": "assets/styles3/watercolor_02_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 14.5,
        "y": 74.8,
        "rx": 7.5,
        "ry": 4.9,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 82.7,
        "y": 27.5,
        "rx": 6.1,
        "ry": 6.1,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 15.3,
        "y": 40.2,
        "rx": 5.4,
        "ry": 4.9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 50.8,
        "y": 19,
        "rx": 5,
        "ry": 4.9,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 35.4,
        "y": 81.6,
        "rx": 8.3,
        "ry": 4.9,
        "label": "まちがい 5"
      },
      {
        "id": "d_add_1",
        "x": 90.4,
        "y": 74,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 6"
      },
      {
        "id": "d_st_1",
        "x": 64.8,
        "y": 58.6,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 7"
      }
    ]
  },
  {
    "id": "watercolor_03",
    "level": "normal",
    "style": "watercolor",
    "title": "ほしぞら キャンプ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🌠",
    "stampName": "ほしぞら キャンプ",
    "origImage": "assets/styles3/watercolor_03_orig.jpg?v=20",
    "diffImage": "assets/styles3/watercolor_03_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 11.9,
        "y": 94.5,
        "rx": 10.3,
        "ry": 6.2,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 60.1,
        "y": 68.3,
        "rx": 6.2,
        "ry": 8.1,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 69.3,
        "y": 90.3,
        "rx": 5.4,
        "ry": 7.4,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 13.9,
        "y": 66.8,
        "rx": 7,
        "ry": 8.1,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 58.9,
        "y": 47.4,
        "rx": 5,
        "ry": 5,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 93,
        "y": 53.1,
        "rx": 5,
        "ry": 5.6,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 20.3,
        "y": 23.7,
        "rx": 5,
        "ry": 5,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 73.7,
        "y": 4.5,
        "rx": 5.4,
        "ry": 5,
        "label": "まちがい 8"
      },
      {
        "id": "d_add_1",
        "x": 42.7,
        "y": 73.4,
        "rx": 5.5,
        "ry": 11.9,
        "label": "ちがい 9"
      },
      {
        "id": "d_st_1",
        "x": 28.9,
        "y": 80.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 10"
      }
    ]
  },
  {
    "id": "watercolor_04",
    "level": "normal",
    "style": "watercolor",
    "title": "きの うえの としょかん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "📖",
    "stampName": "きの としょかん",
    "origImage": "assets/styles3/watercolor_04_orig.jpg?v=20",
    "diffImage": "assets/styles3/watercolor_04_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 92.6,
        "y": 63.3,
        "rx": 8.9,
        "ry": 7,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 35.9,
        "y": 68.1,
        "rx": 7.1,
        "ry": 5.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 82.4,
        "y": 29.4,
        "rx": 5.4,
        "ry": 4.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 39,
        "y": 8.3,
        "rx": 4.8,
        "ry": 4.8,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 17.9,
        "y": 11.8,
        "rx": 5.7,
        "ry": 19.3,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 73,
        "y": 82.7,
        "rx": 11.5,
        "ry": 9.4,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 17.7,
        "y": 42.9,
        "rx": 6.9,
        "ry": 7.8,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 44,
        "y": 25.7,
        "rx": 4.8,
        "ry": 4.8,
        "label": "まちがい 8"
      },
      {
        "id": "d_add_1",
        "x": 48.7,
        "y": 44.3,
        "rx": 5.6,
        "ry": 5.5,
        "label": "ちがい 9"
      },
      {
        "id": "d_fix_10",
        "x": 20.5,
        "y": 84.5,
        "rx": 7,
        "ry": 6.5,
        "label": "いぬの ほんの いろ"
      }
    ]
  },
  {
    "id": "watercolor_05",
    "level": "normal",
    "style": "watercolor",
    "title": "ゆきの クリスマス",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "⛄",
    "stampName": "ゆきの まち",
    "origImage": "assets/styles3/watercolor_05_orig.jpg?v=20",
    "diffImage": "assets/styles3/watercolor_05_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 4,
        "y": 85.2,
        "rx": 9.8,
        "ry": 8.9,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 9.6,
        "y": 5.9,
        "rx": 7.3,
        "ry": 7.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 59.3,
        "y": 76.6,
        "rx": 6.6,
        "ry": 6.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 84.6,
        "y": 61.4,
        "rx": 6.8,
        "ry": 5.5,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 28.6,
        "y": 63.8,
        "rx": 5.5,
        "ry": 6.5,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 91.9,
        "y": 35.5,
        "rx": 6,
        "ry": 5.7,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 37.9,
        "y": 87.4,
        "rx": 6.6,
        "ry": 11.6,
        "label": "まちがい 7"
      },
      {
        "id": "d_add_1",
        "x": 45.2,
        "y": 72.8,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_add_2",
        "x": 88.7,
        "y": 96.7,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 9"
      },
      {
        "id": "d_add_3",
        "x": 54.6,
        "y": 43.6,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 10"
      }
    ]
  },
  {
    "id": "watercolor_hard_01",
    "level": "hard",
    "style": "watercolor",
    "title": "こうちゃの おみせ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "☕",
    "stampName": "ティータイム",
    "origImage": "assets/styles3/watercolor_hard_01_orig.jpg?v=20",
    "diffImage": "assets/styles3/watercolor_hard_01_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 58.9,
        "y": 84.6,
        "rx": 10.3,
        "ry": 12.8,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 86.8,
        "y": 89.7,
        "rx": 14.3,
        "ry": 10,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 31.6,
        "y": 21.9,
        "rx": 4.7,
        "ry": 5.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 14.1,
        "y": 67.1,
        "rx": 4.7,
        "ry": 6.9,
        "label": "まちがい 4"
      },
      {
        "id": "d_st_1",
        "x": 19.5,
        "y": 19.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 5"
      }
    ]
  },
  {
    "id": "watercolor_hard_02",
    "level": "hard",
    "style": "watercolor",
    "title": "ガラスの おはなやさん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🌿",
    "stampName": "ガラスの にわ",
    "origImage": "assets/styles3/watercolor_hard_02_orig.jpg?v=20",
    "diffImage": "assets/styles3/watercolor_hard_02_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 72,
        "y": 17.5,
        "rx": 7.8,
        "ry": 10.5,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 16.4,
        "y": 24.4,
        "rx": 19.2,
        "ry": 16.5,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 46.8,
        "y": 28,
        "rx": 5.7,
        "ry": 5.3,
        "label": "まちがい 3"
      }
    ]
  },
  {
    "id": "watercolor_hard_03",
    "level": "hard",
    "style": "watercolor",
    "title": "すいしゃの パンこうぼう",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🌾",
    "stampName": "すいしゃ ごや",
    "origImage": "assets/styles3/watercolor_hard_03_orig.jpg?v=20",
    "diffImage": "assets/styles3/watercolor_hard_03_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 94.8,
        "y": 13.8,
        "rx": 5.2,
        "ry": 8.1,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 58.1,
        "y": 16.7,
        "rx": 5.2,
        "ry": 5.5,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 46.4,
        "y": 87.1,
        "rx": 5.2,
        "ry": 6.5,
        "label": "まちがい 3"
      },
      {
        "id": "d_add_1",
        "x": 53.5,
        "y": 29.7,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 4"
      },
      {
        "id": "d_st_1",
        "x": 3.9,
        "y": 89.8,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 5"
      }
    ]
  },
  {
    "id": "watercolor_hard_04",
    "level": "hard",
    "style": "watercolor",
    "title": "ほしを みる へや",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🔭",
    "stampName": "てんもんだい",
    "origImage": "assets/styles3/watercolor_hard_04_orig.jpg?v=20",
    "diffImage": "assets/styles3/watercolor_hard_04_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 39.7,
        "y": 25.9,
        "rx": 8.1,
        "ry": 8.5,
        "label": "ちがい 1"
      },
      {
        "id": "d2",
        "x": 19.2,
        "y": 23.2,
        "rx": 5.8,
        "ry": 7.4,
        "label": "ちがい 2"
      },
      {
        "id": "d3",
        "x": 55.7,
        "y": 26,
        "rx": 5.5,
        "ry": 7,
        "label": "ちがい 3"
      },
      {
        "id": "d4",
        "x": 28.4,
        "y": 37.6,
        "rx": 5.5,
        "ry": 5.6,
        "label": "ちがい 4"
      },
      {
        "id": "d5",
        "x": 25.8,
        "y": 50.3,
        "rx": 5.5,
        "ry": 6.3,
        "label": "ちがい 5"
      }
    ]
  },
  {
    "id": "watercolor_hard_05",
    "level": "hard",
    "style": "watercolor",
    "title": "ぶどう ばたけ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🍇",
    "stampName": "ぶどう がり",
    "origImage": "assets/styles3/watercolor_hard_05_orig.jpg?v=20",
    "diffImage": "assets/styles3/watercolor_hard_05_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 60.5,
        "y": 71.5,
        "rx": 4.9,
        "ry": 4.9,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 48.6,
        "y": 64.6,
        "rx": 7,
        "ry": 6.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 9.4,
        "y": 28.7,
        "rx": 5.1,
        "ry": 4.9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 50.9,
        "y": 76.9,
        "rx": 4.9,
        "ry": 4.9,
        "label": "まちがい 4"
      },
      {
        "id": "d_fix_5",
        "x": 70,
        "y": 24,
        "rx": 6.5,
        "ry": 7.5,
        "label": "しろの たれまく"
      },
      {
        "id": "d_st_1",
        "x": 43,
        "y": 43,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 6"
      },
      {
        "id": "d_st_2",
        "x": 77.3,
        "y": 66.4,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 7"
      }
    ]
  },
  {
    "id": "clay_sample",
    "level": "normal",
    "style": "clay",
    "title": "うみの なかの カフェ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐙",
    "stampName": "うみの カフェ",
    "origImage": "assets/styles3/clay_sample_orig.jpg?v=20",
    "diffImage": "assets/styles3/clay_sample_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 11.5,
        "y": 18.8,
        "rx": 14.3,
        "ry": 14.8,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 49.3,
        "y": 60.2,
        "rx": 12.9,
        "ry": 10.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 44.6,
        "y": 24.4,
        "rx": 9.2,
        "ry": 7.1,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 82.9,
        "y": 62,
        "rx": 13.7,
        "ry": 6.3,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 83.7,
        "y": 89.7,
        "rx": 6.5,
        "ry": 9.5,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 97.4,
        "y": 21.2,
        "rx": 5,
        "ry": 6.1,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 88.4,
        "y": 37,
        "rx": 5,
        "ry": 4.8,
        "label": "まちがい 7"
      },
      {
        "id": "d_fix_8",
        "x": 9.5,
        "y": 63,
        "rx": 6.5,
        "ry": 7,
        "label": "こくばんの マーク"
      }
    ]
  },
  {
    "id": "clay_01",
    "level": "normal",
    "style": "clay",
    "title": "つきの うえの ぼうけん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🌙",
    "stampName": "つきの くま",
    "origImage": "assets/styles3/clay_01_orig.jpg?v=20",
    "diffImage": "assets/styles3/clay_01_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 16.2,
        "y": 10.5,
        "rx": 13,
        "ry": 11.8,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 2,
        "y": 68,
        "rx": 6.6,
        "ry": 5.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 55.2,
        "y": 60.1,
        "rx": 6.6,
        "ry": 9.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 21.5,
        "y": 36.9,
        "rx": 6.6,
        "ry": 5.3,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 60.3,
        "y": 87.5,
        "rx": 5.5,
        "ry": 6,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 10.7,
        "y": 42.2,
        "rx": 5.5,
        "ry": 5.3,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 70.1,
        "y": 57.4,
        "rx": 5.5,
        "ry": 5.3,
        "label": "まちがい 7"
      },
      {
        "id": "d_st_1",
        "x": 83.6,
        "y": 78.9,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      }
    ]
  },
  {
    "id": "clay_02",
    "level": "normal",
    "style": "clay",
    "title": "おかしの いえ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎂",
    "stampName": "おかしの いえ",
    "origImage": "assets/styles3/clay_02_orig.jpg?v=20",
    "diffImage": "assets/styles3/clay_02_diff.jpg?v=20",
    "differences": [
      {
        "id": "candy",
        "x": 8.9,
        "y": 55.3,
        "rx": 8.4,
        "ry": 15.4,
        "label": "つえの キャンディの いろ（あか → みどり）"
      },
      {
        "id": "apron",
        "x": 23.9,
        "y": 71.2,
        "rx": 9.5,
        "ry": 10.3,
        "label": "くまの エプロンの いろ（あお → ちゃいろ）"
      },
      {
        "id": "d2",
        "x": 63,
        "y": 92.7,
        "rx": 8.9,
        "ry": 7.5,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 40.7,
        "y": 6.6,
        "rx": 10.9,
        "ry": 4.9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 61.2,
        "y": 5.1,
        "rx": 8.1,
        "ry": 4.7,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 50.9,
        "y": 50.2,
        "rx": 5.1,
        "ry": 5.6,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 73.4,
        "y": 63.2,
        "rx": 6.1,
        "ry": 4.7,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 81.3,
        "y": 77.5,
        "rx": 6.4,
        "ry": 4.9,
        "label": "まちがい 7"
      }
    ]
  },
  {
    "id": "clay_03",
    "level": "normal",
    "style": "clay",
    "title": "サファリ ツアー",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐘",
    "stampName": "サファリ ぞう",
    "origImage": "assets/styles3/clay_03_orig.jpg?v=20",
    "diffImage": "assets/styles3/clay_03_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 35.8,
        "y": 15.6,
        "rx": 11,
        "ry": 12.3,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 40.1,
        "y": 79.2,
        "rx": 7.6,
        "ry": 9.3,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 11.5,
        "y": 57.4,
        "rx": 11.8,
        "ry": 5.2,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 95.1,
        "y": 23.4,
        "rx": 5.4,
        "ry": 5.2,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 64.7,
        "y": 23.9,
        "rx": 5.4,
        "ry": 5.2,
        "label": "まちがい 5"
      },
      {
        "id": "d_add_1",
        "x": 54.7,
        "y": 78.8,
        "rx": 5.5,
        "ry": 6.1,
        "label": "ちがい 6"
      },
      {
        "id": "d_add_2",
        "x": 91.5,
        "y": 89.9,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 7"
      }
    ]
  },
  {
    "id": "clay_04",
    "level": "normal",
    "style": "clay",
    "title": "クレイの ハロウィン",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎃",
    "stampName": "まほう くま",
    "origImage": "assets/styles3/clay_04_orig.jpg?v=20",
    "diffImage": "assets/styles3/clay_04_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 57.7,
        "y": 30.3,
        "rx": 7.2,
        "ry": 7.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 72.5,
        "y": 71.6,
        "rx": 9.6,
        "ry": 11.5,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 16.1,
        "y": 40.8,
        "rx": 13.8,
        "ry": 6.9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 15.3,
        "y": 7.5,
        "rx": 7.2,
        "ry": 6.2,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 93.5,
        "y": 57.8,
        "rx": 5.4,
        "ry": 5.8,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 41.8,
        "y": 59.2,
        "rx": 5,
        "ry": 4.8,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 59.8,
        "y": 79,
        "rx": 5,
        "ry": 4.8,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 84.4,
        "y": 88.6,
        "rx": 5.6,
        "ry": 5.5,
        "label": "まちがい 8"
      },
      {
        "id": "d9",
        "x": 52.8,
        "y": 87.9,
        "rx": 5.6,
        "ry": 4.8,
        "label": "まちがい 9"
      },
      {
        "id": "d_add_1",
        "x": 47.2,
        "y": 77.9,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 10"
      },
      {
        "id": "d_st_1",
        "x": 10.2,
        "y": 88.3,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 11"
      }
    ]
  },
  {
    "id": "clay_05",
    "level": "normal",
    "style": "clay",
    "title": "きょうりゅう ランド",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🦕",
    "stampName": "きょうりゅう",
    "origImage": "assets/styles3/clay_05_orig.jpg?v=20",
    "diffImage": "assets/styles3/clay_05_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 84.6,
        "y": 43,
        "rx": 18,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 90.5,
        "y": 20.9,
        "rx": 11.7,
        "ry": 5,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 58.5,
        "y": 86.1,
        "rx": 5.2,
        "ry": 7.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 35.1,
        "y": 8.4,
        "rx": 9.6,
        "ry": 6.7,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 19,
        "y": 77.2,
        "rx": 7.1,
        "ry": 5.2,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 16.7,
        "y": 17,
        "rx": 4.9,
        "ry": 4.8,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 32.4,
        "y": 70.3,
        "rx": 4.9,
        "ry": 5,
        "label": "まちがい 7"
      },
      {
        "id": "d_st_1",
        "x": 69.5,
        "y": 74.2,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      }
    ]
  },
  {
    "id": "clay_hard_01",
    "level": "hard",
    "style": "clay",
    "title": "ひこうじょう",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🛩️",
    "stampName": "ひこうき くま",
    "origImage": "assets/styles3/clay_hard_01_orig.jpg?v=20",
    "diffImage": "assets/styles3/clay_hard_01_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 24.1,
        "y": 92.4,
        "rx": 9.9,
        "ry": 6.6,
        "label": "ちがい 1"
      },
      {
        "id": "d2",
        "x": 38.5,
        "y": 14.2,
        "rx": 8.2,
        "ry": 6.4,
        "label": "ちがい 2"
      },
      {
        "id": "d3",
        "x": 71.2,
        "y": 87.9,
        "rx": 6,
        "ry": 6,
        "label": "ちがい 3"
      },
      {
        "id": "d4",
        "x": 67.1,
        "y": 19.9,
        "rx": 6.2,
        "ry": 8.4,
        "label": "ちがい 4"
      },
      {
        "id": "d5",
        "x": 18.1,
        "y": 84.4,
        "rx": 7.5,
        "ry": 6.4,
        "label": "ちがい 5"
      },
      {
        "id": "d_fix_6",
        "x": 23,
        "y": 51,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ひこうきの すうじ"
      },
      {
        "id": "d_fix_7",
        "x": 5.5,
        "y": 51.5,
        "rx": 5.5,
        "ry": 6.5,
        "label": "ドラムかんの マーク"
      },
      {
        "id": "d_st_1",
        "x": 36.7,
        "y": 77.3,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_st_2",
        "x": 55.5,
        "y": 53.9,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 9"
      },
      {
        "id": "d_st_3",
        "x": 66.4,
        "y": 53.9,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 10"
      }
    ]
  },
  {
    "id": "clay_hard_02",
    "level": "hard",
    "style": "clay",
    "title": "きしゃの えき",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🚂",
    "stampName": "えきちょう くま",
    "origImage": "assets/styles3/clay_hard_02_orig.jpg?v=20",
    "diffImage": "assets/styles3/clay_hard_02_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 9.8,
        "y": 23,
        "rx": 6.2,
        "ry": 7.5,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 64,
        "y": 9.3,
        "rx": 7.7,
        "ry": 6.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 89.1,
        "y": 66.4,
        "rx": 6.4,
        "ry": 6.2,
        "label": "まちがい 3"
      },
      {
        "id": "d_fix_4",
        "x": 18,
        "y": 52,
        "rx": 6.5,
        "ry": 6.5,
        "label": "きかんしゃの ばんごう"
      },
      {
        "id": "d_fix_5",
        "x": 61,
        "y": 31.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "えきの とけい"
      },
      {
        "id": "d_st_1",
        "x": 27.3,
        "y": 69.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 6"
      },
      {
        "id": "d_st_2",
        "x": 61.7,
        "y": 69.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 7"
      },
      {
        "id": "d_st_3",
        "x": 36.7,
        "y": 78.9,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_st_4",
        "x": 14.8,
        "y": 82,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "clay_hard_03",
    "level": "hard",
    "style": "clay",
    "title": "メリーゴーランド",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎠",
    "stampName": "メリーゴーランド",
    "origImage": "assets/styles3/clay_hard_03_orig.jpg?v=20",
    "diffImage": "assets/styles3/clay_hard_03_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 63.4,
        "y": 46.2,
        "rx": 18,
        "ry": 20,
        "label": "メリーゴーランドの いろ（あか → あお）"
      },
      {
        "id": "d2",
        "x": 57,
        "y": 70.9,
        "rx": 8.6,
        "ry": 8.4,
        "label": "ふうせんの ならび"
      },
      {
        "id": "d3",
        "x": 53.2,
        "y": 15.7,
        "rx": 7,
        "ry": 5,
        "label": "はたの いろの ならび"
      },
      {
        "id": "d4",
        "x": 38.2,
        "y": 26.2,
        "rx": 5.4,
        "ry": 5.8,
        "label": "かんらんしゃの ゴンドラの いろ"
      },
      {
        "id": "d5",
        "x": 8.9,
        "y": 14.7,
        "rx": 6.5,
        "ry": 6.7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 4.5,
        "y": 49.6,
        "rx": 7.1,
        "ry": 6.2,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 33.5,
        "y": 13.7,
        "rx": 5.9,
        "ry": 6.2,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 4.3,
        "y": 66.3,
        "rx": 6.3,
        "ry": 5.3,
        "label": "まちがい 8"
      },
      {
        "id": "d9",
        "x": 94,
        "y": 5.6,
        "rx": 5.4,
        "ry": 4.8,
        "label": "まちがい 9"
      },
      {
        "id": "d10",
        "x": 22.1,
        "y": 45,
        "rx": 5.1,
        "ry": 4.8,
        "label": "まちがい 10"
      },
      {
        "id": "d11",
        "x": 4,
        "y": 29.3,
        "rx": 6.1,
        "ry": 6,
        "label": "まちがい 11"
      }
    ]
  },
  {
    "id": "clay_hard_04",
    "level": "hard",
    "style": "clay",
    "title": "うみの たからさがし",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "💎",
    "stampName": "たからばこ",
    "origImage": "assets/styles3/clay_hard_04_orig.jpg?v=20",
    "diffImage": "assets/styles3/clay_hard_04_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 37,
        "y": 79.3,
        "rx": 15.9,
        "ry": 14.1,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 87.5,
        "y": 76,
        "rx": 5.3,
        "ry": 5.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 93.7,
        "y": 23.3,
        "rx": 6.3,
        "ry": 7,
        "label": "まちがい 3"
      },
      {
        "id": "d_fix_4",
        "x": 67,
        "y": 91,
        "rx": 7.5,
        "ry": 6.5,
        "label": "イソギンチャクの いろ"
      },
      {
        "id": "d_st_1",
        "x": 82,
        "y": 55.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 5"
      },
      {
        "id": "d_st_2",
        "x": 57,
        "y": 21.1,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 6"
      }
    ]
  },
  {
    "id": "clay_hard_05",
    "level": "hard",
    "style": "clay",
    "title": "まきばの ぼくじょう",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐄",
    "stampName": "ぼくじょう",
    "origImage": "assets/styles3/clay_hard_05_orig.jpg?v=20",
    "diffImage": "assets/styles3/clay_hard_05_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 57.1,
        "y": 29,
        "rx": 13.5,
        "ry": 4.7,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 90.5,
        "y": 70.4,
        "rx": 5.5,
        "ry": 9.3,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 95,
        "y": 44.2,
        "rx": 7.5,
        "ry": 4.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 64,
        "y": 87.8,
        "rx": 6,
        "ry": 6.7,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 67.1,
        "y": 50.9,
        "rx": 5,
        "ry": 4.7,
        "label": "まちがい 5"
      },
      {
        "id": "d_st_1",
        "x": 14.8,
        "y": 16.4,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 6"
      },
      {
        "id": "d_st_2",
        "x": 49.2,
        "y": 77.3,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 7"
      }
    ]
  },
  {
    "id": "pixel_sample",
    "level": "normal",
    "style": "pixel",
    "title": "ぼうけんの まち",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🛡️",
    "stampName": "ゆうしゃ いぬ",
    "origImage": "assets/styles3/pixel_sample_orig.jpg?v=20",
    "diffImage": "assets/styles3/pixel_sample_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 26.2,
        "y": 31.9,
        "rx": 18,
        "ry": 8.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 78.9,
        "y": 37.2,
        "rx": 18,
        "ry": 11.3,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 83.3,
        "y": 63.3,
        "rx": 13.6,
        "ry": 8.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 56.4,
        "y": 67.7,
        "rx": 9.6,
        "ry": 12,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 46.4,
        "y": 8.1,
        "rx": 6.6,
        "ry": 4.9,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 11.3,
        "y": 47.2,
        "rx": 5.1,
        "ry": 4.9,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 17.2,
        "y": 59.1,
        "rx": 4.9,
        "ry": 4.9,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 36.1,
        "y": 83.4,
        "rx": 4.9,
        "ry": 5.6,
        "label": "まちがい 8"
      },
      {
        "id": "d9",
        "x": 69.7,
        "y": 82.2,
        "rx": 6.1,
        "ry": 5.8,
        "label": "まちがい 9"
      },
      {
        "id": "d_add_1",
        "x": 5.1,
        "y": 69.2,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 10"
      }
    ]
  },
  {
    "id": "pixel_01",
    "level": "normal",
    "style": "pixel",
    "title": "まほうの がっこう",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🧙",
    "stampName": "まほう がっこう",
    "origImage": "assets/styles3/pixel_01_orig.jpg?v=20",
    "diffImage": "assets/styles3/pixel_01_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 82.6,
        "y": 87.2,
        "rx": 15.4,
        "ry": 11.6,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 9.5,
        "y": 16.6,
        "rx": 9.7,
        "ry": 8.8,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 30.4,
        "y": 76.6,
        "rx": 4.7,
        "ry": 4.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 27.5,
        "y": 12.2,
        "rx": 8.4,
        "ry": 8.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 88.6,
        "y": 31.4,
        "rx": 7,
        "ry": 9.7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 70,
        "y": 40,
        "rx": 4.7,
        "ry": 4.7,
        "label": "まちがい 6"
      },
      {
        "id": "d_fix_7",
        "x": 45,
        "y": 35,
        "rx": 8.5,
        "ry": 8.5,
        "label": "こくばんの まほうじん"
      },
      {
        "id": "d_st_1",
        "x": 30.5,
        "y": 38.3,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      }
    ]
  },
  {
    "id": "pixel_02",
    "level": "normal",
    "style": "pixel",
    "title": "かいぞくせん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🏴‍☠️",
    "stampName": "かいぞく くま",
    "origImage": "assets/styles3/pixel_02_orig.jpg?v=20",
    "diffImage": "assets/styles3/pixel_02_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 10.7,
        "y": 37.2,
        "rx": 11.9,
        "ry": 9.1,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 26,
        "y": 59.1,
        "rx": 8.2,
        "ry": 8.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 66.3,
        "y": 30.5,
        "rx": 10.2,
        "ry": 12,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 14.7,
        "y": 76,
        "rx": 8.8,
        "ry": 6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 80.9,
        "y": 80.4,
        "rx": 8.6,
        "ry": 5.3,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 39.8,
        "y": 36.7,
        "rx": 5.1,
        "ry": 4.9,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 41.8,
        "y": 12.9,
        "rx": 9.1,
        "ry": 6,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 43.2,
        "y": 85.9,
        "rx": 7.2,
        "ry": 4.7,
        "label": "まちがい 8"
      },
      {
        "id": "d_add_1",
        "x": 87.4,
        "y": 16.3,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "pixel_03",
    "level": "normal",
    "style": "pixel",
    "title": "ほうせき こうざん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "💎",
    "stampName": "ほうせき ほり",
    "origImage": "assets/styles3/pixel_03_orig.jpg?v=20",
    "diffImage": "assets/styles3/pixel_03_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 43,
        "y": 49.5,
        "rx": 18,
        "ry": 12.8,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 56.4,
        "y": 20.9,
        "rx": 9.7,
        "ry": 8.3,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 91.7,
        "y": 73.6,
        "rx": 9.5,
        "ry": 8.5,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 85.4,
        "y": 44,
        "rx": 10.2,
        "ry": 9.7,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 73.7,
        "y": 23.2,
        "rx": 4.8,
        "ry": 12.5,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 91.5,
        "y": 20.6,
        "rx": 5.4,
        "ry": 6.1,
        "label": "まちがい 6"
      },
      {
        "id": "d_add_1",
        "x": 11.9,
        "y": 71.9,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 7"
      },
      {
        "id": "d_fix_8",
        "x": 53.5,
        "y": 88.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "せんろの かんばん"
      }
    ]
  },
  {
    "id": "pixel_04",
    "level": "normal",
    "style": "pixel",
    "title": "そらとぶ ひこうせん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "⛵",
    "stampName": "ひこうせん",
    "origImage": "assets/styles3/pixel_04_orig.jpg?v=20",
    "diffImage": "assets/styles3/pixel_04_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 90.8,
        "y": 8.4,
        "rx": 9.7,
        "ry": 9.3,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 25.9,
        "y": 75.7,
        "rx": 9.3,
        "ry": 8.4,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 86.8,
        "y": 87.6,
        "rx": 8.2,
        "ry": 9.1,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 70.4,
        "y": 22.5,
        "rx": 11.6,
        "ry": 7.9,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 50.2,
        "y": 78,
        "rx": 5.8,
        "ry": 5.6,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 75.5,
        "y": 68.5,
        "rx": 7.9,
        "ry": 4.9,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 16.1,
        "y": 24.3,
        "rx": 6.9,
        "ry": 7.5,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 37.8,
        "y": 36,
        "rx": 4.7,
        "ry": 4.7,
        "label": "まちがい 8"
      },
      {
        "id": "d_st_1",
        "x": 66.4,
        "y": 47.7,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 9"
      },
      {
        "id": "d_st_2",
        "x": 19.5,
        "y": 44.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 10"
      }
    ]
  },
  {
    "id": "pixel_05",
    "level": "normal",
    "style": "pixel",
    "title": "わふうの おにわ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🏯",
    "stampName": "おにわ おちゃ",
    "origImage": "assets/styles3/pixel_05_orig.jpg?v=20",
    "diffImage": "assets/styles3/pixel_05_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 38.1,
        "y": 90.6,
        "rx": 9.1,
        "ry": 10,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 34.8,
        "y": 24.3,
        "rx": 5.3,
        "ry": 6.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 64.5,
        "y": 11,
        "rx": 4.7,
        "ry": 7.4,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 59.6,
        "y": 95,
        "rx": 6,
        "ry": 5.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 27.1,
        "y": 76,
        "rx": 6,
        "ry": 4.7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 82.9,
        "y": 91.7,
        "rx": 8.4,
        "ry": 4.7,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 92.8,
        "y": 48.6,
        "rx": 4.7,
        "ry": 4.7,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 24.2,
        "y": 51.4,
        "rx": 4.7,
        "ry": 4.7,
        "label": "まちがい 8"
      }
    ]
  },
  {
    "id": "pixel_hard_01",
    "level": "hard",
    "style": "pixel",
    "title": "おしろの としょかん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🦉",
    "stampName": "おしろ としょかん",
    "origImage": "assets/styles3/pixel_hard_01_orig.jpg?v=20",
    "diffImage": "assets/styles3/pixel_hard_01_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 34.2,
        "y": 69.3,
        "rx": 4.7,
        "ry": 5.2,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 92,
        "y": 28.9,
        "rx": 6.7,
        "ry": 4.8,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 87.4,
        "y": 90.7,
        "rx": 6.7,
        "ry": 6.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 83.7,
        "y": 68.1,
        "rx": 4.7,
        "ry": 4.8,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 82.5,
        "y": 17,
        "rx": 4.7,
        "ry": 5.7,
        "label": "まちがい 5"
      },
      {
        "id": "d_fix_6",
        "x": 45,
        "y": 74,
        "rx": 6.5,
        "ry": 6.5,
        "label": "うさぎの ほん"
      },
      {
        "id": "d_fix_7",
        "x": 71,
        "y": 64,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ふくろうの よこの びん"
      },
      {
        "id": "d_st_1",
        "x": 49.2,
        "y": 16.4,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_st_2",
        "x": 10.2,
        "y": 72.7,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "pixel_hard_02",
    "level": "hard",
    "style": "pixel",
    "title": "そらの みなと",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎈",
    "stampName": "ひこうせん みなと",
    "origImage": "assets/styles3/pixel_hard_02_orig.jpg?v=20",
    "diffImage": "assets/styles3/pixel_hard_02_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 87.1,
        "y": 75.6,
        "rx": 9.3,
        "ry": 7.9,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 33.1,
        "y": 44,
        "rx": 6.7,
        "ry": 6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 68.1,
        "y": 44.2,
        "rx": 10.2,
        "ry": 6.2,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 72,
        "y": 86,
        "rx": 6.2,
        "ry": 7.7,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 85,
        "y": 88.6,
        "rx": 4.9,
        "ry": 4.9,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 5.7,
        "y": 75.1,
        "rx": 4.9,
        "ry": 4.9,
        "label": "まちがい 6"
      },
      {
        "id": "d_add_1",
        "x": 2.5,
        "y": 85.3,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 7"
      },
      {
        "id": "d_add_2",
        "x": 87,
        "y": 59.7,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_st_1",
        "x": 25.8,
        "y": 85.2,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "pixel_hard_03",
    "level": "hard",
    "style": "pixel",
    "title": "うみべの みなとまち",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "⚓",
    "stampName": "みなとまち",
    "origImage": "assets/styles3/pixel_hard_03_orig.jpg?v=20",
    "diffImage": "assets/styles3/pixel_hard_03_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 83.1,
        "y": 71.1,
        "rx": 13.5,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 90,
        "y": 13.6,
        "rx": 6.6,
        "ry": 14.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 59.7,
        "y": 35.6,
        "rx": 6,
        "ry": 4.9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 13,
        "y": 55.1,
        "rx": 6.2,
        "ry": 6.9,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 37.9,
        "y": 30.7,
        "rx": 10.2,
        "ry": 5.3,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 62.3,
        "y": 91.5,
        "rx": 9.5,
        "ry": 4.9,
        "label": "まちがい 6"
      },
      {
        "id": "d_add_1",
        "x": 36.5,
        "y": 17.2,
        "rx": 5.5,
        "ry": 5.9,
        "label": "ちがい 7"
      },
      {
        "id": "d_add_3",
        "x": 45.4,
        "y": 41.3,
        "rx": 5.5,
        "ry": 5.7,
        "label": "ちがい 9"
      },
      {
        "id": "d_st_1",
        "x": 57,
        "y": 57,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "pixel_hard_04",
    "level": "hard",
    "style": "pixel",
    "title": "かじやさん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🔨",
    "stampName": "かじや くま",
    "origImage": "assets/styles3/pixel_hard_04_orig.jpg?v=20",
    "diffImage": "assets/styles3/pixel_hard_04_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 31,
        "y": 25.9,
        "rx": 8.3,
        "ry": 14,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 92.4,
        "y": 45.9,
        "rx": 5.4,
        "ry": 12.4,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 24.1,
        "y": 59,
        "rx": 7.6,
        "ry": 5.4,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 59.6,
        "y": 90.2,
        "rx": 5.2,
        "ry": 6.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 29.8,
        "y": 88.6,
        "rx": 5.7,
        "ry": 6.3,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 68.8,
        "y": 24.7,
        "rx": 4.8,
        "ry": 4.8,
        "label": "まちがい 6"
      },
      {
        "id": "d_add_1",
        "x": 17,
        "y": 88.6,
        "rx": 5.8,
        "ry": 5.5,
        "label": "ちがい 7"
      }
    ]
  },
  {
    "id": "pixel_hard_05",
    "level": "hard",
    "style": "pixel",
    "title": "まほうの くすりやさん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🧪",
    "stampName": "まほう びん",
    "origImage": "assets/styles3/pixel_hard_05_orig.jpg?v=20",
    "diffImage": "assets/styles3/pixel_hard_05_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 55.6,
        "y": 60.7,
        "rx": 6.5,
        "ry": 8.3,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 50,
        "y": 35.9,
        "rx": 5.6,
        "ry": 8,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 88.1,
        "y": 28.7,
        "rx": 11.6,
        "ry": 8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 73.7,
        "y": 16.2,
        "rx": 4.7,
        "ry": 6.9,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 60.4,
        "y": 94.2,
        "rx": 5.3,
        "ry": 4.8,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 12.4,
        "y": 68.9,
        "rx": 4.7,
        "ry": 4.8,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 34.2,
        "y": 40.8,
        "rx": 6,
        "ry": 7.3,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 87.4,
        "y": 44.7,
        "rx": 5.3,
        "ry": 5,
        "label": "まちがい 8"
      },
      {
        "id": "d_add_1",
        "x": 50.8,
        "y": 3,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "q01_zoo_park",
    "level": "easy",
    "style": "flat",
    "title": "どうぶつえん ゆうえんち",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🦒",
    "stampName": "どうぶつえん",
    "origImage": "assets/square17/q01_zoo_park_moto.jpg?v=20",
    "diffImage": "assets/square17/q01_zoo_park_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 19.3,
        "y": 58.2,
        "rx": 7.5,
        "ry": 4.6,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 43.9,
        "y": 88,
        "rx": 5.2,
        "ry": 4.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 79.8,
        "y": 58.4,
        "rx": 6.1,
        "ry": 6.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 51.4,
        "y": 65.5,
        "rx": 5.5,
        "ry": 4.6,
        "label": "まちがい 4"
      }
    ]
  },
  {
    "id": "q02_sweets_castle",
    "level": "easy",
    "style": "flat",
    "title": "おかしの おしろ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🧁",
    "stampName": "おかしの しろ",
    "origImage": "assets/square17/q02_sweets_castle_moto.jpg?v=20",
    "diffImage": "assets/square17/q02_sweets_castle_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 10.7,
        "y": 81.4,
        "rx": 10.7,
        "ry": 10,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 88.2,
        "y": 21.8,
        "rx": 6.4,
        "ry": 7.3,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 34.5,
        "y": 57,
        "rx": 4.6,
        "ry": 4.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 29.1,
        "y": 86.6,
        "rx": 8.7,
        "ry": 8.8,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 38.9,
        "y": 8.6,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 5"
      }
    ]
  },
  {
    "id": "q03_ocean_sub",
    "level": "easy",
    "style": "flat",
    "title": "うみの せんすいかん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐳",
    "stampName": "せんすいかん",
    "origImage": "assets/square17/q03_ocean_sub_moto.jpg?v=20",
    "diffImage": "assets/square17/q03_ocean_sub_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 36.4,
        "y": 10.5,
        "rx": 12.3,
        "ry": 6.8,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 75.9,
        "y": 80.2,
        "rx": 5.5,
        "ry": 5.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 19.1,
        "y": 78.9,
        "rx": 7.7,
        "ry": 4.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 58.2,
        "y": 47.3,
        "rx": 6.8,
        "ry": 8.2,
        "label": "まちがい 4"
      },
      {
        "id": "d_st_1",
        "x": 16.4,
        "y": 55.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 5"
      }
    ]
  },
  {
    "id": "q04_dino_picnic",
    "level": "easy",
    "style": "flat",
    "title": "きょうりゅう ピクニック",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🦕",
    "stampName": "きょうりゅう",
    "origImage": "assets/square17/q04_dino_picnic_moto.jpg?v=20",
    "diffImage": "assets/square17/q04_dino_picnic_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 35.5,
        "y": 41.1,
        "rx": 9.5,
        "ry": 6.1,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 21.8,
        "y": 71.6,
        "rx": 12.3,
        "ry": 6.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 83,
        "y": 10.5,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 95.7,
        "y": 13.6,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 37.3,
        "y": 19.3,
        "rx": 6.4,
        "ry": 5.7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 81.6,
        "y": 20.9,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 53.6,
        "y": 70.9,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 7"
      },
      {
        "id": "d_st_1",
        "x": 27.3,
        "y": 8.6,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      }
    ]
  },
  {
    "id": "q05_space",
    "level": "easy",
    "style": "flat",
    "title": "うちゅうの すべりだい",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🚀",
    "stampName": "うちゅう ぼうけん",
    "origImage": "assets/square17/q05_space_moto.jpg?v=20",
    "diffImage": "assets/square17/q05_space_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 79.1,
        "y": 20.9,
        "rx": 16.4,
        "ry": 7.7,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 13.9,
        "y": 10.9,
        "rx": 9.3,
        "ry": 6.4,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 13,
        "y": 38.6,
        "rx": 7.5,
        "ry": 7.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 39.1,
        "y": 28.2,
        "rx": 5.5,
        "ry": 4.8,
        "label": "まちがい 4"
      },
      {
        "id": "d_add_1",
        "x": 36,
        "y": 57.9,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 5"
      }
    ]
  },
  {
    "id": "q06_farm",
    "level": "easy",
    "style": "flat",
    "title": "たのしい のうじょう",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🚜",
    "stampName": "トラクター",
    "origImage": "assets/square17/q06_farm_moto.jpg?v=20",
    "diffImage": "assets/square17/q06_farm_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 22.5,
        "y": 75.5,
        "rx": 18,
        "ry": 7.7,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 71.6,
        "y": 71.4,
        "rx": 18.9,
        "ry": 8.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 74.3,
        "y": 15.7,
        "rx": 4.8,
        "ry": 8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 49.8,
        "y": 93.9,
        "rx": 4.8,
        "ry": 5.2,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 36.8,
        "y": 14.8,
        "rx": 5,
        "ry": 4.6,
        "label": "まちがい 5"
      }
    ]
  },
  {
    "id": "q07_toy_room",
    "level": "easy",
    "style": "flat",
    "title": "おもちゃの おへや",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🧸",
    "stampName": "おもちゃ へや",
    "origImage": "assets/square17/q07_toy_room_moto.jpg?v=20",
    "diffImage": "assets/square17/q07_toy_room_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 21.4,
        "y": 40.2,
        "rx": 9.1,
        "ry": 10.2,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 50.5,
        "y": 36.4,
        "rx": 6.4,
        "ry": 8.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 38.6,
        "y": 85.7,
        "rx": 8.2,
        "ry": 6.1,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 44.8,
        "y": 16.1,
        "rx": 6.6,
        "ry": 6.1,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 78,
        "y": 86.8,
        "rx": 5.2,
        "ry": 5.5,
        "label": "まちがい 5"
      }
    ]
  },
  {
    "id": "q08_treehouse",
    "level": "normal",
    "style": "watercolor",
    "title": "もりの ツリーハウス",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🏡",
    "stampName": "ツリーハウス",
    "origImage": "assets/square17/q08_treehouse_moto.jpg?v=20",
    "diffImage": "assets/square17/q08_treehouse_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 34.8,
        "y": 77.2,
        "rx": 6.3,
        "ry": 6.8,
        "label": "ちがい 1"
      },
      {
        "id": "d2",
        "x": 19.4,
        "y": 35.3,
        "rx": 6.4,
        "ry": 5.9,
        "label": "ちがい 2"
      },
      {
        "id": "d3",
        "x": 82.8,
        "y": 41,
        "rx": 5.5,
        "ry": 7.1,
        "label": "ちがい 3"
      },
      {
        "id": "d4",
        "x": 73.3,
        "y": 26.7,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 4"
      },
      {
        "id": "d5",
        "x": 24.4,
        "y": 17.3,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 5"
      }
    ]
  },
  {
    "id": "q09_pirate_island",
    "level": "normal",
    "style": "watercolor",
    "title": "かいぞくの たからじま",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🏴‍☠️",
    "stampName": "たからじま",
    "origImage": "assets/square17/q09_pirate_island_moto.jpg?v=20",
    "diffImage": "assets/square17/q09_pirate_island_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 37.5,
        "y": 25.2,
        "rx": 6.6,
        "ry": 8.9,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 54.5,
        "y": 47.7,
        "rx": 4.6,
        "ry": 5,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 28.4,
        "y": 79.8,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 75.7,
        "y": 14.1,
        "rx": 4.6,
        "ry": 5,
        "label": "まちがい 4"
      },
      {
        "id": "d_st_1",
        "x": 41.4,
        "y": 74.2,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 5"
      }
    ]
  },
  {
    "id": "q10_rainy_hydrangea",
    "level": "normal",
    "style": "watercolor",
    "title": "あめの あじさい",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "☔",
    "stampName": "あじさい かえる",
    "origImage": "assets/square17/q10_rainy_hydrangea_moto.jpg?v=20",
    "diffImage": "assets/square17/q10_rainy_hydrangea_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 32.7,
        "y": 89.5,
        "rx": 5.9,
        "ry": 5.9,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 82.3,
        "y": 74.3,
        "rx": 4.8,
        "ry": 4.8,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 89.5,
        "y": 33.4,
        "rx": 5.9,
        "ry": 4.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 70.2,
        "y": 20.9,
        "rx": 4.8,
        "ry": 4.8,
        "label": "まちがい 4"
      },
      {
        "id": "d_fix_5",
        "x": 55.5,
        "y": 65.5,
        "rx": 7,
        "ry": 6.5,
        "label": "はしの カタツムリ"
      }
    ]
  },
  {
    "id": "q11_dino_valley",
    "level": "normal",
    "style": "watercolor",
    "title": "きょうりゅうの たに",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🦖",
    "stampName": "きょうりゅう たに",
    "origImage": "assets/square17/q11_dino_valley_moto.jpg?v=20",
    "diffImage": "assets/square17/q11_dino_valley_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 62.3,
        "y": 19.1,
        "rx": 8.2,
        "ry": 5.5,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 52.7,
        "y": 78,
        "rx": 7.3,
        "ry": 6.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 17,
        "y": 40.7,
        "rx": 4.8,
        "ry": 4.8,
        "label": "まちがい 3"
      },
      {
        "id": "d_st_1",
        "x": 82,
        "y": 58.6,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 4"
      },
      {
        "id": "d_st_2",
        "x": 8.6,
        "y": 77.3,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 5"
      }
    ]
  },
  {
    "id": "q12_magic_room",
    "level": "normal",
    "style": "watercolor",
    "title": "まほうつかいの へや",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🪄",
    "stampName": "まほう うさぎ",
    "origImage": "assets/square17/q12_magic_room_moto.jpg?v=20",
    "diffImage": "assets/square17/q12_magic_room_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 32.9,
        "y": 50.1,
        "rx": 8,
        "ry": 7.7,
        "label": "ちがい 1"
      },
      {
        "id": "d2",
        "x": 20.4,
        "y": 27.7,
        "rx": 7.1,
        "ry": 13.5,
        "label": "ちがい 2"
      },
      {
        "id": "d3",
        "x": 74.2,
        "y": 83.7,
        "rx": 9.4,
        "ry": 5.8,
        "label": "ちがい 3"
      },
      {
        "id": "d4",
        "x": 29.5,
        "y": 81.5,
        "rx": 5.7,
        "ry": 5.5,
        "label": "ちがい 4"
      },
      {
        "id": "d_st_1",
        "x": 55.5,
        "y": 8.6,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 5"
      }
    ]
  },
  {
    "id": "q13_halloween_castle",
    "level": "normal",
    "style": "watercolor",
    "title": "ハロウィンの おしろ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "👻",
    "stampName": "おばけ しろ",
    "origImage": "assets/square17/q13_halloween_castle_moto.jpg?v=20",
    "diffImage": "assets/square17/q13_halloween_castle_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 6.6,
        "y": 95,
        "rx": 5.7,
        "ry": 4.6,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 80.7,
        "y": 78.6,
        "rx": 5.7,
        "ry": 7.3,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 34.3,
        "y": 27,
        "rx": 4.6,
        "ry": 5.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 12.3,
        "y": 26.1,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 4"
      }
    ]
  },
  {
    "id": "q14_safari",
    "level": "normal",
    "style": "watercolor",
    "title": "サファリの たんけん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🦁",
    "stampName": "サファリ らいおん",
    "origImage": "assets/square17/q14_safari_moto.jpg?v=20",
    "diffImage": "assets/square17/q14_safari_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 88.4,
        "y": 28.2,
        "rx": 8,
        "ry": 8.6,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 21.6,
        "y": 13.6,
        "rx": 8,
        "ry": 6.8,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 9.3,
        "y": 72.3,
        "rx": 5.7,
        "ry": 6.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 86.8,
        "y": 74.5,
        "rx": 5.5,
        "ry": 8.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 25.2,
        "y": 41.4,
        "rx": 4.8,
        "ry": 4.6,
        "label": "まちがい 5"
      },
      {
        "id": "d_st_1",
        "x": 85.2,
        "y": 16.4,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 6"
      }
    ]
  },
  {
    "id": "q15_merry_go_round",
    "level": "normal",
    "style": "watercolor",
    "title": "ゆめの メリーゴーランド",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎠",
    "stampName": "ゆめの ゆうえんち",
    "origImage": "assets/square17/q15_merry_go_round_moto.jpg?v=20",
    "diffImage": "assets/square17/q15_merry_go_round_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 82,
        "y": 67.5,
        "rx": 16.1,
        "ry": 8.9,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 39.3,
        "y": 13,
        "rx": 6.6,
        "ry": 4.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 18.9,
        "y": 26.6,
        "rx": 5.7,
        "ry": 5.2,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 35.5,
        "y": 61.8,
        "rx": 5.9,
        "ry": 4.6,
        "label": "まちがい 4"
      }
    ]
  },
  {
    "id": "q16_ice_penguins",
    "level": "normal",
    "style": "watercolor",
    "title": "こおりの ペンギン",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐧",
    "stampName": "こおり ペンギン",
    "origImage": "assets/square17/q16_ice_penguins_moto.jpg?v=20",
    "diffImage": "assets/square17/q16_ice_penguins_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 88.2,
        "y": 29.3,
        "rx": 7.3,
        "ry": 9.3,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 16.1,
        "y": 71.1,
        "rx": 7,
        "ry": 6.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 48.6,
        "y": 67,
        "rx": 6.8,
        "ry": 6.1,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 13.4,
        "y": 38.9,
        "rx": 5.2,
        "ry": 4.8,
        "label": "まちがい 4"
      },
      {
        "id": "d_fix_5",
        "x": 49,
        "y": 38,
        "rx": 7,
        "ry": 6.5,
        "label": "ペンギンの ヘッドホン"
      }
    ]
  },
  {
    "id": "q17_mermaid_sea",
    "level": "normal",
    "style": "watercolor",
    "title": "にんぎょの うみ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🧜‍♀️",
    "stampName": "にんぎょ うさぎ",
    "origImage": "assets/square17/q17_mermaid_sea_moto.jpg?v=20",
    "diffImage": "assets/square17/q17_mermaid_sea_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 84.5,
        "y": 70.9,
        "rx": 6.4,
        "ry": 10.9,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 90.5,
        "y": 50.5,
        "rx": 5.5,
        "ry": 4.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 60.5,
        "y": 55,
        "rx": 5,
        "ry": 5.5,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 20,
        "y": 83.4,
        "rx": 4.6,
        "ry": 4.8,
        "label": "まちがい 4"
      }
    ]
  },
  {
    "id": "p01_meadow_picnic",
    "level": "easy",
    "style": "flat",
    "title": "そうげんの ピクニック",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🌼",
    "stampName": "そうげん",
    "origImage": "assets/poke13/p01_meadow_picnic_moto.jpg?v=20",
    "diffImage": "assets/poke13/p01_meadow_picnic_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 54.1,
        "y": 78.4,
        "rx": 25.5,
        "ry": 9.8,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 72.5,
        "y": 28.2,
        "rx": 12,
        "ry": 8.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 64.3,
        "y": 63,
        "rx": 4.6,
        "ry": 7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 25.2,
        "y": 26.8,
        "rx": 4.8,
        "ry": 6.8,
        "label": "まちがい 4"
      }
    ]
  },
  {
    "id": "p02_town_plaza",
    "level": "easy",
    "style": "flat",
    "title": "まちの ひろば",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🏘️",
    "stampName": "まち ひろば",
    "origImage": "assets/poke13/p02_town_plaza_moto.jpg?v=20",
    "diffImage": "assets/poke13/p02_town_plaza_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 81.6,
        "y": 78.2,
        "rx": 5.7,
        "ry": 7.7,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 26.6,
        "y": 73.4,
        "rx": 5.7,
        "ry": 4.8,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 60.9,
        "y": 76.6,
        "rx": 8.6,
        "ry": 5.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 94.1,
        "y": 40.5,
        "rx": 5.5,
        "ry": 4.6,
        "label": "まちがい 4"
      },
      {
        "id": "d_st_1",
        "x": 41.4,
        "y": 82,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 5"
      },
      {
        "id": "d_st_2",
        "x": 68,
        "y": 22.7,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 6"
      }
    ]
  },
  {
    "id": "p03_beach_play",
    "level": "easy",
    "style": "flat",
    "title": "うみべの あそび",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐚",
    "stampName": "うみべ",
    "origImage": "assets/poke13/p03_beach_play_moto.jpg?v=20",
    "diffImage": "assets/poke13/p03_beach_play_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 33.4,
        "y": 35.2,
        "rx": 20.2,
        "ry": 9.3,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 63.4,
        "y": 81.1,
        "rx": 11.6,
        "ry": 11.1,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 88.6,
        "y": 92,
        "rx": 7.3,
        "ry": 4.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 49.5,
        "y": 58,
        "rx": 7.7,
        "ry": 4.8,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 80.5,
        "y": 37,
        "rx": 5,
        "ry": 5.7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 84.3,
        "y": 46.4,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 6"
      }
    ]
  },
  {
    "id": "p04_forest_berries",
    "level": "normal",
    "style": "flat",
    "title": "もりの きのみがり",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🫐",
    "stampName": "きのみがり",
    "origImage": "assets/poke13/p04_forest_berries_moto.jpg?v=20",
    "diffImage": "assets/poke13/p04_forest_berries_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 36.6,
        "y": 53.4,
        "rx": 11.1,
        "ry": 11.6,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 33.2,
        "y": 73,
        "rx": 5.5,
        "ry": 4.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 37.5,
        "y": 92.7,
        "rx": 6.6,
        "ry": 4.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 73,
        "y": 33,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 40.9,
        "y": 33,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 5"
      }
    ]
  },
  {
    "id": "p05_snow_lodge",
    "level": "normal",
    "style": "flat",
    "title": "ゆきやまの ロッジ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "❄️",
    "stampName": "ゆき ロッジ",
    "origImage": "assets/poke13/p05_snow_lodge_moto.jpg?v=20",
    "diffImage": "assets/poke13/p05_snow_lodge_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 30,
        "y": 72,
        "rx": 9.1,
        "ry": 8,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 90.7,
        "y": 17.3,
        "rx": 8.9,
        "ry": 8.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 37.3,
        "y": 56.1,
        "rx": 5.9,
        "ry": 5.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 66.8,
        "y": 76.6,
        "rx": 7.3,
        "ry": 5.7,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 87.3,
        "y": 59.3,
        "rx": 4.6,
        "ry": 10.7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 45.2,
        "y": 69.8,
        "rx": 4.8,
        "ry": 5.7,
        "label": "まちがい 6"
      },
      {
        "id": "d_st_1",
        "x": 44.5,
        "y": 80.5,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 7"
      }
    ]
  },
  {
    "id": "p06_crystal_mine",
    "level": "normal",
    "style": "flat",
    "title": "クリスタル こうざん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "💎",
    "stampName": "クリスタル",
    "origImage": "assets/poke13/p06_crystal_mine_moto.jpg?v=20",
    "diffImage": "assets/poke13/p06_crystal_mine_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 87.7,
        "y": 45.2,
        "rx": 10.5,
        "ry": 13.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 88.6,
        "y": 11.4,
        "rx": 8.6,
        "ry": 8.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 64.8,
        "y": 19.1,
        "rx": 5.7,
        "ry": 6.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 75.7,
        "y": 79.3,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 33.2,
        "y": 82.5,
        "rx": 4.6,
        "ry": 4.8,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 23.6,
        "y": 83.4,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 85.9,
        "y": 75.5,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 7"
      },
      {
        "id": "d_st_1",
        "x": 41.4,
        "y": 47.7,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      }
    ]
  },
  {
    "id": "p07_sky_ruins",
    "level": "normal",
    "style": "flat",
    "title": "そらの いせき",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "☁️",
    "stampName": "そら いせき",
    "origImage": "assets/poke13/p07_sky_ruins_moto.jpg?v=20",
    "diffImage": "assets/poke13/p07_sky_ruins_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 90.2,
        "y": 41.8,
        "rx": 5.7,
        "ry": 5.5,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 47,
        "y": 69.3,
        "rx": 4.6,
        "ry": 5.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 80.5,
        "y": 16.6,
        "rx": 5,
        "ry": 4.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 28.2,
        "y": 79.3,
        "rx": 5,
        "ry": 4.8,
        "label": "まちがい 4"
      },
      {
        "id": "d_st_1",
        "x": 30.5,
        "y": 11.7,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 5"
      },
      {
        "id": "d_st_2",
        "x": 46.1,
        "y": 41.4,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 6"
      }
    ]
  },
  {
    "id": "p08_coral_temple",
    "level": "normal",
    "style": "flat",
    "title": "さんごの しんでん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🪸",
    "stampName": "さんご うみ",
    "origImage": "assets/poke13/p08_coral_temple_moto.jpg?v=20",
    "diffImage": "assets/poke13/p08_coral_temple_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 7.5,
        "y": 79.3,
        "rx": 7.5,
        "ry": 8,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 13.2,
        "y": 13,
        "rx": 6.8,
        "ry": 8,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 54.8,
        "y": 52.3,
        "rx": 7.5,
        "ry": 4.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 62.7,
        "y": 82.5,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 83.9,
        "y": 42.5,
        "rx": 5.7,
        "ry": 4.6,
        "label": "まちがい 5"
      }
    ]
  },
  {
    "id": "p09_windmill_village",
    "level": "normal",
    "style": "flat",
    "title": "ふうしゃの むら",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🌬️",
    "stampName": "ふうしゃ",
    "origImage": "assets/poke13/p09_windmill_village_moto.jpg?v=20",
    "diffImage": "assets/poke13/p09_windmill_village_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 68.9,
        "y": 64.8,
        "rx": 18.4,
        "ry": 13.9,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 46.8,
        "y": 62.3,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 74.5,
        "y": 84.8,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 53.2,
        "y": 8.6,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 28,
        "y": 90.7,
        "rx": 6.6,
        "ry": 4.6,
        "label": "まちがい 5"
      }
    ]
  },
  {
    "id": "p10_sakura_shrine",
    "level": "normal",
    "style": "flat",
    "title": "さくらの じんじゃ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "⛩️",
    "stampName": "さくら じんじゃ",
    "origImage": "assets/poke13/p10_sakura_shrine_moto.jpg?v=20",
    "diffImage": "assets/poke13/p10_sakura_shrine_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 30,
        "y": 42.7,
        "rx": 7.3,
        "ry": 4.6,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 58.4,
        "y": 92,
        "rx": 6.1,
        "ry": 4.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 95.7,
        "y": 77.5,
        "rx": 4.6,
        "ry": 4.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 40,
        "y": 68.4,
        "rx": 5,
        "ry": 4.6,
        "label": "まちがい 4"
      },
      {
        "id": "d_st_1",
        "x": 64.8,
        "y": 32,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 5"
      },
      {
        "id": "d_st_2",
        "x": 16.4,
        "y": 68,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 6"
      }
    ]
  },
  {
    "id": "p11_treehouse_dusk",
    "level": "normal",
    "style": "flat",
    "title": "ゆうぐれの ツリーハウス",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🌇",
    "stampName": "ゆうぐれ もり",
    "origImage": "assets/poke13/p11_treehouse_dusk_moto.jpg?v=20",
    "diffImage": "assets/poke13/p11_treehouse_dusk_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 88.2,
        "y": 82.3,
        "rx": 11.4,
        "ry": 8.2,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 16.8,
        "y": 26.8,
        "rx": 7.3,
        "ry": 7.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 91.1,
        "y": 40.7,
        "rx": 8.4,
        "ry": 5.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 19.5,
        "y": 55,
        "rx": 6.4,
        "ry": 6.8,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 8.2,
        "y": 81.8,
        "rx": 6.4,
        "ry": 4.6,
        "label": "まちがい 5"
      },
      {
        "id": "d_add_1",
        "x": 18.8,
        "y": 82.6,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 6"
      },
      {
        "id": "d_add_2",
        "x": 38.2,
        "y": 49.2,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 7"
      }
    ]
  },
  {
    "id": "p12_mushroom_night",
    "level": "normal",
    "style": "flat",
    "title": "よるの きのこの もり",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🍄",
    "stampName": "きのこ もり",
    "origImage": "assets/poke13/p12_mushroom_night_moto.jpg?v=20",
    "diffImage": "assets/poke13/p12_mushroom_night_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 90.2,
        "y": 15.5,
        "rx": 7,
        "ry": 7.3,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 66.1,
        "y": 22.7,
        "rx": 13.9,
        "ry": 11.4,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 40,
        "y": 82.7,
        "rx": 5.5,
        "ry": 7.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 90.2,
        "y": 35,
        "rx": 6.1,
        "ry": 5.9,
        "label": "まちがい 4"
      },
      {
        "id": "d_st_1",
        "x": 61.7,
        "y": 74.2,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 5"
      }
    ]
  },
  {
    "id": "p13_oasis_bazaar",
    "level": "normal",
    "style": "flat",
    "title": "オアシスの いちば",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🌴",
    "stampName": "オアシス",
    "origImage": "assets/poke13/p13_oasis_bazaar_moto.jpg?v=20",
    "diffImage": "assets/poke13/p13_oasis_bazaar_chigau.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 54.8,
        "y": 65,
        "rx": 6.6,
        "ry": 7.7,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 13.2,
        "y": 61.8,
        "rx": 5.9,
        "ry": 4.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 51.4,
        "y": 78.9,
        "rx": 5.5,
        "ry": 4.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 72.7,
        "y": 73,
        "rx": 5,
        "ry": 4.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 71.1,
        "y": 33.6,
        "rx": 7,
        "ry": 7.3,
        "label": "まちがい 5"
      }
    ]
  },
  {
    "id": "s5_01_kyoryu_park",
    "level": "easy",
    "style": "clay",
    "title": "きょうりゅう パーク",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🦖",
    "stampName": "きょうりゅう",
    "origImage": "assets/styles5/s5_01_kyoryu_park_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_01_kyoryu_park_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 23.8,
        "y": 51.2,
        "rx": 18,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 58.5,
        "y": 80.3,
        "rx": 11.4,
        "ry": 12.4,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 65.5,
        "y": 58.6,
        "rx": 8.8,
        "ry": 8.9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 50,
        "y": 14.4,
        "rx": 10.2,
        "ry": 5.2,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 91.2,
        "y": 31.6,
        "rx": 7.3,
        "ry": 8.1,
        "label": "まちがい 5"
      },
      {
        "id": "d_add_1",
        "x": 18.1,
        "y": 16.4,
        "rx": 15,
        "ry": 12.4,
        "label": "ちがい 6"
      },
      {
        "id": "d_fix_7",
        "x": 20,
        "y": 83,
        "rx": 14,
        "ry": 10,
        "label": "ステゴサウルスの せびれ"
      },
      {
        "id": "d_st_1",
        "x": 41.4,
        "y": 32,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      }
    ]
  },
  {
    "id": "s5_02_konchu_mori",
    "level": "easy",
    "style": "clay",
    "title": "こんちゅうの もり",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🪲",
    "stampName": "カブトムシ",
    "origImage": "assets/styles5/s5_02_konchu_mori_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_02_konchu_mori_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 88,
        "y": 27.9,
        "rx": 11.4,
        "ry": 12.6,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 75.5,
        "y": 87,
        "rx": 9.9,
        "ry": 13,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 77.6,
        "y": 52.5,
        "rx": 11.6,
        "ry": 9.1,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 18.3,
        "y": 14.5,
        "rx": 14.3,
        "ry": 8.1,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 39.6,
        "y": 54.2,
        "rx": 10.4,
        "ry": 7.9,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 12,
        "y": 75.9,
        "rx": 7,
        "ry": 6.9,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 56.5,
        "y": 17.2,
        "rx": 9.9,
        "ry": 5.4,
        "label": "まちがい 7"
      }
    ]
  },
  {
    "id": "s5_03_shinkai_sensuikan",
    "level": "easy",
    "style": "clay",
    "title": "しんかい せんすいかん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐳",
    "stampName": "しんかい クジラ",
    "origImage": "assets/styles5/s5_03_shinkai_sensuikan_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_03_shinkai_sensuikan_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 58.2,
        "y": 22.3,
        "rx": 20,
        "ry": 18.5,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 13.2,
        "y": 80.7,
        "rx": 14.4,
        "ry": 18,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 87,
        "y": 82.2,
        "rx": 13.7,
        "ry": 11.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 37.2,
        "y": 49,
        "rx": 8.2,
        "ry": 10.5,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 59.3,
        "y": 76.9,
        "rx": 10.2,
        "ry": 7.3,
        "label": "まちがい 5"
      },
      {
        "id": "d_fix_6",
        "x": 81.5,
        "y": 23,
        "rx": 9,
        "ry": 9.5,
        "label": "ピンクの クラゲ"
      }
    ]
  },
  {
    "id": "s5_01_hataraku_kuruma",
    "level": "easy",
    "style": "watercolor",
    "title": "はたらく くるま",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🚒",
    "stampName": "しょうぼうしゃ",
    "origImage": "assets/styles5/s5_01_hataraku_kuruma_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_01_hataraku_kuruma_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 79.6,
        "y": 12.8,
        "rx": 18,
        "ry": 17.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 64,
        "y": 41.8,
        "rx": 18,
        "ry": 18,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 16.2,
        "y": 86.7,
        "rx": 9.1,
        "ry": 13.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 13.8,
        "y": 38.4,
        "rx": 18,
        "ry": 5.3,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 20.6,
        "y": 25.6,
        "rx": 11.3,
        "ry": 7.1,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 88.4,
        "y": 87.5,
        "rx": 12.7,
        "ry": 12.1,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 97.3,
        "y": 2.2,
        "rx": 7.8,
        "ry": 6.8,
        "label": "まちがい 7"
      },
      {
        "id": "d_add_1",
        "x": 29.4,
        "y": 54.4,
        "rx": 7,
        "ry": 7.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_add_2",
        "x": 92.9,
        "y": 45.5,
        "rx": 8.4,
        "ry": 5.7,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "s5_02_nigiyaka_eki",
    "level": "easy",
    "style": "watercolor",
    "title": "にぎやかな えき",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🚆",
    "stampName": "でんしゃ",
    "origImage": "assets/styles5/s5_02_nigiyaka_eki_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_02_nigiyaka_eki_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 81.8,
        "y": 16.7,
        "rx": 18,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 20.5,
        "y": 59.2,
        "rx": 18,
        "ry": 18,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 13,
        "y": 16.7,
        "rx": 16.6,
        "ry": 14,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 79.2,
        "y": 88.5,
        "rx": 14.7,
        "ry": 12.7,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 55.7,
        "y": 32,
        "rx": 5.7,
        "ry": 7,
        "label": "まちがい 5"
      }
    ]
  },
  {
    "id": "s5_03_mori_picnic_cafe",
    "level": "easy",
    "style": "watercolor",
    "title": "もりの ピクニックカフェ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "☕",
    "stampName": "もり カフェ",
    "origImage": "assets/styles5/s5_03_mori_picnic_cafe_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_03_mori_picnic_cafe_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 30.2,
        "y": 84.8,
        "rx": 14.4,
        "ry": 11.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 84,
        "y": 85.5,
        "rx": 15,
        "ry": 10.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 49.8,
        "y": 50,
        "rx": 13.5,
        "ry": 9.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 24.6,
        "y": 17,
        "rx": 14.2,
        "ry": 15.3,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 59,
        "y": 15.6,
        "rx": 12,
        "ry": 10.3,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 81.3,
        "y": 46.2,
        "rx": 14.2,
        "ry": 9.4,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 26.7,
        "y": 56.4,
        "rx": 6.6,
        "ry": 6.2,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 5,
        "y": 9.8,
        "rx": 5.2,
        "ry": 5.7,
        "label": "まちがい 8"
      },
      {
        "id": "d9",
        "x": 3.1,
        "y": 24,
        "rx": 5.2,
        "ry": 5.4,
        "label": "まちがい 9"
      }
    ]
  },
  {
    "id": "s5_01_okashi_teaparty",
    "level": "easy",
    "style": "flat",
    "title": "おかしの ティーパーティー",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🍰",
    "stampName": "ティーパーティー",
    "origImage": "assets/styles5/s5_01_okashi_teaparty_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_01_okashi_teaparty_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 15.6,
        "y": 12.3,
        "rx": 15.5,
        "ry": 14.1,
        "label": "にじ と つき"
      },
      {
        "id": "d2",
        "x": 66.7,
        "y": 16.6,
        "rx": 18,
        "ry": 11.9,
        "label": "やねの いろ"
      },
      {
        "id": "d3",
        "x": 28.9,
        "y": 57.8,
        "rx": 9.4,
        "ry": 10.3,
        "label": "くまの もちもの"
      },
      {
        "id": "d4",
        "x": 38.9,
        "y": 71.9,
        "rx": 9.4,
        "ry": 8.7,
        "label": "ティーポットの いろ"
      },
      {
        "id": "d5",
        "x": 61.1,
        "y": 57.8,
        "rx": 10.6,
        "ry": 9.8,
        "label": "ケーキの うえ"
      },
      {
        "id": "d6",
        "x": 84.4,
        "y": 43.7,
        "rx": 10,
        "ry": 10.8,
        "label": "ぶたの あたま"
      },
      {
        "id": "d7",
        "x": 93.3,
        "y": 79.5,
        "rx": 10,
        "ry": 10.8,
        "label": "キャンディの いろ"
      },
      {
        "id": "d_add_1",
        "x": 48.8,
        "y": 39.2,
        "rx": 15,
        "ry": 10.8,
        "label": "ちがい 8"
      },
      {
        "id": "d_add_2",
        "x": 68.2,
        "y": 37.7,
        "rx": 6.1,
        "ry": 7.8,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "s5_02_circus_tent",
    "level": "easy",
    "style": "flat",
    "title": "フェルトの サーカス",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎪",
    "stampName": "フェルト サーカス",
    "origImage": "assets/styles5/s5_02_circus_tent_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_02_circus_tent_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 24,
        "y": 14,
        "rx": 9.5,
        "ry": 9.5,
        "label": "そらの みかづき"
      },
      {
        "id": "d2",
        "x": 50,
        "y": 51,
        "rx": 13,
        "ry": 16,
        "label": "ライオンの どうぐ"
      },
      {
        "id": "d3",
        "x": 84.5,
        "y": 43,
        "rx": 9.5,
        "ry": 9.5,
        "label": "アシカの キャンディ・ボール"
      },
      {
        "id": "d4",
        "x": 17.5,
        "y": 78,
        "rx": 11,
        "ry": 11,
        "label": "ねずみの くるま"
      },
      {
        "id": "d5",
        "x": 87.5,
        "y": 82,
        "rx": 11,
        "ry": 11,
        "label": "ポップコーン"
      }
    ]
  },
  {
    "id": "s5_03_winter_village",
    "level": "easy",
    "style": "flat",
    "title": "ふゆの むら",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "⛄",
    "stampName": "ゆきだるま",
    "origImage": "assets/styles5/s5_03_winter_village_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_03_winter_village_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 45,
        "y": 8.5,
        "rx": 10,
        "ry": 8,
        "label": "たいよう・つき"
      },
      {
        "id": "d2",
        "x": 16,
        "y": 36,
        "rx": 13,
        "ry": 11,
        "label": "ひだりの いえの やね"
      },
      {
        "id": "d3",
        "x": 63,
        "y": 29,
        "rx": 11,
        "ry": 9.5,
        "label": "ゆきだるまの ぼうし"
      },
      {
        "id": "d4",
        "x": 62,
        "y": 52,
        "rx": 11,
        "ry": 8.5,
        "label": "ゆきだるまの マフラー"
      },
      {
        "id": "d5",
        "x": 16,
        "y": 62,
        "rx": 11,
        "ry": 10,
        "label": "そりの プレゼント"
      },
      {
        "id": "d6",
        "x": 16,
        "y": 86,
        "rx": 11,
        "ry": 10,
        "label": "ひだりしたの ペンギン"
      },
      {
        "id": "d7",
        "x": 86,
        "y": 80,
        "rx": 12,
        "ry": 13,
        "label": "みぎしたの うさぎ・かまくら"
      }
    ]
  },
  {
    "id": "s5_01_robo_space_station",
    "level": "easy",
    "style": "pixel",
    "title": "ロボット うちゅうきち",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🤖",
    "stampName": "ロボット",
    "origImage": "assets/styles5/s5_01_robo_space_station_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_01_robo_space_station_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 17.5,
        "y": 45,
        "rx": 17.3,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 74.2,
        "y": 31.9,
        "rx": 18,
        "ry": 13.1,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 57.9,
        "y": 17.4,
        "rx": 18,
        "ry": 10.5,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 49.8,
        "y": 71.8,
        "rx": 14.4,
        "ry": 10.5,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 18.9,
        "y": 84,
        "rx": 11,
        "ry": 5.5,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 78.8,
        "y": 83.3,
        "rx": 9.3,
        "ry": 6.7,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 34.4,
        "y": 50.1,
        "rx": 5.2,
        "ry": 5,
        "label": "まちがい 7"
      },
      {
        "id": "d_add_1",
        "x": 4.3,
        "y": 71.7,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_fix_9",
        "x": 23,
        "y": 23,
        "rx": 10,
        "ry": 8,
        "label": "まどの ほし"
      },
      {
        "id": "d_st_1",
        "x": 14.8,
        "y": 71.1,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 10"
      }
    ]
  },
  {
    "id": "s5_02_wakuwaku_yuenchi",
    "level": "easy",
    "style": "pixel",
    "title": "わくわく ゆうえんち",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎡",
    "stampName": "レトロ ゆうえんち",
    "origImage": "assets/styles5/s5_02_wakuwaku_yuenchi_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_02_wakuwaku_yuenchi_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 72.4,
        "y": 28.8,
        "rx": 20,
        "ry": 20,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 10,
        "y": 61.3,
        "rx": 15.4,
        "ry": 20,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 87.6,
        "y": 81.4,
        "rx": 17.4,
        "ry": 20,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 37.4,
        "y": 7.1,
        "rx": 9.1,
        "ry": 12.3,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 44.2,
        "y": 78,
        "rx": 6.8,
        "ry": 6.9,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 24,
        "y": 35.9,
        "rx": 13.9,
        "ry": 10.6,
        "label": "まちがい 6"
      },
      {
        "id": "d_add_1",
        "x": 90.6,
        "y": 2.2,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 7"
      },
      {
        "id": "d_fix_8",
        "x": 54.5,
        "y": 45.5,
        "rx": 9,
        "ry": 8.5,
        "label": "アーチの くま・うさぎ"
      }
    ]
  },
  {
    "id": "s5_03_retro_robo_diner",
    "level": "easy",
    "style": "pixel",
    "title": "ロボット ダイナー",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🍔",
    "stampName": "ロボ ハンバーガー",
    "origImage": "assets/styles5/s5_03_retro_robo_diner_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_03_retro_robo_diner_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 77.1,
        "y": 55.7,
        "rx": 20,
        "ry": 19.6,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 50,
        "y": 12,
        "rx": 10.8,
        "ry": 9.9,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 38.9,
        "y": 62,
        "rx": 10.6,
        "ry": 10.9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 16.8,
        "y": 44.1,
        "rx": 10.6,
        "ry": 6.1,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 31.2,
        "y": 28.2,
        "rx": 9.1,
        "ry": 11.2,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 91.5,
        "y": 27.3,
        "rx": 6.6,
        "ry": 11.7,
        "label": "まちがい 6"
      },
      {
        "id": "d_add_1",
        "x": 64,
        "y": 90.2,
        "rx": 13.2,
        "ry": 14.7,
        "label": "ちがい 7"
      },
      {
        "id": "d_add_2",
        "x": 56.8,
        "y": 79.9,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_add_3",
        "x": 72.7,
        "y": 18.2,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "s5_01_umi_ongakukai",
    "level": "easy",
    "style": "watercolor",
    "title": "うみの おんがくかい",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎻",
    "stampName": "うみ おんがく",
    "origImage": "assets/styles5/s5_01_umi_ongakukai_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_01_umi_ongakukai_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 34.6,
        "y": 66.2,
        "rx": 18,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 82,
        "y": 30.2,
        "rx": 18,
        "ry": 18,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 32.8,
        "y": 4.6,
        "rx": 14.1,
        "ry": 11,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 66.8,
        "y": 65.5,
        "rx": 8.6,
        "ry": 5.4,
        "label": "まちがい 4"
      },
      {
        "id": "d_add_1",
        "x": 57.4,
        "y": 90.6,
        "rx": 12.7,
        "ry": 12,
        "label": "ちがい 5"
      },
      {
        "id": "d_add_2",
        "x": 34.3,
        "y": 95.9,
        "rx": 6,
        "ry": 5.5,
        "label": "ちがい 6"
      },
      {
        "id": "d_fix_7",
        "x": 16,
        "y": 77.5,
        "rx": 11,
        "ry": 10,
        "label": "たからばこ"
      },
      {
        "id": "d_st_1",
        "x": 52.3,
        "y": 49.2,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      }
    ]
  },
  {
    "id": "s5_02_satoyama_aki",
    "level": "easy",
    "style": "watercolor",
    "title": "あきの さとやま",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🍁",
    "stampName": "あき もみじ",
    "origImage": "assets/styles5/s5_02_satoyama_aki_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_02_satoyama_aki_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 39.6,
        "y": 18.2,
        "rx": 20,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 62.1,
        "y": 67.6,
        "rx": 19.4,
        "ry": 15.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 15.9,
        "y": 90.7,
        "rx": 9.8,
        "ry": 9.9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 73.9,
        "y": 93.3,
        "rx": 5.3,
        "ry": 5.1,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 77.1,
        "y": 28.8,
        "rx": 5,
        "ry": 5.1,
        "label": "まちがい 5"
      },
      {
        "id": "d_add_1",
        "x": 5.3,
        "y": 15.1,
        "rx": 5.9,
        "ry": 12.9,
        "label": "ちがい 6"
      },
      {
        "id": "d_add_2",
        "x": 76.2,
        "y": 6,
        "rx": 7.2,
        "ry": 7.4,
        "label": "ちがい 7"
      },
      {
        "id": "d_add_3",
        "x": 18.9,
        "y": 62.1,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 8"
      },
      {
        "id": "d_fix_9",
        "x": 44.5,
        "y": 68.5,
        "rx": 9.5,
        "ry": 9.5,
        "label": "たぬきの やきいも・きのこ"
      },
      {
        "id": "d_fix_10",
        "x": 82,
        "y": 78,
        "rx": 8,
        "ry": 7,
        "label": "きつねの マフラー"
      },
      {
        "id": "d_st_1",
        "x": 66.4,
        "y": 11.7,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 11"
      }
    ]
  },
  {
    "id": "s5_03_tenku_mahou_shima",
    "level": "easy",
    "style": "watercolor",
    "title": "てんくうの まほうじま",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "✨",
    "stampName": "まほうじま",
    "origImage": "assets/styles5/s5_03_tenku_mahou_shima_orig.jpg?v=20",
    "diffImage": "assets/styles5/s5_03_tenku_mahou_shima_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 66.2,
        "y": 17.7,
        "rx": 18,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 83.1,
        "y": 79.8,
        "rx": 18,
        "ry": 12.9,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 24.2,
        "y": 47.6,
        "rx": 10.8,
        "ry": 11.9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 28.1,
        "y": 2.4,
        "rx": 12.7,
        "ry": 9.5,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 24.4,
        "y": 86.9,
        "rx": 12.2,
        "ry": 10.6,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 9.6,
        "y": 23.3,
        "rx": 8.8,
        "ry": 10.8,
        "label": "まちがい 6"
      },
      {
        "id": "d_add_1",
        "x": 52.1,
        "y": 89,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 7"
      }
    ]
  },
  {
    "id": "k2_01_umi_beach",
    "level": "easy",
    "style": "flat",
    "title": "うみの ビーチ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🏖️",
    "stampName": "ビーチ",
    "origImage": "assets/kantan15v2/k2_01_umi_beach_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_01_umi_beach_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 13.1,
        "y": 84,
        "rx": 16.5,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 71,
        "y": 57.9,
        "rx": 17,
        "ry": 11.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 87.9,
        "y": 93.4,
        "rx": 15,
        "ry": 9.4,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 9.3,
        "y": 37.9,
        "rx": 11.8,
        "ry": 9.2,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 50.8,
        "y": 2.4,
        "rx": 12.2,
        "ry": 8.4,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 53,
        "y": 87.2,
        "rx": 11,
        "ry": 8.8,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 20,
        "y": 5.1,
        "rx": 15.5,
        "ry": 8.8,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 94,
        "y": 37.2,
        "rx": 6.5,
        "ry": 7,
        "label": "まちがい 8"
      }
    ]
  },
  {
    "id": "k2_02_mori_kouen",
    "level": "easy",
    "style": "flat",
    "title": "もりの こうえん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🌳",
    "stampName": "こうえん",
    "origImage": "assets/kantan15v2/k2_02_mori_kouen_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_02_mori_kouen_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 23,
        "y": 17.8,
        "rx": 18,
        "ry": 12.2,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 85.9,
        "y": 92.7,
        "rx": 15.6,
        "ry": 9.4,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 23.2,
        "y": 92,
        "rx": 8.5,
        "ry": 9.6,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 15.4,
        "y": 60.6,
        "rx": 10.2,
        "ry": 10.4,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 44.7,
        "y": 70.5,
        "rx": 6.3,
        "ry": 5.7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 76.8,
        "y": 46.1,
        "rx": 5,
        "ry": 5,
        "label": "まちがい 6"
      }
    ]
  },
  {
    "id": "k2_03_tanjoubi_party",
    "level": "easy",
    "style": "flat",
    "title": "たんじょうび パーティー",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎂",
    "stampName": "たんじょうび",
    "origImage": "assets/kantan15v2/k2_03_tanjoubi_party_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_03_tanjoubi_party_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 54.1,
        "y": 10.2,
        "rx": 20,
        "ry": 9.8,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 79,
        "y": 85.6,
        "rx": 15.6,
        "ry": 10.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 73.5,
        "y": 63.7,
        "rx": 9.1,
        "ry": 8.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 17.8,
        "y": 33.8,
        "rx": 8.6,
        "ry": 9.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 19.5,
        "y": 87.8,
        "rx": 14.1,
        "ry": 8.6,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 43.6,
        "y": 52.2,
        "rx": 5.5,
        "ry": 7.9,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 8,
        "y": 12.8,
        "rx": 6.4,
        "ry": 5.3,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 56.4,
        "y": 52,
        "rx": 5.5,
        "ry": 7.7,
        "label": "まちがい 8"
      },
      {
        "id": "d9",
        "x": 85.1,
        "y": 10.9,
        "rx": 9.5,
        "ry": 6.2,
        "label": "まちがい 9"
      },
      {
        "id": "d10",
        "x": 35.9,
        "y": 2.5,
        "rx": 10.4,
        "ry": 6.7,
        "label": "まちがい 10"
      },
      {
        "id": "d_add_1",
        "x": 19.8,
        "y": 9.9,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 11"
      }
    ]
  },
  {
    "id": "k2_04_youchien_kousaku",
    "level": "easy",
    "style": "flat",
    "title": "ようちえん こうさく",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "✂️",
    "stampName": "こうさく",
    "origImage": "assets/kantan15v2/k2_04_youchien_kousaku_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_04_youchien_kousaku_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 17.4,
        "y": 91.5,
        "rx": 10.4,
        "ry": 9.1,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 48,
        "y": 75.3,
        "rx": 14.2,
        "ry": 10.9,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 76.1,
        "y": 90.6,
        "rx": 7.9,
        "ry": 9.5,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 75.1,
        "y": 29.8,
        "rx": 16.2,
        "ry": 12.7,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 7.4,
        "y": 41.6,
        "rx": 7.9,
        "ry": 6.5,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 70.5,
        "y": 59.7,
        "rx": 13,
        "ry": 11.1,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 97,
        "y": 46.9,
        "rx": 4.9,
        "ry": 11.3,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 91.5,
        "y": 96.8,
        "rx": 4.9,
        "ry": 4.9,
        "label": "まちがい 8"
      },
      {
        "id": "d_add_1",
        "x": 16.2,
        "y": 9.8,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 9"
      }
    ]
  },
  {
    "id": "k2_05_makiba_noujou",
    "level": "easy",
    "style": "flat",
    "title": "まきばの のうじょう",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐄",
    "stampName": "まきば",
    "origImage": "assets/kantan15v2/k2_05_makiba_noujou_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_05_makiba_noujou_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 34,
        "y": 68.7,
        "rx": 18,
        "ry": 20,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 17.7,
        "y": 37.4,
        "rx": 15.9,
        "ry": 11.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 87,
        "y": 90.9,
        "rx": 16.1,
        "ry": 9.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 83,
        "y": 3.6,
        "rx": 12.4,
        "ry": 8.6,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 75.4,
        "y": 59.4,
        "rx": 9.2,
        "ry": 6.5,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 53.3,
        "y": 4.8,
        "rx": 6.5,
        "ry": 5.3,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 60.8,
        "y": 36.1,
        "rx": 5.4,
        "ry": 5.1,
        "label": "まちがい 7"
      },
      {
        "id": "d_fix_8",
        "x": 22,
        "y": 91,
        "rx": 8.5,
        "ry": 7.5,
        "label": "ひだりしたの あひる・かえる"
      }
    ]
  },
  {
    "id": "k2_06_ringoen_kudamonogari",
    "level": "easy",
    "style": "flat",
    "title": "りんごえん くだものがり",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🍎",
    "stampName": "りんごえん",
    "origImage": "assets/kantan15v2/k2_06_ringoen_kudamonogari_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_06_ringoen_kudamonogari_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 75.2,
        "y": 24.6,
        "rx": 12.4,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 46,
        "y": 68.8,
        "rx": 15.8,
        "ry": 13.4,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 85.8,
        "y": 92.5,
        "rx": 15.6,
        "ry": 9.4,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 32.4,
        "y": 93.9,
        "rx": 7.8,
        "ry": 8,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 50.2,
        "y": 11.7,
        "rx": 8.3,
        "ry": 5.7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 13.7,
        "y": 84.3,
        "rx": 12.2,
        "ry": 6.3,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 95.5,
        "y": 8.6,
        "rx": 5,
        "ry": 5,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 16.8,
        "y": 44.4,
        "rx": 5,
        "ry": 5,
        "label": "まちがい 8"
      }
    ]
  },
  {
    "id": "k2_07_amenohi_osanpo",
    "level": "easy",
    "style": "flat",
    "title": "あめのひ おさんぽ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "☔",
    "stampName": "おさんぽ",
    "origImage": "assets/kantan15v2/k2_07_amenohi_osanpo_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_07_amenohi_osanpo_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 30.5,
        "y": 27.8,
        "rx": 18,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 69,
        "y": 66.7,
        "rx": 14.4,
        "ry": 18,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 19.3,
        "y": 88.4,
        "rx": 15.9,
        "ry": 10.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 91.8,
        "y": 73.5,
        "rx": 8.8,
        "ry": 7.1,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 95.1,
        "y": 92.8,
        "rx": 5.6,
        "ry": 7.6,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 38.8,
        "y": 66.2,
        "rx": 4.9,
        "ry": 5.6,
        "label": "まちがい 6"
      }
    ]
  },
  {
    "id": "k2_08_tanoshii_camp",
    "level": "easy",
    "style": "flat",
    "title": "たのしい キャンプ",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "⛺",
    "stampName": "キャンプ",
    "origImage": "assets/kantan15v2/k2_08_tanoshii_camp_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_08_tanoshii_camp_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 44.4,
        "y": 35.8,
        "rx": 20,
        "ry": 20,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 85.6,
        "y": 89.1,
        "rx": 15.7,
        "ry": 12.7,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 17.9,
        "y": 88.3,
        "rx": 9.6,
        "ry": 10.1,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 96.7,
        "y": 39.3,
        "rx": 5,
        "ry": 9.8,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 75.4,
        "y": 65.5,
        "rx": 5,
        "ry": 5,
        "label": "まちがい 5"
      },
      {
        "id": "d_add_1",
        "x": 56.8,
        "y": 66.8,
        "rx": 7.2,
        "ry": 7,
        "label": "ちがい 6"
      },
      {
        "id": "d_fix_7",
        "x": 54,
        "y": 10,
        "rx": 10,
        "ry": 9,
        "label": "たいよう・つき"
      },
      {
        "id": "d_fix_8",
        "x": 10,
        "y": 35,
        "rx": 7.5,
        "ry": 8.5,
        "label": "ひだりの ランタン・ほし"
      }
    ]
  },
  {
    "id": "k2_09_natsumatsuri",
    "level": "easy",
    "style": "flat",
    "title": "わくわく なつまつり",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🏮",
    "stampName": "なつまつり",
    "origImage": "assets/kantan15v2/k2_09_natsumatsuri_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_09_natsumatsuri_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 25.2,
        "y": 90.1,
        "rx": 9.9,
        "ry": 11.4,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 83.9,
        "y": 31.3,
        "rx": 17.9,
        "ry": 9.9,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 29.3,
        "y": 35.3,
        "rx": 11.6,
        "ry": 6.8,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 58.6,
        "y": 60.9,
        "rx": 11.3,
        "ry": 19.3,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 10.9,
        "y": 67.7,
        "rx": 14,
        "ry": 9.7,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 28.6,
        "y": 6.6,
        "rx": 11.4,
        "ry": 8.5,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 82.2,
        "y": 59.4,
        "rx": 11.4,
        "ry": 15.9,
        "label": "まちがい 7"
      },
      {
        "id": "d8",
        "x": 95.5,
        "y": 49.1,
        "rx": 6.8,
        "ry": 7,
        "label": "まちがい 8"
      }
    ]
  },
  {
    "id": "k2_10_yuenchi",
    "level": "easy",
    "style": "flat",
    "title": "たのしい ゆうえんち",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎡",
    "stampName": "ゆうえんち",
    "origImage": "assets/kantan15v2/k2_10_yuenchi_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_10_yuenchi_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 39.7,
        "y": 32.5,
        "rx": 18,
        "ry": 20,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 61.9,
        "y": 88.5,
        "rx": 9.5,
        "ry": 7.8,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 50.1,
        "y": 6.6,
        "rx": 8.2,
        "ry": 5.1,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 85.6,
        "y": 52.1,
        "rx": 6.5,
        "ry": 5.5,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 75.9,
        "y": 67.3,
        "rx": 7.4,
        "ry": 8.2,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 19.9,
        "y": 75.2,
        "rx": 5.1,
        "ry": 5.5,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 94.5,
        "y": 30.3,
        "rx": 5.1,
        "ry": 5.1,
        "label": "まちがい 7"
      },
      {
        "id": "d_add_1",
        "x": 67.3,
        "y": 3.3,
        "rx": 9.4,
        "ry": 10.7,
        "label": "ちがい 8"
      },
      {
        "id": "d_add_2",
        "x": 97.7,
        "y": 89.7,
        "rx": 5.5,
        "ry": 10.7,
        "label": "ちがい 9"
      },
      {
        "id": "d_add_3",
        "x": 84,
        "y": 6.2,
        "rx": 14.1,
        "ry": 7.7,
        "label": "ちがい 10"
      },
      {
        "id": "d_add_4",
        "x": 74.3,
        "y": 43.4,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 11"
      },
      {
        "id": "d_add_5",
        "x": 98.2,
        "y": 20.8,
        "rx": 5.5,
        "ry": 5.5,
        "label": "ちがい 12"
      },
      {
        "id": "d_fix_13",
        "x": 19,
        "y": 38,
        "rx": 14,
        "ry": 14,
        "label": "メリーゴーランド・やたい"
      },
      {
        "id": "d_st_1",
        "x": 18,
        "y": 16.4,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 14"
      }
    ]
  },
  {
    "id": "k2_11_yukiasobi",
    "level": "easy",
    "style": "flat",
    "title": "ゆきあそび",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "⛄",
    "stampName": "ゆきあそび",
    "origImage": "assets/kantan15v2/k2_11_yukiasobi_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_11_yukiasobi_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 82.5,
        "y": 66.2,
        "rx": 19.3,
        "ry": 19.6,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 50,
        "y": 2.7,
        "rx": 11.4,
        "ry": 9.6,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 32.3,
        "y": 47.8,
        "rx": 18,
        "ry": 13.7,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 65.1,
        "y": 20.8,
        "rx": 8.8,
        "ry": 15.3,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 73.1,
        "y": 93.5,
        "rx": 7,
        "ry": 7,
        "label": "まちがい 5"
      },
      {
        "id": "d_fix_6",
        "x": 46.5,
        "y": 37,
        "rx": 8.5,
        "ry": 8,
        "label": "ゆきだるまの ぼうし"
      },
      {
        "id": "d_fix_7",
        "x": 94,
        "y": 67,
        "rx": 6.5,
        "ry": 8.5,
        "label": "みぎの とり・りす"
      },
      {
        "id": "d_st_1",
        "x": 69.5,
        "y": 43,
        "rx": 6.5,
        "ry": 6.5,
        "label": "ちがい 8"
      }
    ]
  },
  {
    "id": "k2_12_suizokukan",
    "level": "easy",
    "style": "flat",
    "title": "わくわく すいぞくかん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🐬",
    "stampName": "すいぞくかん",
    "origImage": "assets/kantan15v2/k2_12_suizokukan_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_12_suizokukan_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 35.4,
        "y": 35.9,
        "rx": 20,
        "ry": 20,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 42.7,
        "y": 88.9,
        "rx": 9.7,
        "ry": 11.2,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 78.3,
        "y": 61.6,
        "rx": 9.3,
        "ry": 9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 88.8,
        "y": 45.6,
        "rx": 6,
        "ry": 5.4,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 16.9,
        "y": 72.8,
        "rx": 5,
        "ry": 5,
        "label": "まちがい 5"
      },
      {
        "id": "d_add_1",
        "x": 58.8,
        "y": 19.7,
        "rx": 9.6,
        "ry": 9.4,
        "label": "ちがい 6"
      },
      {
        "id": "d_fix_7",
        "x": 15,
        "y": 24,
        "rx": 10,
        "ry": 10,
        "label": "ひだりうえの クラゲ・タコ"
      },
      {
        "id": "d_fix_8",
        "x": 21,
        "y": 56,
        "rx": 8,
        "ry": 7.5,
        "label": "ひだりの カニ"
      },
      {
        "id": "d_fix_9",
        "x": 57.5,
        "y": 44,
        "rx": 8,
        "ry": 7,
        "label": "まんなかの さかな"
      }
    ]
  },
  {
    "id": "k2_13_panya",
    "level": "easy",
    "style": "flat",
    "title": "おいしい パンやさん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🥐",
    "stampName": "パンやさん",
    "origImage": "assets/kantan15v2/k2_13_panya_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_13_panya_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 37.5,
        "y": 47.2,
        "rx": 18,
        "ry": 15.2,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 29.2,
        "y": 77.4,
        "rx": 18,
        "ry": 13.1,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 66.4,
        "y": 89.5,
        "rx": 11.8,
        "ry": 17.4,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 98,
        "y": 4,
        "rx": 7,
        "ry": 5.1,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 81.7,
        "y": 71,
        "rx": 7.8,
        "ry": 4.9,
        "label": "まちがい 5"
      },
      {
        "id": "d_fix_6",
        "x": 81.5,
        "y": 62,
        "rx": 8.5,
        "ry": 7.5,
        "label": "うさぎの パン"
      }
    ]
  },
  {
    "id": "k2_14_mori_ensoukai",
    "level": "easy",
    "style": "flat",
    "title": "もりの えんそうかい",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🎵",
    "stampName": "えんそうかい",
    "origImage": "assets/kantan15v2/k2_14_mori_ensoukai_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_14_mori_ensoukai_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 56.7,
        "y": 67.2,
        "rx": 18,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 82.2,
        "y": 91.6,
        "rx": 18,
        "ry": 10.4,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 26.5,
        "y": 92.2,
        "rx": 11.8,
        "ry": 8.9,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 51.2,
        "y": 7.7,
        "rx": 12.5,
        "ry": 7.8,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 20.8,
        "y": 70.5,
        "rx": 6.1,
        "ry": 7.6,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 50.1,
        "y": 36,
        "rx": 20,
        "ry": 9.7,
        "label": "まちがい 6"
      },
      {
        "id": "d_add_1",
        "x": 94.6,
        "y": 36.9,
        "rx": 5.5,
        "ry": 5.7,
        "label": "ちがい 7"
      }
    ]
  },
  {
    "id": "k2_15_uchuu_tanken",
    "level": "easy",
    "style": "flat",
    "title": "うちゅう たんけん",
    "subtitle": "どこが ちがうかな？",
    "stampEmoji": "🚀",
    "stampName": "うちゅう",
    "origImage": "assets/kantan15v2/k2_15_uchuu_tanken_orig.jpg?v=20",
    "diffImage": "assets/kantan15v2/k2_15_uchuu_tanken_diff.jpg?v=20",
    "differences": [
      {
        "id": "d1",
        "x": 17.6,
        "y": 41.4,
        "rx": 15.3,
        "ry": 18,
        "label": "まちがい 1"
      },
      {
        "id": "d2",
        "x": 92.6,
        "y": 44.9,
        "rx": 8.2,
        "ry": 7.4,
        "label": "まちがい 2"
      },
      {
        "id": "d3",
        "x": 36.8,
        "y": 92.4,
        "rx": 8.2,
        "ry": 8.2,
        "label": "まちがい 3"
      },
      {
        "id": "d4",
        "x": 46.4,
        "y": 68.8,
        "rx": 12.1,
        "ry": 9.1,
        "label": "まちがい 4"
      },
      {
        "id": "d5",
        "x": 20.4,
        "y": 79.2,
        "rx": 8.4,
        "ry": 10.2,
        "label": "まちがい 5"
      },
      {
        "id": "d6",
        "x": 35.9,
        "y": 12.5,
        "rx": 10.4,
        "ry": 6,
        "label": "まちがい 6"
      },
      {
        "id": "d7",
        "x": 67,
        "y": 25.9,
        "rx": 7.2,
        "ry": 5.6,
        "label": "まちがい 7"
      }
    ]
  }
];
