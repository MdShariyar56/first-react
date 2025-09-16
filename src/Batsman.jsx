import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns] = useState(0)


    const handlesingle = () =>{
        const updatedRuns = runs + 1;
        setRuns(updatedRuns)
    }

    const handleFour = () =>{
        const updatedRuns = runs + 4 ;
        setRuns(updatedRuns)
    }


    const handlesix = () =>{
        const updatedRuns = runs + 6;
        setRuns(updatedRuns);
    }
    return (
        
        <div
        style={{
           border: '2px solid skyblue',
            color: 'green',
            margin:'20px',
            padding:'15px',
        }}>
            <h2>Player : Md.Shariyar Kobir</h2>
            <h1>Score : {runs}</h1>
            <button onClick={handlesingle }>single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handlesix}>six</button>

        </div>
    )

}