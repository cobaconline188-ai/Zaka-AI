import { InlineKeyboard } from "grammy"

export function registerCommands(bot) {
  bot.command("start", (ctx) =>
    ctx.reply(`Chào ${ctx.from?.first_name ?? "bạn"}! Zaka-AI đang chạy rồi nè. Gửi /help để xem tui làm được gì.`, {
      reply_markup: new InlineKeyboard().text("Thử ping", "ping"),
    }),
  )

  bot.command("help", (ctx) =>
    ctx.reply(["Các lệnh:", "/start  chào hỏi", "/help  xem danh sách này", "/ping  kiểm tra bot còn thức không", "/id  xem id chat và id của ông", "", "Gửi chữ gì cũng được, tui nhắc lại cho."].join("\n")),
  )

  bot.command("ping", (ctx) => ctx.reply("Pong! Bot còn thức."))

  bot.command("id", (ctx) => ctx.reply(`Id chat: ${ctx.chat.id}\nId của ông: ${ctx.from?.id ?? "không biết"}`))

  bot.callbackQuery("ping", async (ctx) => {
    await ctx.answerCallbackQuery({ text: "Pong!" })
    await ctx.reply("Pong! Bot còn thức.")
  })

  bot.on("message:text", (ctx) => ctx.reply(ctx.message.text))
}
