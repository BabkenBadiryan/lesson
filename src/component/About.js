import './About.css';
import eat from '../Hosty2024/all/foodBreakfast.png';
import com from '../Hosty2024/all/compresse.png';

export default function About() {
  return (
    <div className='about'>
        <div className="box">
            <div className="info">
                <h3>About us</h3>
                <span>For all those looking for comfort and luxury in one place</span>
                <p>We welcome our guests in an atmosphere of comfort and luxury. Our conditions allow you to choose a vacation that suits your budget</p>
                <p>We welcome our guests in an atmosphere of comfort and luxury. Our conditions allow you to choose a vacation that suits your budget</p>
            </div>
            <div className="image">
                <img className='i1' src={eat} alt="" />
                <img className='i2' src={com} alt="" />
            </div>
        </div>
    </div>
  )
}
