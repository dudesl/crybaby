import UseContext from '../Context'
import { useContext } from "react";
import Draggable from 'react-draggable'
import { motion } from 'framer-motion';
import file4 from '../assets/file4.png'
import '../css/ResumeFolder.css'
import { poems } from '../poems';
import PropTypes from 'prop-types';

function PoemViewer({ poemName }) {

  const { 
    themeDragBar,
    Poema0Expand, setPoema0Expand,
    Poema1Expand, setPoema1Expand,
    Poema2Expand, setPoema2Expand,
    Poema3Expand, setPoema3Expand,
    Poema4Expand, setPoema4Expand,
    Poema5Expand, setPoema5Expand,
    Poema6Expand, setPoema6Expand,
    Poema7Expand, setPoema7Expand,
    Poema8Expand, setPoema8Expand,
    Poema9Expand, setPoema9Expand,
    StyleHide,
    isTouchDevice,
    handleSetFocusItemTrue,
    inlineStyleExpand,
    inlineStyle,
    deleteTap,
   } = useContext(UseContext);

  // Map poem name to its state
  const stateMapping = {
    'Poema 0': { expand: Poema0Expand, setExpand: setPoema0Expand },
    'Poema 1': { expand: Poema1Expand, setExpand: setPoema1Expand },
    'Poema 2': { expand: Poema2Expand, setExpand: setPoema2Expand },
    'Poema 3': { expand: Poema3Expand, setExpand: setPoema3Expand },
    'Poema 4': { expand: Poema4Expand, setExpand: setPoema4Expand },
    'Poema 5': { expand: Poema5Expand, setExpand: setPoema5Expand },
    'Poema 6': { expand: Poema6Expand, setExpand: setPoema6Expand },
    'Poema 7': { expand: Poema7Expand, setExpand: setPoema7Expand },
    'Poema 8': { expand: Poema8Expand, setExpand: setPoema8Expand },
    'Poema 9': { expand: Poema9Expand, setExpand: setPoema9Expand },
  };

  const { expand: PoemExpand, setExpand: setPoemExpand } = stateMapping[poemName] || {};
  const poemContent = poems[poemName];

  if (!PoemExpand || !setPoemExpand) {
    return null; // Invalid poem name
  }

      function handleDragStop(event, data) {
        const positionX = data.x 
        const positionY = data.y
        setPoemExpand(prev => ({
          ...prev,
          x: positionX,
          y: positionY
        }))

      }

   function handleExpandStateToggle() {
    setPoemExpand(prevState => ({
      ...prevState,
      expand: !prevState.expand
    }));
  }


  return (
    <>
      <Draggable
        axis="both" 
        handle={'.folder_dragbar'}
        grid={[1, 1]}
        scale={1}
        disabled={PoemExpand.expand}
        bounds={{top: 0}}
        defaultPosition={{ 
          x: window.innerWidth <= 500 ? 20 : 100,
          y: window.innerWidth <= 500 ? 120 : 100,
        }}
        onStop={(event, data) => handleDragStop(event, data)}
        onStart={() => handleSetFocusItemTrue(poemName)}
      >
        <div className='folder_folder' 
            onClick={(e) => {
              e.stopPropagation();
              handleSetFocusItemTrue(poemName);
            }}
            style={ PoemExpand.expand ? inlineStyleExpand(poemName) : inlineStyle(poemName)}>
          <div className="folder_dragbar"
              onDoubleClick={handleExpandStateToggle}
             style={{ background: PoemExpand.focusItem? themeDragBar : '#757579'}}
          >
            <div className="folder_barname">
              <img src={file4} alt="file" />
              <span>{poemName}</span>
            </div>
            <div className="folder_barbtn">
              <div onClick={ !isTouchDevice? (e) => {
                e.stopPropagation()
                setPoemExpand(prev => ({...prev, hide: true, focusItem: false}))
                StyleHide(poemName) 
              } : undefined
            }
                   onTouchEnd={(e) => {
                    e.stopPropagation()
                    setPoemExpand(prev => ({...prev, hide: true, focusItem: false}))
                    StyleHide(poemName)
                  }}
              >
                <p className='dash'></p>
              </div>
              <div
                onClick={ !isTouchDevice ? () => handleExpandStateToggle() : undefined}
                onTouchEnd={handleExpandStateToggle}
              >
                <motion.div className={`expand ${PoemExpand.expand ? 'full' : ''}`}>
                </motion.div>
                {PoemExpand.expand ? 
                (
                <div className="expand_2"></div>
                )
                :
                (null)}
              </div>
              <div><p className='x'
                 onClick={!isTouchDevice ? () => {
                  deleteTap(poemName)
                 }: undefined
                }
                onTouchEnd={() => {
                  deleteTap(poemName)
              }}
              >x</p></div>
            </div>
          </div>

          <div className="file_edit_container">
              <p>File<span style={{left: '-23px'}}>_</span></p>
              <p>Edit<span style={{left: '-24px'}}>_</span></p>
              <p>View<span style={{left: '-32px'}}>_</span></p>
              <p>Help<span style={{left: '-30px'}}>_</span></p>
          </div>
          <div className="folder_content"
            style={{
                ... (PoemExpand.expand ? { height: 'calc(100svh - 122px)'} : { height: '400px'}),
                background: 'white',
                padding: '10px',
                overflow: 'auto',
                fontFamily: 'Courier New, monospace',
                fontSize: '14px',
                whiteSpace: 'pre-wrap',
                resize: 'both',
                minWidth: '300px',
                minHeight: '200px',
            }}
          >
            {poemContent || "No poem content found."}
          </div>
          <div className="btm_bar_container">
            <div className="object_bar"><p>1 object(s)</p></div>
            <div className="size_bar"><p>{poemContent?.length || 0} bytes</p></div>
          </div>
        </div>
      </Draggable>
    </>
  )
}

PoemViewer.propTypes = {
  poemName: PropTypes.string.isRequired,
};

export default PoemViewer
