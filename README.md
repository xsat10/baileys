
<div align="center">

<img src="./assets/banner.svg" width="100%" alt="xsat10/Baileys Banner"/>

<br/>

<img src="./assets/title.svg" width="100%" alt="Animated Title"/>

<img src="./assets/badges.svg" width="100%" alt="Project Badges"/>

<img src="./assets/tech-stack.svg" width="700" alt="Technology Stack"/>

<img src="./assets/divider.svg" width="100%" alt="Sketch Divider"/>

</div>

## ✨ Fitur Unggulan

<div align="center">

<img src="./assets/features.svg" width="100%" alt="Animated Features"/>

</div>

<div align="center">

| 🛠️ Fitur | 📖 Keterangan |
|:---:|:---|
| 🔧 **Fix Bug Pairing** | Perbaikan bug pada proses pairing agar koneksi lebih stabil |
| 💬 **RichMessage** | Dukungan pesan rich untuk tampilan pesan lebih menarik |
| ✂️ **stringSplitting** | Dukungan pemecahan string pesan |
| 🔕 **noSelfSync: true** | Opsi untuk menonaktifkan sinkronisasi diri sendiri |
| 🔑 **Custom Pairing** | Pairing code kustom sesuai keinginanmu |

</div>

<img src="./assets/divider.svg" width="100%" alt="Divider"/>

## 📦 Tutorial Instalasi

Tambahkan fork ini pada `package.json` kamu:

```json
{
  "dependencies": {
    "@whiskeysockets/baileys": "github:xsat10/baileys"
  }
}
```

Lalu install dependency:

```bash
npm install
```

Atau langsung lewat terminal:

```bash
npm install github:xsat10/baileys
```

<img src="./assets/divider.svg" width="100%" alt="Divider"/>

## 🚀 Contoh Penggunaan Singkat

```js
const {
  default: makeWASocket,
  useMultiFileAuthState
} = require('@whiskeysockets/baileys')

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('session')

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: false
  })

  sock.ev.on('creds.update', saveCreds)
}

start()
```

<img src="./assets/divider.svg" width="100%" alt="Divider"/>

<div align="center">

## 📢 Gabung Channel Resmi

<a href="https://t.me/aboutxsat">
  <img src="https://img.shields.io/badge/Telegram-Join%20Channel-26A5A0?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram Channel"/>
</a>

<br/><br/>

<img src="./assets/footer.svg" width="100%" alt="Sketchbook Footer"/>

</div>
