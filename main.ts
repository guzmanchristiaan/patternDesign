// ---- SDKs externos (tratar como librerías de terceros) ----

class EmailSdk {
  send(to: string, subject: string, body: string): void {
    console.log(`[EMAIL] ${to} | ${subject} | ${body}`)
  }
}

class SmsSdk {
  sendText(message: string, phone: string): { ok: boolean } {
    console.log(`[SMS] ${phone} | ${message}`)
    return { ok: true }
  }
}

class SlackSdk {
  // Lanza excepción si el canal no existe
  post(channel: string, text: string): void {
    if (!channel.startsWith('#')) throw new Error(`Canal inválido: ${channel}`)
    console.log(`[SLACK] ${channel} | ${text}`)
  }
}

// ---- Código legacy ----

type Channel = 'email' | 'sms' | 'slack'

function sendAlert(channel: Channel, recipient: string, message: string): boolean {
  switch (channel) {
    case 'email': {
      const sdk = new EmailSdk()
      sdk.send(recipient, 'Alerta', message)
      return true
    }
    case 'sms': {
      const sdk = new SmsSdk()
      const result = sdk.sendText(message, recipient)
      return result.ok
    }
    case 'slack': {
      const sdk = new SlackSdk()
      try {
        sdk.post(recipient, message)
        return true
      } catch {
        return false
      }
    }
  }
}

function main() {
  console.log(sendAlert('email', 'ana@mail.com', 'Servidor caído')) // true
  console.log(sendAlert('sms', '555-1234', 'Servidor caído'))       // true
  console.log(sendAlert('slack', '#ops', 'Servidor caído'))         // true
  console.log(sendAlert('slack', 'ops', 'Servidor caído'))          // false (canal inválido)
}

main()