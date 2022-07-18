import React from 'react'
import styled from 'styled-components';
import Iot from './Iot logo.png';
import Dd from './Dd.png';
import Fac from './Fac.svg';
import Set from './Set.svg';
import Dp from './Dp.svg';
export const Twoone = () => {
    return (
        <div>
            <Page>
            <div className='potogram'>
                <img   src={Iot} ></img>
             </div>
    
              {/* <div className='imgnoe'> */}
            <div className='lop'></div>
            <div className='the'>
           
    
            </div>

         
         
              {/* </div> */}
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
            <div onClick={()=>window.location.href = '/N14'} className='login'>
            
                <form>
                    <p>관리자 모드</p>
                    <p >Sign in</p>
                    <div>
    
                    <input placeholder="아이디를 입력해주세요."></input>
                    <input placeholder="비밀번호를 입력하세요."></input>
                    
                    <nav>
                    <div >Sign in</div></nav>
                    </div>
                </form>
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
    export default Twoone;
    
    
    const Page = styled.div`
      display: flex;
          .potogram{
            position: absolute;
            bottom: 0;
            /* width: 139px; */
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
mix-blend-mode: multiply;
opacity: 1;
        }
        .lop{
          position: absolute;
          top: -3px;
    left: 450px;
    width: 200px;
    height: 906px;
    background: var(--unnamed-color-0058ff) 0% 0% no-repeat padding-box;
    background: #CFFA61 0% 0% no-repeat padding-box;
    mix-blend-mode: multiply;
    opacity: 1;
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
        box-shadow: 0px 1px 4px #15223214;
        border-radius: 6px;
        margin:70px auto;
        align-self: center;
        width: 380px;
        height: 398px;
        background: #FFFFFF 0% 0% no-repeat padding-box;
         }
    
    
    form>p {
        padding-bottom: 10px;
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
        padding-top: 30px;
        text-align: center;
        
    }
    form>div{
     margin-top: 100px;
    }
    
    form>div>input {
      
        width: calc(100% - 120px);
        font-size: 12px;
        padding: 13px;
        margin: 7px 0;
        border: 1px solid  gray;
        border-radius: 5px;
    }
    
    form>div>input::placeholder {
        color: gray;
        padding: 10px 0;
    }
    
    form>div>nav {
        
        font: var(--unnamed-font-style-normal) normal var(--unnamed-font-weight-800) var(--unnamed-font-size-18)/19px var(--unnamed-font-family-nanumgothicotf);
        letter-spacing: var(--unnamed-character-spacing-0-11);
        text-align: center;
        font: normal normal 800 18px/19px NanumGothicOTF;
        letter-spacing: 0.11px;
        color: #0039A4;
        opacity: 1;
                padding: 12px;
        margin: 8px 44px;
            
        background: transparent url(${Dp}) 0% 0% no-repeat padding-box ;
        border-radius: 4px;
        opacity: 1;
    }
    
    nav:hover {
        color: royalblue;
    }
    .bottom{
      padding-top: 20px;
      padding-left: 50px;
      color: royalblue;
      font: var(--unnamed-font-style-normal) normal var(--unnamed-font-weight-normal) var(--unnamed-font-size-14)/var(--unnamed-line-spacing-20) var(--unnamed-font-family-nanumgothicotf);
    letter-spacing: var(--unnamed-character-spacing-0);
    
    text-align: left;
    font: normal normal normal 14px/20px NanumGothicOTF;
    letter-spacing: 0px;
    }
        `
