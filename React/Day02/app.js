// const element1 = React.createElement(
//     'h1',
//     {
//         id: 'title'
//     },
//     "Hello, HCL Coders."
// );
// const element2 = React.createElement('div', null,
//     React.createElement('h1', null, "Hello"),
//     React.createElement('h2', null, "HCL")
// );
// const element3 = (<div>
//     <h1>Hello</h1>
//     <h2>Surendra</h2>
// </div>)

// const element1 = <h1 id="title">Hello, HCL Coders.</h1>
// console.log(element)

//Wrap concept

// React.createElement("h1", null, "Hello, HCL Coder")
// React.createElement("h2", null, "How are you?")

// const element3 = (<div>
//         <h1>Hello, HCL Coder</h1>
//         <h2>How are you?</h2>
//     </div>
// )
//React Component
// function App(name)
// {
//     return (
//             // <h1>Hello, HCL Coders {name}</h1>
//             <h2>Sum of {10+20}</h2>
//     );
// }

// const obj = App("Surendra");

//Obj
// const age = 19;
// const element = <h1>Hello, HCL Coder {age>18 ? "You are eligible" : "You are not eligible"} </h1>

//Logical Expression
// const isLoggedIn = true;
// const element = <h1>Hello,
//     Coder {isLoggedIn? <h2>"logged in"</h2>: <h2>"Kindly Sign in..."</h2>}
// </h1>

//More Array Concept
// const courses = ["HTML", "CSS", "JS", "React"];
// // const element = <ul>{courses}</ul>
// const element = (
//     <ul>
//         {courses.map((course,index)=><li
//             key={index}>{course}</li>)}
//     </ul>
// )

//Pass on Technique
// function App(props)
// {
//     return (
//         <h1>Hello, HCL Coder {props.name} {props.age}</h1>
//     )
// }

// const element = <App name="Surendra" age={22}></App>

// const obj = {backgroundColor: "Orange", color: "White"}
// const element = <h1 id="title" className="first" style={obj}>Hello, HCL Coders</h1>

//Create a small project
function Header({name})
{
    return(
        <h1>{name} Welcome to IPL Website</h1>
    )
}
function Main({user})
{
    return(
        <>
        <h1>{user.name} How are You?</h1>
        <h3>{user.age>18?"You can go for the site":"Not Applicable for you"}</h3>
        <div>{user.city} is Beautiful</div>
        <h2>This is an Information about IPL Matches.</h2>
        </>
    )
}
function Footer()
{
    return(
        <h3>Thanks, For visiting our site.</h3>
    )
}

function App()
{
    return(
        <>
        <Header name="Surendra"/>
        <Main user={{name:"Raj", age: 22,city:"Jaipur"}}></Main>
        <Footer/>
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element3);
// root.render(App());
// root.render(<App></App>)
root.render(<App/>)
// root.render(element)