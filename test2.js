//ほぼおまじない
const express = require('express');
const app = express();

const multer = require('multer');

const upload = multer({dest : 'uploads/'});

const interest = [
{
name : "Kaeru",
score : 100,
},

{
name : "Usagi",
score : 30,
},

] 

//uploadされたファイルの情報がreq.filesに入る
app.post ("/upload", upload.single("timelespicture"),function(req, res){
    console.log(req.files);
    res.send("ok!!");
})

app.get('/img', function(req, res){
//   res.json(interest);
  res.send(JSON.stringify(interest));
  console.log(interest);
})

const server = app.listen(3000, function () {
  console.log("listening at port %s", server.address().port);
});