import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';
const Header = () => {
    return (
        <div className='flex justify-center flex-col items-center gap-2'>
             <img src={logo} alt="logo" />
             <p className='text-sm text-accent font-semibold'>Journalism Without Fear of Favour</p>
              <p className='font-semibold text-accent'>{format(new Date(),"EEEE,MMMM MM,yyyy")}</p>
              <button></button>
        </div>
    );
};

export default Header;