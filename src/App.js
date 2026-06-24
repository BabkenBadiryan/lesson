import './App.css';
import About from './component/About';
import BigUp from './component/BigUp';
import Header from './component/Header';
import Purple from './component/Purple';
import Rooms from './component/Rooms';
import Servise from './component/Servise';
import Team from './component/Team';

function App() {
  return (
    <div className="App">
        <Header />
        <BigUp />
        <Servise />
        <Rooms />
        <About />
        <Team />
        <Purple />
    </div>
  );
}

export default App;