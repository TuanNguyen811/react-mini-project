import Counter from "./components/Counter";

export default function App(){
    return (
        <div className="container">
            <h1>React counter</h1>
            <p>
                JSX • Component • Props • State (useState) • Event Handling
            </p>
            <Counter inital={0} step={1}></Counter>
        </div>
    );
}