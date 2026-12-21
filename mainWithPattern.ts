import { EmailSdk, SmsSdk, SlackSdk } from './sdk.ts'

interface Notifier {
  notify(recipient: string, message: string): boolean
}

class EmailNotifier implements Notifier {
  private sdk = new EmailSdk()

  notify(recipient: string, message: string): boolean {
    this.sdk.send(recipient, 'Alerta', message)
    return true // el SDK no informa de fallos: el adaptador asume éxito
  }
}

class SmsNotifier implements Notifier {
  private sdk = new SmsSdk()

  notify(recipient: string, message: string): boolean {
    const result = this.sdk.sendText(message, recipient) // orden invertido
    return result.ok
  }
}

class SlackNotifier implements Notifier {
  private sdk = new SlackSdk()

  notify(recipient: string, message: string): boolean {
    try {
      this.sdk.post(recipient, message)
      return true
    } catch {
      return false
    }
  }
}

function createNotifier(channel: Channel): Notifier {
  switch (channel) {
    case 'email': return new EmailNotifier()
    case 'sms': return new SmsNotifier()
    case 'slack': return new SlackNotifier()
  }
}

function sendAlert(channel: Channel, recipient: string, message: string): boolean {
  return createNotifier(channel).notify(recipient, message)
}

function withFallback(...notifiers: Notifier[]): Notifier {
  return {
    notify(recipient: string, message: string): boolean {
      for (const notifier of notifiers) {
        if (notifier.notify(recipient, message)) return true
      }
      return false
    }
  }
}

function main() {
  console.log(sendAlert('email', 'ana@mail.com', 'Servidor caído')) // true
  console.log(sendAlert('sms', '555-1234', 'Servidor caído'))       // true
  console.log(sendAlert('slack', '#ops', 'Servidor caído'))         // true
  console.log(sendAlert('slack', 'ops', 'Servidor caído'))          // false (canal inválido)

  console.log('\n--- Fallback ---')
  const critical = withFallback(
    createNotifier('slack'),
    createNotifier('sms'),
    createNotifier('email')
  )

  // Slack falla (no empieza con '#'), SMS envía y se detiene: un solo [SMS], ningún [EMAIL].
  console.log(critical.notify('555-1234', 'Base de datos caída')) // true
}

main()