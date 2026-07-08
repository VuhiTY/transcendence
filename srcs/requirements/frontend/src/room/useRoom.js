import { useState, useEffect } from 'react'
import { socket } from '../backend_communication/socket'
import { useAuth } from '../AuthContext.jsx'

export function useRoom() {
    const [rooms, setRooms] = useState([]);
    const [roomId, setRoomId] = useState(sessionStorage.getItem('roomId') || null);
	const [roomMsg, setRoomMsg] = useState(null);
    const { user } = useAuth();
	/*const currentRoom = rooms.find(r => r.id === roomId) || null;
    const playerIds = currentRoom?.players ?? [];*/
	const [players, setPlayers] = useState(() => {
		try {
			const raw = sessionStorage.getItem('players');
			return raw ? JSON.parse(raw) : [];
		} catch {
			return [];
		}
	});
	const [spectators, setSpectators] = useState(() => {
		try {
			const raw = sessionStorage.getItem('spectators');
			return raw ? JSON.parse(raw) : [];
		} catch {
			return [];
		}
	});

    // écoute des événements socket liés aux rooms
    useEffect(() => {
        if (!socket.connected) socket.connect();

        // recevoir la liste des rooms
        socket.on('list', (msg) => {
            if (msg.type === 'rooms') {
                setRooms(msg.payload.array);
                console.log('got rooms: ', msg.payload.array);
            }
        });

        // recevoir les notifications de room (création, join, leave)
        socket.on('message', (msg) => {
            if (msg.type === 'notification') {
				if (msg.payload.title === 'roomMsg') {
					if (msg.payload.roomId) {
						setRoomId(msg.payload.roomId);
						sessionStorage.setItem('roomId', msg.payload.roomId);
					}
					if (msg.payload.players) {
						setPlayers(msg.payload.players);
						sessionStorage.setItem('players', JSON.stringify(msg.payload.players));
					}
					if (msg.payload.spectators) {
						setSpectators(msg.payload.spectators);
						sessionStorage.setItem('spectators', JSON.stringify(msg.payload.spectators));
					}
					console.log('room notification:', msg.payload.text);
					console.log('players: ', msg.payload.players);
					console.log('spectators: ', msg.payload.spectators);
					setRoomMsg(msg.payload.text);
				}
            }
        });

        // demander la liste des rooms au démarrage
        socket.emit('getRoom', {
			userId: user?.id
		}
		);

        return () => {
            socket.off('list');
            socket.off('message');
        };
    }, []);

    const onRefresh = () => {
        console.log('emitting getRoom');
        socket.emit('getRoom', {
			userId: user?.id
		}
		);
    };

    const onCreate = (gameMode, settings) => {
        console.log('emitting createRoom');
        socket.emit('createRoom', { 
			userId: user.id,
			mode: gameMode,
			settings: settings
		});
        // le roomId sera mis à jour via l'événement message du backend
    };

    const onJoin = (id) => {
        if (!id) return;
        console.log(`emitting joinRoom: ${id}`);
        socket.emit('joinRoom', { userId: user.id, roomId: id });
        //setRoomId(id); // on stocke le roomId localement
    };

    const onLeave = () => {
        console.log('emitting leaveRoom');
        socket.emit('leaveRoom', { userId: user.id });
        setRoomId(null); // on remet roomId à null
		sessionStorage.removeItem('roomId');
        setPlayers([]);
		sessionStorage.removeItem('players');
        setSpectators([]);
		sessionStorage.removeItem('spectators');
		setRoomMsg('No active room');
    };

    return { rooms, roomId, roomMsg, onRefresh, onCreate, onJoin, onLeave, players, spectators };
}