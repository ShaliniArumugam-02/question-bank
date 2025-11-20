import React, {useState,useContext}from 'react';
import { QuestionContext } from '../context/QuestionContext';

const AddTopic = ({onClose}) => {
    const {state,dispatch} = useContext(QuestionContext);
    const [name,setName] = useState('');

    const handleAdd = ()=>{
        if(!name.trim()) return alert ("Please enter a topic name");
        if(state.topics.find((t)=> t.name.toLowerCase() === name.trim().toLowerCase())){
            return alert ("Topic already exists");
        }
        const payload = {id: Date.now(), name: name.trim(), questionCount:0};
        dispatch({type: 'ADD_TOPIC', payload});
        setName('');
        if(onClose) onClose();
    }
  return (
    <section className='mb-4'>
        <div className='flex items-center gap-2'>
            <input 
            value={name}
            onChange={(e)=> setName(e.target.value)}
            placeholder='New Topic Name'
            className='border px-3 py-2 rounded w-full'
            type="text" />
            <button 
            onClick={handleAdd}
            className='bg-blue-600 text-white px-3 py-2 rounded'>
               Add 
            </button>

        </div>

    </section>
  )
}

export default AddTopic