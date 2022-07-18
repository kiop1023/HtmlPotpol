import React from 'react'
import styled from 'styled-components';
import Iot from './Iot logo.png';
import Dd from './Dd.png';
import Fac from './Fac.svg';
import Set from './Set.svg';
export const Newtlqclf = () => {
  return (
    <div>
        <Page>

        <div className='potogram'>

        <img   src={Iot} ></img>

        </div>
          {/* <div className='imgnoe'> */}
        <div className='lop'></div>
        <div className='the'>
       

        {/* </div> */}
        <div  className='Set'>

<img onClick={()=>window.location.href = '/N20'}      src={Set}></img>
      </div>
          </div>
        <BaseComponent>
        <div className='for'>
          <img  style={{ }} src={Fac}></img>
        <div className='move'>

        <div className='fact'>Factory</div>
        <div className='ad'>Admin</div>
        <div className='sy'>System</div>
        </div>
        </div>
        <Poss>
            <div>
 <div className='one'>
        <div className='login'>
            <form>
                <p >Sign in</p>
                <div>

                <input placeholder="아이디를 입력해주세요."></input>
                <input placeholder="비밀번호를 입력하세요."></input>

                <nav>
                <div >Sign in</div></nav>
                </div>
            </form>
            <div className='bottom'>비밀번호를 잊어버리셨나요?</div>
        </div>
                <div className='sideside'>Factory Admin System</div>
    </div>
    </div>
                </Poss>
                {/* <div className='side'>Factory Admin System</div> */}

        </BaseComponent>
        </Page>




    </div>
  )
}
export default Newtlqclf;


const Page = styled.div`
  display: flex;
      .potogram{
        position: absolute;
        bottom: 0%;
        top: 802px;
        left:56px;
        width:139px;
        height:58px;
      }
      .imgnoe{
        top: 805px;
      left: 56px;
      width: 190px;
      height: 58px;
          margin: 30px 30px;
      margin-top: 40%;
    }
    .the{
      position: absolute;
      top: -3px;
left: 650px;
width: 950px;
height: 906px;
background: var(--unnamed-color-0058ff) 0% 0% no-repeat padding-box;
background: #0058FF 0% 0% no-repeat padding-box;
mix-blend-mode: screen;
opacity: 1;
    }
    .lop{
      position: absolute;
      top: -3px;
left: 450px;
width: 1150px;
height: 906px;
background: var(--unnamed-color-0058ff) 0% 0% no-repeat padding-box;
background: #0058FF 0% 0% no-repeat padding-box;
mix-blend-mode: multiply;
opacity: 1;
    }
    .Set{
      
      position: absolute;
  top: 770px;
left: 808px;
width: 24px;
height: 24px;
background: #7EAAFF 0% 0% no-repeat padding-box;
box-shadow: 0px 3px 6px #00000029;
border-radius: 4px;
opacity: 1;
text-align: right;
}

`


const BaseComponent = styled.div`
       display: flex;
        top: -1;
        margin-left: 250px;
        /* left: 250px; */
        box-sizing: border-box;
        
        min-width:1350px;
        height:903px;
        background-image: url(${Dd});
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
    .fact{
      
      
          top: 583px;
          left: 304px;
          width: 66px;
          height: 23px;
        }
    .ad{
        padding-left: 80px;
    }
    .sy{
          padding-left: 160px;
    }
        .move{
          
          justify-content: space-around;
          
      position: absolute;
          
          text-align: right;
          display: flex;
          font: var(--unnamed-font-style-normal) normal 300 20px/23px var(--unnamed-font-family-nanumgothicotf);
letter-spacing: var(--unnamed-character-spacing-0);

font: normal normal 300 20px/23px NanumGothicOTF;
letter-spacing: 0px;
color: #FFFFFF;
opacity: 1;
        }
    .for{
      top:339px;
      left:304pX;
      width: 522px;
      height:223px;
      position: absolute;
      
    }
.sideside{

  transform: rotate(180deg) ;
  writing-mode: vertical-lr;
  padding-right: 50px;
  text-align: center;
  font: var(--unnamed-font-style-normal) normal var(--unnamed-font-weight-normal) var(--unnamed-font-size-12)/14px var(--unnamed-font-family-nanumgothicotf);
letter-spacing: var(--unnamed-character-spacing-0);
font: normal normal normal 12px/14px NanumGothicOTF;
letter-spacing: 0px;
color: #FFFFFF;
}

`

const Poss = styled.div`
      position: absolute;
      padding-top: 200px;
      padding-left: 850px;
      
.one{
  display: flex;
}
.login {
    
    margin:70px auto;
    align-self: center;
    width: 380px;
    height: 398px;
    background-color: #ffffff;
    border-radius: 5px;
    border: 1px solid  gray;
}
form>p {
  margin-bottom: 20px;
  font: var(--unnamed-font-style-normal) normal var(--unnamed-font-weight-800) var(--unnamed-font-size-18)/21px var(--unnamed-font-family-nanumgothicotf);
letter-spacing: var(--unnamed-character-spacing-0-11);
color: var(--unnamed-color-131523);
text-align: left;
font: normal normal 800 18px/21px NanumGothicOTF;
letter-spacing: 0.11px;
color: #131523; 
      margin: 0 auto;
    text-align: left;
    padding-left: 50px;
}
form { 
    width: inherit;
    font-weight: bold;
    margin: 0 auto;
    padding-top: 50px;
    text-align: center;
    
}
form>div{
 margin-top: 95px;
}
form>div>input {
  
    width: calc(100% - 120px);
    font-size: 12px;
    padding: 15px;
    margin: 7px 0px;
    border: 1px solid  gray;
    border-radius: 5px;
}

form>div>input::placeholder {
    color: gray;
    padding: 10px 0;
}
form>div>nav {
  font: var(--unnamed-font-style-normal) normal var(--unnamed-font-weight-800) var(--unnamed-font-size-18)/21px var(--unnamed-font-family-nanumgothicotf);
    padding: 9px;
    margin: 6px 44px;
    border: 2px solid #0058FF;
    border-radius: 8px;
    background-color: #0058FF;
    color: white;
}
nav:hover {
    color: white;
} 
.bottom{
  padding-top: 15px;
  padding-left: 50px;
  color: royalblue;
  font: var(--unnamed-font-style-normal) normal var(--unnamed-font-weight-normal) var(--unnamed-font-size-14)/var(--unnamed-line-spacing-20) var(--unnamed-font-family-nanumgothicotf);
letter-spacing: var(--unnamed-character-spacing-0);
text-align: left;
font: normal normal normal 14px/20px NanumGothicOTF;
letter-spacing: 0px;
}
  `