*This project has been created as part of the 42 curriculum by nroussel, psoulie, grohr, squement*

# DESCRIPTION

# INSTRUCTIONS

# RESOURCES

- Tutorial to learn how to use React 'https://youtu.be/SqcY0GlETPk?si=lNdzyD1Bra5R7F1W'
- Prisma documentation: https://www.prisma.io/docs/orm
- bcrypt documentation: https://www.npmjs.com/package/bcrypt

# AI USAGE

AI was used in this project as a tool to help with productivity, problem-solving and debugging. It was never used to generate entire parts of the project, and no code suggested by AI was implemented unchecked or untested.

# TEAM ROLES

## Product Owner (PO) : psoulie
## Project Manager (PM) / Scrum Master : nroussel
## Technical Lead / Architect : grohr
## Developers : squement and everyone above!

# TECHNICAL STACK

# DATABASE SCHEMA

```prisma
model User {
  id          Int      @id @default(autoincrement())
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  username    String   @unique
  email       String   @unique
  password    String
  avatarPath  String?
  gamesPlayed Int       @default(0)
  gamesWon    Int       @default(0)
  totalScore  Int       @default(0)
  achievements String[] @default([])
  sentFriendships     Friendship[] @relation("friendshipSender")
  receivedFriendships Friendship[] @relation("friendshipReceiver")
  matchesAsPlayer1    Match[]        @relation("matchesAsPlayer1")
  matchesAsPlayer2    Match[]        @relation("matchesAsPlayer2")
  matchesWon          Match[]        @relation("matchesWon")
}

model Friendship {
  id          Int    @id @default(autoincrement())
  senderId    Int
  receiverId  Int
  sender      User   @relation("friendshipSender", fields: [senderId], references: [id])
  receiver    User   @relation("friendshipReceiver", fields: [receiverId], references: [id])
  status      String @default("pending")

  @@unique([senderId, receiverId])
}

model Match {
  id            Int       @id @default(autoincrement())
  overAt        DateTime  @default(now())
  gameMode      String
  player1Id     Int
  player2Id     Int
  player1Score  Int
  player2Score  Int
  winnerId      Int
  player1       User      @relation("matchesAsPlayer1", fields: [player1Id], references: [id])
  player2       User      @relation("matchesAsPlayer2", fields: [player2Id], references: [id])
  winner        User      @relation("matchesWon", fields: [winnerId], references: [id])
}
```

# FEATURES LIST

# CLAIMED MODULES

## Web

- Major: Use a framework for both the frontend and backend. (React + NestJS)
- Major: Implement real-time features using WebSockets or similar technology.
- Major: Allow users to interact with other users.
- Minor: Use an ORM for the database. (Prisma)

## Accessibility and Internationalization

- Minor: Support for multiple languages (at least 3 languages). (English, French, German and Arabic)
- Minor: Right-to-left (RTL) language support. (Arabic)
- Minor: Support for additional browsers. (Firefox, Safari)

## User Management

- Major: Standard user management and authentication.
- Minor: Game statistics and match history (requires a game module).
- Major: Introduce an AI Opponent for games.

## Gaming and user experience

- Major: Implement a complete web-based game where users can play against each other. (Pong)
- Minor: Implement spectator mode for games.

# INDIVIDUAL CONTRIBUTIONS