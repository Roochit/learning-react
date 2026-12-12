import Message from "./message";
import ListGroup from "./assets/components/ListGroup";
import Alert from "./assets/components/Alert";
import Button from "./assets/components/Button";
import { useState } from "react";


function App() {
    // let items = [
    //     "New York",
    //     "Los Angeles",
    //     "Chicago",
    //     "Houston",
    //     "Phoenix"
    // ];

    // const handleSelectItem = (item:string) =>{
    //     console.log(item);
    // }

    const [alertVisible, setAlertVisibility] = useState(false)

    return (
        <div>
            {/* <Alert>my <span>al</span></Alert> */}
            {alertVisible && <Alert onClose={() => setAlertVisibility(false)}>my Alert</Alert>}
            <Button color="primary" onClick={() => setAlertVisibility(true)}>My Button</Button>
        </div>
    );
}
export default App;