import React, { useContext } from 'react';
import { useParams,useNavigate } from 'react-router-dom';
import { QuestionContext } from '../context/QuestionContext';

const Topic = () => {
    const {id} = useParams();
    // console.log(useParams());  
    const {state} = useContext(QuestionContext);
    const navigate = useNavigate();

    const topic = state.topics.find((t)=> String(t.id)=== String(id));
    if(!topic){
        return <h2>Topic not found</h2>
    }

  return (
 <section className='p-10 container mx-auto min-h-screen flex flex-col items-center justify-center '>
    <div className='flex flex-col items-center rounded-md shadow-lg shadow-orange-600 p-10'>

    <h1 className='text-3xl font-bold text-purple-900'>{topic.name}</h1>

    <p className=' mt-4'>Here you can view all questions related to the topic.</p>
    <button
        className='mt-6 bg-orange-400 p-2 rounded-md text-white font-bold hover:scale-110 transition-all duration-300'
        onClick={()=> navigate(`/questions/${topic.id}`)}>
        Start Quiz 
    </button>
    <button
    onClick={()=> navigate(`/edit/${topic.id}`)}
    className='bg-indigo-500 p-2 mt-3 rounded-md text-white font-bold hover:scale-110 transition-all duration-300'>
      Edit Questions
    </button>
        
    </div>
   
 </section>

  )
}

export default Topic;