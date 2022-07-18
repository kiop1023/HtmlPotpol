import React from 'react'
import styled from 'styled-components'

import Dd from './img/Dd.png';
import Mid from './liimg/Mid.png';
import Left from './img/Left.png'
import Right from './img/Right.png';
import Logowhite from './liimg/Logowhite.svg';
import Down from './img/Down.png';
export const Botom = () => {
  return (
    <div>
    <Bottoom>
                <div className='tl' >
        <div className='C' >
            <div>(주)제스텍</div>
            <div>대표: 박필석</div>
        </div>
        <div className='A' >
            <div>사업자등록번호: 139-05-08743</div>
            <div>주소: 인천 남동구 청능대로 486번길 90(고잔동)</div>
        </div>
        <div className='A'>
            <div>TEL:(032)446-9966</div>
            <div>FAX: 032-4460-9965</div>
            <div>E-mail: 0000@000.co.kr</div>
        </div>
        <div className='B'>
            <div>본 사이트의 컨텐츠는 저작권번의 보호를 받는 바</div>
            <div>무단 전체,복사,배포 등을 금합니다.</div>
            <div>Copyright(c) (주)제스텍.All rights reserved.</div>
        </div>
        </div>
            <img  style={{width:'100px'} } src={Logowhite} ></img>
        </Bottoom>
              
    
        </div>
     
  )
}



export default Botom;


const Bottoom = styled.div`

    display: flex;
    justify-content: space-around;
    align-items: center;

    background-image: url(${Mid});
    height: 200px;
    background-color: #333333;
    color: white;

.tl{
    
    display: flex;
    height: 100px;
    font-size: 13px;
    ;
}

.A{    

    padding: 0 20px;
    display: flex;
    font-size: 12px;
    flex-direction: column;
    justify-content: space-between;
    border-right: 1px solid #fff;
    box-sizing: border-box;

}
.B{    

padding: 0 20px;
display: flex;
font-size: 12px;
flex-direction: column;
justify-content: space-between;
box-sizing: border-box;

}
.C{
    font-size  :  12px;
    font-weight: bold;
    padding: 0 20px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border-right: 1px solid #fff;
    box-sizing: border-box;
}
`