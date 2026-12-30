import Icon from "../Icon.jsx";
import "./Menu.css";

const exercises = [
  ["sum", "Sum", "Add two numbers and see the result."],
  ["calculator", "Calculator", "Work through arithmetic operations."],
  ["api", "Pokémon explorer", "Browse 30 Pokémon from PokéAPI."],
  ["form", "Profile form", "Build and preview your profile."],
];

export default function Menu({ onNavigate, visited }) {
  return (
    <>
      <section className="banner">
        <span className="eyebrow">Dashboard</span>
        <h1>Welcome, Admin</h1>
        <p>{visited.length} of 4 exercises visited this session</p>
        <progress
          value={visited.length}
          max="4"
          aria-label="Exercises visited"
        />
      </section>
      <h2>React exercises</h2>
      <div className="menu-grid">
        {exercises.map(([id, title, description]) => (
          <button
            key={id}
            className={"exercise " + id}
            onClick={() => onNavigate(id)}
          >
            <span className="tile">
              <Icon name={id} />
            </span>
            <span>
              {title}
              <small>{description}</small>
            </span>
            <Icon name="arrow" />
          </button>
        ))}
      </div>
    </>
  );
}
