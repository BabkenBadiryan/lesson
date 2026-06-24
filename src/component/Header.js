import './Header.css';
import logo from '../Hosty2024/icon/headerLogo.png';

export default function Header() {
  const list = ['Home', 'Server', 'Rooms', 'About Us', 'My Team', 'Feedback', 'Contact Us'];

  return (
    <header>
        <div className="box">
            <img src={logo} alt="" />
            <ul>
                {
                  list.map((elem, index) => {
                    return (
                      <li key={index}>{elem}</li>
                    )
                  })
                }
            </ul>
        </div>
    </header>
  )
}
