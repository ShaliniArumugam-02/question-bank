import React, { useState,useContext} from 'react';
import { Link,useNavigate } from 'react-router-dom';
import { QuestionContext } from '../context/QuestionContext';
import AddTopic from './AddTopic';

const Home = ()=>{
    const {state,dispatch} = useContext(QuestionContext);
    const {topics} = state;
    const navigate = useNavigate();
    const [showAddTopic,setShowAddTopic] = useState (false);

    const handleDelete = (topicid)=>{
       if(!confirm('Delete this topic and all its questions?')) return;
       dispatch({type: 'DELETE_TOPIC', payload: topicid});
    }

    return (
        <section className='container min-h-screen mx-auto flex flex-col items-center p-10'>
            <h1 className='text-xl md:text-3xl text-purple-900 font-bold'>Welcome to the Question Bank</h1>
            <div className='w-full max-w-3xl p-4 mt-10 overflow-x-auto shadow-2xl shadow-purple-600 rounded-lg'>
             
              {/* add topic button */}
               <button 
               onClick={()=> setShowAddTopic((s)=> !s)}
               className='mt-4 mb-3 bg-green-600 text-white px-2 py-2 shadow-lg rounded hover:scale-105 transition-all duration-300'>
                    {showAddTopic ? 'Close' : 'Add New Topic'}
               </button> 

               {showAddTopic && <AddTopic onClose={()=> setShowAddTopic(false)}/>}
                <table className='w-full border-collapse border border-gray-300'>
                    <thead>
                        <tr className='bg-purple-700 text-white rounded-md'>
                            <th className='px-4 py-3 text-center  border border-gray-300'>S.No</th>
                            <th className='px-4 py-3 text-center  border border-gray-300'>Topic</th>
                            <th className='px-4 py-3 text-center  border border-gray-300'>No.Of.Ques</th>
                            <th className='px-4 py-3 text-center  border border-gray-300'>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            topics.map((topic,index)=> (
                                <tr key={topic.id} >
                                    <td  className='px-4 py-3 text-center  border border-gray-300'>{index +1}.</td>
                                    <td  
                                    onClick={()=> navigate(`/topic/${topic.id}`)}
                                    className='px-4 py-3  border border-gray-300 text-center cursor-pointer hover:underline hover:text-blue-600 transition-colors duration-300'>
                                    {topic.name}</td>
                                    <td className='px-4 py-3 text-center  border border-gray-300'>{topic.questionCount}</td>
                                     <td className='px-4 py-3 flex justify-around  border border-gray-300'>
                                        <Link 
                                        className='bg-purple-300 px-3 py-2 rounded-sm hover:scale-105  transition-all duration-300' 
                                        to={`/edit/${topic.id}`}>
                                        Edit</Link>
                                        <button 
                                        onClick={()=> handleDelete(topic.id)} className='bg-red-500 text-white px-3 py-2 rounded-sm hover:scale-105  transition-all duration-300'>
                                        Delete</button>
                                    </td>

                                </tr>
                            ) )
                        }
                       
                           
                      
                    </tbody>
                </table>

            </div>
        </section>
    )
}

export default Home;