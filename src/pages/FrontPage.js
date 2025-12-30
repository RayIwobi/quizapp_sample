import React from 'react'
import './frontpage.css'
import waeclogo from './assets/necologo.png'
import { Link } from 'react-router-dom'

function FrontPage() {
    return (
        <div className='topContainer'>
            <div className='bodycontent'>
                <div className='bodyinner'>
                    <img src={waeclogo} alt='waeclogo' className='waecimage'/>
                    <div>West African Examination Council CBT</div>
                </div>
                <p>This application has been designed to help you prepare for the WAEC examination.
                    It is packed with thousands of questions and answers with explanation to help you understand
                    even the unfamiliar questions. It is also packed with clear diagrams to help you remember. This application will
                    also help you learn new things apart from testing your current ability.</p>
                <Link to='./subjectlist' className='buttonlink'>Select a subject</Link>
            </div>
        </div>
    )
}

export default FrontPage
