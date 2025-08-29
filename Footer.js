import React from 'react';
import './styles.css';
export default function Footer(){
   const current=new Date().getFullYear();
   return(
    <footer className='footer'>
        <p className='footer-text'>
          ©{current}Moviedux,All rights are reserved..  
            </p>
    </footer>
   );
}