import React from 'react';

// Step 1: Define an interface for the component props
// This ensures type safety for the 'name' prop
interface GreetingProps {
    name: string;  // 'name' must be a string
}

// Step 2: Apply the interface to the component using type annotation
// The component now expects props of type GreetingProps
const Greeting: React.FC<GreetingProps> = ({ name }) => { 
    return <div>Hello, {name}!</div>;
};

export default Greeting;