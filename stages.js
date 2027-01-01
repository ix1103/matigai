// 各ステージのデータ定義
// 新しいステージを追加するときは、editor.html で作ったオブジェクトをこの配列に追加してください。
// x, y, rx, ry は画像全体に対するパーセント（0〜100）
const STAGES = [
  {
    id: "stage1",
    title: "いぬの ピクニック",
    subtitle: "もりの こうえんで たのしい ピクニック！",
    stampEmoji: "🐶",
    stampName: "ピクニック いぬ",
    stampColor: "#ff8a80",
    origImage: "assets/stage1_orig.jpg",
    diffImage: "assets/stage1_diff.jpg",
    differences: [
      {
        id: "beret",
        x: 34.4,
        y: 34.2,
        rx: 9.5,
        ry: 6.5,
        label: "ベレーぼうの いろ（あか → きいろ）"
      },
      {
        id: "hat_ribbon",
        x: 70.9,
        y: 34.0,
        rx: 9.5,
        ry: 5.5,
        label: "むぎわらぼうしの リボン（あか → みずいろ）"
      },
      {
        id: "mole_flower",
        x: 11.5,
        y: 41.2,
        rx: 5.5,
        ry: 5.5,
        label: "モグラの あたまの おはな"
      },
      {
        id: "apple",
        x: 41.6,
        y: 65.6,
        rx: 5.5,
        ry: 5.5,
        label: "りんごの いろ（あか → みどり）"
      },
      {
        id: "bottle",
        x: 55.3,
        y: 55.7,
        rx: 5.0,
        ry: 7.0,
        label: "みずいろの ペットボトル"
      },
      {
        id: "drink_donut",
        x: 25.8,
        y: 77.7,
        rx: 7.0,
        ry: 7.0,
        label: "てに もっている もの（ジュース → ドーナツ）"
      },
      {
        id: "dress_pattern",
        x: 80.5,
        y: 81.5,
        rx: 9.5,
        ry: 7.5,
        label: "きいろい ワンピースの はながら"
      }
    ]
  }
];
