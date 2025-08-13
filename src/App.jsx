import './App.css'
import AlunoDescricao from './components/Alunodescricao'

function App() {
  const [numeroAlunos, setNumeroAlunos] = useState(3);
 // let numeroAlunos = 3;
  return (
    <>
      <h2>Rodrigo Nogueira</h2>
      <p>Engenheiro</p>
      <hr />

      <h3>
        Alunos: <span>3</span>
      </h3> 

      <strong>Nome:</strong> <span>Rafael</span><br />
      <strong>Idade:</strong> <span>18</span><br /> <br />

      <strong>Nome:</strong> <span>Gabriel</span><br />
      <strong>Idade:</strong> <span>28</span><br /> <br />

      <AlunoDescricao nome="Rodrigo" idade={43} />
      
      <button onClick={() => {console.log(setNumeroAlunos (numeroAlunos + 1))}}>+</button>
      <button onClick={() => {console.log(setNumeroAlunos (numeroAlunos - 1))}}>-</button>
    </>
  )
}

export default App
