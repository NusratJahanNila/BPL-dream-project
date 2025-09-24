import React from 'react';

const SelectedCard = ({player,removePlayer}) => {
    // console.log(player)
    const handleRemove=()=>{
        removePlayer(player)
    }
    return (
        <div className="border-2 border-gray-200 flex justify-between items-center p-6 rounded-2xl mt-4 ">
            <div className='flex justify-center items-center gap-4'>
                <img className='w-[80px] h-[80px] rounded-2xl' src={player.player_img} alt="" />
                <div>
                    <h1 className='text-2xl font-bold'>{player.player_name}</h1>
                    <p className='text-gray-400 mt-1.5 text-lg'>{player.batting_style}</p>
                </div>
            </div>
            <div onClick={handleRemove}>
                <img src="https://i.ibb.co.com/FbndrRrd/Frame.png" alt="" />
            </div>
        </div>
    );
};

export default SelectedCard;