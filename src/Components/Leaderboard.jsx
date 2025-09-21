import React from "react";
import "../Css/Leaderboard.css";

const players = [
    {
        id: 1,
        name: "ProGamer_XYZ",
        rank: "Champion",
        wins: 45,
        losses: 7,
        winRate: "86.5%",
        points: 2847,
        trend: "up",
        progress: 86.5
    },
    {
        id: 2,
        name: "EliteSniper",
        rank: "Master",
        wins: 42,
        losses: 8,
        winRate: "84%",
        points: 2756,
        trend: "up",
        progress: 84
    },
    {
        id: 3,
        name: "ShadowNinja",
        rank: "Master",
        wins: 38,
        losses: 9,
        winRate: "80.9%",
        points: 2698,
        trend: "down",
        progress: 80.9
    },
    {
        id: 4,
        name: "CyberWarrior",
        rank: "Expert",
        wins: 35,
        losses: 10,
        winRate: "77.8%",
        points: 2542,
        trend: "up",
        progress: 77.8
    },
    {
        id: 5,
        name: "QuantumReaper",
        rank: "Expert",
        wins: 33,
        losses: 10,
        winRate: "76.7%",
        points: 2487,
        trend: "up",
        progress: 76.7
    },
    {
        id: 6,
        name: "StormBringer",
        rank: "Expert",
        wins: 31,
        losses: 11,
        winRate: "73.8%",
        points: 2423,
        trend: "down",
        progress: 73.8
    },
    {
        id: 7,
        name: "VoidHunter",
        rank: "Advanced",
        wins: 29,
        losses: 11,
        winRate: "72.5%",
        points: 2365,
        trend: "up",
        progress: 72.5
    },
    {
        id: 8,
        name: "PhantomStrike",
        rank: "Advanced",
        wins: 27,
        losses: 12,
        winRate: "69.2%",
        points: 2298,
        trend: "down",
        progress: 69.2
    }
];

function Leaderboard() {
    return (
        <div className="leaderboard-container">
            <h2>Global Leaderboard</h2>
            <p className="subheading">Top players ranked by tournament performance and skill rating</p>
            <div className="leaderboard">
                {players.map((player, index) => (
                    <div key={player.id} className="player-card">
                        <div className="player-info">
                            <div className="rank">{index + 1}</div>
                            <div className="details">
                                <div className="name">{player.name}</div>
                                <div className="rank-label">{player.rank}</div>
                                <div className="record">
                                    {player.wins}W / {player.losses}L <span>{player.winRate} Win Rate</span>
                                </div>
                            </div>
                        </div>
                        <div className="stats">
                            <div className={`trend ${player.trend}`}>
                                {player.trend === "up" ? "▲" : "▼"}
                            </div>
                            <div className="points">{player.points}</div>
                            <div className="progress-bar">
                                <div className="filled" style={{ width: `${player.progress}%` }}></div>
                            </div>
                            <div className="progress-text">{player.progress}%</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Leaderboard;
