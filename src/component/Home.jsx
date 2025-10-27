import React, {Component} from "react";

//two approches for writing a code in java;
class Home extends Component {
    constructor(props){
        super(props);
        this.state = {
            welcomeMessage : "Welcome to the home page",
            count : 0,
        };
    }

    increment = () => {
        this.setState({counter : this.State.constuctor+1});
    }

    render(){
        return(
            <div>
                <h1>{this.state.welcomeMessage}</h1>
                <p>Counter: {this.state.count}</p>
                <button onClick={this.increment()}>Increment</button>
            </div>
        )
    }
}

export default Home;