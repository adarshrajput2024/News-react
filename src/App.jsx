import { useState } from "react";
import "./App.css";
import Searchbar from "./Component/Searchbar";
import Newscart from "./Component/Newscart";
import axios from "axios";

function App() {
  const [news, setnews] = useState("");
  const [data, setdata] = useState([]);

  function getdata(country) {
    let key = `a1df021ee2e944ef86ae2f29467d0053`;
    let url = `https://newsapi.org/v2/everything?q=${country}&from=2025-12-15&to=2025-12-15&sortBy=popularity&apiKey=${key}
`;

    axios.get(url).then((res) => { console.log(res.data.articles);
    setdata(res.data.articles);
    })
    .catch ((error) => {
      console.log(error)
    })
  }

  return (
    <div   className="main">
      <Searchbar news={news} setnews={setnews} getdata={getdata} />
      <Newscart data={data} />
    </div>
  );
}

export default App;
