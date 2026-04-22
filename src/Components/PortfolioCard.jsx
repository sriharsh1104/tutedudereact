import Avatar from "./Avatar";
import PersonalInfo from "./PersonalInfo";
import Bio from "./Bio";
import './PortfolioCard.css';
import Header from "./Header";

function PortfoliaCard() {

  return (
  <div className="portfolio-card">
    <Header/>
    <div className="card-content">
        <Avatar/>
        <PersonalInfo/>
        <Bio/>
    </div>
  </div>
  );
}
export default PortfoliaCard;
