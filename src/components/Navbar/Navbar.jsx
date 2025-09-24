import React from 'react';
import navImg from '../../assets/logo.png'
import dollerIcon from '../../assets/dollar 1.png'

const Navbar = ({availableBalance}) => {
    return (
        <div class="navbar max-w-[1200px] mx-auto">
        <div class="flex-1">
          <a class="btn btn-ghost text-xl">
            <img className='w-[60px] h-[60px]' src={navImg} alt="" />
          </a>
        </div>
        <div class="flex items-center">
          <span>{availableBalance}</span>
          <span className='mx-2.5'>Coin</span>
          <img src={dollerIcon} alt="" />
        </div>
      </div>
    );
};

export default Navbar;