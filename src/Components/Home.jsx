import React from 'react';
import '../Css/Home.css';
import { useNavigate } from 'react-router-dom';

function Box() {
  const navigate = useNavigate(); // ✅ Add this line!

  return (
    <div className="home-container">
      <div className="headbox">
        <div className='gammingtournamentportal'>
          <img src="/src/assets/gaming-tournament-banner.jpg" alt="Gaming Tournament Banner" style={{ width: '100%', borderRadius: '20px' }} />
          <h1 className="portal-heading">Gaming Tournament Portal</h1>
          <h3 className="portal-heading2">
            Compete in elite esports tournaments and climb the leaderboards
          </h3>
          <div className="top-right-buttons">
            <button className='signin_button' onClick={() => navigate('/signin')}>
              Sign In
            </button>
            <button className='signup_button' onClick={() => navigate('/signup')}>
              Sign Up
            </button>
          </div>
          <button className='create_button' onClick={() => navigate('/create-tournament')}>+ Create Tournament</button>
          <button className='ranking_button' onClick={() => navigate('/rankings')}>&#127942; View Rankings</button>
        </div>

        <div className="container1">
          <div className="smallbox">
            <h5 className='text1'>Active Tournaments</h5>
            <h2 className='number'>12</h2>
            <h5 className='text2'>Currently running</h5>
          </div>
          <div className="smallbox">
            <h5 className='text1'>Total Players</h5>
            <h2 className='number'>2,847</h2>
            <h5 className='text2'>Registered participants</h5>
          </div>
          <div className="smallbox">
            <h5 className='text1'>Prize Pool</h5>
            <h2 className='number'>$450K</h2>
            <h5 className='text2'>Total rewards this month</h5>
          </div>
          <div className="smallbox">
            <h5 className='text1'>Matches Today</h5>
            <h2 className='number'>89</h2>
            <h5 className='text2'>Live and scheduled</h5>
          </div>
        </div>

        {/* ✅ This will now work */}
        <button className='Tournaments_button1' onClick={() => navigate('/tournament')}>
          &#127942; Tournaments
        </button>

        <button className='Tournaments_button2' onClick={() => navigate('/leaderboard')}>
          &#9733; Leaderboard</button>
      </div>
    </div>
  );
}

export default Box;
