import { useState } from "react";

function App() {
  const [team, setTeam] = useState([]);
  const [money, setMoney] = useState(100);
  const initialFighters = [
    {
      id: 1,
      name: "Survivor",
      price: 12,
      strength: 6,
      agility: 4,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png",
    },
    {
      id: 2,
      name: "Scavenger",
      price: 10,
      strength: 5,
      agility: 5,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png",
    },
    {
      id: 3,
      name: "Shadow",
      price: 18,
      strength: 7,
      agility: 8,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png",
    },
    {
      id: 4,
      name: "Tracker",
      price: 14,
      strength: 7,
      agility: 6,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png",
    },
    {
      id: 5,
      name: "Sharpshooter",
      price: 20,
      strength: 6,
      agility: 8,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png",
    },
    {
      id: 6,
      name: "Medic",
      price: 15,
      strength: 5,
      agility: 7,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png",
    },
    {
      id: 7,
      name: "Engineer",
      price: 16,
      strength: 6,
      agility: 5,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png",
    },
    {
      id: 8,
      name: "Brawler",
      price: 11,
      strength: 8,
      agility: 3,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png",
    },
    {
      id: 9,
      name: "Infiltrator",
      price: 17,
      strength: 5,
      agility: 9,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png",
    },
    {
      id: 10,
      name: "Leader",
      price: 22,
      strength: 7,
      agility: 6,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png",
    },
  ];

  const [zombieFighters, setZombieFighters] = useState(initilFighters);

  // totalStrength and totalAgility are supposed to be calculated every render.

  const totalStrength = team.reduce(
    (sum, fighter) => sum + fighter.strength,
    0
  );
  const totalAgility = team.reduce((sum, fighter) => sum + fighter.agility, 0);
  const teamCost = team.reduce((sum, fighter) => sum + fighter.price, 0);

  const handleAddFighter = (fighter) => {
    // is fighter affordable
    if (money < fighter.price) {
      console.log("You dont have enough");
    }

    // Add fighters
    const newTeam = [...team, fighter];
    setTeam(newTeam);

    //Remove Fighter
    const newZombieFighters = zombieFighters.filter((f) => f.id !== fighter.id);
    setZombieFighters(newZombieFighter);

    // Subtract
    setMoney((prevMoney) => prevMoney - fighter.price);
  };

  const handleRemoveFighter = (fighter) => {
    const newTeam = team.filter((f) => f.id !== fighter.id);
    setTeam(newTeam);
    //add fighter back in order
    const newZombieFighters = [...zombieFighters, fighter].sort(
      (a, b) => a.id - b.id
    );
    setZombieFighters(newZombieFighters);

    setMoney((prevMoney) => prevMoney + fighter.price);
  };

  const renderFighterCard = (fighter, isTeamMember) => (
    <li key={fighter.id}>
      <img src={fighter.img} alt={fighter.name} />
      <div>
        <h3>{fighter.name}</h3>
        <p>
          <span classname="stat">Price: {fighter.price}</span>
        </p>
        <p>
          <span classname="stat">Strength: {fighter.strength}</span>
        </p>
        <p>
          <span classname="stat">Agility: {fighter.agility}</span>
        </p>
        {isTeamMember ? (
          <button onClick={() => handleRemoveFighter(fighter)}>Remove</button>
        ) : (
          <button
            onClick={() => handleAddFighter(fighter)}
            disabled={money < fighter.price} // Disable if expensive
          >
            Add
          </button>
        )}
      </div>
    </li>
  );

  return (
    <div className="app-container">
      <h1>Zombie Apoalypse Team Builder</h1>

      <div className="stats-box">
        <h2> Team Stats</h2>
        <p>Total Money: ${money}</p>
        <p> Team Cost: ${teamCost}</p>
        <p>Total Strength: {totalStrength}</p>
        <p> Total Agility: {totalAgility}</p>
      </div>

      <div className="team-section">
        <h2>Your Team</h2>
        {team.length === 0 ? (
          <p className="empty-message">Pick some team membes!</p>
        ) : (
          <ul className="team-list">
            {team.map((fighter) => renderFighterCard(fighter, true))}
          </ul>
        )}
      </div>
      <hr />
      <div className="available-fighters-section">
        <h2>Available Fighters </h2>
        <ul className="fighters-list">
          {zombieFighters.map((fighter) => renderFighterCard(fighter, false))}
        </ul>
      </div>
    </div>
  );
}

export default App;
