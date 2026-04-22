// 1) Import statements(required if needed)
import './App.css';
import PortfoliaCard from './Components/PortfolioCard';

// import WelcomeMessage from "./WelcomeMessage"
// 2)component  Function(always start with capital letter )
function App() {
  // 3) javascript logic

  // const message = "logic return"
  return(
    // 4)return JSX(UI)
    <div className="App">
      <PortfoliaCard/>
    {/* <h1>{message}</h1> */}
    {/* <WelcomeMessage/>
    <WelcomeMessage/> */}

  </div>
)
}
// 5) Export so other files can use It.


export default App

// 1) portfolio card
// 2) avatar(profile image)
// 3)personal info(name role location)
// 4) Bio(description txt)
