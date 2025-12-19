//Import thr Google Cloud Vision client library
//https://www.rstone-jp.com/column/143933/
//モジュールの読み込み
const vision = require('@google-cloud/vision');

//Create a client
//https://www.yukendev.com/blogs/oreteki-javascript-new
//多分new演算子を使ってコンストラクタ関数を実行している
const client = new vision.ImageAnnotatorClient({
keyFilename : 'my-project-cloud-vision-test-1-04a1ce451694.json', //Replace with the path to yur service accout key
}
);

async function detectFaces() {
  /**
   * TODO(developer): Uncomment the following line before running the sample.
   */
  let fileName = 'img/timelesz1.jpg';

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
detectFaces();