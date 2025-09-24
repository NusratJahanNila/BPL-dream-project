import React, { useState } from 'react';
import userImg from '../../assets/person.png'
import flagImg from '../../assets/flag.png'
import { toast } from 'react-toastify';

const PlayerCard = ({ player, setAvailableBalance, availableBalance ,purchesedPlayers, setPurchesedPlayers}) => {
    const [isSelected, setIsSelected] = useState(false)

    const handleSelected = (player) => {
        const playerPrice=parseInt(player.price.split('$').join('').split('USD').join('').split(',').join(''))

        if(availableBalance<playerPrice){
            toast('Not Enough Coins!!')
            return;
        }
        if(purchesedPlayers.length===6){
            toast("6 Players already selected!");
            return;
        }
        setIsSelected(true)
        setAvailableBalance(availableBalance - playerPrice);
        setPurchesedPlayers([...purchesedPlayers,player])
    }
    return (
        <div class="card bg-base-100 shadow-sm p-4">
            <figure>
                <img
                    className='w-[370px] h-[270px]'
                    src={player.player_img}
                    alt="Shoes" />
            </figure>
            <div className="mt-4">
                {/* Name  */}
                <div className='flex gap-4'>
                    <img src={userImg} alt="" /><h2 class="card-title">{player.player_name}</h2>
                </div>
                {/* Player personal details */}
                <div className='flex items-center justify-between my-4 text-gray-500 border-gray-300 border-b-1 pb-2 '>
                    <div className='flex items-center gap-4'>
                        <img className='w-[20px] h-[20px]' src={flagImg} alt="" />
                        <p>{player.player_country}</p>
                    </div>
                    <button className='btn text-gray-500'>{player.player_role}</button>
                </div>

                {/* Rating */}
                <div className='flex justify-between'>
                    <span className='font-bold'>Rating</span>
                    <span className='text-gray-500'>{player.rating}</span>
                </div>
                {/* Bowling/Bating */}
                <div className='flex justify-between'>
                    <span className='font-bold'>{player.batting_style}</span>
                    <span className='text-gray-500'>{player.bowling_style}</span>
                </div>
                {/* Price */}
                <div class="card-actions mt-4 flex justify-between items-center">
                    <p className='font-bold'>Price: {player.price}</p>
                    <button disabled={isSelected === true} onClick={() => {handleSelected(player)}} class="btn">
                        {
                            isSelected ? 'Selected' : 'Choose Player'
                        }
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;