import React ,{useState} from 'react';
import styled from 'styled-components';
import Mid from './img/Mid.png';
import Dd from './img/Dd.png';
import Left from './img/Left.png'
import Logowhite from './img/Logowhite.svg';
import Right from './img/Right.png';
import Logoblue from './img/Logoblue.svg';
import Down from './img/Down.png';
import Botom from '../library/Botom';
export const En = () => {
  return (
    <div>
<Grp>
        <img  style={{width:'1940px',height:'320px'} } src={Mid} ></img>
            <div onClick={()=>window.location.href = '/'}>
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
                    <h2>(주)제스텍 주요 연혁</h2>
                    </Name>
                <Line>
                    <div className='liop'></div>
                    <div className='cirltwotwo'>

                        <div className='cirle'></div>
                        <div className='twotwo'>2022</div>
                    </div>
                    <div className='twoone'>
                        <li>02월-2020년 스마트팩토리 구축사업 진행25건 완료 </li>
                        
                        <li>01월- Smart Factory lCT 모듈 개발 시작</li>
                        <li>01월- 기업 부설 연구소 설립</li>
                    </div>
                    <div className='cirltwotwoleft'>

                    <div className='twotwoleft'>2020</div>
                    <div className='cirleleft'></div>
                    </div>

                    <div className='twooneleft'>
                   
                        <li>2020년 스마트팩토리 구축 사업 진행25건 - 08월 </li>
                        <li>JNH프레스 전용 컨트롤러 개발 및 공급 - 05월</li>
                    </div>
                    <div className='cirltwotwo'>

                        <div className='cirle'></div>
                        <div className='twotwo'>2019</div>
                    </div>
                    <div className='twoone'>
                  
                        <li>02월-2020년 스마트팩토리 구축사업 진행25건 완료 </li>
                        
                        <li>01월- Smart Factory lCT 모듈 개발 시작</li>
                        <li>01월- 기업 부설 연구소 설립</li>
                    </div>
                    <div className='cirltwotwoleft'>

                        <div className='twotwoleft'>2018</div>
                        <div className='cirleleft'></div>
                        </div>

                        <div className='twooneleft'>

                            <li>한일너클프레스 전용 컨트롤러 개발 및 공급 - 11월 </li>
                            <li>SPMS Web 기반 스트리밍 모니터링 서비스 시작 - 10월</li>
                            <li>CT 프레스 주변장치 개발 시작 - 10월 연구 전담부서 설립 - 10월</li>
                            <li>PMS, MES 개발 시작 - 01월</li>
                            <li>ICT 프레스 컨트롤러 SPMS 정식 명칭 사용 및 상용화 시작 - 01월</li>
                            
                        </div>
                        <div className='cirltwon'>
                            
                        <div className='cirltwotwo'>

                        <div className='cirle'></div>
                        <div className='twotwo'>2017 ~ 2014</div>
                    </div>
                            </div>
                    <div className='twoone'>
                  
                        <li>2017년 11월 - ICT 프레스 컨트롤러 라인화 ㈜한xxxx 구성 시연회 완료 (7대 라인)</li>
                        
                        <li>2017년 06월 - ICT 프레스 컨트롤러 ㈜심팩 시연회 완료 (단일 제품)</li>
                        <li>2017년 02월 - ICT 프레스 컨트롤러 개발</li>
                        <li>~</li>
                        <li>2014년 02월 - ICT 프레스 컨트롤러 개발</li>
                    </div>
                    <div className='cirltwotwoleft'>

<div className='twotwoleft'>2013</div>
<div className='cirleleft'></div>
</div>

<div className='twooneleft'>

    <li>㈜심팩, 마이다프레스, 국일정공 전용 디지털 프레스 컨트롤러 공급 - 06월</li>
    <li>프레스 주변장치(미스피드, 하사점검출장치, 로드셀) 컨트롤러 공급 - 06월</li>
    <li>법인 설립 - 05월</li>
    
</div>

                         

                    </Line>   
 
        <Botom />
  

    </div>
  )
}

export default En;

const Grp = styled.div`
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
top: 22%;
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
const Line = styled.div`
    
    padding-bottom: 130px;
.liop{
    border-left: 3px solid gray;
    height:102%;
    left: 50%;
 position: absolute;
}
.cirltwotwo{
    display: flex;
    position: relative;
    margin-left: 110px;
    justify-content: center;
}
.cirltwotwoleft{
    
    display: flex;
    position: relative;
    justify-content: center;
    margin-right: 90px;
}

.cirle{
    width: 16px;
    height: 16px;
    border-radius: 100%;  
    background-color  :blue ;
    color: blue;
    margin-top:20px;
}
.twotwo{
    color:blue;
    font-weight: bold;
    font-size: 27px;
    margin: 0 16px;
    font: normal normal bold 32px/47px Noto Sans CJK KR;
}
.twoone{
    
    list-style: none;
    color: #000000;
    font: normal normal normal 16px/30px Noto Sans CJK KR;;
    display: flex;
    flex-direction: column;

    
    &>li{
        width: 870px;
        position: relative;
        left: calc(50% + 24px);
    }     
}
.twotwoleft{
    font-weight: bold;
    font-size: 27px;
    
    margin: 0 10px;
    color: blue;
    font: normal normal bold 32px/47px Noto Sans CJK KR;

}
.cirleleft{
    
    margin-top:18px;
    width: 16px;
    height: 16px;
    border-radius: 100%;
    background-color: blue;
    color: blue;
    
}

.twooneleft{

    list-style: none;
    color: black;
    text-align: right;
    display: flex;
    flex-direction: column;
    font: normal normal normal 16px/30px Noto Sans CJK KR;;
        &>li{
            position: relative;
            right: calc(50% + 16px);
        }
}
.cirltwon{
    margin-left: 120px;
}

`



