import React from 'react'
import { N15 } from './newproject/N15';
import Ptwo from './Ptwo';
import Oneback from './Oneback';
import Pos from './Pos';
import Grap from './Grap';
import Hed from '../library/Hed';
import { Route, Routes } from 'react-router-dom';
import { BrowserRouter } from "react-router-dom";
import { Rncnr } from './Rncnr';
import { En } from './En';
import Vkfd from './Vkfd';
import Newtlqclf from './newproject/Newtlqclf';
import Twoone from './newproject/Twoone';
import { Sidee } from './newproject/Sidee';
import Color from './newproject/Color';
import { Lo } from './newproject/Lo';
import Hk from './newproject/Hk';
import Clock from './newproject/Clock';
import Adminmode from './newproject/Adminmode';
import { Ooooo } from './newproject/SideMenu/Ooooo';

const Page = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/3" element={<Grap />} />
        <Route path="/7" element={<Ptwo />} />
        <Route path="/login" element={<Pos />} />
        <Route path="/12" element={<Oneback />} />
        <Route path="/" element={<Hed />} />
        <Route path="/21" element={<Rncnr />} />
        <Route path="/8" element={<En />} />
        <Route path="/9" element={<Vkfd />} />
        <Route path="/N14" element={<Newtlqclf />} />
        <Route path="/Side" element={<Sidee />} />
        <Route path="/N15" element={<N15 />} />
        <Route path="/N20" element={<Twoone />} />
        <Route path="/N23" element={<Lo />} />
            <Route path="/N40" element={<Clock />} />
            
            <Route path="/N21" element={<Adminmode />} />
            
            <Route path="/NSideMenu" element={<Ooooo />} />
  
{/*         
        <Route path="/50" element={<Hk />} /> */}
      </Routes>
    </BrowserRouter>
  )
}

export default Page;