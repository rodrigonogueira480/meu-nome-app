import React from 'react'

const AlunoDescricao = (props) => {
    console.log('Props do componente', props);
  return (
    <>
    <div>
        <strong>Nome:</strong> <span>{props.nome}</span><br />
        <strong>Idade:</strong> <span>{props.idade}</span><br /> <br /> 
    </div>
    <hr />
    </>
  )
}

export default AlunoDescricao