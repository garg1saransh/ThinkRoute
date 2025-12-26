import React from 'react';
import { Handle } from 'reactflow';
import './BaseNode.css';

export const BaseNode = ({
  id,
  data,
  type,
  title,
  children,
  handles = [],
  className = '',
}) => {
  return (
    <div className={`base-node base-node--${type} ${className}`}>
      <div className="base-node__header">
        <span className="base-node__title">{title}</span>
      </div>
      <div className="base-node__body">
        {children}
      </div>
      {handles.map((handle, index) => (
        <Handle
          key={handle.id || `${id}-${handle.type}-${index}`}
          type={handle.type}
          position={handle.position}
          id={handle.id || `${id}-${handle.type}-${index}`}
          className="base-node__handle"
        />
      ))}
    </div>
  );
};