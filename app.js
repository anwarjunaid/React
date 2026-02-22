const element = React.createElement("h1",{id:"first",className:"junaid",style:{backgroundColor:"blue",fontSize:"50px",color:"pink"}},"Hello Coder");

const element2 = React.createElement("h2",{id:"second",className:"junaid",style:{backgroundColor:"black",fontSize:"30px",color:"pink"}},"Badshah bhai");

const div1 = React.createElement("div",{},[element,element2]);
const reactRoot = ReactDOM.createRoot(document.getElementById("root"));
// reactRoot.render(element);
// reactRoot.render(element2);

reactRoot.render(div1);