var express = require('express');
var app = express();
var multer = require("multer");

//https://qiita.com/yhornisse/items/cce5a8e99fece759d777

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, '/Users/yokotanabe/Desktop/google-cloud-vision-api/img')
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname)
  }
})

////const upload = multer({ dest: 'public/uploads/' })
// const upload = multer({ storage: storage })


// app.post('/file_upload', multer({dest: '/tmp/samplefup/'}).single('file'), function (req, res) {
    // app.post('/file_upload', multer({dest: '/Users/yokotanabe/Desktop/google-cloud-vision-api/'}).single('file'), function (req, res) {
    // multerが/tmp/samplefup/配下にファイルを作成
    app.post('/file_upload', multer({storage: storage}).single('file'), function (req, res) {
    // req.file.pathでmulterが作成したファイルのパスを取得可能
    //https://reffect.co.jp/node-js/express-js-file-upload
    //よくわからないけど上記でできた
    console.log(req.file.path, req.file.originalname);
    res.end("upload!");
});

var server = app.listen(58080, function() {
    console.log("listening at port %s", server.address().port);
});