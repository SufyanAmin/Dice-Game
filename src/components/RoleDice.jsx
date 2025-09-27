import styled from 'styled-components';
const RoleDice = ({roleDice, currentDice}) => {
 
  return (
    <DiceContainer>
      <div className="dice" onClick={roleDice}>
        <img src={`/Dice-Game/images/dices/dice_${currentDice}.png`} alt="dice 1" />
      </div>
      <p>Click on dice to roll</p>
    </DiceContainer>
  )
}

export default RoleDice

const DiceContainer = styled.div`
margin-top: 48px;
display: flex;
flex-direction: column;
align-items: center;

p{
    font-size: 20px;
}

.dice{
    cursor:pointer;
}

.dice img{
  max-width: 200px;
  max-height: 200px;
}
`