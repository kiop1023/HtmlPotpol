    import React from 'react'
    import styled from 'styled-components'
    import Mid from './img/Mid.png';
    import Dd from './img/Dd.png';
    import Left from './img/Left.png'
    import Logowhite from './img/Logowhite.svg';
    import Right from './img/Right.png';
    import Logoblue from './img/Logoblue.svg';
    import Down from './img/Down.png';
    import Ad from './img/Ad.png';
    export const Rncnr = () => {
    return (
        <div>

                    
        <BaseComponent>
            <img style={{height:'30px'  }} src={Logoblue} />
                <div>
                    <div className='potogra'><img width={'20px'} height={'20px'} src={Ad}></img></div>
                        <li>Logout</li>  
                        <li>admin01</li>
                    </div>
                </BaseComponent>

                <Section>

                <ul className='Sidemenu'>
            <li>홈페이지관리</li>
            <li>구축 사례 관리</li>
            <li>제품소개 관리</li>
            <li>제스텍 ERP</li>
            <li>협력 업체 관리</li>
        </ul>
                    
                 <div className='oooo'> 구축 사례 관리 </div>  
                 <div className='ooop'></div>
                </Section>
                 <div>구축 사례 등록 </div>
      

                
        </div>
    )
    }
    const BaseComponent = styled.div`
        display: flex;
        justify-content: space-between;
        padding: 0 76px 0 80px;
        width: 100%;
        box-sizing: border-box;
        height: 80px;
        list-style: none  ;
        box-shadow: 0px 3px 6px #00000029;
        opacity:1;
        align-items: center;
        &>div{
            display: flex;
            padding-top: 23px;

        }
        &>div>li{
            padding-top: 10px;
            margin-left: 5px;
            color: #191919;
        }
        &>div>li:hover{
            color: #0029DF;
        }
        &>div>li:nth-child(3){
            color: #191919;
            margin-left: 20px;
            opacity: 1;  
            text-shadow: 2px 1px 1px gray;

            }
            &>div>li:nth-child(3){
            
            padding: 7px 13px;
            background-color: #454545;
            color: #ffffff;
            box-shadow: 1px 0 3px gray;
            margin-bottom: 30px;
            margin-top: 0px;

            }
    
        .potogra{
            padding-top: 12px;
        }
        `

        
    const Section = styled.div`
        display: flex;
        

        .Sidemenu{
        width: 300px;
        height: 850px;
        background-color: #f1f1f1;
        margin: 0;
        padding: 50px 0 0 0px;

            
    list-style: none;
        }
.Sidemenu>li {
    display: block;
    font-size: 16px;
    color: black;
    padding: 10px 5px;
    transition: all 0.2s;
    background-color: #f1f1f1;
}
.Sidemenu>li:hover {
    background-color: blue;
    color: white;
}
    .oooo{
        width: 140px;
        margin-top: 2%;
        margin-bottom: 43%;
        display: flex;
        color: white;
        text-align: center;
        font-weight: bold;
        background-color: blue;
        align-items: center;

    }
    .ooop{
        border-bottom: 1px solid blue; 
        width: 100%;
        margin-top: 2%;
        margin-bottom: 43%;
        padding-bottom: 0%;
    }
    `
    

    