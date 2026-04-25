
import { Draggable, ItemDragging  } from "@hello-pangea/dnd";
import { DragActions,Droppable,DragDropContext } from 'react-beautiful-dnd';
import { type } from "@testing-library/user-event/dist/type";
import React, { FC,Children, createElement, useState,handleChange } from "react";
import "./App.css" ;
import "./App1" ;
import { event } from "jquery";
import { List, Sortable } from "devextreme-react";
import NaturalDragAnimation from 'natural-drag-animation-rbdnd';
import { SortableContainer, SortableElement } from "react-sortable-hoc";

const Array = [];
let draggedItem = null; 

function App() {
    
  const divcolumn = document.getElementById('Divcolumn');
  function abc() {
    
    
    const divkutusu = document.createElement('ul');
    const divkutusu1 = document.createElement('div');
    const tikkutusu = document.createElement("input");    
    const divdekibuton = document.createElement("button");
    const suruklenebilirler = document.querySelectorAll('.elay');
    const divcolumnunun = document.getElementById('droppable');
    const arr = divcolumnunun || [];
    
    new Sortable(divcolumn, {
      Animation: 300
    })
    
    suruklenebilirler.forEach(draggable =>{
      divkutusu1.addEventListener('dragstart', () => {
        draggable.classList.add('dragging');
        console.log('start');
      } )  ;  
      
      divkutusu1.addEventListener('dragend', Z  =>   {
        divkutusu1.classList.remove('dragging');
        Z.preventDefault();
        console.log('DRAGEND')
      })  ;
      arr.forEach(container =>  {
        container.addEventListener('dragover',ş =>  {
          const afterElement = getDragAfterElement(container, ş.clientY)
          console.log('biseler');
          ş.preventDefault(); 
          const draggable = document.querySelector('.dragging');
          if(afterElement == null)
          this.over = ş.target;
          container.appendChild(draggable);  
        })  
        
      });
      function getDragAfterElement(container, y){
        const draggableElements = [...container.querySelectorAll('draggable:not(.dragging)')];
        return draggableElements.reduce((closest, child) => {
          const box = child.getBoundingClientRect();
          const offset = y-box.top - box.height / 2
          console.log(offset);
          if(offset <0 &&  offset> closest.offset){
            return { offset: offset, element:child}
            
          }else {
            return closest 
          }
        },{offset: Number.NEGATIVE_INFINITY}.element ) ;
      };
    } );
    
    
    divdekibuton.className = "buton"; 
    divkutusu.contentEditable = "true";
    divdekibuton.contentEditable = "false";
    divkutusu1.className = "elay";
    divkutusu1.draggable = 'true';
    divkutusu.className = "buyukdivid";
    
    tikkutusu.type= "checkbox";
    tikkutusu.className = "input5";
    
    
    Array.push(text); 
    
    Array.forEach(myfunction);
    
    document.getElementById("Divcolumn").appendChild(divkutusu1)
    divkutusu1.appendChild(divkutusu).innerText  = text;
    divkutusu.appendChild(tikkutusu);
    divkutusu.appendChild(divdekibuton).innerText = "sil";
    tikkutusu.onchange= function (e) {
      if(e.target.checked){
        divkutusu.classList.toggle("completed", true)
        divkutusu.style.textDecoration = "line-through";
      }else{
        divkutusu.classList.toggle("completed" , false)
        divkutusu.style.textDecoration = "none";
      }
    };
    
    
    
    
    divdekibuton.addEventListener("click", function () {
      document.getElementById("Divcolumn").removeChild(divkutusu1);
      (divkutusu1).removeChild(divkutusu);
      (divkutusu).removeChild(tikkutusu);  
      (divkutusu).removeChild(divdekibuton);      
    });
    
  } 
  
  function myfunction(currentvalue) {
    console.log(currentvalue);
  }
  console.log(Array)
  const [list, setlist] = useState(divcolumn)
  const [text, settext] = useState("");
  return (
    <div>
      <input
        type="text"
        className="input1"
        placeholder="Ürün Adı Giriniz"
        onChange={(e) => settext(e.target.value)}
        ></input>
      <button className="button1" type="submit" onClick={abc}>
        +
      </button>
      <br></br>
      <br></br>
      <div id="as" className="todo" >
        <h1 className="hebir"> To-do list</h1>
        <h3 className="heiki"> Ürünler</h3>
        <h2 className="heüc">Ürün Giriniz</h2>
        
        
        <div className="droppable" id="Divcolumn"  draggable='true' >{list}


        </div>
       
        
         
            
        
      </div>
    </div>
  );
}
export default App; 
