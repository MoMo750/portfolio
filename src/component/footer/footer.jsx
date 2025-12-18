import "./footer.css";


export default function Footer() {
     const year = new Date().getFullYear();
  return (
      <div className="footer">
        <p>All Rights Reserved by © Moustafa Mahmoud <span className="span-year">{year}</span></p>
      </div>
    
  );
}