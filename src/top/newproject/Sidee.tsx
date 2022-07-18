import React from 'react'
import styled from 'styled-components';
import fhrh from './fhrh.svg';
import Set from './Set.svg';
import whiteside from './whiteside.svg';
import homt from './homt.svg';
import pop from './pop.svg';
import tpwhd from './tpwhd.svg';
import ghktkf from './ghktkf.svg';
import ha from './ha.svg';
import N15 from './N15';
import Color from './Color';
import Clock from './Clock';
export const Sidee = () => {
  return (


    <Tkwkd>
    <div className='ajfl'>
            <header>
                <nav>
                    <div className='headermenu'>

                        <div ><Clock/></div>
                   <div > <img src={tpwhd} width="20px" / ></div>
                        <div>홍아무개</div>
                        <div className='gkrltlfgdj'>
                        <img  src={ghktkf}   />
                        </div>

                    </div>
                </nav>
            </header>
            </div>
    </Tkwkd>
)
}
export default Sidee
const Tkwkd = styled.div`
background-color: #CFFA61;
width: 850px;
height: 70px;
/* background: #FFFFFF 0% 0% no-repeat padding-box; */
box-shadow: 0px 1px 4px #15223214;
opacity: 1;


padding-left: 40%;
.ajfl{
    
    text-align: right;
padding-top    :  20px;
margin-left: 350px;

}
.headermenu{
                
        display: flex;
         ustify-content: space-between; 

         
    &>div:nth-child(1){
        font: var(--unnamed-font-style-normal) normal var(--unnamed-font-weight-bold) var(--unnamed-font-size-14)/var(--unnamed-line-spacing-15) var(--unnamed-font-family-nanumgothicotf);
letter-spacing: var(--unnamed-character-spacing-0-1);
color: var(--unnamed-color-171725);
text-align: left;
font: normal normal bold 14px/15px NanumGothicOTF;
letter-spacing: 0.1px;
color: #171725;
opacity: 1;


}   
    &>div:nth-child(3){
        padding-left: 90px;
        font: var(--unnamed-font-style-normal) normal var(--unnamed-font-weight-bold) var(--unnamed-font-size-14)/var(--unnamed-line-spacing-15) var(--unnamed-font-family-nanumgothicotf);
letter-spacing: var(--unnamed-character-spacing-0-1);
color: var(--unnamed-color-171725);
text-align: left;
font: normal normal bold 14px/15px NanumGothicOTF;
letter-spacing: 0.1px;
color: #171725;
opacity: 1;
    }
    }
    .gkrltlfgdj{
        margin-right: 20px;
         transform: rotate(90deg) 
    }
`