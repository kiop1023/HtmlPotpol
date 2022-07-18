import React , {useState} from 'react'
import Color from './Plm';
import Plm from './Plm';
import styled from 'styled-components'
import { Rn } from './Rn';
import Map from './Map';
import { SystemLinkData } from './Ar';
export const Hk = () => {
    const [changeValue, setChangeValue] = useState<boolean>(false)
    console.log(changeValue);
  return (
    <Over>
        <div style={{padding: '0 0 0 0'}}>
            <div className='fas'>
                    <Plm stateColor='red ' text='FAS 연동 솔루션'  /> 
    
                {SystemLinkData.map((v)=>(
                                <Map firstWord={v.firstWord} firstText={v.firstText} secondText={v.secondText}/>
                                ))}
                            <div>
                            </div>
                        </div>
    </div>
    </Over>
  )
}
export default Hk
const Over = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-sizing: border-box;
    .fonon{
    font-size: 12px;
    margin-top: 5px;
    opacity: 0.7;
}

    .font{
    color: #171725;
    font-size: 18px;
    font-weight: 600;
    font: 15px;
    letter-spacing: 0.1px;
color: #171725;
}

    .boxx{
        display: flex;
    }
    .fas{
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