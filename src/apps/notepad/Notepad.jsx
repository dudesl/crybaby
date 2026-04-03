import React, { useContext, useState, useRef, useEffect } from 'react';
import UseContext from '../../Context';
import Draggable from 'react-draggable';
import { motion } from 'framer-motion';
import '../../css/NotePad.css';

function Notepad(props) {
    const {
        NotepadExpand, setNotepadExpand,
        themeDragBar,
        StyleHide,
        isTouchDevice,
        handleSetFocusItemTrue,
        inlineStyleExpand,
        inlineStyle,
        deleteTap,
        imageMapping,
        notepadContent,
        notepadTitle,
    } = useContext(UseContext);

    // Props to allow multiple instances (override context if provided)
    const {
        state = NotepadExpand,
        setState = setNotepadExpand,
        content = notepadContent,
        title = notepadTitle,
        id = 'Notepad',
        readOnly = false,
    } = props;

    const defaultText = `README.TXT

Windows 95
Copyright Microsoft Corporation 1981-1995.

PREPARATION FOR WINDOWS 95 SETUP
================================

1.  If you have virus detection software installed, you must
    disable it before you run Setup. 

2.  If you are upgrading from Windows 3.1 or Windows for Workgroups,
    you should back up your critical data before you run Setup.

3.  Make sure you have your Windows 95 Product ID available.
    You can find this number on your Certificate of Authenticity.

------------------------------------------------------------------

WELCOME TO CRYBABY OS
---------------------
This is a simulated environment. 
Feel free to type your own notes here.
`;

    const [text, setText] = useState(defaultText);

    useEffect(() => {
        if (state.show) {
            if (content) {
                setText(content);
            } else {
                setText(defaultText);
            }
        }
    }, [state.show, content]);

    const nodeRef = useRef(null);

    function handleDragStop(event, data) {
        const positionX = data.x;
        const positionY = data.y;
        setState(prev => ({
            ...prev,
            x: positionX,
            y: positionY
        }));
    }

    if (!state || !state.show) return null;

    return (
        <Draggable
            nodeRef={nodeRef}
            axis="both"
            handle=".folder_dragbar-notepad"
            grid={[1, 1]}
            scale={1}
            disabled={state.expand}
            bounds={{ top: 0 }}
            defaultPosition={{
                x: window.innerWidth <= 500 ? 20 : 150,
                y: window.innerWidth <= 500 ? 50 : 100,
            }}
            onStop={handleDragStop}
            onStart={() => handleSetFocusItemTrue(id)}
        >
            <div
                ref={nodeRef}
                className="folder_folder-resumefile" // Reusing container style from other apps
                onClick={(e) => {
                    e.stopPropagation();
                    handleSetFocusItemTrue(id);
                }}
                style={{
                    height: window.innerHeight <= 700 ? '80%' : '400px',
                    width: window.innerWidth <= 500 ? '90%' : '600px',
                    resize: 'none',
                    ...(state.expand ? inlineStyleExpand(id) : inlineStyle(id)),
                    display: state.show ? 'flex' : 'none',
                    flexDirection: 'column',
                    zIndex: state.zIndex,
                }}
            >
                {/* Title Bar */}
                <div
                    className="folder_dragbar-resumefile folder_dragbar-notepad" // Combined classes for styling and drag handle
                    style={{ background: state.focusItem ? themeDragBar : '#757579' }}
                >
                    <div className="folder_barname-resumefile">
                        <img src={imageMapping('Notepad')} alt="Notepad" style={{ width: '16px', height: '16px', marginRight: '5px' }} />
                        <span>{title || 'Untitled - Notepad'}</span>
                    </div>
                    <div className="folder_barbtn-resumefile">
                        {/* Minimize */}
                        <div
                            onClick={!isTouchDevice ? (e) => {
                                e.stopPropagation();
                                setState(prev => ({ ...prev, hide: true, focusItem: false }));
                            } : undefined}
                            onTouchEnd={(e) => {
                                e.stopPropagation();
                                setState(prev => ({ ...prev, hide: true, focusItem: false }));
                            }}
                            onTouchStart={(e) => e.stopPropagation()}
                        >
                            <p className="dash-resumefile"></p>
                        </div>
                        
                        {/* Maximize/Restore */}
                        <div onClick={() => setState(prev => ({ ...prev, expand: !prev.expand }))}>
                            <motion.div
                                className={`expand-resumefile ${state.expand ? 'full' : ''}`}
                                style={{ borderColor: 'grey' }}
                            ></motion.div>
                            {state.expand && <div className="expand_2-resumefile"></div>}
                        </div>

                        {/* Close */}
                        <div>
                            <p
                                className="x-resumefile"
                                onClick={!isTouchDevice ? () => deleteTap(id) : undefined}
                                onTouchEnd={() => deleteTap(id)}
                            >
                                ×
                            </p>
                        </div>
                    </div>
                </div>

                {/* Notepad Content */}
                <div className="notepad_container">
                    <div className="notepad_menubar">
                        <span className="notepad_menu_item">File</span>
                        <span className="notepad_menu_item">Edit</span>
                        <span className="notepad_menu_item">Search</span>
                        <span className="notepad_menu_item">Help</span>
                    </div>
                    <textarea
                        className="notepad_textarea"
                        value={text}
                        onChange={(e) => { if (!readOnly) setText(e.target.value); }}
                        spellCheck={false}
                        readOnly={readOnly}
                        style={readOnly ? { cursor: 'default' } : undefined}
                    />
                </div>
            </div>
        </Draggable>
    );
}

export default Notepad;
