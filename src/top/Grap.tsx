

import React ,{useState} from 'react';
import styled from 'styled-components';
import Mid from './img/Mid.png';
import Dd from './img/Dd.png';
import Logowhite from './img/Logowhite.svg';
import Logoblue from './img/Logoblue.svg';
import ImageContent from './ImageContent';
import Down from './img/Down.png';
import Botom from '../library/Botom';
const Grap = () => {
    const [changeValue, setChangeValue] = useState<boolean>(true)

    console.log(changeValue);
    return (
        <div>
<Grp>
      <img  style={{width:'1940px',height:'320px'} } src={Mid} ></img>
             <div onClick={()=>window.location.href = '/login'}>
             구축사례 
             </div>
            </Grp>
            <Menu>
            <li>전체보기</li>
            <li>프레스 컨트롤러</li>
            <li>loT 장비</li>
            <li>다른카테고리 추가가능</li>
                
            <div>최신순</div>
            </Menu>
        <Ddd>
        <div className='iopop' >
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        <ImageContent/>
        </div>
        </Ddd>
                <Botom />
        </div>
    );
};
export default Grap;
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
        width: 1920px;
        padding-left: 9%;
        padding-top: 30px;
        &>div{
    font-size: 16px;
    font-weight: bold;
    color: blue;
    letter-spacing: -2px;
    word-spacing: 2px;
    background-color: white;
    padding: 8px 30px;
    padding-left: 760px;
    margin: 0px 10px;
        }
        &>li {
    overflow: hidden;
display: block;
text-align: center;
font-size: 15px;
font-weight: bold;
color: black;
border: 2px solid blue;
letter-spacing: -2px;
word-spacing: 2px;
border-radius: 50px;
padding: 8px 27px;
position: relative;
margin: 0px 20px;
&:hover{
&::after{
    opacity: 0.5;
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
const Ddd = styled.div`
    padding-top: 40px;
    padding-left: 10%;
    padding-bottom: 30px;
    .iopop{
         display: flex;
        flex-wrap: wrap; 
    }

`
// position: absolute;
// inset: 0px;
// content: "";
// background-image: linear-gradient(120deg, rgb(79, 91, 213), rgb(150, 47, 191), rgb(214, 41, 118), rgb(250, 126, 30), rgb(254, 218, 117));
// opacity: 0;
// transition: all 0.3s ease 0s;