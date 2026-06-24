import './Team.css';
import p1 from '../Hosty2024/all/people1.png';
import p2 from '../Hosty2024/all/people2.png';
import p3 from '../Hosty2024/all/people3.png';

export default function Team() {
  return (
    <div className='team'>
        <div className="box">
            <h3>My Team</h3>
            <div className="peoples">
                <div className="person">
                    <img src={p1} alt="Oops!!!" />
                    <div className="info">
                        <p>Gor Matoyan</p>
                        <span>Maneger</span>
                    </div>
                </div>
                <div className="person">
                    <img src={p2} alt="Oops!!!" />
                    <div className="info">
                        <p>Karine Zakharyan</p>
                        <span>Director</span>
                    </div>
                </div>
                <div className="person">
                    <img src={p3} alt="Oops!!!" />
                    <div className="info">
                        <p>Anna Petrosyan</p>
                        <span>Chef</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
