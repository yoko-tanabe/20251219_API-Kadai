//Import thr Google Cloud Vision client library
//https://www.rstone-jp.com/column/143933/
//モジュールの読み込み
const vision = require('@google-cloud/vision');
const fs = require('fs');
const path = require('path');

const directoryToWatch = './img'

fs.watch(directoryToWatch, {recursive: true}, function(eventType, filename){
console.log(`イベント: ${eventType},ファイル: ${filename}`);
// ここにファイル/フォルダ変更時の処理（例: サーバー再起動、ビルド実行など）を記述
if(filename){
  console.log(`ファイル ${filename}が変更されました！`);
  detectFaces(filename);
}
});

console.log(`ディレクトリ ${directoryToWatch} の変更を監視中...`);

//Create a client
//https://www.yukendev.com/blogs/oreteki-javascript-new
//多分new演算子を使ってコンストラクタ関数を実行している
const client = new vision.ImageAnnotatorClient({
keyFilename : 'my-project-cloud-vision-test-1-04a1ce451694.json', //Replace with the path to yur service accout key
}
);

async function detectFaces(filename_process) {
  /**
   * TODO(developer): Uncomment the following line before running the sample.
   */
  // let fileName = 'img/timelesz1.jpg';
  let fileName = `img/${filename_process}`;

  const [result] = await client.faceDetection(fileName);
  const faces = result.faceAnnotations;
  console.log('Faces:');

  //配列の要素ひとつづつ取り出せる
  //https://www.bold.ne.jp/engineer-club/javascript-foreach
  //なんでindex, arrayとかの指定でできるのかな
 const ppl= faces.length;
 console.log ("Number of Faces:" + ppl);

  // faces.forEach(function (face, i) {
  //   console.log(`  Face #${i + 1}:`);
  //   console.log(`    Joy: ${face.joyLikelihood}`);
  //   console.log(`    Anger: ${face.angerLikelihood}`);
  //   console.log(`    Sorrow: ${face.sorrowLikelihood}`);
  //   console.log(`    Surprise: ${face.surpriseLikelihood}`);
  // });
}
// detectFaces();