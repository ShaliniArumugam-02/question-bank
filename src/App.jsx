import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Home from './pages/Home';
import EditQuestions from './pages/EditQuestions';
import Topic from './pages/Topic';
import Questions from './pages/Questions';
import { QuestionProvider } from './context/QuestionContext';


function App() {
 

  return (
    <QuestionProvider> 
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Home />} />
      <Route  path='/edit/:id' element= {<EditQuestions/>}/>
      <Route path='/topic/:id' element={<Topic/>}/>
      <Route path='/questions/:id' element={<Questions/>}/>

     </Routes>
     </BrowserRouter>
     </QuestionProvider>
   
 
  )
}

export default App
