import { useCallback, useState } from "react";

export function usePlayer() {
    const [playerId, setPlayerId] = useState<string | null>(null);
    const [playerName, setPlayerName] = useState<string | null>(null);
    
    const setPlayerNameCallback = useCallback((name: string) => {
        setPlayerName(name);
    }, []);

    const setPlayer = useCallback((id: string) => {
        setPlayerId(id);
    }, []);
    
    const resetPlayer = useCallback(() => {
        setPlayerId(null);
        setPlayerName(null);
    }, []);
    
    return {
        playerId,
        playerName,
        setPlayer,
        resetPlayer,
        setPlayerNameCallback,
    };
}