import {useState} from 'react';
function Course(props) {
const [purchased,setpurchased]=useState(false);
function Buynow() {
   setpurchased(prev => !prev);
}
  return (
   props.title && <div className="card">
      <img src={props.img} alt="course"
      style={props.id === 2 ? { height: "120px" } : {}} />
      <h3>{props.title}</h3>
      <p className="desc">{props.desc}</p>
      <button onClick={Buynow}>Buy Now</button>
      <button onClick={()=>props.deleteCourse(props.id)}>Delete</button>
      <p>{purchased?"Already purchased":"purchase Now"}</p>
    </div>
  );
 
}
  
export default Course;
