//React Function
attributes = {className:"element",
              id:"first"};
element = {
    tag:"h1",
    textContent:"Hello, HCL Coders",
    className:"element",
    id:"first"
}

// Add component h1
// + Add Element 1
// const element1 = document.createElement('h1');
// element1.textContent = "Hello, HCL Coders.";
// element1.className = 'element';
// element1.id = 'first';
// element1.style.fontSize = '30px';
// element1.style.backgroundColor = "orange";
// element1.style.color = "white";

// + Add Element 2
// const element2 = document.createElement('h2');
// element2.textContent = "React Class Started";
// element2.className = 'element';
// element2.id = 'second';
// element2.style.fontSize = '30px';
// element2.style.backgroundColor = "pink";
// element2.style.color = "green";

// Custom React Object
// const React = {
//     createElement: function createElement(tag, attributes, children) {
//         const element = document.createElement(tag);
//         element.textContent = children;
//         // element.className = attributes.className;
//         for (const key in attributes) {
//             if (key == "style") 
//             {
//                 Object.assign(element.style, attributes.style);
//             }
//             else {
//                 element[key] = attributes[key];
//             }
//         }
//         return element;
//     }
// }
//ReactDOM
// const ReactDOM = {
//     render: function(child, parent)
//     {
//         parent.append(child);
//     }
// }

// Create Element 1
const element1 = React.createElement("h1",
    {
        className: "element",
        id: "first",
        style: {
            fontSize: "50px",
            backgroundColor: "orange",
            color: "white",
            padding: "10px",
            textAlign: "center"
        }
    },
    "Hello, HCL Coders");

// Create Element 2
const element2 = React.createElement("h2",
    {
        className: "element",
        id: "second",
        style: {
            fontSize: "50px",
            backgroundColor: "pink",
            color: "green",
            padding: "10px",
            textAlign: "center"
        }
    },
    "React Class Started");
// Component Calling Method
const root = document.getElementById('root');
// root.append(element1);
// root.append(element2);
// ReactDOM.render(element1,root);
ReactDOM.render(element2,root);
