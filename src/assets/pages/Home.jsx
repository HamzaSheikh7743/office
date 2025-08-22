import React, { useState } from 'react';
import Header from '../Components/Header';
import Layout from '../Components/Layout';
import Footer from '../Components/Footer';
import Home from '../pages/Home';
import TodoInput from '../pages/TodoInput';
import TodoItem from '../pages/TodoItem';
import Contact from '../pages/Contact';
import About from '../pages/About';
import Button from '../Components/Button';
import test from '../pages/test';
function Home() {
  const [todos, setTodos] = useState([]);

  const addTodo = (task) => setTodos([...todos, task]);
  const deleteTodo = (index) => setTodos(todos.filter((_, i) => i !== index));

  return (
    <div className='bg-red-500 ' >
      <Header title="My Todo List" />
      <CustomTodoInput addTodo={addTodo} />
      <div style={{ marginTop: '20px' }}>
        {todos.map((todo, index) => (
          <CustomTodoItem key={index} todo={todo} index={index} deleteTodo={deleteTodo} />
        ))}
      </div>
      
        <CustomHome/>
        <CustomFooter />
        <CustomLayout />
        <CustomContact />
        <CustomAbout />
        <CustomButton />
        <Customtest/>
    </div>
  );
}

export default Home;
