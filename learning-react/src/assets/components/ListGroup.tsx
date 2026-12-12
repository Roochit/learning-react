import { useState } from "react";


// {item : [], heading: string}
interface Props{
    items : string[];
    heading : string;
    // (item: string) => void
    onSelectItem : (item:string) => void;
}

function ListGroup( {items,heading,onSelectItem} : Props) {

    
    const [selecedIndex , setSelectedIndex] = useState(-1);

    // heading = ""

    const handleClick = (event: MouseEvent) => console.log(event);
    // items.map(items => <li>item</li>)
    return (
        <>
            <h1>{heading}</h1> 
            {/* react.createElement("h1", null, "List"); */}
            <ul className="list-group">
                 {items.map((item, index) => (
                    <li
                        className={
                            selecedIndex === index ?  'list-group-item active' : 'list-group-item'}
                        key={item}
                        onClick={() => { 
                            setSelectedIndex(index);
                            onSelectItem(item);
                        }}
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </>
    );
}

export default ListGroup;