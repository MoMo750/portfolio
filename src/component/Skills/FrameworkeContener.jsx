import "./Skills.css";
import FrameworkRow from './FrameworkRow.jsx';
import FrameworkIcon from './FrameworkIcon.jsx';
import FrameworkIcon2 from './FrameworkIcon2.jsx';
import FrameworkIcon3 from './FrameworkIcon3.jsx';


export default function FrameworkeContener() {
  return (
    <section className="frameworks-section" id="skills">
      <h1 className="title">
        Powering your favorite <br /> frameworks and tools
      </h1>      
      <div className="frameworks-container">
        <FrameworkRow/>        
        <FrameworkIcon/>  
        <FrameworkIcon2/>  
        <FrameworkIcon3/>  
        <FrameworkRow/>         
      </div>
    </section>
    
  );
}
