import React from 'react';
import './Rooms.css';
import room1 from '../Hosty2024/all/1.png';
import room2 from '../Hosty2024/all/2.png';
import room3 from '../Hosty2024/all/3.png';
import room4 from '../Hosty2024/all/4.png';
import Zoom from 'react-medium-image-zoom';

export default function Rooms() {
  const rooms = [
    { img: room1, name: "Single room", desc: "These rooms are assigned to one person", price: "20000 AMD" },
    { img: room2, name: "Double room", desc: "Double rooms are assigned to two people", price: "45000 AMD" },
    { img: room3, name: "Triple room", desc: "This room is equipped for three people", price: "65000 AMD" },
    { img: room4, name: "Deluxe room", desc: "These rooms might be a bit bigger", price: "70000 AMD" }
  ];

  return (
    <div className="rooms">
      <div className="box">
        <h5>Rooms</h5>
        <div className="all">
          {rooms.map((r, i) => (
            <div key={i} className="card">
              <Zoom>
                <img src={r.img} alt={r.name} />
              </Zoom>
              <h3>{r.name}</h3>
              <p>{r.desc}</p>
              <strong>{r.price}</strong>
              <button>See more</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}