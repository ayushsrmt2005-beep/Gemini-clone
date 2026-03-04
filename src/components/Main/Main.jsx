import React from 'react'
import './Main.css'
import { assets } from '../../assets/assets'

const Main = () => {
  return (
    <div className='main'>
        <div className='nav'>
            <p>Gemini</p>
            <img src={assets.user_icon} alt="" />
        </div>
        <div className="main-container">
            <div className="greet">
                <p><span>Hello, Ayush...</span></p>
                <p>How can i help you today</p>
            </div>
            <div className="cards">
               <div className="card">
                <p>Suggest beautiful place to see on an upcoming road trip</p>
                <img src={assets.compass_icon} alt="" />
               </div>
                
                <div className="card">
                <p>Briefly summarize the concept: urban planning</p>
                <img src={assets.bulb_icon} alt="" />
               </div>

               <div className="card">
                <p>Brainstorm team bonding activities for  our work  retreat</p>
                <img src={assets.message_icon} alt="" />
               </div>

                 <div className="card">
                <p>Improve the  readibility of following code</p>
                <img src={assets.code_icon} alt="" />
               </div>

            </div>

            <div className="main-bootom">
                <div className="search-box">
                    <input type="text" placeholder='Enter a prompt here' />
                    <div>
                        <img src={assets.gallery_icon} alt="" />
                        <img src={assets.mic_icon} alt="" />
                        <img src={assets.send_icon} alt="" />
                    </div>
                </div>

                <p className="bottom-info">
                    Gemini may display inaccurate info, including about people, so doublke-check its responses. your privacy and gemini apps
                </p>
            </div>
        </div>
    </div>
  )
}

export default Main