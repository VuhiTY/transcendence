*This project has been created as part of the 42 curriculum by nroussel, psoulie, grohr, squement*

# DESCRIPTION

This project, Transcendence, is the last project of the 42 common core. The goal is to create a dynamic website, with the features of our choice (see 'claimed modules'). Our version of Transcendence features a Pong video game, and all other features revolve around it. For example, our account system that allows users to safely connect to the game, keeps track of their match history and makes them compete for the top of the leaderboard. They can also Add friends, join rooms created by other players (offline) and chat while playing or spectating someone else's game. The game is accessible in 4 languages, including English, French, German and Arabic.

# INSTRUCTIONS
This project requires 2 .env files, one at the root of the project, on in srcs/requirement/backend.\
Once the .env are filled the project can be compiled from the root with 'make'.\
```make```:
Quick make down and compilation\
```make down```
Cleans containers\
```make sclean```
Wipeout database\
```make re```
Wipeout database and recompile

This project requires 2 .env files, one at the root of the project, on in srcs/requirement/backend.
Once the .env are filled the project can be compiled from the root with 'make'.
'make':
Quick make down and compilation
'make down'
Cleans containers
'make sclean'
Wipeout database
'make re'
Wipeout database and recompile

This project can be compiled with 2 modes, dev (for debugging) or prod (for a better final product)
dev: requires .env TARGET and PORTS to be changed, in docker-compose all the volumes must be active.
prod: requires .env TARGET and PORTS to be changed, in docker-compose volumes in the front and the back must be deactivated.

# RESOURCES

### React: 
- https://youtu.be/SqcY0GlETPk?si=lNdzyD1Bra5R7F1W
- https://youtu.be/s2skans2dP4?si=2KYI7GIjWsWjHLeK
- https://youtu.be/KCrXgy8qtjM?si=Qb5bp5OhI-yWE_AB
- https://youtu.be/mRJZlbMDL4s?si=GZD-MVqTTyHYgbsD
- https://youtu.be/4UXJmthBMRg?si=zBhx2U-eC6AjJIVj

### NestJS:
- https://youtu.be/21_I-12f5JE?si=pUXMud8DG2ijQW8N
- https://youtu.be/2gtiffE3__U?si=UrSjSTvW1WupZU2Z

### Prisma: 
- https://www.prisma.io/docs/orm

### bcrypt: 
- https://www.npmjs.com/package/bcrypt

### docker: 
- https://docs.docker.com/build/building/best-practices/
- https://docs.docker.com/get-started/workshop/
- https://www.hostinger.com/fr/tutoriels/docker-compose-cest-quoi/
- https://www.theserverside.com/blog/Coffee-Talk-Java-News-Stories-and-Opinions/Docker-Nginx-reverse-proxy-setup-example

### site design inspiration:
- https://youtu.be/KTwmmUEwqjo?si=oZpsgaJEW7L_Pni9
- https://www.stickpage.com
- https://flash-games.io/escaping-the-prison

# AI USAGE

AI was used in this project as a tool to help with productivity, problem-solving and debugging. No code suggested by AI was implemented unchecked or untested.

# TEAM ROLES

### Product Owner (PO) : psoulie
Keep track of important steps, priorities and maintain the project's backlog.
Make decisions on assets and features and their order of implementation.
Validate additions and ensure their quality.

### Project Manager (PM) / Scrum Master : nroussel
Plan regular meet ups for optimal communication and task repartition.
Track members progress, prevent blockages, ensure good work flow.

### Technical Lead / Architect : grohr
Define initial structure, frameworks used and project design.

### Developers : squement and everyone above!
Code clean, easy to use assets and document them.

# PROJECT MANAGEMENT

- We first organized a meeting at school to: discuss the way we were going, vote for the most relevant modules and distribute the roles. Then we regularly organized online meetings to make sure everyone was still on track.

- We used Trello to have a clear visualization of what was left to do to keep track on our progress. We noted every modules that we planned to do then added a short description and a checklist to complete the module. We have also set up some clear rules on the Trello to inform each other of our progess on each module.

- We first used Whatsapp, then quickly switched to Discord for communication, thanks to its "stream" functionnality, it was easy for us to have meetings or code together. Since we were mostly coding from home, Discord was really useful to communicate !


# TECHNICAL STACK

### Languages: JavaScript and TypeScript
We used JavaScript and TypeScript because they are the best-optimised languages for web applications, with most web frameworks being compatible with JS. We also used JSX to implement XML in the code with React.
### Containerization: Docker
We used Docker to allow us to have compatible versions of the code despite running different OSs, and make all services communicate seemlessly.
### Frontend: React
We used React because it is simple to use with reusable components, and it is a well-used and documented framework so easy to pick up and implement.
### CSS: Bootstrap
We used Bootstrap because it was the CSS framework that was most compatible with our code and our needs, through all browsers.
### Backend: NestJS
We used NestJS as our backend framework because it allows us to create services and modules that are easily accessible throughout the backend and communicate them with the front.
### Database: PostgreSQL
We used Postgres because it is a powerful and well-used open-source relational database, which allows us to store advanced models with complex relations.
### ORM: Prisma
We used Prisma ORM because it is compatible with our whole backend-database stack, and allows us to easily implement complex database models as a service in the backend, with OOP elements.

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

This project launches a web Pong Game.
it features a login service with stats, match history, a leaderboard and a friend system.
There are 2 solo game modes, 1 local multiplayer and 1 online multiplayer (with the abscence of a domain the "online" consists of 2 players on the same machine but different tabs/browser).
Rooms can be hosted, joined, played in and spectated.
Each room contains a chat.

# CLAIMED MODULES

## Web

### Major: Use a framework for both the frontend and backend. (React + NestJS)
- Why: Because it fits in our initial skeleton (nyeh heh heh) for this project.
- Who: Everyone worked on this module. 
- How: We used containers to differenciate both of them with docker compose.
### Major: Implement real-time features using WebSockets or similar technology. 
- Why: 
- Who: nroussel
- How: 
### Major: Allow users to interact with other users. 
- Why: Play games together, chat in game, add some friends
- Who: Everyone worked on this module
- How: We used a room system to add users in game rooms, JWT sessions, some chat interactions between users in game, and a friendlist
### Minor: Use an ORM for the database. (Prisma) 
- Why: To simplify interactions in the database through OOP-style code, instead of plain SQL queries.
- Who: psoulie
- How: By implementing prisma as a NestJS service in the backend

## Accessibility and Internationalization

### Minor: Support for multiple languages (at least 3 languages). (English, French, German and Arabic) 
- Why: We wanted to translate the game in English, German and French
- Who: Mainly grohr but everyone contributed
- How: Using i18next, with its language switcher on click
### Minor: Right-to-left (RTL) language support. (Arabic)
- Why: We love mirroring CSS
- Who: grohr
- How: We when RTL detected, mirroring CSS (text algin), padding-inline-start: -> padding-inline-end 
### Minor: Support for additional browsers. (Firefox, Safari) 
- Why: 
- Who: Each member used a different browser when working on this project
- How: 

## User Management

### Major: Standard user management and authentication. 
- Why: 
- Who: psoulie, nroussel, squement
- How:
### Minor: Game statistics and match history (requires a game module). 
- Why: For users to be able to show off in front of friends.
- Who: psoulie
- How: After each game, the result is calculated and sent to the user's personnal stat model.
### Major: Introduce an AI Opponent for games. 
- Why: Because we had to make an alternative for lone players to still have a little bit of challenge!
- Who: squement
- How: We made a challenging AI opponent (Pong Pro Player Bot) that wont move unless the ball is in its half of the screen and coming its way. 

## Gaming and user experience

### Major: Implement a complete web-based game where users can play against each other. (Pong)
- Why: With such a limited amount of time, we had to choose an easy but still interesting project to do. 
- Who: squement, nroussel
- How: We made a game in the backend, and with our rooms and websocket systems, we communicate it with the frontend for each user to be able to play and have fun!
### Minor: Implement spectator mode for games.
- Why: Because its funnier for to watch people fight online!
- Who: nroussel, squement
- How: We have an array of users in each room, and when the number of users exceeds the maximum number of players in the room

## Total : 18 Points

# INDIVIDUAL CONTRIBUTIONS

### psoulie	:
- Advanced prisma models design and installation
- Advanced login and user service with mail and information
- All database models (friendlist, achievement, match history, etc)
- Leaderboard, achievement and match history interfaces
### nroussel:
- Base installation of back/frontend via dockerfile and docker-compose
- Initial user service
- Websockets and gateways installation and usage
- User groups and rooms creation/usage
- GameMenu upgrade
- User status implementations
- Title page design
- Selfsigned certificates + Database prod mode
### grohr	:
- Initial router and title page
- Language translation
- Game chat
- User/friend profile and friendlist interfaces
- CSS mobile format
### squement:
- Base Database installation via dockerfile and docker-compose
- Base login service with AuthGuard and cookies
- GameMenu base and rules
- Game page design
- Terms & condition + policy
- Language translation