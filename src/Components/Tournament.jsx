import React from 'react';
import '../Css/Tournament.css';

function Tournament() {
  return (
    <div>
      <div className='box'>
        <div className='searchbox'>
          <h2 style={{ color: 'white' , textAlign: 'left' , marginLeft: '20px' , marginBottom: '0px'}}>Active Tournaments</h2>
          <h5 style={{ color: 'white' , textAlign: 'left' , marginLeft: '20px' , marginTop : '0px'}}>Join live tournaments and upcoming competitions</h5>
          <div className='search-input-container'>
            <input
            type='text'
            placeholder='&#128269; Search tournaments or games...'
            className='search-input'
            />
            <button className="filter-button">Filter</button>
          </div>

        </div>
            <div className='container'>
                {/* events box   */}
                  <div className="tournament-box">
                <div className="header">
                    <span className="status">Upcoming</span>
                    <span className="prize">$50,000</span>
                </div>
                <img src="/src/assets/valorant-tournament.jpg" alt="Valorant Tournament" className="tournament-image" />
                <div className="content">
                    <h2>Championship Series 2024</h2>
                    <p className="game">Valorant</p>
                    <div className="dates">
                        <div><i className="calendar-icon">📅</i> Dec 15, 2024</div>
                        <div><i className="clock-icon">⏱️</i> Dec 18, 2024</div>
                    </div>
                    <div className="players">
                        <i className="players-icon">👥</i> 87/128 Players <span className="spots">41 spots left</span>
                    </div>
                    <div className="progress-bar">
                        <div className="filled" style={{ width: '68%' }}></div>
                    </div>
                    <div className="buttons">
                        <button className="join">Join Tournament</button>
                        <button className="details">View Details</button>
                    </div>
                </div>
            
            </div>
            {/* events box   */}
            {/* events box   */}
                  <div className="tournament-box">
                <div className="header">
                    <span className="status">Upcoming</span>
                    <span className="prize">$50,000</span>
                </div>
                <div className="content">
                    <h2>Championship Series 2024</h2>
                    <p className="game">Valorant</p>
                    <div className="dates">
                        <div><i className="calendar-icon">📅</i> Dec 15, 2024</div>
                        <div><i className="clock-icon">⏱️</i> Dec 18, 2024</div>
                    </div>
                    <div className="players">
                        <i className="players-icon">👥</i> 87/128 Players <span className="spots">41 spots left</span>
                    </div>
                    <div className="progress-bar">
                        <div className="filled" style={{ width: '68%' }}></div>
                    </div>
                    <div className="buttons">
                        <button className="join">Join Tournament</button>
                        <button className="details">View Details</button>
                    </div>
                </div>
            </div>
            {/* events box   */}
            {/* events box   */}
                  <div className="tournament-box">
                <div className="header">
                    <span className="status">Upcoming</span>
                    <span className="prize">$50,000</span>
                </div>
                <div className="content">
                    <h2>Championship Series 2024</h2>
                    <p className="game">Valorant</p>
                    <div className="dates">
                        <div><i className="calendar-icon">📅</i> Dec 15, 2024</div>
                        <div><i className="clock-icon">⏱️</i> Dec 18, 2024</div>
                    </div>
                    <div className="players">
                        <i className="players-icon">👥</i> 87/128 Players <span className="spots">41 spots left</span>
                    </div>
                    <div className="progress-bar">
                        <div className="filled" style={{ width: '68%' }}></div>
                    </div>
                    <div className="buttons">
                        <button className="join">Join Tournament</button>
                        <button className="details">View Details</button>
                    </div>
                </div>
            </div>
            {/* events box   */}
            {/* events box   */}
                  <div className="tournament-box">
                <div className="header">
                    <span className="status">Upcoming</span>
                    <span className="prize">$50,000</span>
                </div>
                <div className="content">
                    <h2>Championship Series 2024</h2>
                    <p className="game">Valorant</p>
                    <div className="dates">
                        <div><i className="calendar-icon">📅</i> Dec 15, 2024</div>
                        <div><i className="clock-icon">⏱️</i> Dec 18, 2024</div>
                    </div>
                    <div className="players">
                        <i className="players-icon">👥</i> 87/128 Players <span className="spots">41 spots left</span>
                    </div>
                    <div className="progress-bar">
                        <div className="filled" style={{ width: '68%' }}></div>
                    </div>
                    <div className="buttons">
                        <button className="join">Join Tournament</button>
                        <button className="details">View Details</button>
                    </div>
                </div>
            </div>
            {/* events box   */}
        </div>
      </div>
    </div>
  );
}

export default Tournament;
