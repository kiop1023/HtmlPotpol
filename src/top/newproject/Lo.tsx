import React , {useState}from 'react'
import styled from 'styled-components'
import Plm from './Plm'
import Color from './Color'
import N15 from './N15'
import ghktkf from './ghktkf.svg';
import whiteside from './whiteside.svg';
import ha from './ha.svg';
import fhrh from './fhrh.svg';
import homt from './homt.svg';
import pop from './pop.svg';
import Hk from './Hk';
import Sidee from './Sidee'
import { SystemLinkData } from './Ar'
export const Lo = () => {
return (
    <Page >
        <Side>    
            <High>       
<div className='all'>
<ul className='sidemenu'>
            <div className='top'  > <img src={fhrh}   / >
            </div>
            <li  >  
            <img src={homt} />        
            <a >FAS</a>
            </li>
            <li>
                <a>메인화면</a>                  
            </li>
            <li>
                <a>기본정보</a>                  
            </li>
            <li>               
                <a>- 공장정보</a>
            </li>
            <li >                 
                <a >- 설비정보</a>
            </li>
            <li>                
                <a>알림</a>        
            </li>
            <li className='gjrkrdla'>
                <img src={pop}/>
                <a>P-BAS</a>
                <img  className='dlalwl' src={ghktkf} style={{}} />
            </li>
            <li>
            <img src={pop}/>
                <a >R-BAS</a>
                <img className='dlalwl' src={ghktkf} />
            </li>
            <li >
                <img src={whiteside} />
                <a >C-BAS</a>
                <img className='dlalwl' src={ghktkf}  />
            </li>
            <li>
            <img src={pop}/>
                <a >A-BAS</a>
                <img className='dlalwl' src={ghktkf}  />
            </li>
            <li>
            <img src={pop}/>
                <a >F-EMS</a>
                <img  className='dlalwl' src={ghktkf} />
            </li>
    <li>
        <img src={ha} />
                <a>Settings</a>
                <img className='dlalwl' src={ghktkf}   />
            </li>
        </ul>
</div>
</High></Side>
        <div>
            <Top>   <Sidee /></Top>
            <Over>
                <div style={{fontSize:'27px' , fontWeight: '800',paddingBottom:'25px'}}>
                    Overview
                </div>
                <div style={{display:'flex'}}>
                    <div className='white'>
                        <Plm stateColor='red ' text='실시간 알림 현황'  /> 
                        <div className='ahfmsekrndy'>
                            <Color stateColor='yellow ' text='예지보전'  /> 
                            <Color stateColor='orange ' text='에러'  /> 
                            <Color stateColor='red ' text='긴급'  /> 
                            <Color stateColor='gray ' text='일상점검'  /> 
                        </div>
                        <div style={{padding:'30px 0 0 30px',boxSizing:'border-box'}}>
                            <div style={{padding:'0 0 20px 0'}}>
                            <N15 stateText='F'/>
                            </div>
                            <div style={{padding:'0 0 20px 0'}}>
                            <N15 stateText='F' />
                            </div>
                            <N15 stateText='P' />         
                        </div>
                    </div>
                    <div style={{padding: '0 0 0 20px'}}>
                        <Hk />
                        <div className='dlqp'>
                            <Plm stateColor='blue ' text='이벤트&공지사항'  /> 
                        </div>
                        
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
            </Over>
        </div>
    </Page>
  )
}
export default Lo;
const High = styled.div`

    .dlalwl{
    transform: rotate(90deg);
}
.top{
    padding-bottom: 19px;
}
.all{
    
    display: flex;
    box-shadow: 0 0 1px #7b7b7b;

}
.sidemenu>li {
    
    display: flex;
    justify-content: space-between;
    padding: 25px  0 18px;
}

.sidemenu li a {
    text-align: left;
    padding-left: 10px;
    margin-right: 15px;
    display: block;
    color: black;
    transition: all 0.2s;
    flex-grow: 2;
}
.sidemenu>li>img {
    margin: 0 30px;
}

.sidemenu {
    padding-left: 12px;
    
    height: 867px;
width: 250px;
}

.sidemenu>li>a {
    font-size: 15px;
}

.sidemenu>li>a {
    transform: all .35s;
}

.sidemenu>li:hover {
    font: bold;
    background-color: rgba(76, 99, 230, 0.1);
    border-left : 3px solid #0058FF;
}

.sidemenu>li:hover>a {
    color: rgb(74, 74, 202);
}
    

`
const Page = styled.div`
    height: 900px;

    display: flex;
`
const  Side = styled.div`
height: 900px;
width: 250px;
    
`
const Top = styled.div`
width: 1350px;
height: 68px;
    background-color: #fff;
`
const Over = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: calc(100% - 68px);
    padding: 47px 40px  0  ;
    background-color    : #F4F7FC;
    box-sizing: border-box;
    .whwutek{
    margin-left: 15px;
}
    .white{
        width: 840px;
        height: 666px;
        background-color: #FFFFFF;
        box-shadow: 0px 1px 4px #15223214;
        border-radius: 6px;
    }
    .dlqp{
        width: 410px;
        height: 206px;
        background-color: #FFFFFF;
        box-shadow: 0px 1px 4px #15223214;
        border-radius: 6px;
        margin-top: 20px;
    }
    .ahfmsekrndy{
    justify-content: flex-end;
    padding-top: 15px  ;
    padding-right: 66px;
    display: flex;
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