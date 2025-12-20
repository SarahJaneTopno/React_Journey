//defining components - like declaring functions
import KgButton from "./KgButton"; //importing other components to use
import ReuseComp from "./reuseComp";
//exporting my product after using imported comps

//functional component:
function App() {
  let myName = 'Sarah';
  let number = 11;
  let fullName = () => {
    return 'Sarah Jane Topno'
  }

  return <div>
    <h1>
      Hello {number}
    </h1>
    <h2>
      Welcome to the upside down {myName}
    </h2>
    {/* <button>Good Morning</button> */}
    <KgButton></KgButton>

    <ReuseComp></ReuseComp>
    <ReuseComp></ReuseComp>
    <ReuseComp></ReuseComp>
  </div>
}

// another comp - class based component - obsolete now
export default App; //to make component available for use in other places