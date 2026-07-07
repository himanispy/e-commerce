import React from 'react';

const Skeleton = ({ className = '', ...props }) => (
  <div
    className={`shimmer rounded-lg ${className}`}
    aria-hidden="true"
    {...props}
  />
);

export default Skeleton;
