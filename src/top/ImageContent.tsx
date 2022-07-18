import React from 'react'
import styled from 'styled-components'
import Dd from './img/Dd.png';
//rafce

const ImageContent = () => {
  return (
    <BaseComponent>
        <div className='viewContent' style={{position:'absolute'}}>
    
            <div style={{}}>00업체 000내용 개선 사례</div>
            <div style={{fontSize:'14px', color:'white'}}>2021.03.11</div>
        </div>
    </BaseComponent>
  )
}

export default ImageContent

const BaseComponent = styled.div`
    display: flex;
    flex-wrap: wrap;
    width: 496px;
    height: 360px;
    position: relative;
    background-image: url(${Dd});
    z-index: 0;
    margin: 5px;
&:hover{
    .viewContent{
        opacity: 1;
    }
}

.viewContent{
    position: relative;
    width: 100%;
    height: 100%;
    opacity: 0;

    &::after{
        content: '';
        position: absolute;
        width: 100%;
        height: 100%;
        opacity: 0.4;
        background-color: blue;
        top: 0;
        z-index: -1;

    }
  &>div{
      z-index: 10;
  }
}


    &>div>div:nth-child(1){
        padding-top: 160px;
        padding-left: 100px;
        color:#FFFFFF;
        font-size: 24px;
        font-weight: bold;
    }
    
    &>div>div:nth-child(2){
  padding-top: 120px;
        padding-left: 200px;
        color:#FFFFFF;
        font-size: 24px;
        font-weight: bold;
    }
`
