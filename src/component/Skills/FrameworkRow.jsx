import "./Skills.css";

const icons = [
  {
    name: "Vite",
    className: "framework-card card",
  },
  {
    name: "React",
    className: "framework-card card",
  },
  {
    name: "Angular",
    className: "framework-card card",
  },
  {
    name: "Vue",
    className: "framework-card card",
  },
  {
    name: "Svelte",
    className: "framework-card card",
  },
  {
    name: "Solid",
    className: "framework-card card",
  },
  {
    name: "Solid",
    className: "framework-card card",
  },
  {
    name: "Solid",
    className: "framework-card card",
  },
  {
    name: "Solid",
    className: "framework-card card",
  },
  {
    name: "Solid",
    className: "framework-card card",
  },
  {
    name: "Solid",
    className: "framework-card card",
  },
];

export default function FrameworkRow() {
  return (
    
    <div className="framework-row">
      
        {icons.map((item, i) => (
          
          <div className={item.className} key={i} target="_blank" id ="card">
            {/* {item.svg} */}
          </div>
          
        ))}
      </div>
    
  );
}
