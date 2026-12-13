import { useState, useEffect } from 'react'
import './App.css'
import { TodoProvider } from './contexts'
import { TodoForm } from './components'
import TodoItem from './components/TodoItems'

function App() {
  const [todos, setTodos] = useState([])

  // functions ki defination(functionality) likhenge jo humne Todecontext.js me banaye hai
  
  // function to add Todo

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev])
  }

  //update functionality
  const updateTodo = (id, todo) =>{
    setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo)))
  }

  //delete functionality

  const deleteTodo = (id) =>{
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  // toggleComplete functionality
    
  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo
      )
    )
  }

  //implementing the localStorage functionality 
  //local storage me data hamesa string me store hota hai to hume baar baar json me convert karna padega

  useEffect(() =>{
    const todos = JSON.parse(localStorage.getItem("todos"))    //local storage se hum data access kar rahe hai

    if(todos && todos.length > 0){   // to check the todo is entered by the user is correc
        setTodos(todos)
    }
 }, [])
   
 // local storage me data store karwa rahe hai

 useEffect(() => {
     localStorage.setItem("todos", JSON.stringify(todos))     //setItem() me humne so parameters pas kiye hai todos as key and second one as valaue
 },[todos])

  return (
    <TodoProvider value ={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete}}>
    <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form where users can add new todos */} 
                        <TodoForm/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Added TodoItem will list here */}
                        {todos.map((todo) =>(
                          <div key={todo.id}
                          className='w-full'>
                            <TodoItem todo={todo} />

                          </div>
                        ))}
                    </div>
                </div>
            </div>
    </TodoProvider> 
  )
}

export default App
