import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
    const [data, setData] = useState(
   [

    { date: "2022-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-02", views: 150, article: "Article 2" },

    { date: "2023-09-02", views: 120, article: "Article 3" },

    { date: "2020-09-03", views: 200, article: "Article 4" }

   ] )


   function sortByDate (){
         setData(
          [...data].sort((a,b)=>new Date(b.date)- new Date(a.date))
         )
   }

    function sortByViews(){
      setData(
        [...data].sort((a,b)=>b.views - a.views)
      )
    }


  return (
    <div className="App">
         <h1>Date and Views Table</h1>
         <div>
           <button onClick={sortByDate}>Sort by Date</button> <button onClick={sortByViews}>Sort by Views</button>
         </div>
         <div style={{display:'flex', justifyContent:'center', alignItems:'center'}}>
         <table>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
            {data.map((item)=>{
              return <tr>
                <td>{item.date}</td>
                <td>{item.views}</td>
                <td>{item.article}</td>
              </tr>
            })}
         </table>
         </div>
    </div>
  );
}

export default App;
