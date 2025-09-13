import React, { useEffect, useState } from 'react'
import styled from 'styled-components';
import SearchFood from './components/searchFood/searchFood';
export const BASE_URL = "http://localhost:9000"
const App = () => {
  const [data, setdata] = useState(null);
  const [loading, setloading] = useState(false); 
  const [error, seterror] = useState(null); 
  const [filterData, setfilterData] = useState(null);
  const [selectbtn, setselectbtn] = useState("all");
  
  useEffect(() => {
    const fetchFood = async()=>{
    setloading(true);
    try {
      const response = await fetch(BASE_URL);
      const json =await response.json()
      setdata(json);
      setfilterData(json);
      setloading(false);
    } catch (error) {
      seterror("enable to fetch code");
    }
    
  }
  fetchFood();
  }, [])
  console.log(data);

  const searchFood = (e) =>{
    const searchVal = e.target.value;
    console.log(searchVal);
    if(searchVal === ''){
      setfilterData(null);
    }
    const filter = data?.filter((food)=>
    food.name.toLowerCase().includes(searchVal.toLowerCase())
    );
    setfilterData(filter);
  }

  const filterFood = (type)=>{
    if(type === "all"){
      setfilterData(data);
      setselectbtn("all");
      return;
    }

    const filter = data?.filter((food)=>
    food.type.toLowerCase().includes(type.toLowerCase())
    );
    setfilterData(filter);
    setselectbtn(type);


  }
  
  if(loading)return <div>Loading...</div>;
  if(error)return <div>{error}</div>;

  const btn = [
    {
      name:"All",
      type:"all"
    },
    {
      name:"Break Fast",
      type:"breakfast"
    },
    {
      name:"Lunch",
      type:"lunch"
    },
    {
      name:"Dinner",
      type:"dinner"
    }
  ]
  
  return (
    <Main>
      <TopSection>
        <div className='img'>
          <img src="/logo.svg" alt="" />
        </div>
        <input onChange={searchFood} type="text"  placeholder='Search food...'/>
      </TopSection>
      <FilterSection>
        {btn.map((val,i)=><Button key={i} onClick={()=>filterFood(val.type)}>{val.name}</Button>)}
        
        
      </FilterSection>
      <SearchFood data={filterData}/>
    </Main>
  )
}

export default App;
const Main = styled.div`
 
  color:white;
`;
const TopSection = styled.section`
 max-width:1000px;
  margin:0 auto;
display:flex;
justify-content:space-between;
align-items:center;
min-height:120px;
/* background-color:white; */

input{
  background-color:transparent;
  border:1px solid #FF0909;
  outline:none;
  padding:12px 20px;
  color:white;
  font-size:18px;
  border-radius:5px;
  &::placeholder{
    color:white;
  }
}
  
`;

const FilterSection = styled.section`
 max-width:1000px;
  margin:0 auto;
  display:flex;
  gap:10px;
  justify-content:center;
  padding-bottom:20px;
`;
export const Button = styled.button`
  background-color:#FF4343;
  border:none;
  padding:3px 6px;
  border-radius:5px;
  cursor: pointer;
  &:hover{
    background-color:#F22f2f;
  }
`;

