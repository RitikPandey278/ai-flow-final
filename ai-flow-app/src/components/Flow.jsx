import React from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  Handle, 
  Position 
} from 'reactflow';
import 'reactflow/dist/style.css';


const InputNode = ({ data }) => {
  return (
    <div style={{ padding: '10px', borderRadius: '5px', background: '#fff', border: '1px solid #1a192b', width: '150px' }}>
      <strong>Prompt</strong>
      <div style={{ marginTop: '5px' }}>
        <input 
          type="text" 
          placeholder="Type here..." 
          onChange={data.onChange} 
          style={{ width: '90%', fontSize: '12px' }}
        />
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};


const ResultNode = ({ data }) => {
  return (
    <div style={{ padding: '10px', borderRadius: '5px', background: '#f0f9ff', border: '1px solid #0041d0', width: '200px' }}>
      <strong>AI Response</strong>
      <div style={{ marginTop: '5px', fontSize: '13px', color: '#333', minHeight: '20px' }}>
        {data.label || "Waiting for prompt..."}
      </div>
      <Handle type="target" position={Position.Top} />
    </div>
  );
};


const nodeTypes = {
  customInput: InputNode,
  customResult: ResultNode,
};

const Flow = ({ nodes, edges, onNodesChange, onEdgesChange }) => {
  return (
    <div style={{ height: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background color="#aaa" gap={16} />
        <Controls />
      </ReactFlow>
    </div>
  );
};

export default Flow;