import { Component } from "react";

class Lifecycle extends Component{

    constructor(props){

        super(props);
        this.state={count:0};
        console.log("1.Constructor is called!!");//it can be executed two times 

    }


    componentDidMount(){
        console.log("3.Component Did Mount called!!");//it will be executed two times before making any changes
    }

    componentDidUpdate(prevProps,prevState){
        console.log("5.component Did update is called!!");//when we click on increment it will execute one time and display previous and current state count value
        console.log("Previous count:",prevState.count);
        console.log("Current Count:",this.state.count);

    }

    componentWillUnmount(){
        console.log("Component Will unmount called!!");//This method executed immediately before react removing one component from webpage
    }

    increment=()=>{
        this.setState((previousState)=>({
            count:previousState.count+1
        }));
    };

    decrement=()=>{
        this.setState((previousState)=>({
            count:previousState.count-1
        }))
    }

    // reset=()=>{
        // this.setState({
            // count:0
        // })
    // }
    //(or) we can also use reset function method using array function

    reset=()=>{
    this.setState(()=>({
        count:0
    }))
}



    render(){
        console.log("2.Render Method called!");

        return(
            <div className="counter">
                <h1>Life Cycle methods</h1>
                <h2>Count:{this.state.count}</h2>
                <button className="btn btn-success" onClick={(this.increment)} >Increment</button>
                <button className="btn btn-danger" onClick={(this.decrement)}>Decrement</button>
                <button className="btn btn-secondary" onClick={(this.reset)}>Reset</button>
            </div>
        )
        
        
    }

}

export default Lifecycle;
//export this class lifecycle of a component to use in another component

