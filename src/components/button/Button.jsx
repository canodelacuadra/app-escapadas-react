function Button({texto="Haz Click",clase="btn", funcion=""}) {
    return (
        <>
        <button style={{
            borderRadius:"6px",
            padding:"6px",
            backgroundColor:"lime",
            color:"maroon"

        }} onClick= {funcion} className={clase}>{texto}</button>
        </>

    )

}
export default Button;