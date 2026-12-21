export class EmailSdk {
  send(to: string, subject: string, body: string): void {
    console.log(`[EMAIL] ${to} | ${subject} | ${body}`)
  }
}

export class SmsSdk {
  sendText(message: string, phone: string): { ok: boolean } {
    console.log(`[SMS] ${phone} | ${message}`)
    return { ok: true }
  }
}

export class SlackSdk {
  // Lanza excepción si el canal no existe
  post(channel: string, text: string): void {
    if (!channel.startsWith('#')) throw new Error(`Canal inválido: ${channel}`)
    console.log(`[SLACK] ${channel} | ${text}`)
  }
}