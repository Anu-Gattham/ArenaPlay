import React from 'react';
import '../Css/Rankings.css';

const rankings = [
  { id: 1, name: 'ProGamer_XYZ', game: 'Valorant', points: 2847 },
  { id: 2, name: 'EliteSniper', game: 'CS:GO', points: 2756 },
  { id: 3, name: 'ShadowNinja', game: 'Fortnite', points: 2698 },
  { id: 4, name: 'CyberWarrior', game: 'Apex Legends', points: 2542 },
  { id: 5, name: 'QuantumReaper', game: 'Overwatch', points: 2487 },
  { id: 6, name: 'StormBringer', game: 'Call of Duty', points: 2423 },
  { id: 7, name: 'VoidHunter', game: 'League of Legends', points: 2365 },
  { id: 8, name: 'PhantomStrike', game: 'Dota 2', points: 2298 },
];

function Rankings() {
  return (
    <div className="rankings-container">
      <h2>Game and Player Rankings</h2>
      <table className="rankings-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Player</th>
            <th>Game</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {rankings.map((entry, index) => (
            <tr key={entry.id}>
              <td>{index + 1}</td>
              <td>{entry.name}</td>
              <td>{entry.game}</td>
              <td>{entry.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Rankings;
