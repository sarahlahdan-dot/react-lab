import './Buttons.css'

function Buttons (){
    function handleClick(){
        console.log('button clicked')
    }
    return (
        <div id="My-button">
          <p onClick={handleClick}>upload</p>

        </div>
    )
}
export default Buttons