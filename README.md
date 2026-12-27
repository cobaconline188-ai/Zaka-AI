# Zaka-AI Telegram Bot

Zaka-AI là bot Telegram Node.js được xây dựng bằng [grammY](https://grammmy.dev).
Bot hiện hỗ trợ `/start`, `/help`, `/ping`, `/id` và echo tin nhắn văn bản.

## Chạy bot

```bash
npm install
TELEGRAM_BOT_TOKEN=<token-tu-botfather> npm start
```

Tạo token bot tại [@BotFather](https://t.me/BotFather), sau đó cấu hình
`TELEGRAM_BOT_TOKEN` trong môi trường chạy. Không commit token vào repository.

## Cấu hình

Mặc định bot chạy ở chế độ polling:

```env
TELEGRAM_BOT_TOKEN=
TELEGRAM_MODE=polling
```

Xem `.env.example` để cấu hình webhook hoặc triển khai trên nền tảng hosting.
