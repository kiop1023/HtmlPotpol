import React,{useState} from 'react'
import styled from 'styled-components'

interface IProps {
    stateText?:string
    firstWord: string
    firstText: string
    secondText: string
}
export const Map:React.FunctionComponent<IProps> = ({firstWord, firstText, secondText,stateText}) => {
    const [changeValue, setChangeValue] = useState<boolean>(false)
    console.log(changeValue);
  return (
        <Over>
                <div className='boxx'>
                    <div style={{display:'flex' }}>
                        <div 
                        style={{backgroundColor:
                            `${changeValue? 
                                firstWord === 'P'? '#54BEEA' :
                                firstWord === 'R'? '#4AA261' :
                                firstWord === 'C'? '#E79F3C' :
                                firstWord === 'A'? '#6963B0' :
                                firstWord === 'F'? '#cc5642' : ''
                            
                                : '#D5D7E3'}`
                        }}
                        className='dksgkrhtlvj'>{firstWord}</div>   
                        <div className='whwutek'></div>
                        <div style={{display:'flex',flexDirection:'column',justifyContent:'center'}}>
                            <div className='font'>{firstText}</div>
                            <div className='fonon'>{secondText}</div>
                        </div>
                    </div>
                    <button className='akdgka' style={{ color:`${changeValue? 'white':'#5A607F'}`     ,backgroundColor:`${changeValue? '#0058FF':'#FFFFFF'}`}} onClick={()=>setChangeValue(!changeValue)}>
                    {changeValue? 'OPEN' : '구독하기'}
                    </button>
                </div>
        </Over>
  )
}
export default Map
const Over = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-sizing: border-box;
    padding: 0 30px;
    .fonon{
    font-size: 12px;
    margin: 0;
    /* margin-top: 13px; */
    opacity: 0.7;
    
}
.akdgka{

    position: relative;
}
    .font{
    color: #171725;
    font-size: 18px;
    font-weight: 600;
    font: 15px;
    letter-spacing: 0.1px;
color: #171725;
}
    .dksgkrhtlvj1{
    margin: 5px 0 0 10px;
    width: 42px;
    height: 42px;
    font-size: 30px;
    background: #D5D7E3  ;
    opacity: 1;
    text-align: center;
    letter-spacing: 0.21px;
    color: #F5F6FA;
    opacity: 1;
    border-radius: 100px;

    }
    .boxx{
        padding: 20px 0 0 0;
        display: flex;
        justify-content: space-between;
    }
    .fas{
        font-size: 18px;
        width: 410px;
        height: 440px;
        background-color: #FFFFFF;
        box-shadow: 0px 1px 4px #15223214;
        border-radius: 6px;
    }
.dksgkrhtlvj{
    
    margin: 5px 0 0 10px;
width: 42px;
height: 42px;
background: #54BEEA;
opacity: 1;
text-align: center;
font-size: 30px;
letter-spacing: 0.21px;
color: #F5F6FA;
border-radius: 100px;
}
.akdgka{
    width: 77px;
    height: 27px;
    color: #5A607F;
    background-color: #FFFFFF;
    border: 1px solid #D7DBEC;
    border-radius: 4px;
    opacity: 1;
    margin: 10px 0 0 0 ;
}
`