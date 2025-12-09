import React from 'react';
import { poems } from '../../poems';
import PropTypes from 'prop-types';

const PoemContent = ({ poemName }) => {
  const content = poems[poemName];

  return (
    <div style={{
        fontFamily: 'Courier New, monospace',
        fontSize: '14px',
        whiteSpace: 'pre-wrap',
        padding: '10px'
    }}>
      {content || "No poem content found."}
    </div>
  );
};

PoemContent.propTypes = {
  poemName: PropTypes.string.isRequired
};

export default PoemContent;

