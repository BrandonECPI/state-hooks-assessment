import React from 'react';
import './App.css';
import Welcome from './components/Welcome';
import Counter from './components/Counter';
import FormInput from './components/FormInput';
import TodoList from './components/TodoList';

function App() {
  return (
    <div className="App">
      <Counter />
      <hr />
      <FormInput />
      <hr />
      <TodoList />
    </div>
  );
}

export default App;