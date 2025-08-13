import React, { useState, useEffect } from 'react';
import { Button, Input, List, Space } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

const App = () => {
  const [todos, setTodos] = useState(() => {
    const localData = localStorage.getItem('todos');
    return localData ? JSON.parse(localData) : [];
  });
  
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = () => {
    if (!input.trim()) return;

    if (editingId !== null) {
      const updatedTodos = todos.map((item, index) => 
        index === editingId ? input : item
      );
      setTodos(updatedTodos);
      setEditingId(null);
    } else {
      setTodos([...todos, input]);
    }
    setInput('');
  };

  const handleDelete = (id) => {
    const newTodos = todos.filter((_, index) => index !== id);
    setTodos(newTodos);
    setEditingId(null);
  };

  const handleEdit = (id) => {
    setInput(todos[id]);
    setEditingId(id);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '20px' }}> To-Do List</h1>
      <Space.Compact style={{ width: '100%', marginBottom: '20px' }}>
        <Input 
          placeholder="Enter a task"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onPressEnter={handleSubmit}
        />
        <Button 
          type="primary" 
          onClick={handleSubmit}
        >
          {editingId !== null ? 'Update Task' : 'Add Task'}
        </Button>
      </Space.Compact>

      <List
        header={<div>My To-Do's</div>}
        bordered
        dataSource={todos}
        renderItem={(item, index) => (
          <List.Item
            actions={[
              <Button 
                icon={<EditOutlined />} 
                onClick={() => handleEdit(index)}
              >
                Edit
              </Button>,
              <Button 
                icon={<DeleteOutlined />} 
                danger 
                onClick={() => handleDelete(index)}
              >
                Delete
              </Button>,
            ]}
          >
            {item}
          </List.Item>
        )}
      />
    </div>
  );
};

export default App;