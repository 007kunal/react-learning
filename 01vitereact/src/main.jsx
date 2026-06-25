import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'


function MyApp(){
  return(
    <div>
      <h1>custom App</h1>
    </div>
  )
}

// const ReactElement = {
//   type: "a",
//   props: {
//     href: "https://google.com",
//     target: "_blank",
//   },
//   children: "click here",
// }
// const ReactElement=React.createElement(
//     'a',
//     {href:'http:/google.com',target:'_blank'},
//     'click me',
    

// )
const anotherElement=(
  <a href='https:/google.com' target='_blank'>visit</a>
)
createRoot(document.getElementById('root')).render(
  //  anotherElement 
  ReactElement
)
