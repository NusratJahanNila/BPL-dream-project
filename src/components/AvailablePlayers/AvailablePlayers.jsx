import React, { use } from 'react';
import PlayerCard from '../PlayerCard/PlayerCard';


const AvailablePlayers = ({ fetchPlayers, setAvailableBalance, availableBalance, purchesedPlayers, setPurchesedPlayers }) => {
    const players = use(fetchPlayers);
    return (
        <div className='max-w-[1200px] mx-auto grid md:grid-cols-3 gap-4'>

            {
                players.map(player => <PlayerCard                       setAvailableBalance={setAvailableBalance}
                    player={player}
                    availableBalance={availableBalance}
                    purchesedPlayers={purchesedPlayers}
                    setPurchesedPlayers={setPurchesedPlayers}
                ></PlayerCard>)
            }


        </div>
    );
};

export default AvailablePlayers;