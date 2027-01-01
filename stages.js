// 全33ステージのデータ定義（editor.html で追加可能）
const STAGES = [
    {
        "id":  "stage1",
        "level":  "easy",
        "title":  "いぬの ピクニック",
        "subtitle":  "もりの こうえんで たのしい ピクニック！",
        "stampEmoji":  "🐶",
        "stampName":  "ピクニック いぬ",
        "origImage":  "assets/stage1_orig.jpg",
        "diffImage":  "assets/stage1_diff.jpg",
        "differences":  [
                            {
                                "id":  "beret",
                                "x":  34.4,
                                "y":  34.2,
                                "rx":  9.5,
                                "ry":  6.5,
                                "label":  "ベレーぼうの いろ（あか → きいろ）"
                            },
                            {
                                "id":  "hat_ribbon",
                                "x":  70.9,
                                "y":  34,
                                "rx":  9.5,
                                "ry":  5.5,
                                "label":  "むぎわらぼうしの リボン（あか → みずいろ）"
                            },
                            {
                                "id":  "mole_flower",
                                "x":  11.5,
                                "y":  41.2,
                                "rx":  5.5,
                                "ry":  5.5,
                                "label":  "モグラの あたまの おはな"
                            },
                            {
                                "id":  "apple",
                                "x":  41.6,
                                "y":  65.6,
                                "rx":  5.5,
                                "ry":  5.5,
                                "label":  "りんごの いろ（あか → みどり）"
                            },
                            {
                                "id":  "bottle",
                                "x":  55.3,
                                "y":  55.7,
                                "rx":  5,
                                "ry":  7,
                                "label":  "みずいろの ペットボトル"
                            },
                            {
                                "id":  "drink_donut",
                                "x":  25.8,
                                "y":  77.7,
                                "rx":  7,
                                "ry":  7,
                                "label":  "てに もっている もの（ジュース → ドーナツ）"
                            },
                            {
                                "id":  "dress_pattern",
                                "x":  80.5,
                                "y":  81.5,
                                "rx":  9.5,
                                "ry":  7.5,
                                "label":  "きいろい ワンピースの はながら"
                            }
                        ]
    },
    {
        "id":  "stage_01",
        "level":  "easy",
        "title":  "いちごがり",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🍓",
        "stampName":  "いちご くま",
        "origImage":  "assets/zip/stage_01_orig.jpg",
        "diffImage":  "assets/zip/stage_01_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  27.5,
                                "y":  15.2,
                                "rx":  15,
                                "ry":  10.2,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  66,
                                "y":  90.8,
                                "rx":  11,
                                "ry":  8.8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  47.8,
                                "y":  59.8,
                                "rx":  9.8,
                                "ry":  7.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  33.2,
                                "y":  78.8,
                                "rx":  9.2,
                                "ry":  9.2,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  15.2,
                                "y":  55.2,
                                "rx":  7.2,
                                "ry":  6.8,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  54.2,
                                "y":  19.5,
                                "rx":  9.8,
                                "ry":  8,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  75.2,
                                "y":  15.5,
                                "rx":  11.8,
                                "ry":  9.5,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "stage_02",
        "level":  "easy",
        "title":  "いぬの サーカス",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🎪",
        "stampName":  "サーカス いぬ",
        "origImage":  "assets/zip/stage_02_orig.jpg",
        "diffImage":  "assets/zip/stage_02_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  18.2,
                                "y":  89,
                                "rx":  11.8,
                                "ry":  9.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  20.2,
                                "y":  19.8,
                                "rx":  8.8,
                                "ry":  8.2,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  49.2,
                                "y":  85,
                                "rx":  9.2,
                                "ry":  6,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  7.8,
                                "y":  55.8,
                                "rx":  6.2,
                                "ry":  6.2,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  60.5,
                                "y":  52.5,
                                "rx":  7.5,
                                "ry":  7.5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  42.8,
                                "y":  27,
                                "rx":  5.8,
                                "ry":  5,
                                "label":  "まちがい 6"
                            }
                        ]
    },
    {
        "id":  "stage_03",
        "level":  "easy",
        "title":  "こぶたの おやすみ",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🐷",
        "stampName":  "おやすみ こぶた",
        "origImage":  "assets/zip/stage_03_orig.jpg",
        "diffImage":  "assets/zip/stage_03_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  29.5,
                                "y":  79.5,
                                "rx":  10,
                                "ry":  8,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  78,
                                "y":  18.5,
                                "rx":  5,
                                "ry":  5.5,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  55,
                                "y":  35,
                                "rx":  6.5,
                                "ry":  7,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  31.2,
                                "y":  22,
                                "rx":  6.2,
                                "ry":  7,
                                "label":  "まちがい 4"
                            }
                        ]
    },
    {
        "id":  "stage_04",
        "level":  "easy",
        "title":  "ねこの パンやさん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🥐",
        "stampName":  "パンや ねこ",
        "origImage":  "assets/zip/stage_04_orig.jpg",
        "diffImage":  "assets/zip/stage_04_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  50.2,
                                "y":  61,
                                "rx":  12.8,
                                "ry":  8.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  14.2,
                                "y":  26,
                                "rx":  8.8,
                                "ry":  7,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  25.8,
                                "y":  47.2,
                                "rx":  5.2,
                                "ry":  7.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  93.8,
                                "y":  38.8,
                                "rx":  5.8,
                                "ry":  6.2,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  25.5,
                                "y":  87,
                                "rx":  7,
                                "ry":  7.5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  50,
                                "y":  33.5,
                                "rx":  7,
                                "ry":  4.8,
                                "label":  "まちがい 6"
                            }
                        ]
    },
    {
        "id":  "stage_05",
        "level":  "easy",
        "title":  "たのしい きしゃの たび",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🚂",
        "stampName":  "きしゃ ぽっぽ",
        "origImage":  "assets/zip/stage_05_orig.jpg",
        "diffImage":  "assets/zip/stage_05_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  41,
                                "y":  76.5,
                                "rx":  17,
                                "ry":  12.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  79,
                                "y":  34.2,
                                "rx":  19,
                                "ry":  9.2,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  71.8,
                                "y":  12,
                                "rx":  8.2,
                                "ry":  10,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  18,
                                "y":  68.5,
                                "rx":  8.5,
                                "ry":  8.5,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  55,
                                "y":  20.2,
                                "rx":  7,
                                "ry":  6.8,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  56.8,
                                "y":  53.5,
                                "rx":  12.2,
                                "ry":  9,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  67.5,
                                "y":  75.8,
                                "rx":  5.5,
                                "ry":  5.8,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  89.2,
                                "y":  73,
                                "rx":  5.2,
                                "ry":  5.5,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "stage_06",
        "level":  "easy",
        "title":  "うみの なかまたち",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🐙",
        "stampName":  "うみの たこさん",
        "origImage":  "assets/zip/stage_06_orig.jpg",
        "diffImage":  "assets/zip/stage_06_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  28,
                                "y":  76.5,
                                "rx":  15.5,
                                "ry":  11,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  60,
                                "y":  53.5,
                                "rx":  12,
                                "ry":  9,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  66.2,
                                "y":  86.5,
                                "rx":  22.2,
                                "ry":  13,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  50.7,
                                "y":  11,
                                "rx":  12.2,
                                "ry":  6.5,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  89.2,
                                "y":  63.5,
                                "rx":  10.2,
                                "ry":  12.5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  37.2,
                                "y":  45.8,
                                "rx":  6.8,
                                "ry":  6.2,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  86.2,
                                "y":  30.5,
                                "rx":  6.2,
                                "ry":  5,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "stage_07",
        "level":  "easy",
        "title":  "ゆうえんちで あそぼう",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🎡",
        "stampName":  "ゆうえんち",
        "origImage":  "assets/zip/stage_07_orig.jpg",
        "diffImage":  "assets/zip/stage_07_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  15.8,
                                "y":  87,
                                "rx":  15.8,
                                "ry":  12.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  85.2,
                                "y":  47.5,
                                "rx":  13.2,
                                "ry":  8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  15,
                                "y":  49.8,
                                "rx":  11.5,
                                "ry":  8.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  85.5,
                                "y":  65.8,
                                "rx":  12,
                                "ry":  6.8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  25.2,
                                "y":  26,
                                "rx":  8.2,
                                "ry":  7.5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  71.2,
                                "y":  9,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  58.5,
                                "y":  76.2,
                                "rx":  6,
                                "ry":  5.8,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "stage_08",
        "level":  "easy",
        "title":  "もりの キャンプ",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "⛺",
        "stampName":  "キャンプ うさぎ",
        "origImage":  "assets/zip/stage_08_orig.jpg",
        "diffImage":  "assets/zip/stage_08_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  46.5,
                                "y":  64,
                                "rx":  13,
                                "ry":  10,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  83,
                                "y":  7.2,
                                "rx":  7.5,
                                "ry":  5.2,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  26.8,
                                "y":  87.2,
                                "rx":  7.2,
                                "ry":  4.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  42.8,
                                "y":  41,
                                "rx":  5.8,
                                "ry":  7,
                                "label":  "まちがい 4"
                            }
                        ]
    },
    {
        "id":  "stage_09",
        "level":  "easy",
        "title":  "ペンギンの アイスやさん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🐧",
        "stampName":  "アイス ペンギン",
        "origImage":  "assets/zip/stage_09_orig.jpg",
        "diffImage":  "assets/zip/stage_09_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  54.2,
                                "y":  91.2,
                                "rx":  13.2,
                                "ry":  8.2,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  37.5,
                                "y":  68.2,
                                "rx":  14,
                                "ry":  10.2,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  82,
                                "y":  33.2,
                                "rx":  7,
                                "ry":  8.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  13.2,
                                "y":  37.8,
                                "rx":  7.8,
                                "ry":  6.8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  55.2,
                                "y":  52.2,
                                "rx":  13.8,
                                "ry":  6.2,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  77.2,
                                "y":  73.2,
                                "rx":  6.8,
                                "ry":  6.8,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  33,
                                "y":  41.2,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "stage_10",
        "level":  "easy",
        "title":  "なつの かいすいよく",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🏖️",
        "stampName":  "なつの うみ",
        "origImage":  "assets/zip/stage_10_orig.jpg",
        "diffImage":  "assets/zip/stage_10_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  36.5,
                                "y":  38,
                                "rx":  20,
                                "ry":  10,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  85.5,
                                "y":  40.2,
                                "rx":  12,
                                "ry":  9.8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  59.8,
                                "y":  61.8,
                                "rx":  13.2,
                                "ry":  9.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  81.5,
                                "y":  80.2,
                                "rx":  13,
                                "ry":  8.2,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  41.8,
                                "y":  91.2,
                                "rx":  7.8,
                                "ry":  6.8,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  18.5,
                                "y":  20.8,
                                "rx":  4.8,
                                "ry":  5.2,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  36.5,
                                "y":  60.2,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "stage_11",
        "level":  "normal",
        "title":  "さくらの おはなみ",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🌸",
        "stampName":  "おはなみ くま",
        "origImage":  "assets/zip/stage_11_orig.jpg",
        "diffImage":  "assets/zip/stage_11_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  52.5,
                                "y":  71.2,
                                "rx":  14.5,
                                "ry":  8.2,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  21,
                                "y":  28.5,
                                "rx":  14.5,
                                "ry":  14,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  60.5,
                                "y":  30.2,
                                "rx":  7,
                                "ry":  7.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  77.2,
                                "y":  94.2,
                                "rx":  6.2,
                                "ry":  4.8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  47.5,
                                "y":  86.5,
                                "rx":  8.5,
                                "ry":  5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  60,
                                "y":  9.8,
                                "rx":  7.5,
                                "ry":  5.2,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  23.8,
                                "y":  53.2,
                                "rx":  5.8,
                                "ry":  4.8,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  79.2,
                                "y":  73.2,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 8"
                            },
                            {
                                "id":  "d9",
                                "x":  80.8,
                                "y":  56.2,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 9"
                            }
                        ]
    },
    {
        "id":  "stage_12",
        "level":  "normal",
        "title":  "もりの おんがくかい",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🎵",
        "stampName":  "おんがくかい",
        "origImage":  "assets/zip/stage_12_orig.jpg",
        "diffImage":  "assets/zip/stage_12_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  77.8,
                                "y":  52,
                                "rx":  13.8,
                                "ry":  6,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  54,
                                "y":  12.5,
                                "rx":  5,
                                "ry":  5.5,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  67.8,
                                "y":  73,
                                "rx":  4.8,
                                "ry":  5,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  65.5,
                                "y":  31,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  44.2,
                                "y":  78.2,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 5"
                            }
                        ]
    },
    {
        "id":  "stage_13",
        "level":  "normal",
        "title":  "うちゅう ステーション",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🚀",
        "stampName":  "うちゅう くま",
        "origImage":  "assets/zip/stage_13_orig.jpg",
        "diffImage":  "assets/zip/stage_13_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  20.5,
                                "y":  24.8,
                                "rx":  14.5,
                                "ry":  9.8,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  43.8,
                                "y":  58.5,
                                "rx":  7.8,
                                "ry":  6,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  65,
                                "y":  77.2,
                                "rx":  10.5,
                                "ry":  10.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  56,
                                "y":  22.8,
                                "rx":  6.5,
                                "ry":  6.2,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  65.2,
                                "y":  40.5,
                                "rx":  7.2,
                                "ry":  6,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  82.8,
                                "y":  44.2,
                                "rx":  4.8,
                                "ry":  5.2,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  18.5,
                                "y":  60.8,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "stage_14",
        "level":  "normal",
        "title":  "あきの くりひろい",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🌰",
        "stampName":  "あきの もり",
        "origImage":  "assets/zip/stage_14_orig.jpg",
        "diffImage":  "assets/zip/stage_14_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  52.5,
                                "y":  87.5,
                                "rx":  13.5,
                                "ry":  7.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  18.8,
                                "y":  51.5,
                                "rx":  11.2,
                                "ry":  6.5,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  42.8,
                                "y":  66.8,
                                "rx":  6.8,
                                "ry":  6.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  77,
                                "y":  92.2,
                                "rx":  9.5,
                                "ry":  6.2,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  64,
                                "y":  13.5,
                                "rx":  5.5,
                                "ry":  7.5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  53.5,
                                "y":  9.8,
                                "rx":  6.5,
                                "ry":  7.8,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  17.2,
                                "y":  77.2,
                                "rx":  4.8,
                                "ry":  5.8,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  78.5,
                                "y":  23.2,
                                "rx":  4.8,
                                "ry":  5.2,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "stage_15",
        "level":  "normal",
        "title":  "ゆきやまの スキー",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "⛷️",
        "stampName":  "スキー くま",
        "origImage":  "assets/zip/stage_15_orig.jpg",
        "diffImage":  "assets/zip/stage_15_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  74,
                                "y":  69.5,
                                "rx":  25.5,
                                "ry":  12.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  55.5,
                                "y":  46.2,
                                "rx":  11.5,
                                "ry":  9.8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  12.5,
                                "y":  74.2,
                                "rx":  7,
                                "ry":  6.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  75,
                                "y":  46.2,
                                "rx":  7,
                                "ry":  5.8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  94.2,
                                "y":  9.5,
                                "rx":  5.2,
                                "ry":  5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  31.5,
                                "y":  20.8,
                                "rx":  5,
                                "ry":  4.8,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  48,
                                "y":  21.5,
                                "rx":  8.5,
                                "ry":  5,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  27.5,
                                "y":  75.5,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "stage_16",
        "level":  "normal",
        "title":  "おへやで おもちゃあそび",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🧸",
        "stampName":  "おもちゃ ばこ",
        "origImage":  "assets/zip/stage_16_orig.jpg",
        "diffImage":  "assets/zip/stage_16_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  15.5,
                                "y":  49.8,
                                "rx":  7.5,
                                "ry":  8.2,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  53.8,
                                "y":  86.5,
                                "rx":  7.2,
                                "ry":  11.5,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  54.2,
                                "y":  56.2,
                                "rx":  10.8,
                                "ry":  6.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  80.8,
                                "y":  81.8,
                                "rx":  9.8,
                                "ry":  6.8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  88.2,
                                "y":  23.2,
                                "rx":  7.2,
                                "ry":  10.2,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  91,
                                "y":  60.2,
                                "rx":  7,
                                "ry":  6.2,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  72.2,
                                "y":  6,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  19.2,
                                "y":  22.8,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "stage_17",
        "level":  "normal",
        "title":  "なつの むしとり",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🌻",
        "stampName":  "むしとり",
        "origImage":  "assets/zip/stage_17_orig.jpg",
        "diffImage":  "assets/zip/stage_17_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  50.5,
                                "y":  39.8,
                                "rx":  9,
                                "ry":  14.8,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  22,
                                "y":  42,
                                "rx":  6.5,
                                "ry":  8.5,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  64.8,
                                "y":  87.2,
                                "rx":  8.2,
                                "ry":  5.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  73.2,
                                "y":  37,
                                "rx":  8.2,
                                "ry":  5,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  64.5,
                                "y":  9.2,
                                "rx":  13.5,
                                "ry":  8.2,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  86.2,
                                "y":  73.8,
                                "rx":  6.2,
                                "ry":  4.8,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  11.5,
                                "y":  26.2,
                                "rx":  5.5,
                                "ry":  7.8,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "stage_18",
        "level":  "normal",
        "title":  "うみの ゆうえんち",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🐢",
        "stampName":  "うみの ゆうえんち",
        "origImage":  "assets/zip/stage_18_orig.jpg",
        "diffImage":  "assets/zip/stage_18_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  72,
                                "y":  49.5,
                                "rx":  15,
                                "ry":  18.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  20.2,
                                "y":  84.5,
                                "rx":  10.2,
                                "ry":  6,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  49.5,
                                "y":  90.5,
                                "rx":  6,
                                "ry":  5.5,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  31.2,
                                "y":  56.2,
                                "rx":  8.2,
                                "ry":  5.2,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  22,
                                "y":  7,
                                "rx":  6,
                                "ry":  5.5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  46.2,
                                "y":  8.8,
                                "rx":  4.8,
                                "ry":  5.2,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  72.5,
                                "y":  87.2,
                                "rx":  4.8,
                                "ry":  5.2,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  22.8,
                                "y":  38.2,
                                "rx":  8.8,
                                "ry":  5.8,
                                "label":  "まちがい 8"
                            },
                            {
                                "id":  "d9",
                                "x":  46.2,
                                "y":  75.8,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 9"
                            }
                        ]
    },
    {
        "id":  "stage_19",
        "level":  "normal",
        "title":  "ハロウィン パーティー",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🎃",
        "stampName":  "ハロウィン",
        "origImage":  "assets/zip/stage_19_orig.jpg",
        "diffImage":  "assets/zip/stage_19_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  81,
                                "y":  66,
                                "rx":  11.5,
                                "ry":  10,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  72,
                                "y":  28.2,
                                "rx":  5.5,
                                "ry":  6.2,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  40.8,
                                "y":  8.2,
                                "rx":  8.8,
                                "ry":  7.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  37.8,
                                "y":  68.2,
                                "rx":  7.2,
                                "ry":  7.8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  21,
                                "y":  27.8,
                                "rx":  15.5,
                                "ry":  9.2,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  17,
                                "y":  8,
                                "rx":  5,
                                "ry":  5.5,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  81.8,
                                "y":  92.2,
                                "rx":  5.8,
                                "ry":  5.8,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  40,
                                "y":  50.2,
                                "rx":  5,
                                "ry":  5.8,
                                "label":  "まちがい 8"
                            },
                            {
                                "id":  "d9",
                                "x":  23.2,
                                "y":  46.5,
                                "rx":  5.2,
                                "ry":  4.8,
                                "label":  "まちがい 9"
                            },
                            {
                                "id":  "d10",
                                "x":  38.5,
                                "y":  38,
                                "rx":  7.5,
                                "ry":  4.8,
                                "label":  "まちがい 10"
                            }
                        ]
    },
    {
        "id":  "stage_20",
        "level":  "normal",
        "title":  "まちの パンやさん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🥖",
        "stampName":  "まちの パンや",
        "origImage":  "assets/zip/stage_20_orig.jpg",
        "diffImage":  "assets/zip/stage_20_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  46.5,
                                "y":  25,
                                "rx":  46.5,
                                "ry":  25,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  16.5,
                                "y":  80.2,
                                "rx":  14,
                                "ry":  8.2,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  41.8,
                                "y":  53,
                                "rx":  9.2,
                                "ry":  10.5,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  75,
                                "y":  86.8,
                                "rx":  8,
                                "ry":  6.8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  96,
                                "y":  44,
                                "rx":  4.8,
                                "ry":  5.5,
                                "label":  "まちがい 5"
                            }
                        ]
    },
    {
        "id":  "stage_21",
        "level":  "hard",
        "title":  "もりの としょかん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "📚",
        "stampName":  "としょかん",
        "origImage":  "assets/zip/stage_21_orig.jpg",
        "diffImage":  "assets/zip/stage_21_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  18.2,
                                "y":  12.2,
                                "rx":  7.8,
                                "ry":  8.8,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  60,
                                "y":  88.5,
                                "rx":  5.5,
                                "ry":  8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  55.5,
                                "y":  67,
                                "rx":  12.5,
                                "ry":  5.5,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  89.5,
                                "y":  79,
                                "rx":  9,
                                "ry":  7,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  34.2,
                                "y":  63,
                                "rx":  7.8,
                                "ry":  5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  46,
                                "y":  50,
                                "rx":  7,
                                "ry":  6.5,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  7.5,
                                "y":  53.8,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  89.5,
                                "y":  13.2,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "stage_22",
        "level":  "hard",
        "title":  "スーパーで おかいもの",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🛒",
        "stampName":  "おかいもの",
        "origImage":  "assets/zip/stage_22_orig.jpg",
        "diffImage":  "assets/zip/stage_22_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  50,
                                "y":  3.5,
                                "rx":  48.5,
                                "ry":  4.8,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  19,
                                "y":  92,
                                "rx":  6,
                                "ry":  5.5,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  34.2,
                                "y":  53.5,
                                "rx":  9.2,
                                "ry":  10.5,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  31,
                                "y":  26.5,
                                "rx":  5,
                                "ry":  5.5,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  86.8,
                                "y":  46.8,
                                "rx":  7.8,
                                "ry":  5.8,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  62,
                                "y":  14,
                                "rx":  7,
                                "ry":  6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  8.8,
                                "y":  30.8,
                                "rx":  8.8,
                                "ry":  11.2,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  7,
                                "y":  48.2,
                                "rx":  4.8,
                                "ry":  5.2,
                                "label":  "まちがい 8"
                            },
                            {
                                "id":  "d9",
                                "x":  64.5,
                                "y":  59,
                                "rx":  8.5,
                                "ry":  6,
                                "label":  "まちがい 9"
                            },
                            {
                                "id":  "d10",
                                "x":  53,
                                "y":  79.5,
                                "rx":  7.5,
                                "ry":  8,
                                "label":  "まちがい 10"
                            },
                            {
                                "id":  "d11",
                                "x":  68.2,
                                "y":  93.5,
                                "rx":  5.8,
                                "ry":  5,
                                "label":  "まちがい 11"
                            }
                        ]
    },
    {
        "id":  "stage_23",
        "level":  "hard",
        "title":  "クリスマス パーティー",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🎄",
        "stampName":  "クリスマス",
        "origImage":  "assets/zip/stage_23_orig.jpg",
        "diffImage":  "assets/zip/stage_23_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  27.3,
                                "y":  87.5,
                                "rx":  8.2,
                                "ry":  10,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  69.8,
                                "y":  42,
                                "rx":  12.2,
                                "ry":  9,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  14.2,
                                "y":  15,
                                "rx":  7.2,
                                "ry":  9.5,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  47.5,
                                "y":  25,
                                "rx":  7,
                                "ry":  18.5,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  93.5,
                                "y":  34.2,
                                "rx":  6,
                                "ry":  7.8,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  13,
                                "y":  34,
                                "rx":  11.5,
                                "ry":  6.5,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  92.2,
                                "y":  17.5,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  80,
                                "y":  66,
                                "rx":  5.5,
                                "ry":  6.5,
                                "label":  "まちがい 8"
                            },
                            {
                                "id":  "d9",
                                "x":  20.2,
                                "y":  58.2,
                                "rx":  4.8,
                                "ry":  5.2,
                                "label":  "まちがい 9"
                            }
                        ]
    },
    {
        "id":  "stage_24",
        "level":  "hard",
        "title":  "たのしい なつまつり",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🏮",
        "stampName":  "なつまつり",
        "origImage":  "assets/zip/stage_24_orig.jpg",
        "diffImage":  "assets/zip/stage_24_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  52.2,
                                "y":  63.7,
                                "rx":  28.7,
                                "ry":  22.2,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  50.7,
                                "y":  12.8,
                                "rx":  6.8,
                                "ry":  6.8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  20.8,
                                "y":  89.5,
                                "rx":  16.2,
                                "ry":  10,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  93.8,
                                "y":  87.5,
                                "rx":  5.8,
                                "ry":  8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  87.8,
                                "y":  10.8,
                                "rx":  10.8,
                                "ry":  10.2,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  86,
                                "y":  55.5,
                                "rx":  7.5,
                                "ry":  6,
                                "label":  "まちがい 6"
                            }
                        ]
    },
    {
        "id":  "stage_25",
        "level":  "hard",
        "title":  "すいぞくかん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🐬",
        "stampName":  "すいぞくかん",
        "origImage":  "assets/zip/stage_25_orig.jpg",
        "diffImage":  "assets/zip/stage_25_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  14.2,
                                "y":  88,
                                "rx":  14.2,
                                "ry":  11.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  83.2,
                                "y":  28.7,
                                "rx":  14.2,
                                "ry":  9.8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  15.2,
                                "y":  35.8,
                                "rx":  6.2,
                                "ry":  5.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  41.5,
                                "y":  68.8,
                                "rx":  13.5,
                                "ry":  9.2,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  46.8,
                                "y":  8.8,
                                "rx":  5.8,
                                "ry":  4.8,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  63.7,
                                "y":  71,
                                "rx":  5.8,
                                "ry":  6.5,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  9.8,
                                "y":  65.5,
                                "rx":  5.8,
                                "ry":  5,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  62.5,
                                "y":  88.5,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "stage_26",
        "level":  "hard",
        "title":  "みんなで クッキング",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🍕",
        "stampName":  "クッキング",
        "origImage":  "assets/zip/stage_26_orig.jpg",
        "diffImage":  "assets/zip/stage_26_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  13.2,
                                "y":  69,
                                "rx":  11.2,
                                "ry":  7,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  87.5,
                                "y":  13.2,
                                "rx":  7,
                                "ry":  6.2,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  68.8,
                                "y":  90.2,
                                "rx":  6.2,
                                "ry":  5.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  32.2,
                                "y":  78.5,
                                "rx":  5.8,
                                "ry":  4.8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  45,
                                "y":  32.5,
                                "rx":  4.8,
                                "ry":  5.5,
                                "label":  "まちがい 5"
                            }
                        ]
    },
    {
        "id":  "stage_27",
        "level":  "hard",
        "title":  "サファリ パーク",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🦒",
        "stampName":  "サファリ",
        "origImage":  "assets/zip/stage_27_orig.jpg",
        "diffImage":  "assets/zip/stage_27_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  29.8,
                                "y":  83.5,
                                "rx":  29.8,
                                "ry":  15,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  24,
                                "y":  53,
                                "rx":  14,
                                "ry":  6,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  69.5,
                                "y":  13,
                                "rx":  7,
                                "ry":  11.5,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  31.8,
                                "y":  33,
                                "rx":  6.8,
                                "ry":  5,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  59.5,
                                "y":  32.5,
                                "rx":  9,
                                "ry":  6.5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  47.8,
                                "y":  54.8,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  59.5,
                                "y":  53.2,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "stage_28",
        "level":  "hard",
        "title":  "どうぶつの がっこう",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🏫",
        "stampName":  "がっこう",
        "origImage":  "assets/zip/stage_28_orig.jpg",
        "diffImage":  "assets/zip/stage_28_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  29.5,
                                "y":  24.8,
                                "rx":  14,
                                "ry":  11.8,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  54.2,
                                "y":  91,
                                "rx":  6.2,
                                "ry":  8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  58.2,
                                "y":  63.2,
                                "rx":  12.2,
                                "ry":  10.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  30.5,
                                "y":  70.2,
                                "rx":  5.5,
                                "ry":  4.8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  89,
                                "y":  53.8,
                                "rx":  7,
                                "ry":  7.8,
                                "label":  "まちがい 5"
                            }
                        ]
    },
    {
        "id":  "stage_29",
        "level":  "hard",
        "title":  "くうこうで りょこう",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "✈️",
        "stampName":  "ひこうき",
        "origImage":  "assets/zip/stage_29_orig.jpg",
        "diffImage":  "assets/zip/stage_29_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  62.5,
                                "y":  85,
                                "rx":  19,
                                "ry":  14.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  92.5,
                                "y":  93,
                                "rx":  7,
                                "ry":  6.5,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  27.5,
                                "y":  30.2,
                                "rx":  9.5,
                                "ry":  8.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  15.5,
                                "y":  85.2,
                                "rx":  6.5,
                                "ry":  7.2,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  73,
                                "y":  67.2,
                                "rx":  6.5,
                                "ry":  6.8,
                                "label":  "まちがい 5"
                            }
                        ]
    },
    {
        "id":  "stage_30",
        "level":  "hard",
        "title":  "わふう おちゃかい",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🍵",
        "stampName":  "おちゃかい",
        "origImage":  "assets/zip/stage_30_orig.jpg",
        "diffImage":  "assets/zip/stage_30_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  45.2,
                                "y":  60.5,
                                "rx":  13.2,
                                "ry":  11.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  90.5,
                                "y":  80,
                                "rx":  9,
                                "ry":  8.5,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  79.8,
                                "y":  58,
                                "rx":  19.8,
                                "ry":  10,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  86.5,
                                "y":  20.5,
                                "rx":  8.5,
                                "ry":  5.5,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  94.5,
                                "y":  95.5,
                                "rx":  5,
                                "ry":  4.8,
                                "label":  "まちがい 5"
                            }
                        ]
    },
    {
        "id":  "prototype_01",
        "level":  "special",
        "title":  "もりの すべりだい 1",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🌳",
        "stampName":  "すべりだい 1",
        "origImage":  "assets/zip/prototype_01_orig.jpg",
        "diffImage":  "assets/zip/prototype_01_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  17.8,
                                "y":  19.2,
                                "rx":  11.8,
                                "ry":  9.2,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  84.2,
                                "y":  90.8,
                                "rx":  15.2,
                                "ry":  8.8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  25,
                                "y":  90,
                                "rx":  8,
                                "ry":  9.5,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  50,
                                "y":  7.8,
                                "rx":  8,
                                "ry":  7.8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  44.8,
                                "y":  69.8,
                                "rx":  6.2,
                                "ry":  6.8,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  39.8,
                                "y":  35,
                                "rx":  5.2,
                                "ry":  5.5,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  75.5,
                                "y":  45.8,
                                "rx":  5.5,
                                "ry":  4.8,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "prototype_02",
        "level":  "special",
        "title":  "もりの すべりだい 2",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🐿️",
        "stampName":  "すべりだい 2",
        "origImage":  "assets/zip/prototype_02_orig.jpg",
        "diffImage":  "assets/zip/prototype_02_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  86,
                                "y":  88.5,
                                "rx":  13,
                                "ry":  10.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  19.5,
                                "y":  19.5,
                                "rx":  12,
                                "ry":  12,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  18.8,
                                "y":  72.2,
                                "rx":  12.2,
                                "ry":  11.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  38.2,
                                "y":  90.5,
                                "rx":  7.8,
                                "ry":  9,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  58.5,
                                "y":  8.2,
                                "rx":  8,
                                "ry":  8.2,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  84,
                                "y":  10.5,
                                "rx":  5.5,
                                "ry":  6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  51.2,
                                "y":  70.5,
                                "rx":  5.8,
                                "ry":  5.5,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  48.2,
                                "y":  32.2,
                                "rx":  4.8,
                                "ry":  5.2,
                                "label":  "まちがい 8"
                            },
                            {
                                "id":  "d9",
                                "x":  79,
                                "y":  49.8,
                                "rx":  5.5,
                                "ry":  6.2,
                                "label":  "まちがい 9"
                            },
                            {
                                "id":  "d10",
                                "x":  83.8,
                                "y":  25.8,
                                "rx":  5.2,
                                "ry":  4.8,
                                "label":  "まちがい 10"
                            }
                        ]
    }
];
