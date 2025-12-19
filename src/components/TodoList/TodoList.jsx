import React, {useEffect, useReducer} from "react";
import "./TodoList.css"
import { LuNotebookText } from "react-icons/lu";
import { PiPencilLineFill } from "react-icons/pi";
import { FaPlus } from "react-icons/fa6";
import { MdOutlineSaveAlt } from "react-icons/md";
import { FaPen } from "react-icons/fa";
import { RiDeleteBin5Line } from "react-icons/ri";

const reduser = (state, action) =>{
    switch (action.type) {
        case 'ADD_ITEM':
            return {
                ...state,
                items:[...state.items,action.payload],
            };
           case 'REMOVE_ITEM':
                return{
                    state,
                    ...state,
                    items:state.items.filter((item, index)=> index !== action.payload)
                }; 
            case 'START_EDIT' :
                return{
                    ...state,
                    editingValue: action.payload.value,
                    editingIndex: action.payload.index,
                };
           case 'SAVE_EDIT':
    return {
        ...state,
        items: state.items.map((item, index) =>
            index === state.editingIndex ? state.editingValue : item
        ),
        editingValue: "",
        editingIndex: null,
    };
        default:
            return state;
    }
}
const initialState = {
    items:JSON.parse(localStorage.getItem('todoList')) || [],
       editingValue: "",
    editingIndex: null,
}
// asosiy func 
const TodoList = () => {
    const [state, dispatch] = useReducer(reduser, initialState);

    const removeItem = (remove)=>{
        dispatch({type: 'REMOVE_ITEM', payload:remove});
    };

    useEffect(()=>{
        localStorage.setItem('todoList', JSON.stringify(state.items));
    },[state.items]);

    const handleSubmit = (e)=>{
        e.preventDefault();

        if(!state.editingValue.trim()) return;
        if(state.editingIndex !== null){
            dispatch({type: 'SAVE_EDIT'});
        }else{
        dispatch({ type: 'ADD_ITEM', payload: state.editingValue });
        dispatch({ type: 'START_EDIT', payload: { index: null, value: '' } });
        }
        
    };

  return (
    <>
    <div className="container">
    <div className="card">
        <div className="title-card">
            <h1 className="title">ToDo List</h1>
        <LuNotebookText className="icon" />
        <PiPencilLineFill className="icon" />
        </div>
         <form className="form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Add your task" name="task" value={state.editingValue}
        onChange={(e) => 
            dispatch({
                type: 'START_EDIT',
                payload: {index: state.editingIndex, value: e.target.value
                },
            })
        } />
        <button type="submit"> {state.editingIndex !== null ? <MdOutlineSaveAlt/> : <FaPlus />}</button>
     </form>
     <p className="menu-title">Todo item Created Successfully</p>
     {
        state.items.map((item,index)=>{
            return <div className="list-card" key={index}>
                <p>{item}</p>
              <div>
                  <button className="btns"
                type="button"
                onClick={()=>
                    dispatch({
                        type:'START_EDIT',
                        payload:{index, value:item},
                    })
                }
                ><FaPen /></button>
                <button onClick={()=> removeItem(index)} className="btns"><RiDeleteBin5Line /></button>
              </div>
            </div>
        })
     }
    </div>
    </div>
    </>
  )
}

export default TodoList;
