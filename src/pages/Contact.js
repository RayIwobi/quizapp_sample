import React from 'react'
import './frontpage.css'
import waeclogo from './assets/necologo.png'
import { Link } from 'react-router-dom'

function Contact() {
    return (
        <div className='topContainer'> 
            <div className='bodycontent'>
                <div className='bodyinner'>
                    <img src={waeclogo} alt='waeclogo' className='waecimage'/>
                    <div>West African Examination Council CBT</div>
                </div>
                <p>For more information or any other assistance please contact the following numbers.</p>
                <div>07060758339, <br/> 07048491622, <br/>Email: rayicon@gmail.com</div><br/><br/>
                <Link to='/subjectlist' className='buttonlink'>Select a subject</Link>
            </div>
        </div>
    )
}

export default Contact
