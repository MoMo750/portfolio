import "./Skills.css";
import imgbootstrab from "../../assets/bootstrab.jpg";
import imgtailwindcss from "../../assets/tailwindcss.jpg";
import imgai from "../../assets/ai.jpg";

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
    className: "card disapl",
  },
  {
    name: "Html",
    className: "card Html active",
    img: imgbootstrab,
  },
  {
    name: "Css",
    className: "card Css active",
    img: imgtailwindcss,
  },
 {
    name: "Js",
    className: "card Js active",
    img: imgai,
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
export default function FrameworkIcon3() {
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
