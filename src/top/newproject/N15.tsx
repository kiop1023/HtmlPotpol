import { text } from 'node:stream/consumers'
import React from 'react'
import styled from 'styled-components'
import Color from './Color'
interface Props{
    stateText?:string
}

export const N15:React.FunctionComponent<Props> = ({stateText}) => {
return (
        <Ho>
            <div className='reded' 
            style={{backgroundColor:`${stateText === 'P'? '#54BEEA' : '#CC5642'  } `}}
            > {stateText}</div>
            <div className='Fems'
            
            >{stateText === 'P'?  'Press-Before After Service' : 'Factory-Energy Management System'}</div>
            
            <div className='sksahffk'>
                <div className='fpem'>
                    <div >{stateText === 'P'?  '공장명02' : '공장명01'}</div>
                    
                    <div className='vmfptm'>프레스 400ton-1 (PRESS-013-1111-276)</div>
                    <div >전력 이상이 발생했습니다. 기계를 확인해주세요.</div>
                </div>
                <div className='rksei'>
                    <Color stateColor=' ' text='now' textColor='#010101'  /> 
                </div>
            </div>
            
        </Ho>
)
}
export default N15
const Ho = styled.div`
display: flex;
width: 744px;
height: 120px;
border-radius: 8px;
opacity: 1;
&:hover{
    background-color: #F5F6FA;
    box-shadow: 0px 3px 6px #00000029;
    .sksahffk{
        box-shadow: none;
        background-color: transparent;
    }
    .fpem>div:nth-child(1){
    visibility: hidden;
    }
    .Fems{
       opacity: 1;
    }
}
.rksei{
    padding-right: 24px;
}
.sksahffk{
    padding-top: 20px;
    justify-content: space-between;
    min-width: 696px;
    display: flex;
    background-color: #fff;
    border-radius: 6px;
    box-shadow: 0px 3px 6px #00000029;
}
.Fems{
    padding-top: 20px;
    position: absolute;
    padding-left: 50px;
    opacity: 0;
}
.reded{
    margin-top: 20px;
    /* margin-left: 15px; */
    margin-right: 15px;
width: 24px;
height: 24px;
background: #CC5642 0% 0% no-repeat padding-box;
border-radius: 15px;
opacity: 1;
text-align: center;
color:white;
}
.vmfptm{
text-align: left;
font: normal normal bold 14px/34px NanumGothicOTF;
letter-spacing: 0px;
color: #101010;
opacity: 1;
}

.yellow{
    margin-left: 290px;
    margin-right: 5px;
    margin-top: 6px;
left: 726px;
width: 10px;
height: 10px;
background: var(--unnamed-color-ffc700) 0% 0% no-repeat padding-box;
background: red 0% 0% no-repeat padding-box;
border-radius: 6px;
opacity: 1;
}
.fpem{
    padding-right: 40px;
}
.yel{
    margin-left: 66%;
    margin-right: 5px;
    margin-top: 6px;
left: 726px;
width: 10px;
height: 10px;
background: var(--unnamed-color-ffc700) 0% 0% no-repeat padding-box;
background: red 0% 0% no-repeat padding-box;
border-radius: 6px;
opacity: 1;
}
.yelop{
    margin-left: 66%;
    margin-right: 5px;
    margin-top: 6px;
left: 726px;
width: 10px;
height: 10px;

opacity: 1;
}
.redd{
    margin-left: 10px;
    
    margin-right: 15px;
    text-align: center;
    color: white;
    top: 560px;
left: 330px;
width: 24px;
height: 24px;
    background: #54BEEA 0% 0% no-repeat padding-box;
border-radius: 12px;
opacity: 1;
}
`
