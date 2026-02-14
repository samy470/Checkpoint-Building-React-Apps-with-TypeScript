import React, { Component } from 'react';

// Step 1: Define an interface for the component's state
// This defines the shape of the state object
interface CounterState {
    count: number;  // count must be a number
}

// Step 2: Define props interface (empty in this case, but good practice)
interface CounterProps {}

// Step 3: Apply both interfaces to the Component class
// The syntax is Component<PropsType, StateType>
class Counter extends Component<CounterProps, CounterState> {
    // Step 4: Initialize state with proper typing
    // TypeScript infers the type from the interface
    state: CounterState = {
        count: 0
    };

    // Step 5: Define the increment method
    // Arrow function ensures proper 'this' binding
    increment = (): void => {
        // TypeScript ensures count is treated as a number
        this.setState({ count: this.state.count + 1 }); 
    };
    
    render() {
        return ( 
            <div> 
                <p>Count: {this.state.count}</p> 
                <button onClick={this.increment}>Increment</button> 
            </div> 
        );
    }
}

export default Counter;