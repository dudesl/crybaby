import UseContext from '../Context'
import { useContext, useState } from "react";
import Draggable from 'react-draggable'
import { motion } from 'framer-motion';
import About from '../assets/ipng.png'
import bioPC from '../assets/bio_pc.png'
import tech from '../assets/tech.png'
import hobby from '../assets/hobby.png'
import marlenePic from '../assets/pxArt-mar.png'
import santiPic from '../assets/pxArt-santi.png'
import '../css/MyBioFolder.css'


function MyBioFolder() {

  const [generalTap, setGenerapTap] = useState(true)
  const [marleneTap, setMarleneTap] = useState(false)
  const [santiagoTap, setSantiagoTap] = useState(false)

  const { 
    themeDragBar,
    MybioExpand, setMybioExpand,
    StyleHide,
    isTouchDevice,
    handleSetFocusItemTrue,
    inlineStyleExpand,
    inlineStyle,
    deleteTap,
   } = useContext(UseContext);

   const marleneText = ( // don't have to use DangerousHTML
    <>
        <strong>Marlene Ayala</strong> (Buenos Aires, 1991)
        <br />
        <span>Es poeta, artista visual y editora. Reside en la provincia de San Luis. Actualmente dirige Luz Futura Ediciones, sello dedicado a la poesía contemporánea.</span>
        <br />
        <br />
        <span>Publicó el libro <a href="https://editorialmatrerita.gumroad.com/l/dWBJl" target="_blank" rel="noopener noreferrer">Family Game (Perniciosa Ediciones, 2016; reeditado por Matrerita en 2020 y por MalViaje, México, en 2023)</a> y los fanzines <a href="https://editorialmatrerita.gumroad.com/l/wNEAJ" target="_blank" rel="noopener noreferrer">Macumbita (2021)</a>, Kaiju (2023) y Tuturrito (2023), este último un fanzine interactivo con poemas para labios.</span>
        <br />
        <br />
        <span>Como poeta digital, explora el cruce entre lenguaje, tecnología y cuerpo. Ha creado obras como Consumo Consumación (2021), una serie de poemas-glitch que utilizan códigos QR; Esta historia no está disponible (2023), con visuales generados en p5.js, hydraojack y blackout digital; y Sad Trash (2023), libro para historias de Instagram, seleccionado para el pabellón Verbivocovisual de la Wrong Biennale y para el Volumen II de la revista Lit(e)Lat.</span>
        <br />
        <br />
        <span>En 2017 participó en la primera residencia del FIPR y en 2023 fue convocada al ciclo Poesía en voz alta del Festival Poesía YA! y en 2025, al 19º Festival Mundial de Poesía de Venezuela. Su obra ha sido publicada en revistas como DigoPalabra.TXT, La Tribu, Aura poesía visual, Poetas siglo XXI, Low-Fi ardentía y Vuela palabra, entre otras.</span>
    </>
  );

  const bioText = ( // don't have to use DangerousHTML
    <>
        <span>CryBaby 0.0.1-alpha es una obra de tecnopoesía creada por Santiago Barchetta que explora la programación como forma de escritura y la inteligencia artificial como herramienta de mediación y expansión poética. El proyecto parte del poemario inédito Cry Baby, de la poeta Marlene Ayala, y propone su reconfiguración en una experiencia digital interactiva.</span>
        <br />
        <br />
        <span>La obra se presenta como un sitio web que emula un entorno operativo de Windows 95, inscribiéndose en la estética webcore y en las memorias digitales de fines de los años noventa y comienzos de los dos mil. En este entorno, los poemas aparecen como archivos y aplicaciones, transformando el acto de lectura en una experiencia situada basada en la navegación, la interacción y el error.</span>
        <br />
        <br />
        <span>CryBaby 0.0.1-alpha concibe el código como lenguaje y al desarrollo de software como una práctica expresiva. La inteligencia artificial es utilizada como apoyo en los procesos de investigación, diseño y codificación, sin sustituir la toma de decisiones artísticas. La obra se presenta en estado alpha, asumiendo la inestabilidad y la falla como parte constitutiva de su lógica poética.</span>
    </>
  );

  const santiagoText = ( // don't have to use DangerousHTML
    <>
        <strong>Santiago Barchetta</strong> (Córdoba, 1987)
        <br />
        <span>Es poeta y programador. Reside en la provincia de San Luis. Trabaja en el campo del desarrollo de software desde hace más de veinte años y se ha vinculado al ámbito artístico a través de la gestión cultural y la comunicación. En 2023 organizó la Feria del Libro Literal en la ciudad de San Luis.</span>
        <br />
        <br />
        <span>Trabajó en Mercado Libre entre 2014 y 2020, donde se especializó en la construcción de interfaces visuales para productos digitales de alto alcance. Entre 2020 y 2023 formó parte de BeBot, estudio y startup de diseño conversacional, enfocándose en el diseño y desarrollo de interfaces conversacionales. Actualmente trabaja en Naranja X, donde lidera un equipo de tecnología dedicado a la construcción de agentes conversacionales.</span>
        <br />
        <br />
        <span>Su práctica poética se desarrolla en el cruce entre escritura, tecnología y sistemas computacionales. Concibe la programación como una forma de escritura y el código como un espacio de producción simbólica. Desde allí explora la poesía expandida en soportes escritos, visuales y sonoros, trabajando con estéticas del glitch, tecnopoéticas y procesos de co-hibridación con inteligencia artificial, entendidos no como herramientas instrumentales sino como lenguajes que intervienen la voz, la autoría y la materialidad del poema.</span>
        <br />
        <br />
        <span><a href="https://drive.google.com/file/d/1eIPX-UT9mt2geLVlsO6JeBFgyOTfB_bd/view?usp=drive_link" target="_blank" rel="noopener noreferrer">Un hogar (Luz Futura Ediciones, 2024)</a> es su primera publicación. Actualmente desarrolla diversas obras en proceso donde la escritura se fragmenta, se reprograma y se despliega en múltiples formatos.</span>
    </>
  );

      function handleDragStop(event, data) {
        const positionX = data.x 
        const positionY = data.y
        setMybioExpand(prev => ({
          ...prev,
          x: positionX,
          y: positionY
        }))

      }


  function handleBiotap(name) {
    setGenerapTap(name === 'general');
    setMarleneTap(name === 'marlene');
    setSantiagoTap(name === 'santiago');
  }

  const activeBtnStyle = {
    bottom: '2px',
    outline: '1px dotted black',
    outlineOffset: '-5px',
    borderBottomColor: '#c5c4c4',
    zIndex: '3'
  };


  return (
    <>
      <Draggable
        axis="both" 
        handle={'.folder_dragbar'}
        grid={[1, 1]}
        scale={1}
        disabled={MybioExpand.expand}
        bounds={{top: 0}}
        defaultPosition={{ 
          x: window.innerWidth <= 500 ? 35 : 70,
          y: window.innerWidth <= 500 ? 35 : 40,
        }}
        onStop={(event, data) => handleDragStop(event, data)}
        onStart={() => handleSetFocusItemTrue('About')}
      >
        <motion.div className='bio_folder' 
            onClick={(e) => {
              e.stopPropagation();
              handleSetFocusItemTrue('About');
            }}
            style={ MybioExpand.expand ? inlineStyleExpand('About') : inlineStyle('About')}>
          <div className="folder_dragbar"
             style={{ background: MybioExpand.focusItem? themeDragBar : '#757579'}}
          >
            <div className="bio_barname">
              <img src={About} alt="About" />
              <span>About</span>
            </div>
            <div className="bio_barbtn">
              <div onClick={ !isTouchDevice ? (e) => {
                e.stopPropagation()
                setMybioExpand(prev => ({...prev, hide: true, focusItem: false}))
                StyleHide('About')
              } : undefined
              }   
                onTouchEnd={(e) => {
                e.stopPropagation()
                setMybioExpand(prev => ({...prev, hide: true, focusItem: false}))
                StyleHide('About')
              }}
              onTouchStart={(e) => e.stopPropagation()}
              >
                <p className='dash'></p>
              </div>

                <div>
                <p className='x'
                  onClick={!isTouchDevice ? () => {
                    deleteTap('About')
                    handleBiotap('general')
                  }: undefined}
                  onTouchEnd={() => {
                    deleteTap('About')
                    handleBiotap('general')
                  }}
                >×
                </p>
              </div>
            </div>
          </div>
          <div className="file_tap_container-bio">
          <p  onClick={() => handleBiotap('general')}
              style={generalTap ? activeBtnStyle : {}}
          >General
          </p>
          <p onClick={() => handleBiotap('marlene')}
              style={marleneTap ? activeBtnStyle : {}}
          >Marlene Ayala
          </p>
          <p onClick={() => handleBiotap('santiago')}
                  style={santiagoTap ? activeBtnStyle : {}}
          >Santiago Barchetta
          </p>
          </div>
          <div className="folder_content">
            <div className="folder_content-bio"
              style={{ display: 'block' }}
            >
            <img
              alt="bioPC"
              className="bio_img_other"
              src={generalTap? bioPC : (marleneTap ? marlenePic : santiPic)}
            />
            <div
              className="biotext_container">

              <p className="bio_text_1_other">
                {generalTap? bioText : marleneTap? marleneText : santiagoText}
              </p>   
            </div>
              
            </div>
            <div className="bio_btn_container">
              <div className="bio_btn_ok"
              onClick={!isTouchDevice ? () => {
                deleteTap('About')
                handleBiotap('general')
              } : undefined}
              onTouchEnd={() => {
                deleteTap('About')
                handleBiotap('general')
              }}
              >
                <span>
                  OK
                </span>
              </div>
              <div className="bio_btn_cancel"
              onClick={!isTouchDevice ? () => {
                deleteTap('About')
                handleBiotap('general')
              } : undefined}
              onTouchEnd={() => {
                deleteTap('About')
                handleBiotap('general')
              }}
              ><span>Cancel</span></div>
            </div>
          </div>
        </motion.div>
      </Draggable>
    </>
  )
}          

export default MyBioFolder
