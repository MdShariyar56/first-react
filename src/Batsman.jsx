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

    const [bolls,  setBalls] = useState(0)
    const [overs, setOvers] = useState(0);
    const handleBols = () =>{
    const updateBols = bolls + 1;
        
    if (updateBols === 6) {
      setOvers(overs + 1);
      setBalls(0);
    } else {
      setBalls(updateBols);
    }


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

            <div>
                <h1>Boller : Md.Alman Hosain</h1>
                 {
                    bolls >= 6 &&  <h1>Over: {}</h1>
                 }
                <h1>Over : {overs}.{bolls}</h1>
                <button onClick={handleBols}>Boll</button>
            </div>

        </div>
       
    )

}