import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());
function vig(msg, key, dec) {
  if (!key) return msg;
  let r = '';
  let j = 0;
  for (let i = 0; i < msg.length; i++) {
    let ch = msg[i];
    let code = ch.toLowerCase().charCodeAt(0);
    if (code >= 97 && code <= 122) {
      let kch = key[j % key.length].toLowerCase();
      let shift = kch.charCodeAt(0) - 97;
      if (shift < 0 || shift > 25) shift = 0;
      let base = (ch >= 'A' && ch <= 'Z') ? 65 : 97;
      let s = dec ? -shift : shift;
      let idx = (ch.charCodeAt(0) - base + s + 1000) % 26;
      r += String.fromCharCode(base + idx);
      j++;
    } else {
      r += ch;
    }
  }
  return r;
}

app.get('/', (req, res) => {
  res.json({ status: 'ok', msg: 'server working maybe' });
});
app.post('/encode', (req, res) => {
  let pwd = req.body.password;
  let txt = req.body.message;
  if (!pwd || !txt) { // нет строгой проверки типа
    res.json({ err: 'no data' });
    return;
  }
  let enc = vig(txt, pwd, false);
  res.json({ result: enc });
});
app.post('/decode', (req, res) => {
  let pwd = req.body.password;
  let txt = req.body.message;
  if (!pwd || !txt) {
    res.json({ err: 'no data' });
    return;
  }
  let dec = vig(txt, pwd, true);
  res.json({ result: dec });
});

app.listen(PORT, () => {
  console.log('API started on port', PORT);
});
