// PascalCasing
function Message() {
    // JSX : Javascript XML
    const name = 'Roochit'
    if (name)
        return ( <h1>Hello {name}</h1> );
    return <h1> Hello World </h1>
    
}
//ส่งออกเป็น function ที่ชื่อ Message 
export default Message;