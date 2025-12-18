import "./Skills.css";
import ps from "../../assets/ps.jpg";
import imgReactjs from "../../assets/reactjs.jpg";
import imgnodejs from "../../assets/nodejs.jpg";
import imgGit from "../../assets/git.jpg";

const icons = [
  {
    name: "",
    className: "card disapl card-disapl",
    data : "v-1415722a"
  },
  {
    name: "",
    className: "card disapl",
    data : "v-1415722a"
  },
  {
    name: "",
    className: "card disapl",
    data : "v-1415722a"
  },
   {
    name: "",
    className: "card fit active",
    img: imgGit,
  },
  {
    name: "React",
    className: "card Html active",
    img: imgReactjs,
  },
  {
    name: "Nide",
    className: "card Css active",
    img: imgnodejs,
  },
 {
    name: "Ps",
    className: "card Js active",
    img: ps,
  },
 {
    name: "",
    className: "card disapl",
  },

 {
    name: "",
    className: "card disapl",
    data : "v-1415722a"
  },
  {
    name: "",
    className: "card disapl",
    data : "v-1415722a"
  },
  {
    name: "",
    className: "card disapl card-disapl",
    data : "v-1415722a"
  },
];
export default function FrameworkIcon2() {
  return (
      <div className="framework-row framework-rowIcon">
        {icons.map((item, i) => (
          
          <div className={item.className} key={i} rel="noopener" id ="card">
            <img src={item.img}  className="img"/>
          </div>
        ))}
      </div>
    
  );
}
