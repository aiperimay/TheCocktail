import React from 'react'
import "./Footer.css"

function Footer() {
  return (
    <div className='footer'>
      <div className="container">
        <div className="row">

          
          <div className="col-sm-3 footer-left">
            © 2025 TheMealDB <br />
            Proudly built in the UK 
            <img src="https://www.themealdb.com/images/icons/flags/big/16/gb.png" alt="UK Flag" />
          </div>

          
          <div className="col-sm-6 footer-center">
            Socials: 
            <img src="https://www.themealdb.com/images/facebook_icon.png" alt="" />
            <img src="https://www.themealdb.com/images/twitter_icon.png" alt="" />
            <img src="https://www.themealdb.com/images/discord_icon.png" alt="" />
            <br/><br/>
            <img src="https://www.themealdb.com/images/logo-tcdb.png" alt="" />
            <img src="https://www.themealdb.com/images/logo-tadb.png" alt="" />
            <img src="https://www.themealdb.com/images/logo-tsdb.png" alt="" />
          </div>

          
          <div className="col-sm-3 footer-right">
            <ul>
              <li>Terms</li>
              <li>Privacy</li>
              <li>Contact</li>
              <li>Refunds</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Footer