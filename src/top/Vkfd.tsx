import React from 'react'
import styled from 'styled-components';
import Mid from './img/Mid.png';
import Dd from './img/Dd.png';
import Logowhite from './img/Logowhite.svg';
import Logoblue from './img/Logoblue.svg';
import ImageContent from './ImageContent';
import Down from './img/Down.png';
import Botom from '../library/Botom';
import Hed from '../library/Hed';
export const Vkfd = () => {
  return (
    <div>
        <Grp>

        <img  style={{width:'1940px',height:'320px'} } src={Mid} ></img>
             <div onClick={()=>window.location.href = '/login'}>
             회사소개

             </div>
        </Grp>
        <Menu>
                <li >인사말</li>
                <li>회사 연혁</li>
                <li>인증 현황</li>
                <li>찾아오시는 길 </li>     
                </Menu>
                 
            <Name>
                    <h2>기업/기술 인증현황</h2>
                    </Name>
                    <Midon>

        <div>
        산업용 SMPS(발전기를 이용한 전원 공급기) [등록] 2건<br></br> 
        진동 주파수를 이용한 간접 로드셀 측정방식
         [등록] 1건<br></br> 프레스 슬라이드 제어를 위한 슬라이드 조절장치 
         [등록] 1건<br></br> DIY 조립 타일형 LED 제어 모듈 
        [등록] 1건<br></br> 금형 관리 장치 및 서버 [출원] 1건



        </div>



                    </Midon>
        <Poto>

        <img  style={{width:"240px", height:"350px"}}  src={Dd} />
        
        <img  style={{width:"240px", height:"350px"}}  src={Dd} />
        <img  style={{width:"240px", height:"350px"}}  src={Dd} />
        <img  style={{width:"240px", height:"350px"}}  src={Dd} />
        <img  style={{width:"240px", height:"350px"}}  src={Dd} />
        </Poto>



    <Botom />
    </div>
  )
}
export default Vkfd;  

const Grp   =  styled.div`
    position: relative;
    flex-wrap: wrap;
    display: flex;
    height: "20vh",  ;
    width: "20vw",;
    font-size: 45px;
    font-weight: bold;
    &>div{
        
    padding: 0px 0px;
    text-align: center;
    font-size: 50px;
    text-shadow: 2px 2px 5px gray;
    color: white;
    position: absolute;
    top: 20%;
    left: 45%;
    }


`
const Menu = styled.div`
display: flex;
width: 1270px;
padding-left: 30%;
padding-top: 30px;
&>div{
font-size: 16px;
font-weight: bold;
color: blue;
letter-spacing: -2px;
word-spacing: 2px;
background-color: white;
padding: 8px 30px;
padding-left: 650px;
margin:  20px;
}
&>li {
    overflow: hidden;
display: block;
text-align: center;
font-size: 18px;
font-weight: bold;
color: black;
border: 2px solid blue;
letter-spacing: -2px;
word-spacing: 2px;
border-radius: 50px;
padding: 8px 30px;
position: relative;
margin: 0px 20px;

&:hover{
&::after{
    
    opacity: 1;
}
}
}
&>li::after{
content: "";
position: absolute;
right: 0;
top: 0;
width: 100%;
height: 100%;
background: blue;
box-shadow: 0 0 20px rgba(0, 0, 0, 0.7);
opacity: 0;
z-index: -1;
transition: all 0.6s ease;

}
`
const Name = styled.div`
font-size: 20px;
margin-left: 43%;
font-weight: bold;

`


const Midon = styled.div`
  padding-top: 30px;
  padding-bottom: 10px;
  text-align: center;
`
  
const Poto = styled.div`                
  
    display: flex;
    /* flex-wrap: wrap; */
  top: 880px;
left: 192px;
width: 240px;
height: 350px;

`