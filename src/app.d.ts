

declare global {
  type Routes = {
    [key: string]: (event: typeof import('baileys').BaileysEventMap["messages.upsert"], socket: typeof import('baileys').WASocket) => any
  }
}

export { }
