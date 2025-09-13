import React from 'react'
import styled from 'styled-components';
import { BASE_URL, Button } from '../../App';
const SearchFood = ({data}) => {
  return (
     <FoodSection>
        <FoodCards>
          {data?.map((food,i)=><FoodCard key={i}>
            <div className='food_image'>
                <img src={BASE_URL + food.image} alt="" />
            </div>
            <div className="food_info">
                <div>
                    <h3>{food.name}</h3>
                    <p>{food.text}</p>
                </div>
                <Button className='btn'>${food.price.toFixed(2)}</Button>

            </div>
          </FoodCard>)}
        </FoodCards>
    </FoodSection>
  )
}

export default SearchFood;
const FoodSection = styled.section`
  height:calc(100vh - 170px);
  background-image:url("/bg.png");
  background-size:cover;
  display:flex;
  align-items:center;
  justify-content:center;
`;
const FoodCards = styled.section`
    display:flex;
    justify-content:center;
    align-items:center;
    gap:20px;
    flex-wrap:wrap;
    
`;
const FoodCard = styled.div`

  background-color: rgba(255, 255, 255, 0.3); /* Example: semi-transparent white */
  backdrop-filter: blur(15px); /* Adjust the blur radius as needed */
  display:flex;
  background-color:transparent;
  width:330px;
  height: 200px;
  border:1px solid white;
  border-radius:10px;
  justify-content:center;
  align-items:center;
  gap:4px;
  .food_info{
    display:flex;
    flex-direction:column;
    gap:14px;
    
    h1{
      font-size:15px;
      
    }
    p{
      font-size:12px;
      margin-top:3px;
    }
    .btn{
      width:100px;
    
    }
  }
`;