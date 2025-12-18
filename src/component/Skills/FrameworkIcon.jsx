import "./Skills.css";
import imgHtml from "../../assets/html.jpg";
import imgCss from "../../assets/css.jpg";
import imgJs from "../../assets/js.jpg";

const icons = [
  {
    name: "",
    className: "card disapl card-disapl",
    data : "v-1415722a"
  },
  {
    name: "",
    className: "card disapl",
    data : "v1415722a"
  },
  {
    name: "",
    className: "card disapl",
    data : "v1415722a"
  },
   {
    name: "",
    className: "card disapl ",
  },
  {
    name: "Html",
    className: "card Html active",
    img: imgHtml,
  },
  {
    name: "Css",
    className: "card Css active",
    img: imgCss,
  },
 {
    name: "Js",
    className: "card Js active",
    img: imgJs,
  },
 {
    name: "",
    className: "card disapl ",
  },

 {
    name: "",
    className: "card disapl ",
    data : "v1415722a"
  },
  {
    name: "",
    className: "card disapl",
    data : "v1415722a"
  },
  {
    name: "",
    className: "card disapl card-disapl",
    data : "v1415722a"
  },
];

export default function FrameworkIcon() {
  return (
      <div className="framework-row framework-rowIcon">
        {icons.map((item, i) => (
          
          <div className={item.className} key={i} rel="noopener" id ="card" data={item.data}>
            <img src={item.img}  className="img"/>
          </div>
        ))}
      </div>
    
  );
}
