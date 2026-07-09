### Commit extension for more description after each commit

09.7.26 15h11
# Fixed friend bug + added players usernames in rooms name + end screen
Includes:
Fixed a bug where you could be stuck watching a friend's profile as if you were obsessed
Now the rooms name include the username of the player.s in it
Now there's a small text at the end of the game next to the winner
Next Step:
- Merge ?
- Css ugly pages

08.7.26 21h49
# Fixed username persistence + added game results + added avatars everywhere in the game !!!
Includes:
Username/gamemode now persists after F5, the gamemode is now reset in the frontend when for a user who leaves a room and the game results are stored on the players profiles !
Now in the game we can see the users' avatars, for the players AND the spectators
Next Step:
- CSS on the ugly pages
- Add an end screen
- Bug fixes

08.7.26 21h27
# Fixed username persistence + added game results !!!
Includes:
Username/gamemode now persists after F5, the gamemode is now reset in the frontend when for a user who leaves a room and the game results are stored on the players profiles !
Next Step:
- Merge
- CSS on the ugly pages
- Bug fixes

08.7.26 02:27
# Fixed game chat scrolling + some stylinggg
Includes:
'game/GameChat.jsx': removed the scrollIntoView() effect that made the whole page jump down to the chat
every time a message was sent/ received, removed the broken bottomRef div,
and changed the kept message history from 5 to 1000 (MAX_HISTORY constant).
Added a "sticky to bottom" auto-scroll: chat only auto-scrolls to reveal a new message if the user already scrolled to the bottom before it arrived : containerRef + scrollTop
'styles/GamePage.css':
- '.chat-messages' : fixed height (5 lines) with scrollbar,
- Messages left-aligned (text-align: start) instead of centered
- '.game-chat' is now a bit less awfull
- 'index.css': removed --color-chat 
Next Step:
- Trad for gaming page
- Merge

08.7.26 00:12
# Friendlist + User profile pages
Includes:
Friends page (avatars, pending friend requests) with a new stylesheet 'styles/Friends.css',
a new UserPage.jsx to view another user's profile (route '/user/:username' added to the router),
backend endpoint 'myUser/pendingRequests' + dbUserService.getPendingRequests() to fetch incoming friend requests,
avatarPath now returned with friends' data, small game.gateway change, and translations updated for friends page
Next Step:
-  UserPage.jsx styling ?

06.7.26 20h36
# Added a lot of smol thingies
Includes:
Fixed the scroll problem on the game page, a button to clap clap !! and the players can keep moving after scoring,
and an

Egg ?

Next Step:
- Merge
- use CSS Framework in the game page
- All of the things left to do ig

04.7.26 19h24
# Bleachers are now dynamically updated and local mode works
Includes: 
The thing that the title says lmao and when you hover over the avatars in the bleachers, the username displays
Next Step:
- Finish the game refacto
- Finish fixing the page reloading problem
- Add html/css for the Title screen and Profile screen

04.7.26 17h59
# Usernames added to the "online" game !!!!
Includes:
Usernames are added and functional !! (no more room explosion)
Next Step:
- Do the same thing for the bleachers
- Finish the game refacto
- Finish fixing the page reloading problem

03.7.26 16h28
# Refactored the Game functionning
Includes:
A new version of the frontend for the game and bug fixes, not finished yet but pretty much functionnal
Next Step:
- Add usernames to the game layout
- Finish the game refacto
- Finish fixing the page reloading problem 

30.6.26 21h23
# Game Rules added
Includes:
A new page to define game rules with some css to make it pretty and a brand new  Endless mode !!!!!
Next Step:
- Merge
- Fix these god damn game rooms im tired pls
- Add html/css for the Title screen and Profile screen

30.6.26 14h39
# Made the Game Page pretty
Includes: 
A ton of html/css for the game page, renamed the old file GamePage.jsx into GameMenu.jsx and added a new file named GamePage.jsx
Next Step:
- Merge everything
- Add Game rules
- Add html/css for the Title screen and Profile screen

26.6.26 20h43
# (almost) PERFECT GAME ROUTER
Includes:
A router for the game, now instead of just launching the game, we have to choose the game mode first, then select a room, and then the game will run.
Next Step:
- Finalize the router
- Fix gamemode bug
- "multiplayer" gamemode implementation
- User interface personnalisation (which palette to control)

25.6.26 21h52
# PERFECT ROOMS
Includes:
Fully operational basic rooms joined through an interface with multiple games possible.
Gamemode is buggy when multiple users are expected but game is fluid and inputs are received correctly.
The gameEnd bug is fixed.
Next Step:
- Fix gamemode bug
- "multiplayer" gamemode implementation
- user interface personnalisation (which palette to control)

25.6.26 14h26
# Merge Qualitiy of life + (GameGateway room handling + Room class + Group class)
Includes:
Updated game using room sockets, room service existing but the game is still not unique
Next Step:
- Connect User to Room in gateway
- Connect Room to Game

24.6.26 15h24
# GameGateway room handling + Room class + Group class
Includes:
First room gateway, active and working but no user-room recognition and no unique game instance
Functional basic Room class, contains players and spectators
Functional group class, contains a list of users, can be displayed, passed, read, managed, update automatically when a user is deleted, etc
Next Step:
- Connect User to Room in gateway
- Connect Room to Game

24.6.23 10h11
# Quality of life update
Includes:
Pause/EndGame buttons added to be able to pause/end the game whenever players want
(only in solo/local mode for now), and a little arrow facing the trajectory of the
ball was added when the game is paused to make the player aware of the trajectory
once they resume the game
Next Step:
- Help my people

23.6.26 16h13
# Game cycle FINALLY added
Includes:
Multiple buttons to start the game (instead of the game just running in the background at any time)
Once the game is over, it automatically goes back to the game mode selection
Added a training mode with a big fat wall!!
Added React memory thingie
Next Step:
- Merge

23.6.26 13h39
# Not so big merge
Includes:
A basic but fonctionnal bot for solo game that will track the ball movement only
when said ball is in its half of the canvas
Next Step:
- Add a life cycle for the game ((re)start button, game mode selection...)

22.6.26 13h08
# BIG MERGE
Includes:
Functional (unused) database, backend game, fetch requests, websockets with free gateways, front base auth and active router
Next Step:
- Assign work
- Finish Rooms
- Finish functional layout
- How to use database (friendlist, users)
- Game cycle

17.6.26
# Frontend Routing
Includes:
A complete routing system using React Router (react-router-dom v7) via a dedicated 'router.jsx' file
All app pages created as separate files (one file = one feature) : Home, Login, Register, GamePage, Profile, Tournament, Friends, Settings, NotFound (404), FetcherPage
Login and Register pages include placeholder forms (email + password / username + email + password) ready to be connected to the auth backend
A minimal shared stylesheet 'styles/pages.css' for basic page layout
main.jsx simplified to only render the Router
Next Step:
- implement auth backend (POST /auth/register + POST /auth/login)
- connect Login and Register forms to the backend
- add session management (JWT or cookie)


16.6.26 17h51
Includes:
The beginning of a Prisma + PostgreSQL database
An almost fully working Pong with scores, collisions, accelerating ball, slightly randomized trajectory when the ball is bouncing on the paddles and the beginning of a win condition and the Game() function is easier to edit/use now
A basic testing area for the backend 'srcs/requirements/frontend/src'
A working dockerfile with 2 versions (dev and prod)
dev: should allow quick changes to react files
prod: the better version to submit, lightweight and protected
A dockercompose that requires a target change to use either dockerfile mods
A connection between front and back was established using 'fetch(/backend/greet/from backend)'
Next Step:
- start using configfiles
- allow a Pong game to end

21.6.26 12h09
# Rooms Prelude
Includes:
Well understood and easy to use gateways
A Group class that can associate and isolate logged users via id
Next step:
- Construct Room class
- Simplify Group usage
- Connect to a game instance
- Basic chat


20.6.26 21h57
# Pong connected to the backend
Inclues:
Working Pong now fully connected to the backend, and communication between frontend and backend is set !!
Also, the game speed doesnt depend on the framerate anymore, now it will be running at the same speed for everyone, even if the framerate drops for one of the two players.
Next step:
V 21.6.26 12h09 - Merge with the main

19.6.26 18h38
# Pong added to the backend
Includes:
Working Pong with a new game_update.ts file that is in the backend folder so we can use it to play online later.
Next step:
V 20.6.26 21h57 - Connect back and front end Pong

17.6.26 14h45
# Base Websocket
Includes:
Working websocket system that currently send/responds and display a message every 2 seconds.
A test list shows online users in real time (handles connect and disconnect automatically).
The user list is a class defined in the backend.
A room classes system was added (non functional yet)
GameGateway added to help the pong front/back communication
Next Step:
- Display user profiles through websockets
- Join rooms with cookie defined id users
- Improve friendlist and status usage

15.6.26 21h58
# Base Profile display & Avatar
Includes:
A very basic react function that fetches (for now) user/0, displays it json format and fetches testing.png
Next Step:
- Add string avatar to user
V 15.6.26 21h58 - work on a simple format

13.6.26 21h11
Includes:
An almost fully working Pong with scores, collisions, accelerating ball, slightly randomized trajectory when the ball is bouncing on the paddles and the beginning of a win condition and the Game() function is easier to edit/use now
A basic testing area for the backend 'srcs/requirements/frontend/src'
A working dockerfile with 2 versions (dev and prod)
dev: should allow quick changes to react files
prod: the better version to submit, lightweight and protected
A dockercompose that requires a target change to use either dockerfile mods
A connection between front and back was established using 'fetch(/backend/greet/from backend)'
Next Step:
X Denied - start using configfiles
- allow a Pong game to end

11.6.26 18h01
Includes:
An almost fully working Pong with scores, collisions, accelerating ball, slightly randomized trajectory when the ball is bouncing on the paddles and the beginning of a win condition
A basic testing area for the backend 'srcs/requirements/frontend/src'
A working dockerfile with 2 versions (dev and prod)
dev: should allow quick changes to react files
prod: the better version to submit, lightweight and protected
A dockercompose that requires a target change to use either dockerfile mods
A connection between front and back was established using 'fetch(/backend/greet/from backend)'
Next Step:
X Denied - start using configfiles
V 19.6.26 18h38 - optimize Game.jsx to make it easier to connect to the backend

15.6.26 19h04
# Front & Back communication
Includes:
'backend/src/user' which allows the usage of a Array[User] using fetch(/backend/user)
returns the class instance as a json
variables can be get and updated (post) using postAny / postJson or getAny
Next Step:
- installation and link to real database
- Fix react image overlap

9.6.26 17h16
# Backend Addition
Includes:
A basic testing area for the backend 'srcs/requirements/frontend/src'
A working dockerfile with 2 versions (dev and prod)
dev: should allow quick changes to react files
prod: the better version to submit, lightweight and protected
A dockercompose that requires a target change to use either dockerfile mods
A connection between front and back was established using 'fetch(/backend/greet/from backend)'
Next Step:
V 15.6.26 19h04 - start using ~~configfiles~~ classes and json

8.6.26 18h34
# Frontend Addition
Includes:
Push includes basic react testing field in 'srcs/requirements/frontend/src'
A working dockerfile with 2 versions (dev and prod)
dev: should allow quick changes to react files
prod: the better version to submit, lightweight and protected behind nginx
A dockercompose that requires a target change to use either dockerfile mods (instructions given there)
A working first version of Pong without anything more than : Pong. (no score no nothing)
Next Step:
V 9.6.26 16h48 - adding basic backend usage (minimal testing area)