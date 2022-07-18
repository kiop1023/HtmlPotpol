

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
    const Ptwo = () => {
        const [changeValue, setChangeValue] = useState<boolean>(false)
        console.log(changeValue);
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
                    <h2>인사말</h2>
                    </Name>
                        <Ddd>
            <div>
            <img  style={{width:'620px',height:'415px'} } src={Dd} ></img>
        <div>
            <Miop>
        <img  style={{height:'40px'  }} src={Logoblue} ></img>
            <div style={{width:'760px',height:'192px'}}>
            주식회사 제스텍은 2013년 설립되었으며, 프레스 제어 시스템 기술 개발 및 관련 제품을 개발하고 판매하는 회사입니다.<br></br><br></br> 4차 산업혁명(Industry 4.0) 시대에 발맞춰 모든 제품군을 ICT 융합을 통해 응용할 수 있는 제품군을 지속해서 개발 및 업데이트를 진행하고, 꾸준한 R&D 투자로 시대의 흐름에 앞서기 위해 최선을 다하고 있습니다.<br></br><br></br>자사는 프레스 부분에서는 국내 프레스 제조회사 70% 이상 점유하여 직접적으로 제어 부분을 담당하고 있으며, 그 밖에 오버홀(프레스 수리) 사업까지 확장하여 시장 점유를 지속해서 늘려가고 있습니다.<br></br><br></br> 산업계의 자동차 및 전자 제품 부품 생산 업체를 대상으로 스마트 팩토리 구축을 위한 비즈니스 모델을 지속해서 신규 개발하여 현시대의 스마트팩토리를 현실화시킬 수 있도록 노력하고 있으며, 현재는 프레스 공정에 관련된 스마트 팩토리 구축 부분에 대해 선두주자로 자리매김하고 있습니다.<br></br><br></br>앞으로 시대의 흐름에 뒤처지지 않도록 지속적인 R&D 투자 및 주요 제품 국산화 등을 목표로 지속해서 발전해 나가겠습니다.
            </div>
            </Miop>
            </div>   
            </div>
            <div className='soild' ></div>
            </Ddd>
            <Name>
            <h1>비전</h1>
            </Name>
            <Spopo>
            <Section>
            <img style={{width:'500px',height:'320px'}} src={Left}></img>
            <div>
            H/W
            </div>
        </Section>
            <Twosection>
            <img style={{width:'500px',height:'320px'}} src={Right}></img>
            <div>
            S/W
            </div>
            </Twosection>
            </Spopo>
            <Last>
            <div>
            하드웨어와 소프트웨어 기술력의 밸런스를 통해 새로운 가치를 창출
            </div>
            </Last>
                    <Botom />
            </div>
        );
    };
    export default Ptwo;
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
            width: 1250px;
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
        margin: 0px 20px;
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
    const Ddd = styled.div`   
        .soild{
        border-bottom: solid 1px gray; 
        margin:  1% 10%;
        
    }
    &>div{
        display: flex;
        padding-left: 270px;
        padding-top: 30px;
    }
    `

    const Name = styled.div`
        font-size: 20px;
        margin-left: 46%;
        font-weight: bold;

    `
    const Miop = styled.div`
        text-align: left;
        padding-left: 50px;
        color: #000000;
        font: 16px;
        &>div{
            padding-top: 50px;
        }
    `
    const Spopo = styled.div`
        display: flex;
        padding-left: 100px;
    `
    const Section = styled.div`
        display: flex;
        width: 412px;
    height: 412px;
        font-size: 45px;
        font-weight: bold;
        padding-top: 40px;
        padding-left: 23%;
        &>div{
        padding: 0px 0px;
        text-align: center;
        font-size: 50px;
        text-shadow: 2px 2px 5px gray;
        color: white;
        position: absolute;
            top: 140%;
        left: 35%;
        }
    `
    const Twosection = styled.div`
        display: flex;
        width: 412px;
    height: 412px;
        font-size: 45px;
        font-weight: bold;
        padding-top: 40px;
        padding-left: 0%;
        &>div{
            
        padding: 0px 0px;
        font-size: 50px;
        text-align: center;
        text-shadow: 2px 2px 5px gray;
        color: white;
        position: absolute;
            top: 140%;
        left: 57%;
        }
    `

    const Last = styled.div`
    padding-top: 50px;
    padding-bottom: 80px;
        font-size: 40px;
        font-weight: bold;
        padding-left: 15%;
        color: #0029DF;

    `
