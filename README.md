# WhatsApp Bot

A feature-rich WhatsApp bot built with Baileys library that provides group management capabilities, anti-link protection, and various utility commands.

## Features

- **Group Management**: Kick, add, promote, and demote group members
- **Anti-Link Protection**: Automatically removes messages containing links (configurable)
- **Tag All**: Mention all group members at once with custom messages
- **QR Code Authentication**: Secure login via WhatsApp Web QR code
- **Message Processing**: Anti-duplicate message handling to prevent command spam
- **Extensible Architecture**: Easy to add new commands and features

## Prerequisites

- [Bun](https://bun.sh/) runtime (v1.3.0 or higher)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd whatsapp-bot
```

2. Install dependencies:
```bash
bun install
```

## Configuration

The bot uses the following configuration files:

- `auth_info_baileys/`: Stores authentication credentials for WhatsApp Web session
- `system/status.json`: Controls bot features (currently only anti-link)
- `controller/`: Contains command handlers
- `utils/`: Contains middleware and utility functions

## Running the Bot

1. Start the bot:
```bash
bun run dev
```

2. Scan the QR code that appears in your terminal using WhatsApp on your phone (Settings > Linked Devices)

3. The bot will automatically connect and handle commands

## Commands

| Command | Description | Usage | Requirements |
|---------|-------------|-------|--------------|
| `!tagall <message>` | Mentions all group members with a custom message | `!tagall Hello everyone!` | Group chat only |
| `!antilink` | Toggles the anti-link feature | `!antilink` | Group admin only |
| `!kick <@user>` | Removes a user from the group | `!kick @user` | Group admin only |
| `!add <phone_number>` | Adds a user to the group | `!add +6281234567890` | Group admin only |
| `!promote <@user>` | Promotes a user to admin | `!promote @user` | Group admin only |
| `!demote <@user>` | Demotes an admin to regular member | `!demote @user` | Group admin only |

## Development

### Adding New Commands

The bot uses a routing system that maps commands to controller functions:

1. Create a new controller in the `controller/` directory following the existing pattern
2. Add your command handler to `src/routes.ts`
3. Use the provided middleware for group validation and other common functionality

### Available Scripts

- `bun run dev` - Start the bot in development mode with file watching
- `bun run start` - Alternative command to start the bot (same as dev)
- `bun run build` - Compile TypeScript files
- `bun run lint` - Lint the codebase
- `bun run format` - Format code with Prettier
- `bun run make:controller` - Create a new controller using the template

## Architecture

- `src/index.ts` - Main entry point with WhatsApp connection logic and message processing
- `src/routes.ts` - Command routing system
- `controller/` - Individual command handlers
- `utils/` - Helper functions, middleware, and message processing utilities
- `system/` - System templates and configuration files

## Security

- The bot uses Baileys with multi-file authentication to store session data securely
- Commands are validated to ensure they're only executed in appropriate contexts
- The anti-link feature helps protect groups from spam and malicious links

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you encounter any issues or have questions, please create an issue in the repository.
