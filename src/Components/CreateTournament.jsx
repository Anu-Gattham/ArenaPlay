import React, { useState } from 'react';
import '../Css/CreateTournament.css';

function CreateTournament() {
  const [formData, setFormData] = useState({
    name: '',
    game: '',
    startDate: '',
    endDate: '',
    prizePool: '',
    maxPlayers: '',
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can add logic to save the tournament data
    alert('Tournament created successfully!');
    setFormData({
      name: '',
      game: '',
      startDate: '',
      endDate: '',
      prizePool: '',
      maxPlayers: '',
    });
  };

  return (
    <div className="create-tournament-container">
      <h2>Create a New Tournament</h2>
      <form className="create-tournament-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Tournament Name:</label>
        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />

        <label htmlFor="game">Game:</label>
        <input type="text" id="game" name="game" value={formData.game} onChange={handleChange} required />

        <label htmlFor="startDate">Start Date:</label>
        <input type="date" id="startDate" name="startDate" value={formData.startDate} onChange={handleChange} required />

        <label htmlFor="endDate">End Date:</label>
        <input type="date" id="endDate" name="endDate" value={formData.endDate} onChange={handleChange} required />

        <label htmlFor="prizePool">Prize Pool ($):</label>
        <input type="number" id="prizePool" name="prizePool" value={formData.prizePool} onChange={handleChange} required />

        <label htmlFor="maxPlayers">Max Players:</label>
        <input type="number" id="maxPlayers" name="maxPlayers" value={formData.maxPlayers} onChange={handleChange} required />

        <button type="submit" className="create-button">Create Tournament</button>
      </form>
    </div>
  );
}

export default CreateTournament;
