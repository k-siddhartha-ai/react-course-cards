import { useState,useEffect } from "react";
function Counter(){

    const[count,setCount]=useState(0);
    function increment(){
        setCount(count+1);

    }
    function decrement(){
        setCount(count-1);
    }
    function reset(){
        console.log("Reset button clicked");
        setCount(0);
    }

    //useEffect: with dependency 
    // useEffect(()=>{
        // console.log(count ? "counter changed" : "not changed");
        // console.log("Counter value changed:",count)
    // },[count]);

    //useEffect: without dependency                                  
    // useEffect(()=>{                                               
        // console.log(count ? "counter changed" : "not changed");
        // console.log("Counter value changed:",count)
        // console.log("current component is active")

    // },[]);

    //useEffect: with empty array                          
    useEffect(()=>{                                              
        console.log(count ? "counter changed" : "not changed");  
        console.log("Counter value changed:",count)              
        console.log("current component is active")               
    });                                                          



    return(
        <div className="counter">
            <h1>Counter</h1>
            <h2>Count:{count}</h2>
            <button className="btn btn-success" onClick={increment}>Increment</button>
            <button className="btn btn-danger" onClick={decrement}>Decrement</button>
            <button className="btn btn-secondary" onClick={reset}>Reset</button>
        </div>
    )

}
export default Counter;
