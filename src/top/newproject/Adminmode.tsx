import React , {useState} from 'react'
import styled from 'styled-components'
import Ooooo from './SideMenu/Ooooo'
import Sidee from './Sidee'
import Plm from './Plm';
import { MapDate } from './Mop';
import { Pdata } from './Pdata';
export const Adminmode = () => {
return (
    <Fas>
            <div  style={{display:'flex'}} >
        <Ooooo />
        <div>
    <Sidee />
    <div className='opop'>

        <Plm stateColor='black ' text='FAS'  />
        <div style={{display:'flex'}}>
        {MapDate.map((v)=>(
            <Pdata firstWord={v.firstWord} firstText={v.firstText} secondText={v.secondText} fourText={v.fourText} pop={v.pop }one={v.one} lastDate={(v.lastDate - v.firData) }/>
            ))}
            </div> 
        </div>
            <Footer>
                <div className="fot">
                    <div>Level 0</div>
                    <div>Level 1</div>
                    <div>Level 2</div>
                    <div>Level 3</div>
                    <div>Level 4</div>
                    <div>Level 5</div>
                </div>
            </Footer>
    </div>
            </div>
    </Fas>
)
}
export default Adminmode
const Fas = styled.div`
.opop{
    font-size:  24px;
    background-color    : #F4F7FC;
    padding: 47px 40px  0  ;
    width: 1338px;
    height: 797px;
}
`
const Footer = styled.div`
    
    align-self: flex-end;
    background-color: #F5F6FA;
.fot {
    display: flex;
    justify-content: space-around;
    color: white;
}
.fot :hover {
    background-color: blue;
}
.fot>div {
    width: 211px;
    text-align: center;
}
`