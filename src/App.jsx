import ToDo from './ToDo';
import Batsman from './Batsman';
import './App.css'


function App() {

  return (
    <>
      
      <h1>Vite + React</h1>
      <Batsman></Batsman>
     <Res name="kobir" taitle="student"></Res>
      <Ful></Ful>
      
      <Player name="Sariyar kobir" run="85"></Player>
      <ToDo></ToDo>
     
    </>
  )
}

function Res(props){

  return (
    <div style={{
       border: '2px solid red',
       padding:'20px',
       color : 'green'
    }}>
       <h1>I am a shariyar {props.name}  {props. taitle}</h1>
    </div>
    
  )
}
function Ful(){
  return(
    <h1>how are you</h1>
  )
}
function Player(props){
  return(
    <div style={{
      border : '2px solid blue',
      color: 'skyblue',
      
    }}>
     <h1>Name : {props.name}</h1>
     <h1>Runs : {props.run}</h1>
    </div> 
  )
}

export default App
