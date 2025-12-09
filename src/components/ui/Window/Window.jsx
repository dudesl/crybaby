import React, { useContext } from 'react';
import Draggable from 'react-draggable';
import { motion } from 'framer-motion';
import UseContext from '../../../Context';
import '../../../css/ResumeFolder.css';
import PropTypes from 'prop-types';

const Window = ({
  id,
  title,
  icon,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onDragStop,
  isFocused,
  isMinimized,
  isMaximized,
  zIndex,
  initialX = 100,
  initialY = 100,
  minWidth = 300,
  minHeight = 200,
  children,
  menuBar = true,
  statusBar = true,
  footerText = "1 object(s)",
  footerSizeText = "0 bytes",
  style = {}
}) => {
  const { themeDragBar, isTouchDevice } = useContext(UseContext);

  // If minimized, we hide it via display: none instead of returning null
  // This preserves the internal state (scroll, inputs, etc.)
  // if (isMinimized) return null;

  return (
    <Draggable
      axis="both"
      handle=".folder_dragbar"
      defaultPosition={{ x: initialX, y: initialY }}
      onStart={() => onFocus(id)}
      onStop={(e, data) => onDragStop && onDragStop(id, data)}
      disabled={isMaximized}
      bounds={{ top: 0 }}
    >
      <div
        className="folder_folder"
        onClick={(e) => {
            e.stopPropagation();
            onFocus(id);
        }}
        style={{
            display: isMinimized ? 'none' : 'block', // Hide if minimized, show block otherwise
            zIndex: zIndex,
            position: 'absolute', // Ensure it's absolute for z-index to work with draggable
            ...(isMaximized ? {
                top: 0, 
                left: 0, 
                width: '100vw', 
                height: '100svh', 
                transform: 'none !important' // Override draggable transform
             } : {}),
             ...style
        }}
      >
        {/* Title Bar */}
        <div 
            className="folder_dragbar" 
            style={{ background: isFocused ? themeDragBar : '#757579' }} 
            onDoubleClick={() => onMaximize(id)}
            onTouchEnd={() => onMaximize(id)}
        >
            <div className="folder_barname">
                <img src={icon} alt={title} />
                <span>{title}</span>
            </div>
            <div className="folder_barbtn">
                <div 
                    onClick={(e) => { e.stopPropagation(); onMinimize(id); }}
                    onTouchEnd={(e) => { e.stopPropagation(); onMinimize(id); }}
                >
                    <p className='dash'></p>
                </div>
                <div 
                    onClick={(e) => { e.stopPropagation(); onMaximize(id); }}
                    onTouchEnd={(e) => { e.stopPropagation(); onMaximize(id); }}
                >
                    <motion.div className={`expand ${isMaximized ? 'full' : ''}`}></motion.div>
                    {isMaximized && <div className="expand_2"></div>}
                </div>
                <div 
                    onClick={(e) => { e.stopPropagation(); onClose(id); }}
                    onTouchEnd={(e) => { e.stopPropagation(); onClose(id); }}
                >
                    <p className='x'>x</p>
                </div>
            </div>
        </div>

        {/* Menu Bar */}
        {menuBar && (
            <div className="file_edit_container">
                <p>File<span style={{left: '-23px'}}>_</span></p>
                <p>Edit<span style={{left: '-24px'}}>_</span></p>
                <p>View<span style={{left: '-32px'}}>_</span></p>
                <p>Help<span style={{left: '-30px'}}>_</span></p>
            </div>
        )}

        {/* Content */}
        <div className="folder_content" style={{
            height: isMaximized ? 'calc(100svh - 60px)' : '400px', 
            resize: isMaximized ? 'none' : 'both',
            overflow: 'auto',
            minWidth: minWidth,
            minHeight: minHeight,
            backgroundColor: 'white'
        }}>
            {children}
        </div>

        {/* Status Bar */}
        {statusBar && (
            <div className="btm_bar_container">
                <div className="object_bar"><p>{footerText}</p></div>
                <div className="size_bar"><p>{footerSizeText}</p></div>
            </div>
        )}
      </div>
    </Draggable>
  );
};

Window.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  icon: PropTypes.string,
  onClose: PropTypes.func.isRequired,
  onMinimize: PropTypes.func.isRequired,
  onMaximize: PropTypes.func.isRequired,
  onFocus: PropTypes.func.isRequired,
  onDragStop: PropTypes.func,
  isFocused: PropTypes.bool,
  isMinimized: PropTypes.bool,
  isMaximized: PropTypes.bool,
  zIndex: PropTypes.number,
  initialX: PropTypes.number,
  initialY: PropTypes.number,
  minWidth: PropTypes.number,
  minHeight: PropTypes.number,
  children: PropTypes.node,
  menuBar: PropTypes.bool,
  statusBar: PropTypes.bool,
  footerText: PropTypes.string,
  footerSizeText: PropTypes.string,
  style: PropTypes.object
};

export default Window;

