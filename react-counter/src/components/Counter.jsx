import { useState } from "react";
import Button from "./Button";
import Display from "./Display";

export default function Counter({ initial = 0, step = 1}){
  const [count, setCount] = useState(initial);
  const [inputStep, setInputStep] = useState(step);
  const [newInitial, setNewInitial] = useState(initial);
  const [message, setMessage] = useState("");

  const inc = (n = Number(inputStep)) => 
    setCount((c) => {
      const next = c + Number(n);
      setMessage(`tang them ${n} -> ${next}`);
      return next;       
    });


  const dec = (n = Number(inputStep)) =>
    setCount(c => {
      const next = c - Number(n);
      if (next < 1){
        setMessage("khong them giam duoi 0!");
        return 0;
      }
      setMessage(`Giảm ${n} → ${next}`);
      return next;
    }); 

  const reset = () => {
    setCount(initial);
    setMessage("Dat laj gia tri ban dau");
  }

  return(
    <div className="card">
      <div className="row">
        <label>Step:</label>
        <input 
          value={inputStep}
          onChange={(e) => setInputStep(e.target.value)}
          type="number"
          min="1"
          className="input"
        />
      </div> 

      <div className="row">
        <label>Inital:</label>
        <input 
          value={newInitial}
          onChange={(e) => setNewInitial(e.target.value)}
          type="number"
          className="input"
          />
        <Button onClick={reset}>reset</Button>
      </div>

      <div className="count">Count: <strong>{count}</strong></div>

      <div className="row gap">
        {count > 0 && <Button onClick={() => dec()}>− Giảm {step}</Button>}
        <Button onClick={() => inc()}>+ Tăng {step}</Button>
        {count > 0 && <Button onClick={() => dec(2)}>−2</Button>}
        <Button onClick={() => inc(2)}>+2</Button>
      </div>
      <div>{message && <p className="note">{message}</p>}</div>
    </div>
  );
}