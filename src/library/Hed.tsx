

import React ,{useState} from 'react';
import styled from 'styled-components';
import Logoblue from './liimg/Logoblue.svg';
import Grap from '../top/Grap';
import Ptwo from '../top/Ptwo';
import Oneback from '../top/Oneback';
import En from '../top/En';
import Pos from '../top/Pos';
    export const Hed = () => {
        const [changeValue, setChangeValue] = useState<Number>(0)
        console.log(changeValue);
        return (
            <div>
                
            { changeValue !== 3?        <BaseComponent>
            <div  className='poto'>
        <div ><img  style={{height:'40px'  }} src={Logoblue} ></img></div>
        </div>
                <div >
                    <li  onClick={()=>{setChangeValue( 0 )}}>홈</li> 
                    <li  onClick={()=>{setChangeValue( 1 )}}>회사소개</li> 
                    <li onClick={()=>{setChangeValue( 2 )}}>구축사례</li>  
                    <li onClick={()=>{setChangeValue( 3 )}}>제품소개</li>
                    <li onClick={()=>window.location.href = '/login'}>Admin</li> 
                    </div>
            </BaseComponent> : ''}
            {changeValue === 0? <En/> : changeValue === 1? <Ptwo/> : changeValue === 2? <Grap /> : changeValue === 3? <Oneback /> : <Pos />  }
            {/* changeValue === 1? <Ptwo/> : <Grap /> */}
          
            </div>
        );
    };
    export default Hed;
    const BaseComponent = styled.div`
      display: flex;
      justify-content: space-between;
      width: 100%;
      font-size: 17px;
      font-weight: bold;
      padding-top: 20px;
      width: 1904px;
      height: 72px;
      list-style: none  ;
      box-shadow: 0px 3px 6px #00000029;
      opacity:1;
      &>div{
        display: flex;
        width: 100%;
      }
      &>div>li{
        padding-top: 10px;
        padding-left: 50px;
        margin-left: 10px;
        color: #191919;
      }
      &>div>li:hover{
        color: #0029DF;
      }
      &>div>li:nth-child(5){
          color: #191919;
          opacity: 1;  
          text-shadow: 2px 1px 1px gray;

        }
        &>div>li:nth-child(5):hover{
          color: blue;
        }
      .poto{
        margin-left: 200px;
      }
      `