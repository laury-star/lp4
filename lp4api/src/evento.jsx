const Evento = () =>{
    const handleEvent = () =>{
        console.log("Ativou o Evento!!!");
        
    }
    return(
        <div>
            <button onClick = {handleEvent}>Clique Aqui!</button>
        </div>
    )
}
export default Evento;