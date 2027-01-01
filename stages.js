// 全66ステージのデータ定義（4つの画風・editor.html で追加可能）
const STAGES = [
    {
        "id":  "stage1",
        "level":  "easy",
        "style":  "flat",
        "title":  "いぬの ピクニック",
        "subtitle":  "どこが ちがうかな？",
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
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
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
                                "id":  "crab",
                                "x":  70,
                                "y":  88.5,
                                "rx":  11,
                                "ry":  9,
                                "label":  "カニの いろ（あか → オレンジ）"
                            },
                            {
                                "id":  "star_right",
                                "x":  50.3,
                                "y":  88.3,
                                "rx":  5.5,
                                "ry":  5,
                                "label":  "ヒトデの いろ（オレンジ → きいろ）"
                            },
                            {
                                "id":  "star_left",
                                "x":  39,
                                "y":  94.5,
                                "rx":  5.5,
                                "ry":  5,
                                "label":  "ヒトデの いろ（きいろ → オレンジ）"
                            },
                            {
                                "id":  "shell",
                                "x":  54,
                                "y":  94.5,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "むらさきの かいがら"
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
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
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
        "id":  "prototype_01",
        "level":  "easy",
        "style":  "flat",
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
        "level":  "easy",
        "style":  "flat",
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
    },
    {
        "id":  "stage_11",
        "level":  "normal",
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
        "title":  "ゆきやまの スキー",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "⛷️",
        "stampName":  "スキー くま",
        "origImage":  "assets/zip/stage_15_orig.jpg",
        "diffImage":  "assets/zip/stage_15_diff.jpg",
        "differences":  [
                            {
                                "id":  "snowboard",
                                "x":  74.5,
                                "y":  63.5,
                                "rx":  10,
                                "ry":  6.5,
                                "label":  "スノーボードと くつの いろ"
                            },
                            {
                                "id":  "robin",
                                "x":  94.5,
                                "y":  65.5,
                                "rx":  5.5,
                                "ry":  5,
                                "label":  "きに とまった ことり"
                            },
                            {
                                "id":  "penguin",
                                "x":  58,
                                "y":  74,
                                "rx":  9,
                                "ry":  7,
                                "label":  "ペンギンの ぼうし"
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
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
        "title":  "まちの パンやさん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🥖",
        "stampName":  "まちの パンや",
        "origImage":  "assets/zip/stage_20_orig.jpg",
        "diffImage":  "assets/zip/stage_20_diff.jpg",
        "differences":  [
                            {
                                "id":  "awning",
                                "x":  34,
                                "y":  10,
                                "rx":  33,
                                "ry":  9.5,
                                "label":  "パンやさんの やねの いろ（ピンク → きいろ）"
                            },
                            {
                                "id":  "sign",
                                "x":  11,
                                "y":  29.5,
                                "rx":  7.5,
                                "ry":  7,
                                "label":  "かんばんの パン"
                            },
                            {
                                "id":  "awning_far",
                                "x":  90.5,
                                "y":  20.5,
                                "rx":  9.5,
                                "ry":  5,
                                "label":  "おくの おみせの やねの いろ"
                            },
                            {
                                "id":  "customer",
                                "x":  87,
                                "y":  36.5,
                                "rx":  6,
                                "ry":  9,
                                "label":  "おくの おきゃくさん（ぶた → ねこ）"
                            },
                            {
                                "id":  "cupcake",
                                "x":  62.5,
                                "y":  41.5,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "カップケーキの いろ"
                            },
                            {
                                "id":  "counter",
                                "x":  73.5,
                                "y":  46.5,
                                "rx":  8,
                                "ry":  4.6,
                                "label":  "カウンターの うえの パン"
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
        "style":  "flat",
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
        "style":  "flat",
        "title":  "スーパーで おかいもの",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🛒",
        "stampName":  "おかいもの",
        "origImage":  "assets/zip/stage_22_orig.jpg",
        "diffImage":  "assets/zip/stage_22_diff.jpg",
        "differences":  [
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
        "style":  "flat",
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
        "style":  "flat",
        "title":  "たのしい なつまつり",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🏮",
        "stampName":  "なつまつり",
        "origImage":  "assets/zip/stage_24_orig.jpg",
        "diffImage":  "assets/zip/stage_24_diff.jpg",
        "differences":  [
                            {
                                "id":  "yukata",
                                "x":  38,
                                "y":  69,
                                "rx":  8.5,
                                "ry":  9.5,
                                "label":  "うさぎの ゆかたの いろ"
                            },
                            {
                                "id":  "fan",
                                "x":  62,
                                "y":  60,
                                "rx":  5.5,
                                "ry":  7,
                                "label":  "うちわの いろ（あか → あお）"
                            },
                            {
                                "id":  "mask",
                                "x":  69,
                                "y":  72.5,
                                "rx":  5.5,
                                "ry":  5.5,
                                "label":  "おめんの かお"
                            },
                            {
                                "id":  "dog",
                                "x":  62.3,
                                "y":  46.5,
                                "rx":  4.8,
                                "ry":  4.8,
                                "label":  "いぬの しっぽと あし"
                            },
                            {
                                "id":  "banana",
                                "x":  76.5,
                                "y":  80,
                                "rx":  4.8,
                                "ry":  7,
                                "label":  "チョコバナナ"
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
                                "id":  "goldfish",
                                "x":  27.5,
                                "y":  89.5,
                                "rx":  8.5,
                                "ry":  6.5,
                                "label":  "きんぎょの いろ（あか → くろ）"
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
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
        "title":  "サファリ パーク",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🦒",
        "stampName":  "サファリ",
        "origImage":  "assets/zip/stage_27_orig.jpg",
        "diffImage":  "assets/zip/stage_27_diff.jpg",
        "differences":  [
                            {
                                "id":  "elephant",
                                "x":  50.5,
                                "y":  75,
                                "rx":  7.5,
                                "ry":  7,
                                "label":  "ぞうの はなの さき（みず → おはな）"
                            },
                            {
                                "id":  "berry_left",
                                "x":  4.5,
                                "y":  85,
                                "rx":  4.8,
                                "ry":  7,
                                "label":  "ひだりの ピンクの み"
                            },
                            {
                                "id":  "berry_right",
                                "x":  14.8,
                                "y":  94,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "くさむらの ピンクの み"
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
        "style":  "flat",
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
        "style":  "flat",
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
        "style":  "flat",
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
        "id":  "watercolor_sample",
        "level":  "normal",
        "style":  "watercolor",
        "title":  "もりの パンやさん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🥖",
        "stampName":  "もりの パンや",
        "origImage":  "assets/styles3/watercolor_sample_orig.jpg",
        "diffImage":  "assets/styles3/watercolor_sample_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  31.8,
                                "y":  66.8,
                                "rx":  8.2,
                                "ry":  5.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  86.4,
                                "y":  5.9,
                                "rx":  8.6,
                                "ry":  5.9,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  31.6,
                                "y":  55.2,
                                "rx":  6.6,
                                "ry":  5.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  59.5,
                                "y":  48.4,
                                "rx":  8.6,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  72.3,
                                "y":  70.7,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  75,
                                "y":  85.2,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            }
                        ]
    },
    {
        "id":  "watercolor_01",
        "level":  "normal",
        "style":  "watercolor",
        "title":  "あきの おんがくかい",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🎻",
        "stampName":  "あきの バイオリン",
        "origImage":  "assets/styles3/watercolor_01_orig.jpg",
        "diffImage":  "assets/styles3/watercolor_01_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  86.6,
                                "y":  28.9,
                                "rx":  5.7,
                                "ry":  8,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  23.2,
                                "y":  83.4,
                                "rx":  6.8,
                                "ry":  4.6,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  93.2,
                                "y":  70.9,
                                "rx":  6.4,
                                "ry":  4.6,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  79.1,
                                "y":  57,
                                "rx":  6.4,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  50.5,
                                "y":  8.6,
                                "rx":  5.9,
                                "ry":  4.6,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  43.6,
                                "y":  39.5,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  28.9,
                                "y":  49.1,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  25,
                                "y":  21.1,
                                "rx":  6.4,
                                "ry":  4.6,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "watercolor_02",
        "level":  "normal",
        "style":  "watercolor",
        "title":  "はちみつ やさん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🍯",
        "stampName":  "はちみつ くま",
        "origImage":  "assets/styles3/watercolor_02_orig.jpg",
        "diffImage":  "assets/styles3/watercolor_02_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  17,
                                "y":  75.2,
                                "rx":  7,
                                "ry":  4.6,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  80.2,
                                "y":  30.7,
                                "rx":  5.7,
                                "ry":  5.7,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  17.7,
                                "y":  42.7,
                                "rx":  5,
                                "ry":  4.6,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  50.7,
                                "y":  22.7,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  36.4,
                                "y":  81.6,
                                "rx":  7.7,
                                "ry":  4.6,
                                "label":  "まちがい 5"
                            }
                        ]
    },
    {
        "id":  "watercolor_03",
        "level":  "normal",
        "style":  "watercolor",
        "title":  "ほしぞら キャンプ",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🌠",
        "stampName":  "ほしぞら キャンプ",
        "origImage":  "assets/styles3/watercolor_03_orig.jpg",
        "diffImage":  "assets/styles3/watercolor_03_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  15,
                                "y":  93.9,
                                "rx":  9.5,
                                "ry":  5.7,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  59.3,
                                "y":  69.8,
                                "rx":  5.7,
                                "ry":  7.5,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  67.7,
                                "y":  90,
                                "rx":  5,
                                "ry":  6.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  16.8,
                                "y":  68.4,
                                "rx":  6.4,
                                "ry":  7.5,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  58.2,
                                "y":  50.5,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  89.5,
                                "y":  55.7,
                                "rx":  4.6,
                                "ry":  5.2,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  22.7,
                                "y":  28.6,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  71.8,
                                "y":  10.9,
                                "rx":  5,
                                "ry":  4.6,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "watercolor_04",
        "level":  "normal",
        "style":  "watercolor",
        "title":  "きの うえの としょかん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "📖",
        "stampName":  "きの としょかん",
        "origImage":  "assets/styles3/watercolor_04_orig.jpg",
        "diffImage":  "assets/styles3/watercolor_04_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  90.9,
                                "y":  63.6,
                                "rx":  8.6,
                                "ry":  6.8,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  36.4,
                                "y":  68.2,
                                "rx":  6.8,
                                "ry":  5.5,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  81.1,
                                "y":  30.9,
                                "rx":  5.2,
                                "ry":  4.6,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  39.3,
                                "y":  10.5,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  19.1,
                                "y":  13.9,
                                "rx":  5.5,
                                "ry":  4.6,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  72,
                                "y":  82.3,
                                "rx":  11.1,
                                "ry":  9.1,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  18.9,
                                "y":  43.9,
                                "rx":  6.6,
                                "ry":  7.5,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  44.1,
                                "y":  27.3,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "watercolor_05",
        "level":  "normal",
        "style":  "watercolor",
        "title":  "ゆきの クリスマス",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "⛄",
        "stampName":  "ゆきの まち",
        "origImage":  "assets/styles3/watercolor_05_orig.jpg",
        "diffImage":  "assets/styles3/watercolor_05_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  11.4,
                                "y":  86.6,
                                "rx":  8.2,
                                "ry":  7.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  16.1,
                                "y":  20,
                                "rx":  6.1,
                                "ry":  6.4,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  57.7,
                                "y":  79.3,
                                "rx":  5.5,
                                "ry":  5.7,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  78.9,
                                "y":  66.6,
                                "rx":  5.7,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  32,
                                "y":  68.6,
                                "rx":  4.6,
                                "ry":  5.5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  85,
                                "y":  44.8,
                                "rx":  5,
                                "ry":  4.8,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  39.8,
                                "y":  88.4,
                                "rx":  5.2,
                                "ry":  5.2,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "watercolor_hard_01",
        "level":  "hard",
        "style":  "watercolor",
        "title":  "こうちゃの おみせ",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "☕",
        "stampName":  "ティータイム",
        "origImage":  "assets/styles3/watercolor_hard_01_orig.jpg",
        "diffImage":  "assets/styles3/watercolor_hard_01_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  58.6,
                                "y":  83.9,
                                "rx":  10,
                                "ry":  12.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  85.7,
                                "y":  88.9,
                                "rx":  13.9,
                                "ry":  9.8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  32,
                                "y":  22.5,
                                "rx":  4.6,
                                "ry":  5.7,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  15,
                                "y":  66.8,
                                "rx":  4.6,
                                "ry":  6.8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  22.5,
                                "y":  21.1,
                                "rx":  4.6,
                                "ry":  4.8,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  60,
                                "y":  63.2,
                                "rx":  5.9,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  88.2,
                                "y":  56.6,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  48.9,
                                "y":  71.1,
                                "rx":  7.5,
                                "ry":  4.6,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "watercolor_hard_02",
        "level":  "hard",
        "style":  "watercolor",
        "title":  "ガラスの おはなやさん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🌿",
        "stampName":  "ガラスの にわ",
        "origImage":  "assets/styles3/watercolor_hard_02_orig.jpg",
        "diffImage":  "assets/styles3/watercolor_hard_02_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  17.7,
                                "y":  26.8,
                                "rx":  17.7,
                                "ry":  15.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  71.1,
                                "y":  20.5,
                                "rx":  7,
                                "ry":  9.5,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  47,
                                "y":  30.7,
                                "rx":  5.2,
                                "ry":  4.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  74.8,
                                "y":  76.4,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  44.3,
                                "y":  71.1,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 5"
                            }
                        ]
    },
    {
        "id":  "watercolor_hard_03",
        "level":  "hard",
        "style":  "watercolor",
        "title":  "すいしゃの パンこうぼう",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🌾",
        "stampName":  "すいしゃ ごや",
        "origImage":  "assets/styles3/watercolor_hard_03_orig.jpg",
        "diffImage":  "assets/styles3/watercolor_hard_03_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  93,
                                "y":  22.7,
                                "rx":  6.6,
                                "ry":  8.6,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  7,
                                "y":  91.4,
                                "rx":  7,
                                "ry":  8.2,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  90.2,
                                "y":  45.9,
                                "rx":  9.3,
                                "ry":  10,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  49.3,
                                "y":  87.5,
                                "rx":  8,
                                "ry":  5.7,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  53.6,
                                "y":  23.4,
                                "rx":  8.5,
                                "ry":  5.2,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  53,
                                "y":  35.2,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  28.2,
                                "y":  59.5,
                                "rx":  4.6,
                                "ry":  6.4,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "watercolor_hard_04",
        "level":  "hard",
        "style":  "watercolor",
        "title":  "ほしを みる へや",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🔭",
        "stampName":  "てんもんだい",
        "origImage":  "assets/styles3/watercolor_hard_04_orig.jpg",
        "diffImage":  "assets/styles3/watercolor_hard_04_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  39.3,
                                "y":  28.4,
                                "rx":  6.6,
                                "ry":  8,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  20.9,
                                "y":  26.6,
                                "rx":  4.6,
                                "ry":  5.2,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  55,
                                "y":  28,
                                "rx":  4.6,
                                "ry":  5.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  9.8,
                                "y":  57,
                                "rx":  6.6,
                                "ry":  7,
                                "label":  "まちがい 4"
                            }
                        ]
    },
    {
        "id":  "watercolor_hard_05",
        "level":  "hard",
        "style":  "watercolor",
        "title":  "ぶどう ばたけ",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🍇",
        "stampName":  "ぶどう がり",
        "origImage":  "assets/styles3/watercolor_hard_05_orig.jpg",
        "diffImage":  "assets/styles3/watercolor_hard_05_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  46.1,
                                "y":  65.9,
                                "rx":  4.6,
                                "ry":  5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  60.2,
                                "y":  72.5,
                                "rx":  4.6,
                                "ry":  4.8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  10.5,
                                "y":  29.5,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  50.5,
                                "y":  76.1,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  43.2,
                                "y":  43.2,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 5"
                            }
                        ]
    },
    {
        "id":  "clay_sample",
        "level":  "normal",
        "style":  "clay",
        "title":  "うみの なかの カフェ",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🐙",
        "stampName":  "うみの カフェ",
        "origImage":  "assets/styles3/clay_sample_orig.jpg",
        "diffImage":  "assets/styles3/clay_sample_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  15,
                                "y":  19.1,
                                "rx":  12.3,
                                "ry":  9.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  49.5,
                                "y":  58.9,
                                "rx":  11.8,
                                "ry":  9.8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  45.2,
                                "y":  24.5,
                                "rx":  8.4,
                                "ry":  6.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  80.2,
                                "y":  60.7,
                                "rx":  12.5,
                                "ry":  6.1,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  80.9,
                                "y":  87.3,
                                "rx":  5.9,
                                "ry":  9.1,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  93.4,
                                "y":  21.4,
                                "rx":  4.6,
                                "ry":  5.9,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  85.2,
                                "y":  36.6,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "clay_01",
        "level":  "normal",
        "style":  "clay",
        "title":  "つきの うえの ぼうけん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🌙",
        "stampName":  "つきの くま",
        "origImage":  "assets/styles3/clay_01_orig.jpg",
        "diffImage":  "assets/styles3/clay_01_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  20.5,
                                "y":  16.1,
                                "rx":  10.9,
                                "ry":  10.2,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  7.7,
                                "y":  65.7,
                                "rx":  5.5,
                                "ry":  4.8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  53.2,
                                "y":  58.9,
                                "rx":  5.5,
                                "ry":  8.4,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  25,
                                "y":  38.9,
                                "rx":  5.5,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  57.5,
                                "y":  82.5,
                                "rx":  4.6,
                                "ry":  5.2,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  15.9,
                                "y":  43.4,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  65.7,
                                "y":  56.6,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "clay_02",
        "level":  "normal",
        "style":  "clay",
        "title":  "おかしの いえ",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🎂",
        "stampName":  "おかしの いえ",
        "origImage":  "assets/styles3/clay_02_orig.jpg",
        "diffImage":  "assets/styles3/clay_02_diff.jpg",
        "differences":  [
                            {
                                "id":  "candy",
                                "x":  13,
                                "y":  55,
                                "rx":  7.5,
                                "ry":  15,
                                "label":  "つえの キャンディの いろ（あか → みどり）"
                            },
                            {
                                "id":  "apron",
                                "x":  26.5,
                                "y":  70.5,
                                "rx":  8.5,
                                "ry":  10,
                                "label":  "くまの エプロンの いろ（あお → ちゃいろ）"
                            },
                            {
                                "id":  "d2",
                                "x":  61.6,
                                "y":  91.4,
                                "rx":  8,
                                "ry":  7.3,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  41.6,
                                "y":  7.5,
                                "rx":  9.8,
                                "ry":  4.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  60,
                                "y":  6.1,
                                "rx":  7.3,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  50.7,
                                "y":  50,
                                "rx":  4.6,
                                "ry":  5.5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  70.9,
                                "y":  62.7,
                                "rx":  5.5,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  78,
                                "y":  76.6,
                                "rx":  5.7,
                                "ry":  4.8,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "clay_03",
        "level":  "normal",
        "style":  "clay",
        "title":  "サファリ ツアー",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🐘",
        "stampName":  "サファリ ぞう",
        "origImage":  "assets/styles3/clay_03_orig.jpg",
        "diffImage":  "assets/styles3/clay_03_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  36.1,
                                "y":  15,
                                "rx":  9.3,
                                "ry":  11.4,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  40,
                                "y":  74.5,
                                "rx":  6.4,
                                "ry":  8.2,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  14.1,
                                "y":  54.3,
                                "rx":  10.5,
                                "ry":  4.6,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  88.9,
                                "y":  22.7,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  61.8,
                                "y":  23.4,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  54.8,
                                "y":  75.9,
                                "rx":  4.8,
                                "ry":  6.4,
                                "label":  "まちがい 6"
                            }
                        ]
    },
    {
        "id":  "clay_04",
        "level":  "normal",
        "style":  "clay",
        "title":  "クレイの ハロウィン",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🎃",
        "stampName":  "まほう くま",
        "origImage":  "assets/styles3/clay_04_orig.jpg",
        "diffImage":  "assets/styles3/clay_04_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  56.1,
                                "y":  29.8,
                                "rx":  6.6,
                                "ry":  7,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  69.8,
                                "y":  69.1,
                                "rx":  8.9,
                                "ry":  10.9,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  17.7,
                                "y":  39.8,
                                "rx":  12.7,
                                "ry":  6.6,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  17,
                                "y":  8.2,
                                "rx":  6.6,
                                "ry":  5.9,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  89.1,
                                "y":  55.9,
                                "rx":  5,
                                "ry":  5.5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  41.4,
                                "y":  57.3,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  58,
                                "y":  76.1,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  80.7,
                                "y":  85.2,
                                "rx":  5.2,
                                "ry":  5.2,
                                "label":  "まちがい 8"
                            },
                            {
                                "id":  "d9",
                                "x":  51.6,
                                "y":  84.5,
                                "rx":  5.2,
                                "ry":  4.6,
                                "label":  "まちがい 9"
                            }
                        ]
    },
    {
        "id":  "clay_05",
        "level":  "normal",
        "style":  "clay",
        "title":  "きょうりゅう ランド",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🦕",
        "stampName":  "きょうりゅう",
        "origImage":  "assets/styles3/clay_05_orig.jpg",
        "diffImage":  "assets/styles3/clay_05_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  81.8,
                                "y":  42.3,
                                "rx":  17.7,
                                "ry":  20,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  87.3,
                                "y":  21.1,
                                "rx":  10.9,
                                "ry":  4.8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  57.5,
                                "y":  83.6,
                                "rx":  4.8,
                                "ry":  7.3,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  35.7,
                                "y":  9.1,
                                "rx":  8.9,
                                "ry":  6.4,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  20.7,
                                "y":  75,
                                "rx":  6.6,
                                "ry":  5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  18.6,
                                "y":  17.3,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  33.2,
                                "y":  68.4,
                                "rx":  4.6,
                                "ry":  4.8,
                                "label":  "まちがい 7"
                            }
                        ]
    },
    {
        "id":  "clay_hard_01",
        "level":  "hard",
        "style":  "clay",
        "title":  "ひこうじょう",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🛩️",
        "stampName":  "ひこうき くま",
        "origImage":  "assets/styles3/clay_hard_01_orig.jpg",
        "diffImage":  "assets/styles3/clay_hard_01_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  25.9,
                                "y":  91.1,
                                "rx":  7.7,
                                "ry":  4.8,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  65.5,
                                "y":  21.8,
                                "rx":  5.5,
                                "ry":  6.4,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  69.5,
                                "y":  86.6,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  39.8,
                                "y":  14.5,
                                "rx":  6.1,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  20.2,
                                "y":  83.4,
                                "rx":  5.7,
                                "ry":  4.6,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  61.6,
                                "y":  54.8,
                                "rx":  9.8,
                                "ry":  6.6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  97.3,
                                "y":  43.9,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  38,
                                "y":  77.3,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 8"
                            },
                            {
                                "id":  "d9",
                                "x":  14.5,
                                "y":  42.5,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 9"
                            }
                        ]
    },
    {
        "id":  "clay_hard_02",
        "level":  "hard",
        "style":  "clay",
        "title":  "きしゃの えき",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🚂",
        "stampName":  "えきちょう くま",
        "origImage":  "assets/styles3/clay_hard_02_orig.jpg",
        "diffImage":  "assets/styles3/clay_hard_02_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  63.4,
                                "y":  10.5,
                                "rx":  7.5,
                                "ry":  6.8,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  10.7,
                                "y":  23.9,
                                "rx":  7,
                                "ry":  7,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  87.5,
                                "y":  66.4,
                                "rx":  6.1,
                                "ry":  6.4,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  32.5,
                                "y":  71.1,
                                "rx":  8.9,
                                "ry":  4.8,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  60.5,
                                "y":  71.4,
                                "rx":  4.6,
                                "ry":  5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  38.4,
                                "y":  80.7,
                                "rx":  4.6,
                                "ry":  5.2,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  16.4,
                                "y":  83.6,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  60.2,
                                "y":  33.4,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "clay_hard_03",
        "level":  "hard",
        "style":  "clay",
        "title":  "メリーゴーランド",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🎠",
        "stampName":  "メリーゴーランド",
        "origImage":  "assets/styles3/clay_hard_03_orig.jpg",
        "diffImage":  "assets/styles3/clay_hard_03_diff.jpg",
        "differences":  [
                            {
                                "id":  "carousel",
                                "x":  61.5,
                                "y":  45,
                                "rx":  18,
                                "ry":  15,
                                "label":  "メリーゴーランドの いろ（あか → あお）"
                            },
                            {
                                "id":  "balloon",
                                "x":  55.5,
                                "y":  68.5,
                                "rx":  8,
                                "ry":  8,
                                "label":  "ふうせんの ならび"
                            },
                            {
                                "id":  "garland",
                                "x":  52,
                                "y":  16,
                                "rx":  6.5,
                                "ry":  4.8,
                                "label":  "はたの いろの ならび"
                            },
                            {
                                "id":  "gondola",
                                "x":  38,
                                "y":  26,
                                "rx":  5,
                                "ry":  5.5,
                                "label":  "かんらんしゃの ゴンドラの いろ"
                            },
                            {
                                "id":  "price",
                                "x":  42,
                                "y":  66.5,
                                "rx":  4.6,
                                "ry":  6,
                                "label":  "かんばんの すうじ"
                            },
                            {
                                "id":  "d2",
                                "x":  10.7,
                                "y":  15,
                                "rx":  6.1,
                                "ry":  6.4,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  6.6,
                                "y":  48.2,
                                "rx":  6.6,
                                "ry":  5.9,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  33.6,
                                "y":  14.1,
                                "rx":  5.5,
                                "ry":  5.9,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  6.4,
                                "y":  64.1,
                                "rx":  5.9,
                                "ry":  5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  90,
                                "y":  6.4,
                                "rx":  5,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  23,
                                "y":  43.9,
                                "rx":  4.8,
                                "ry":  4.6,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  6.1,
                                "y":  28.9,
                                "rx":  5.7,
                                "ry":  5.7,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "clay_hard_04",
        "level":  "hard",
        "style":  "clay",
        "title":  "うみの たからさがし",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "💎",
        "stampName":  "たからばこ",
        "origImage":  "assets/styles3/clay_hard_04_orig.jpg",
        "diffImage":  "assets/styles3/clay_hard_04_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  38,
                                "y":  77.7,
                                "rx":  14.8,
                                "ry":  13.2,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  84.3,
                                "y":  74.5,
                                "rx":  4.8,
                                "ry":  5,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  65,
                                "y":  90.5,
                                "rx":  5.9,
                                "ry":  6.4,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  88.2,
                                "y":  22.5,
                                "rx":  7.3,
                                "ry":  7.5,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  55.5,
                                "y":  20.7,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 5"
                            }
                        ]
    },
    {
        "id":  "clay_hard_05",
        "level":  "hard",
        "style":  "clay",
        "title":  "まきばの ぼくじょう",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🐄",
        "stampName":  "ぼくじょう",
        "origImage":  "assets/styles3/clay_hard_05_orig.jpg",
        "diffImage":  "assets/styles3/clay_hard_05_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  56.4,
                                "y":  29.5,
                                "rx":  12.3,
                                "ry":  4.6,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  86.8,
                                "y":  70,
                                "rx":  5,
                                "ry":  9.1,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  90.9,
                                "y":  44.3,
                                "rx":  6.8,
                                "ry":  4.6,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  62.7,
                                "y":  87,
                                "rx":  5.5,
                                "ry":  6.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  65.5,
                                "y":  50.9,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 5"
                            }
                        ]
    },
    {
        "id":  "pixel_sample",
        "level":  "normal",
        "style":  "pixel",
        "title":  "ぼうけんの まち",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🛡️",
        "stampName":  "ゆうしゃ いぬ",
        "origImage":  "assets/styles3/pixel_sample_orig.jpg",
        "diffImage":  "assets/styles3/pixel_sample_diff.jpg",
        "differences":  [
                            {
                                "id":  "awning_left",
                                "x":  19,
                                "y":  32.5,
                                "rx":  19.5,
                                "ry":  7,
                                "label":  "ひだりの やねの いろ（あか → あお）"
                            },
                            {
                                "id":  "awning_mid",
                                "x":  45,
                                "y":  36,
                                "rx":  7.5,
                                "ry":  4.8,
                                "label":  "おくの やねの いろ"
                            },
                            {
                                "id":  "awning_right",
                                "x":  85,
                                "y":  33.5,
                                "rx":  15.5,
                                "ry":  7.5,
                                "label":  "みぎの やねの いろ（あか → きいろ）"
                            },
                            {
                                "id":  "fountain",
                                "x":  65,
                                "y":  36,
                                "rx":  4.8,
                                "ry":  5,
                                "label":  "ふんすいの みず"
                            },
                            {
                                "id":  "d3",
                                "x":  89.5,
                                "y":  66.1,
                                "rx":  8.2,
                                "ry":  5.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  56.4,
                                "y":  64.5,
                                "rx":  9.1,
                                "ry":  9.1,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  46.6,
                                "y":  8.4,
                                "rx":  5.7,
                                "ry":  4.8,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  12.7,
                                "y":  47,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  18.2,
                                "y":  58.9,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  36.4,
                                "y":  82.7,
                                "rx":  4.6,
                                "ry":  5,
                                "label":  "まちがい 8"
                            },
                            {
                                "id":  "d9",
                                "x":  69.5,
                                "y":  83,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 9"
                            }
                        ]
    },
    {
        "id":  "pixel_01",
        "level":  "normal",
        "style":  "pixel",
        "title":  "まほうの がっこう",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🧙",
        "stampName":  "まほう がっこう",
        "origImage":  "assets/styles3/pixel_01_orig.jpg",
        "diffImage":  "assets/styles3/pixel_01_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  81.8,
                                "y":  86.4,
                                "rx":  15,
                                "ry":  11.4,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  10.5,
                                "y":  17.3,
                                "rx":  9.5,
                                "ry":  8.6,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  30.9,
                                "y":  76.1,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  28,
                                "y":  13,
                                "rx":  8.2,
                                "ry":  8.4,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  87.7,
                                "y":  31.8,
                                "rx":  6.8,
                                "ry":  9.5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  69.5,
                                "y":  40.2,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            }
                        ]
    },
    {
        "id":  "pixel_02",
        "level":  "normal",
        "style":  "pixel",
        "title":  "かいぞくせん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🏴‍☠️",
        "stampName":  "かいぞく くま",
        "origImage":  "assets/styles3/pixel_02_orig.jpg",
        "diffImage":  "assets/styles3/pixel_02_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  11.6,
                                "y":  37.5,
                                "rx":  11.6,
                                "ry":  8.9,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  26.6,
                                "y":  58.9,
                                "rx":  8,
                                "ry":  8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  65.9,
                                "y":  30.9,
                                "rx":  10,
                                "ry":  11.8,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  15.5,
                                "y":  75.5,
                                "rx":  8.6,
                                "ry":  5.9,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  80.2,
                                "y":  79.8,
                                "rx":  8.4,
                                "ry":  5.2,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  40,
                                "y":  37,
                                "rx":  5,
                                "ry":  4.8,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  42,
                                "y":  13.6,
                                "rx":  8.9,
                                "ry":  5.9,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  43.4,
                                "y":  85.2,
                                "rx":  7,
                                "ry":  4.6,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "pixel_03",
        "level":  "normal",
        "style":  "pixel",
        "title":  "ほうせき こうざん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "💎",
        "stampName":  "ほうせき ほり",
        "origImage":  "assets/styles3/pixel_03_orig.jpg",
        "diffImage":  "assets/styles3/pixel_03_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  43.2,
                                "y":  50.5,
                                "rx":  17.7,
                                "ry":  12.3,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  56.1,
                                "y":  23,
                                "rx":  9.3,
                                "ry":  8,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  90,
                                "y":  73.6,
                                "rx":  9.1,
                                "ry":  8.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  83.9,
                                "y":  45.2,
                                "rx":  9.8,
                                "ry":  9.3,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  72.7,
                                "y":  25.2,
                                "rx":  4.6,
                                "ry":  12,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  89.8,
                                "y":  22.7,
                                "rx":  5.2,
                                "ry":  5.9,
                                "label":  "まちがい 6"
                            }
                        ]
    },
    {
        "id":  "pixel_04",
        "level":  "normal",
        "style":  "pixel",
        "title":  "そらとぶ ひこうせん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "⛵",
        "stampName":  "ひこうせん",
        "origImage":  "assets/styles3/pixel_04_orig.jpg",
        "diffImage":  "assets/styles3/pixel_04_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  90,
                                "y":  9.5,
                                "rx":  9.5,
                                "ry":  9.1,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  26.4,
                                "y":  75,
                                "rx":  9.1,
                                "ry":  8.2,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  86.1,
                                "y":  86.6,
                                "rx":  8,
                                "ry":  8.9,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  70,
                                "y":  23.2,
                                "rx":  11.4,
                                "ry":  7.7,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  50.2,
                                "y":  77.3,
                                "rx":  5.7,
                                "ry":  5.5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  75,
                                "y":  68,
                                "rx":  7.7,
                                "ry":  4.8,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  16.8,
                                "y":  25,
                                "rx":  6.8,
                                "ry":  7.3,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  38,
                                "y":  36.4,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "pixel_05",
        "level":  "normal",
        "style":  "pixel",
        "title":  "わふうの おにわ",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🏯",
        "stampName":  "おにわ おちゃ",
        "origImage":  "assets/styles3/pixel_05_orig.jpg",
        "diffImage":  "assets/styles3/pixel_05_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  38.4,
                                "y":  89.8,
                                "rx":  8.9,
                                "ry":  9.8,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  35.2,
                                "y":  24.8,
                                "rx":  5.2,
                                "ry":  6.1,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  64.3,
                                "y":  11.8,
                                "rx":  4.6,
                                "ry":  7.3,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  59.5,
                                "y":  94.1,
                                "rx":  5.9,
                                "ry":  5.5,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  27.7,
                                "y":  75.5,
                                "rx":  5.9,
                                "ry":  4.6,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  82.3,
                                "y":  90.9,
                                "rx":  8.2,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  92,
                                "y":  48.6,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  24.8,
                                "y":  51.4,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "pixel_hard_01",
        "level":  "hard",
        "style":  "pixel",
        "title":  "おしろの としょかん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🦉",
        "stampName":  "おしろ としょかん",
        "origImage":  "assets/styles3/pixel_hard_01_orig.jpg",
        "diffImage":  "assets/styles3/pixel_hard_01_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  34.5,
                                "y":  68.6,
                                "rx":  4.6,
                                "ry":  5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  91.1,
                                "y":  30,
                                "rx":  6.6,
                                "ry":  4.6,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  86.6,
                                "y":  89.1,
                                "rx":  6.6,
                                "ry":  6.4,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  83,
                                "y":  67.5,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  81.8,
                                "y":  18.6,
                                "rx":  4.6,
                                "ry":  5.5,
                                "label":  "まちがい 5"
                            }
                        ]
    },
    {
        "id":  "pixel_hard_02",
        "level":  "hard",
        "style":  "pixel",
        "title":  "そらの みなと",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🎈",
        "stampName":  "ひこうせん みなと",
        "origImage":  "assets/styles3/pixel_hard_02_orig.jpg",
        "diffImage":  "assets/styles3/pixel_hard_02_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  88.6,
                                "y":  74.8,
                                "rx":  10.9,
                                "ry":  7.5,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  33.4,
                                "y":  44.1,
                                "rx":  6.1,
                                "ry":  5.5,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  71.6,
                                "y":  85,
                                "rx":  5.7,
                                "ry":  7.3,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  84.5,
                                "y":  87.7,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  71.8,
                                "y":  44.3,
                                "rx":  5.9,
                                "ry":  5.7,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  5.7,
                                "y":  74.5,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  61.6,
                                "y":  44.1,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  3.4,
                                "y":  84.1,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 8"
                            }
                        ]
    },
    {
        "id":  "pixel_hard_03",
        "level":  "hard",
        "style":  "pixel",
        "title":  "うみべの みなとまち",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "⚓",
        "stampName":  "みなとまち",
        "origImage":  "assets/styles3/pixel_hard_03_orig.jpg",
        "diffImage":  "assets/styles3/pixel_hard_03_diff.jpg",
        "differences":  [
                            {
                                "id":  "stall_awning",
                                "x":  87,
                                "y":  59,
                                "rx":  14,
                                "ry":  9,
                                "label":  "おみせの やねの いろ（あか → あお）"
                            },
                            {
                                "id":  "cat",
                                "x":  89.5,
                                "y":  70.5,
                                "rx":  5.5,
                                "ry":  6,
                                "label":  "ねこの いろ"
                            },
                            {
                                "id":  "goods",
                                "x":  82,
                                "y":  81,
                                "rx":  12,
                                "ry":  9,
                                "label":  "おみせの しなもの（カニ → さかな）"
                            },
                            {
                                "id":  "basket",
                                "x":  70.5,
                                "y":  76,
                                "rx":  6,
                                "ry":  6.5,
                                "label":  "かごの なか（ロープ → カニ）"
                            },
                            {
                                "id":  "d2",
                                "x":  90.5,
                                "y":  17.5,
                                "rx":  7.7,
                                "ry":  6.1,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "inn_sign",
                                "x":  39,
                                "y":  31,
                                "rx":  6,
                                "ry":  6,
                                "label":  "かんばんの え（いかり → ふね）"
                            },
                            {
                                "id":  "d4",
                                "x":  59.3,
                                "y":  34.8,
                                "rx":  5.7,
                                "ry":  4.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  88.2,
                                "y":  5,
                                "rx":  4.6,
                                "ry":  5,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  28.6,
                                "y":  45.5,
                                "rx":  5.5,
                                "ry":  5.5,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  14.8,
                                "y":  55,
                                "rx":  4.6,
                                "ry":  6.4,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  42.5,
                                "y":  43.9,
                                "rx":  4.8,
                                "ry":  7,
                                "label":  "まちがい 8"
                            },
                            {
                                "id":  "d9",
                                "x":  61.8,
                                "y":  91.6,
                                "rx":  8.6,
                                "ry":  4.8,
                                "label":  "まちがい 9"
                            }
                        ]
    },
    {
        "id":  "pixel_hard_04",
        "level":  "hard",
        "style":  "pixel",
        "title":  "かじやさん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🔨",
        "stampName":  "かじや くま",
        "origImage":  "assets/styles3/pixel_hard_04_orig.jpg",
        "diffImage":  "assets/styles3/pixel_hard_04_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  31.6,
                                "y":  27.3,
                                "rx":  8,
                                "ry":  13.6,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  90.7,
                                "y":  46.6,
                                "rx":  5.2,
                                "ry":  12,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  25,
                                "y":  59.3,
                                "rx":  7.3,
                                "ry":  5.2,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  59.1,
                                "y":  89.5,
                                "rx":  5,
                                "ry":  6.4,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  30.5,
                                "y":  88,
                                "rx":  5.5,
                                "ry":  6.1,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  68,
                                "y":  26.1,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            }
                        ]
    },
    {
        "id":  "pixel_hard_05",
        "level":  "hard",
        "style":  "pixel",
        "title":  "まほうの くすりやさん",
        "subtitle":  "どこが ちがうかな？",
        "stampEmoji":  "🧪",
        "stampName":  "まほう びん",
        "origImage":  "assets/styles3/pixel_hard_05_orig.jpg",
        "diffImage":  "assets/styles3/pixel_hard_05_diff.jpg",
        "differences":  [
                            {
                                "id":  "d1",
                                "x":  55.5,
                                "y":  60.2,
                                "rx":  6.4,
                                "ry":  8,
                                "label":  "まちがい 1"
                            },
                            {
                                "id":  "d2",
                                "x":  50,
                                "y":  36.4,
                                "rx":  5.5,
                                "ry":  7.7,
                                "label":  "まちがい 2"
                            },
                            {
                                "id":  "d3",
                                "x":  87.3,
                                "y":  29.5,
                                "rx":  11.4,
                                "ry":  7.7,
                                "label":  "まちがい 3"
                            },
                            {
                                "id":  "d4",
                                "x":  73.2,
                                "y":  17.5,
                                "rx":  4.6,
                                "ry":  6.6,
                                "label":  "まちがい 4"
                            },
                            {
                                "id":  "d5",
                                "x":  60.2,
                                "y":  92.3,
                                "rx":  5.2,
                                "ry":  4.6,
                                "label":  "まちがい 5"
                            },
                            {
                                "id":  "d6",
                                "x":  13.2,
                                "y":  68,
                                "rx":  4.6,
                                "ry":  4.6,
                                "label":  "まちがい 6"
                            },
                            {
                                "id":  "d7",
                                "x":  34.5,
                                "y":  41.1,
                                "rx":  5.9,
                                "ry":  7,
                                "label":  "まちがい 7"
                            },
                            {
                                "id":  "d8",
                                "x":  86.6,
                                "y":  44.8,
                                "rx":  5.2,
                                "ry":  4.8,
                                "label":  "まちがい 8"
                            }
                        ]
    }
];
