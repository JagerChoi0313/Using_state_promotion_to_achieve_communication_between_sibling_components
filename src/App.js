//使用状态提升实现兄弟组件通信

//实现思路：借助“状态提升”机制，通过父组件进行兄弟组件之间的数据传递


//1,通过子传父，把A中的数据先传给共同的父组件App
//2，通过父传子，把App中的数据传给B组件

import {useState} from 'react'

function A({onGetAName}){
  //Son组件中的数据
  const name='this is A name'
  return(
    <div>
      This is A component,
      <button onClick={()=>onGetAName(name)}>send</button>{/*把name当成一个实参传过去 */}
    </div>
  )
}

function B({name}){
  return(
    <div>
      This is B component
      {name}
    </div>
  )
}

function App(){
  const [name,setName]=useState(' ')
  const getAName=(name)=>{
    console.log(name)
    setName(name)
  }
  return(
    <div>
      <A onGetAName={getAName}/>
      <B name={name}/>
    </div>
  )
}

export default App