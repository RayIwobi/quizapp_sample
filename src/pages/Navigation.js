import React from 'react'
import techlogo from './assets/techlogo.png'
import { Link } from 'react-router-dom'
import './frontpage.css'


function Navigation() {
  return (
    <div className='navContainer'>
        <div className='topbar'>
                <div className='logoname'>
                    <img src={techlogo} alt='techlogo' />
                    <Link to='/'><h3>Techlod</h3></Link>
                </div>
                <div className='namecontact'>
                    <Link to='/subjectlist'><h3>Menu</h3></Link>
                    <Link to='/contact'><h3>Contact</h3></Link>
                </div>
            </div>
      
    </div>
  )
}

export default Navigation
