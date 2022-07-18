import React from 'react'
import styled from 'styled-components'
import ghktkf from './ghktkf.svg';
import fhrh from './fhrh.svg';
import ha from './ha.svg';
import pop from './pop.svg';
import whiteside from './whiteside.svg';
import homt from './homt.svg';
export const Ooooo = () => {
  return (   
            <High>       
<div className='all'>
<ul className='sidemenu'>
            <div className='top'  > <img src={ha} /> 
            ADMIN MODE   
            </div>
            <li  >  
            <img src={homt} />        
            <a >FAS</a>
            </li>
            <li>                
                <a>메인화면</a>        
            </li>
            <li>
                <a>지사/협력사 관리</a>                  
            </li>
            <li>
                <a>업체관리</a>                  
            </li>
            <li>               
                <a>- 업체기본정보 관리</a>
            </li>
            <li >                 
                <a >- 설비정보 관리</a>
            </li>
            <li>                
                <a>- 공장정보 관리</a>        
            </li>
            <li>                
                <a>- 도면 관리</a>        
            </li>
            <li>                
                <a>- 업체별 알림</a>        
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
</High>
)
}
export default Ooooo;
const High= styled.div`
    .dlalwl{
    transform: rotate(90deg);
}
.top{
    padding-top: 10px;
    color: #0039A4;
    font-size: 20px;
    font-weight: bold;
    align-items: center;
    text-align: center;
    background-color:#CFFA61 ;
    width: 250px;
    height: 60px;
}
.top>img{
    width: 18px;
    height: 18px;
}
.all{
    
    display: flex;
    box-shadow: 0 0 1px #7b7b7b;
}
.sidemenu>li {
    display: flex;
    justify-content: space-between;
    padding: 25px  0 10px;
}
.sidemenu li a {
    font-weight: 600;
    text-align: left;
    margin-right: 15px;
    display: block;
    color: black;
    transition: all 0.2s;
    flex-grow: 2;
}
.sidemenu>li>img {
    margin: 0 20px;
}
.sidemenu {
    padding-left: 0px;
    margin: 0;
    height: 935px;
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
.sidemenu>li:nth-child(3){
    padding-left: 60px;
    
}
.sidemenu>li:nth-child(4){
    padding-left: 60px;
    
}
.sidemenu>li:nth-child(5){
    padding-left: 60px;
    
}
.sidemenu>li:nth-child(6){
    padding-left: 60px;
    
}
.sidemenu>li:nth-child(7){
    padding-left: 60px;
    
}
.sidemenu>li:nth-child(8){
    padding-left: 60px;
    
}
.sidemenu>li:nth-child(9){
    padding-left: 60px;
    
}.sidemenu>li:nth-child(10){
    padding-left: 60px;
    
}
`