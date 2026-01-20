import UseContext from '../Context'
import emailjs from '@emailjs/browser';
import { useContext, useRef, useState, useEffect } from "react";
import Draggable from 'react-draggable'
import { motion } from 'framer-motion';
import Mail from '../assets/mail.png'
import '../css/MailFolder.css'
import typingSound from '../assets/sonido tecleando.mp3'


function MailFolder() {

  const focusName = useRef();
  const focusEmail = useRef();
  const audioRef = useRef(null);
  const textAreaRef = useRef(null);

  const { 
    themeDragBar,
    MailExpand, setMailExpand,
    lastTapTime, setLastTapTime,
    StyleHide,
    isTouchDevice,
    clippyThanksYouFunction,
    handleSetFocusItemTrue,
    inlineStyleExpand,
    inlineStyle,
    deleteTap,
    iconFocusIcon,
   } = useContext(UseContext);

  const [typedMessage, setTypedMessage] = useState("");
  const fullMessage = `todavía recuerdo tus mails
esos que leía a escondidas de mis viejos
paranoia y el temblor
la prisa de borrar el historial
que parezca que en realidad no hubo nadie
a veces me parece que de verdad
no hubo nadie
solo un fantasma
que stalkeaba todas mis redes
de vez en cuando un toque
hey acá estoy!
Y todo quedaba como si
una mariposa fosforescente 
atravesara mi cuarto
apenas tan sutil
el cambio de aire
una mariposa de oro
en mis zapatos
todavía recuerdo tus mails 
esos que veía a escondidas de mis viejos
se parecen a unos anteojos de sol
olvidados en el fondo de una pileta`;

  useEffect(() => {
    let timeoutId;
    
    if (MailExpand.show || MailExpand.minimize) {
      if (typedMessage.length < fullMessage.length) {
        // Random typing speed between 30ms and 100ms
        const typingSpeed = Math.random() * (100 - 30) + 30;
        
        // Play sound if not already playing and if we are still typing
        if (audioRef.current) {
            if (audioRef.current.paused) {
                if (audioRef.current.currentTime < 10) {
                    audioRef.current.currentTime = 10;
                }
                audioRef.current.play().catch(e => console.log("Audio play failed:", e));
            }
        }

        timeoutId = setTimeout(() => {
          setTypedMessage(fullMessage.slice(0, typedMessage.length + 1));
        }, typingSpeed);
      } else {
        // Stop sound when typing is finished
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 10;
        }
      }
    } else {
        // Reset typing if closed? Or keep it? 
        // If we want it to restart every time it opens:
        setTypedMessage("");
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 10;
        }
    }

    return () => {
        clearTimeout(timeoutId);
        // Clean up audio on unmount or effect change if needed, 
        // but we want continuous play during typing, so maybe just pause if component unmounts
    };
  }, [typedMessage, MailExpand.show, MailExpand.minimize]);

  // Pause audio when component unmounts
  useEffect(() => {
      return () => {
          if (audioRef.current) {
              audioRef.current.pause();
          }
      }
  }, []);

  // Scroll to bottom when typedMessage changes
  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.scrollTop = textAreaRef.current.scrollHeight;
    }
  }, [typedMessage]);


// ---------------------- EMAIL JS ---------------------------------------

const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_3jp9sce', 'template_mwqeuol', form.current, {
        publicKey: 'VEMHa6EGtulAzDYSH',
      })
      .then(
        () => {
          clippyThanksYouFunction()
          alert('Thank you for your interest, will contact you back shortly!')
          form.current.reset();
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };

// ------------------------------------------------------------------------------

      function handleDragStop(event, data) {
        const positionX = data.x 
        const positionY = data.y
        setMailExpand(prev => ({
          ...prev,
          x: positionX,
          y: positionY
        }))

      }

   function handleExpandStateToggle() {
    setMailExpand(prevState => ({
      ...prevState,
      expand: !prevState.expand
    }));
  }

  function handleExpandStateToggleMobile() {
    const now = Date.now();
    if (now - lastTapTime < 300) {
        setMailExpand(prevState => ({
            ...prevState,
            expand: !prevState.expand
        }));
    }
    setLastTapTime(now);
}

  const handleAudioEnded = () => {
    if (audioRef.current) {
        audioRef.current.currentTime = 10;
        audioRef.current.play().catch(e => console.log("Audio loop failed:", e));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={typingSound} onEnded={handleAudioEnded} />
      <Draggable
        axis="both" 
        handle={'.folder_dragbar-mail'}
        grid={[1, 1]}
        scale={1}
        disabled={MailExpand.expand}
        bounds={{top: 0}}
        defaultPosition={{ 
          x: window.innerWidth <= 500 ? 20 : 50,
          y: window.innerWidth <= 500 ? 40 : 120,
        }}
        onStop={(event, data) => handleDragStop(event, data)}
        onStart={() => handleSetFocusItemTrue('Mail')}
      >
        <div className='folder_folder-mail' 
            onClick={(e) => {
              e.stopPropagation();
              handleSetFocusItemTrue('Mail');
            }}
            style={ MailExpand.expand ? inlineStyleExpand('Mail') : inlineStyle('Mail')}>
          <div className="folder_dragbar-mail"
              onDoubleClick={handleExpandStateToggle}
              onTouchStart={handleExpandStateToggleMobile}
             style={{ background: MailExpand.focusItem? themeDragBar : '#757579'}}
          >
            <div className="folder_barname-mail">
              <img src={Mail} alt="Mail" />
              <span>Mail</span>
            </div>
            <div className="folder_barbtn-mail">
              <div onClick={ !isTouchDevice? (e) => {
                e.stopPropagation()
                setMailExpand(prev => ({...prev, hide: true, focusItem: false}))
                StyleHide('Mail') 
              } : undefined
            }
                   onTouchEnd={(e) => {
                    e.stopPropagation()
                    setMailExpand(prev => ({...prev, hide: true, focusItem: false}))
                    StyleHide('Mail')
                  }}
                  onTouchStart={(e) => e.stopPropagation()}
              >
                <p className='dash-mail'></p>
              </div>
              <div
                onClick={ !isTouchDevice ? () => handleExpandStateToggle() : undefined}
                onTouchEnd={handleExpandStateToggle}
              >
                <motion.div className={`expand-mail ${MailExpand.expand ? 'full' : ''}`}>
                </motion.div>
                {MailExpand.expand ? 
                (
                <div className="expand_2-mail"></div>
                )
                :
                (null)}
              </div>
              <div><p className='x-mail'
                 onClick={!isTouchDevice ? () => {
                  deleteTap('Mail')}
                  : undefined
                }
                onTouchEnd={() => deleteTap('Mail')}
              >×</p></div>
            </div>
          </div>

          <div className="file_edit_container-mail">
              <p>File<span style={{left: '-23px'}}>_</span></p>
              <p>Edit<span style={{left: '-24px'}}>_</span></p>
              <p>View<span style={{left: '-32px'}}>_</span></p>
              <p>Help<span style={{left: '-30px'}}>_</span></p>
          </div>
          <div className="folder_content-mail"
            onClick={() => iconFocusIcon('')}
            style={MailExpand.expand ? 
              { height: 'calc(100svh - 100px)'} 
              : 
              {}
            }>

            {/* ------------------ EMAIL JS -------------------------- */}

            <form ref={form} onSubmit={sendEmail}>

              <div className="form_container">
                <div className="to_container">
                <div className="sendmail_icon">
                  <input className="sendmail_img_container" type="submit" value="Send"></input>
                </div>
                  <input className="myemail_container" placeholder='núúbéésíítáá.ééstréélladáá@hotmail.com' disabled style={{background: '#d4d1d1'}} />
                </div>
                <div className="to_container">
                  <div className="to_icon" 
                    onClick={() => focusName.current.focus()}
                  
                  >
                    <p>Name</p>
                  </div>
                  <input className="myemail_container" type="text" name="from_name" required ref={focusName} style={{background: 'white'}} defaultValue="núúbéésíítáá" />
                </div>
                <div className="to_container" 
                  onClick={() => focusEmail.current.focus()} 
                  
                >
                  <div className="to_icon" >
                    <p>Email</p>
                  </div>
                  <input className="myemail_container" type="email" name="from_email" ref={focusEmail} style={{background: 'white'}} defaultValue="" />
                </div>
              </div>
              <textarea 
                ref={textAreaRef}
                name="message" 
                required 
                placeholder='Enter your message here...' 
                value={typedMessage}
                readOnly
              />
            </form>
          </div>
        </div>
      </Draggable>
    </>
  )
}          

export default MailFolder