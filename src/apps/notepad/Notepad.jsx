import React, { useContext, useState, useRef, useEffect } from 'react';
import UseContext from '../../Context';
import Draggable from 'react-draggable';
import { motion } from 'framer-motion';
import '../../css/NotePad.css';

function Notepad() {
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
    } = useContext(UseContext);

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
        if (NotepadExpand.show) {
            if (notepadContent) {
                setText(notepadContent);
            } else {
                setText(defaultText);
            }
        }
    }, [NotepadExpand.show, notepadContent]);

    const nodeRef = useRef(null);

    function handleDragStop(event, data) {
        const positionX = data.x;
        const positionY = data.y;
        setNotepadExpand(prev => ({
            ...prev,
            x: positionX,
            y: positionY
        }));
    }

    if (!NotepadExpand || !NotepadExpand.show) return null;

    return (
        <Draggable
            nodeRef={nodeRef}
            axis="both"
            handle=".folder_dragbar-notepad"
            grid={[1, 1]}
            scale={1}
            disabled={NotepadExpand.expand}
            bounds={{ top: 0 }}
            defaultPosition={{
                x: window.innerWidth <= 500 ? 20 : 150,
                y: window.innerWidth <= 500 ? 50 : 100,
            }}
            onStop={handleDragStop}
            onStart={() => handleSetFocusItemTrue('Notepad')}
        >
            <div
                ref={nodeRef}
                className="folder_folder-resumefile" // Reusing container style from other apps
                onClick={(e) => {
                    e.stopPropagation();
                    handleSetFocusItemTrue('Notepad');
                }}
                style={{
                    height: window.innerHeight <= 700 ? '80%' : '400px',
                    width: window.innerWidth <= 500 ? '90%' : '600px',
                    resize: 'none',
                    ...(NotepadExpand.expand ? inlineStyleExpand('Notepad') : inlineStyle('Notepad')),
                    display: NotepadExpand.show ? 'flex' : 'none',
                    flexDirection: 'column',
                    zIndex: NotepadExpand.zIndex,
                }}
            >
                {/* Title Bar */}
                <div
                    className="folder_dragbar-resumefile folder_dragbar-notepad" // Combined classes for styling and drag handle
                    style={{ background: NotepadExpand.focusItem ? themeDragBar : '#757579' }}
                >
                    <div className="folder_barname-resumefile">
                        <img src={imageMapping('Notepad')} alt="Notepad" style={{ width: '16px', height: '16px', marginRight: '5px' }} />
                        <span>Untitled - Notepad</span>
                    </div>
                    <div className="folder_barbtn-resumefile">
                        {/* Minimize */}
                        <div
                            onClick={!isTouchDevice ? (e) => {
                                e.stopPropagation();
                                setNotepadExpand(prev => ({ ...prev, hide: true, focusItem: false }));
                            } : undefined}
                            onTouchEnd={(e) => {
                                e.stopPropagation();
                                setNotepadExpand(prev => ({ ...prev, hide: true, focusItem: false }));
                            }}
                            onTouchStart={(e) => e.stopPropagation()}
                        >
                            <p className="dash-resumefile"></p>
                        </div>
                        
                        {/* Maximize/Restore */}
                        <div onClick={() => setNotepadExpand(prev => ({ ...prev, expand: !prev.expand }))}>
                            <motion.div
                                className={`expand-resumefile ${NotepadExpand.expand ? 'full' : ''}`}
                                style={{ borderColor: 'grey' }}
                            ></motion.div>
                            {NotepadExpand.expand && <div className="expand_2-resumefile"></div>}
                        </div>

                        {/* Close */}
                        <div>
                            <p
                                className="x-resumefile"
                                onClick={!isTouchDevice ? () => deleteTap('Notepad') : undefined}
                                onTouchEnd={() => deleteTap('Notepad')}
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
                        onChange={(e) => setText(e.target.value)}
                        spellCheck={false}
                    />
                </div>
            </div>
        </Draggable>
    );
}

export default Notepad;
