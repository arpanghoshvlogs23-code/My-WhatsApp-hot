import makeWASocket, { useMultiFileAuthState } from "@whiskeysockets/baileys"

async function start() {
    const { state, saveCreds } = await useMultiFileAuthState("auth")

    const sock = makeWASocket({
        auth: state
    })

    sock.ev.on("creds.update", saveCreds)

    sock.ev.on("connection.update", ({ connection, qr }) => {
        if (qr) console.log("Scan this QR:\n" + qr)
        if (connection === "open") console.log("BOT CONNECTED ✔")
        if (connection === "close") start()
    })

    sock.ev.on("messages.upsert", async ({ messages }) => {
        const m = messages[0]
        if (!m.message) return
        const txt = m.message.conversation || m.message.extendedTextMessage?.text

        if (txt === "!ping") {
            await sock.sendMessage(m.key.remoteJid, { text: "PONG 😎" })
        }
    })
}

start()
