import {createContext, useContext} from 'react'

export const Todocontext = createContext({
    todos: [                                       // ye humne ek array of objects banaya hai jisme humare todo's store honge. 
        { 
            id: 1,
            todo: "todo's title",
            completed: false    
        }
    ],
    addTodo: (todo) => {},        // ye humne function banaye hai inki functionality(means kya karenge) wo hum abhi define nahi karrahe 
    updateTodo: (id,todo) => {},   // update karne ke liye id and toto ki jaroorat padegi isliye humne ye parameters diye hai.
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}
})

export const useTodo = () => {     // it is a custom hook. Its purpose is to make accessing your Context API easier and cleaner.
    return useContext(Todocontext)
}

// code of the context Provider

export const TodoProvider = Todocontext.Provider