import React, { useState, useCallback } from 'react';
import { applyEdgeChanges, applyNodeChanges } from 'reactflow';
import axios from 'axios';
import Flow from './components/Flow';

function App() {
  const [userInput, setUserInput] = useState("");
  
  const initialNodes = [
    {
      id: '1',
      type: 'customInput', 
      data: { onChange: (e) => setUserInput(e.target.value) },
      position: { x: 250, y: 5 },
    },
    {
      id: '2',
      type: 'customResult', 
      data: { label: '' },
      position: { x: 250, y: 250 },
    },
  ];

  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState([{ id: 'e1-2', source: '1', target: '2', animated: true }]);

  const onNodesChange = useCallback((chs) => setNodes((nds) => applyNodeChanges(chs, nds)), []);
  const onEdgesChange = useCallback((chs) => setEdges((eds) => applyEdgeChanges(chs, eds)), []);

  
  const runFlow = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/ask-ai', { prompt: userInput });
      
      
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === '2') {
            return { ...node, data: { ...node.data, label: res.data.result } };
          }
          return node;
        })
      );
    } catch (err) {
      console.error("API Error Details:", err);
      alert("Backend error! Make sure server is running.");
    }
  };

  const saveToDB = async()=>{
    const resultNode = nodes.find(n=>n.id==='2');
    const aiResponse = resultNode?.data.label;

    if(!userInput || !aiResponse){
      return alert("Please run the flow first to generate a response!");
    }
    try{
      const res = await axios.post('http://localhost:5000/api/save-flow', {
      prompt:userInput,
      response : aiResponse
    });
    alert(res.data.message || "Data saved successfully to MongoDB");
  }
  catch(err){
    console.error("Saved Error:", err);
    alert("Error saving data to the database.")

  }
};

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ padding: '15px', background: '#333', color: 'white', display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <button onClick={runFlow} style={{ padding: '10px 25px', background: '#00d2ff', border: 'none', cursor: 'pointer', borderRadius: '5px' }}>
          Run Flow
        </button>
        <button 
        onClick={saveToDB}
        style={{ padding: '10px 25px', background: '#28a745', border: 'none', color: 'white', cursor: 'pointer', borderRadius: '5px' }}>
           Save to DB
        </button>
      </header>
      
      <div style={{ flex: 1 }}>
        <Flow 
          nodes={nodes} 
          edges={edges} 
          onNodesChange={onNodesChange} 
          onEdgesChange={onEdgesChange} 
        />
      </div>
    </div>
  );
}

export default App;