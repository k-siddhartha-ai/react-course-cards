
import PropTypes from "prop-types";
import { useState } from "react";
export default function Course(props) {
    const [purchased, setPurchased] = useState(false);

    function buyNow(){
        setPurchased(true);
    }


    if (props.show === true) {
        return (
            <div className="card">
                <img src={props.image} alt={props.name} />
                <h2>{props.name}</h2>
                <p>{props.description}</p>
                <h4>₹{props.price}</h4>
                {/* <button className="btn btn-success" onClick={()=>props.buy(props.name)}>Buy Now</button> */}
                <button className="btn btn-success" onClick={buyNow} disabled={purchased}>Buy Now</button>
                <button className="btn btn-danger" onClick={()=>props.delete(props.id)}>Delete Course</button>
                <p>{purchased ? "Purchased":"Buy Now"}</p>
            </div>
        );
    }

    return null;
}

// Course.propTypes = {
    // name: PropTypes.string,
    // price: PropTypes.number,
    // description: PropTypes.string,
    // show: PropTypes.bool,
    // image: PropTypes.string
// };
