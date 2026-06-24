import './Purple.css';
import mini1 from '../Hosty2024/all/mini1.png';
import mini2 from '../Hosty2024/all/mini2.png';
import mini3 from '../Hosty2024/all/mini3.png';
import mini4 from '../Hosty2024/all/mini4.png';

export default function Purple() {
    const text = "Superior service, comfortable, luxurious guest house";

    const person = [
        { img : mini1, p : 'ARAM',   span : text, id : 1 },
        { img : mini2, p : 'NAREK',  span : text, id : 2 },
        { img : mini3, p : 'ARPI',   span : text, id : 3 },
        { img : mini4, p : 'MARIAM', span : text, id : 4 }
    ];

  return (
    <div className='purple'>
        <div className="box">
            <h3>What People Think About Us</h3>
            <div className="info">
                {
                    person.map((elem, index) => {
                        return (
                            <div className="mini" key={elem.id}>
                                <img src={elem.img} alt="" />
                                <p>{elem.p}</p>
                                <span>{elem.span}</span>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    </div>
  )
}
