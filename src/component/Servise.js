import './Servise.css';
import React, { Component } from 'react';
import o1 from '../Hosty2024/icon/mig.png';
import o2 from '../Hosty2024/icon/jel.png';
import o3 from '../Hosty2024/icon/jim.png';
import Zoom from 'react-medium-image-zoom';

export default class Servise extends Component {
    constructor() {
        super();
        this.state = {
            object : [
                { id : 1, icon : o1, p : 'Restaurant', long : 'Along with rest, you can taste the most delicious cuisine.' },
                { id : 2, icon : o2, p : 'Spa',        long : 'Your vacation will become more pleasant by enjoying.' },
                { id : 3, icon : o3, p : 'Sport',      long : 'Always stay in good shape with a vacation with us.' }
            ]
        }
    }

  render() {
    return (
      <div className='servise'>
            <div className="box">
                <h3>Servise</h3>
                <div className="all">
                    {
                        this.state.object.map((elem, index) => {
                            return (
                                <div className="detal" key={elem.id}>
                                    <Zoom>
                                        <img src={elem.icon} alt="" />
                                    </Zoom>
                                    <h5>{elem.p}</h5>
                                    <p>{elem.long}</p>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
      </div>
    )
  }
}
